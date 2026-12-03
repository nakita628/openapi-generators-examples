import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ ownerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    sValidator(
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
    sValidator(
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
  .post('/sandboxes/:sandboxId/terminate', (c) => { throw new Error('Not implemented') })
  .post('/sandboxes/:sandboxId/suspend', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandboxes/:sandboxId/snapshots',
    sValidator(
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
    sValidator('param', z.object({ operation: z.enum(['sync', 'stream']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    sValidator('param', z.object({ operation: z.enum(['upload', 'download']) })),
    sValidator('query', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
