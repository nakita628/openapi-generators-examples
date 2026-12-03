import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
