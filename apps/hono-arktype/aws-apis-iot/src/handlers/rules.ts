import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SQLSchema,
  DescriptionSchema,
  ActionListSchema,
  IsDisabledSchema,
  AwsIotSqlVersionSchema,
  ActionSchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules/:ruleName',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
        'x-amz-tagging?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        topicRulePayload: type({
          'sql?': type(SQLSchema).and(
            type('unknown').describe(
              'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
            ),
          ),
          'description?': type(DescriptionSchema).and(
            type('unknown').describe('The description of the rule.'),
          ),
          'actions?': type(ActionListSchema).and(
            type('unknown').describe('The actions associated with the rule.'),
          ),
          'ruleDisabled?': type(IsDisabledSchema).and(
            type('unknown').describe('Specifies whether the rule is disabled.'),
          ),
          'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
            type('unknown').describe(
              'The version of the SQL rules engine to use when evaluating the rule.',
            ),
          ),
          'errorAction?': type(ActionSchema).and(
            type('unknown').describe('The action to take when an error occurs.'),
          ),
        }).describe('Describes a rule.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleName',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rules/:ruleName',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
        topicRulePayload: type({
          'sql?': type(SQLSchema).and(
            type('unknown').describe(
              'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
            ),
          ),
          'description?': type(DescriptionSchema).and(
            type('unknown').describe('The description of the rule.'),
          ),
          'actions?': type(ActionListSchema).and(
            type('unknown').describe('The actions associated with the rule.'),
          ),
          'ruleDisabled?': type(IsDisabledSchema).and(
            type('unknown').describe('Specifies whether the rule is disabled.'),
          ),
          'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
            type('unknown').describe(
              'The version of the SQL rules engine to use when evaluating the rule.',
            ),
          ),
          'errorAction?': type(ActionSchema).and(
            type('unknown').describe('The action to take when an error occurs.'),
          ),
        }).describe('Describes a rule.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/disable',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/enable',
    sValidator(
      'param',
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules',
    sValidator(
      'query',
      type({
        'topic?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'nextToken?': 'string',
        'ruleDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
