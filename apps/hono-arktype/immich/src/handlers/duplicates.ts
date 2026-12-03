import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BulkIdsDtoSchema, DuplicateResolveDtoSchema } from '../components'

export const duplicatesHandler = new Hono()
  .get('/duplicates', (c) => { throw new Error('Not implemented') })
  .delete('/duplicates', sValidator('json', BulkIdsDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/duplicates/resolve', sValidator('json', DuplicateResolveDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/duplicates/:id',
    sValidator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
