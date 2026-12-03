import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MonitorCreateRequestSchema, MonitorUpdateRequestSchema } from '../components'

export const monitorHandler = new Hono()
  .get(
    '/monitor',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/monitor', sValidator('json', MonitorCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/monitor/:monitorId', sValidator('param', type({ monitorId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/monitor/:monitorId', sValidator('param', type({ monitorId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/monitor/:monitorId',
    sValidator('param', type({ monitorId: 'string.uuid' })),
    sValidator('json', MonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor/:monitorId/run',
    sValidator('param', type({ monitorId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks',
    sValidator('param', type({ monitorId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?':
          "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks/:checkId',
    sValidator('param', type({ monitorId: 'string.uuid', checkId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?': "'same' | 'new' | 'changed' | 'removed' | 'error'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
