import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LeaveTypeSchema } from '../components'

export const leaveTypesHandler = new Hono()
  .get(
    '/LeaveTypes',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ActiveOnly: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveTypes',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', LeaveTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveTypes/:LeaveTypeID',
    sValidator('param', z.object({ LeaveTypeID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
