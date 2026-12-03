import { t, type UnwrapSchema } from 'elysia'
import { TStampSchema } from '../../components/schemas'

export const ActionDescribeupdateactionsModel = {
  GET_DescribeUpdateActionsQuery: t.Object({
    ServiceUpdateName: t.Optional(t.String()),
    ReplicationGroupIds: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    CacheClusterIds: t.Optional(t.Array(t.String(), { maxItems: 20 })),
    Engine: t.Optional(t.String()),
    ServiceUpdateStatus: t.Optional(
      t.Array(t.UnionEnum(['available', 'cancelled', 'expired'], { default: undefined }), {
        maxItems: 3,
      }),
    ),
    ServiceUpdateTimeRange: t.Optional(
      t.ObjectString(
        {
          StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
          EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
        },
        {
          description:
            'Filters update actions from the service updates that are in available status during the time range.',
        },
      ),
    ),
    UpdateActionStatus: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'not-applied',
            'waiting-to-start',
            'in-progress',
            'stopping',
            'stopped',
            'complete',
            'scheduling',
            'scheduled',
            'not-applicable',
          ],
          { default: undefined },
        ),
        { maxItems: 9 },
      ),
    ),
    ShowNodeLevelUpdateStatus: t.Optional(t.Boolean()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeUpdateActions'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeUpdateActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeUpdateActionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeUpdateActions'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeUpdateActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeupdateactionsModel = {
  [k in keyof typeof ActionDescribeupdateactionsModel]: UnwrapSchema<
    (typeof ActionDescribeupdateactionsModel)[k]
  >
}
