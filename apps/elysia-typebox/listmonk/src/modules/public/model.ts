import { t, type UnwrapSchema } from 'elysia'

export const PublicModel = {
  getPublicListsResponse200: t.Array(
    t.Object({ uuid: t.Optional(t.String()), name: t.Optional(t.String()) }),
  ),
  handlePublicSubscriptionBody: t.Object({
    name: t.Optional(t.String()),
    email: t.Optional(t.String()),
    list_uuids: t.Optional(t.Array(t.String())),
  }),
  handlePublicSubscriptionResponse200: t.Object({ has_optin: t.Optional(t.Boolean()) }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
