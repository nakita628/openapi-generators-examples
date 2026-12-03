import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathHandler = new Hono()
  .get(
    '/:path',
    sValidator(
      'param',
      v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.any() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    sValidator(
      'param',
      v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.any() }))),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    sValidator(
      'param',
      v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.any() }))),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    sValidator(
      'param',
      v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })) }),
    ),
    sValidator('query', v.partial(v.object({ parameters: v.any() }))),
    (c) => { throw new Error('Not implemented') },
  )
