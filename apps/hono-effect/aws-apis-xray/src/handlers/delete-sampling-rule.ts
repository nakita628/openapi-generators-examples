import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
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
        RuleName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
        ),
        RuleARN: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
