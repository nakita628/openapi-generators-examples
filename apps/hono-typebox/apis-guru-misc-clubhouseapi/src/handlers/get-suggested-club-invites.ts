import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
