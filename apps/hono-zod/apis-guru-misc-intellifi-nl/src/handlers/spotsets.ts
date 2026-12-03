import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SpotSetCreateSchema, SpotSetUpdateSchema } from '../components'

export const spotsetsHandler = new Hono()
  .get('/spotsets', (c) => { throw new Error('Not implemented') })
  .post('/spotsets', sValidator('json', SpotSetCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/spotsets/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/spotsets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
