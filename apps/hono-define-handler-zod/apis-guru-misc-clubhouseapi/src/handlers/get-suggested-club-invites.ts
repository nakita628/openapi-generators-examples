import { Hono } from 'hono'
import { postGetSuggestedClubInvitesHandler } from '../routes'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  postGetSuggestedClubInvitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
