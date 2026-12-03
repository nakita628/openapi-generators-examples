import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcapacityreservationusageModel = {
  GET_GetCapacityReservationUsageQuery: t.Object({
    CapacityReservationId: t.String(),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetCapacityReservationUsage'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetCapacityReservationUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetCapacityReservationUsageQuery: t.Object({
    Action: t.Literal('GetCapacityReservationUsage'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetCapacityReservationUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcapacityreservationusageModel = {
  [k in keyof typeof ActionGetcapacityreservationusageModel]: UnwrapSchema<
    (typeof ActionGetcapacityreservationusageModel)[k]
  >
}
