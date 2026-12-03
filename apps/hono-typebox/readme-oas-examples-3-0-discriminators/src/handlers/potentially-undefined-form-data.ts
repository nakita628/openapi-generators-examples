import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([
        ApplicationApprovedEventSchema,
        Type.Object({ event_type: Type.Literal('application_approved') }),
      ]),
      Type.Intersect([
        ApplicationDeniedEventSchema,
        Type.Object({ event_type: Type.Literal('application_denied') }),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
