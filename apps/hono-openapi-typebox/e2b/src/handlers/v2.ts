import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListedSandboxSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metadata: Type.Optional(Type.String()),
          state: Type.Optional(Type.Array(SandboxStateSchema)),
          order: Type.Optional(OrderDirectionSchema),
          startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          template: Type.Optional(Type.String()),
          nextToken: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) } },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': _401Response,
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '504': {
          description: 'Backend timeout',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NewSandboxV2Schema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SandboxLogsV2ResponseSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          direction: Type.Optional(LogsDirectionSchema),
          level: Type.Optional(LogLevelSchema),
          search: Type.Optional(Type.String({ maxLength: 256 })),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) } },
        },
        '201': {
          description: 'The sandbox was resumed successfully',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(ConnectSandboxV2Schema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TemplateSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          teamID: Type.Optional(
            Type.String({
              description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
            }),
          ),
          nextToken: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Authentication error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'Forbidden',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description:
            'The Idempotency-Key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ templateID: Type.String(), buildID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'idempotency-key': Type.Optional(
            Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TemplateBuildStartV2Schema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateV2Schema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ templateID: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemplateUpdateResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ templateID: Type.String() }))),
    validator('json', toStandardSchemaV1(TemplateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
