import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_trashbin/preview',
  sValidator(
    'query',
    z.object({
      fileId: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
      a: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
