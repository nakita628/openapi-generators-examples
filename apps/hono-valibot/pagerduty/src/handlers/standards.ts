import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StandardInclusionExclusionSchema } from '../components'

export const standardsHandler = new Hono()
  .get(
    '/standards',
    sValidator(
      'query',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resource_type: v.literal('technical_service'),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/standards/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          active: v.boolean(),
          values: v.partial(v.object({ regex: v.string() })),
          description: v.string(),
          inclusions: v.array(StandardInclusionExclusionSchema),
          exclusions: v.array(StandardInclusionExclusionSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type',
    sValidator('param', v.object({ resource_type: v.literal('technical_services') })),
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/standards/scores/:resource_type/:id',
    sValidator(
      'param',
      v.object({ id: v.string(), resource_type: v.literal('technical_services') }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
