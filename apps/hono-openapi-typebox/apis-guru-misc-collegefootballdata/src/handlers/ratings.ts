import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ratingsHandler = new Hono()
  .get(
    '/ratings/elo',
    describeRoute({
      description: 'Elo rating data',
      operationId: 'getEloRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamEloRatingSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical Elo ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp',
    describeRoute({
      description: 'SP+ rating data',
      operationId: 'getSPRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamSPRatingSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1970,
                () => 'must be >= 1970',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          team: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/sp/conferences',
    describeRoute({
      description: 'Get average SP+ historical rating data by conference',
      operationId: 'getConferenceSPRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConferenceSPRatingSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SP+ ratings by conference',
      tags: ['ratings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1970,
                () => 'must be >= 1970',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          conference: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ratings/srs',
    describeRoute({
      description: 'SRS rating data (requires either a year or team specified)',
      operationId: 'getSRSRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamSRSRatingSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Historical SRS ratings',
      tags: ['ratings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1897,
                () => 'must be >= 1897',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
