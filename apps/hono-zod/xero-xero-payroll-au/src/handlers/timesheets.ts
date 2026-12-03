import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TimesheetSchema } from '../components'

export const timesheetsHandler = new Hono()
  .get(
    '/Timesheets',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', z.array(TimesheetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Timesheets/:TimesheetID',
    sValidator(
      'param',
      z.object({
        TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID',
    sValidator(
      'param',
      z.object({
        TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', z.array(TimesheetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
