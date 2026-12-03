import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeFHIRExportJobRequestSchema } from '../components'

export const xAmzTargetHealthLakeDescribeFhirExportJobHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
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
        'x-amz-target': Schema.Literal('HealthLake.DescribeFHIRExportJob'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DescribeFHIRExportJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
