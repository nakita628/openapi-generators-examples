import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      v.object({
        sandboxId: v.pipe(
          v.pipe(v.string(), v.regex(/^sbx-[0-9a-v]{25}$/)),
          v.description('The ID of the sandbox.'),
          v.metadata({ examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ ownerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    sValidator(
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
    sValidator(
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
  .post('/sandboxes/:sandboxId/terminate', (c) => { throw new Error('Not implemented') })
  .post('/sandboxes/:sandboxId/suspend', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandboxes/:sandboxId/snapshots',
    sValidator(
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
    sValidator('param', v.object({ operation: v.picklist(['sync', 'stream']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    sValidator('param', v.object({ operation: v.picklist(['upload', 'download']) })),
    sValidator('query', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
