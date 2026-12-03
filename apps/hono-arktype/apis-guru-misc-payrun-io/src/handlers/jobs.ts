import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchJobInstructionSchema,
  CisJobInstructionBaseSchema,
  DpsJobInstructionSchema,
  PayRunJobInstructionSchema,
  RtiJobInstructionSchema,
  ThirdPartyJobInstructionSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/Jobs/Batch',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/Batch',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', BatchJobInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/Batch/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Batch/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Batch/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Batch/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Cis',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/Cis',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', CisJobInstructionBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/Cis/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Cis/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Cis/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Cis/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Dps',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/Dps',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', DpsJobInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/Dps/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Dps/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Dps/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Dps/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Employer/:EmployerId',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/PayRuns',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/PayRuns',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayRunJobInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/PayRuns/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/PayRuns/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/PayRuns/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/PayRuns/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Rti',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/Rti',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', RtiJobInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/Rti/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Rti/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Rti/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/Rti/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/ThirdParty',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Jobs/ThirdParty',
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', ThirdPartyJobInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Jobs/ThirdParty/:JobId',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Info',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Progress',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Jobs/ThirdParty/:JobId/Status',
    sValidator('param', type({ JobId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
