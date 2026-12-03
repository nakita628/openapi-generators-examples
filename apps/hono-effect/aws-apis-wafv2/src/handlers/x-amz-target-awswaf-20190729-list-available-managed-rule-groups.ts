import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListAvailableManagedRuleGroupsRequestSchema } from '../components'

export const xAmzTargetAwswaf20190729ListAvailableManagedRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.ListAvailableManagedRuleGroups'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListAvailableManagedRuleGroupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
