import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const loginHandler = new Hono()
  .get('/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/login',
    sValidator('query', z.object({ returnUrl: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        rememberMe: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
