import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: v.array(BookSchema) }))),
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
              schema: resolver(v.partial(v.object({ data: v.array(SentenceSchema) }))),
            },
          },
          description: '',
        },
      },
      summary: 'Random sentences from a specific book',
      tags: ['Sentences'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
