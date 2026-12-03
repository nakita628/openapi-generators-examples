import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stylesHandler = new Hono()
  .get('/styles/:path', sValidator('param', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/styles/:path', sValidator('param', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/styles/:path',
    sValidator('param', z.object({ path: z.string() })),
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'Logo for custom branding.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
