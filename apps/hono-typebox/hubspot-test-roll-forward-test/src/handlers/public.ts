import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const publicHandler = new Hono()
  .get('/public/api/versioning/test/2026-09/widgets', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    tbValidator('json', Type.String({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    tbValidator('json', Type.String({ examples: [null] })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    tbValidator('param', Type.Object({ widgetId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
