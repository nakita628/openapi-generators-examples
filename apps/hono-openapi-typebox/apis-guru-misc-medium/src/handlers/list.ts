import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    describeRoute({
      description:
        'Returns the list-related information such as *id, name, author, description,  thumbnail image url, creation datetime, last article inserted datetime,  number of articles in the list, claps, voters, and comments/responses*.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    author: Type.Optional(
                      Type.String({
                        description: '`user_id` of the author',
                        examples: ['1985b61817c3'],
                      }),
                    ),
                    claps: Type.Optional(Type.Integer({ examples: [48] })),
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Number of articles in the list',
                        examples: [18],
                      }),
                    ),
                    created_at: Type.Optional(Type.String({ examples: ['2023-03-12 06:46:46'] })),
                    description: Type.Optional(
                      Type.String({
                        examples: [
                          'Collections of all the articles and resources related to Medium API',
                        ],
                      }),
                    ),
                    id: Type.Optional(Type.String({ examples: ['38f9e0f9bea6'] })),
                    last_item_inserted_at: Type.Optional(
                      Type.String({ examples: ['2023-03-12 06:53:02'] }),
                    ),
                    name: Type.Optional(Type.String({ examples: ['Medium API'] })),
                    responses_count: Type.Optional(Type.Integer({ examples: [1] })),
                    thumbnail: Type.Optional(
                      Type.String({
                        description: 'Image URL',
                        examples: [
                          'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
                        ],
                      }),
                    ),
                    voters: Type.Optional(Type.Integer({ examples: [1] })),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Info',
      tags: ['List'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    describeRoute({
      description: 'Returns an array of `articles_ids` present in the given Medium List.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ examples: ['38f9e0f9bea6'] })),
                    list_articles: Type.Optional(
                      Type.Array(Type.String({ examples: ['90a01549d8db'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Articles',
      tags: ['List'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    describeRoute({
      description:
        'Returns an array of `response_ids` of the comments (same as `article_ids`) on the given Medium List.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ examples: ['38f9e0f9bea6'] })),
                    responses: Type.Optional(
                      Type.Array(Type.String({ examples: ['f31a257b42e8'] })),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get List Responses',
      tags: ['List'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ list_id: Type.String({ examples: ['38f9e0f9bea6'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
