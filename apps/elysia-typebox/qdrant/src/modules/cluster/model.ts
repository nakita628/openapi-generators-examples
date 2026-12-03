import { t, type UnwrapSchema } from 'elysia'
import {
  ClusterStatusSchema,
  DistributedTelemetryDataSchema,
  UsageSchema,
} from '../../components/schemas'

export const ClusterModel = {
  cluster_statusResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(ClusterStatusSchema),
  }),
  cluster_telemetryQuery: t.Object({
    details_level: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 60 })),
  }),
  cluster_telemetryResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(DistributedTelemetryDataSchema),
  }),
  recover_current_peerResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  remove_peerParams: t.Object({ peer_id: t.Integer({ maximum: 9007199254740991 }) }),
  remove_peerQuery: t.Object({
    timeout: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    force: t.Optional(t.Boolean({ default: false })),
  }),
  remove_peerResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
} as const

export type ClusterModel = {
  [k in keyof typeof ClusterModel]: UnwrapSchema<(typeof ClusterModel)[k]>
}
