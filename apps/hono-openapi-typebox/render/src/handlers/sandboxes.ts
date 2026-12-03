import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      summary: 'List sandboxes',
      description:
        'List sandboxes in a workspace. Each request must specify one workspace. Sandboxes run in the region of their sandbox group.\n',
      operationId: 'list-sandboxes',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SandboxWithCursorSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.String(),
          sandboxGroupId: Type.Optional(
            Type.String({
              pattern: '^sbg-[0-9a-v]{20}$',
              description: 'The ID of the sandbox group.',
              examples: ['sbg-cph1rs3idesc73a2b2mg'],
            }),
          ),
          name: Type.Optional(Type.String()),
          cursor: Type.Optional(Type.String()),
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
          status: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('creating'),
                  Type.Literal('running'),
                  Type.Literal('suspending'),
                  Type.Literal('suspended'),
                  Type.Literal('resuming'),
                  Type.Literal('errored'),
                  Type.Literal('terminated'),
                ],
                { description: "The sandbox's current status." },
              ),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        id: Paths1sandboxes1SandboxIdParameters0Schema,
                        name: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'The label set when the sandbox was created.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        sandboxGroupId: Type.Optional(Paths1sandboxesGetParameters1Schema),
                        status: Paths1sandboxesGetParameters5SchemaItems,
                        plan: Type.Union(
                          [
                            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                            Type.String(),
                          ],
                          {
                            description:
                              "The sandbox's compute plan. See `sandboxPlan` for known values.",
                          },
                        ),
                        networkPolicy: Type.Object(
                          {
                            type: Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                            default: Type.Optional(
                              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                            ),
                            rules: Type.Optional(
                              Type.Array(
                                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                                {
                                  maxItems: 100,
                                  description:
                                    'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'The policy that controls outbound traffic from the sandbox.',
                          },
                        ),
                        region: Type.String({
                          description: 'The Render region where the sandbox runs.',
                          examples: ['oregon'],
                        }),
                        timeoutSeconds: Type.Integer({
                          description:
                            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
                          examples: [86400],
                        }),
                        idleTimeoutSeconds: Type.Integer({
                          description:
                            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
                          examples: [900],
                        }),
                        createdAt: Type.String({
                          format: 'date-time',
                          description:
                            'The timestamp when the sandbox was created, in ISO 8601 format.',
                          examples: ['2026-04-01T18:30:00Z'],
                        }),
                        terminatedAt: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description:
                                'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      {
                        description:
                          'An isolated compute environment for running code, executing commands, and transferring files.',
                      },
                    ),
                    Type.Object({}),
                  ]),
                ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The requested resource was not found.\n\n- `snapshot_not_found`: The snapshot ID does not exist or no available snapshot in the group has the specified name.\n- `build_not_found`: The specified build does not belong to the sandbox group, or no build in the group has the specified name.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `snapshot_not_available`: The snapshot is not `available`. This also applies to snapshots selected by name.\n- `snapshot_plan_mismatch`: A runtime snapshot requires a different compute plan. This also applies to snapshots selected by name.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n- `build_not_succeeded`: The specified build has not succeeded, or no build with the specified name has succeeded.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ownerId: Type.String({
              description: 'The ID of the workspace the sandbox belongs to.',
            }),
            sandboxGroupId: Type.Optional(Paths1sandboxesGetParameters1Schema),
            name: Type.Optional(
              Type.String({
                maxLength: 64,
                description:
                  'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
              }),
            ),
            networkPolicy: Type.Optional(
              Type.Object(
                {
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('allow-all'),
                        Type.Literal('deny-all'),
                        Type.Literal('allow-list'),
                      ],
                      {
                        description:
                          'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                      },
                    ),
                  ),
                  default: Type.Optional(
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                  ),
                  rules: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          domain: Type.String({
                            maxLength: 253,
                            description:
                              'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                            examples: ['*.bar.local'],
                          }),
                          protocol: Type.Optional(
                            Type.Literal('https', {
                              description:
                                'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                              default: 'https',
                            }),
                          ),
                        },
                        {
                          description:
                            'A destination that sandboxes can access when the network policy is `allow-list`.',
                        },
                      ),
                      {
                        maxItems: 100,
                        description:
                          'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
                      },
                    ),
                  ),
                },
                {
                  description:
                    'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
                },
              ),
            ),
            plan: Type.Optional(
              Type.Union(
                [
                  Type.Union(
                    [
                      Type.Literal('starter'),
                      Type.Literal('standard'),
                      Type.Literal('pro'),
                      Type.Literal('1c-2g'),
                      Type.Literal('2c-4g'),
                      Type.Literal('4c-8g'),
                      Type.Literal('8c-16g'),
                    ],
                    {
                      description:
                        'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
                    },
                  ),
                  Type.String(),
                ],
                {
                  description:
                    'The compute plan for the sandbox. See `sandboxPlan` for known values.',
                },
              ),
            ),
            timeoutSeconds: Type.Optional(
              Type.Integer({
                description:
                  "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
              }),
            ),
            idleTimeoutSeconds: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 86400,
                description:
                  "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
              }),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String(), {
                description: 'The environment variables to set when creating the sandbox.',
              }),
            ),
            snapshotId: Type.Optional(
              Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
            ),
            snapshotName: Type.Optional(
              Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            ),
            buildId: Type.Optional(
              Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
            ),
            buildName: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 255,
                description:
                  'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
              }),
            ),
          },
          {
            description:
              'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
          },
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
      toStandardSchemaV1(
        Type.Object({
          sandboxId: Type.String({
            pattern: '^sbx-[0-9a-v]{25}$',
            description: 'The ID of the sandbox.',
            examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ ownerId: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExecutionWithCursorSchema))),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
                      sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
                      type: Type.Union([Type.Literal('runs'), Type.Literal('files')], {
                        description: 'Whether the execution is a command run or a file transfer.',
                      }),
                      operation: Type.Union(
                        [
                          Type.Literal('sync'),
                          Type.Literal('stream'),
                          Type.Literal('upload'),
                          Type.Literal('download'),
                        ],
                        {
                          description:
                            'The command run or file transfer operation authorized by the connect token.',
                        },
                      ),
                      command: Type.Optional(
                        Type.String({
                          description:
                            'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
                        }),
                      ),
                      userId: Type.String({
                        description: 'The ID of the user the execution token was created for.',
                        examples: ['usr-cph1rs3idesc73a2b2mg'],
                      }),
                      startedAt: Type.String({
                        format: 'date-time',
                        description:
                          'The timestamp when the execution token was created, in ISO 8601 format.',
                        examples: ['2026-08-01T10:00:00Z'],
                      }),
                      stoppedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
                          examples: ['2026-08-01T10:05:00Z'],
                        }),
                      ),
                      exitCode: Type.Optional(
                        Type.Integer({
                          description:
                            'The execution exit code. Omitted until a result is available.',
                          examples: [0],
                        }),
                      ),
                    },
                    {
                      description:
                        'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
                    },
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
      toStandardSchemaV1(
        Type.Object({
          execId: Type.String({
            pattern: '^exe-[0-9a-v]{20}$',
            description: 'The ID of the sandbox execution.',
            examples: ['exe-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
                      sandboxGroupId: Paths1sandboxesGetParameters1Schema,
                      sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
                      name: Type.Optional(
                        Type.Union([
                          Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
                          Type.Null(),
                        ]),
                      ),
                      kind: Type.Union([Type.Literal('filesystem'), Type.Literal('runtime')], {
                        description:
                          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
                      }),
                      status: Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
                      plan: Type.Union(
                        [
                          Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                          Type.String(),
                        ],
                        {
                          description:
                            "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
                        },
                      ),
                      requestedAt: Type.String({
                        format: 'date-time',
                        description:
                          'The timestamp when the snapshot was requested, in ISO 8601 format.',
                      }),
                      capturedAt: Type.Optional(
                        Type.Union([
                          Type.String({
                            format: 'date-time',
                            description:
                              'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      expiresAt: Type.String({
                        format: 'date-time',
                        description:
                          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
                      }),
                      ttlSeconds: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          description:
                            "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
                        }),
                      ),
                      sizeBytes: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description:
                              'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      error: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'The reason the snapshot failed. Null unless its status is `failed`.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    {
                      description:
                        'A saved filesystem or runtime state that can be used to create another sandbox.',
                    },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_snapshot_name`: `name` is malformed.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `sandbox_not_running`: The sandbox is not `running`.\n- `sandbox_group_suspended`: The sandbox group is suspended.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            kind: Type.Optional(
              Type.Intersect(
                [
                  Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
                ],
                {
                  default: 'runtime',
                  description: 'The state to capture in the snapshot. Defaults to `runtime`.',
                },
              ),
            ),
            name: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 64,
                description:
                  'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
                examples: ['gold'],
              }),
            ),
            ttlSeconds: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
              }),
            ),
            expiresAt: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
                deprecated: true,
              }),
            ),
          },
          { description: 'The settings for the sandbox snapshot to capture.' },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      executionId: Type.String({
                        description: 'The ID of the sandbox execution.',
                        examples: ['exe-cph1rs3idesc73a2b2mg'],
                      }),
                      token: Type.String({
                        description:
                          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
                      }),
                      uri: Type.String({
                        format: 'uri',
                        description:
                          'The URL to send the authorized command run or file transfer request to.',
                        examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
                      }),
                      method: Type.String({
                        description: 'The HTTP method to use when sending the request to `uri`.',
                        examples: ['POST'],
                      }),
                      expiresAt: Type.String({
                        format: 'date-time',
                        description:
                          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
                        examples: ['2026-07-10T12:00:00Z'],
                      }),
                    },
                    {
                      description:
                        'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
                    },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ operation: Type.Union([Type.Literal('sync'), Type.Literal('stream')]) }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ operation: Type.Union([Type.Literal('upload'), Type.Literal('download')]) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
