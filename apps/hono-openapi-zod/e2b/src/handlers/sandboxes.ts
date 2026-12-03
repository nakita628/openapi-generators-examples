import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(ListedSandboxSchema)) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('query', z.object({ metadata: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(SandboxSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
        '504': _504Response,
      },
    }),
    validator('json', NewSandboxSchema),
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
          content: { 'application/json': { schema: resolver(SandboxesWithMetricsSchema) } },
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
        sandbox_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SandboxLogsSchema) } },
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
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(1000)
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SandboxDetailSchema) } },
        },
        '401': _401Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ sandboxID: z.string() })),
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
    validator('param', z.object({ sandboxID: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(SandboxMetricSchema)) } },
        },
        '400': _400Response,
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
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxPauseRequestSchema),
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
    validator('json', ResumedSandboxSchema),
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
          content: { 'application/json': { schema: resolver(z.array(SandboxForkResultSchema)) } },
        },
        '401': _401Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
    }),
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxForkRequestSchema),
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
    validator('json', ConnectSandboxSchema),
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
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxTimeoutRequestSchema),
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
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxPausedRetentionRequestSchema),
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
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxNetworkUpdateConfigSchema),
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
    validator('param', z.object({ sandboxID: z.string() })),
    validator('json', SandboxRefreshRequestSchema),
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
          content: { 'application/json': { schema: resolver(SnapshotInfoSchema) } },
        },
        '400': {
          description: 'Bad request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401Response,
        '404': {
          description: 'Not found',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description: 'Conflict',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable request',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '503': {
          description: 'Service unavailable',
          headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ sandboxID: z.string() })),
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
    validator('json', SandboxSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
