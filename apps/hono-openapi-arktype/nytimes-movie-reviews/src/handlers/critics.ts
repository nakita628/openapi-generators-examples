import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CriticSchema } from '../components'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'copyright?': 'string',
                'num_results?': 'number.integer',
                'results?': type(CriticSchema).array(),
                'status?': 'string',
              }),
            ),
          },
        },
        description: 'An array of Movie Critics',
      },
    },
  }),
  validator('param', type({ 'resource-type': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
