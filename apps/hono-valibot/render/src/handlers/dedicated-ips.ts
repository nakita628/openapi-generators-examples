import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DedicatedIPPOSTSchema, DedicatedIPPATCHSchema } from '../components'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    sValidator('query', v.object({ ownerId: v.string(), environmentId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dedicated-ips', sValidator('json', DedicatedIPPOSTSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', v.object({ dedicatedIpId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', v.object({ dedicatedIpId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', v.object({ dedicatedIpId: v.string() })),
    sValidator('json', DedicatedIPPATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
