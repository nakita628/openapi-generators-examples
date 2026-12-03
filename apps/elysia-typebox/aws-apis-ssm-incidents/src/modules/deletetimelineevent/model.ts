import { t, type UnwrapSchema } from 'elysia'

export const DeletetimelineeventModel = {
  DeleteTimelineEventHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteTimelineEventBody: t.Object({
    eventId: t.String({
      minLength: 0,
      maxLength: 50,
      description:
        "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
    }),
    incidentRecordArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
    }),
  }),
} as const

export type DeletetimelineeventModel = {
  [k in keyof typeof DeletetimelineeventModel]: UnwrapSchema<(typeof DeletetimelineeventModel)[k]>
}
