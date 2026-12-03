import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scriptsHandler = new Hono()
  .get('/scripts/hub/get/:path', sValidator('param', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/hub/get_full/:path',
    sValidator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/hub/pick/:path', sValidator('param', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/hub/top',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
        kind: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
