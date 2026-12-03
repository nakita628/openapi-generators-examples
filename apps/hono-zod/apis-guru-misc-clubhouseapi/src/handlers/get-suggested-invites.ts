import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
