import { Hono } from 'hono'
import { postGetSuggestedInvitesHandler } from '../routes'

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  postGetSuggestedInvitesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
