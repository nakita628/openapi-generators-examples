import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateEmailInputSchema, UpdateEmailInputSchema } from '../components'

export const emailsHandler = new Hono()
  .post('/emails', sValidator('json', CreateEmailInputSchema), (c) => { throw new Error('Not implemented') })
  .get('/emails/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/emails/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/emails/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
