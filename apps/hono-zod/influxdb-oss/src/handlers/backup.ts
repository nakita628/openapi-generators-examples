import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const backupHandler = new Hono()
  .get(
    '/backup/kv',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/metadata',
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'accept-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/backup/shards/:shardID',
    sValidator('param', z.object({ shardID: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ since: z.iso.datetime({ offset: true }).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'accept-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          })
          .exactOptional(),
        'gzip-compression-level': z.enum(['none', 'default', 'speedy', 'full']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
