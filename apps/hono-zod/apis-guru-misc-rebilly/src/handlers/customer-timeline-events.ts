import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceIdSchema } from '../components'

export const customerTimelineEventsHandler = new Hono().get(
  '/customer-timeline-events',
  sValidator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
