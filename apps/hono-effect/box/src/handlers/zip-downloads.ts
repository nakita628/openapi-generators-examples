import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ZipDownloadRequestSchema } from '../components'

export const zipDownloadsHandler = new Hono()
  .post(
    '/zip_downloads',
    sValidator('json', Schema.toStandardSchemaV1(ZipDownloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zip_downloads/:zip_download_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ zip_download_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/zip_downloads/:zip_download_id/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ zip_download_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
