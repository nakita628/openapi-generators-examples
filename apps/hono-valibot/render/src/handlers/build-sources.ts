import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddUpdateEnvVarInputSchema } from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        projectId: v.optional(v.string()),
        includePreviews: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources',
    sValidator(
      'json',
      v.object({
        ownerId: v.string(),
        name: v.string(),
        projectId: v.optional(v.string()),
        git: v.optional(
          v.object({
            branch: v.optional(v.string()),
            buildCommand: v.optional(v.string()),
            buildFilter: v.optional(
              v.lazy(
                () =>
                  Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
              ),
            ),
            dockerContext: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
                ),
              ),
            ),
            dockerfilePath: v.optional(v.string()),
            runtime: v.pipe(
              v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
              v.description(
                'Build runtime for the build source. Static sites are not supported for build sources.\n',
              ),
            ),
            registryCredentialId: v.optional(v.string()),
            region: v.pipe(
              v.optional(
                v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
                'oregon',
              ),
              v.description('Defaults to "oregon"'),
            ),
            repoUrl: v.optional(v.string()),
            rootDir: v.optional(v.string()),
          }),
        ),
        image: v.optional(
          v.object({
            ownerId: v.string(),
            registryCredentialId: v.optional(v.string()),
            imageUrl: v.string(),
          }),
        ),
        serviceIds: v.optional(v.array(v.string())),
        envVars: v.optional(
          Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        ),
        secretFiles: v.optional(
          v.pipe(
            v.array(
              v.lazy(
                () =>
                  Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
              ),
            ),
            v.description(
              "Secret files for the build source's build. Only valid for `git` sources.\n",
            ),
          ),
        ),
        envGroupIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId',
    sValidator('param', v.object({ buildSourceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    sValidator('param', v.object({ buildSourceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    sValidator('param', v.object({ buildSourceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          git: v.partial(
            v.object({
              branch: v.string(),
              buildCommand: v.string(),
              buildFilter: v.pipe(
                v.object({ paths: v.array(v.string()), ignoredPaths: v.array(v.string()) }),
                v.description(
                  'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
                ),
              ),
              dockerContext: v.pipe(
                v.string(),
                v.description(
                  'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
                ),
              ),
              dockerfilePath: v.string(),
              runtime: v.pipe(
                v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust']),
                v.description(
                  'Build runtime for the build source. Static sites are not supported for build sources.\n',
                ),
              ),
              registryCredentialId: v.pipe(
                v.string(),
                v.description(
                  'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                ),
              ),
              region: v.pipe(
                v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']),
                v.description(
                  'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
                ),
              ),
              repoUrl: v.string(),
              rootDir: v.string(),
            }),
          ),
          image: v.pipe(
            v.partial(
              v.object({
                imageUrl: v.string(),
                registryCredentialId: v.pipe(
                  v.string(),
                  v.description(
                    'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
                  ),
                ),
              }),
            ),
            v.description(
              "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
            ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/builds',
    sValidator(
      'json',
      v.object({
        clearCache: v.pipe(
          v.optional(v.picklist(['clear', 'do_not_clear']), 'do_not_clear'),
          v.description(
            "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
          ),
        ),
        deploy: v.optional(
          v.object({
            serviceScope: v.pipe(
              v.picklist(['autodeploy_only', 'none', 'custom']),
              v.description(
                'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
              ),
            ),
            serviceIds: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    sValidator('param', v.object({ buildId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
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
    sValidator('param', v.object({ envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', v.object({ envVarKey: v.string() })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', v.object({ envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files',
    sValidator(
      'json',
      v.array(
        v.lazy(
          () =>
            Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', v.object({ envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', v.object({ envVarKey: v.string() })),
    sValidator('json', v.partial(v.object({ content: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', v.object({ envVarKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', v.object({ envGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', v.object({ envGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
