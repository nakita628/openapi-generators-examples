import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ContactRequestSchema, ContactRequestPartialSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        managing_account: Type.Optional(Type.String()),
        consuming_account: Type.Optional(Type.String()),
        external_ref: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts', tbValidator('json', ContactRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', ContactRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
