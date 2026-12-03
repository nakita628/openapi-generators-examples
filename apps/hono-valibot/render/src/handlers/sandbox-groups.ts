import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    sValidator(
      'query',
      v.object({
        ownerId: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups',
    sValidator(
      'json',
      v.pipe(
        v.object({
          ownerId: v.pipe(
            v.string(),
            v.description('The ID of the workspace to create the sandbox group in.'),
            v.metadata({ examples: ['tea-cph1rs3idesc73a2b2mg'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description("The sandbox group's name. Must be unique within the workspace."),
            v.metadata({ examples: ['CI agents'] }),
          ),
          region: v.pipe(
            v.optional(v.string(), 'oregon'),
            v.description(
              "The Render region where the group's sandboxes run. Defaults to `oregon`.",
            ),
            v.metadata({ examples: ['oregon'] }),
          ),
          environmentId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              ),
              v.metadata({ examples: ['evm-cph1rs3idesc73a2b2mg'] }),
            ),
          ),
        }),
        v.description('The sandbox group to create.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', v.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          concurrencyLimit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
        v.description("The sandbox group's concurrency settings to update."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    sValidator(
      'json',
      v.pipe(
        v.object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: v.pipe(
            v.string(),
            v.description(
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
            ),
          ),
          value: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(5120)),
            v.description('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
          ),
          enabled: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether this credential is enabled for injection. Defaults to `true`.'),
          ),
          methods: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
              ),
            ),
          ),
          paths: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
              ),
            ),
          ),
          injection: v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['header', 'basic', 'cookie', 'query']),
                v.description(
                  'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                  ),
                ),
              ),
              template: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                  ),
                  v.metadata({ examples: ['Bearer ${SECRET}'] }),
                ),
              ),
            }),
            v.description(
              'Settings for injecting the secret value into matching outbound HTTPS requests.',
            ),
          ),
        }),
        v.description(
          'The credential configuration to create, including request matching and injection settings.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      v.object({
        credentialId: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
          v.description(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
          v.metadata({ examples: ['my-inference-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      v.object({
        credentialId: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
          v.description(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
          v.metadata({ examples: ['my-inference-key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      v.object({
        credentialId: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9._~-]+$/), v.minCodePoints(1)),
          v.description(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
          v.metadata({ examples: ['my-inference-key'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            value: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(5120)),
              v.description(
                'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
              ),
            ),
            domain: v.pipe(
              v.string(),
              v.description(
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether this credential is enabled for injection. Omit to preserve the current setting.',
              ),
            ),
            methods: v.pipe(
              v.array(v.string()),
              v.description(
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
              ),
            ),
            paths: v.pipe(
              v.array(v.string()),
              v.description(
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
              ),
            ),
            injection: v.lazy(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
            ),
          }),
        ),
        v.description(
          'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    sValidator(
      'json',
      v.pipe(
        v.object({
          versionId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.description(
              'The ID of a retained credential version to restore as a new current version.',
            ),
          ),
        }),
        v.description('The retained credential version to restore.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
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
        name: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist(['pending', 'running', 'succeeded', 'failed']),
                v.description("The sandbox build's current status."),
              ),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/builds',
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
            ),
          ),
          sourceImage: v.pipe(
            v.string(),
            v.description('The container image to convert, specified by tag or digest.'),
            v.metadata({ examples: ['python:3.13'] }),
          ),
          registryCredential: v.optional(
            v.pipe(
              v.object({
                username: v.pipe(
                  v.string(),
                  v.description('The username used to authenticate with the image registry.'),
                ),
                password: v.pipe(
                  v.string(),
                  v.description('The password used to authenticate with the image registry.'),
                ),
              }),
              v.description(
                'Credentials used to pull `sourceImage` from a private registry for this build.',
              ),
            ),
          ),
        }),
        v.description('The source container image and settings for the sandbox build.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      v.object({
        buildId: v.pipe(
          v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox build.'),
          v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      v.object({
        buildId: v.pipe(
          v.pipe(v.string(), v.regex(/^sbb-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox build.'),
          v.metadata({ examples: ['sbb-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    sValidator(
      'query',
      v.object({
        ownerId: v.string(),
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
                v.picklist(['creating', 'available', 'failed']),
                v.description("The snapshot's current status."),
              ),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox snapshot.'),
          v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ ownerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        snapshotId: v.pipe(
          v.pipe(v.string(), v.regex(/^snp-[0-9a-v]{20}$/)),
          v.description('The ID of the sandbox snapshot.'),
          v.metadata({ examples: ['snp-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
