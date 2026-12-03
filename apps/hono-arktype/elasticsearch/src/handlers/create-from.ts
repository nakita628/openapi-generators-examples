import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesIndexNameSchema, IndicesCreateFromCreateFromSchema } from '../components'

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    sValidator('param', type({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    sValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_create_from/:source/:dest',
    sValidator('param', type({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    sValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
