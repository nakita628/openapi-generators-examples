import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users/:user', sValidator('param', z.object({ user: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user/likes',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ ids: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/scores',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ parent: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
