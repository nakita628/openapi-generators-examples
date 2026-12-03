import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  sValidator(
    'json',
    z.xor([
      z.intersection(
        ApplicationApprovedEventSchema,
        z.object({ event_type: z.literal('application_approved') }),
      ),
      z.intersection(
        ApplicationDeniedEventSchema,
        z.object({ event_type: z.literal('application_denied') }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
