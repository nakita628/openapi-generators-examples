import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AdjustAuthorisationRequestSchema } from '../components'

export const adjustAuthorisationHandler = new Hono().post(
  '/adjustAuthorisation',
  tbValidator('json', AdjustAuthorisationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
