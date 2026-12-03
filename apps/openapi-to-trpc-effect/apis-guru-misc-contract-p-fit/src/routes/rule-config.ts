import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DictionarySchema, RuleConfigModelGetSchema } from '../components'

const t = initTRPC.create()

export const ruleConfigRouter = t.router({
  getRuleConfig: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RuleConfigModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigRuleEntity: t.procedure
    .input(Schema.toStandardSchemaV1(DictionarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigRuleEntityDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigWhereToSearchDocumentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRuleConfigScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .output(Schema.toStandardSchemaV1(RuleConfigModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRuleConfigScope: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRuleConfigScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scope: Schema.String, rule_config: Schema.optionalKey(Schema.Struct({})) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RuleConfigModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
