import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DocumentUploadStatusGuidListSchema } from '../components'

export const uploadsHandler = new Hono()
  .post('/uploads', (c) => { throw new Error('Not implemented') })
  .post(
    '/uploads/report',
    sValidator('json', Schema.toStandardSchemaV1(DocumentUploadStatusGuidListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/uploads/validate_document', (c) => { throw new Error('Not implemented') })
  .get(
    '/uploads/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
