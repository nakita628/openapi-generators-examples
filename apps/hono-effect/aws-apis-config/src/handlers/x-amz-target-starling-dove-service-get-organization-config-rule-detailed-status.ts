import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetOrganizationConfigRuleDetailedStatusRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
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
          'x-amz-target': Schema.Literal(
            'StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GetOrganizationConfigRuleDetailedStatusRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
