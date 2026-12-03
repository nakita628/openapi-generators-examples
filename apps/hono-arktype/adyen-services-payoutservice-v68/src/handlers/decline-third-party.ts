import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ModifyRequestSchema } from '../components'

export const declineThirdPartyHandler = new Hono().post(
  '/declineThirdParty',
  sValidator('json', ModifyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
