import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const customMetricHandler = new Hono()
  .get(
    '/custom-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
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
        displayName: Type.Optional(
          Type.String({
            pattern: '[\\p{Graph}\\x20]*',
            maxLength: 128,
            description:
              " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
          }),
        ),
        metricType: Type.Union(
          [
            Type.Literal('string-list'),
            Type.Literal('ip-address-list'),
            Type.Literal('number-list'),
            Type.Literal('number'),
          ],
          {
            description:
              '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
          },
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: ' Metadata that can be used to manage the custom metric. ',
          }),
        ),
        clientRequestToken: Type.String({
          pattern: '^[a-zA-Z0-9-_]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom-metric/:metricName',
    tbValidator(
      'param',
      Type.Object({
        metricName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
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
        displayName: Type.String({
          pattern: '[\\p{Graph}\\x20]*',
          maxLength: 128,
          description:
            " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
