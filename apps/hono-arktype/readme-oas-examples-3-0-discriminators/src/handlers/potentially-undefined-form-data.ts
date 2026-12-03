import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  sValidator(
    'json',
    type(type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" })).or(
      type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
