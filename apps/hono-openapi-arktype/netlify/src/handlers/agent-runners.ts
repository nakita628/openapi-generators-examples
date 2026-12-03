import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(AgentRunnerSchema).array()) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        site_id: 'string',
        account_id: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?': 'string',
        'title?': 'string',
        'branch?': 'string',
        'result_branch?': 'string',
        'user_id?': 'string',
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        site_id: 'string',
        'deploy_id?': 'string',
        'branch?': 'string',
        'prompt?': 'string',
        'agent?': 'string',
        'model?': 'string',
        'parent_agent_runner_id?': 'string',
        'dev_server_image?': 'string',
        'file_keys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ agent_runner_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string' })),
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
        '200': {
          description: 'OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'The run has no changes.' },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ agent_runner_id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'strip_binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ agent_runner_id: 'string' })),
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
          content: {
            'application/json': { schema: resolver(type(AgentRunnerSessionSchema).array()) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ agent_runner_id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'state?': 'string',
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_by?': "'asc' | 'desc'",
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
    validator('param', type({ agent_runner_id: 'string' })),
    validator(
      'query',
      type({
        'prompt?': 'string',
        'agent?': 'string',
        'model?': 'string',
        'file_keys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ agent_runner_id: 'string', agent_runner_session_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string', agent_runner_session_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string', agent_runner_session_id: 'string' })),
    validator(
      'query',
      type({
        'is_published?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    validator('param', type({ agent_runner_id: 'string', agent_runner_session_id: 'string' })),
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
    validator('param', type({ agent_runner_id: 'string', agent_runner_session_id: 'string' })),
    validator('json', AgentRunnerSessionAnswerSchema),
    (c) => { throw new Error('Not implemented') },
  )
