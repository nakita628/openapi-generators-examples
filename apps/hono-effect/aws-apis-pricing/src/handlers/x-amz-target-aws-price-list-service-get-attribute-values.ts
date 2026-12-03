import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetAttributeValuesRequestSchema } from '../components'

export const xAmzTargetAwsPriceListServiceGetAttributeValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('AWSPriceListService.GetAttributeValues'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetAttributeValuesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
