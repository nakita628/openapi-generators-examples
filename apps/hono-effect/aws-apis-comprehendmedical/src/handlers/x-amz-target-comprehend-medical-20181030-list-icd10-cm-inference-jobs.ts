import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListICD10CMInferenceJobsRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030ListIcd10CmInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.ListICD10CMInferenceJobs',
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
        'x-amz-target': Schema.Literal('ComprehendMedical_20181030.ListICD10CMInferenceJobs'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListICD10CMInferenceJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
