import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BusinessLineInfoSchema, BusinessLineInfoUpdateSchema } from '../components'

export const businessLinesHandler = new Hono()
  .post('/businessLines', sValidator('json', BusinessLineInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/businessLines/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/businessLines/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/businessLines/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BusinessLineInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
