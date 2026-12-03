import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': {
              schema: resolver(z.object({ data: z.array(BookSchema).exactOptional() })),
            },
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
              schema: resolver(z.object({ data: z.array(SentenceSchema).exactOptional() })),
            },
          },
          description: '',
        },
      },
      summary: 'Random sentences from a specific book',
      tags: ['Sentences'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
