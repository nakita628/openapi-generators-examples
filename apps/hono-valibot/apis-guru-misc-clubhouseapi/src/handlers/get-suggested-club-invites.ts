import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
