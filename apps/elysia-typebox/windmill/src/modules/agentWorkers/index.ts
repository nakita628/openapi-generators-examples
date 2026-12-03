import { Elysia, t } from 'elysia'
import { AgentWorkersModel } from './model'

export const agentWorkers = new Elysia()
  .post('/agent_workers/create_agent_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: AgentWorkersModel.createAgentTokenBody,
    response: { 200: AgentWorkersModel.createAgentTokenResponse200 },
    detail: {
      tags: ['agent_workers'],
      summary: 'create agent token',
      operationId: 'createAgentToken',
    },
  })
  .post('/agent_workers/blacklist_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: AgentWorkersModel.blacklistAgentTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent_workers'],
      summary: 'blacklist agent token (requires super admin)',
      operationId: 'blacklistAgentToken',
    },
  })
  .post('/agent_workers/remove_blacklist_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: AgentWorkersModel.removeBlacklistAgentTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent_workers'],
      summary: 'remove agent token from blacklist (requires super admin)',
      operationId: 'removeBlacklistAgentToken',
    },
  })
  .get('/agent_workers/list_blacklisted_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentWorkersModel.listBlacklistedAgentTokensQuery,
    response: { 200: AgentWorkersModel.listBlacklistedAgentTokensResponse200 },
    detail: {
      tags: ['agent_workers'],
      summary: 'list blacklisted agent tokens (requires super admin)',
      operationId: 'listBlacklistedAgentTokens',
    },
  })
  .get('/agent_workers/get_min_version', () => { throw new Error('Not implemented') }, {
    response: { 200: AgentWorkersModel.getMinVersionResponse200 },
    detail: {
      tags: ['agent_workers'],
      summary: 'get minimum worker version across all workers',
      operationId: 'getMinVersion',
    },
  })
