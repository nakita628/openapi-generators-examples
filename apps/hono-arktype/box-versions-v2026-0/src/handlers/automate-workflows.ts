import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AutomateWorkflowStartRequestSchema } from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    sValidator(
      'query',
      type({
        folder_id: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    sValidator('param', type({ workflow_id: 'string' })),
    sValidator('header', type({ 'box-version': "'2026.0'" })),
    sValidator('json', AutomateWorkflowStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
