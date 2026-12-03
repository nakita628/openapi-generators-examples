import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SpotSetCreateSchema, SpotSetUpdateSchema } from '../components'

export const spotsetsHandler = new Hono()
  .get('/spotsets', (c) => { throw new Error('Not implemented') })
  .post('/spotsets', tbValidator('json', SpotSetCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/spotsets/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/spotsets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
