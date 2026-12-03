import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
  getArchives: t.procedure.output(ArchiveSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchivesImages: t.procedure.output(ArchivedAnalysesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postArchivesImages: t.procedure
    .input(ImageAnalysisReferencesSchema)
    .output(AddAnalysisArchiveResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesImagesImageDigest: t.procedure
    .input(type({ imageDigest: 'string' }))
    .output(ArchivedAnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesImagesImageDigest: t.procedure
    .input(type({ imageDigest: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRules: t.procedure
    .input(type({ 'system_global?': 'boolean' }))
    .output(AnalysisArchiveRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesRules: t.procedure
    .input(AnalysisArchiveTransitionRuleSchema)
    .output(AnalysisArchiveTransitionRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRulesRuleId: t.procedure
    .input(type({ ruleId: 'string' }))
    .output(AnalysisArchiveTransitionRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesRulesRuleId: t.procedure.input(type({ ruleId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
