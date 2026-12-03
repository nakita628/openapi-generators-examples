import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AddUpdateEnvVarInputSchema } from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.Array(Type.String())),
        ownerId: Type.Optional(Type.Array(Type.String())),
        projectId: Type.Optional(Type.String()),
        includePreviews: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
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
  .post(
    '/build-sources',
    tbValidator(
      'json',
      Type.Object({
        ownerId: Type.String(),
        name: Type.String(),
        projectId: Type.Optional(Type.String()),
        git: Type.Optional(
          Type.Object({
            branch: Type.Optional(Type.String()),
            buildCommand: Type.Optional(Type.String()),
            buildFilter: Type.Optional(
              Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
            ),
            dockerContext: Type.Optional(
              Type.String({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              }),
            ),
            dockerfilePath: Type.Optional(Type.String()),
            runtime: Type.Union(
              [
                Type.Literal('docker'),
                Type.Literal('elixir'),
                Type.Literal('go'),
                Type.Literal('node'),
                Type.Literal('python'),
                Type.Literal('ruby'),
                Type.Literal('rust'),
              ],
              {
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              },
            ),
            registryCredentialId: Type.Optional(Type.String()),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('frankfurt'),
                  Type.Literal('oregon'),
                  Type.Literal('ohio'),
                  Type.Literal('singapore'),
                  Type.Literal('virginia'),
                ],
                { description: 'Defaults to "oregon"', default: 'oregon' },
              ),
            ),
            repoUrl: Type.Optional(Type.String()),
            rootDir: Type.Optional(Type.String()),
          }),
        ),
        image: Type.Optional(
          Type.Object({
            ownerId: Type.String(),
            registryCredentialId: Type.Optional(Type.String()),
            imageUrl: Type.String(),
          }),
        ),
        serviceIds: Type.Optional(Type.Array(Type.String())),
        envVars: Type.Optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
        secretFiles: Type.Optional(
          Type.Array(
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
            {
              description:
                "Secret files for the build source's build. Only valid for `git` sources.\n",
            },
          ),
        ),
        envGroupIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId',
    tbValidator('param', Type.Object({ buildSourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    tbValidator('param', Type.Object({ buildSourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    tbValidator('param', Type.Object({ buildSourceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        git: Type.Optional(
          Type.Object({
            branch: Type.Optional(Type.String()),
            buildCommand: Type.Optional(Type.String()),
            buildFilter: Type.Optional(
              Type.Object(
                { paths: Type.Array(Type.String()), ignoredPaths: Type.Array(Type.String()) },
                {
                  description:
                    'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
                },
              ),
            ),
            dockerContext: Type.Optional(
              Type.String({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
              }),
            ),
            dockerfilePath: Type.Optional(Type.String()),
            runtime: Type.Optional(
              Type.Union(
                [
                  Type.Literal('docker'),
                  Type.Literal('elixir'),
                  Type.Literal('go'),
                  Type.Literal('node'),
                  Type.Literal('python'),
                  Type.Literal('ruby'),
                  Type.Literal('rust'),
                ],
                {
                  description:
                    'Build runtime for the build source. Static sites are not supported for build sources.\n',
                },
              ),
            ),
            registryCredentialId: Type.Optional(
              Type.String({
                description:
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              }),
            ),
            region: Type.Optional(
              Type.Union(
                [
                  Type.Literal('frankfurt'),
                  Type.Literal('oregon'),
                  Type.Literal('ohio'),
                  Type.Literal('singapore'),
                  Type.Literal('virginia'),
                ],
                {
                  description:
                    'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
                },
              ),
            ),
            repoUrl: Type.Optional(Type.String()),
            rootDir: Type.Optional(Type.String()),
          }),
        ),
        image: Type.Optional(
          Type.Object(
            {
              imageUrl: Type.Optional(Type.String()),
              registryCredentialId: Type.Optional(
                Type.String({
                  description:
                    'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                }),
              ),
            },
            {
              description:
                "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds',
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
  .post(
    '/build-sources/:buildSourceId/builds',
    tbValidator(
      'json',
      Type.Object({
        clearCache: Type.Optional(
          Type.Union([Type.Literal('clear'), Type.Literal('do_not_clear')], {
            description:
              "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
            default: 'do_not_clear',
          }),
        ),
        deploy: Type.Optional(
          Type.Object({
            serviceScope: Type.Union(
              [Type.Literal('autodeploy_only'), Type.Literal('none'), Type.Literal('custom')],
              {
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              },
            ),
            serviceIds: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    tbValidator('param', Type.Object({ buildId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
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
  .put(
    '/build-sources/:buildSourceId/env-vars',
    tbValidator(
      'json',
      Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    tbValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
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
  .put(
    '/build-sources/:buildSourceId/secret-files',
    tbValidator(
      'json',
      Type.Array(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    tbValidator('json', Type.Object({ content: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    tbValidator('param', Type.Object({ envVarKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    tbValidator('param', Type.Object({ envGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    tbValidator('param', Type.Object({ envGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
