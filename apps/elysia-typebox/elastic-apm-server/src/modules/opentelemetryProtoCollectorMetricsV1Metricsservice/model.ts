import { t, type UnwrapSchema } from 'elysia'

export const OpentelemetryProtoCollectorMetricsV1MetricsserviceModel = {
  postOtlpGrpcMetricsBody: t.Object({}),
} as const

export type OpentelemetryProtoCollectorMetricsV1MetricsserviceModel = {
  [k in keyof typeof OpentelemetryProtoCollectorMetricsV1MetricsserviceModel]: UnwrapSchema<
    (typeof OpentelemetryProtoCollectorMetricsV1MetricsserviceModel)[k]
  >
}
