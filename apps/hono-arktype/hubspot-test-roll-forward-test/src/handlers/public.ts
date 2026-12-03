import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicHandler = new Hono()
  .get('/public/api/versioning/test/2026-09/widgets', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', type({ widgetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', type({ widgetId: 'string' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', type({ widgetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
