import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ModifyRequestSchema } from '../components'

export const confirmThirdPartyHandler = new Hono().post(
  '/confirmThirdParty',
  tbValidator('json', ModifyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
