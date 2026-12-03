import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmployeeStatutorySickLeaveSchema } from '../components'

export const statutoryLeavesHandler = new Hono()
  .get(
    '/StatutoryLeaves/Summary/:EmployeeID',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/StatutoryLeaves/Sick',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeStatutorySickLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StatutoryLeaves/Sick/:StatutorySickLeaveID',
    sValidator('param', type({ StatutorySickLeaveID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
