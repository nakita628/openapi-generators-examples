import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const _20Handler = new Hono()
  .get('/2.0/users/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2.0/repositories/:username',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug',
    sValidator('param', z.object({ username: z.string(), slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    sValidator('param', z.object({ username: z.string(), slug: z.string() })),
    sValidator(
      'query',
      z.object({ state: z.enum(['open', 'merged', 'declined']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    sValidator('param', z.object({ username: z.string(), slug: z.string(), pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    sValidator('param', z.object({ username: z.string(), slug: z.string(), pid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
