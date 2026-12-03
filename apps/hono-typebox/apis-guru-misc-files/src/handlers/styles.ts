import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stylesHandler = new Hono()
  .get('/styles/:path', tbValidator('param', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/styles/:path', tbValidator('param', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/styles/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator(
      'form',
      Type.Object({ file: Type.String({ description: 'Logo for custom branding.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
