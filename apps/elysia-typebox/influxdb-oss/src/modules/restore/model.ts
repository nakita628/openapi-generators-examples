import { t, type UnwrapSchema } from 'elysia'

export const RestoreModel = {
  PostRestoreKVHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.Literal('application/octet-stream', { default: 'application/octet-stream' }),
    ),
  }),
  PostRestoreKVResponse200: t.Object({
    token: t.Optional(
      t.String({
        description:
          'token is the root token for the instance after restore (this is overwritten during the restore)',
      }),
    ),
  }),
  PostRestoreSQLHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.Literal('application/octet-stream', { default: 'application/octet-stream' }),
    ),
  }),
  PostRestoreBucketIDParams: t.Object({ bucketID: t.String() }),
  PostRestoreBucketIDHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-type': t.Optional(
      t.Literal('application/octet-stream', { default: 'application/octet-stream' }),
    ),
  }),
  PostRestoreBucketIDResponse200: t.String({ format: 'byte' }),
  PostRestoreBucketMetadataHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostRestoreShardIdParams: t.Object({ shardID: t.String() }),
  PostRestoreShardIdHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.Literal('application/octet-stream', { default: 'application/octet-stream' }),
    ),
  }),
} as const

export type RestoreModel = {
  [k in keyof typeof RestoreModel]: UnwrapSchema<(typeof RestoreModel)[k]>
}
