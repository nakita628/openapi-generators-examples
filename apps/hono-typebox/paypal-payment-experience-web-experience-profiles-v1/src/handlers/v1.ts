import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PatchRequestSchema, WebProfileSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/payment-experience/web-profiles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/payment-experience/web-profiles',
    tbValidator('header', Type.Object({ 'paypal-request-id': Type.String() })),
    tbValidator('json', WebProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-experience/web-profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-experience/web-profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', WebProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-experience/web-profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/payment-experience/web-profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
