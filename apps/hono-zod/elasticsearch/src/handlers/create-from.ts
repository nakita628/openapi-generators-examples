import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIndexNameSchema, IndicesCreateFromCreateFromSchema } from '../components'

export const createFromHandler = new Hono()
  .put(
    '/_create_from/:source/:dest',
    sValidator('param', z.object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    sValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_create_from/:source/:dest',
    sValidator('param', z.object({ source: TypesIndexNameSchema, dest: TypesIndexNameSchema })),
    sValidator('json', IndicesCreateFromCreateFromSchema),
    (c) => { throw new Error('Not implemented') },
  )
