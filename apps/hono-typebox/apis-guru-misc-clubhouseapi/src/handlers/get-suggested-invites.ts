import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
