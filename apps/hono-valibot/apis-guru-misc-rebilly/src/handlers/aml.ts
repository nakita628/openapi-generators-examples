import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  sValidator(
    'query',
    v.object({
      firstName: v.string(),
      lastName: v.string(),
      dob: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
  (c) => { throw new Error('Not implemented') },
)
