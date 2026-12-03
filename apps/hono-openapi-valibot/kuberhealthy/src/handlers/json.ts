import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StateSchema } from '../components'

export const jsonHandler = new Hono().get(
  '/json',
  describeRoute({
    summary: 'Get current status of all checks',
    responses: {
      '200': {
        description: 'Health status',
        content: { 'application/json': { schema: resolver(StateSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ namespace: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
