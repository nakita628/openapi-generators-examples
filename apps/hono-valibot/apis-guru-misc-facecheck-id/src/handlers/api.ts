import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    sValidator('query', v.partial(v.object({ id_search: v.string(), id_pic: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/info', (c) => { throw new Error('Not implemented') })
  .post('/api/search', sValidator('json', SearchDataSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload_pic',
    sValidator(
      'form',
      v.partial(
        v.object({
          id_search: v.string(),
          images: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
