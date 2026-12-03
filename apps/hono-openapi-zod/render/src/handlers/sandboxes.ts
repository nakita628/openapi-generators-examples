import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(SandboxWithCursorSchema)) } },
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
      z.object({
        ownerId: z.string(),
        sandboxGroupId: z
          .string()
          .regex(/^sbg-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox group.',
            examples: ['sbg-cph1rs3idesc73a2b2mg'],
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum([
                  'creating',
                  'running',
                  'suspending',
                  'suspended',
                  'resuming',
                  'errored',
                  'terminated',
                ])
                .meta({ description: "The sandbox's current status." }),
            ),
          )
          .exactOptional(),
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
                z.intersection(
                  z
                    .object({
                      id: Paths1sandboxes1SandboxIdParameters0Schema,
                      name: z
                        .string()
                        .nullable()
                        .meta({ description: 'The label set when the sandbox was created.' })
                        .exactOptional(),
                      sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
                        description: 'The ID of the sandbox group this sandbox belongs to.',
                      }).exactOptional(),
                      status: z.lazy(() => Paths1sandboxesGetParameters5SchemaItems),
                      plan: z
                        .union([
                          z.lazy(
                            () =>
                              Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                          ),
                          z.string(),
                        ])
                        .meta({
                          description:
                            "The sandbox's compute plan. See `sandboxPlan` for known values.",
                        }),
                      networkPolicy: z
                        .object({
                          type: z
                            .lazy(
                              () =>
                                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                            )
                            .meta({
                              description:
                                'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                            }),
                          default: z
                            .lazy(
                              () =>
                                Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                            )
                            .meta({
                              description:
                                'A deprecated alias for `type`, returned with the same value. Read `type` instead.',
                              deprecated: true,
                            })
                            .exactOptional(),
                          rules: z
                            .array(
                              z.lazy(
                                () =>
                                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesRulesItems,
                              ),
                            )
                            .max(100)
                            .meta({
                              description:
                                'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'The policy that controls outbound traffic from the sandbox.',
                        }),
                      region: z
                        .string()
                        .meta({
                          description: 'The Render region where the sandbox runs.',
                          examples: ['oregon'],
                        }),
                      timeoutSeconds: z
                        .int()
                        .meta({
                          description:
                            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
                          examples: [86400],
                        }),
                      idleTimeoutSeconds: z
                        .int()
                        .meta({
                          description:
                            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
                          examples: [900],
                        }),
                      createdAt: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The timestamp when the sandbox was created, in ISO 8601 format.',
                          examples: ['2026-04-01T18:30:00Z'],
                        }),
                      terminatedAt: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description:
                            'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'An isolated compute environment for running code, executing commands, and transferring files.',
                    }),
                  z.object({}),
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
      z
        .object({
          ownerId: z
            .string()
            .meta({ description: 'The ID of the workspace the sandbox belongs to.' }),
          sandboxGroupId: Paths1sandboxesGetParameters1Schema.meta({
            description:
              "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
          }).exactOptional(),
          name: z
            .string()
            .max(64)
            .meta({
              description:
                'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
            })
            .exactOptional(),
          networkPolicy: z
            .object({
              type: z
                .enum(['allow-all', 'deny-all', 'allow-list'])
                .meta({
                  description:
                    'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                })
                .meta({
                  description:
                    "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
                })
                .exactOptional(),
              default: z
                .lazy(
                  () =>
                    Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
                )
                .meta({
                  description: 'A deprecated alias for `type`. Use `type` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              rules: z
                .array(
                  z
                    .object({
                      domain: z
                        .string()
                        .max(253)
                        .meta({
                          description:
                            'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                          examples: ['*.bar.local'],
                        }),
                      protocol: z
                        .literal('https')
                        .default('https')
                        .meta({
                          description:
                            'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'A destination that sandboxes can access when the network policy is `allow-list`.',
                    }),
                )
                .max(100)
                .meta({
                  description:
                    'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
            })
            .exactOptional(),
          plan: z
            .union([
              z
                .enum(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g'])
                .meta({
                  description:
                    'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
                }),
              z.string(),
            ])
            .meta({
              description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.',
            })
            .exactOptional(),
          timeoutSeconds: z
            .int()
            .meta({
              description:
                "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
            })
            .exactOptional(),
          idleTimeoutSeconds: z
            .int()
            .min(0)
            .max(86400)
            .meta({
              description:
                "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
            })
            .exactOptional(),
          env: z
            .record(z.string(), z.string())
            .meta({ description: 'The environment variables to set when creating the sandbox.' })
            .exactOptional(),
          snapshotId: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.meta(
            {
              description:
                "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
            },
          ).exactOptional(),
          snapshotName: z
            .lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            )
            .meta({
              description:
                'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
            })
            .exactOptional(),
          buildId: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.meta({
            description:
              'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
          }).exactOptional(),
          buildName: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
        }),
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
      z.object({
        sandboxId: z
          .string()
          .regex(/^sbx-[0-9a-v]{25}$/)
          .meta({
            description: 'The ID of the sandbox.',
            examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
          }),
      }),
    ),
    validator('query', z.object({ ownerId: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(ExecutionWithCursorSchema)) } },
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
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
                z
                  .object({
                    id: Paths1sandboxes1SandboxId1execs1ExecIdParameters1Schema,
                    sandboxId: Paths1sandboxes1SandboxIdParameters0Schema,
                    type: z
                      .enum(['runs', 'files'])
                      .meta({
                        description: 'Whether the execution is a command run or a file transfer.',
                      }),
                    operation: z
                      .enum(['sync', 'stream', 'upload', 'download'])
                      .meta({
                        description:
                          'The command run or file transfer operation authorized by the connect token.',
                      }),
                    command: z
                      .string()
                      .meta({
                        description:
                          'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
                      })
                      .exactOptional(),
                    userId: z
                      .string()
                      .meta({
                        description: 'The ID of the user the execution token was created for.',
                        examples: ['usr-cph1rs3idesc73a2b2mg'],
                      }),
                    startedAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp when the execution token was created, in ISO 8601 format.',
                        examples: ['2026-08-01T10:00:00Z'],
                      }),
                    stoppedAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
                        examples: ['2026-08-01T10:05:00Z'],
                      })
                      .exactOptional(),
                    exitCode: z
                      .int()
                      .meta({
                        description:
                          'The execution exit code. Omitted until a result is available.',
                        examples: [0],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
                  }),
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
      z.object({
        execId: z
          .string()
          .regex(/^exe-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox execution.',
            examples: ['exe-cph1rs3idesc73a2b2mg'],
          }),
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
                z
                  .object({
                    id: Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema,
                    sandboxGroupId: Paths1sandboxesGetParameters1Schema,
                    sourceSandboxId: Paths1sandboxes1SandboxIdParameters0Schema.meta({
                      description:
                        'The ID of the sandbox this snapshot was captured from, recorded for reference.',
                    }),
                    name: z
                      .lazy(
                        () =>
                          Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
                      )
                      .nullable()
                      .meta({
                        description:
                          'The name assigned when the snapshot was created. Cannot be changed. Null if no name was provided.',
                      })
                      .exactOptional(),
                    kind: z
                      .enum(['filesystem', 'runtime'])
                      .meta({
                        description:
                          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
                      }),
                    status: z.lazy(
                      () => Paths1sandboxGroups1SandboxGroupId1snapshotsGetParameters4SchemaItems,
                    ),
                    plan: z
                      .union([
                        z.lazy(
                          () =>
                            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesPlanAnyOf0,
                        ),
                        z.string(),
                      ])
                      .meta({
                        description:
                          "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
                      }),
                    requestedAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp when the snapshot was requested, in ISO 8601 format.',
                      }),
                    capturedAt: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({
                        description:
                          'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
                      })
                      .exactOptional(),
                    expiresAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
                      }),
                    ttlSeconds: z
                      .int()
                      .min(0)
                      .meta({
                        description:
                          "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
                      })
                      .exactOptional(),
                    sizeBytes: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .nullable()
                      .meta({
                        description:
                          'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
                      })
                      .exactOptional(),
                    error: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The reason the snapshot failed. Null unless its status is `failed`.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A saved filesystem or runtime state that can be used to create another sandbox.',
                  }),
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
      z
        .object({
          kind: z
            .lazy(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
            )
            .default('runtime')
            .meta({ description: 'The state to capture in the snapshot. Defaults to `runtime`.' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(64)
            .meta({
              description:
                'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
              examples: ['gold'],
            })
            .exactOptional(),
          ttlSeconds: z
            .int()
            .min(0)
            .meta({
              description:
                "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
            })
            .exactOptional(),
          expiresAt: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
              deprecated: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'The settings for the sandbox snapshot to capture.' }),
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
                z
                  .object({
                    executionId: z
                      .string()
                      .meta({
                        description: 'The ID of the sandbox execution.',
                        examples: ['exe-cph1rs3idesc73a2b2mg'],
                      }),
                    token: z
                      .string()
                      .meta({
                        description:
                          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
                      }),
                    uri: z
                      .url()
                      .meta({
                        description:
                          'The URL to send the authorized command run or file transfer request to.',
                        examples: ['https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream'],
                      }),
                    method: z
                      .string()
                      .meta({
                        description: 'The HTTP method to use when sending the request to `uri`.',
                        examples: ['POST'],
                      }),
                    expiresAt: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
                        examples: ['2026-07-10T12:00:00Z'],
                      }),
                  })
                  .meta({
                    description:
                      'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
                  }),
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
    validator('param', z.object({ operation: z.enum(['sync', 'stream']) })),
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
    validator('param', z.object({ operation: z.enum(['upload', 'download']) })),
    validator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
