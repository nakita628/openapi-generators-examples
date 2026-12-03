import { t, type UnwrapSchema } from 'elysia'
import { GetMetricDataLabelTimezoneSchema, MetricDataQuerySchema } from '../../components/schemas'

export const ActionGetmetricdataModel = {
  GET_GetMetricDataQuery: t.Object({
    MetricDataQueries: t.Array(MetricDataQuerySchema),
    StartTime: t.Date(),
    EndTime: t.Date(),
    NextToken: t.Optional(t.String()),
    ScanBy: t.Optional(
      t.UnionEnum(['TimestampDescending', 'TimestampAscending'], { default: undefined }),
    ),
    MaxDatapoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    LabelOptions: t.Optional(
      t.ObjectString(
        { Timezone: t.Optional(t.Intersect([GetMetricDataLabelTimezoneSchema, t.Unknown()])) },
        {
          description:
            '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
        },
      ),
    ),
    Action: t.Literal('GetMetricData'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetMetricDataQuery: t.Object({
    MaxDatapoints: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetMetricData'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmetricdataModel = {
  [k in keyof typeof ActionGetmetricdataModel]: UnwrapSchema<(typeof ActionGetmetricdataModel)[k]>
}
