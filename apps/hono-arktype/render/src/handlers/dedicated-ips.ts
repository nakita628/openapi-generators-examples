import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DedicatedIPPOSTSchema, DedicatedIPPATCHSchema } from '../components'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    sValidator('query', type({ ownerId: 'string', 'environmentId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dedicated-ips', sValidator('json', DedicatedIPPOSTSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', type({ dedicatedIpId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', type({ dedicatedIpId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', type({ dedicatedIpId: 'string' })),
    sValidator('json', DedicatedIPPATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
