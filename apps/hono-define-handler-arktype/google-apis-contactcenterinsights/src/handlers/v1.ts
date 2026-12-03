import { Hono } from 'hono'
import {
  getV1IssueModelCalculateIssueModelStatsHandler,
  getV1LocationConversationsCalculateStatsHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  postV1NameDeployHandler,
  postV1NameUndeployHandler,
  getV1ParentAnalysesHandler,
  postV1ParentAnalysesHandler,
  getV1ParentConversationsHandler,
  postV1ParentConversationsHandler,
  postV1ParentConversationsBulkAnalyzeHandler,
  postV1ParentConversationsIngestHandler,
  postV1ParentConversationsUploadHandler,
  postV1ParentInsightsdataExportHandler,
  getV1ParentIssueModelsHandler,
  postV1ParentIssueModelsHandler,
  getV1ParentIssuesHandler,
  getV1ParentPhraseMatchersHandler,
  postV1ParentPhraseMatchersHandler,
  getV1ParentViewsHandler,
  postV1ParentViewsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:issueModel:calculateIssueModelStats',
    getV1IssueModelCalculateIssueModelStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location/conversations:calculateStats',
    getV1LocationConversationsCalculateStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:deploy',
    postV1NameDeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:undeploy',
    postV1NameUndeployHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/analyses',
    getV1ParentAnalysesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/analyses',
    postV1ParentAnalysesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/conversations',
    getV1ParentConversationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/conversations',
    postV1ParentConversationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/conversations:bulkAnalyze',
    postV1ParentConversationsBulkAnalyzeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/conversations:ingest',
    postV1ParentConversationsIngestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/conversations:upload',
    postV1ParentConversationsUploadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/insightsdata:export',
    postV1ParentInsightsdataExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/issueModels',
    getV1ParentIssueModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/issueModels',
    postV1ParentIssueModelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/issues',
    getV1ParentIssuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/phraseMatchers',
    getV1ParentPhraseMatchersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/phraseMatchers',
    postV1ParentPhraseMatchersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/views',
    getV1ParentViewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/views',
    postV1ParentViewsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
