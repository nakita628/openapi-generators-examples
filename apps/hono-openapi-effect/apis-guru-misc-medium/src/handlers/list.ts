import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    author: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '`user_id` of the author',
                        jsonSchemaExamples: ['1985b61817c3'],
                      }),
                    ),
                    claps: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [48] }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'Number of articles in the list',
                        jsonSchemaExamples: [18],
                      }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:46:46'] }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Collections of all the articles and resources related to Medium API',
                        ],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
                    ),
                    last_item_inserted_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:53:02'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Medium API'] }),
                    ),
                    responses_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
                    ),
                    thumbnail: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Image URL',
                        jsonSchemaExamples: [
                          'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
                        ],
                      }),
                    ),
                    voters: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
                    ),
                    list_articles: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['90a01549d8db'] }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
                    ),
                    responses: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['f31a257b42e8'] }),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
