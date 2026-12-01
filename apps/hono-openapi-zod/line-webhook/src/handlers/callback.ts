import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': {
            schema: resolver(z.string().meta({ description: 'dummy response', examples: ['OK'] })),
          },
        },
      },
    },
  }),
  validator('json', CallbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
