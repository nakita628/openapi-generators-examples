import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BucketMetadataManifestSchema } from '../components'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          })
          .exactOptional(),
        'content-type': z
          .literal('application/octet-stream')
          .default('application/octet-stream')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/sql',
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          })
          .exactOptional(),
        'content-type': z
          .literal('application/octet-stream')
          .default('application/octet-stream')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucket/:bucketID',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-type': z
          .literal('application/octet-stream')
          .default('application/octet-stream')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucketMetadata',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', BucketMetadataManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/shards/:shardID',
    sValidator('param', z.object({ shardID: z.string() })),
    sValidator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        'content-encoding': z
          .enum(['gzip', 'identity'])
          .default('identity')
          .meta({
            description:
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          })
          .exactOptional(),
        'content-type': z
          .literal('application/octet-stream')
          .default('application/octet-stream')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
