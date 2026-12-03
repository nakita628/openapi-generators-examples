import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
