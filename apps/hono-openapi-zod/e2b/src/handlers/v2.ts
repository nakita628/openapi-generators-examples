import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TemplateUpdateRequestSchema,
  TemplateUpdateResponseSchema,
  SandboxStateSchema,
  OrderDirectionSchema,
  SandboxLogsV2ResponseSchema,
  SandboxSchema,
  ListedSandboxSchema,
  NewSandboxV2Schema,
  ConnectSandboxV2Schema,
  TemplateSchema,
  TemplateV2Schema,
  TemplateBuildStartV2Schema,
  LogLevelSchema,
  LogsDirectionSchema,
  ErrorSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
  _503Response,
  _504Response,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/sandboxes',
    describeRoute({
      summary: 'List sandboxes (v2)',
      description: 'List all sandboxes',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned all running sandboxes',
          headers: {
            'X-Next-Token': { $ref: '#/components/headers/XNextToken' },
            'X-Total-Running': { $ref: '#/components/headers/XTotalRunning' },
          },
          content: { 'application/json': { schema: resolver(z.array(ListedSandboxSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      z.object({
        metadata: z.string().exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SandboxStateSchema),
          )
          .exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        template: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes',
    describeRoute({
      summary: 'Create sandbox (v2)',
      description:
        'Create a sandbox from the template. All system communication with the sandbox is secured.',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'The sandbox was created successfully',
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401Response,
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': {
          description: 'Too many requests',
          headers: {
            'Should-Retry': { $ref: '#/components/headers/ShouldRetry' },
            'Retry-After': {
              description:
                'When present, the number of seconds to wait before retrying the request.',
              required: false,
              schema: { type: 'integer', minimum: 0 },
              example: 30,
            },
          },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '504': {
          description: 'Backend timeout',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
      }),
    ),
    validator('json', NewSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sandboxes/:sandboxID/logs',
    describeRoute({
      summary: 'Sandbox logs (v2)',
      description: 'Get sandbox logs',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the sandbox logs',
          content: { 'application/json': { schema: resolver(SandboxLogsV2ResponseSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ sandboxID: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000),
          )
          .default(1000)
          .exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        search: z.string().max(256).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sandboxes/:sandboxID/connect',
    describeRoute({
      summary: 'Connect sandbox (v2)',
      description:
        "Returns sandbox details. If the sandbox is paused, it will be resumed. TTL is only extended. The request body is optional; an omitted timeout defaults to 300 seconds. Answers 409 with error_code sandbox_snapshot_guest_agent_unresponsive when the paused sandbox's snapshot was taken while its guest agent was not responding and the request did not ask for `memory: false`.",
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'The sandbox was already running',
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
        },
        '201': {
          description: 'The sandbox was resumed successfully',
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
        '504': _504Response,
      },
    }),
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', ConnectSandboxV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates',
    describeRoute({
      summary: 'List templates (v2)',
      description: 'List all templates',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned all templates',
          headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
          content: { 'application/json': { schema: resolver(z.array(TemplateSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/templates/:templateID/builds/:buildID',
    describeRoute({
      summary: 'Start template build (v2)',
      description:
        'Start the build. With an Idempotency-Key, replays continue to work after the build has left the waiting state.',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '202': { description: 'The build has started' },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Authentication error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ templateID: z.string(), buildID: z.string() })),
    validator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .regex(/^[a-z0-9-]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
      }),
    ),
    validator('json', TemplateBuildStartV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/templates/:templateID',
    describeRoute({
      summary: 'Template info (v2)',
      description:
        'Get a template by its ID or name, with its default build and without its other builds.',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the template',
          content: { 'application/json': { schema: resolver(TemplateV2Schema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ templateID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/templates/:templateID',
    describeRoute({
      summary: 'Update template (v2)',
      description: 'Update template',
      tags: ['templates'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'The template was updated successfully',
          content: { 'application/json': { schema: resolver(TemplateUpdateResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ templateID: z.string() })),
    validator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
