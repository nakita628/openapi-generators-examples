import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const loginHandler = new Hono()
  .get(
    '/login',
    describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/login',
    describeRoute({ tags: ['Authentication'], responses: { '200': { description: 'OK' } } }),
    validator('query', type({ 'returnUrl?': 'string' })),
    validator(
      'form',
      type({ 'username?': 'string', 'password?': 'string', 'rememberMe?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
