import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AdminSchema } from '../components'

export const adminsHandler = new Hono()
  .get(
    '/admins',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admins', sValidator('json', AdminSchema), (c) => { throw new Error('Not implemented') })
  .get('/admins/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admins/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', AdminSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/admins/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/admins/:username/2fa/disable',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/forgot-password',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/:username/reset-password',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'json',
      z.object({ code: z.string().exactOptional(), password: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
