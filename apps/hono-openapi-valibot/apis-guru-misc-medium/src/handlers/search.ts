import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    articles: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['6556feb21311'] })),
                    ),
                    search_query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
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
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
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
                v.partial(
                  v.object({
                    lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['a8266c175cda'] }))),
                    search_query: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['artificial intelligence'] }),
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
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
      }),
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
                v.partial(
                  v.object({
                    publications: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['8d6b8a439e32'] })),
                    ),
                    search_query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })),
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
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }),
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
                v.partial(
                  v.object({
                    search_query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
                    tags: v.array(
                      v.pipe(v.string(), v.metadata({ examples: ['blockchain-technology'] })),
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
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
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
                v.partial(
                  v.object({
                    search_query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })),
                    users: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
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
      v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
