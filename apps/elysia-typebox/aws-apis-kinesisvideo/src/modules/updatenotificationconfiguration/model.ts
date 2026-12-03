import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationStatusSchema,
  NotificationDestinationConfigSchema,
} from '../../components/schemas'

export const UpdatenotificationconfigurationModel = {
  UpdateNotificationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNotificationConfigurationBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    NotificationConfiguration: t.Optional(
      t.Object(
        {
          Status: t.Optional(t.Intersect([ConfigurationStatusSchema, t.Unknown()])),
          DestinationConfig: t.Optional(
            t.Intersect([NotificationDestinationConfigSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
        },
      ),
    ),
  }),
} as const

export type UpdatenotificationconfigurationModel = {
  [k in keyof typeof UpdatenotificationconfigurationModel]: UnwrapSchema<
    (typeof UpdatenotificationconfigurationModel)[k]
  >
}
