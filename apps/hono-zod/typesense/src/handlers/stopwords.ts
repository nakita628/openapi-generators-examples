import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopwordsSetUpsertSchemaSchema } from '../components'

export const stopwordsHandler = new Hono()
  .get('/stopwords', (c) => { throw new Error('Not implemented') })
  .get('/stopwords/:setId', sValidator('param', z.object({ setId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/stopwords/:setId',
    sValidator('param', z.object({ setId: z.string() })),
    sValidator('json', StopwordsSetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/stopwords/:setId', sValidator('param', z.object({ setId: z.string() })), (c) => { throw new Error('Not implemented') })
