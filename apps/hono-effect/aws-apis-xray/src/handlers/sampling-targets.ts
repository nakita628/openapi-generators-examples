import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SamplingStatisticsDocumentSchema } from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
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
        SamplingStatisticsDocuments: Schema.Array(SamplingStatisticsDocumentSchema)
          .check(Schema.isMaxLength(25))
          .annotate({
            description: 'Information about rules that the service is using to sample requests.',
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
