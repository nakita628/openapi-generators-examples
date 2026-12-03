import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteDeliveryStreamInputSchema } from '../components'

export const xAmzTargetFirehose20150804DeleteDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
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
        'x-amz-target': Schema.Literal('Firehose_20150804.DeleteDeliveryStream'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteDeliveryStreamInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
