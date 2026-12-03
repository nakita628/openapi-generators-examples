import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListInstanceFleetsInputSchema } from '../components'

export const xAmzTargetElasticMapReduceListInstanceFleetsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ Marker: Schema.optionalKey(Schema.String) })),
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
        'x-amz-target': Schema.Literal('ElasticMapReduce.ListInstanceFleets'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListInstanceFleetsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
