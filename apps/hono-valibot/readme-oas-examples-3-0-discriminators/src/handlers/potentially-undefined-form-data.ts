import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  sValidator(
    'json',
    v.union([
      v.intersect([
        ApplicationApprovedEventSchema,
        v.object({ event_type: v.literal('application_approved') }),
      ]),
      v.intersect([
        ApplicationDeniedEventSchema,
        v.object({ event_type: v.literal('application_denied') }),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
