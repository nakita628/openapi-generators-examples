import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    sValidator('query', z.object({ type: z.enum(['mobile', 'web']).exactOptional() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/session_configurations',
    sValidator('query', z.object({ type: z.enum(['mobile', 'web']) })),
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
        session_configuration: z.object({
          absolute_session_ttl: z
            .int()
            .min(600)
            .max(18144000)
            .meta({ description: 'Absolute session time to live in seconds', examples: [3600] }),
          idle_session_ttl: z
            .int()
            .min(60)
            .max(15552000)
            .meta({ description: 'Idle session time to live in seconds', examples: [600] }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session_configurations',
    sValidator('query', z.object({ type: z.enum(['mobile', 'web']) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
