import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAnalyzerResponseSchema,
  CriterionSchema,
  GetAnalyzerResponseSchema,
  GetArchiveRuleResponseSchema,
  InlineArchiveRuleSchema,
  ListAnalyzersResponseSchema,
  ListArchiveRulesResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const analyzerRouter = t.router({
  getAnalyzer: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer',
        'type?': "'ACCOUNT' | 'ORGANIZATION'",
      }),
    )
    .output(ListAnalyzersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzer: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the analyzer to create.'),
        type: type("'ACCOUNT' | 'ORGANIZATION'").describe(
          'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
        ),
        'archiveRules?': type(InlineArchiveRuleSchema)
          .array()
          .describe(
            'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe('The tags to apply to the analyzer.'),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .output(CreateAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer',
      }),
    )
    .output(ListArchiveRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the rule to create.'),
        filter: type({ '[string]': CriterionSchema }).describe('The criteria for the rule.'),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerName: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetAnalyzerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerName: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetArchiveRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        filter: type({ '[string]': CriterionSchema }).describe(
          'A filter to match for the rules to update. Only rules that match the filter are updated.',
        ),
        'clientToken?': type('string').describe('A client token.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      type({
        analyzerName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ruleName: type('string')
          .and(/[A-Za-z][A-Za-z0-9_.-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'clientToken?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
