import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  SandboxWithCursorSchema,
  ExecutionWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
  _409SandboxConnectConflictResponse,
} from '../components'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    describeRoute({
      summary: 'List sandboxes',
      description:
        'List sandboxes in a workspace. Each request must specify one workspace. Sandboxes run in the region of their sandbox group.\n',
      operationId: 'list-sandboxes',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(SandboxWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      v.object({
        ownerId: v.string(),
        sandboxGroupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^sbg-[0-9a-v]{20}$/)),
            v.description('The ID of the sandbox group.'),
            v.metadata({ examples: ['sbg-cph1rs3idesc73a2b2mg'] }),
          ),
        ),
        name: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'creating',
                  'running',
                  'suspending',
                  'suspended',
                  'resuming',
                  'errored',
                  'terminated',
                ]),
                v.description("The sandbox's current status."),
              ),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes',
    describeRoute({
      summary: 'Create sandbox',
      description:
        'Create a sandbox and return its initial state. The sandbox might still be starting when the response is returned. To use a saved snapshot or custom image, provide `snapshotId`, `snapshotName`, `buildId`, or `buildName`.\n',
      operationId: 'create-sandbox',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description: 'The sandbox was created. Returns its initial state.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.object({
                      id: Paths1sandboxes1SandboxIdParameters0Schema,
                      name: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description('The label set when the sandbox was created.'),
                        ),
                      ),
                      sandboxGroupId: v.optional(
                        v.pipe(
                          Paths1sandboxesGetParameters1Schema,
                          v.description('The ID of the sandbox group this sandbox belongs to.'),
                        ),
                      ),
                      status: v.lazy(() => Paths1sandboxesGetParameters5SchemaItems),
                      plan: v.pipe(
                        v.union([
                          v.lazy(
                            () =>
                              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                          ),
                          v.string(),
                        ]),
                        v.description(
                          "The sandbox's compute plan. See `sandboxPlan` for known values.",
                        ),
                      ),
                      networkPolicy: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.lazy(
                              () =>
                                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                            ),
                            v.description(
                              'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                            ),
                          ),
                          default: v.optional(
                            v.pipe(
                              v.lazy(
                                () =>
                                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                              ),
                              v.description(
                                'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
                              ),
                              v.metadata({ deprecated: true }),
                            ),
                          ),
                          rules: v.optional(
                            v.pipe(
                              v.pipe(
                                v.array(
                                  v.lazy(
                                    () =>
                                      Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                                  ),
                                ),
                                v.maxLength(100),
                              ),
                              v.description(
                                'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
                              ),
                            ),
                          ),
                        }),
                        v.description(
                          'The policy that controls outbound traffic from the sandbox.',
                        ),
                      ),
                      region: v.pipe(
                        v.string(),
                        v.description('The Render region where the sandbox runs.'),
                        v.metadata({ examples: ['oregon'] }),
                      ),
                      timeoutSeconds: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
                        ),
                        v.metadata({ examples: [86400] }),
                      ),
                      idleTimeoutSeconds: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
                        ),
                        v.metadata({ examples: [900] }),
                      ),
                      createdAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The timestamp when the sandbox was created, in ISO 8601 format.',
                        ),
                        v.metadata({ examples: ['2026-04-01T18:30:00Z'] }),
                      ),
                      terminatedAt: v.optional(
                        v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description(
                            'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
                          ),
                        ),
                      ),
                    }),
                    v.description(
                      'An isolated compute environment for running code, executing commands, and transferring files.',
                    ),
                  ),
                  v.partial(v.object({})),
                ]),
              ),
              example: {
                id: 'sbx-1cd4gcph1rs3idesc73a2b2mg',
                status: 'creating',
                plan: 'standard',
                networkPolicy: { type: 'deny-all', default: 'deny-all' },
                region: 'oregon',
                timeoutSeconds: 7200,
                idleTimeoutSeconds: 900,
                createdAt: '2026-04-01T18:30:00Z',
                terminatedAt: null,
              },
            },
          },
        },
        '400': {
          description:
            "The request is invalid.\n\n- `invalid_snapshot_name`: `snapshotName` is malformed.\n- Both `snapshotId` and `snapshotName` are provided. No error code is returned.\n- `invalid_sandbox_name`: `name` exceeds 64 characters or starts with `sbx-`.\n- `sandbox_group_limit_reached`: The workspace has no default sandbox group and has reached its sandbox group limit.\n- `invalid_sandbox_plan`: The plan is not supported. The error message lists accepted plans.\n- `invalid_timeout_seconds`: A nonzero `timeoutSeconds` is outside the range of 60 to the workspace's maximum, which defaults to 2592000 (30 days).\n",
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The requested resource was not found.\n\n- `snapshot_not_found`: The snapshot ID does not exist or no available snapshot in the group has the specified name.\n- `build_not_found`: The specified build does not belong to the sandbox group, or no build in the group has the specified name.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `snapshot_not_available`: The snapshot is not `available`. This also applies to snapshots selected by name.\n- `snapshot_plan_mismatch`: A runtime snapshot requires a different compute plan. This also applies to snapshots selected by name.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n- `build_not_succeeded`: The specified build has not succeeded, or no build with the specified name has succeeded.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          ownerId: v.pipe(
            v.string(),
            v.description('The ID of the workspace the sandbox belongs to.'),
          ),
          sandboxGroupId: v.optional(
            v.pipe(
              Paths1sandboxesGetParameters1Schema,
              v.description(
                "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.description(
                'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
              ),
            ),
          ),
          networkPolicy: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.pipe(
                      v.picklist(['allow-all', 'deny-all', 'allow-list']),
                      v.description(
                        'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                      ),
                    ),
                    v.description(
                      "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
                    ),
                  ),
                  default: v.pipe(
                    v.lazy(
                      () =>
                        Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                    ),
                    v.description('A deprecated alias for `type`. Use `type` instead.'),
                    v.metadata({ deprecated: true }),
                  ),
                  rules: v.pipe(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            domain: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(253)),
                              v.description(
                                'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                              ),
                              v.metadata({ examples: ['*.bar.local'] }),
                            ),
                            protocol: v.pipe(
                              v.optional(v.literal('https'), 'https'),
                              v.description(
                                'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                              ),
                            ),
                          }),
                          v.description(
                            'A destination that sandboxes can access when the network policy is `allow-list`.',
                          ),
                        ),
                      ),
                      v.maxLength(100),
                    ),
                    v.description(
                      'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
                    ),
                  ),
                }),
              ),
              v.description(
                'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
              ),
            ),
          ),
          plan: v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.picklist(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g']),
                  v.description(
                    'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
                  ),
                ),
                v.string(),
              ]),
              v.description(
                'The compute plan for the sandbox. See `sandboxPlan` for known values.',
              ),
            ),
          ),
          timeoutSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
              ),
            ),
          ),
          idleTimeoutSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)),
              v.description(
                "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
              ),
            ),
          ),
          env: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('The environment variables to set when creating the sandbox.'),
            ),
          ),
          snapshotId: v.optional(
            v.pipe(
              Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
              v.description(
                "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
              ),
            ),
          ),
          snapshotName: v.optional(
            v.pipe(
              v.lazy(
                () =>
                  Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
              ),
              v.description(
                'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
              ),
            ),
          ),
          buildId: v.optional(
            v.pipe(
              Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
              v.description(
                'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
              ),
            ),
          ),
          buildName: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description(
                'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
              ),
            ),
          ),
        }),
        v.description(
          'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId',
    describeRoute({
      summary: 'Retrieve sandbox',
      description: 'Retrieve the sandbox with the provided ID.',
      operationId: 'retrieve-sandbox',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandboxes/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      v.object({
        sandboxId: v.pipe(
          v.pipe(v.string(), v.regex(/^sbx-[0-9a-v]{25}$/)),
          v.description('The ID of the sandbox.'),
          v.metadata({ examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ ownerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    describeRoute({
      summary: 'List executions',
      description: 'List execution records for the sandbox, ordered by start time, newest first.',
      operationId: 'list-sandbox-executions',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ExecutionWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs/:execId',
    describeRoute({
      summary: 'Retrieve execution',
      description: 'Retrieve one execution record for the sandbox.',
      operationId: 'retrieve-sandbox-execution',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
                    sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
                    type: v.pipe(
                      v.picklist(['runs', 'files']),
                      v.description('Whether the execution is a command run or a file transfer.'),
                    ),
                    operation: v.pipe(
                      v.picklist(['sync', 'stream', 'upload', 'download']),
                      v.description(
                        'The command run or file transfer operation authorized by the connect token.',
                      ),
                    ),
                    command: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
                        ),
                      ),
                    ),
                    userId: v.pipe(
                      v.string(),
                      v.description('The ID of the user the execution token was created for.'),
                      v.metadata({ examples: ['usr-cph1rs3idesc73a2b2mg'] }),
                    ),
                    startedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp when the execution token was created, in ISO 8601 format.',
                      ),
                      v.metadata({ examples: ['2026-08-01T10:00:00Z'] }),
                    ),
                    stoppedAt: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
                        ),
                        v.metadata({ examples: ['2026-08-01T10:05:00Z'] }),
                      ),
                    ),
                    exitCode: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The execution exit code. Omitted until a result is available.',
                        ),
                        v.metadata({ examples: [0] }),
                      ),
                    ),
                  }),
                  v.description(
                    'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
                  ),
                ),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      v.object({
        execId: v.pipe(
          v.pipe(v.string(), v.regex(/^exe-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox execution.'),
          v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/terminate',
    describeRoute({
      summary: 'Terminate sandbox',
      description:
        'Terminate the sandbox with the provided ID. Returns HTTP 204 even if the sandbox is already terminated. You can also terminate a sandbox while it is starting (`creating`).\n',
      operationId: 'terminate-sandbox',
      tags: ['Sandboxes'],
      responses: {
        '204': { description: 'The sandbox was terminated or was already terminated.' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/suspend',
    describeRoute({
      summary: 'Suspend sandbox',
      description:
        'Suspend the running sandbox with the provided ID. Returns HTTP 202 after the sandbox starts suspending, or if it is already `suspending` or `suspended`. Retrieve the sandbox until its status is `suspended`. Open commands and connections end. The next connection resumes the sandbox.\n',
      operationId: 'suspend-sandbox',
      tags: ['Sandboxes'],
      responses: {
        '202': { description: 'The sandbox is suspending or is already suspended.' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is not `running`, `suspending`, or `suspended`.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/snapshots',
    describeRoute({
      summary: 'Create sandbox snapshot',
      description:
        'Capture a snapshot of a running sandbox. Returns HTTP 202 with the snapshot in `creating` status. Retrieve the snapshot until its status is `available` or `failed`. The sandbox continues running, with a brief pause when capturing a runtime snapshot.\n',
      operationId: 'create-sandbox-snapshot',
      tags: ['Sandboxes'],
      responses: {
        '202': {
          description:
            'The snapshot capture was accepted. Returns the snapshot in `creating` status.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
                    sandboxGroupId: Paths1sandboxesGetParameters1Schema,
                    sourceSandboxId: v.pipe(
                      Paths1sandboxes1SandboxIdParameters0Schema,
                      v.description(
                        'The ID of the sandbox this snapshot was captured from, recorded for reference.',
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.nullable(
                          v.lazy(
                            () =>
                              Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
                          ),
                        ),
                        v.description(
                          'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
                        ),
                      ),
                    ),
                    kind: v.pipe(
                      v.picklist(['filesystem', 'runtime']),
                      v.description(
                        'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
                      ),
                    ),
                    status: v.lazy(
                      () => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
                    ),
                    plan: v.pipe(
                      v.union([
                        v.lazy(
                          () =>
                            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                        ),
                        v.string(),
                      ]),
                      v.description(
                        "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
                      ),
                    ),
                    requestedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp when the snapshot was requested, in ISO 8601 format.',
                      ),
                    ),
                    capturedAt: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
                        ),
                      ),
                    ),
                    expiresAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
                      ),
                    ),
                    ttlSeconds: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description(
                          "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
                        ),
                      ),
                    ),
                    sizeBytes: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                        ),
                        v.description(
                          'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
                        ),
                      ),
                    ),
                    error: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The reason the snapshot failed. Null unless its status is `failed`.',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'A saved filesystem or runtime state that can be used to create another sandbox.',
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_snapshot_name`: `name` is malformed.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is not `running`.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      v.pipe(
        v.object({
          kind: v.pipe(
            v.optional(
              v.lazy(
                () =>
                  Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
              ),
              'runtime',
            ),
            v.description('The state to capture in the snapshot. Defaults to `runtime`.'),
          ),
          name: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
              v.description(
                'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
              ),
              v.metadata({ examples: ['gold'] }),
            ),
          ),
          ttlSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
              ),
            ),
          ),
          expiresAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
        }),
        v.description('The settings for the sandbox snapshot to capture.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/runs/:operation/token',
    describeRoute({
      summary: 'Create a connect token for a sandbox run',
      description:
        'Create a short-lived connect token for a command run in this sandbox. Send the command to the URL in the response, using the token as the bearer token. The token authorizes only the requested operation.\n',
      operationId: 'connect-sandbox-run',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description: 'The connect token was created.',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.object({
                    executionId: v.pipe(
                      v.string(),
                      v.description('The ID of the sandbox execution.'),
                      v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
                    ),
                    token: v.pipe(
                      v.string(),
                      v.description(
                        'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
                      ),
                    ),
                    uri: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'The URL to send the authorized command run or file transfer request to.',
                      ),
                      v.metadata({
                        examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
                      }),
                    ),
                    method: v.pipe(
                      v.string(),
                      v.description('The HTTP method to use when sending the request to `uri`.'),
                      v.metadata({ examples: ['POST'] }),
                    ),
                    expiresAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
                      ),
                      v.metadata({ examples: ['2026-07-10T12:00:00Z'] }),
                    ),
                  }),
                  v.description(
                    'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
                  ),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409SandboxConnectConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', v.object({ operation: v.picklist(['sync', 'stream']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    describeRoute({
      summary: 'Mint a connect token for a sandbox file transfer',
      description:
        'Create a short-lived connect token for a file upload or download. Transfer the file directly to or from the URL in the response, using the token as the bearer token. The token authorizes only the specified sandbox, operation, and path. Its expiration time is returned in `expiresAt`.\n\nUse `application/octet-stream` for a single file or `application/x-tar` for a directory archive. For gzip compression, also set `Content-Encoding: gzip`. Directory downloads return `application/x-tar` with `Content-Encoding: gzip`.\n',
      operationId: 'connect-sandbox-files',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description: 'The connect token was created.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandboxes~1{sandboxId}~1runs~1{operation}~1token/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409SandboxConnectConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', v.object({ operation: v.picklist(['upload', 'download']) })),
    validator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
