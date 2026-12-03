import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ContactRequestSchema, ContactRequestPartialSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'managing_account?': 'string',
        'consuming_account?': 'string',
        'external_ref?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contacts', sValidator('json', ContactRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/contacts/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })
  .put(
    '/contacts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    sValidator('json', ContactRequestPartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
