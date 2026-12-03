import { t, type UnwrapSchema } from 'elysia'
import {
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../../components/schemas'

export const SandboxGroupsModel = {
  listSandboxGroupsQuery: t.Object({
    ownerId: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  listSandboxGroupsResponse200: t.Array(SandboxGroupWithCursorSchema),
  createSandboxGroupBody: t.Object(
    {
      ownerId: t.String({
        example: 'tea-cph1rs3idesc73a2b2mg',
        description: 'The ID of the workspace to create the sandbox group in.',
      }),
      name: t.String({
        example: 'CI agents',
        description: "The sandbox group's name. Must be unique within the workspace.",
      }),
      region: t.Optional(
        t.String({
          example: 'oregon',
          description: "The Render region where the group's sandboxes run. Defaults to `oregon`.",
          default: 'oregon',
        }),
      ),
      environmentId: t.Optional(
        t.String({
          example: 'evm-cph1rs3idesc73a2b2mg',
          description:
            "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
        }),
      ),
    },
    { description: 'The sandbox group to create.' },
  ),
  createSandboxGroupResponse201: t.Object(
    {
      id: t.Unknown(),
      ownerId: t.String({
        example: 'tea-cph1rs3idesc73a2b2mg',
        description: 'The ID of the workspace this group belongs to.',
      }),
      name: t.String({ example: 'Default', description: "The sandbox group's name." }),
      region: t.String({
        example: 'oregon',
        description: "The Render region where the group's sandboxes run.",
      }),
      isDefault: t.Boolean({
        description:
          "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
      }),
      environmentId: t.Optional(
        t.Union([
          t.String({
            description:
              "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
          }),
          t.Null(),
        ]),
      ),
      concurrencyLimit: t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
      }),
      createdAt: t.Date({
        example: '2026-07-02T18:30:00Z',
        description: 'The timestamp when the sandbox group was created, in ISO 8601 format.',
      }),
      updatedAt: t.Date({
        example: '2026-07-02T18:30:00Z',
        description: 'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
      }),
    },
    {
      description:
        'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
    },
  ),
  retrieveSandboxGroupParams: t.Object({ sandboxGroupId: t.Unknown() }),
  retrieveSandboxGroupResponse200: t.Unknown(),
  updateSandboxGroupParams: t.Object({ sandboxGroupId: t.Unknown() }),
  updateSandboxGroupBody: t.Object(
    {
      concurrencyLimit: t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 10,
        description:
          "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
      }),
    },
    { description: "The sandbox group's concurrency settings to update." },
  ),
  updateSandboxGroupResponse200: t.Unknown(),
  listSandboxGroupCredentialsResponse200: t.Array(t.Unknown(), { maxItems: 25 }),
  createSandboxGroupCredentialBody: t.Object(
    {
      id: t.Unknown(),
      domain: t.String({
        description:
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      }),
      value: t.String({
        maxLength: 5120,
        description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).',
      }),
      enabled: t.Optional(
        t.Boolean({
          description: 'Whether this credential is enabled for injection. Defaults to `true`.',
          default: true,
        }),
      ),
      methods: t.Optional(
        t.Array(t.String(), {
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
        }),
      ),
      paths: t.Optional(
        t.Array(t.String(), {
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
        }),
      ),
      injection: t.Object(
        {
          type: t.UnionEnum(['header', 'basic', 'cookie', 'query'], {
            description:
              'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
            default: undefined,
          }),
          name: t.Optional(
            t.String({
              description:
                'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
            }),
          ),
          template: t.Optional(
            t.String({
              example: 'Bearer ${SECRET}',
              description:
                'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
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
  createSandboxGroupCredentialResponse201: t.Object(
    {
      id: t.Unknown(),
      domain: t.String({
        example: 'api.render.com',
        description:
          'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
      }),
      version: t.Optional(t.Unknown()),
      enabled: t.Boolean({ description: 'Whether this credential is enabled for injection.' }),
      methods: t.Array(t.String(), {
        description:
          'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
      }),
      paths: t.Array(t.String(), {
        description:
          'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
      }),
      injection: t.Unknown(),
    },
    {
      description:
        'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
    },
  ),
  retrieveSandboxGroupCredentialParams: t.Object({
    credentialId: t.String({
      pattern: '^[A-Za-z0-9._~-]+$',
      minLength: 1,
      example: 'my-inference-key',
      description:
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
    }),
  }),
  retrieveSandboxGroupCredentialResponse200: t.Unknown(),
  deleteSandboxGroupCredentialParams: t.Object({
    credentialId: t.String({
      pattern: '^[A-Za-z0-9._~-]+$',
      minLength: 1,
      example: 'my-inference-key',
      description:
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
    }),
  }),
  updateSandboxGroupCredentialParams: t.Object({
    credentialId: t.String({
      pattern: '^[A-Za-z0-9._~-]+$',
      minLength: 1,
      example: 'my-inference-key',
      description:
        'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
    }),
  }),
  updateSandboxGroupCredentialBody: t.Object(
    {
      value: t.Optional(
        t.String({
          maxLength: 5120,
          description:
            'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
        }),
      ),
      domain: t.Optional(
        t.String({
          description:
            'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({
          description:
            'Whether this credential is enabled for injection. Omit to preserve the current setting.',
        }),
      ),
      methods: t.Optional(
        t.Array(t.String(), {
          description:
            'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
        }),
      ),
      paths: t.Optional(
        t.Array(t.String(), {
          description:
            'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
        }),
      ),
      injection: t.Optional(t.Unknown()),
    },
    {
      description:
        'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
    },
  ),
  updateSandboxGroupCredentialResponse200: t.Unknown(),
  listSandboxGroupCredentialVersionsResponse200: t.Array(
    t.Object(
      {
        id: t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
        }),
        updatedAt: t.Date({
          description:
            'The timestamp when this credential version was created, in ISO 8601 format.',
        }),
        updatedBy: t.String({
          description: 'The ID of the authenticated identity that created this credential version.',
        }),
        fingerprint: t.String({
          pattern: '^[0-9a-f]{64}$',
          description:
            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
        }),
        restoredFromVersionId: t.Optional(
          t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 9007199254740991,
            description:
              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
          }),
        ),
      },
      {
        description:
          'Metadata for a credential version. These endpoints do not return secret values.',
      },
    ),
  ),
  restoreSandboxGroupCredentialBody: t.Object(
    {
      versionId: t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 9007199254740991,
        description: 'The ID of a retained credential version to restore as a new current version.',
      }),
    },
    { description: 'The retained credential version to restore.' },
  ),
  restoreSandboxGroupCredentialResponse200: t.Unknown(),
  listSandboxBuildsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    name: t.Optional(t.String()),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'running', 'succeeded', 'failed'], {
          description: "The sandbox build's current status.",
          default: undefined,
        }),
      ),
    ),
  }),
  listSandboxBuildsResponse200: t.Array(SandboxBuildWithCursorSchema),
  createSandboxBuildBody: t.Object(
    {
      name: t.String({
        minLength: 1,
        maxLength: 255,
        description:
          "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
      }),
      sourceImage: t.String({
        example: 'python:3.13',
        description: 'The container image to convert, specified by tag or digest.',
      }),
      registryCredential: t.Optional(
        t.Object(
          {
            username: t.String({
              description: 'The username used to authenticate with the image registry.',
            }),
            password: t.String({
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
  createSandboxBuildResponse201: t.Object(
    {
      id: t.Unknown(),
      sandboxGroupId: t.Unknown(),
      name: t.String({
        description:
          'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
      }),
      source: t.Object(
        {
          repository: t.String({
            example: 'docker.io/library',
            description: 'The registry and repository path containing the source image.',
          }),
          image: t.String({ example: 'python', description: 'The name of the source image.' }),
          reference: t.String({
            example: '3.13',
            description: 'The tag or digest identifying the source image version.',
          }),
        },
        { description: 'The source container image used for this build.' },
      ),
      sourceDigest: t.String({
        example: 'sha256:c19d4a1...',
        description: 'The digest of the source image converted by this build.',
      }),
      status: t.Unknown(),
      failureReason: t.Optional(
        t.Union([
          t.String({
            description:
              'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
          }),
          t.Null(),
        ]),
      ),
      failureCode: t.Optional(
        t.Union([
          t.String({
            example: 'image_pull_failed',
            description:
              'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
          }),
          t.Null(),
        ]),
      ),
      createdAt: t.Date({
        description: 'The timestamp when the sandbox build was created, in ISO 8601 format.',
      }),
      finishedAt: t.Optional(
        t.Union([
          t.Date({
            description:
              'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description: 'A build that converts a container image into an image that sandboxes can use.',
    },
  ),
  retrieveSandboxBuildParams: t.Object({
    buildId: t.String({
      pattern: '^sbb-[0-9a-v]{20}$',
      example: 'sbb-cph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox build.',
    }),
  }),
  retrieveSandboxBuildResponse200: t.Unknown(),
  deleteSandboxBuildParams: t.Object({
    buildId: t.String({
      pattern: '^sbb-[0-9a-v]{20}$',
      example: 'sbb-cph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox build.',
    }),
  }),
  listSandboxSnapshotsQuery: t.Object({
    ownerId: t.String(),
    name: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['creating', 'available', 'failed'], {
          description: "The snapshot's current status.",
          default: undefined,
        }),
      ),
    ),
  }),
  listSandboxSnapshotsResponse200: t.Array(SandboxSnapshotWithCursorSchema),
  retrieveSandboxSnapshotParams: t.Object({
    snapshotId: t.String({
      pattern: '^snp-[0-9a-v]{20}$',
      example: 'snp-cph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox snapshot.',
    }),
  }),
  retrieveSandboxSnapshotQuery: t.Object({ ownerId: t.Optional(t.String()) }),
  retrieveSandboxSnapshotResponse200: t.Unknown(),
  deleteSandboxSnapshotParams: t.Object({
    snapshotId: t.String({
      pattern: '^snp-[0-9a-v]{20}$',
      example: 'snp-cph1rs3idesc73a2b2mg',
      description: 'The ID of the sandbox snapshot.',
    }),
  }),
} as const

export type SandboxGroupsModel = {
  [k in keyof typeof SandboxGroupsModel]: UnwrapSchema<(typeof SandboxGroupsModel)[k]>
}
