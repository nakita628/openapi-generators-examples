import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    sValidator(
      'query',
      z.object({ id_search: z.string().exactOptional(), id_pic: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/info', (c) => { throw new Error('Not implemented') })
  .post('/api/search', sValidator('json', SearchDataSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload_pic',
    sValidator(
      'form',
      z.object({
        id_search: z.string().exactOptional(),
        images: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
