import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DownloadArchiveDtoSchema, DownloadInfoDtoSchema } from '../components'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DownloadArchiveDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/download/info',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DownloadInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
