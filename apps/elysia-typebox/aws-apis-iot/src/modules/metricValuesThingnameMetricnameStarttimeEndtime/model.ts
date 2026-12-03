import { t, type UnwrapSchema } from 'elysia'

export const MetricValuesThingnameMetricnameStarttimeEndtimeModel = {
  ListMetricValuesQuery: t.Object({
    thingName: t.String({ minLength: 1, maxLength: 128 }),
    metricName: t.String(),
    dimensionName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    dimensionValueOperator: t.Optional(t.UnionEnum(['IN', 'NOT_IN'], { default: undefined })),
    startTime: t.Date(),
    endTime: t.Date(),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListMetricValuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type MetricValuesThingnameMetricnameStarttimeEndtimeModel = {
  [k in keyof typeof MetricValuesThingnameMetricnameStarttimeEndtimeModel]: UnwrapSchema<
    (typeof MetricValuesThingnameMetricnameStarttimeEndtimeModel)[k]
  >
}
