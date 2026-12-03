import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  FormattedApiStackRegionSchema,
  GetStackRegions200ResponseSchema,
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

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    describeRoute({
      operationId: 'getStackRegions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetStackRegions200ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorInvalidCredentialsSchema)),
            },
          },
          description: 'Login Required or invalid credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorForbiddenSchema)) },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          countryCode: Type.Optional(Type.String()),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          id: Type.Optional(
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
          idIn: Type.Optional(
            Type.Array(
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
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          orderBy: Type.Optional(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('createdAt'),
              Type.Literal('updatedAt'),
              Type.Literal('sortOrder'),
            ]),
          ),
          orgId: Type.Optional(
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
          provider: Type.Optional(
            Type.Union([
              Type.Literal('aws'),
              Type.Literal('gcp'),
              Type.Literal('azure'),
              Type.Literal('fedramp-palantir'),
              Type.Literal('metal'),
            ]),
          ),
          providerRegion: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          slugIn: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stack-regions/closest',
    describeRoute({
      operationId: 'getClosestStackRegion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FormattedApiStackRegionSchema)),
            },
          },
          description: 'OK',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
          },
          description: 'Invalid arguments: wrong or missing parameters',
        },
      },
      tags: ['stack-regions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          orgId: Type.Optional(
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
          provider: Type.Optional(
            Type.Union([
              Type.Literal('aws'),
              Type.Literal('gcp'),
              Type.Literal('azure'),
              Type.Literal('fedramp-palantir'),
              Type.Literal('metal'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
