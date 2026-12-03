import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenreQueryFilterSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/manga',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(GenreQueryFilterSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
