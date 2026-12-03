import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      tags: ['tmdb'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(type(type({ 'id?': 'number', 'name?': 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/tv',
    describeRoute({
      summary: 'Get list of official TMDB movie genres',
      description: 'Returns a list of genres in a JSON array.',
      tags: ['tmdb'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(type(type({ 'id?': 'number', 'name?': 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
