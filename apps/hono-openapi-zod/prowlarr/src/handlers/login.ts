import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const loginHandler = new Hono()
  .get(
    '/login',
    describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/login',
    describeRoute({ tags: ['Authentication'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ returnUrl: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        rememberMe: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
