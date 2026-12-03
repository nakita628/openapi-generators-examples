import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DictionarySchema, RuleConfigModelGetSchema } from '../components'

const t = initTRPC.create()

export const ruleConfigRouter = t.router({
  getRuleConfig: t.procedure.output(type(RuleConfigModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntity: t.procedure.input(DictionarySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntityDocumentId: t.procedure
    .input(type({ document_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigWhereToSearchDocumentId: t.procedure
    .input(type({ document_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRuleConfigScope: t.procedure
    .input(type({ scope: 'string' }))
    .output(RuleConfigModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRuleConfigScope: t.procedure.input(type({ scope: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRuleConfigScope: t.procedure
    .input(type({ scope: 'string', 'rule_config?': type({}) }))
    .output(RuleConfigModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
