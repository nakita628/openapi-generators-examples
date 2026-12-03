import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeelasticgpusModel = {
  GET_DescribeElasticGpusQuery: t.Object({
    ElasticGpuId: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 10, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeElasticGpus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeElasticGpusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeElasticGpusQuery: t.Object({
    Action: t.Literal('DescribeElasticGpus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeElasticGpusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeelasticgpusModel = {
  [k in keyof typeof ActionDescribeelasticgpusModel]: UnwrapSchema<
    (typeof ActionDescribeelasticgpusModel)[k]
  >
}
