import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopwordsSetUpsertSchemaSchema } from '../components'

export const stopwordsHandler = new Hono()
  .get('/stopwords', (c) => { throw new Error('Not implemented') })
  .get('/stopwords/:setId', sValidator('param', type({ setId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/stopwords/:setId',
    sValidator('param', type({ setId: 'string' })),
    sValidator('json', StopwordsSetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/stopwords/:setId', sValidator('param', type({ setId: 'string' })), (c) => { throw new Error('Not implemented') })
