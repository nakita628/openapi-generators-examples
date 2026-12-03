import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AgentRunnerSchema,
  AgentRunnerSessionSchema,
  AgentRunnerSessionSetupSchema,
  AgentRunnerSessionAnswerSchema,
  AgentRunnerErrorSchema,
  ErrorResponse,
} from '../components'

export const agentRunnersHandler = new Hono()
  .get(
    '/agent_runners',
    describeRoute({
      operationId: 'listAgentRunners',
      summary: "List a site's agent runs",
      tags: ['agentRunner'],
      description:
        "Lists a site's agent runs, most recently active first. Archived runs are left out unless `state` is `archived`.",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(AgentRunnerSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        site_id: z.string(),
        account_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        title: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        result_branch: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners',
    describeRoute({
      operationId: 'createAgentRunner',
      summary: 'Start an agent run',
      tags: ['agentRunner'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSchema) } },
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        site_id: z.string(),
        deploy_id: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        parent_agent_runner_id: z.string().exactOptional(),
        dev_server_image: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id',
    describeRoute({
      operationId: 'getAgentRunner',
      summary: 'Get an agent run',
      tags: ['agentRunner'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id',
    describeRoute({
      operationId: 'deleteAgentRunner',
      summary: 'Stop an agent run (alias)',
      tags: ['hiddenAgentRunner'],
      description: "Same as `POST /agent_runners/{agent_runner_id}/stop`. Doesn't delete the run.",
      responses: {
        '202': {
          description:
            "Accepted. Same behavior as `stopAgentRunner`: the response has no body, the run's active sessions are set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id',
    describeRoute({
      operationId: 'updateAgentRunner',
      summary: 'Update an agent run',
      tags: ['agentRunner'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/stop',
    describeRoute({
      operationId: 'stopAgentRunner',
      summary: 'Stop an agent run',
      tags: ['agentRunner'],
      description: "Stops the run's active session. Stopping happens in the background.",
      responses: {
        '202': {
          description:
            "Accepted. The response has no body. The run's active sessions are set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.",
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/diff',
    describeRoute({
      operationId: 'getAgentRunnerDiff',
      summary: "Get an agent run's diff",
      tags: ['agentRunner'],
      description:
        "Returns the run's changes as a unified diff. With `page`, returns that page of changed files and sets pagination headers.",
      responses: {
        '200': { description: 'OK', content: { 'text/plain': { schema: resolver(z.string()) } } },
        '404': { description: 'The run has no changes.' },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        strip_binary: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/archive',
    describeRoute({
      operationId: 'archiveAgentRunner',
      summary: 'Archive an agent run',
      tags: ['agentRunner'],
      responses: {
        '202': {
          description:
            'Accepted. The response has no body. The archive is applied before this returns: `getAgentRunner` (`GET /agent_runners/{agent_runner_id}`) reports `state` as `archived`.',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions',
    describeRoute({
      operationId: 'listAgentRunnerSessions',
      summary: "List an agent run's sessions",
      tags: ['agentRunnerSession'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(AgentRunnerSessionSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        state: z.string().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_by: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions',
    describeRoute({
      operationId: 'createAgentRunnerSession',
      summary: 'Start a follow-up agent run session',
      tags: ['agentRunnerSession'],
      description: 'Starts a follow-up session on the run.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSessionSchema) } },
        },
        '400': {
          description: '`prompt_required` or `invalid_request`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '403': {
          description: '`plan_not_eligible` or `ai_credit_limit_disabled`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '409': {
          description:
            '`active_session_exists` while a session is still running, or `follow_up_unavailable` once the run is publishing or published.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '422': {
          description: '`deploy_zip_unavailable`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '429': {
          description:
            '`concurrency_limit_reached`, `ai_credit_limit_exceeded` or `ai_credit_limit_reached`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ agent_runner_id: z.string() })),
    validator(
      'query',
      z.object({
        prompt: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        model: z.string().exactOptional(),
        file_keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', AgentRunnerSessionSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    describeRoute({
      operationId: 'getAgentRunnerSession',
      summary: 'Get an agent run session',
      tags: ['agentRunnerSession'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSessionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    describeRoute({
      operationId: 'deleteAgentRunnerSession',
      summary: 'Stop an agent run session (alias)',
      tags: ['hiddenAgentRunner'],
      description:
        "Same as `POST /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}/stop`. Doesn't delete the session.",
      responses: {
        '202': {
          description:
            'Accepted. Same behavior as `stopAgentRunnerSession`: the response has no body, the session is set to `cancelled` before it returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id',
    describeRoute({
      operationId: 'updateAgentRunnerSession',
      summary: 'Update an agent run session',
      tags: ['agentRunnerSession'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSessionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    validator('query', z.object({ is_published: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/stop',
    describeRoute({
      operationId: 'stopAgentRunnerSession',
      summary: 'Stop an agent run session',
      tags: ['agentRunnerSession'],
      description: 'Stops the session. Stopping happens in the background.',
      responses: {
        '202': {
          description:
            'Accepted. The response has no body. The session is set to `cancelled` before this returns, and the sandbox shuts down in the background. To confirm, poll `getAgentRunnerSession` (`GET /agent_runners/{agent_runner_id}/sessions/{agent_runner_session_id}`) and check that `state` is `cancelled`.',
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_runners/:agent_runner_id/sessions/:agent_runner_session_id/answers',
    describeRoute({
      operationId: 'answerAgentRunnerSession',
      summary: "Answer an agent run session's pending interaction",
      tags: ['agentRunnerSession'],
      description:
        'Answers or skips a pending interaction and resumes the session. A session waiting on an interaction is in the `await_input` state.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AgentRunnerSessionSchema) } },
        },
        '400': {
          description:
            '`ref_id_required`, `invalid_response`, or `interaction_can_only_be_skipped` when answering an `authorization` or `setup_request` interaction.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '422': {
          description: '`interaction_not_found` or `interaction_not_pending`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        '429': {
          description: '`concurrency_limit_reached`.',
          content: { 'application/json': { schema: resolver(AgentRunnerErrorSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      z.object({ agent_runner_id: z.string(), agent_runner_session_id: z.string() }),
    ),
    validator('json', AgentRunnerSessionAnswerSchema),
    (c) => { throw new Error('Not implemented') },
  )
