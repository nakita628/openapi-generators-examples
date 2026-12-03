import { t, type UnwrapSchema } from 'elysia'

export const BackupModel = {
  GetBackupKVHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetBackupMetadataHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'accept-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        default: 'identity',
      }),
    ),
  }),
  GetBackupShardIdParams: t.Object({
    shardID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetBackupShardIdQuery: t.Object({ since: t.Optional(t.Date()) }),
  GetBackupShardIdHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'accept-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        default: 'identity',
      }),
    ),
    'gzip-compression-level': t.Optional(
      t.UnionEnum(['none', 'default', 'speedy', 'full'], { default: undefined }),
    ),
  }),
} as const

export type BackupModel = { [k in keyof typeof BackupModel]: UnwrapSchema<(typeof BackupModel)[k]> }
