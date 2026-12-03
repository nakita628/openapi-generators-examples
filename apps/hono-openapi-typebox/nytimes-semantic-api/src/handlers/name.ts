import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConceptSchema } from '../components'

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

export const nameHandler = new Hono().get(
  '/name/:concept-type/:specific-concept.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(Type.Array(ConceptSchema)),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'An array of Concepts',
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        'concept-type': Type.Union([
          Type.Literal('nytd_geo'),
          Type.Literal('nytd_per'),
          Type.Literal('nytd_org'),
          Type.Literal('nytd_des'),
        ]),
        'specific-concept': Type.String(),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('pages'),
            Type.Literal('ticker_symbol'),
            Type.Literal('links'),
            Type.Literal('taxonomy'),
            Type.Literal('combinations'),
            Type.Literal('geocodes'),
            Type.Literal('article_list'),
            Type.Literal('scope_notes'),
            Type.Literal('search_api_query'),
          ]),
        ),
        query: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
