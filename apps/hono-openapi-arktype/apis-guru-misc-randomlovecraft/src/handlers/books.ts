import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BookSchema, SentenceSchema } from '../components'

export const booksHandler = new Hono()
  .get(
    '/books',
    describeRoute({
      description: '',
      operationId: 'get-books',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(BookSchema).array() })) },
          },
          description: '',
        },
      },
      summary: 'List all books',
      tags: ['Books'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/books/:id/sentences',
    describeRoute({
      description: '',
      operationId: 'get-sentences-from-book',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(SentenceSchema).array() })),
            },
          },
          description: '',
        },
      },
      summary: 'Random sentences from a specific book',
      tags: ['Sentences'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
