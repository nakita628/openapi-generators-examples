import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get('/users/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userid/photo',
    sValidator(
      'param',
      z.object({
        userid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
