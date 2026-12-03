import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'RuleName?': type('string').describe(
        'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
      'RuleARN?': type('string').describe(
        'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
