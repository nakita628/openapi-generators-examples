import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const CustomMetricModel = {
  DescribeCustomMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeCustomMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCustomMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateCustomMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCustomMetricBody: t.Object({
    displayName: t.Optional(
      t.String({
        pattern: '[\\p{Graph}\\x20]*',
        maxLength: 128,
        description:
          " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
      }),
    ),
    metricType: t.UnionEnum(['string-list', 'ip-address-list', 'number-list', 'number'], {
      description:
        '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      default: undefined,
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: ' Metadata that can be used to manage the custom metric. ',
      }),
    ),
    clientRequestToken: t.String({
      pattern: '^[a-zA-Z0-9-_]+$',
      minLength: 1,
      maxLength: 64,
      description:
        'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
    }),
  }),
  DeleteCustomMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteCustomMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCustomMetricParams: t.Object({
    metricName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateCustomMetricHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCustomMetricBody: t.Object({
    displayName: t.String({
      pattern: '[\\p{Graph}\\x20]*',
      maxLength: 128,
      description:
        " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
    }),
  }),
} as const

export type CustomMetricModel = {
  [k in keyof typeof CustomMetricModel]: UnwrapSchema<(typeof CustomMetricModel)[k]>
}
