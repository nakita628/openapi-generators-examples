import { t, type UnwrapSchema } from 'elysia'

export const UpdatedataretentionModel = {
  UpdateDataRetentionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDataRetentionBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description: 'The name of the stream whose retention period you want to change.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
      }),
    ),
    CurrentVersion: t.String({
      pattern: '[a-zA-Z0-9]+',
      minLength: 1,
      maxLength: 64,
      description:
        'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
    }),
    Operation: t.UnionEnum(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION'], {
      description: 'Indicates whether you want to increase or decrease the retention period.',
      default: undefined,
    }),
    DataRetentionChangeInHours: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
    }),
  }),
} as const

export type UpdatedataretentionModel = {
  [k in keyof typeof UpdatedataretentionModel]: UnwrapSchema<(typeof UpdatedataretentionModel)[k]>
}
