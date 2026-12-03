import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stylesHandler = new Hono()
  .get('/styles/:path', sValidator('param', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/styles/:path', sValidator('param', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/styles/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('form', type({ file: type('File').describe('Logo for custom branding.') })),
    (c) => { throw new Error('Not implemented') },
  )
