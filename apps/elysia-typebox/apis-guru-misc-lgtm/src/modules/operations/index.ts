import { Elysia } from 'elysia'
import {
  AnalysisSchema,
  CodeReviewSchema,
  CodereviewAlertsSchema,
  CodereviewLanguagesSchema,
  LanguageStatsSchema,
  OperationSchema,
  ProjectSchema,
  QuerySchema,
  QueryPropertiesSchema,
  QueryjobSchema,
  QueryjobStatsSchema,
  UploadSessionSchema,
} from '../../components/schemas'
import { OperationsModel } from './model'

export const operations = new Elysia()
  .model({
    Analysis: AnalysisSchema,
    CodeReview: CodeReviewSchema,
    CodereviewAlerts: CodereviewAlertsSchema,
    CodereviewLanguages: CodereviewLanguagesSchema,
    LanguageStats: LanguageStatsSchema,
    Operation: OperationSchema,
    Project: ProjectSchema,
    Query: QuerySchema,
    QueryProperties: QueryPropertiesSchema,
    Queryjob: QueryjobSchema,
    QueryjobStats: QueryjobStatsSchema,
    UploadSession: UploadSessionSchema,
  })
  .get('/operations/:operation-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OperationsModel.getOperationParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['Operations'],
      summary: 'Get operation status',
      description:
        'Track progress of a long-running operation using the operations identifier returned when you  created the operation. For example, by triggering the analysis of a commit, or the code review of a patch. For both LGTM.com and LGTM Enterprise, you must include an access token with the `operations:read` scope.\n',
      operationId: 'getOperation',
      security: [{ 'access-token': [] }],
    },
  })
