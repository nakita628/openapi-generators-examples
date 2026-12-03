import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StopwordsSetUpsertSchemaSchema } from '../components'

export const stopwordsHandler = new Hono()
  .get('/stopwords', (c) => { throw new Error('Not implemented') })
  .get('/stopwords/:setId', tbValidator('param', Type.Object({ setId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/stopwords/:setId',
    tbValidator('param', Type.Object({ setId: Type.String() })),
    tbValidator('json', StopwordsSetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stopwords/:setId',
    tbValidator('param', Type.Object({ setId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
