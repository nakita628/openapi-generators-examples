import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const statusDashboardsHandler = new Hono()
  .get('/status_dashboards', sValidator('header', type({ accept: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/status_dashboards/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id/service_impacts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug',
    sValidator('param', type({ url_slug: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    sValidator('param', type({ url_slug: 'string' })),
    sValidator(
      'query',
      type({
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
