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

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  describeRoute({
    description: '',
    operationId: 'GET_reviews-format',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  num_results: 2,
                  results: [
                    {
                      book_author: 'Haruki Murakami',
                      book_title: '1Q84',
                      byline: 'JANET MASLIN',
                      isbn13: ['9780307476463'],
                      publication_dt: '2011-11-10',
                      summary:
                        'In “1Q84,” the Japanese novelist Haruki Murakami writes about characters in a Tokyo with two moons.',
                      url: 'http://www.nytimes.com/2011/11/10/books/1q84-by-haruki-murakami-review.html',
                    },
                  ],
                  status: 'OK',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  copyright: Type.Optional(Type.String()),
                  num_results: Type.Optional(Type.Integer()),
                  results: Type.Optional(
                    Type.Array(
                      Type.Object({
                        book_author: Type.Optional(Type.String()),
                        book_title: Type.Optional(Type.String()),
                        byline: Type.Optional(Type.String()),
                        isbn13: Type.Optional(Type.Array(Type.String())),
                        publication_dt: Type.Optional(Type.String()),
                        summary: Type.Optional(Type.String()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  status: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Reviews',
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        isbn: Type.Optional(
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
        title: Type.Optional(Type.String()),
        author: Type.Optional(Type.String()),
        'api-key': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
