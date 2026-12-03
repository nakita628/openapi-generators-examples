import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    validator('query', type({ 'returnUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Oidc/logout',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
