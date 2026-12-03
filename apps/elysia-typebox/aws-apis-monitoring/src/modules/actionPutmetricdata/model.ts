import { t, type UnwrapSchema } from 'elysia'
import { MetricDatumSchema } from '../../components/schemas'

export const ActionPutmetricdataModel = {
  GET_PutMetricDataQuery: t.Object({
    Namespace: t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 }),
    MetricData: t.Array(MetricDatumSchema),
    Action: t.Literal('PutMetricData'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutMetricDataQuery: t.Object({
    Action: t.Literal('PutMetricData'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutMetricDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutmetricdataModel = {
  [k in keyof typeof ActionPutmetricdataModel]: UnwrapSchema<(typeof ActionPutmetricdataModel)[k]>
}
