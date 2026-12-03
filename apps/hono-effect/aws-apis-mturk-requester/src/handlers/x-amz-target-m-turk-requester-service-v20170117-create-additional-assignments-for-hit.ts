import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAdditionalAssignmentsForHITRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117CreateAdditionalAssignmentsForHitHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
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
            'MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAdditionalAssignmentsForHITRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
