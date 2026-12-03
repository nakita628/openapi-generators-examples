import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PatchRequestSchema, WebProfileSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/payment-experience/web-profiles', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/payment-experience/web-profiles',
    sValidator('header', z.object({ 'paypal-request-id': z.string() })),
    sValidator('json', WebProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', WebProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/payment-experience/web-profiles/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
