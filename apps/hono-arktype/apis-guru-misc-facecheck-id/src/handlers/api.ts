import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    sValidator('query', type({ 'id_search?': 'string', 'id_pic?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/info', (c) => { throw new Error('Not implemented') })
  .post('/api/search', sValidator('json', SearchDataSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload_pic',
    sValidator(
      'form',
      type({
        'id_search?': 'string',
        'images?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
