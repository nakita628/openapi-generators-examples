import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DedicatedIPPOSTSchema, DedicatedIPPATCHSchema } from '../components'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    tbValidator(
      'query',
      Type.Object({ ownerId: Type.String(), environmentId: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/dedicated-ips', tbValidator('json', DedicatedIPPOSTSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/dedicated-ips/:dedicatedIpId',
    tbValidator('param', Type.Object({ dedicatedIpId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    tbValidator('param', Type.Object({ dedicatedIpId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    tbValidator('param', Type.Object({ dedicatedIpId: Type.String() })),
    tbValidator('json', DedicatedIPPATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
