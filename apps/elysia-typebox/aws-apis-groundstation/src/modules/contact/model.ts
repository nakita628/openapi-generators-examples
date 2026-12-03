import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ContactModel = {
  DescribeContactParams: t.Object({
    contactId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribeContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelContactParams: t.Object({
    contactId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  CancelContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReserveContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ReserveContactBody: t.Object({
    endTime: t.Date({ description: 'End time of a contact in UTC.' }),
    groundStation: t.String({
      pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
      minLength: 4,
      maxLength: 500,
      description: 'Name of a ground station.',
    }),
    missionProfileArn: t.String({ description: 'ARN of a mission profile.' }),
    satelliteArn: t.String({ description: 'ARN of a satellite' }),
    startTime: t.Date({ description: 'Start time of a contact in UTC.' }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Tags assigned to a contact.' }),
    ),
  }),
} as const

export type ContactModel = {
  [k in keyof typeof ContactModel]: UnwrapSchema<(typeof ContactModel)[k]>
}
