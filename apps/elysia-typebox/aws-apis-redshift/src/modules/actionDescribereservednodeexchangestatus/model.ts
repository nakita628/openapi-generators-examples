import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribereservednodeexchangestatusModel = {
  GET_DescribeReservedNodeExchangeStatusQuery: t.Object({
    ReservedNodeId: t.Optional(t.String({ maxLength: 2147483647 })),
    ReservedNodeExchangeRequestId: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeReservedNodeExchangeStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeReservedNodeExchangeStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedNodeExchangeStatusQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedNodeExchangeStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeReservedNodeExchangeStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservednodeexchangestatusModel = {
  [k in keyof typeof ActionDescribereservednodeexchangestatusModel]: UnwrapSchema<
    (typeof ActionDescribereservednodeexchangestatusModel)[k]
  >
}
