import { t, type UnwrapSchema } from 'elysia'

export const OpentelemetryProtoCollectorTraceV1TraceserviceModel = {
  postOtlpGrpcTracesBody: t.Object({}),
} as const

export type OpentelemetryProtoCollectorTraceV1TraceserviceModel = {
  [k in keyof typeof OpentelemetryProtoCollectorTraceV1TraceserviceModel]: UnwrapSchema<
    (typeof OpentelemetryProtoCollectorTraceV1TraceserviceModel)[k]
  >
}
