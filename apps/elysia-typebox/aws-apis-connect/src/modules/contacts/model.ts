import { t, type UnwrapSchema } from 'elysia'
import { ReferenceSchema } from '../../components/schemas'

export const ContactsModel = {
  DescribeContactParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactId: t.String({ minLength: 1, maxLength: 256 }),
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
  UpdateContactParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    ContactId: t.String({ minLength: 1, maxLength: 256 }),
  }),
  UpdateContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateContactBody: t.Object({
    Name: t.Optional(
      t.String({ minLength: 0, maxLength: 512, description: 'The name of the contact.' }),
    ),
    Description: t.Optional(
      t.String({ minLength: 0, maxLength: 4096, description: 'The description of the contact.' }),
    ),
    References: t.Optional(
      t.Record(t.String(), ReferenceSchema, {
        description: 'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
      }),
    ),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
