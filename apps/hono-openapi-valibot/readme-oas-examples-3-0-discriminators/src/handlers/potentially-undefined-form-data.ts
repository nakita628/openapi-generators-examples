import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  describeRoute({
    summary: 'Handling for potentially undefined formData',
    description:
      'This operation contains a schema that at one point produced an edgecase within the form system where `formData` was `undefined`.',
    tags: ['Quirks'],
    responses: { '200': { description: 'OK' } },
  }),
  validator(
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
