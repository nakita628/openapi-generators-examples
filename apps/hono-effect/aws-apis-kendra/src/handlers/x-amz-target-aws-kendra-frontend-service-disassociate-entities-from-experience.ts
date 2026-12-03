import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisassociateEntitiesFromExperienceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDisassociateEntitiesFromExperienceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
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
          'x-amz-target': Schema.Literal(
            'AWSKendraFrontendService.DisassociateEntitiesFromExperience',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DisassociateEntitiesFromExperienceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
