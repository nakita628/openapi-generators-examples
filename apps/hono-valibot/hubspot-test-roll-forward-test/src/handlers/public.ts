import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const publicHandler = new Hono()
  .get('/public/api/versioning/test/2026-09/widgets', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    sValidator('json', v.pipe(v.string(), v.metadata({ examples: [null] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    sValidator('json', v.pipe(v.string(), v.metadata({ examples: [null] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    sValidator(
      'param',
      v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
