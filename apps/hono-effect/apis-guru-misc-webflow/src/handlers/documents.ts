import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchDocumentIdSchema, PostDocumentsSchema } from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          documentId: Schema.optionalKey(Schema.String),
          consentId: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostDocumentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: Schema.optionalKey(Schema.String),
          datasetId: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/documents', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchDocumentIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
