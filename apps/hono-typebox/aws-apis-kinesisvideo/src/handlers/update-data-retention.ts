import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateDataRetentionHandler = new Hono().post(
  '/updateDataRetention',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      StreamName: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_.-]+',
          minLength: 1,
          maxLength: 256,
          description: 'The name of the stream whose retention period you want to change.',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
        }),
      ),
      CurrentVersion: Type.String({
        pattern: '[a-zA-Z0-9]+',
        minLength: 1,
        maxLength: 64,
        description:
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
      }),
      Operation: Type.Union(
        [Type.Literal('INCREASE_DATA_RETENTION'), Type.Literal('DECREASE_DATA_RETENTION')],
        { description: 'Indicates whether you want to increase or decrease the retention period.' },
      ),
      DataRetentionChangeInHours: Type.Integer({
        minimum: 1,
        description:
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
