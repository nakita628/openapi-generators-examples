import { Hono } from 'hono'
import {
  getV3beta1AgentTestCasesCalculateCoverageHandler,
  postV3beta1BaseVersionCompareVersionsHandler,
  postV3beta1EnvironmentDeployFlowHandler,
  postV3beta1EnvironmentRunContinuousTestHandler,
  getV3beta1NameHandler,
  deleteV3beta1NameHandler,
  patchV3beta1NameHandler,
  getV3beta1NameLocationsHandler,
  getV3beta1NameOperationsHandler,
  postV3beta1NameCancelHandler,
  postV3beta1NameExportHandler,
  postV3beta1NameLoadHandler,
  getV3beta1NameLookupEnvironmentHistoryHandler,
  postV3beta1NameRestoreHandler,
  postV3beta1NameRunHandler,
  postV3beta1NameStartHandler,
  postV3beta1NameStopHandler,
  postV3beta1NameTrainHandler,
  postV3beta1NameValidateHandler,
  getV3beta1ParentAgentsHandler,
  postV3beta1ParentAgentsHandler,
  getV3beta1ParentChangelogsHandler,
  getV3beta1ParentContinuousTestResultsHandler,
  getV3beta1ParentDeploymentsHandler,
  getV3beta1ParentEntityTypesHandler,
  postV3beta1ParentEntityTypesHandler,
  getV3beta1ParentEnvironmentsHandler,
  postV3beta1ParentEnvironmentsHandler,
  getV3beta1ParentExperimentsHandler,
  postV3beta1ParentExperimentsHandler,
  getV3beta1ParentFlowsHandler,
  postV3beta1ParentFlowsHandler,
  postV3beta1ParentFlowsImportHandler,
  getV3beta1ParentIntentsHandler,
  postV3beta1ParentIntentsHandler,
  getV3beta1ParentPagesHandler,
  postV3beta1ParentPagesHandler,
  getV3beta1ParentResultsHandler,
  getV3beta1ParentSecuritySettingsHandler,
  postV3beta1ParentSecuritySettingsHandler,
  getV3beta1ParentTestCasesHandler,
  postV3beta1ParentTestCasesHandler,
  postV3beta1ParentTestCasesBatchDeleteHandler,
  postV3beta1ParentTestCasesBatchRunHandler,
  postV3beta1ParentTestCasesExportHandler,
  postV3beta1ParentTestCasesImportHandler,
  getV3beta1ParentTransitionRouteGroupsHandler,
  postV3beta1ParentTransitionRouteGroupsHandler,
  getV3beta1ParentVersionsHandler,
  postV3beta1ParentVersionsHandler,
  getV3beta1ParentWebhooksHandler,
  postV3beta1ParentWebhooksHandler,
  postV3beta1SessionDetectIntentHandler,
  postV3beta1SessionFulfillIntentHandler,
  postV3beta1SessionMatchIntentHandler,
} from '../routes'

export const v3beta1Handler = new Hono()
  .get(
    '/v3beta1/:agent/testCases:calculateCoverage',
    getV3beta1AgentTestCasesCalculateCoverageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:baseVersion:compareVersions',
    postV3beta1BaseVersionCompareVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:environment:deployFlow',
    postV3beta1EnvironmentDeployFlowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:environment:runContinuousTest',
    postV3beta1EnvironmentRunContinuousTestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name',
    getV3beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3beta1/:name',
    deleteV3beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3beta1/:name',
    patchV3beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name/locations',
    getV3beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name/operations',
    getV3beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:cancel',
    postV3beta1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:export',
    postV3beta1NameExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:load',
    postV3beta1NameLoadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:name:lookupEnvironmentHistory',
    getV3beta1NameLookupEnvironmentHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:restore',
    postV3beta1NameRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:run',
    postV3beta1NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:start',
    postV3beta1NameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:stop',
    postV3beta1NameStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:train',
    postV3beta1NameTrainHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:name:validate',
    postV3beta1NameValidateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/agents',
    getV3beta1ParentAgentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/agents',
    postV3beta1ParentAgentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/changelogs',
    getV3beta1ParentChangelogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/continuousTestResults',
    getV3beta1ParentContinuousTestResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/deployments',
    getV3beta1ParentDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/entityTypes',
    getV3beta1ParentEntityTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/entityTypes',
    postV3beta1ParentEntityTypesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/environments',
    getV3beta1ParentEnvironmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/environments',
    postV3beta1ParentEnvironmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/experiments',
    getV3beta1ParentExperimentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/experiments',
    postV3beta1ParentExperimentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/flows',
    getV3beta1ParentFlowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/flows',
    postV3beta1ParentFlowsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/flows:import',
    postV3beta1ParentFlowsImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/intents',
    getV3beta1ParentIntentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/intents',
    postV3beta1ParentIntentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/pages',
    getV3beta1ParentPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/pages',
    postV3beta1ParentPagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/results',
    getV3beta1ParentResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/securitySettings',
    getV3beta1ParentSecuritySettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/securitySettings',
    postV3beta1ParentSecuritySettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/testCases',
    getV3beta1ParentTestCasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/testCases',
    postV3beta1ParentTestCasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/testCases:batchDelete',
    postV3beta1ParentTestCasesBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/testCases:batchRun',
    postV3beta1ParentTestCasesBatchRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/testCases:export',
    postV3beta1ParentTestCasesExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/testCases:import',
    postV3beta1ParentTestCasesImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/transitionRouteGroups',
    getV3beta1ParentTransitionRouteGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/transitionRouteGroups',
    postV3beta1ParentTransitionRouteGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/versions',
    getV3beta1ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/versions',
    postV3beta1ParentVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3beta1/:parent/webhooks',
    getV3beta1ParentWebhooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:parent/webhooks',
    postV3beta1ParentWebhooksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:session:detectIntent',
    postV3beta1SessionDetectIntentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:session:fulfillIntent',
    postV3beta1SessionFulfillIntentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3beta1/:session:matchIntent',
    postV3beta1SessionMatchIntentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
