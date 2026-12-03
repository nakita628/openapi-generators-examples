import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String.annotate({ description: ' Unique project identifier. ' }),
      }),
    ),
  ),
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
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        contents: Schema.optionalKey(
          Schema.String.annotate({ description: ' Binary file data. ' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
