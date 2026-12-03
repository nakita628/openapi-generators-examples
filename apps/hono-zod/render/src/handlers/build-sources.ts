import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddUpdateEnvVarInputSchema } from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        projectId: z.string().exactOptional(),
        includePreviews: z.stringbool().default(true).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources',
    sValidator(
      'json',
      z.object({
        ownerId: z.string(),
        name: z.string(),
        projectId: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .lazy(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              )
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              }),
            registryCredentialId: z.string().exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .default('oregon')
              .meta({ description: 'Defaults to "oregon"' })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            ownerId: z.string(),
            registryCredentialId: z.string().exactOptional(),
            imageUrl: z.string(),
          })
          .exactOptional(),
        serviceIds: z.array(z.string()).exactOptional(),
        envVars:
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema.exactOptional(),
        secretFiles: z
          .array(
            z.lazy(
              () =>
                Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
            ),
          )
          .meta({
            description:
              "Secret files for the build source's build. Only valid for `git` sources.\n",
          })
          .exactOptional(),
        envGroupIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId',
    sValidator('param', z.object({ buildSourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    sValidator('param', z.object({ buildSourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    sValidator('param', z.object({ buildSourceId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        git: z
          .object({
            branch: z.string().exactOptional(),
            buildCommand: z.string().exactOptional(),
            buildFilter: z
              .object({ paths: z.array(z.string()), ignoredPaths: z.array(z.string()) })
              .meta({
                description:
                  'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
              })
              .exactOptional(),
            dockerContext: z
              .string()
              .meta({
                description:
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
              })
              .exactOptional(),
            dockerfilePath: z.string().exactOptional(),
            runtime: z
              .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
              .meta({
                description:
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
              })
              .exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
            region: z
              .enum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'])
              .meta({
                description:
                  'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
              })
              .exactOptional(),
            repoUrl: z.string().exactOptional(),
            rootDir: z.string().exactOptional(),
          })
          .exactOptional(),
        image: z
          .object({
            imageUrl: z.string().exactOptional(),
            registryCredentialId: z
              .string()
              .meta({
                description:
                  'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/builds',
    sValidator(
      'json',
      z.object({
        clearCache: z
          .enum(['clear', 'do_not_clear'])
          .default('do_not_clear')
          .meta({
            description:
              "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
          })
          .exactOptional(),
        deploy: z
          .object({
            serviceScope: z
              .enum(['autodeploy_only', 'none', 'custom'])
              .meta({
                description:
                  'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              }),
            serviceIds: z
              .array(z.string())
              .meta({
                description:
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    sValidator('param', z.object({ buildId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars',
    sValidator('json', Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files',
    sValidator(
      'json',
      z.array(
        z.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    sValidator('json', z.object({ content: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
