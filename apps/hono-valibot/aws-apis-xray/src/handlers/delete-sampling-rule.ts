import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteSamplingRuleHandler = new Hono().post(
  '/DeleteSamplingRule',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        RuleName: v.pipe(
          v.string(),
          v.description(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        RuleARN: v.pipe(
          v.string(),
          v.description(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
