import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(type({ 'precision?': 'number.integer' }))
    .output(
      type({
        action: type("'getGlobalCompliance'").describe('The id of the action'),
        data: type({
          globalCompliance: type({
            compliance: type('number').describe(
              'Global compliance level (`-1` when no policies are defined)',
            ),
            'complianceDetails?': type({
              'error?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'noReport?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successAlreadyOK?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successNotApplicable?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'successRepaired?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedMissingComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
              'unexpectedUnknownComponent?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38),
            }),
          }),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodes: t.procedure
    .input(type({ 'level?': 'number.integer', 'precision?': 'number.integer' }))
    .output(
      type({
        action: type("'getNodesCompliance'").describe('The id of the action'),
        data: type({
          nodes: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the node'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodesNodeId: t.procedure
    .input(type({ 'level?': 'number.integer', 'precision?': 'number.integer', nodeId: 'string' }))
    .output(
      type({
        action: type("'getNodeCompliance'").describe('The id of the action'),
        data: type({
          nodes: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the node'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRules: t.procedure
    .input(type({ 'level?': 'number.integer', 'precision?': 'number.integer' }))
    .output(
      type({
        action: type("'getRulesCompliance'").describe('The id of the action'),
        data: type({
          rules: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the rule'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRulesRuleId: t.procedure
    .input(
      type({ 'level?': 'number.integer', 'precision?': 'number.integer', ruleId: 'string.uuid' }),
    )
    .output(
      type({
        action: type("'getRuleCompliance'").describe('The id of the action'),
        data: type({
          rules: type(
            type({
              compliance: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Rule compliance level'),
              complianceDetails: type({
                'error?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'noReport?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successAlreadyOK?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successNotApplicable?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'successRepaired?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedMissingComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'unexpectedUnknownComponent?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
              id: type('string.uuid').describe('id of the rule'),
              mode: "'full-compliance' | 'changes-only' | 'reports-disabled'",
            }),
          ).array(),
        }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
