import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CallbackRequestSchema } from '../components'

export const callbackHandler = new Hono().post(
  '/callback',
  describeRoute({
    operationId: 'callback',
    tags: ['dummy'],
    description: 'This is the dummy endpoint to generate the model classes',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(type('string').describe('dummy response')) },
        },
      },
    },
  }),
  validator('json', CallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
