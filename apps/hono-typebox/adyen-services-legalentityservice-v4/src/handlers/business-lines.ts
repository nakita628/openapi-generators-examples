import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BusinessLineInfoSchema, BusinessLineInfoUpdateSchema } from '../components'

export const businessLinesHandler = new Hono()
  .post('/businessLines', tbValidator('json', BusinessLineInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/businessLines/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/businessLines/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/businessLines/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BusinessLineInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
