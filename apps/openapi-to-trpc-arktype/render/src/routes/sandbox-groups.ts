import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const sandboxGroupsRouter = t.router({
  getSandboxGroups: t.procedure
    .input(
      type({
        ownerId: 'string',
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(SandboxGroupWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroups: t.procedure
    .input(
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
    )
    .output(
      type({
        id: Paths1sandboxesGetParameters1Schema,
        ownerId: type('string').describe('The ID of the workspace this group belongs to.'),
        name: type('string').describe("The sandbox group's name."),
        region: type('string').describe("The Render region where the group's sandboxes run."),
        isDefault: type('boolean').describe(
          "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
        ),
        'environmentId?': type('string | null').describe(
          "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
        ),
        concurrencyLimit: type('number.integer >= 1').describe(
          "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox group was created, in ISO 8601 format.'),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox group was last updated, in ISO 8601 format.'),
      }).describe(
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupId: t.procedure
    .input(type({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }))
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupId: t.procedure
    .input(
      type({
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        concurrencyLimit: type('number.integer >= 1').describe(
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
        ),
      }),
    )
    .output(Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .output(
      type(
        type(
          Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
        ).array(),
      ).and(type('unknown[] <= 25')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentials: t.procedure
    .input(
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
    )
    .output(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
        domain: type('string').describe(
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
        ),
        'version?':
          Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
        enabled: type('boolean').describe('Whether this credential is enabled for injection.'),
        methods: type('string[]').describe(
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
        ),
        paths: type('string[]').describe(
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
        ),
        injection:
          Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
      }).describe(
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSandboxGroupsSandboxGroupIdCredentialsCredentialId: t.procedure
    .input(
      type({
        credentialId: type('string')
          .and(/^[A-Za-z0-9._~-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
          ),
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
      }),
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdCredentialsCredentialIdVersions: t.procedure
    .output(
      type(
        type({
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
            ),
          updatedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp when this credential version was created, in ISO 8601 format.'),
          updatedBy: type('string').describe(
            'The ID of the authenticated identity that created this credential version.',
          ),
          fingerprint: type('string')
            .and(/^[0-9a-f]{64}$/)
            .describe(
              'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
            ),
          'restoredFromVersionId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
            ),
        }).describe(
          'Metadata for a credential version. These endpoints do not return secret values.',
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdCredentialsCredentialIdRestore: t.procedure
    .input(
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
    )
    .output(
      Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuilds: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
        'name?': 'string',
        'status?': type(
          type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
            "The sandbox build's current status.",
          ),
        ).array(),
      }),
    )
    .output(type(SandboxBuildWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxGroupsSandboxGroupIdBuilds: t.procedure
    .input(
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
    )
    .output(
      type({
        id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
        sandboxGroupId: Paths1sandboxesGetParameters1Schema,
        name: type('string').describe(
          'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
        ),
        source: type({
          repository: type('string').describe(
            'The registry and repository path containing the source image.',
          ),
          image: type('string').describe('The name of the source image.'),
          reference: type('string').describe(
            'The tag or digest identifying the source image version.',
          ),
        }).describe('The source container image used for this build.'),
        sourceDigest: type('string').describe(
          'The digest of the source image converted by this build.',
        ),
        status: Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
        'failureReason?': type('string | null').describe(
          'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
        ),
        'failureCode?': type('string | null').describe(
          'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp when the sandbox build was created, in ISO 8601 format.'),
        'finishedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
          ),
      }).describe('A build that converts a container image into an image that sandboxes can use.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    )
    .output(Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdBuildsBuildId: t.procedure
    .input(
      type({
        buildId: type('string')
          .and(/^sbb-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox build.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshots: t.procedure
    .input(
      type({
        ownerId: 'string',
        'name?': 'string',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
        'status?': type(
          type("'creating' | 'available' | 'failed'").describe("The snapshot's current status."),
        ).array(),
      }),
    )
    .output(type(SandboxSnapshotWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
        'ownerId?': 'string',
      }),
    )
    .output(Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxGroupsSandboxGroupIdSnapshotsSnapshotId: t.procedure
    .input(
      type({
        snapshotId: type('string')
          .and(/^snp-[0-9a-v]{20}$/)
          .describe('The ID of the sandbox snapshot.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
