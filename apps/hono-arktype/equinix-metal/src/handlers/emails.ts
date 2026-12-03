import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateEmailInputSchema, UpdateEmailInputSchema } from '../components'

export const emailsHandler = new Hono()
  .post('/emails', sValidator('json', CreateEmailInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/emails/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/emails/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/emails/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
