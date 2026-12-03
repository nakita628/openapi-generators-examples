import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
