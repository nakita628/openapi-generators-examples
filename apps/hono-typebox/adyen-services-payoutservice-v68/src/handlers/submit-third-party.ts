import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SubmitRequestSchema } from '../components'

export const submitThirdPartyHandler = new Hono().post(
  '/submitThirdParty',
  tbValidator('json', SubmitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
