import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicHandler = new Hono()
  .get('/public/api/versioning/test/2026-09/widgets', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    sValidator('json', z.string().meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    sValidator('json', z.string().meta({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator('param', z.object({ widgetId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
