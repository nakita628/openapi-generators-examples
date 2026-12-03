import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const archiveRuleHandler = new Hono().put(
  '/archive-rule',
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
    v.object({
      analyzerArn: v.pipe(
        v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
        v.description('The Amazon resource name (ARN) of the analyzer.'),
      ),
      ruleName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('The name of the rule to apply.'),
      ),
      clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
