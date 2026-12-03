import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SearchDataSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/delete_pic',
    tbValidator(
      'query',
      Type.Object({
        id_search: Type.Optional(Type.String()),
        id_pic: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/info', (c) => { throw new Error('Not implemented') })
  .post('/api/search', tbValidator('json', SearchDataSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/upload_pic',
    tbValidator(
      'form',
      Type.Object({
        id_search: Type.Optional(Type.String()),
        images: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
