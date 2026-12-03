import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteApplicationsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DeleteApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteApplications',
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
        'x-amz-target': Schema.Literal('AWSPoseidonService_V2015_11_01.DeleteApplications'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteApplicationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
