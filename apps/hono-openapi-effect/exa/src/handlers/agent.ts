import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateAgentRunRequestSchema,
  AgentRunIdSchema,
  AgentRunSchema,
  AgentErrorResponseSchema,
  AgentRunListSchema,
  DeleteAgentRunResponseSchema,
  AgentRunEventListSchema,
  AgentRunEventSchema,
  ForbiddenResponseResponse,
} from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    describeRoute({
      operationId: 'listAgentRuns',
      summary: 'List runs',
      description: 'List Agent runs for your team, ordered from newest to oldest.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Paginated Agent runs',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunListSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            AgentRunIdSchema.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    describeRoute({
      operationId: 'createAgentRun',
      summary: 'Create a run',
      description:
        'Create an asynchronous Agent run. By default, the API returns the run object immediately. Set `Accept: text/event-stream` to stream run lifecycle events until the run reaches a terminal status.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run created',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunSchema)) },
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunEventSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(
            Schema.Literals(['application/json', 'text/event-stream']).annotate({
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'exa-beta': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated beta feature tokens for opting into experimental features.',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAgentRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id',
    describeRoute({
      operationId: 'getAgentRun',
      summary: 'Get a run',
      description: 'Retrieve a single Agent run by ID.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/runs/:id',
    describeRoute({
      operationId: 'deleteAgentRun',
      summary: 'Delete a run',
      description: 'Delete a stored Agent run.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run deleted',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteAgentRunResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/cancel',
    describeRoute({
      operationId: 'cancelAgentRun',
      summary: 'Cancel a run',
      description:
        'Cancel a queued or running Agent run immediately without returning any results. You are billed for usage accrued before cancellation. If the run has already reached a terminal status, the API returns the existing run.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    describeRoute({
      operationId: 'stopAgentRun',
      summary: 'Stop a run',
      description:
        'Complete a running Agent run early, returning the results gathered so far. You are billed for usage accrued before the stop. Currently supported only for `ultra` effort runs. If the run has already reached a terminal status, the API returns the existing run.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AgentRunSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    describeRoute({
      operationId: 'listAgentRunEvents',
      summary: 'List run events',
      description:
        'List stored events for an Agent run. Set `Accept: text/event-stream` to replay stored events as server-sent events. Use `cursor` for JSON pagination or `Last-Event-ID` for SSE replay.',
      tags: ['Agent'],
      responses: {
        '200': {
          description: 'Agent run events',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunEventListSchema)),
            },
            'text/event-stream': {
              schema: resolver(Schema.toStandardSchemaV1(AgentRunEventSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AgentErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.optionalKey(
            Schema.Literals(['application/json', 'text/event-stream']).annotate({
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'last-event-id': Schema.optionalKey(
            Schema.String.annotate({
              description: 'For SSE replay, return only events after this event ID.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
