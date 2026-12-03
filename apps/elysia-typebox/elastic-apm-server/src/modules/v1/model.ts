import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  postOtlpHttpMetricsBody: t.Object({}),
  postOtlpHttpTracesBody: t.Object({}),
  postOtlpHttpLogsBody: t.Object({}),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
