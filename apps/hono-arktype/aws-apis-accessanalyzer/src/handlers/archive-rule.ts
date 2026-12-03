import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const archiveRuleHandler = new Hono().put(
  '/archive-rule',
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
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe('The Amazon resource name (ARN) of the analyzer.'),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the rule to apply.'),
      'clientToken?': type('string').describe('A client token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
