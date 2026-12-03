import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GenreSchema, GenreSingleSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres',
    describeRoute({
      description: '',
      operationId: 'genres_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(GenreSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game genres.',
      tags: ['genres'],
    }),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/:id',
    describeRoute({
      description: '',
      operationId: 'genres_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GenreSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the genre.',
      tags: ['genres'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
