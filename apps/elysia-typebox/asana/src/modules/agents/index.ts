import { Elysia } from 'elysia'
import {
  AgentCompactSchema,
  AgentResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { AgentsModel } from './model'

export const agents = new Elysia()
  .model({
    AgentCompact: AgentCompactSchema,
    AgentResponse: AgentResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/agents/:agent_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AgentsModel.getAgentParams,
    query: AgentsModel.getAgentQuery,
    response: {
      200: AgentsModel.getAgentResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Get an agent',
      description: 'Returns the complete record for a single agent (AI Teammate).',
      operationId: 'getAgent',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
