import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribedatasharesforproducerModel = {
  GET_DescribeDataSharesForProducerQuery: t.Object({
    ProducerArn: t.Optional(t.String({ maxLength: 2147483647 })),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED'], {
        default: undefined,
      }),
    ),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeDataSharesForProducer'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeDataSharesForProducerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDataSharesForProducerQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDataSharesForProducer'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeDataSharesForProducerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedatasharesforproducerModel = {
  [k in keyof typeof ActionDescribedatasharesforproducerModel]: UnwrapSchema<
    (typeof ActionDescribedatasharesforproducerModel)[k]
  >
}
