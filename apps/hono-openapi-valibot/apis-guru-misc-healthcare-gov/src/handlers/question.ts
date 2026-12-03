import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { QuestionPageSchema } from '../components'

export const questionHandler = new Hono().get(
  '/question/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': { content: { '*/*': { schema: resolver(QuestionPageSchema) } }, description: 'OK' },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator('param', v.object({ mediaTypeExtension: v.literal('.json'), pageName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
