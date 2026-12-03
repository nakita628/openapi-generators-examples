import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({
            description: 'The ID of the workspace to create the sandbox group in.',
            jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
          }),
          name: Schema.String.annotate({
            description: "The sandbox group's name. Must be unique within the workspace.",
            jsonSchemaExamples: ['CI agents'],
          }),
          region: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('oregon'))).annotate(
            {
              description:
                "The Render region where the group's sandboxes run. Defaults to `oregon`.",
              jsonSchemaExamples: ['oregon'],
            },
          ),
          environmentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of an environment in the workspace to create the group in. If you omit it, the group isn't in a project. Creating a group in a protected environment requires an admin.",
              jsonSchemaExamples: ['evm-cph1rs3idesc73a2b2mg'],
            }),
          ),
        }).annotate({ description: 'The sandbox group to create.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concurrencyLimit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              "The maximum number of active sandboxes allowed in this group. Must be at least 1. Render caps this value at the workspace's limit and returns the effective limit. Lowering the limit does not stop existing sandboxes.\n",
            jsonSchemaExamples: [10],
          }),
        }).annotate({ description: "The sandbox group's concurrency settings to update." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
          domain: Schema.String.annotate({
            description:
              'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
          }),
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 5120, {
              expected: 'a string of at most 5120 characters',
            }),
          ).annotate({ description: 'The secret value to store, up to 5 KiB (5120 UTF-8 bytes).' }),
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether this credential is enabled for injection. Defaults to `true`.',
          }),
          methods: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. Omit or provide an empty list to match any method.\n',
            }),
          ),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. Omit or provide an empty list to match any path.\n',
            }),
          ),
          injection: Schema.Struct({
            type: Schema.Literals(['header', 'basic', 'cookie', 'query']).annotate({
              description:
                'How Render adds the credential to a matching request. For `basic`, the value after applying `template` must have the form `username:password`. Do not provide `name`.\n',
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The header, cookie, or query parameter to set. Required for `header`, `cookie`, and `query`. Headers that control routing or connection behavior cannot be used.\n',
              }),
            ),
            template: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A template containing 1–5 occurrences of `${SECRET}`, such as `Bearer ${SECRET}`. Render replaces each occurrence with the secret value. Omit to use the secret value without a template.\n',
                jsonSchemaExamples: ['Bearer ${SECRET}'],
              }),
            ),
          }).annotate({
            description:
              'Settings for injecting the secret value into matching outbound HTTPS requests.',
          }),
        }).annotate({
          description:
            'The credential configuration to create, including request matching and injection settings.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentialId: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9._~-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The case-sensitive ID you assign to the credential, unique within its sandbox group. Use only letters, numbers, periods, underscores, tildes, and hyphens. The names `.` and `..` and IDs starting with `rnd-` are reserved.\n',
            jsonSchemaExamples: ['my-inference-key'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5120, {
                expected: 'a string of at most 5120 characters',
              }),
            ).annotate({
              description:
                'The replacement secret value, up to 5 KiB (5120 UTF-8 bytes). Requires an admin. Omit to preserve the current value.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported. Omit to preserve the current hostname.\n',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this credential is enabled for injection. Omit to preserve the current setting.',
            }),
          ),
          methods: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method. Omit to preserve the current filter.\n',
            }),
          ),
          paths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path. Omit to preserve the current filter.\n',
            }),
          ),
          injection: Schema.optionalKey(
            Schema.suspend(
              () =>
                Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
            ),
          ),
        }).annotate({
          description:
            'The credential settings to update. Omitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. Empty `methods` or `paths` lists remove those filters. Developers can update `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nChanges to routing, injection, or enabled state create a new version. Setting `value` creates a new version even if the secret value is unchanged. The credential ID cannot be changed.\n',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', (c) => { throw new Error('Not implemented') })
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'The ID of a retained credential version to restore as a new current version.',
            }),
        }).annotate({ description: 'The retained credential version to restore.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds',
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
          name: Schema.optionalKey(Schema.String),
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
                  Schema.Literals(['pending', 'running', 'succeeded', 'failed']).annotate({
                    description: "The sandbox build's current status.",
                  }),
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
    '/sandbox-groups/:sandboxGroupId/builds',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "The name used to select this image when creating a sandbox, between 1 and 255 characters. Can't start with `sbb-`, the prefix reserved for build IDs. Multiple builds can share a name.",
          }),
          sourceImage: Schema.String.annotate({
            description: 'The container image to convert, specified by tag or digest.',
            jsonSchemaExamples: ['python:3.13'],
          }),
          registryCredential: Schema.optionalKey(
            Schema.Struct({
              username: Schema.String.annotate({
                description: 'The username used to authenticate with the image registry.',
              }),
              password: Schema.String.annotate({
                description: 'The password used to authenticate with the image registry.',
              }),
            }).annotate({
              description:
                'Credentials used to pull `sourceImage` from a private registry for this build.',
            }),
          ),
        }).annotate({
          description: 'The source container image and settings for the sandbox build.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox build.',
            jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/builds/:buildId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildId: Schema.String.check(Schema.isPattern(/^sbb-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox build.',
            jsonSchemaExamples: ['sbb-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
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
                  Schema.Literals(['creating', 'available', 'failed']).annotate({
                    description: "The snapshot's current status.",
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox snapshot.',
            jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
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
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snapshotId: Schema.String.check(Schema.isPattern(/^snp-[0-9a-v]{20}$/)).annotate({
            description: 'The ID of the sandbox snapshot.',
            jsonSchemaExamples: ['snp-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
