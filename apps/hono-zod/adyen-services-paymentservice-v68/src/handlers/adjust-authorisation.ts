import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AdjustAuthorisationRequestSchema } from '../components'

export const adjustAuthorisationHandler = new Hono().post(
  '/adjustAuthorisation',
  sValidator('json', AdjustAuthorisationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
