import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type(type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" })).or(
      type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
