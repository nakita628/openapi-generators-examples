import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharesHandler = new Hono()
  .get(
    '/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ compress: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'form',
      z.object({
        filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.file())
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/files',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shares/:id/dirs',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shares/:id/:fileName',
    sValidator('param', z.object({ id: z.string(), fileName: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-sftpgo-mtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
