import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    sValidator('query', v.object({ returnUrl: v.optional(v.string(), '/') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Oidc/logout', (c) => { throw new Error('Not implemented') })
