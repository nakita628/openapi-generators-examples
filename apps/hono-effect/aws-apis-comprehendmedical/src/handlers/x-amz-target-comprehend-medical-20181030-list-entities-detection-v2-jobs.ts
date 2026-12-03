import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListEntitiesDetectionV2JobsRequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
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
          'x-amz-target': Schema.Literal('ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs'),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListEntitiesDetectionV2JobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
