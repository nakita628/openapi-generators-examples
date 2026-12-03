import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SuppressViolationRequestSchema } from '../components'

export const suppressListingViolationHandler = new Hono().post(
  '/suppress_listing_violation',
  sValidator(
    'json',
    v.pipe(
      SuppressViolationRequestSchema,
      v.description('This type is the base request type of the SuppressViolation method.'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
