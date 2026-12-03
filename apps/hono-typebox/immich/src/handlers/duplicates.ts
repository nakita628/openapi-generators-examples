import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BulkIdsDtoSchema, DuplicateResolveDtoSchema } from '../components'

export const duplicatesHandler = new Hono()
  .get('/duplicates', (c) => { throw new Error('Not implemented') })
  .delete('/duplicates', tbValidator('json', BulkIdsDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/duplicates/resolve', tbValidator('json', DuplicateResolveDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/duplicates/:id',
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
