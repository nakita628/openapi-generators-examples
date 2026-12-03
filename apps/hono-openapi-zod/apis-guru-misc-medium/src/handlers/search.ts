import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  articles: z
                    .array(z.string().meta({ examples: ['6556feb21311'] }))
                    .exactOptional(),
                  search_query: z
                    .string()
                    .meta({ examples: ['startup'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Articles',
      tags: ['Search'],
    }),
    validator('query', z.object({ query: z.string().meta({ examples: ['startup'] }) })),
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
                z.object({
                  lists: z.array(z.string().meta({ examples: ['a8266c175cda'] })).exactOptional(),
                  search_query: z
                    .string()
                    .meta({ examples: ['artificial intelligence'] })
                    .exactOptional(),
                }),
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
      z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }),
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
                z.object({
                  publications: z
                    .array(z.string().meta({ examples: ['8d6b8a439e32'] }))
                    .exactOptional(),
                  search_query: z
                    .string()
                    .meta({ examples: ['mental health'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Publications',
      tags: ['Search'],
    }),
    validator('query', z.object({ query: z.string().meta({ examples: ['mental health'] }) })),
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
                z.object({
                  search_query: z
                    .string()
                    .meta({ examples: ['blockchain'] })
                    .exactOptional(),
                  tags: z
                    .array(z.string().meta({ examples: ['blockchain-technology'] }))
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Tags',
      tags: ['Search'],
    }),
    validator('query', z.object({ query: z.string().meta({ examples: ['blockchain'] }) })),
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
                z.object({
                  search_query: z
                    .string()
                    .meta({ examples: ['data engineer'] })
                    .exactOptional(),
                  users: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Users',
      tags: ['Search'],
    }),
    validator('query', z.object({ query: z.string().meta({ examples: ['data engineer'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
