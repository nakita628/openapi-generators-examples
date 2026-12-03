import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FileRequestCopyRequestSchema, FileRequestUpdateRequestSchema } from '../components'

export const fileRequestsHandler = new Hono()
  .get(
    '/file_requests/:file_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/file_requests/:file_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_request_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FileRequestUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/file_requests/:file_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file_requests/:file_request_id/copy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_request_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FileRequestCopyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
