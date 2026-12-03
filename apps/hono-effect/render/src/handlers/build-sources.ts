import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AddUpdateEnvVarInputSchema } from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          projectId: Schema.optionalKey(Schema.String),
          includePreviews: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String,
          name: Schema.String,
          projectId: Schema.optionalKey(Schema.String),
          git: Schema.Struct({
            branch: Schema.optionalKey(Schema.String),
            buildCommand: Schema.optionalKey(Schema.String),
            buildFilter: Schema.optionalKey(
              Schema.suspend(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              ),
            ),
            dockerContext: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              }),
            ),
            dockerfilePath: Schema.optionalKey(Schema.String),
            runtime: Schema.Literals([
              'docker',
              'elixir',
              'go',
              'node',
              'python',
              'ruby',
              'rust',
            ]).annotate({
              description:
                'Build runtime for the build source. Static sites are not supported for build sources.\n',
            }),
            registryCredentialId: Schema.optionalKey(Schema.String),
            region: Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('oregon')))
              .annotate({ description: 'Defaults to "oregon"' }),
            repoUrl: Schema.optionalKey(Schema.String),
            rootDir: Schema.optionalKey(Schema.String),
          }),
          image: Schema.optionalKey(
            Schema.Struct({
              ownerId: Schema.String,
              registryCredentialId: Schema.optionalKey(Schema.String),
              imageUrl: Schema.String,
            }),
          ),
          serviceIds: Schema.optionalKey(Schema.Array(Schema.String)),
          envVars: Schema.optionalKey(
            Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
          ),
          secretFiles: Schema.optionalKey(
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
              ),
            ).annotate({
              description:
                "Secret files for the build source's build. Only valid for `git` sources.\n",
            }),
          ),
          envGroupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildSourceId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          git: Schema.optionalKey(
            Schema.Struct({
              branch: Schema.optionalKey(Schema.String),
              buildCommand: Schema.optionalKey(Schema.String),
              buildFilter: Schema.optionalKey(
                Schema.Struct({
                  paths: Schema.Array(Schema.String),
                  ignoredPaths: Schema.Array(Schema.String),
                }).annotate({
                  description:
                    'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
                }),
              ),
              dockerContext: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
                }),
              ),
              dockerfilePath: Schema.optionalKey(Schema.String),
              runtime: Schema.optionalKey(
                Schema.Literals([
                  'docker',
                  'elixir',
                  'go',
                  'node',
                  'python',
                  'ruby',
                  'rust',
                ]).annotate({
                  description:
                    'Build runtime for the build source. Static sites are not supported for build sources.\n',
                }),
              ),
              registryCredentialId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                }),
              ),
              region: Schema.optionalKey(
                Schema.Literals(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']).annotate({
                  description:
                    'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
                }),
              ),
              repoUrl: Schema.optionalKey(Schema.String),
              rootDir: Schema.optionalKey(Schema.String),
            }),
          ),
          image: Schema.optionalKey(
            Schema.Struct({
              imageUrl: Schema.optionalKey(Schema.String),
              registryCredentialId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                }),
              ),
            }).annotate({
              description:
                "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/builds',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clearCache: Schema.Literals(['clear', 'do_not_clear'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('do_not_clear')))
            .annotate({
              description:
                "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
            }),
          deploy: Schema.optionalKey(
            Schema.Struct({
              serviceScope: Schema.Literals(['autodeploy_only', 'none', 'custom']).annotate({
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              }),
              serviceIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buildId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddUpdateEnvVarInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.suspend(
            () =>
              Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envVarKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
