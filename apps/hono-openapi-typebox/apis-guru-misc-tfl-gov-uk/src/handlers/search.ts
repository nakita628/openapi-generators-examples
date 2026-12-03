import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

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
    '/Search',
    describeRoute({
      deprecated: false,
      operationId: 'Search_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Search the site for occurrences of the query string. The maximum number of results returned is equal to the maximum page size\r\n            of 100. To return subsequent pages, use the paginated overload.',
      tags: ['Search'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/BusSchedules',
    describeRoute({
      deprecated: false,
      operationId: 'Search_BusSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Searches the bus schedules folder on S3 for a given bus number.',
      tags: ['Search'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaCategories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available search categories.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/SearchProviders',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaSearchProviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available searchProvider names.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Search/Meta/Sorts',
    describeRoute({
      deprecated: false,
      operationId: 'Search_MetaSorts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the available sorting options.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
