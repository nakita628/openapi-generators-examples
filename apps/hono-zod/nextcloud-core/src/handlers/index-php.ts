import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/avatar/:userId/:size/dark',
    sValidator(
      'param',
      z.object({
        userId: z.string().min(1),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guestFallback: z.stringbool().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/:userId/:size',
    sValidator(
      'param',
      z.object({
        userId: z.string().min(1),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({
        guestFallback: z.stringbool().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/index.php/csrftoken', (c) => { throw new Error('Not implemented') })
  .post(
    '/index.php/login/v2/poll',
    sValidator('json', z.object({ token: z.string().meta({ description: 'Token of the flow' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/v2',
    sValidator('header', z.object({ 'user-agent': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size',
    sValidator(
      'param',
      z.object({
        guestName: z.string(),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    sValidator(
      'query',
      z.object({
        darkTheme: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(false),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size/dark',
    sValidator(
      'param',
      z.object({
        guestName: z.string(),
        size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/confirm',
    sValidator(
      'json',
      z.object({ password: z.string().meta({ description: 'The password of the user' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/index.php/ocm-provider', (c) => { throw new Error('Not implemented') })
  .get(
    '/index.php/core/preview.png',
    sValidator(
      'query',
      z.object({
        file: z.string().default('').exactOptional(),
        x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        forceIcon: z.stringbool().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/preview',
    sValidator(
      'query',
      z.object({
        fileId: z.coerce.bigint().pipe(z.int64().min(1n)),
        x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
        a: z.stringbool().default(false).exactOptional(),
        forceIcon: z.stringbool().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/mimeicon',
    sValidator(
      'query',
      z.object({ mime: z.string().default('application/octet-stream').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/references/preview/:referenceId',
    sValidator('param', z.object({ referenceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/check',
    sValidator('json', z.object({ token: z.string().meta({ description: 'App password' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/success',
    sValidator('json', z.object({ token: z.string().meta({ description: 'App password' }) })),
    (c) => { throw new Error('Not implemented') },
  )
