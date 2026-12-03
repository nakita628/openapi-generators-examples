import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventRuleSchema, PaginationSchema, RulesetSchema } from '../components'

const t = initTRPC.create()

export const rulesetsRouter = t.router({
  getRulesets: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'total?': 'boolean' }))
    .output(type(PaginationSchema).and(type({ 'rulesets?': type(RulesetSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesets: t.procedure
    .input(type({ ruleset: type(RulesetSchema).and(type({ name: 'unknown' })) }))
    .output(type({ 'ruleset?': RulesetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'ruleset?': RulesetSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsId: t.procedure
    .input(type({ id: 'string', ruleset: RulesetSchema }))
    .output(type({ 'ruleset?': RulesetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRulesetsIdRules: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        id: 'string',
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          'rules?': type(EventRuleSchema)
            .array()
            .describe('The paginated list of rules of the Ruleset.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesetsIdRules: t.procedure
    .input(type({ id: 'string', rule: EventRuleSchema }))
    .output(type({ 'rule?': EventRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string' }))
    .output(type({ 'rule?': EventRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string', 'rule?': EventRuleSchema }))
    .output(type({ 'rule?': EventRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsIdRulesRuleId: t.procedure
    .input(type({ id: 'string', rule_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
