import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const scriptsHandler = new Hono()
  .get('/scripts/hub/get/:path', sValidator('param', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/hub/get_full/:path',
    sValidator('param', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/hub/pick/:path', sValidator('param', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/hub/top',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          app: v.string(),
          kind: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
