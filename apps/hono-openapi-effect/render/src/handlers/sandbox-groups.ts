import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  SandboxSnapshotWithCursorSchema,
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _409ConflictResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
  _400SandboxGroupBadRequestResponse,
  _400SandboxBuildBadRequestResponse,
  _400SandboxSnapshotBadRequestResponse,
  _404SandboxBuildNotFoundResponse,
  _409SandboxGroupSuspendedResponse,
  _429SandboxCredentialRateLimitOrConflictResponse,
} from '../components'

export const sandboxGroupsHandler = new Hono()
  .get(
    '/sandbox-groups',
    describeRoute({
      summary: 'List sandbox groups',
      description:
        "List sandbox groups in a workspace, newest first. Returns up to 20 groups by default, with a maximum of 100. To fetch the next page, pass the last result's cursor as `cursor`. Continue until the response is empty.\n",
      operationId: 'list-sandbox-groups',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SandboxGroupWithCursorSchema)),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create sandbox group',
      description: 'Create a sandbox group. The first group in a workspace becomes its default.',
      operationId: 'create-sandbox-group',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description: 'Sandbox group created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Paths1sandboxesGetParameters1Schema,
                    ownerId: Schema.String.annotate({
                      description: 'The ID of the workspace this group belongs to.',
                      jsonSchemaExamples: ['tea-cph1rs3idesc73a2b2mg'],
                    }),
                    name: Schema.String.annotate({
                      description: "The sandbox group's name.",
                      jsonSchemaExamples: ['Default'],
                    }),
                    region: Schema.String.annotate({
                      description: "The Render region where the group's sandboxes run.",
                      jsonSchemaExamples: ['oregon'],
                    }),
                    isDefault: Schema.Boolean.annotate({
                      description:
                        "Whether this is the workspace's default sandbox group. Create requests that omit `sandboxGroupId` use this group.",
                    }),
                    environmentId: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "The ID of the environment that contains this group. Null if the group isn't in a project. To move a group, add it to or remove it from an environment with `/environments/{environmentId}/resources`.",
                      }),
                    ),
                    concurrencyLimit: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({
                      description:
                        "The maximum number of active sandboxes allowed in this group, capped by Render's limit for the workspace.",
                    }),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The timestamp when the sandbox group was created, in ISO 8601 format.',
                      jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
                    }),
                    updatedAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The timestamp when the sandbox group was last updated, in ISO 8601 format.',
                      jsonSchemaExamples: ['2026-07-02T18:30:00Z'],
                    }),
                  }).annotate({
                    description:
                      'A group of sandboxes in a workspace that share a region, concurrency limit, and credentials.',
                  }),
                ),
              ),
              example: {
                id: 'sbg-cph1rs3idesc73a2b2mg',
                ownerId: 'tea-cph1rs3idesc73a2b2mg',
                name: 'CI agents',
                region: 'oregon',
                isDefault: false,
                environmentId: null,
                concurrencyLimit: 10,
                createdAt: '2026-07-02T18:30:00Z',
                updatedAt: '2026-07-02T18:30:00Z',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- Another group in the workspace has the specified name.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve sandbox group',
      description: 'Retrieve a sandbox group by ID.',
      operationId: 'retrieve-sandbox-group',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sandbox-groups/:sandboxGroupId',
    describeRoute({
      summary: 'Update sandbox group',
      description:
        "Update a sandbox group's concurrency limit. The response contains the effective limit after applying Render's limit for the workspace.\n",
      operationId: 'update-sandbox-group',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'Sandbox group updated.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `concurrencyLimit` is omitted or below 1.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxGroupId: Paths1sandboxesGetParameters1Schema }),
      ),
    ),
    validator(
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
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials',
    describeRoute({
      summary: 'List sandbox group credentials',
      description:
        'List credentials in the sandbox group, sorted by credential ID. Returns credential settings and metadata. These endpoints do not return secret values, including to admins.\n',
      operationId: 'list-sandbox-group-credentials',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Paths1sandboxGroups1SandboxGroupId1credentialsPostResponses201ContentApplication1jsonSchema,
                  ).check(Schema.isMaxLength(25)),
                ),
              ),
            },
          },
        },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials',
    describeRoute({
      summary: 'Create sandbox group credential',
      description:
        'Configure a credential for injection into matching outbound HTTPS requests from sandboxes in this group. Requires an admin. You assign the credential ID.\n\nEach group supports up to 25 credentials. Current credential settings and secret values have a combined serialized size limit of 200 KiB (204800 bytes). Render retains the current configuration and three distinct prior configurations per credential, with a total storage limit of 1 MiB including version metadata.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      operationId: 'create-sandbox-group-credential',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description: 'The credential configuration was saved.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Paths1sandboxGroups1SandboxGroupId1credentials1CredentialIdParameters1Schema,
                    domain: Schema.String.annotate({
                      description:
                        'The destination hostname to match for credential injection. Must be a public DNS hostname. Render normalizes it to lowercase and matches it exactly. IP addresses, ports, wildcards, and local or internal hostnames are not supported.\n',
                      jsonSchemaExamples: ['api.render.com'],
                    }),
                    version: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1sandboxGroups1SandboxGroupId1credentials1CredentialId1versionsGetResponses200ContentApplication1jsonSchemaItems,
                      ),
                    ),
                    enabled: Schema.Boolean.annotate({
                      description: 'Whether this credential is enabled for injection.',
                    }),
                    methods: Schema.Array(Schema.String).annotate({
                      description:
                        'The HTTP methods to match for credential injection. Supported methods are GET, HEAD, POST, PUT, PATCH, DELETE, and OPTIONS, normalized to uppercase. An empty list matches any method.\n',
                    }),
                    paths: Schema.Array(Schema.String).annotate({
                      description:
                        'The request path patterns to match for credential injection. Each pattern must match the entire absolute path. Use `*` for one nonempty path segment or `**` for one or more segments. Wildcards must occupy whole segments. For example, `/a/*` matches `/a/b`, and `/a/**` also matches `/a/b/c`. Neither matches `/a`. Patterns do not support query strings, fragments, or escaping. Request query strings do not affect matching. An empty list matches any path.\n',
                    }),
                    injection: Schema.suspend(
                      () =>
                        Paths1sandboxGroups1SandboxGroupId1credentialsPostRequestBodyContentApplication1jsonSchemaPropertiesInjection,
                    ),
                  }).annotate({
                    description:
                      'A credential configured for injection into matching outbound HTTPS requests from sandboxes in one sandbox group. Each credential stores its own secret value. These endpoints do not return secret values, including to admins.\n\nCredential injection supports HTTPS requests on port 443. Avoid overlapping credential configurations for the same hostname. Multiple matching credentials are not combined.\n',
                  }),
                ),
              ),
            },
          },
        },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429SandboxCredentialRateLimitOrConflictResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve sandbox group credential',
      description:
        'Retrieve the settings and metadata for a credential in this sandbox group. These endpoints do not return secret values, including to admins.\n',
      operationId: 'retrieve-sandbox-group-credential',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups~1{sandboxGroupId}~1credentials/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Delete sandbox group credential',
      description:
        'Delete a credential from the sandbox group. Requires an admin. Repeated delete requests are accepted, including if the credential is already absent.\n',
      operationId: 'delete-sandbox-group-credential',
      tags: ['Sandboxes'],
      responses: {
        '202': { description: 'The credential deletion was accepted.' },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429SandboxCredentialRateLimitOrConflictResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update sandbox group credential',
      description:
        'Update a credential. Developers can change `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nOmitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. An empty `methods` or `paths` list removes that filter. Providing `value` creates a new version. The combined serialized size of current credential settings and secret values in the group must remain within 200 KiB (204800 bytes).\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      operationId: 'update-sandbox-group-credential',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'The credential configuration was saved.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups~1{sandboxGroupId}~1credentials/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400SandboxGroupBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': {
          description:
            "You do not have permissions for the requested resource. If a scoped API token does not satisfy the endpoint's minimum scope requirements, the response has code insufficient_token_scope and its message lists all minimum required scopes. Broader scopes that include their permissions also satisfy the requirements. Passing this check does not guarantee access to the requested resource or to conditional operations.\n\nChanging `domain` or `value` requires an admin.\n",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429SandboxCredentialRateLimitOrConflictResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    validator(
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
  .get(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions',
    describeRoute({
      summary: 'List sandbox credential versions',
      description:
        'List retained credential versions, newest version ID first. Versions with identical settings and secret values share a fingerprint.\n\nRender retains the current configuration and the three distinct prior configurations most recently active. When an older configuration is removed, all versions that refer to it are also removed. These endpoints do not return secret values.\n',
      operationId: 'list-sandbox-group-credential-versions',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Union([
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
                            'The ID of the credential version. Each new version receives a higher ID, including versions created by a restore.',
                        }),
                      updatedAt: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The timestamp when this credential version was created, in ISO 8601 format.',
                      }),
                      updatedBy: Schema.String.annotate({
                        description:
                          'The ID of the authenticated identity that created this credential version.',
                      }),
                      fingerprint: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate(
                        {
                          description:
                            'A fingerprint of the routing settings, injection settings, and secret value. Matching fingerprints identify equivalent credential configurations within the same sandbox group. Fingerprints cannot be compared across groups.\n',
                        },
                      ),
                      restoredFromVersionId: Schema.optionalKey(
                        Schema.Union([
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
                              'The ID of the credential version restored to create this version. Omitted for versions created by a create or update request.',
                          }),
                      ),
                    }).annotate({
                      description:
                        'Metadata for a credential version. These endpoints do not return secret values.',
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore',
    describeRoute({
      summary: 'Restore sandbox credential configuration',
      description:
        'Restore a retained credential version, including its routing settings, injection settings, and secret value, as a new current version. Requires an admin.\n\nThe new version has a higher ID, records who restored it and when, and identifies the source in `restoredFromVersionId`. Its fingerprint matches the source version. Render retains the current configuration and the three distinct prior configurations most recently active. Removing an older configuration also removes all versions that refer to it.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n\nThese endpoints do not return secret values.\n',
      operationId: 'restore-sandbox-group-credential',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'The credential configuration was saved.',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups~1{sandboxGroupId}~1credentials/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409ConflictResponse,
        '429': _429SandboxCredentialRateLimitOrConflictResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List sandbox builds',
      description: 'List builds in a sandbox group, newest first.',
      operationId: 'list-sandbox-builds',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SandboxBuildWithCursorSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_status`: A requested build status is not supported.\n- `invalid_cursor`: The cursor is malformed.\n- `invalid_limit`: The limit is outside the range 1–100.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create sandbox build',
      description:
        'Start converting an OCI container image into an image that sandboxes can use. New builds run asynchronously. Retrieve the build until its status is `succeeded` or `failed`. After it succeeds, provide its ID as `buildId` when creating a sandbox.\n\nIf the group already has a pending, running, or succeeded build for the same name and image digest, Render returns that build. Retrying a failed build starts a new build.\n',
      operationId: 'create-sandbox-build',
      tags: ['Sandboxes'],
      responses: {
        '201': {
          description:
            'The build was created, or a matching build was returned. Conversion may still be in progress.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Paths1sandboxGroups1SandboxGroupId1builds1BuildIdParameters1Schema,
                    sandboxGroupId: Paths1sandboxesGetParameters1Schema,
                    name: Schema.String.annotate({
                      description:
                        'The name used to select this image when creating a sandbox. Multiple builds can share a name.',
                    }),
                    source: Schema.Struct({
                      repository: Schema.String.annotate({
                        description:
                          'The registry and repository path containing the source image.',
                        jsonSchemaExamples: ['docker.io/library'],
                      }),
                      image: Schema.String.annotate({
                        description: 'The name of the source image.',
                        jsonSchemaExamples: ['python'],
                      }),
                      reference: Schema.String.annotate({
                        description: 'The tag or digest identifying the source image version.',
                        jsonSchemaExamples: ['3.13'],
                      }),
                    }).annotate({ description: 'The source container image used for this build.' }),
                    sourceDigest: Schema.String.annotate({
                      description: 'The digest of the source image converted by this build.',
                      jsonSchemaExamples: ['sha256:c19d4a1...'],
                    }),
                    status: Schema.suspend(
                      () => Paths1sandboxGroups1SandboxGroupId1buildsGetParameters3SchemaItems,
                    ),
                    failureReason: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'A description of why the build failed. Null unless the status is `failed`. May include error text from the image registry. When displaying errors, use `failureCode` to select the main message and show this value as additional detail.\n',
                      }),
                    ),
                    failureCode: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'A machine-readable reason the build failed. Null unless the status is `failed`. See `sandboxBuildFailureCode` for known codes. Treat unrecognized codes as `internal_error`.\n',
                        jsonSchemaExamples: ['image_pull_failed'],
                      }),
                    ),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The timestamp when the sandbox build was created, in ISO 8601 format.',
                    }),
                    finishedAt: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description:
                          'The timestamp when the build succeeded or failed, in ISO 8601 format. Null while the build is pending or running.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'A build that converts a container image into an image that sandboxes can use.',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- The image is invalid or the image registry cannot serve it. The error message explains the problem.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '409': _409SandboxGroupSuspendedResponse,
        '429': {
          description:
            'Rate limit has been surpassed.\n\nRate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` on successful responses so clients can track their remaining quota.\n\nThe group has reached its limit for pending and running builds. The error message includes the limit.\n',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait before retrying the request.',
              schema: { type: 'integer', example: 30 },
            },
            'RateLimit-Limit': {
              description: 'Maximum number of requests allowed in the current window.',
              schema: { type: 'integer', example: 100 },
            },
            'RateLimit-Remaining': {
              description:
                'Number of requests remaining in the current window. `0` when the request rate limit is exceeded; may be nonzero for capacity limits or temporary conflicts.',
              schema: { type: 'integer', example: 0 },
            },
            'RateLimit-Reset': {
              description: 'Seconds until the current rate limit window resets.',
              schema: { type: 'integer', example: 30 },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: { message: 'rate limit exceeded' },
            },
          },
        },
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve sandbox build',
      description: 'Retrieve a build by ID.',
      operationId: 'retrieve-sandbox-build',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandbox-groups~1{sandboxGroupId}~1builds/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400SandboxBuildBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404SandboxBuildNotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Delete sandbox build',
      description:
        'Delete a build of a sandbox image. The build no longer appears in lists and cannot be retrieved or used to create sandboxes, including by image name. Repeated requests to delete the build return HTTP 204.\n',
      operationId: 'delete-sandbox-build',
      tags: ['Sandboxes'],
      responses: {
        '204': { description: 'The build was deleted or was already deleted.' },
        '400': _400SandboxBuildBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404SandboxBuildNotFoundResponse,
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `image_in_use`: Sandboxes that have not terminated or errored, or unexpired snapshots that have not failed, still depend on this build. This includes suspended sandboxes and snapshots of sandboxes restored from earlier snapshots of the build. The error message lists up to 10 dependencies. Terminate the sandboxes and delete the snapshots, or wait for them to expire, before retrying.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List sandbox snapshots',
      description:
        'List snapshots in a sandbox group, newest first. Excludes expired and deleted snapshots.\n',
      operationId: 'list-sandbox-snapshots',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SandboxSnapshotWithCursorSchema)),
              ),
            },
          },
        },
        '400': {
          description:
            'The request is invalid.\n\n- `invalid_sandbox_group_id`: The group ID is malformed.\n- `invalid_owner_id`: The workspace ID is missing or repeated.\n- `invalid_status`: A requested snapshot status is not supported.\n- `invalid_cursor`: The cursor is malformed or unknown.\n- `invalid_limit`: The limit is outside the range 1–100.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve sandbox snapshot',
      description: 'Retrieve a snapshot by ID.',
      operationId: 'retrieve-sandbox-snapshot',
      tags: ['Sandboxes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1sandboxes~1{sandboxId}~1snapshots/post/responses/202/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400SandboxSnapshotBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The requested resource was not found.\n\n- The snapshot is deleted, expired, or belongs to another sandbox group.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId',
    describeRoute({
      summary: 'Delete sandbox snapshot',
      description:
        'Delete a snapshot. Sandboxes created from it are not affected. Returns HTTP 204 if the snapshot is already deleted or expired.\n',
      operationId: 'delete-sandbox-snapshot',
      tags: ['Sandboxes'],
      responses: {
        '204': { description: 'The snapshot was deleted, was already deleted, or has expired.' },
        '400': _400SandboxSnapshotBadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The requested resource was not found.\n\n- The snapshot belongs to another sandbox group.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description:
            'The current state of the resource conflicts with this request.\n\n- `snapshot_creating`: Capture is still in progress.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
