import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const loginHandler = new Hono()
  .get(
    '/login',
    describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/login',
    describeRoute({ tags: ['Authentication'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ returnUrl: v.string() }))),
    validator(
      'form',
      v.partial(v.object({ username: v.string(), password: v.string(), rememberMe: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
