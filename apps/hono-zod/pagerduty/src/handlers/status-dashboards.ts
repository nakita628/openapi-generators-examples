import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statusDashboardsHandler = new Hono()
  .get(
    '/status_dashboards',
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id/service_impacts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug',
    sValidator('param', z.object({ url_slug: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    sValidator('param', z.object({ url_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
