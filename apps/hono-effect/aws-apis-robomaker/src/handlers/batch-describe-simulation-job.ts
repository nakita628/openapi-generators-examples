import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ArnSchema } from '../components'

export const batchDescribeSimulationJobHandler = new Hono().post(
  '/batchDescribeSimulationJob',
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
        jobs: Schema.Array(ArnSchema)
          .check(Schema.isMinLength(1), Schema.isMaxLength(100))
          .annotate({
            description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
