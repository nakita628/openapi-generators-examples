import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MessageAttributeValueSchema } from '../components'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.optionalKey(Schema.String),
          TargetArn: Schema.optionalKey(Schema.String),
          PhoneNumber: Schema.optionalKey(Schema.String),
          Message: Schema.String,
          Subject: Schema.optionalKey(Schema.String),
          MessageStructure: Schema.optionalKey(Schema.String),
          MessageAttributes: Schema.optionalKey(
            Schema.Record(Schema.String, MessageAttributeValueSchema),
          ),
          MessageDeduplicationId: Schema.optionalKey(Schema.String),
          MessageGroupId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('Publish'),
          Version: Schema.Literal('2010-03-31'),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=Publish',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('Publish'), Version: Schema.Literal('2010-03-31') }),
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
    (c) => { throw new Error('Not implemented') },
  )
