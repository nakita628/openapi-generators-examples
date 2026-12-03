import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statusDashboardsHandler = new Hono()
  .get(
    '/status_dashboards',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id/service_impacts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug',
    sValidator('param', v.object({ url_slug: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    sValidator('param', v.object({ url_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
