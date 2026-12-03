import { t, type UnwrapSchema } from 'elysia'
import { RemoteStoreCommonRemoteStoreRestoreInfoSchema } from '../../components/schemas'

export const RemotestoreModel = {
  remoteStoreRestore0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    wait_for_completion: t.Optional(
      t.Boolean({
        description: 'Should this request wait until the operation has completed before returning.',
        default: false,
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  remoteStoreRestore0Body: t.Object(
    { indices: t.Array(t.String()) },
    { description: 'Comma-separated list of index IDs' },
  ),
  remoteStoreRestore0Response200: t.Object({
    accepted: t.Optional(t.Boolean()),
    remote_store: t.Optional(RemoteStoreCommonRemoteStoreRestoreInfoSchema),
  }),
} as const

export type RemotestoreModel = {
  [k in keyof typeof RemotestoreModel]: UnwrapSchema<(typeof RemotestoreModel)[k]>
}
