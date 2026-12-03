import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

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

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    describeRoute({
      description: 'List of NFL Draft picks',
      operationId: 'getDraftPicks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DraftPickSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL Draft picks',
      tags: ['draft'],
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
          nflTeam: Type.Optional(Type.String()),
          college: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          position: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/positions',
    describeRoute({
      description: 'List of NFL positions',
      operationId: 'getNFLPositions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DraftPositionSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL positions',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft/teams',
    describeRoute({
      description: 'List of NFL teams',
      operationId: 'getNFLTeams',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DraftTeamSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'List of NFL teams',
      tags: ['draft'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
