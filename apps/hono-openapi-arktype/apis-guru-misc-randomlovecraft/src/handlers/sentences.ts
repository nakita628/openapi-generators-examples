import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'data?': type(SentenceSchema).array() })),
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
  .get(
    '/sentences/:id',
    describeRoute({
      description: '',
      operationId: 'get-specific-sentence',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'data?': SentenceSchema })) } },
          description: '',
        },
      },
      summary: 'A specific sentence',
      tags: ['Sentences'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
