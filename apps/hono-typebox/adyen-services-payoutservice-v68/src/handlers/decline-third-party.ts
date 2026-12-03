import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ModifyRequestSchema } from '../components'

export const declineThirdPartyHandler = new Hono().post(
  '/declineThirdParty',
  tbValidator('json', ModifyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
