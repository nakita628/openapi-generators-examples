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
import { AnalysesModel } from './model'

export const analyses = new Elysia()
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
  .get('/analyses/:analysis-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getAnalysisParams,
    response: { 200: 'Analysis' },
    detail: {
      tags: ['Analyses'],
      summary: 'Get analysis summary',
      description:
        'Get a summary of the analysis results for a specific analysis identifier.\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}` endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit).\n\nThis endpoint reports the commit analyzed and a summary of the results for each language. Alternatively, you can use this identifier to download full details  of all the alerts found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n',
      operationId: 'getAnalysis',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/analyses/:analysis-id/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getAlertsParams,
    query: AnalysesModel.getAlertsQuery,
    response: { 200: AnalysesModel.getAlertsResponse200 },
    detail: {
      tags: ['Analyses'],
      summary: 'Get detailed alert information',
      description:
        'Download all the alerts found by an analysis.\nUse the `Accept:` request header to specify the output media type as either CSV or [SARIF](https://lgtm.com/help/lgtm/sarif-results-file): \n\n- `application/sarif+json`: Alerts in SARIF format. If no version is specified the latest supported SARIF version is used.\n- `application/json`: Alerts in SARIF format (*deprecated*). \n  If no version is specified, [SARIF 2.0.0](http://docs.oasis-open.org/sarif/sarif/v2.0/sarif-v2.0.html) \n  is used for backwards compatibility.\n\n- `text/csv`: Alerts in CSV format. The `text/csv` media type has two optional parameters:\n   - `charset`: determines the character encoding of the text, by default UTF-8.\n   - `header`: determines whether a header row with column names is `present` or `absent`.\n      The default value for this parameter is `present`.\n      For example, an Accept header with value `text/csv; header=absent` \n      would result in CSV output without a header row.\n    \n\n\n\nTo find the analysis identifier for a commit, use the `/analyses/{project-id}/commits/{commit-id}`  endpoint. For more information, see [Get analysis summary for a specific commit](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAnalysisForCommit). \n',
      operationId: 'getAlerts',
      security: [{ 'access-token': [] }],
    },
  })
  .post('/analyses/:project-id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.requestAnalysisParams,
    query: AnalysesModel.requestAnalysisQuery,
    response: { 202: 'Operation' },
    detail: {
      tags: ['Analyses'],
      summary: 'Run analysis of a specific commit',
      description:
        "Trigger the analysis of a specific commit to a project. If a previous attempt to analyze that commit failed, this triggers a fresh analysis.  This is supported for all LGTM projects, regardless of repository type or host. The commit must be available in the main repository, but can be on a branch that isn't tracked by LGTM. For both LGTM.com and LGTM Enterprise, you must include an access token with the `analyses:write` scope.\n\nWhen you request the analysis of a commit, the API returns:\n- `operation-id`: used to track the status of the task using the `/operations` endpoint. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation).\n- `status`: initially pending.\n- `task-result`: containing information about the progress and results of the analysis.\n",
      operationId: 'requestAnalysis',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/analyses/:project-id/commits/:commit-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalysesModel.getAnalysisForCommitParams,
    response: { 200: 'Analysis' },
    detail: {
      tags: ['Analyses'],
      summary: 'Get analysis summary for a specific commit',
      description:
        'Get a summary of the analysis results for a specific commit, or the latest commit, to a project. (For projects configured for sparse or upload analysis, only `latest` is supported.) \n\nThis endpoint reports a summary of results for each language, and also the analysis identifier. You can use the analysis identifier to download full details of all the alerts  found by the analysis. For more information, see [Get detailed alert information](https://lgtm.com/help/lgtm/api/api-v1#opIdgetAlerts).\n',
      operationId: 'getAnalysisForCommit',
      security: [{ 'access-token': [] }],
    },
  })
