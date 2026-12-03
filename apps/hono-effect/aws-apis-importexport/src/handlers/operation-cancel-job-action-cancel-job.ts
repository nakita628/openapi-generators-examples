import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobId: Schema.String.annotate({
            description: 'A unique identifier which refers to a particular job.',
          }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
