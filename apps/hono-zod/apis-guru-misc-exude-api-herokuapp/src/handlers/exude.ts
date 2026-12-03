import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    sValidator('param', z.object({ type: z.string() })),
    sValidator(
      'form',
      z.object({
        data: z.string().exactOptional(),
        links: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    sValidator('param', z.object({ type: z.string() })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
