import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SubmitRequestSchema } from '../components'

export const submitThirdPartyHandler = new Hono().post(
  '/submitThirdParty',
  sValidator('json', SubmitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
