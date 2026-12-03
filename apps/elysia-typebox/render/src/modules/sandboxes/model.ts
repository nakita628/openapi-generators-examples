import { t, type UnwrapSchema } from 'elysia'
import { ExecutionWithCursorSchema, SandboxWithCursorSchema } from '../../components/schemas'

export const SandboxesModel = {
  listSandboxesQuery: t.Object({
    ownerId: t.String(),
    sandboxGroupId: t.Optional(
      t.String({
        pattern: '^sbg-[0-9a-v]{20}$',
        example: 'sbg-cph1rs3idesc73a2b2mg',
        description: 'The ID of the sandbox group.',
      }),
    ),
    name: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    status: t.Optional(
      t.Array(
        t.UnionEnum(
          ['creating', 'running', 'suspending', 'suspended', 'resuming', 'errored', 'terminated'],
          { description: "The sandbox's current status.", default: undefined },
        ),
      ),
    ),
  }),
  listSandboxesResponse200: t.Array(SandboxWithCursorSchema),
  createSandboxBody: t.Object(
    {
      ownerId: t.String({ description: 'The ID of the workspace the sandbox belongs to.' }),
      sandboxGroupId: t.Optional(t.Unknown()),
      name: t.Optional(
        t.String({
          maxLength: 64,
          description:
            'A label for the sandbox, such as `my-agent`, up to 64 characters. Names do not have to be unique; use the sandbox ID to identify a specific sandbox. Must not start with `sbx-`.\n',
        }),
      ),
      networkPolicy: t.Optional(
        t.Object(
          {
            type: t.Optional(
              t.UnionEnum(['allow-all', 'deny-all', 'allow-list'], {
                description:
                  'How Render handles outbound traffic from the sandbox. The `allow-list` policy requires `rules`.',
                default: undefined,
              }),
            ),
            default: t.Optional(t.Unknown()),
            rules: t.Optional(
              t.Array(
                t.Object(
                  {
                    domain: t.String({
                      maxLength: 253,
                      example: '*.bar.local',
                      description:
                        'The hostname this rule allows, up to 253 characters. Matching is exact: `foo.local` does not match `api.foo.local`. Use a separate rule or `*.foo.local` for subdomains. A wildcard is allowed only as the leftmost label.\n',
                    }),
                    protocol: t.Optional(
                      t.Literal('https', {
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
      plan: t.Optional(
        t.Union(
          [
            t.UnionEnum(['starter', 'standard', 'pro', '1c-2g', '2c-4g', '4c-8g', '8c-16g'], {
              description:
                'The compute plan for the sandbox. The `starter`, `standard`, and `pro` plans are deprecated.',
              default: undefined,
            }),
            t.String(),
          ],
          { description: 'The compute plan for the sandbox. See `sandboxPlan` for known values.' },
        ),
      ),
      timeoutSeconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts.\n\nUse 0 to disable the runtime timeout. Positive values must be between 60 and 2592000 (30 days). Defaults to 86400, or to the source sandbox's runtime timeout when creating a sandbox from a snapshot.\n",
        }),
      ),
      idleTimeoutSeconds: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 86400,
          description:
            "The number of seconds of inactivity before Render suspends the sandbox. Use 0 to disable automatic idle suspension. Positive values must be between 60 and 86400. Defaults to 900, or to the source sandbox's idle timeout when creating a sandbox from a snapshot.\n",
        }),
      ),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'The environment variables to set when creating the sandbox.',
        }),
      ),
      snapshotId: t.Optional(t.Unknown()),
      snapshotName: t.Optional(t.Unknown()),
      buildId: t.Optional(t.Unknown()),
      buildName: t.Optional(
        t.String({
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
  createSandboxResponse201: t.Intersect([
    t.Object(
      {
        id: t.Unknown(),
        name: t.Optional(
          t.Union([
            t.String({ description: 'The label set when the sandbox was created.' }),
            t.Null(),
          ]),
        ),
        sandboxGroupId: t.Optional(t.Unknown()),
        status: t.Unknown(),
        plan: t.Union([t.Unknown(), t.String()], {
          description: "The sandbox's compute plan. See `sandboxPlan` for known values.",
        }),
        networkPolicy: t.Object(
          {
            type: t.Unknown(),
            default: t.Optional(t.Unknown()),
            rules: t.Optional(
              t.Array(t.Unknown(), {
                maxItems: 100,
                description:
                  'Destinations the sandbox may reach, present when `type` is `allow-list` and absent otherwise. Each domain may be listed once.\n',
              }),
            ),
          },
          { description: 'The policy that controls outbound traffic from the sandbox.' },
        ),
        region: t.String({
          example: 'oregon',
          description: 'The Render region where the sandbox runs.',
        }),
        timeoutSeconds: t.Integer({
          maximum: 9007199254740991,
          example: 86400,
          description:
            'The maximum time the sandbox can run continuously, in seconds. The sandbox terminates when this time elapses. If the sandbox is suspended and later resumed, this timeout restarts. A value of 0 disables the runtime timeout.\n',
        }),
        idleTimeoutSeconds: t.Integer({
          maximum: 9007199254740991,
          example: 900,
          description:
            'The number of seconds of inactivity before Render suspends the sandbox. A value of 0 disables automatic idle suspension.',
        }),
        createdAt: t.Date({
          example: '2026-04-01T18:30:00Z',
          description: 'The timestamp when the sandbox was created, in ISO 8601 format.',
        }),
        terminatedAt: t.Optional(
          t.Union([
            t.Date({
              description:
                'The timestamp when the sandbox was terminated, in ISO 8601 format. Null if the sandbox has not been terminated.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'An isolated compute environment for running code, executing commands, and transferring files.',
      },
    ),
    t.Object({}),
  ]),
  retrieveSandboxParams: t.Object({
    sandboxId: t.String({
      pattern: '^sbx-[0-9a-v]{25}$',
      example: 'sbx-1cd4gcph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox.',
    }),
  }),
  retrieveSandboxQuery: t.Object({ ownerId: t.Optional(t.String()) }),
  retrieveSandboxResponse200: t.Unknown(),
  listSandboxExecutionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listSandboxExecutionsResponse200: t.Array(ExecutionWithCursorSchema),
  retrieveSandboxExecutionParams: t.Object({
    execId: t.String({
      pattern: '^exe-[0-9a-v]{20}$',
      example: 'exe-cph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox execution.',
    }),
  }),
  retrieveSandboxExecutionResponse200: t.Object(
    {
      id: t.Unknown(),
      sandboxId: t.Unknown(),
      type: t.UnionEnum(['runs', 'files'], {
        description: 'Whether the execution is a command run or a file transfer.',
        default: undefined,
      }),
      operation: t.UnionEnum(['sync', 'stream', 'upload', 'download'], {
        description: 'The command run or file transfer operation authorized by the connect token.',
        default: undefined,
      }),
      command: t.Optional(
        t.String({
          description:
            'The command run in the sandbox, or the target path for a file transfer. Command text may be redacted or truncated. Omitted if you do not have permission to view execution commands.\n',
        }),
      ),
      userId: t.String({
        example: 'usr-cph1rs3idesc73a2b2mg',
        description: 'The ID of the user the execution token was created for.',
      }),
      startedAt: t.Date({
        example: '2026-08-01T10:00:00Z',
        description: 'The timestamp when the execution token was created, in ISO 8601 format.',
      }),
      stoppedAt: t.Optional(
        t.Date({
          example: '2026-08-01T10:05:00Z',
          description:
            'The timestamp when the execution stopped, in ISO 8601 format. Omitted until a result is available.',
        }),
      ),
      exitCode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'The execution exit code. Omitted until a result is available.',
        }),
      ),
    },
    {
      description:
        'A record of a command run or file transfer in a sandbox. `startedAt` records when the connect token was created. The command can appear while the execution is running. `stoppedAt` and `exitCode` are omitted until Render receives the result or finalizes the execution when the sandbox stops.\n',
    },
  ),
  createSandboxSnapshotBody: t.Object(
    {
      kind: t.Optional(t.Unknown()),
      name: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 64,
          example: 'gold',
          description:
            'A case-sensitive name for snapshots in a sandbox group, up to 64 characters. Must not start with `snp-`. Multiple snapshots can share a name. When creating a sandbox by snapshot name, Render uses the most recently created snapshot with that name that is `available` and unexpired.\n',
        }),
      ),
      ttlSeconds: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "The snapshot's lifetime after its last use, in seconds. Creating a sandbox from this snapshot resets its remaining lifetime to this duration. Use 0 to keep the snapshot until you delete it. Defaults to Render's snapshot lifetime. Cannot be combined with `expiresAt`.\n",
        }),
      ),
      expiresAt: t.Optional(
        t.Date({
          description:
            'The expiration timestamp, in ISO 8601 format. Deprecated; use `ttlSeconds` instead. Must be in the future. Render sets the snapshot lifetime to the duration between the request and this timestamp.\n',
          deprecated: true,
        }),
      ),
    },
    { description: 'The settings for the sandbox snapshot to capture.' },
  ),
  createSandboxSnapshotResponse202: t.Object(
    {
      id: t.Unknown(),
      sandboxGroupId: t.Unknown(),
      sourceSandboxId: t.Unknown(),
      name: t.Optional(t.Union([t.Unknown(), t.Null()])),
      kind: t.UnionEnum(['filesystem', 'runtime'], {
        description:
          'The state to capture. A `filesystem` snapshot captures the writable filesystem and can be restored to any plan. A `runtime` snapshot also captures memory and CPU state and must be restored to the source sandbox plan.\n',
        default: undefined,
      }),
      status: t.Unknown(),
      plan: t.Union([t.Unknown(), t.String()], {
        description:
          "The source sandbox's compute plan when the snapshot was captured. See `sandboxPlan` for known values.",
      }),
      requestedAt: t.Date({
        description: 'The timestamp when the snapshot was requested, in ISO 8601 format.',
      }),
      capturedAt: t.Optional(
        t.Union([
          t.Date({
            description:
              'The timestamp when capture completed, in ISO 8601 format. Null until the snapshot is `available`.',
          }),
          t.Null(),
        ]),
      ),
      expiresAt: t.Date({
        description:
          'The timestamp after which the snapshot can no longer be retrieved or restored, in ISO 8601 format. Each time you create a sandbox from this snapshot, Render resets its expiration to `ttlSeconds` seconds after that use. For snapshots with no expiration (`ttlSeconds: 0`), this is `9999-12-31T23:59:59Z`.\n',
      }),
      ttlSeconds: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            "The snapshot's lifetime after its last use, in seconds. A value of 0 means the snapshot does not expire. If omitted, Render's default snapshot lifetime applies.\n",
        }),
      ),
      sizeBytes: t.Optional(
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The size of the snapshot, in bytes. Null until the snapshot is `available`.',
          }),
          t.Null(),
        ]),
      ),
      error: t.Optional(
        t.Union([
          t.String({
            description: 'The reason the snapshot failed. Null unless its status is `failed`.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A saved filesystem or runtime state that can be used to create another sandbox.',
    },
  ),
  connectSandboxRunParams: t.Object({
    operation: t.UnionEnum(['sync', 'stream'], { default: undefined }),
  }),
  connectSandboxRunResponse201: t.Object(
    {
      executionId: t.String({
        example: 'exe-cph1rs3idesc73a2b2mg',
        description: 'The ID of the sandbox execution.',
      }),
      token: t.String({
        description:
          'A short-lived bearer token that authorizes only the requested operation on this sandbox.',
      }),
      uri: t.String({
        format: 'uri',
        example: 'https://sbx-abc123.oregon.sandbox.onrender.com/runs/stream',
        description: 'The URL to send the authorized command run or file transfer request to.',
      }),
      method: t.String({
        example: 'POST',
        description: 'The HTTP method to use when sending the request to `uri`.',
      }),
      expiresAt: t.Date({
        example: '2026-07-10T12:00:00Z',
        description:
          'The timestamp when the token expires, in ISO 8601 format. Start the authorized operation before this time.',
      }),
    },
    {
      description:
        'A short-lived connect token and the URL to use it with. Send the request to `uri` using `method`, with `token` as the bearer token. Include a request body if the operation requires one.\n',
    },
  ),
  connectSandboxFilesParams: t.Object({
    operation: t.UnionEnum(['upload', 'download'], { default: undefined }),
  }),
  connectSandboxFilesQuery: t.Object({ path: t.String() }),
  connectSandboxFilesResponse201: t.Unknown(),
} as const

export type SandboxesModel = {
  [k in keyof typeof SandboxesModel]: UnwrapSchema<(typeof SandboxesModel)[k]>
}
