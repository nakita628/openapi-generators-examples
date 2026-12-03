import { t, type UnwrapSchema } from 'elysia'
import {
  MetricStreamFilterSchema,
  MetricStreamStatisticsConfigurationSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionPutmetricstreamModel = {
  GET_PutMetricStreamQuery: t.Object({
    Name: t.String({ minLength: 1, maxLength: 255 }),
    IncludeFilters: t.Optional(t.Array(MetricStreamFilterSchema)),
    ExcludeFilters: t.Optional(t.Array(MetricStreamFilterSchema)),
    FirehoseArn: t.String({ minLength: 1, maxLength: 1024 }),
    RoleArn: t.String({ minLength: 1, maxLength: 1024 }),
    OutputFormat: t.UnionEnum(['json', 'opentelemetry0.7'], { default: undefined }),
    Tags: t.Optional(t.Array(TagSchema)),
    StatisticsConfigurations: t.Optional(t.Array(MetricStreamStatisticsConfigurationSchema)),
    IncludeLinkedAccountsMetrics: t.Optional(t.Boolean()),
    Action: t.Literal('PutMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutMetricStreamQuery: t.Object({
    Action: t.Literal('PutMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutmetricstreamModel = {
  [k in keyof typeof ActionPutmetricstreamModel]: UnwrapSchema<
    (typeof ActionPutmetricstreamModel)[k]
  >
}
