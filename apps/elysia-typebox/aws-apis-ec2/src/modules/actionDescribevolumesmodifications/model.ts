import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribevolumesmodificationsModel = {
  GET_DescribeVolumesModificationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    VolumeId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeVolumesModifications'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVolumesModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVolumesModificationsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVolumesModifications'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVolumesModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevolumesmodificationsModel = {
  [k in keyof typeof ActionDescribevolumesmodificationsModel]: UnwrapSchema<
    (typeof ActionDescribevolumesmodificationsModel)[k]
  >
}
