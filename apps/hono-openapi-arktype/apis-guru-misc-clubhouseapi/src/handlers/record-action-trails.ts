import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { examples: { success: { value: { success: true } } } } },
        description: 'always empty',
      },
    },
    summary: 'analytics',
  }),
  validator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
