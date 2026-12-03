import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const UsersGetpresenceModel = {
  users_getPresenceQuery: t.Object({ token: t.String(), user: t.Optional(t.String()) }),
  users_getPresenceResponse200: t.Object(
    {
      auto_away: t.Optional(t.Boolean()),
      connection_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      last_activity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      manual_away: t.Optional(t.Boolean()),
      ok: DefsOkTrueSchema,
      online: t.Optional(t.Boolean()),
      presence: t.String(),
    },
    {
      title: 'API method: users.getPresence',
      description:
        'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    },
  ),
  users_getPresenceResponsedefault: t.Object(
    { error: t.String(), ok: DefsOkFalseSchema },
    {
      additionalProperties: t.Object({}),
      title: 'users.counts error schema',
      description: 'Schema for error response users.getPresence method',
    },
  ),
} as const

export type UsersGetpresenceModel = {
  [k in keyof typeof UsersGetpresenceModel]: UnwrapSchema<(typeof UsersGetpresenceModel)[k]>
}
