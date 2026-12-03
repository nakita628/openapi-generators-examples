import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.object({ returnUrl: v.optional(v.string(), '/') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Oidc/logout',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
