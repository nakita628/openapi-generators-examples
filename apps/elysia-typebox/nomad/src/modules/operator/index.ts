import { Elysia, t } from 'elysia'
import {
  AutopilotConfigurationSchema,
  OperatorHealthReplySchema,
  PreemptionConfigSchema,
  RaftConfigurationSchema,
  RaftServerSchema,
  SchedulerConfigurationSchema,
  SchedulerConfigurationResponseSchema,
  SchedulerSetConfigurationResponseSchema,
  ServerHealthSchema,
} from '../../components/schemas'
import { OperatorModel } from './model'

export const operator = new Elysia()
  .model({
    AutopilotConfiguration: AutopilotConfigurationSchema,
    OperatorHealthReply: OperatorHealthReplySchema,
    PreemptionConfig: PreemptionConfigSchema,
    RaftConfiguration: RaftConfigurationSchema,
    RaftServer: RaftServerSchema,
    SchedulerConfiguration: SchedulerConfigurationSchema,
    SchedulerConfigurationResponse: SchedulerConfigurationResponseSchema,
    SchedulerSetConfigurationResponse: SchedulerSetConfigurationResponseSchema,
    ServerHealth: ServerHealthSchema,
  })
  .get('/operator/autopilot/configuration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.GetOperatorAutopilotConfigurationQuery,
    headers: OperatorModel.GetOperatorAutopilotConfigurationHeaders,
    response: {
      200: 'AutopilotConfiguration',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'GetOperatorAutopilotConfiguration',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .put('/operator/autopilot/configuration', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.PutOperatorAutopilotConfigurationQuery,
    headers: OperatorModel.PutOperatorAutopilotConfigurationHeaders,
    body: 'AutopilotConfiguration',
    response: {
      200: OperatorModel.PutOperatorAutopilotConfigurationResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'PutOperatorAutopilotConfiguration',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/operator/autopilot/health', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.GetOperatorAutopilotHealthQuery,
    headers: OperatorModel.GetOperatorAutopilotHealthHeaders,
    response: {
      200: 'OperatorHealthReply',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'GetOperatorAutopilotHealth',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/operator/raft/configuration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.GetOperatorRaftConfigurationQuery,
    headers: OperatorModel.GetOperatorRaftConfigurationHeaders,
    response: {
      200: 'RaftConfiguration',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'GetOperatorRaftConfiguration',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .delete('/operator/raft/peer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.DeleteOperatorRaftPeerQuery,
    headers: OperatorModel.DeleteOperatorRaftPeerHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Operator'],
      operationId: 'DeleteOperatorRaftPeer',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/operator/scheduler/configuration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.GetOperatorSchedulerConfigurationQuery,
    headers: OperatorModel.GetOperatorSchedulerConfigurationHeaders,
    response: {
      200: 'SchedulerConfigurationResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'GetOperatorSchedulerConfiguration',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/operator/scheduler/configuration', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: OperatorModel.PostOperatorSchedulerConfigurationQuery,
    headers: OperatorModel.PostOperatorSchedulerConfigurationHeaders,
    body: 'SchedulerConfiguration',
    response: {
      200: 'SchedulerSetConfigurationResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Operator'],
      operationId: 'PostOperatorSchedulerConfiguration',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
