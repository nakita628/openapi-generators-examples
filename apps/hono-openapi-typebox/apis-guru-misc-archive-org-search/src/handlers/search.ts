import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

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

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    describeRoute({
      description: 'Fields that can be requested',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(toStandardSchemaV1(Type.Array(FieldSchema))),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(FieldSchema))) },
          },
          description: 'Fields that can be requested',
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    describeRoute({
      description: 'Return relevance-based results from search queries\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(OrganicResultSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(OrganicResultSchema)) },
          },
          description: 'Organic Search API. Returns results in descending relevance order',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          field: Type.Optional(
            Type.String({ minLength: 1, maxLength: 250, default: 'identifier' }),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    describeRoute({
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ScrapeResultSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ScrapeResultSchema)) },
          },
          description: 'Scaping API',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          field: Type.Optional(
            Type.String({ minLength: 1, maxLength: 250, default: 'identifier' }),
          ),
          sort: Type.Optional(Type.String({ minLength: 5, maxLength: 250 })),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 10,
                  () => 'must be >= 10',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          total_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          callback: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
