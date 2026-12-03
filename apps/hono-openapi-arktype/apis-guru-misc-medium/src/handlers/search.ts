import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              schema: resolver(type({ 'articles?': 'string[]', 'search_query?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Articles',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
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
              schema: resolver(type({ 'lists?': 'string[]', 'search_query?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Lists',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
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
              schema: resolver(type({ 'publications?': 'string[]', 'search_query?': 'string' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Publications',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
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
              schema: resolver(type({ 'search_query?': 'string', 'tags?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Tags',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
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
              schema: resolver(type({ 'search_query?': 'string', 'users?': 'string[]' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Users',
      tags: ['Search'],
    }),
    validator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
