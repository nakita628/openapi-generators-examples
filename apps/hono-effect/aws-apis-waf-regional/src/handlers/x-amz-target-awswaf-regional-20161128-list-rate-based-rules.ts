import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListRateBasedRulesRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListRateBasedRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListRateBasedRules',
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
        'x-amz-target': Schema.Literal('AWSWAF_Regional_20161128.ListRateBasedRules'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListRateBasedRulesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
