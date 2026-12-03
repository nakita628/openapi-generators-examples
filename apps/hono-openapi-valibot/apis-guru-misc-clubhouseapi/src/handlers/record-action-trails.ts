import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
