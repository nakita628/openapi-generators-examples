import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleSchema } from '../components'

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

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  describeRoute({
    description:
      'The Top Stories API returns a list of articles and associated images currently on the specified section.  Support JSON and JSONP.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ results: Type.Optional(Type.Array(ArticleSchema)) }),
              ),
            ),
          },
        },
        description: 'An array of articles',
      },
    },
    summary: 'Top Stories',
    tags: ['Stories'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        section: Type.Union([
          Type.Literal('home'),
          Type.Literal('opinion'),
          Type.Literal('world'),
          Type.Literal('national'),
          Type.Literal('politics'),
          Type.Literal('upshot'),
          Type.Literal('nyregion'),
          Type.Literal('business'),
          Type.Literal('technology'),
          Type.Literal('science'),
          Type.Literal('health'),
          Type.Literal('sports'),
          Type.Literal('arts'),
          Type.Literal('books'),
          Type.Literal('movies'),
          Type.Literal('theater'),
          Type.Literal('sundayreview'),
          Type.Literal('fashion'),
          Type.Literal('tmagazine'),
          Type.Literal('food'),
          Type.Literal('travel'),
          Type.Literal('magazine'),
          Type.Literal('realestate'),
          Type.Literal('automobiles'),
          Type.Literal('obituaries'),
          Type.Literal('insider'),
        ]),
        format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]),
      }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
