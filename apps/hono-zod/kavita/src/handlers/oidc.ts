import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    sValidator('query', z.object({ returnUrl: z.string().default('/').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Oidc/logout', (c) => { throw new Error('Not implemented') })
