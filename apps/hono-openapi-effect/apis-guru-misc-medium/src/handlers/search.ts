import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    describeRoute({
      description:
        'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    articles: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['6556feb21311'] }),
                      ),
                    ),
                    search_query: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['startup'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Articles',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    describeRoute({
      description:
        'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    lists: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['a8266c175cda'] }),
                      ),
                    ),
                    search_query: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Lists',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    describeRoute({
      description:
        'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    publications: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['8d6b8a439e32'] }),
                      ),
                    ),
                    search_query: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Publications',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    describeRoute({
      description:
        'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    search_query: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['blockchain-technology'] }),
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
      summary: 'Search Tags',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    describeRoute({
      description:
        'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    search_query: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }),
                    ),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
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
      summary: 'Search Users',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
