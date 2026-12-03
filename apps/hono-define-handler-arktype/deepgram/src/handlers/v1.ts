import { Hono } from 'hono'
import {
  getV1AgentSettingsThinkModelsHandler,
  getV1ProjectsProjectIdAgentsHandler,
  postV1ProjectsProjectIdAgentsHandler,
  getV1ProjectsProjectIdAgentsAgentIdHandler,
  putV1ProjectsProjectIdAgentsAgentIdHandler,
  deleteV1ProjectsProjectIdAgentsAgentIdHandler,
  getV1ProjectsProjectIdAgentVariablesHandler,
  postV1ProjectsProjectIdAgentVariablesHandler,
  getV1ProjectsProjectIdAgentVariablesVariableIdHandler,
  deleteV1ProjectsProjectIdAgentVariablesVariableIdHandler,
  patchV1ProjectsProjectIdAgentVariablesVariableIdHandler,
  postV1ListenHandler,
  postV1SpeakHandler,
  postV1ReadHandler,
  getV1ProjectsHandler,
  getV1ProjectsProjectIdHandler,
  deleteV1ProjectsProjectIdHandler,
  patchV1ProjectsProjectIdHandler,
  deleteV1ProjectsProjectIdLeaveHandler,
  getV1ProjectsProjectIdModelsHandler,
  getV1ProjectsProjectIdModelsModelIdHandler,
  getV1ModelsHandler,
  getV1ModelsModelIdHandler,
  getV1ProjectsProjectIdKeysHandler,
  postV1ProjectsProjectIdKeysHandler,
  getV1ProjectsProjectIdKeysKeyIdHandler,
  deleteV1ProjectsProjectIdKeysKeyIdHandler,
  getV1ProjectsProjectIdMembersHandler,
  deleteV1ProjectsProjectIdMembersMemberIdHandler,
  getV1ProjectsProjectIdMembersMemberIdScopesHandler,
  putV1ProjectsProjectIdMembersMemberIdScopesHandler,
  getV1ProjectsProjectIdInvitesHandler,
  postV1ProjectsProjectIdInvitesHandler,
  deleteV1ProjectsProjectIdInvitesEmailHandler,
  getV1ProjectsProjectIdRequestsHandler,
  getV1ProjectsProjectIdRequestsRequestIdHandler,
  getV1ProjectsProjectIdUsageHandler,
  getV1ProjectsProjectIdUsageFieldsHandler,
  getV1ProjectsProjectIdUsageBreakdownHandler,
  getV1ProjectsProjectIdBalancesHandler,
  getV1ProjectsProjectIdBalancesBalanceIdHandler,
  getV1ProjectsProjectIdBillingBreakdownHandler,
  getV1ProjectsProjectIdBillingFieldsHandler,
  getV1ProjectsProjectIdPurchasesHandler,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler,
  postV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler,
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler,
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler,
  postV1AuthGrantHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/agent/settings/think/models',
    getV1AgentSettingsThinkModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/agents',
    getV1ProjectsProjectIdAgentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_id/agents',
    postV1ProjectsProjectIdAgentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/agents/:agent_id',
    getV1ProjectsProjectIdAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project_id/agents/:agent_id',
    putV1ProjectsProjectIdAgentsAgentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/agents/:agent_id',
    deleteV1ProjectsProjectIdAgentsAgentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/agent-variables',
    getV1ProjectsProjectIdAgentVariablesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_id/agent-variables',
    postV1ProjectsProjectIdAgentVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    getV1ProjectsProjectIdAgentVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    deleteV1ProjectsProjectIdAgentVariablesVariableIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:project_id/agent-variables/:variable_id',
    patchV1ProjectsProjectIdAgentVariablesVariableIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/listen',
    postV1ListenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/speak',
    postV1SpeakHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/read',
    postV1ReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects',
    getV1ProjectsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id',
    getV1ProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id',
    deleteV1ProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:project_id',
    patchV1ProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/leave',
    deleteV1ProjectsProjectIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/models',
    getV1ProjectsProjectIdModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/models/:model_id',
    getV1ProjectsProjectIdModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models',
    getV1ModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/models/:model_id',
    getV1ModelsModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/keys',
    getV1ProjectsProjectIdKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_id/keys',
    postV1ProjectsProjectIdKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/keys/:key_id',
    getV1ProjectsProjectIdKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/keys/:key_id',
    deleteV1ProjectsProjectIdKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/members',
    getV1ProjectsProjectIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/members/:member_id',
    deleteV1ProjectsProjectIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/members/:member_id/scopes',
    getV1ProjectsProjectIdMembersMemberIdScopesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project_id/members/:member_id/scopes',
    putV1ProjectsProjectIdMembersMemberIdScopesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/invites',
    getV1ProjectsProjectIdInvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_id/invites',
    postV1ProjectsProjectIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project_id/invites/:email',
    deleteV1ProjectsProjectIdInvitesEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/requests',
    getV1ProjectsProjectIdRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/requests/:request_id',
    getV1ProjectsProjectIdRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/usage',
    getV1ProjectsProjectIdUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/usage/fields',
    getV1ProjectsProjectIdUsageFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/usage/breakdown',
    getV1ProjectsProjectIdUsageBreakdownHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/balances',
    getV1ProjectsProjectIdBalancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/balances/:balance_id',
    getV1ProjectsProjectIdBalancesBalanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/billing/breakdown',
    getV1ProjectsProjectIdBillingBreakdownHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/billing/fields',
    getV1ProjectsProjectIdBillingFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/purchases',
    getV1ProjectsProjectIdPurchasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project_id/self-hosted/distribution/credentials',
    postV1ProjectsProjectIdSelfHostedDistributionCredentialsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project_id/self-hosted/distribution/credentials/:distribution_credentials_id',
    deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/auth/grant',
    postV1AuthGrantHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
