import { Elysia, t } from 'elysia'
import { GetSuggestedClubInvitesModel } from './model'

export const getSuggestedClubInvites = new Elysia().post(
  '/get_suggested_club_invites',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: GetSuggestedClubInvitesModel.postGet_suggested_club_invitesBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'find users to invite to clubs based on phone number',
      operationId: 'postGet_suggested_club_invites',
    },
  },
)
