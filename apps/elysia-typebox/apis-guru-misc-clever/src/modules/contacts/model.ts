import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  getContactsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
  }),
  getContactParams: t.Object({ id: t.String() }),
  getDistrictForStudentContactParams: t.Object({ id: t.String() }),
  getStudentForContactParams: t.Object({ id: t.String() }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
