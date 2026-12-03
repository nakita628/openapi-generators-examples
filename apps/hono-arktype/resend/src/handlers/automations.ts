import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAutomationRequestSchema, PatchAutomationRequestSchema } from '../components'

export const automationsHandler = new Hono()
  .get(
    '/automations',
    sValidator(
      'query',
      type({
        'status?': "'enabled' | 'disabled'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/automations', sValidator('json', CreateAutomationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/automations/:automation_id',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automations/:automation_id',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automations/:automation_id',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    sValidator('json', PatchAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/duplicate',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/stop',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs',
    sValidator('param', type({ automation_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'status?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automations/:automation_id/runs/:run_id',
    sValidator('param', type({ automation_id: 'string.uuid', run_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automations/:automation_id/runs/:run_id/cancel',
    sValidator('param', type({ automation_id: 'string.uuid', run_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
