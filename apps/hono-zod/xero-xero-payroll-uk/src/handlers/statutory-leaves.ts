import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmployeeStatutorySickLeaveSchema } from '../components'

export const statutoryLeavesHandler = new Hono()
  .get(
    '/StatutoryLeaves/Summary/:EmployeeID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('query', z.object({ activeOnly: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/StatutoryLeaves/Sick',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeStatutorySickLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StatutoryLeaves/Sick/:StatutorySickLeaveID',
    sValidator(
      'param',
      z.object({
        StatutorySickLeaveID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
