import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateEmailInputSchema, UpdateEmailInputSchema } from '../components'

export const emailsHandler = new Hono()
  .post('/emails', tbValidator('json', CreateEmailInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/emails/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emails/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateEmailInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
