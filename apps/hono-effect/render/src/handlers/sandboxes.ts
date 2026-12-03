import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          sandboxGroupId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^sbg-[0-9a-v]{20}$/)).annotate({
              description: 'The ID of the sandbox group.',
              jsonSchemaExamples: ['sbg-cph1rs3idesc73a2b2mg'],
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creating',
                    'running',
                    'suspending',
                    'suspended',
                    'resuming',
                    'errored',
                    'terminated',
                  ]).annotate({ description: "The sandbox's current status." }),
                ),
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({
            description: 'The ID of the workspace the sandbox belongs to.',
          }),
          sandboxGroupId: Schema.optionalKey(
            Paths1sandboxesGetParameters1Schema.annotate({
              description:
                "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
            }),
          ),
          networkPolicy: Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals(['allow-all', 'deny-all', 'allow-list'])
                .annotate({
                  description:
                    'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                })
                .annotate({
                  description:
                    "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
                }),
            ),
            default: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0,
              ).annotate({
                description: 'A deprecated alias for `type`. Use `type` instead.',
                jsonSchemaDeprecated: true,
              }),
            ),
            rules: Schema.Array(
              Schema.Struct({
                domain: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 253, {
                    expected: 'a string of at most 253 characters',
                  }),
                ).annotate({
                  description:
                    'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                  jsonSchemaExamples: ['*.bar.local'],
                }),
                protocol: Schema.Literal('https')
                  .pipe(Schema.withDecodingDefault(Effect.succeed('https')))
                  .annotate({
                    description:
                      'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                  }),
              }).annotate({
                description:
                  'A destination that sandboxes can access when the network policy is `allow-list`.',
              }),
            )
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
              }),
          }).annotate({
            description:
              'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
          }),
          plan: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'starter',
                'standard',
                'pro',
                '1c-2g',
                '2c-4g',
                '4c-8g',
                '8c-16g',
              ]).annotate({
                description:
                  'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
              }),
              Schema.String,
            ]).annotate({
              description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.',
            }),
          ),
          timeoutSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
            }),
          ),
          idleTimeoutSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(86400),
            ).annotate({
              description:
                "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
            }),
          ),
          env: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The environment variables to set when creating the sandbox.',
            }),
          ),
          snapshotId: Schema.optionalKey(
            Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.annotate({
              description:
                "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
            }),
          ),
          snapshotName: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName,
            ).annotate({
              description:
                'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
            }),
          ),
          buildId: Schema.optionalKey(
            Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.annotate({
              description:
                'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
            }),
          ),
          buildName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
            }),
          ),
        }).annotate({
          description:
            'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.String.check(Schema.isPattern(/^sbx-[0-9a-v]{25}$/)).annotate({
            description: 'The ID of the sandbox.',
            jsonSchemaExamples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs/:execId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execId: Schema.String.check(Schema.isPattern(/^exe-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox execution.',
            jsonSchemaExamples: ['exe-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sandboxes/:sandboxId/terminate', (c) => { throw new Error('Not implemented') })
  .post('/sandboxes/:sandboxId/suspend', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandboxes/:sandboxId/snapshots',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kind: Schema.suspend(
            () =>
              Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind,
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('runtime')))
            .annotate({
              description: 'The state to capture in the snapshot. Defaults to `runtime`.',
            }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
              jsonSchemaExamples: ['gold'],
            }),
          ),
          ttlSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
        }).annotate({ description: 'The settings for the sandbox snapshot to capture.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/runs/:operation/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ operation: Schema.Literals(['sync', 'stream']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation: Schema.Literals(['upload', 'download']) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
