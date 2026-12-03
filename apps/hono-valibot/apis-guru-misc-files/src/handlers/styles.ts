import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stylesHandler = new Hono()
  .get('/styles/:path', sValidator('param', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/styles/:path', sValidator('param', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/styles/:path',
    sValidator('param', v.object({ path: v.string() })),
    sValidator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('Logo for custom branding.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
