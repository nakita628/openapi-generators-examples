import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    sValidator('param', v.object({ path: v.string() })),
    sValidator('query', v.object({ 'jcr:primaryType': v.string(), ':name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    sValidator('param', v.object({ path: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    sValidator('param', v.object({ path: v.string(), name: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ ':operation': v.string(), deleteAuthorizable: v.string() })),
    ),
    sValidator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    sValidator('param', v.object({ path: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    sValidator('param', v.object({ path: v.string(), name: v.string() })),
    sValidator('query', v.partial(v.object({ addMembers: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
