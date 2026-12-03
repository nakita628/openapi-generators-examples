import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAutoMLJobV2RequestSchema } from '../components'

export const xAmzTargetSageMakerCreateAutoMlJobV2Handler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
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
        'x-amz-target': Schema.Literal('SageMaker.CreateAutoMLJobV2'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateAutoMLJobV2RequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
