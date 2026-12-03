import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BusinessLineInfoSchema, BusinessLineInfoUpdateSchema } from '../components'

export const businessLinesHandler = new Hono()
  .post('/businessLines', sValidator('json', BusinessLineInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/businessLines/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/businessLines/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/businessLines/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BusinessLineInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
