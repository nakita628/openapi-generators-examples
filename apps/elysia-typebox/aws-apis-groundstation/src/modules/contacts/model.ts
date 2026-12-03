import { t, type UnwrapSchema } from 'elysia'
import { ContactStatusSchema } from '../../components/schemas'

export const ContactsModel = {
  ListContactsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListContactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListContactsBody: t.Object({
    endTime: t.Date({ description: 'End time of a contact in UTC.' }),
    groundStation: t.Optional(
      t.String({
        pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
        minLength: 4,
        maxLength: 500,
        description: 'Name of a ground station.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 0, maximum: 100, description: 'Maximum number of contacts returned.' }),
    ),
    missionProfileArn: t.Optional(t.String({ description: 'ARN of a mission profile.' })),
    nextToken: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-/+_.=]+$',
        minLength: 3,
        maxLength: 1000,
        description:
          'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
      }),
    ),
    satelliteArn: t.Optional(t.String({ description: 'ARN of a satellite.' })),
    startTime: t.Date({ description: 'Start time of a contact in UTC.' }),
    statusList: t.Array(ContactStatusSchema, {
      minItems: 0,
      maxItems: 500,
      description: 'Status of a contact reservation.',
    }),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
