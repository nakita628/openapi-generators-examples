import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddUpdateEnvVarInputSchema } from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'projectId?': 'string',
        'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources',
    sValidator(
      'json',
      type({
        ownerId: 'string',
        name: 'string',
        'projectId?': 'string',
        'git?': type({
          'branch?': 'string',
          'buildCommand?': 'string',
          'buildFilter?':
            Paths1buildSources1BuildSourceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesGitPropertiesBuildFilter,
          'dockerContext?': type('string').describe(
            'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
          ),
          'dockerfilePath?': 'string',
          runtime: type(
            "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          ).describe(
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          ),
          'registryCredentialId?': 'string',
          'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
            'Defaults to "oregon"',
          ),
          'repoUrl?': 'string',
          'rootDir?': 'string',
        }),
        'image?': type({
          ownerId: 'string',
          'registryCredentialId?': 'string',
          imageUrl: 'string',
        }),
        'serviceIds?': 'string[]',
        'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
        'secretFiles?': type(
          Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
        )
          .array()
          .describe("Secret files for the build source's build. Only valid for `git` sources.\n"),
        'envGroupIds?': type('string[]').describe(
          'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId',
    sValidator('param', type({ buildSourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    sValidator('param', type({ buildSourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    sValidator('param', type({ buildSourceId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': 'string',
        'git?': type({
          'branch?': 'string',
          'buildCommand?': 'string',
          'buildFilter?': type({ paths: 'string[]', ignoredPaths: 'string[]' }).describe(
            'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
          ),
          'dockerContext?': type('string').describe(
            'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
          ),
          'dockerfilePath?': 'string',
          'runtime?': type(
            "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          ).describe(
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          ),
          'registryCredentialId?': type('string').describe(
            'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          ),
          'region?': type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
            'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
          ),
          'repoUrl?': 'string',
          'rootDir?': 'string',
        }),
        'image?': type({
          'imageUrl?': 'string',
          'registryCredentialId?': type('string').describe(
            'Optional reference to the registry credential passed to the image repository to retrieve this image. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          ),
        }).describe(
          "Patch shape for a build source's image identity. Unset fields are left unchanged on the underlying image reference. ownerId is intentionally omitted — a build source's owner is fixed at creation, and changing the image's owner would amount to a different identity.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/builds',
    sValidator(
      'json',
      type({
        'clearCache?': type("'clear' | 'do_not_clear'").describe(
          "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
        ),
        'deploy?': type({
          serviceScope: type("'autodeploy_only' | 'none' | 'custom'").describe(
            'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          ),
          'serviceIds?': type('string[]').describe(
            'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/builds/:buildId',
    sValidator('param', type({ buildId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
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
    sValidator('param', type({ envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', type({ envVarKey: 'string' })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    sValidator('param', type({ envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files',
    sValidator(
      'json',
      type(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', type({ envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', type({ envVarKey: 'string' })),
    sValidator('json', type({ 'content?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    sValidator('param', type({ envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', type({ envGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    sValidator('param', type({ envGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
