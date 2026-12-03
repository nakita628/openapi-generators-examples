import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/s/:token/preview',
    sValidator('param', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/apps/files_sharing/publicpreview/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator(
      'query',
      z.object({
        file: z.string().default('').exactOptional(),
        x: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64()).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nc-preview': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/files_sharing/shareinfo',
    sValidator(
      'json',
      z.object({
        t: z.string().meta({ description: 'Token of the share' }),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Password of the share' })
          .exactOptional(),
        dir: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Subdirectory to get info about' })
          .exactOptional(),
        depth: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Maximum depth to get info about' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
