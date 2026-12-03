import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
} from '../components'

const t = initTRPC.create()

export const buildSourcesRouter = t.router({
  getBuildSources: t.procedure
    .input(
      type({
        'name?': 'string[]',
        'ownerId?': 'string[]',
        'projectId?': 'string',
        'includePreviews?': 'boolean',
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
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(
      type(
        type({
          buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
          cursor: 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSources: t.procedure
    .input(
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
    )
    .output(
      type({
        id: Paths1buildSources1BuildSourceIdParameters0Schema,
        name: 'string',
        ownerId: type('string').describe('ID of the workspace this build source belongs to.'),
        'projectId?': type('string').describe(
          'ID of the project this build source is scoped to, if any.',
        ),
        'git?':
          Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit.describe(
            'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
          ),
        'image?':
          Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage.describe(
            'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
          ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        serviceLinks: type(type({ id: 'string', name: 'string' }))
          .array()
          .describe('Services currently linked to this build source.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceId: t.procedure
    .input(type({ buildSourceId: 'string' }))
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceId: t.procedure
    .input(type({ buildSourceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBuildSourcesBuildSourceId: t.procedure
    .input(
      type({
        buildSourceId: 'string',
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
    )
    .output(Paths1buildSourcesPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(
      type(
        type({
          build:
            Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
          cursor: 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdBuilds: t.procedure
    .input(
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
    )
    .output(
      type(
        Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
      ).and(
        type({
          deploys: type(type({ serviceId: 'string', deployId: 'string' }))
            .array()
            .describe('The deploys that the build started, one for each service.'),
          skippedServices: type(
            type({
              serviceId: 'string',
              reason: type("'suspended' | 'deploys_shut_off'").describe(
                "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
              ),
            }),
          )
            .array()
            .describe(
              'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdBuildsBuildId: t.procedure
    .input(type({ buildId: 'string' }))
    .output(
      type({
        id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
        buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
        'buildRun?': type({
          id: 'string',
          'status?': "'created' | 'inProgress' | 'succeeded' | 'failed' | 'canceled' | 'unknown'",
          'buildStartedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'buildFinishedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'runtime?': "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust'",
          'commitId?': 'string',
          'commitUrl?': 'string',
        }).describe(
          'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        ),
        'image?': type({
          'imageVersionId?': 'string',
          'SHA?': 'string',
          'ref?': 'string',
          'imageUrl?': 'string',
          'registryCredentialId?': 'string',
        }).describe(
          'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
        ),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'assetsDeletedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(EnvVarWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVars: t.procedure
    .input(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema)
    .output(type(EnvVarWithCursorSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string' }))
    .output(EnvVarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string', body: AddUpdateEnvVarInputSchema }))
    .output(EnvVarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(SecretFileWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFiles: t.procedure
    .input(
      type(
        Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ).array(),
    )
    .output(type(SecretFileWithCursorSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string' }))
    .output(SecretFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string', 'content?': 'string' }))
    .output(SecretFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey: t.procedure
    .input(type({ envVarKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(type({ envGroupId: 'string' }))
    .output(EnvGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId: t.procedure
    .input(type({ envGroupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
