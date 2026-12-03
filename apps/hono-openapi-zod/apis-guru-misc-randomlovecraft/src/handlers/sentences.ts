import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.object({ data: z.array(SentenceSchema).exactOptional() })),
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
  .get(
    '/sentences/:id',
    describeRoute({
      description: '',
      operationId: 'get-specific-sentence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: SentenceSchema.exactOptional() })),
            },
          },
          description: '',
        },
      },
      summary: 'A specific sentence',
      tags: ['Sentences'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
