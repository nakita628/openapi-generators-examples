import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    sValidator(
      'query',
      z.object({
        ownerId: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups',
    sValidator(
      'json',
      z
        .object({
          ownerId: z
            .string()
            .meta({
              description: 'The ID of the workspace to create the sandbox group in.',
              examples: ['tea-cph1rs3idesc73a2b2mg'],
            }),
          name: z
            .string()
            .meta({
              description: "The sandbox group's name. Must be unique within the workspace.",
              examples: ['CI agents'],
            }),
          region: z
            .string()
            .default('oregon')
            .meta({
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              examples: ['oregon'],
            })
            .exactOptional(),
          environmentId: z
            .string()
            .meta({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              examples: ['evm-cph1rs3idesc73a2b2mg'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The sandbox group to create.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    sValidator('param', z.object({ sandboxGroupId: Paths1sandboxesGetParameters1Schema })),
    sValidator(
      'json',
      z
        .object({
          concurrencyLimit: z
            .int()
            .min(1)
            .meta({
              description:
                "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
              examples: [10],
            }),
        })
        .meta({ description: "The sandbox group's concurrency settings to update." }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    sValidator(
      'json',
      z
        .object({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
            }),
          value: z
            .string()
            .max(5120)
            .meta({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
          enabled: z
            .boolean()
            .default(true)
            .meta({
              description: 'Whether this credential is enabled for injection. Defaults to `true`.',
            })
            .exactOptional(),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            })
            .exactOptional(),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            })
            .exactOptional(),
          injection: z
            .object({
              type: z
                .enum(['header', 'basic', 'cookie', 'query'])
                .meta({
                  description:
                    'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
                }),
              name: z
                .string()
                .meta({
                  description:
                    'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
                })
                .exactOptional(),
              template: z
                .string()
                .meta({
                  description:
                    'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                  examples: ['Bearer ${SECRET}'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Settings for injecting the secret value into matching outbound HTTPS requests.',
            }),
        })
        .meta({
          description:
            'The credential configuration to create, including request matching and injection settings.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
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
    sValidator(
      'param',
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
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
    sValidator(
      'param',
      z.object({
        credentialId: z
          .string()
          .regex(/^[A-Za-z0-9._~-]+$/)
          .min(1)
          .meta({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            examples: ['my-inference-key'],
          }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          value: z
            .string()
            .max(5120)
            .meta({
              description:
                'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
            })
            .exactOptional(),
          domain: z
            .string()
            .meta({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether this credential is enabled for injection. Omit to preserve the current setting.',
            })
            .exactOptional(),
          methods: z
            .array(z.string())
            .meta({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
            })
            .exactOptional(),
          paths: z
            .array(z.string())
            .meta({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
            })
            .exactOptional(),
          injection: z
            .lazy(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    sValidator(
      'json',
      z
        .object({
          versionId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n))
            .meta({
              description:
                'The ID of a retained credential version to restore as a new current version.',
            }),
        })
        .meta({ description: 'The retained credential version to restore.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        name: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['pending', 'running', 'succeeded', 'failed'])
                .meta({ description: "The sandbox build's current status." }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/builds',
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description:
                "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
            }),
          sourceImage: z
            .string()
            .meta({
              description: 'The container image to convert, specified by tag or digest.',
              examples: ['python:3.13'],
            }),
          registryCredential: z
            .object({
              username: z
                .string()
                .meta({
                  description: 'The username used to authenticate with the image registry.',
                }),
              password: z
                .string()
                .meta({
                  description: 'The password used to authenticate with the image registry.',
                }),
            })
            .meta({
              description:
                'Credentials used to pull `sourceImage` from a private registry for this build.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The source container image and settings for the sandbox build.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      z.object({
        buildId: z
          .string()
          .regex(/^sbb-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox build.',
            examples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    sValidator(
      'query',
      z.object({
        ownerId: z.string(),
        name: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['creating', 'available', 'failed'])
                .meta({ description: "The snapshot's current status." }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
      }),
    ),
    sValidator('query', z.object({ ownerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      z.object({
        snapshotId: z
          .string()
          .regex(/^snp-[0-9a-v]{20}$/)
          .meta({
            description: 'The ID of the sandbox snapshot.',
            examples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
