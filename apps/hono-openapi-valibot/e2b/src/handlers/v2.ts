import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ListedSandboxSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      v.object({
        metadata: v.optional(v.string()),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SandboxStateSchema),
          ),
        ),
        order: v.optional(OrderDirectionSchema),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        template: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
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
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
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
    validator('param', v.object({ sandboxID: v.string() })),
    validator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        direction: v.optional(LogsDirectionSchema),
        level: v.optional(LogLevelSchema),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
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
    validator('param', v.object({ sandboxID: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(TemplateSchema)) } },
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
      v.object({
        teamID: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
          ),
        ),
        nextToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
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
    validator('param', v.object({ templateID: v.string(), buildID: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.regex(/^[a-z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        }),
      ),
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
    validator('param', v.object({ templateID: v.string() })),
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
    validator('param', v.object({ templateID: v.string() })),
    validator('json', TemplateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
