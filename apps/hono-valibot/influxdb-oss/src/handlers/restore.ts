import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BucketMetadataManifestSchema } from '../components'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'content-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
          ),
        ),
        'content-type': v.optional(
          v.literal('application/octet-stream'),
          'application/octet-stream',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/sql',
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'content-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          ),
        ),
        'content-type': v.optional(
          v.literal('application/octet-stream'),
          'application/octet-stream',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucket/:bucketID',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'content-type': v.optional(
          v.literal('application/octet-stream'),
          'application/octet-stream',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucketMetadata',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', BucketMetadataManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/shards/:shardID',
    sValidator('param', v.object({ shardID: v.string() })),
    sValidator(
      'header',
      v.object({
        'zap-trace-span': v.optional(v.string()),
        'content-encoding': v.pipe(
          v.optional(v.picklist(['gzip', 'identity']), 'identity'),
          v.description(
            'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
          ),
        ),
        'content-type': v.optional(
          v.literal('application/octet-stream'),
          'application/octet-stream',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
