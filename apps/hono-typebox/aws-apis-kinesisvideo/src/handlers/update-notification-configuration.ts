import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConfigurationStatusSchema, NotificationDestinationConfigSchema } from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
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
          description:
            'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ),
      StreamARN: Type.Optional(
        Type.String({
          pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
          minLength: 1,
          maxLength: 1024,
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ),
      NotificationConfiguration: Type.Optional(
        Type.Object(
          {
            Status: Type.Optional(
              Type.Intersect([
                ConfigurationStatusSchema,
                Type.Any({
                  description: 'Indicates if a notification configuration is enabled or disabled.',
                }),
              ]),
            ),
            DestinationConfig: Type.Optional(
              Type.Intersect([
                NotificationDestinationConfigSchema,
                Type.Any({
                  description:
                    'The destination information required to deliver a notification to a customer.',
                }),
              ]),
            ),
          },
          {
            description:
              'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
