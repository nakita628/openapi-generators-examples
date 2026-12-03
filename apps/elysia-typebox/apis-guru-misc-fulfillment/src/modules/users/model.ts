import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersMeResponse200: t.Object(
    {
      apiKey: t.Optional(t.String({ description: 'Depricated', deprecated: true })),
      contactInfo: t.Optional(
        t.Object(
          {
            apiKey: t.Optional(t.String({ description: 'Depricated', deprecated: true })),
            contactInfo: t.Optional(t.Unknown()),
            createDate: t.Optional(t.Date()),
            deptLeader: t.Optional(t.Boolean({ deprecated: true })),
            id: t.Integer({ maximum: 9007199254740991 }),
            merchant: t.Optional(
              t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
            ),
            name: t.Optional(t.String()),
            status: t.Optional(t.Boolean()),
            updatedAt: t.Optional(t.Date()),
            updatedBy: t.Optional(t.Date()),
            username: t.Optional(t.String()),
          },
          { title: 'UserContact.v2', description: '' },
        ),
      ),
      createDate: t.Optional(t.Date()),
      deptLeader: t.Optional(t.Boolean({ deprecated: true })),
      id: t.Integer({ maximum: 9007199254740991 }),
      merchant: t.Optional(t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991 })) })),
      name: t.Optional(t.String()),
      status: t.Optional(t.Boolean()),
      updatedAt: t.Optional(t.Date()),
      updatedBy: t.Optional(t.Date()),
      username: t.Optional(t.String()),
    },
    { title: 'UserContact.v2', description: '' },
  ),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
