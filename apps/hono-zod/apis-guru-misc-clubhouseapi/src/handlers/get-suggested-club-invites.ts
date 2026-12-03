import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
