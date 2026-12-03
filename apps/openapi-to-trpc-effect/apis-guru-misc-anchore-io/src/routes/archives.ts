import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveTransitionRuleSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ImageAnalysisReferencesSchema,
} from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure.output(Schema.toStandardSchemaV1(ArchiveSummarySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchivesImages: t.procedure
    .output(Schema.toStandardSchemaV1(ArchivedAnalysesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesImages: t.procedure
    .input(Schema.toStandardSchemaV1(ImageAnalysisReferencesSchema))
    .output(Schema.toStandardSchemaV1(AddAnalysisArchiveResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesImagesImageDigest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageDigest: Schema.String })))
    .output(Schema.toStandardSchemaV1(ArchivedAnalysisSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesImagesImageDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ imageDigest: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ system_global: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisArchiveRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesRules: t.procedure
    .input(Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema))
    .output(Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AnalysisArchiveTransitionRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesRulesRuleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
