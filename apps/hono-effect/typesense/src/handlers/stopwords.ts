import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StopwordsSetUpsertSchemaSchema } from '../components'

export const stopwordsHandler = new Hono()
  .get('/stopwords', (c) => { throw new Error('Not implemented') })
  .get(
    '/stopwords/:setId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stopwords/:setId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StopwordsSetUpsertSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stopwords/:setId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
