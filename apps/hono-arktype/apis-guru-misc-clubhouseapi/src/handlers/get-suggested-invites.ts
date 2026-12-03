import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
