import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.String(),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
  .post(
    '/sandbox-groups',
    tbValidator(
      'json',
      Type.Object(
        {
          ownerId: Type.String({
            description: 'The ID of the workspace to create the sandbox group in.',
            examples: ['tea-cph1rs3idesc73a2b2mg'],
          }),
          name: Type.String({
            description: "The sandbox group's name. Must be unique within the workspace.",
            examples: ['CI agents'],
          }),
          region: Type.Optional(
            Type.String({
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              examples: ['oregon'],
              default: 'oregon',
            }),
          ),
          environmentId: Type.Optional(
            Type.String({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              examples: ['evm-cph1rs3idesc73a2b2mg'],
            }),
          ),
        },
        { description: 'The sandbox group to create.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    tbValidator('param', Type.Object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    tbValidator('param', Type.Object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    tbValidator(
      'json',
      Type.Object(
        {
          concurrencyLimit: Type.Integer({
            minimum: 1,
            description:
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            examples: [10],
          }),
        },
        { description: "The sandbox group's concurrency settings to update." },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    tbValidator(
      'json',
      Type.Object(
        {
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: Type.String({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          }),
          value: Type.String({
            maxLength: 5120,
            description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).',
          }),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether this credential is enabled for injection. Defaults to `true`.',
              default: true,
            }),
          ),
          methods: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            }),
          ),
          paths: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            }),
          ),
          injection: Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('header'),
                  Type.Literal('basic'),
                  Type.Literal('cookie'),
                  Type.Literal('query'),
                ],
                {
                  description:
                    'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
                },
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                }),
              ),
              template: Type.Optional(
                Type.String({
                  description:
                    'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                  examples: ['Bearer ${SECRET}'],
                }),
              ),
            },
            {
              description:
                'Settings for injecting the secret value into matching outbound HTTPS requests.',
            },
          ),
        },
        {
          description:
            'The credential configuration to create, including request matching and injection settings.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    tbValidator(
      'param',
      Type.Object({
        credentialId: Type.String({
          pattern: '^[A-Za-z0-9._~-]+$',
          minLength: 1,
          description:
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          examples: ['my-inference-key'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    tbValidator(
      'param',
      Type.Object({
        credentialId: Type.String({
          pattern: '^[A-Za-z0-9._~-]+$',
          minLength: 1,
          description:
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          examples: ['my-inference-key'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    tbValidator(
      'param',
      Type.Object({
        credentialId: Type.String({
          pattern: '^[A-Za-z0-9._~-]+$',
          minLength: 1,
          description:
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          examples: ['my-inference-key'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          value: Type.Optional(
            Type.String({
              maxLength: 5120,
              description:
                'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
            }),
          ),
          domain: Type.Optional(
            Type.String({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether this credential is enabled for injection. Omit to preserve the current setting.',
            }),
          ),
          methods: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
            }),
          ),
          paths: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
            }),
          ),
          injection: Type.Optional(
            Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
          ),
        },
        {
          description:
            'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    tbValidator(
      'json',
      Type.Object(
        {
          versionId: Type.Integer({
            minimum: 1,
            description:
              'The ID of a retained credential version to restore as a new current version.',
          }),
        },
        { description: 'The retained credential version to restore.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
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
        name: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Array(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('running'),
                Type.Literal('succeeded'),
                Type.Literal('failed'),
              ],
              { description: "The sandbox build's current status." },
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/builds',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          }),
          sourceImage: Type.String({
            description: 'The container image to convert, specified by tag or digest.',
            examples: ['python:3.13'],
          }),
          registryCredential: Type.Optional(
            Type.Object(
              {
                username: Type.String({
                  description: 'The username used to authenticate with the image registry.',
                }),
                password: Type.String({
                  description: 'The password used to authenticate with the image registry.',
                }),
              },
              {
                description:
                  'Credentials used to pull `sourceImage` from a private registry for this build.',
              },
            ),
          ),
        },
        { description: 'The source container image and settings for the sandbox build.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    tbValidator(
      'param',
      Type.Object({
        buildId: Type.String({
          pattern: '^sbb-[0-9a-v]{20}$',
          description: 'The ID of the sandbox build.',
          examples: ['sbb-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    tbValidator(
      'param',
      Type.Object({
        buildId: Type.String({
          pattern: '^sbb-[0-9a-v]{20}$',
          description: 'The ID of the sandbox build.',
          examples: ['sbb-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.String(),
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
              [Type.Literal('creating'), Type.Literal('available'), Type.Literal('failed')],
              { description: "The snapshot's current status." },
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        snapshotId: Type.String({
          pattern: '^snp-[0-9a-v]{20}$',
          description: 'The ID of the sandbox snapshot.',
          examples: ['snp-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ ownerId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        snapshotId: Type.String({
          pattern: '^snp-[0-9a-v]{20}$',
          description: 'The ID of the sandbox snapshot.',
          examples: ['snp-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
