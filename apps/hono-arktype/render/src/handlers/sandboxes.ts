import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    sValidator(
      'query',
      type({
        ownerId: 'string',
        'sandboxGroupId?': type('string')
          .and(/^sbg-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox group.'),
        'name?': 'string',
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creating' | 'running' | 'suspending' | 'suspended' | 'resuming' | 'errored' | 'terminated'",
            ).describe("The sandbox's current status."),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes',
    sValidator(
      'json',
      type({
        ownerId: type('string').describe('The ID of the workspace the sandbox belongs to.'),
        'sandboxGroupId?': Paths1sandboxesGetParameters1Schema.describe(
          "The ID of the sandbox group to create the sandbox in. Defaults to the workspace's default group.",
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
          ),
        'networkPolicy?': type({
          'type?': type("'allow-all' | 'deny-all' | 'allow-list'")
            .describe(
              'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
            )
            .describe(
              "How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`. Required unless `default` is provided. If `networkPolicy` is omitted, defaults to `allow-all`, or to the source sandbox's policy when creating a sandbox from a snapshot.\n",
            ),
          'default?':
            Paths1sandboxesPostRequestBodyContentApplication1jsonSchemaPropertiesNetworkPolicyPropertiesTypeAllOf0.describe(
              'A deprecated alias for `type`. Use `type` instead.',
            ),
          'rules?': type(
            type(
              type({
                domain: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
                  )
                  .describe(
                    'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                  ),
                'protocol?': type("'https'").describe(
                  'The protocol allowed for this destination. Defaults to `https`. The `allow-list` policy blocks outbound traffic that uses other protocols.',
                ),
              }).describe(
                'A destination that sandboxes can access when the network policy is `allow-list`.',
              ),
            ).array(),
          )
            .and(type('unknown[] <= 100'))
            .describe(
              'Destinations the sandbox may reach, required when the policy is `allow-list` and rejected otherwise. Each domain may be listed once.\n',
            ),
        }).describe(
          'The outbound traffic policy to apply to the sandbox. Provide `type` or its deprecated alias `default`. If both are provided, they must match.\n',
        ),
        'plan?': type(
          type("'starter' | 'standard' | 'pro' | '1c-2g' | '2c-4g' | '4c-8g' | '8c-16g'").describe(
            'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
          ),
        )
          .or('string')
          .describe('The compute plan for the sandbox. See `sandboxPlan` for known values.'),
        'timeoutSeconds?': type('number.integer').describe(
          "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
        ),
        'idleTimeoutSeconds?': type('number.integer >= 0 & number.integer <= 86400').describe(
          "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
        ),
        'env?': type({ '[string]': 'string' }).describe(
          'The environment variables to set when creating the sandbox.',
        ),
        'snapshotId?':
          Paths1sandboxGroups1SandboxGroupId1snapshots1SnapshotIdParameters1Schema.describe(
            "The ID of the snapshot to create the sandbox from instead of the base image. The snapshot must be `available` and belong to the same sandbox group. For a `runtime` snapshot, `plan` must match the snapshot's plan. The new sandbox inherits the source sandbox's network policy, timeout, and idle timeout. Provide `networkPolicy`, `timeoutSeconds`, or `idleTimeoutSeconds` to override these settings.\n",
          ),
        'snapshotName?':
          Paths1sandboxes1SandboxId1snapshotsPostRequestBodyContentApplication1jsonSchemaPropertiesName.describe(
            'The name of the snapshot to create the sandbox from. Uses the most recently created snapshot with this name in the sandbox group that is `available` and unexpired. Cannot be combined with `snapshotId`. The same restore requirements as `snapshotId` apply.\n',
          ),
        'buildId?': Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema.describe(
          'The ID of the build to create the sandbox from instead of the base image. The build must have succeeded and belong to the same sandbox group. Cannot be combined with `buildName`, `snapshotId`, or `snapshotName`.\n',
        ),
        'buildName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the build to create the sandbox from instead of the base image. Uses the newest successful build with this name in the sandbox group. Cannot be combined with `buildId`, `snapshotId`, or `snapshotName`.\n',
          ),
      }).describe(
        'The sandbox to create, including its compute plan, network policy, and optional source build or snapshot.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId',
    sValidator(
      'param',
      type({
        sandboxId: type('string')
          .and(/^sbx-[0-9a-v]{25}$/)
          .describe('The ID of the sandbox.'),
      }),
    ),
    sValidator('query', type({ 'ownerId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs/:execId',
    sValidator(
      'param',
      type({
        execId: type('string')
          .and(/^exe-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox execution.'),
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
      type({
        'kind?':
          Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchemaPropertiesKind.describe(
            'The state to capture in the snapshot. Defaults to `runtime`.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
          ),
        'ttlSeconds?': type('number.integer >= 0').describe(
          "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
        ),
      }).describe('The settings for the sandbox snapshot to capture.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/runs/:operation/token',
    sValidator('param', type({ operation: "'sync' | 'stream'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    sValidator('param', type({ operation: "'upload' | 'download'" })),
    sValidator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
