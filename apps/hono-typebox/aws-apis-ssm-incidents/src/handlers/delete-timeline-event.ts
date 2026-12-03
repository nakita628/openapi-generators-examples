import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteTimelineEventHandler = new Hono().post(
  '/deleteTimelineEvent',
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
      eventId: Type.String({
        minLength: 0,
        maxLength: 50,
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
      incidentRecordArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
