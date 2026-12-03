import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SnapshotInfoSchema,
  SandboxNetworkUpdateConfigSchema,
  SandboxLogsSchema,
  SandboxMetricSchema,
  SandboxSchema,
  SandboxDetailSchema,
  ListedSandboxSchema,
  SandboxesWithMetricsSchema,
  NewSandboxSchema,
  ResumedSandboxSchema,
  ConnectSandboxSchema,
  SandboxPausedRetentionRequestSchema,
  SandboxTimeoutRequestSchema,
  SandboxRefreshRequestSchema,
  SandboxSnapshotRequestSchema,
  SandboxPauseRequestSchema,
  SandboxForkRequestSchema,
  SandboxForkResultSchema,
  ErrorSchema,
  _400Response,
  _401Response,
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

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    describeRoute({
      summary: 'List running sandboxes',
      description:
        'List all running sandboxes. Returns 400 when more than 5000 running sandboxes match; use GET /v2/sandboxes to page through them.',
      deprecated: true,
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
    validator('query', toStandardSchemaV1(Type.Object({ metadata: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes',
    describeRoute({
      summary: 'Create sandbox',
      description:
        'Create a sandbox from the template. All system communication with the sandbox is secured. Use POST /v2/sandboxes instead.',
      deprecated: true,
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
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
        '504': _504Response,
      },
    }),
    validator('json', toStandardSchemaV1(NewSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/metrics',
    describeRoute({
      summary: 'List sandbox metrics',
      description: 'List metrics for given sandboxes',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned all running sandboxes with metrics',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SandboxesWithMetricsSchema)),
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
          sandbox_ids: Type.Array(Type.String(), { maxItems: 100, uniqueItems: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/logs',
    describeRoute({
      summary: 'Sandbox logs',
      description: 'Get sandbox logs. Use /v2/sandboxes/{sandboxID}/logs instead.',
      deprecated: true,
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
            'application/json': { schema: resolver(toStandardSchemaV1(SandboxLogsSchema)) },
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
          start: Type.Optional(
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
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID',
    describeRoute({
      summary: 'Sandbox',
      description: 'Get a sandbox by id',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the sandbox',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SandboxDetailSchema)) },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandboxes/:sandboxID',
    describeRoute({
      summary: 'Kill sandbox',
      description: 'Kill a sandbox',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'The sandbox was killed successfully' },
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/metrics',
    describeRoute({
      summary: 'Sandbox metrics',
      description: 'Get sandbox metrics',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully returned the sandbox metrics',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SandboxMetricSchema))),
            },
          },
        },
        '400': _400Response,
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
          start: Type.Optional(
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
          end: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/pause',
    describeRoute({
      summary: 'Pause sandbox',
      description:
        'Pause the sandbox. Answers 503 and leaves the sandbox running when it cannot be paused right now: its node is busy, it is being snapshotted, or `requireHealthyGuest` was set and the sandbox guest agent is not responding; retry later.',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'The sandbox was paused successfully and can be resumed' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxPauseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/resume',
    describeRoute({
      summary: 'Resume sandbox',
      deprecated: true,
      description:
        'Resume the sandbox. Answers 409 when the sandbox is already running, or when its snapshot was taken while the sandbox guest agent was not responding and a plain resume would restore that memory (error_code sandbox_snapshot_guest_agent_unresponsive); resume such a sandbox without memory (`memory: false`).',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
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
    validator('json', toStandardSchemaV1(ResumedSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/fork',
    describeRoute({
      summary: 'Fork sandbox',
      description:
        'Fork the sandbox: checkpoint the running sandbox in place (it is briefly paused, snapshotted with its full memory state, and resumed on its node, keeping its ID and expiration untouched) and create count new sandboxes from that snapshot. Returns one result per requested fork, each carrying either the created sandbox or the error that prevented it from starting. A non-201 status means the request failed before any fork was attempted.',
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description:
            "The sandbox was snapshotted and the forks were attempted; each entry reports one fork's outcome",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SandboxForkResultSchema))),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxForkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/connect',
    describeRoute({
      summary: 'Connect sandbox',
      description:
        "Returns sandbox details. If the sandbox is paused, it will be resumed. TTL is only extended. Use POST /v2/sandboxes/{sandboxID}/connect instead. Answers 409 with error_code sandbox_snapshot_guest_agent_unresponsive when the paused sandbox's snapshot was taken while its guest agent was not responding and the request did not ask for `memory: false`.",
      deprecated: true,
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
    validator('json', toStandardSchemaV1(ConnectSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/timeout',
    describeRoute({
      summary: 'Set sandbox timeout',
      description:
        'Set the timeout for the sandbox. The sandbox will expire x seconds from the time of the request. Calling this method multiple times overwrites the TTL, each time using the current timestamp as the starting point to measure the timeout duration.',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      tags: ['sandboxes'],
      responses: {
        '204': { description: 'Successfully set the sandbox timeout' },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxTimeoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/paused-retention',
    describeRoute({
      summary: 'Set the paused sandbox retention',
      description:
        "Replace the sandbox's paused retention (pausedRetentionSeconds); null removes it. For a paused sandbox the clock restarts: expiresAt becomes the time of the request plus the new retention, or null when the retention is removed. A running sandbox keeps the new retention for when its current run ends.",
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      tags: ['sandboxes'],
      responses: {
        '204': { description: 'Successfully set the paused sandbox retention' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxPausedRetentionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/network',
    describeRoute({
      summary: 'Update sandbox network',
      description:
        'Update the network configuration for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting field clears it.',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      tags: ['sandboxes'],
      responses: {
        '204': { description: 'Successfully updated the sandbox network configuration' },
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxNetworkUpdateConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/refreshes',
    describeRoute({
      summary: 'Refresh sandbox',
      description: 'Refresh the sandbox extending its time to live',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      tags: ['sandboxes'],
      responses: {
        '204': { description: 'Successfully refreshed the sandbox' },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
    validator('json', toStandardSchemaV1(SandboxRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/snapshots',
    describeRoute({
      summary: 'Create snapshot',
      description:
        "Create a persistent snapshot from the sandbox's current state. Snapshots can be used to create new sandboxes and persist beyond the original sandbox's lifetime.",
      tags: ['sandboxes'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'Snapshot created successfully',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnapshotInfoSchema)) },
          },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': _401Response,
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description: 'Conflict',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description: 'Unprocessable request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxID: Type.String() }))),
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
    validator('json', toStandardSchemaV1(SandboxSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
