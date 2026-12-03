import { Elysia } from 'elysia'
import {
  AgentExchangeSummarySchema,
  AgentPendingApprovalSchema,
  AgentTraceAgentSchema,
  AgentTraceArtifactSchema,
  AgentTraceErrorSchema,
  AgentTraceEventSchema,
  AuditMetadataSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'
import { AgentModel } from './model'

export const agent = new Elysia()
  .model({
    AgentExchangeSummary: AgentExchangeSummarySchema,
    AgentPendingApproval: AgentPendingApprovalSchema,
    AgentTraceAgent: AgentTraceAgentSchema,
    AgentTraceArtifact: AgentTraceArtifactSchema,
    AgentTraceError: AgentTraceErrorSchema,
    AgentTraceEvent: AgentTraceEventSchema,
    AuditMetadata: AuditMetadataSchema,
    ThreatProtectionOverride: ThreatProtectionOverrideSchema,
  })
  .get('/agent', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentModel.listAgentsQuery,
    response: { 200: AgentModel.listAgentsResponse200, 400: AgentModel.listAgentsResponse400 },
    detail: {
      tags: ['Agent'],
      summary: 'List agent runs',
      operationId: 'listAgents',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/agent', ({ body }) => { throw new Error('Not implemented') }, {
    body: AgentModel.startAgentBody,
    response: {
      200: AgentModel.startAgentResponse200,
      400: AgentModel.startAgentResponse400,
      402: AgentModel.startAgentResponse402,
      403: AgentModel.startAgentResponse403,
      429: AgentModel.startAgentResponse429,
      500: AgentModel.startAgentResponse500,
    },
    detail: {
      tags: ['Agent'],
      summary: 'Start an agent task for agentic data extraction',
      operationId: 'startAgent',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/agent/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.getAgentStatusParams,
    response: {
      200: AgentModel.getAgentStatusResponse200,
      400: AgentModel.getAgentStatusResponse400,
      404: AgentModel.getAgentStatusResponse404,
    },
    detail: {
      tags: ['Agent'],
      summary: 'Get the status of an agent job',
      operationId: 'getAgentStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/agent/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.cancelAgentParams,
    response: {
      200: AgentModel.cancelAgentResponse200,
      400: AgentModel.cancelAgentResponse400,
      404: AgentModel.cancelAgentResponse404,
      409: AgentModel.cancelAgentResponse409,
    },
    detail: {
      tags: ['Agent'],
      summary: 'Cancel an agent job',
      operationId: 'cancelAgent',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/agent/:jobId/trace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AgentModel.getAgentTraceParams,
    query: AgentModel.getAgentTraceQuery,
    response: {
      200: AgentModel.getAgentTraceResponse200,
      400: AgentModel.getAgentTraceResponse400,
      404: AgentModel.getAgentTraceResponse404,
    },
    detail: {
      tags: ['Agent'],
      summary: 'Get the execution trace of an agent job',
      operationId: 'getAgentTrace',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/agent/:jobId/snapshots/:snapshotId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentModel.getAgentSnapshotParams,
    response: {
      200: AgentModel.getAgentSnapshotResponse200,
      400: AgentModel.getAgentSnapshotResponse400,
      404: AgentModel.getAgentSnapshotResponse404,
    },
    detail: {
      tags: ['Agent'],
      summary: 'Get an output snapshot of an agent job',
      operationId: 'getAgentSnapshot',
      security: [{ bearerAuth: [] }],
    },
  })
