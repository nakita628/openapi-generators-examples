import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BucketMetadataManifestSchema } from '../components'

export const restoreHandler = new Hono()
  .post(
    '/restore/kv',
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/sql',
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucket/:bucketID',
    tbValidator('param', Type.Object({ bucketID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-type': Type.Optional(
          Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/bucketMetadata',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', BucketMetadataManifestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restore/shards/:shardID',
    tbValidator('param', Type.Object({ shardID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zap-trace-span': Type.Optional(Type.String()),
        'content-encoding': Type.Optional(
          Type.Union([Type.Literal('gzip'), Type.Literal('identity')], {
            description:
              'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
            default: 'identity',
          }),
        ),
        'content-type': Type.Optional(
          Type.Literal('application/octet-stream', { default: 'application/octet-stream' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
