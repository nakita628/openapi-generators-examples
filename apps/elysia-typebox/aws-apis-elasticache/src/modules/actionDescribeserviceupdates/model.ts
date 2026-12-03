import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeserviceupdatesModel = {
  GET_DescribeServiceUpdatesQuery: t.Object({
    ServiceUpdateName: t.Optional(t.String()),
    ServiceUpdateStatus: t.Optional(
      t.Array(t.UnionEnum(['available', 'cancelled', 'expired'], { default: undefined }), {
        maxItems: 3,
      }),
    ),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeServiceUpdates'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeServiceUpdatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeServiceUpdatesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeServiceUpdates'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeServiceUpdatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeserviceupdatesModel = {
  [k in keyof typeof ActionDescribeserviceupdatesModel]: UnwrapSchema<
    (typeof ActionDescribeserviceupdatesModel)[k]
  >
}
