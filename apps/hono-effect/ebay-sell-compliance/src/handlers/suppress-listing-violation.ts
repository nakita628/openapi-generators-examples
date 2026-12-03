import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SuppressViolationRequestSchema } from '../components'

export const suppressListingViolationHandler = new Hono().post(
  '/suppress_listing_violation',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      SuppressViolationRequestSchema.annotate({
        description: 'This type is the base request type of the SuppressViolation method.',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
