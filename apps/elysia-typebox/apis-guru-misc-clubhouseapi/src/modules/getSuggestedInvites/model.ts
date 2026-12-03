import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedInvitesModel = { postGet_suggested_invitesBody: t.Object({}) } as const

export type GetSuggestedInvitesModel = {
  [k in keyof typeof GetSuggestedInvitesModel]: UnwrapSchema<(typeof GetSuggestedInvitesModel)[k]>
}
