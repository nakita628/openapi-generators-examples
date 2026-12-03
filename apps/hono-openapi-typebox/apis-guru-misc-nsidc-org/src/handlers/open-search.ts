import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const openSearchHandler = new Hono().get(
  '/OpenSearch',
  describeRoute({
    description:
      'This endpoint uses parameters from the OpenSearch 1.1 specification, as well as parameters from the OpenSearch Geo (1.0) and SRU (1.0) extensions.',
    operationId: 'open search',
    responses: {
      '200': {
        content: {
          'application/atom+xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'OK',
      },
      '400': { description: 'Bad request' },
      '500': { description: 'Internal server error' },
    },
    summary: 'Search documents using the OpenSearch 1.1 Specification',
    tags: ['SwaggerDocs'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        searchTerms: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        spatial: Type.Optional(Type.String({ default: '-180.0,-90.0,180.0,90.0' })),
        sortKeys: Type.Optional(
          Type.Union(
            [
              Type.Literal('score,,desc'),
              Type.Literal('spatial_area,,asc'),
              Type.Literal('spatial_area,,desc'),
              Type.Literal('temporal_duration,,asc'),
              Type.Literal('temporal_duration,,desc'),
              Type.Literal('updated,,desc'),
            ],
            { default: 'score,,desc' },
          ),
        ),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
        facetFilters: Type.Optional(Type.String()),
        source: Type.Optional(
          Type.Union([Type.Literal('NSIDC'), Type.Literal('ADE')], { default: 'NSIDC' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
