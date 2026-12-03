import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RuleArnSchema } from '../components'

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    sValidator(
      'query',
      v.object({
        RulePriorities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  RuleArn: v.intersect([
                    RuleArnSchema,
                    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the rule.')),
                  ]),
                  Priority: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                      v.maxValue(50000),
                    ),
                    v.pipe(v.any(), v.description('The rule priority.')),
                  ]),
                }),
              ),
              v.description('Information about the priorities for the rules for a listener.'),
            ),
          ),
        ),
        Action: v.literal('SetRulePriorities'),
        Version: v.literal('2015-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetRulePriorities',
    sValidator(
      'query',
      v.object({ Action: v.literal('SetRulePriorities'), Version: v.literal('2015-12-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
