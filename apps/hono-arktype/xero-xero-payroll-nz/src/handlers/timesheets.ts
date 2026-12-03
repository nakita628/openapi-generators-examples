import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TimesheetSchema, TimesheetLineSchema } from '../components'

export const timesheetsHandler = new Hono()
  .get(
    '/Timesheets',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'status?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TimesheetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Timesheets/:TimesheetID',
    sValidator('param', type({ TimesheetID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID',
    sValidator('param', type({ TimesheetID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Lines',
    sValidator('param', type({ TimesheetID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TimesheetLineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Approve',
    sValidator('param', type({ TimesheetID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/RevertToDraft',
    sValidator('param', type({ TimesheetID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    sValidator('param', type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', TimesheetLineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    sValidator('param', type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
