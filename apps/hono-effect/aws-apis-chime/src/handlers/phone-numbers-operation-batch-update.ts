import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdatePhoneNumberRequestItemSchema } from '../components'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ operation: Schema.Literal('batch-update') })),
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
        UpdatePhoneNumberRequestItems: Schema.Array(UpdatePhoneNumberRequestItemSchema).annotate({
          description:
            'The request containing the phone number IDs and product types or calling names to update.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
