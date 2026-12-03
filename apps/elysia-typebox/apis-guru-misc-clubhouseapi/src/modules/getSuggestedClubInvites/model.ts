import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedClubInvitesModel = {
  postGet_suggested_club_invitesBody: t.Object({}),
} as const

export type GetSuggestedClubInvitesModel = {
  [k in keyof typeof GetSuggestedClubInvitesModel]: UnwrapSchema<
    (typeof GetSuggestedClubInvitesModel)[k]
  >
}
