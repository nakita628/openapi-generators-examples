import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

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

export const infoHandler = new Hono()
  .get(
    '/info/api',
    describeRoute({
      operationId: 'get_api_info_item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIKeyInfoSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['info/'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/',
    describeRoute({
      operationId: 'get_statistics_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ZoneStatsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns overall stagtistics',
      tags: ['info/'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/:zone',
    describeRoute({
      operationId: 'get_statistics_item',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ZoneStatsSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Zone not found.' },
      },
      summary: 'Returns statistics for specific zone',
      tags: ['info/'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ZoneInfoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns overall Tld info',
      tags: ['info/'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/:zone',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ZoneInfoSchema)) } },
          description: 'Success',
        },
        '404': { description: 'Zone not found.' },
      },
      summary: 'Returns statistics for specific zone',
      tags: ['info/'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ zone: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
