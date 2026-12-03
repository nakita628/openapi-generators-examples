import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteDocumentClassifierRequestSchema } from '../components'

export const xAmzTargetComprehend20171127DeleteDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DeleteDocumentClassifier',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Comprehend_20171127.DeleteDocumentClassifier'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteDocumentClassifierRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
