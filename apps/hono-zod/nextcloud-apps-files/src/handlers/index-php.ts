import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  sValidator(
    'param',
    z.object({
      x: z.coerce.bigint().pipe(z.int64()),
      y: z.coerce.bigint().pipe(z.int64()),
      file: z.string().regex(/^.+$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
