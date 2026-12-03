import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    sValidator(
      'query',
      type({
        ownerId: 'string',
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups',
    sValidator(
      'json',
      type({
        ownerId: type('string').describe('The ID of the workspace to create the sandbox group in.'),
        name: type('string').describe(
          "The sandbox group's name. Must be unique within the workspace.",
        ),
        'region?': type('string').describe(
          "The Render region where the group's sandboxes run. Defaults to `oregon`.",
        ),
        'environmentId?': type('string').describe(
          "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
        ),
      }).describe('The sandbox group to create.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    sValidator(
      'json',
      type({
        concurrencyLimit: type('number.integer >= 1').describe(
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        ),
      }).describe("The sandbox group's concurrency settings to update."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    sValidator(
      'json',
      type({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
        value: type('string')
          .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
          .describe('The secret value to store, up to 5 KiB (5120 UTF-8 bytes).'),
        'enabled?': type('boolean').describe(
          'Whether this credential is enabled for injection. Defaults to `true`.',
        ),
        'methods?': type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
        ),
        'paths?': type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
        ),
        injection: type({
          type: type("'header' | 'basic' | 'cookie' | 'query'").describe(
            'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
          ),
          'name?': type('string').describe(
            'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
          ),
          'template?': type('string').describe(
            'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
          ),
        }).describe(
          'Settings for injecting the secret value into matching outbound HTTPS requests.',
        ),
      }).describe(
        'The credential configuration to create, including request matching and injection settings.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
          .describe(
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
          ),
        'domain?': type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
        ),
        'enabled?': type('boolean').describe(
          'Whether this credential is enabled for injection. Omit to preserve the current setting.',
        ),
        'methods?': type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
        ),
        'paths?': type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
        ),
        'injection?':
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      }).describe(
        'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    sValidator(
      'json',
      type({
        versionId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('The ID of a retained credential version to restore as a new current version.'),
      }).describe('The retained credential version to restore.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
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
        'name?': 'string',
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
              "The sandbox build's current status.",
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/builds',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          ),
        sourceImage: type('string').describe(
          'The container image to convert, specified by tag or digest.',
        ),
        'registryCredential?': type({
          username: type('string').describe(
            'The username used to authenticate with the image registry.',
          ),
          password: type('string').describe(
            'The password used to authenticate with the image registry.',
          ),
        }).describe(
          'Credentials used to pull `sourceImage` from a private registry for this build.',
        ),
      }).describe('The source container image and settings for the sandbox build.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    sValidator(
      'query',
      type({
        ownerId: 'string',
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
            type("'creating' | 'available' | 'failed'").describe("The snapshot's current status."),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
      }),
    ),
    sValidator('query', type({ 'ownerId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
