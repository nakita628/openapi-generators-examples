import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    sValidator('query', type({ 'fromObjectTypeId?': 'string', 'toObjectTypeId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/associations/records/from', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/to',
    sValidator('param', type({ fromObjectTypeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    sValidator('param', type({ fromObjectTypeId: 'string', toObjectTypeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/limits/2026-09/calculated-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-object-types', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/custom-properties', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/pipelines', (c) => { throw new Error('Not implemented') })
  .get('/crm/limits/2026-09/records', (c) => { throw new Error('Not implemented') })
