import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DedicatedIPPOSTSchema, DedicatedIPPATCHSchema } from '../components'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    sValidator(
      'query',
      z.object({ ownerId: z.string(), environmentId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dedicated-ips', sValidator('json', DedicatedIPPOSTSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', z.object({ dedicatedIpId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', z.object({ dedicatedIpId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', z.object({ dedicatedIpId: z.string() })),
    sValidator('json', DedicatedIPPATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
