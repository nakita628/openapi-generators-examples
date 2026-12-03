import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StandardInclusionExclusionSchema } from '../components'

export const standardsHandler = new Hono()
  .get(
    '/standards',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        resource_type: z.literal('technical_service').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/standards/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        active: z.boolean().exactOptional(),
        values: z.object({ regex: z.string().exactOptional() }).exactOptional(),
        description: z.string().exactOptional(),
        inclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
        exclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type',
    sValidator('param', z.object({ resource_type: z.literal('technical_services') })),
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type/:id',
    sValidator(
      'param',
      z.object({ id: z.string(), resource_type: z.literal('technical_services') }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
