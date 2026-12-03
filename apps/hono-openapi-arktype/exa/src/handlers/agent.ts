import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(AgentRunListSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': AgentRunIdSchema.describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        ),
      }),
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
            'application/json': { schema: resolver(AgentRunSchema) },
            'text/event-stream': { schema: resolver(AgentRunEventSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'accept?': type("'application/json' | 'text/event-stream'").describe(
          'Set to `text/event-stream` to receive server-sent events.',
        ),
        'exa-beta?': type('string').describe(
          'Comma-separated beta feature tokens for opting into experimental features.',
        ),
      }),
    ),
    validator('json', CreateAgentRunRequestSchema),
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
          content: { 'application/json': { schema: resolver(AgentRunSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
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
          content: { 'application/json': { schema: resolver(DeleteAgentRunResponseSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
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
          content: { 'application/json': { schema: resolver(AgentRunSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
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
          content: { 'application/json': { schema: resolver(AgentRunSchema) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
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
            'application/json': { schema: resolver(AgentRunEventListSchema) },
            'text/event-stream': { schema: resolver(AgentRunEventSchema) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: { 'application/json': { schema: resolver(AgentErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': type('string').describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
        ),
      }),
    ),
    validator(
      'header',
      type({
        'accept?': type("'application/json' | 'text/event-stream'").describe(
          'Set to `text/event-stream` to receive server-sent events.',
        ),
        'last-event-id?': type('string').describe(
          'For SSE replay, return only events after this event ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
