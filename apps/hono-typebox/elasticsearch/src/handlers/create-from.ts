import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TypesIndexNameSchema, IndicesCreateFromCreateFromSchema } from '../components'

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    tbValidator('param', Type.Object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    tbValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_create_from/:source/:dest',
    tbValidator('param', Type.Object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    tbValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
