import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ListedSandboxSchema))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ metadata: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
        '504': _504Response,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NewSandboxSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SandboxesWithMetricsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandbox_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String).check(Schema.isMaxLength(100), Schema.isUnique()),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxLogsSchema)) },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxDetailSchema)),
            },
          },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SandboxMetricSchema))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          end: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'Unix timestamp for the end of the interval, in seconds, for which the metrics',
            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxPauseRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ResumedSandboxSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SandboxForkResultSchema))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxForkRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
        },
        '201': {
          description: 'The sandbox was resumed successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ConnectSandboxSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxTimeoutRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxPausedRetentionRequestSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxNetworkUpdateConfigSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SandboxRefreshRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotInfoSchema)) },
          },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401Response,
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'Conflict',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SandboxSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
