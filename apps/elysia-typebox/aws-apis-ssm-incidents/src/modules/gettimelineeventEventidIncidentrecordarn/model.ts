import { t, type UnwrapSchema } from 'elysia'

export const GettimelineeventEventidIncidentrecordarnModel = {
  GetTimelineEventQuery: t.Object({
    eventId: t.String({ minLength: 0, maxLength: 50 }),
    incidentRecordArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
    }),
  }),
  GetTimelineEventHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GettimelineeventEventidIncidentrecordarnModel = {
  [k in keyof typeof GettimelineeventEventidIncidentrecordarnModel]: UnwrapSchema<
    (typeof GettimelineeventEventidIncidentrecordarnModel)[k]
  >
}
