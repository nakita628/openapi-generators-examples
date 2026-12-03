import { Elysia, t } from 'elysia'
import {
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveAddResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveRulesSummarySchema,
  AnalysisArchiveSummarySchema,
  AnalysisArchiveTransitionRuleSchema,
  AnalysisArchiveTransitionRuleExcludeSchema,
  ApiErrorResponseSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ImageAnalysisReferencesSchema,
  ImageSelectorSchema,
  TagEntrySchema,
} from '../../components/schemas'
import { ArchivesModel } from './model'

export const archives = new Elysia()
  .model({
    AddAnalysisArchiveResult: AddAnalysisArchiveResultSchema,
    AnalysisArchiveAddResult: AnalysisArchiveAddResultSchema,
    AnalysisArchiveRules: AnalysisArchiveRulesSchema,
    AnalysisArchiveRulesSummary: AnalysisArchiveRulesSummarySchema,
    AnalysisArchiveSummary: AnalysisArchiveSummarySchema,
    AnalysisArchiveTransitionRule: AnalysisArchiveTransitionRuleSchema,
    AnalysisArchiveTransitionRuleExclude: AnalysisArchiveTransitionRuleExcludeSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    ArchiveSummary: ArchiveSummarySchema,
    ArchivedAnalyses: ArchivedAnalysesSchema,
    ArchivedAnalysis: ArchivedAnalysisSchema,
    ImageAnalysisReferences: ImageAnalysisReferencesSchema,
    ImageSelector: ImageSelectorSchema,
    TagEntry: TagEntrySchema,
  })
  .get('/archives', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ArchiveSummary', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'list_archives' },
  })
  .get('/archives/images', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ArchivedAnalyses', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'list_analysis_archive' },
  })
  .post('/archives/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageAnalysisReferences',
    response: { 200: 'AddAnalysisArchiveResult', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'archive_image_analysis' },
  })
  .get('/archives/images/:imageDigest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.get_archived_analysisParams,
    response: { 200: 'ArchivedAnalysis', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Archives'],
      description:
        'Returns the archive metadata record identifying the image and tags for the analysis in the archive.',
      operationId: 'get_archived_analysis',
    },
  })
  .delete('/archives/images/:imageDigest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.delete_archived_analysisParams,
    query: ArchivesModel.delete_archived_analysisQuery,
    response: { 200: t.Void(), 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Archives'],
      description: 'Performs a synchronous archive deletion',
      operationId: 'delete_archived_analysis',
    },
  })
  .get('/archives/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArchivesModel.list_analysis_archive_rulesQuery,
    response: { 200: 'AnalysisArchiveRules', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'list_analysis_archive_rules' },
  })
  .post('/archives/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnalysisArchiveTransitionRule',
    response: { 200: 'AnalysisArchiveTransitionRule', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'create_analysis_archive_rule' },
  })
  .get('/archives/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.get_analysis_archive_ruleParams,
    response: { 200: 'AnalysisArchiveTransitionRule', 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'get_analysis_archive_rule' },
  })
  .delete('/archives/rules/:ruleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArchivesModel.delete_analysis_archive_ruleParams,
    response: { 200: t.Void(), 500: 'ApiErrorResponse' },
    detail: { tags: ['Archives'], operationId: 'delete_analysis_archive_rule' },
  })
