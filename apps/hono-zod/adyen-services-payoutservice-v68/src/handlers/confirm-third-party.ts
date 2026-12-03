import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ModifyRequestSchema } from '../components'

export const confirmThirdPartyHandler = new Hono().post(
  '/confirmThirdParty',
  sValidator('json', ModifyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
