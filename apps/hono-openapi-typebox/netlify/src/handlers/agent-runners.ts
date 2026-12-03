import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AgentRunnerSchema,
  AgentRunnerSessionSchema,
  AgentRunnerSessionSetupSchema,
  AgentRunnerSessionAnswerSchema,
  AgentRunnerErrorSchema,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AgentRunnerSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          site_id: Type.String(),
          account_id: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
          branch: Type.Optional(Type.String()),
          result_branch: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSchema)) },
          },
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          site_id: Type.String(),
          deploy_id: Type.Optional(Type.String()),
          branch: Type.Optional(Type.String()),
          prompt: Type.Optional(Type.String()),
          agent: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          parent_agent_runner_id: Type.Optional(Type.String()),
          dev_server_image: Type.Optional(Type.String()),
          file_keys: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'The run has no changes.' },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          strip_binary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AgentRunnerSessionSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String()),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSessionSchema)) },
          },
        },
        '400': {
          description: '`prompt_required` or `invalid_request`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '403': {
          description: '`plan_not_eligible` or `ai_credit_limit_disabled`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '409': {
          description:
            '`active_session_exists` while a session is still running, or `follow_up_unavailable` once the run is publishing or published.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '422': {
          description: '`deploy_zip_unavailable`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '429': {
          description:
            '`concurrency_limit_reached`, `ai_credit_limit_exceeded` or `ai_credit_limit_reached`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ agent_runner_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prompt: Type.Optional(Type.String()),
          agent: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          file_keys: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentRunnerSessionSetupSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSessionSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSessionSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          is_published: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerSessionSchema)) },
          },
        },
        '400': {
          description:
            '`ref_id_required`, `invalid_response`, or `interaction_can_only_be_skipped` when answering an `authorization` or `setup_request` interaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '422': {
          description: '`interaction_not_found` or `interaction_not_pending`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        '429': {
          description: '`concurrency_limit_reached`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunnerErrorSchema)) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ agent_runner_id: Type.String(), agent_runner_session_id: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(AgentRunnerSessionAnswerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
