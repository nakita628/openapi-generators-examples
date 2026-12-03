import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StopwordsSetUpsertSchemaSchema } from '../components'

export const stopwordsHandler = new Hono()
  .get('/stopwords', (c) => { throw new Error('Not implemented') })
  .get('/stopwords/:setId', sValidator('param', v.object({ setId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/stopwords/:setId',
    sValidator('param', v.object({ setId: v.string() })),
    sValidator('json', StopwordsSetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/stopwords/:setId', sValidator('param', v.object({ setId: v.string() })), (c) => { throw new Error('Not implemented') })
