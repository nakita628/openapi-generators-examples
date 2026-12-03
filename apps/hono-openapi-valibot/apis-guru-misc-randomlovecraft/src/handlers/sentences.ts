import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SentenceSchema } from '../components'

export const sentencesHandler = new Hono()
  .get(
    '/sentences',
    describeRoute({
      description: '',
      operationId: 'get-sentences',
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
      summary: 'A random sentence',
      tags: ['Sentences'],
    }),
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
  .get(
    '/sentences/:id',
    describeRoute({
      description: '',
      operationId: 'get-specific-sentence',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: SentenceSchema }))) },
          },
          description: '',
        },
      },
      summary: 'A specific sentence',
      tags: ['Sentences'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
