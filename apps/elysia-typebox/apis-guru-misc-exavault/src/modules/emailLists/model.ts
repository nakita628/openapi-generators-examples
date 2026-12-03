import { t, type UnwrapSchema } from 'elysia'

export const EmailListsModel = {
  getEmailListsQuery: t.Object({ include: t.Optional(t.String()) }),
  getEmailListsHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addEmailListHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addEmailListBody: t.Object(
    {
      emails: t.Array(t.String(), {
        example: ['johns@example.com', 'jdoe@example.com'],
        description: 'Array of email addresses to include in the email list. ',
      }),
      name: t.String({ example: 'My friends list', description: 'Name of the email list. ' }),
    },
    { title: 'AddEmailListRequestBody' },
  ),
  getEmailListByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getEmailListByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  getEmailListByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteEmailListByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteEmailListByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateEmailListByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateEmailListByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateEmailListByIdBody: t.Object(
    {
      emails: t.Optional(
        t.Array(t.String(), {
          example: ['yuk@example.com', 'jdoe@example.com'],
          description: 'Email addresses that replace existing list.',
        }),
      ),
      name: t.Optional(
        t.String({ example: 'My friends list', description: 'Name of the email list.' }),
      ),
    },
    { title: 'UpdateEmailListRequestBody' },
  ),
} as const

export type EmailListsModel = {
  [k in keyof typeof EmailListsModel]: UnwrapSchema<(typeof EmailListsModel)[k]>
}
