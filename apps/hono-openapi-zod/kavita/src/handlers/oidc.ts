import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ returnUrl: z.string().default('/').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Oidc/logout',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
