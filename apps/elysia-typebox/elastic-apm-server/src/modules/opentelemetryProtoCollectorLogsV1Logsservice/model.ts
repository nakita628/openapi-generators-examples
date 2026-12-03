import { t, type UnwrapSchema } from 'elysia'

export const OpentelemetryProtoCollectorLogsV1LogsserviceModel = {
  postOtlpGrpcLogsBody: t.Object({}),
} as const

export type OpentelemetryProtoCollectorLogsV1LogsserviceModel = {
  [k in keyof typeof OpentelemetryProtoCollectorLogsV1LogsserviceModel]: UnwrapSchema<
    (typeof OpentelemetryProtoCollectorLogsV1LogsserviceModel)[k]
  >
}
