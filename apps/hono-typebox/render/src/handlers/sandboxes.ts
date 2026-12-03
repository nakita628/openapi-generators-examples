import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sandboxesHandler = new Hono()
  .get(
    '/sandboxes',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes',
    tbValidator(
      'json',
      Type.Object(
        {
          ownerId: Type.String({ description: 'The ID of the workspace the sandbox belongs to.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId',
    tbValidator(
      'param',
      Type.Object({
        sandboxId: Type.String({
          pattern: '^sbx-[0-9a-v]{25}$',
          description: 'The ID of the sandbox.',
          examples: ['sbx-1cd4gcph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ ownerId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxId/execs/:execId',
    tbValidator(
      'param',
      Type.Object({
        execId: Type.String({
          pattern: '^exe-[0-9a-v]{20}$',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/runs/:operation/token',
    tbValidator(
      'param',
      Type.Object({ operation: Type.Union([Type.Literal('sync'), Type.Literal('stream')]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxId/files/:operation/token',
    tbValidator(
      'param',
      Type.Object({ operation: Type.Union([Type.Literal('upload'), Type.Literal('download')]) }),
    ),
    tbValidator('query', Type.Object({ path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
