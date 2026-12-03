import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SessionCreateDtoSchema, SessionUpdateDtoSchema } from '../components'

export const sessionsHandler = new Hono()
  .get('/sessions', (c) => { throw new Error('Not implemented') })
  .post('/sessions', tbValidator('json', SessionCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/sessions', (c) => { throw new Error('Not implemented') })
  .put(
    '/sessions/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    tbValidator('json', SessionUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:id/lock',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
