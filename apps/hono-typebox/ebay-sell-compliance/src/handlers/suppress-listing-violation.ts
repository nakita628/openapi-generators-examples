import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SuppressViolationRequestSchema } from '../components'

export const suppressListingViolationHandler = new Hono().post(
  '/suppress_listing_violation',
  tbValidator('json', SuppressViolationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
