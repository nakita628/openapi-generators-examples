import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_versions/preview',
  sValidator(
    'query',
    z.object({
      file: z.string().default('').exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      version: z.string().default('').exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
