import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionListSchema,
  ActionSchema,
  AwsIotSqlVersionSchema,
  DescriptionSchema,
  GetTopicRuleResponseSchema,
  IsDisabledSchema,
  ListTopicRulesResponseSchema,
  SQLSchema,
} from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesRuleName: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetTopicRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleName: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesRuleName: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRulesRuleName: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameDisable: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesRuleNameEnable: t.procedure
    .input(
      type({
        ruleName: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRules: t.procedure
    .input(
      type({
        'topic?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 10000',
        'nextToken?': 'string',
        'ruleDisabled?': 'boolean',
      }),
    )
    .output(ListTopicRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
