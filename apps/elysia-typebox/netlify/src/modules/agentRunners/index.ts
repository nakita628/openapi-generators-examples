import { Elysia, t } from 'elysia'
import {
  AgentRunnerSchema,
  AgentRunnerErrorSchema,
  AgentRunnerSessionSchema,
  AgentRunnerSessionAnswerSchema,
  AgentRunnerSessionConfigSchema,
  AgentRunnerSessionInteractionSchema,
  AgentRunnerSessionSetupSchema,
  AgentRunnerSessionStepSchema,
  AgentRunnerSessionUsageSchema,
  AgentRunnerUserSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AgentRunnersModel } from './model'

export const agentRunners = new Elysia()
  .model({
    AgentRunner: AgentRunnerSchema,
    AgentRunnerError: AgentRunnerErrorSchema,
    AgentRunnerSession: AgentRunnerSessionSchema,
    AgentRunnerSessionAnswer: AgentRunnerSessionAnswerSchema,
    AgentRunnerSessionConfig: AgentRunnerSessionConfigSchema,
    AgentRunnerSessionInteraction: AgentRunnerSessionInteractionSchema,
    AgentRunnerSessionSetup: AgentRunnerSessionSetupSchema,
    AgentRunnerSessionStep: AgentRunnerSessionStepSchema,
    AgentRunnerSessionUsage: AgentRunnerSessionUsageSchema,
    AgentRunnerUser: AgentRunnerUserSchema,
    Error: ErrorSchema,
  })
  .get('/agent_runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentRunnersModel.listAgentRunnersQuery,
    response: { 200: AgentRunnersModel.listAgentRunnersResponse200, default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: "List a site's agent runs",
      description:
        "Lists a site's agent runs, most recently active first. Archived runs are left out unless `state` is `archived`.",
      operationId: 'listAgentRunners',
    },
  })
  .post('/agent_runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: AgentRunnersModel.createAgentRunnerQuery,
    response: { 200: 'AgentRunner', 404: t.Void(), 422: t.Void(), default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: 'Start an agent run',
      operationId: 'createAgentRunner',
    },
  })
  .get('/agent_runners/:agent_runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.getAgentRunnerParams,
    response: { 200: 'AgentRunner', default: 'Error' },
    detail: { tags: ['agentRunner'], summary: 'Get an agent run', operationId: 'getAgentRunner' },
  })
  .delete('/agent_runners/:agent_runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.deleteAgentRunnerParams,
    response: { 202: t.Void(), default: 'Error' },
    detail: {
      tags: ['hiddenAgentRunner'],
      summary: 'Stop an agent run (alias)',
      description: "Same as `POST /agent_runners/{agent_runner_id}/stop`. Doesn't delete the run.",
      operationId: 'deleteAgentRunner',
    },
  })
  .patch('/agent_runners/:agent_runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.updateAgentRunnerParams,
    response: { 200: 'AgentRunner', default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: 'Update an agent run',
      operationId: 'updateAgentRunner',
    },
  })
  .post('/agent_runners/:agent_runner_id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.stopAgentRunnerParams,
    response: { 202: t.Void(), default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: 'Stop an agent run',
      description: "Stops the run's active session. Stopping happens in the background.",
      operationId: 'stopAgentRunner',
    },
  })
  .get('/agent_runners/:agent_runner_id/diff', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.getAgentRunnerDiffParams,
    query: AgentRunnersModel.getAgentRunnerDiffQuery,
    response: { 200: t.Void(), 404: t.Void(), default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: "Get an agent run's diff",
      description:
        "Returns the run's changes as a unified diff. With `page`, returns that page of changed files and sets pagination headers.",
      operationId: 'getAgentRunnerDiff',
    },
  })
  .post('/agent_runners/:agent_runner_id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.archiveAgentRunnerParams,
    response: { 202: t.Void(), 404: t.Void(), 422: t.Void(), default: 'Error' },
    detail: {
      tags: ['agentRunner'],
      summary: 'Archive an agent run',
      operationId: 'archiveAgentRunner',
    },
  })
  .get('/agent_runners/:agent_runner_id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.listAgentRunnerSessionsParams,
    query: AgentRunnersModel.listAgentRunnerSessionsQuery,
    response: { 200: AgentRunnersModel.listAgentRunnerSessionsResponse200, default: 'Error' },
    detail: {
      tags: ['agentRunnerSession'],
      summary: "List an agent run's sessions",
      operationId: 'listAgentRunnerSessions',
    },
  })
  .post('/agent_runners/:agent_runner_id/sessions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.createAgentRunnerSessionParams,
    query: AgentRunnersModel.createAgentRunnerSessionQuery,
    body: 'AgentRunnerSessionSetup',
    response: {
      200: 'AgentRunnerSession',
      400: 'AgentRunnerError',
      403: 'AgentRunnerError',
      404: 'AgentRunnerError',
      409: 'AgentRunnerError',
      422: 'AgentRunnerError',
      429: 'AgentRunnerError',
      default: 'Error',
    },
    detail: {
      tags: ['agentRunnerSession'],
      summary: 'Start a follow-up agent run session',
      description: 'Starts a follow-up session on the run.',
      operationId: 'createAgentRunnerSession',
    },
  })
  .get('/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.getAgentRunnerSessionParams,
    response: { 200: 'AgentRunnerSession', default: 'Error' },
    detail: {
      tags: ['agentRunnerSession'],
      summary: 'Get an agent run session',
      operationId: 'getAgentRunnerSession',
    },
  })
  .delete('/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AgentRunnersModel.deleteAgentRunnerSessionParams,
    response: { 202: t.Void(), default: 'Error' },
    detail: {
      tags: ['hiddenAgentRunner'],
      summary: 'Stop an agent run session (alias)',
      description:
        "Same as `POST /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop`. Doesn't delete the session.",
      operationId: 'deleteAgentRunnerSession',
    },
  })
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AgentRunnersModel.updateAgentRunnerSessionParams,
      query: AgentRunnersModel.updateAgentRunnerSessionQuery,
      response: { 200: 'AgentRunnerSession', default: 'Error' },
      detail: {
        tags: ['agentRunnerSession'],
        summary: 'Update an agent run session',
        operationId: 'updateAgentRunnerSession',
      },
    },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AgentRunnersModel.stopAgentRunnerSessionParams,
      response: { 202: t.Void(), default: 'Error' },
      detail: {
        tags: ['agentRunnerSession'],
        summary: 'Stop an agent run session',
        description: 'Stops the session. Stopping happens in the background.',
        operationId: 'stopAgentRunnerSession',
      },
    },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AgentRunnersModel.answerAgentRunnerSessionParams,
      body: 'AgentRunnerSessionAnswer',
      response: {
        200: 'AgentRunnerSession',
        400: 'AgentRunnerError',
        422: 'AgentRunnerError',
        429: 'AgentRunnerError',
        default: 'Error',
      },
      detail: {
        tags: ['agentRunnerSession'],
        summary: "Answer an agent run session's pending interaction",
        description:
          'Answers or skips a pending interaction and resumes the session. A session waiting on an interaction is in the `await_input` state.',
        operationId: 'answerAgentRunnerSession',
      },
    },
  )
