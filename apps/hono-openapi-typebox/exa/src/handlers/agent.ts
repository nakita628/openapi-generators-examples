import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunListSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(AgentRunIdSchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunSchema)) },
            'text/event-stream': { schema: resolver(toStandardSchemaV1(AgentRunEventSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('text/event-stream')], {
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'exa-beta': Type.Optional(
            Type.String({
              description:
                'Comma-separated beta feature tokens for opting into experimental features.',
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAgentRunRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentRunSchema)) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AgentRunIdSchema }))),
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
              schema: resolver(toStandardSchemaV1(DeleteAgentRunResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AgentRunIdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentRunSchema)) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AgentRunIdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AgentRunSchema)) } },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AgentRunIdSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AgentRunEventListSchema)) },
            'text/event-stream': { schema: resolver(toStandardSchemaV1(AgentRunEventSchema)) },
          },
        },
        '400': {
          description: 'Invalid request.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '401': {
          description: 'Team context or authentication was not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '403': ForbiddenResponseResponse,
        '404': {
          description: 'Run not found.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '429': {
          description: 'Agent run concurrency limit reached.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
        '500': {
          description: 'Server error or run timeout.',
          headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AgentErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AgentRunIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({
              description:
                'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.Union([Type.Literal('application/json'), Type.Literal('text/event-stream')], {
              description: 'Set to `text/event-stream` to receive server-sent events.',
            }),
          ),
          'last-event-id': Type.Optional(
            Type.String({ description: 'For SSE replay, return only events after this event ID.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
