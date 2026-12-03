import { t, type UnwrapSchema } from 'elysia'
import {
  ListedSandboxSchema,
  SandboxForkResultSchema,
  SandboxMetricSchema,
} from '../../components/schemas'

export const SandboxesModel = {
  getSandboxesQuery: t.Object({ metadata: t.Optional(t.String()) }),
  getSandboxesResponse200: t.Array(ListedSandboxSchema),
  getSandboxesMetricsQuery: t.Object({
    sandbox_ids: t.Array(t.String(), { maxItems: 100, uniqueItems: true }),
  }),
  getSandboxesBySandboxIDLogsParams: t.Object({ sandboxID: t.String() }),
  getSandboxesBySandboxIDLogsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 1000 }),
    ),
  }),
  getSandboxesBySandboxIDParams: t.Object({ sandboxID: t.String() }),
  deleteSandboxesBySandboxIDParams: t.Object({ sandboxID: t.String() }),
  getSandboxesBySandboxIDMetricsParams: t.Object({ sandboxID: t.String() }),
  getSandboxesBySandboxIDMetricsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    end: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Unix timestamp for the end of the interval, in seconds, for which the metrics',
      }),
    ),
  }),
  getSandboxesBySandboxIDMetricsResponse200: t.Array(SandboxMetricSchema),
  postSandboxesBySandboxIDPauseParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDResumeParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDForkParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDForkResponse201: t.Array(SandboxForkResultSchema),
  postSandboxesBySandboxIDConnectParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDTimeoutParams: t.Object({ sandboxID: t.String() }),
  putSandboxesBySandboxIDPausedRetentionParams: t.Object({ sandboxID: t.String() }),
  putSandboxesBySandboxIDNetworkParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDRefreshesParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDSnapshotsParams: t.Object({ sandboxID: t.String() }),
  postSandboxesBySandboxIDSnapshotsHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
} as const

export type SandboxesModel = {
  [k in keyof typeof SandboxesModel]: UnwrapSchema<(typeof SandboxesModel)[k]>
}
