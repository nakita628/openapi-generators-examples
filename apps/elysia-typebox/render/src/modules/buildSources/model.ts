import { t, type UnwrapSchema } from 'elysia'
import { EnvVarWithCursorSchema, SecretFileWithCursorSchema } from '../../components/schemas'

export const BuildSourcesModel = {
  listBuildSourcesQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    ownerId: t.Optional(t.Array(t.String())),
    projectId: t.Optional(t.String()),
    includePreviews: t.Optional(t.Boolean({ default: true })),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listBuildSourcesResponse200: t.Array(t.Object({ buildSource: t.Unknown(), cursor: t.String() })),
  createBuildSourceBody: t.Object({
    ownerId: t.String(),
    name: t.String(),
    projectId: t.Optional(t.String()),
    git: t.Optional(
      t.Object({
        branch: t.Optional(t.String()),
        buildCommand: t.Optional(t.String()),
        buildFilter: t.Optional(t.Unknown()),
        dockerContext: t.Optional(
          t.String({
            description:
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime. Defaults to ".".\n',
          }),
        ),
        dockerfilePath: t.Optional(t.String()),
        runtime: t.UnionEnum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'], {
          description:
            'Build runtime for the build source. Static sites are not supported for build sources.\n',
          default: undefined,
        }),
        registryCredentialId: t.Optional(t.String()),
        region: t.Optional(
          t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
            description: 'Defaults to "oregon"',
            default: 'oregon',
          }),
        ),
        repoUrl: t.Optional(t.String()),
        rootDir: t.Optional(t.String()),
      }),
    ),
    image: t.Optional(
      t.Object({
        ownerId: t.String(),
        registryCredentialId: t.Optional(t.String()),
        imageUrl: t.String(),
      }),
    ),
    serviceIds: t.Optional(t.Array(t.String())),
    envVars: t.Optional(t.Unknown()),
    secretFiles: t.Optional(
      t.Array(t.Unknown(), {
        description: "Secret files for the build source's build. Only valid for `git` sources.\n",
      }),
    ),
    envGroupIds: t.Optional(
      t.Array(t.String(), {
        description:
          'IDs of env groups to link to the build source. Only valid for `git` sources; env groups must belong to the same workspace and must not be scoped to an environment.\n',
      }),
    ),
  }),
  createBuildSourceResponse201: t.Object({
    id: t.Unknown(),
    name: t.String(),
    ownerId: t.String({ description: 'ID of the workspace this build source belongs to.' }),
    projectId: t.Optional(
      t.String({ description: 'ID of the project this build source is scoped to, if any.' }),
    ),
    git: t.Optional(t.Unknown()),
    image: t.Optional(t.Unknown()),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    serviceLinks: t.Array(t.Object({ id: t.String(), name: t.String() }), {
      description: 'Services currently linked to this build source.',
    }),
  }),
  getBuildSourceParams: t.Object({ buildSourceId: t.String() }),
  getBuildSourceResponse200: t.Unknown(),
  deleteBuildSourceParams: t.Object({ buildSourceId: t.String() }),
  updateBuildSourceParams: t.Object({ buildSourceId: t.String() }),
  updateBuildSourceBody: t.Object({
    name: t.Optional(t.String()),
    git: t.Optional(
      t.Object({
        branch: t.Optional(t.String()),
        buildCommand: t.Optional(t.String()),
        buildFilter: t.Optional(
          t.Object(
            { paths: t.Array(t.String()), ignoredPaths: t.Array(t.String()) },
            {
              description:
                'Glob patterns matched against files changed by a commit. When set, a commit only triggers a build when at least one changed file matches `paths` and none match `ignoredPaths`. Useful for monorepos where a single repo backs many services.\n',
            },
          ),
        ),
        dockerContext: t.Optional(
          t.String({
            description:
              'Directory passed to `docker build` as the build context, relative to the repository root. Only valid for the `docker` runtime.\n',
          }),
        ),
        dockerfilePath: t.Optional(t.String()),
        runtime: t.Optional(
          t.UnionEnum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'], {
            description:
              'Build runtime for the build source. Static sites are not supported for build sources.\n',
            default: undefined,
          }),
        ),
        registryCredentialId: t.Optional(
          t.String({
            description:
              'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.\n',
          }),
        ),
        region: t.Optional(
          t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
            description:
              'Region for the build. Honored only when this PATCH performs an image→build transition; rejected on a pure build patch (the cluster is pinned for an existing build), and must match the prior build region when switching back to build after time as an external image. Defaults to "oregon" for first-time builds.\n',
            default: undefined,
          }),
        ),
        repoUrl: t.Optional(t.String()),
        rootDir: t.Optional(t.String()),
      }),
    ),
    image: t.Optional(
      t.Object(
        {
          imageUrl: t.Optional(t.String()),
          registryCredentialId: t.Optional(
            t.String({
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
  updateBuildSourceResponse200: t.Unknown(),
  listBuildsInBuildSourceQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listBuildsInBuildSourceResponse200: t.Array(t.Object({ build: t.Unknown(), cursor: t.String() })),
  triggerBuildSourceBuildBody: t.Object({
    clearCache: t.Optional(
      t.UnionEnum(['clear', 'do_not_clear'], {
        description:
          "If `clear`, Render clears the build source's build cache before building. This can be useful if you're experiencing issues with your build.",
        default: 'do_not_clear',
      }),
    ),
    deploy: t.Optional(
      t.Object({
        serviceScope: t.UnionEnum(['autodeploy_only', 'none', 'custom'], {
          description:
            'Which linked services the build deploys to:\n\n- `autodeploy_only`: every linked service with autodeploy on, including services set to deploy after CI checks pass. Services with autodeploy off do not get a deploy.\n- `none`: no services. The build runs and deploys nothing.\n- `custom`: the linked services in `serviceIds`, regardless of their autodeploy setting.\n',
          default: undefined,
        }),
        serviceIds: t.Optional(
          t.Array(t.String(), {
            description:
              'IDs of the linked services to deploy to. Required when `serviceScope` is `custom`, and not allowed with the other scopes. You must be authorized to trigger a deploy for each service that you include in this list.\n',
          }),
        ),
      }),
    ),
  }),
  triggerBuildSourceBuildResponse201: t.Intersect([
    t.Unknown(),
    t.Object({
      deploys: t.Array(t.Object({ serviceId: t.String(), deployId: t.String() }), {
        description: 'The deploys that the build started, one for each service.',
      }),
      skippedServices: t.Array(
        t.Object({
          serviceId: t.String(),
          reason: t.UnionEnum(['suspended', 'deploys_shut_off'], {
            description:
              "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
            default: undefined,
          }),
        }),
        {
          description:
            'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
        },
      ),
    }),
  ]),
  retrieveBuildSourceBuildParams: t.Object({ buildId: t.String() }),
  retrieveBuildSourceBuildResponse200: t.Object({
    id: t.Unknown(),
    buildSourceId: t.Unknown(),
    buildRun: t.Optional(
      t.Object(
        {
          id: t.String(),
          status: t.Optional(
            t.UnionEnum(['created', 'inProgress', 'succeeded', 'failed', 'canceled', 'unknown'], {
              default: undefined,
            }),
          ),
          buildStartedAt: t.Optional(t.Date()),
          buildFinishedAt: t.Optional(t.Date()),
          runtime: t.Optional(
            t.UnionEnum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'], {
              default: undefined,
            }),
          ),
          commitId: t.Optional(t.String()),
          commitUrl: t.Optional(t.String()),
        },
        {
          description:
            'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
        },
      ),
    ),
    image: t.Optional(
      t.Object(
        {
          imageVersionId: t.Optional(t.String()),
          SHA: t.Optional(t.String()),
          ref: t.Optional(t.String()),
          imageUrl: t.Optional(t.String()),
          registryCredentialId: t.Optional(t.String()),
        },
        {
          description:
            'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
        },
      ),
    ),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    assetsDeletedAt: t.Optional(t.Date()),
  }),
  getEnvVarsForBuildSourceQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  getEnvVarsForBuildSourceResponse200: t.Array(EnvVarWithCursorSchema),
  updateEnvVarsForBuildSourceBody: t.Unknown(),
  updateEnvVarsForBuildSourceResponse200: t.Array(EnvVarWithCursorSchema),
  retrieveBuildSourceEnvVarParams: t.Object({ envVarKey: t.String() }),
  updateBuildSourceEnvVarParams: t.Object({ envVarKey: t.String() }),
  deleteBuildSourceEnvVarParams: t.Object({ envVarKey: t.String() }),
  listSecretFilesForBuildSourceQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listSecretFilesForBuildSourceResponse200: t.Array(SecretFileWithCursorSchema),
  updateSecretFilesForBuildSourceBody: t.Array(t.Unknown()),
  updateSecretFilesForBuildSourceResponse200: t.Array(SecretFileWithCursorSchema),
  retrieveBuildSourceSecretFileParams: t.Object({ envVarKey: t.String() }),
  addOrUpdateBuildSourceSecretFileParams: t.Object({ envVarKey: t.String() }),
  addOrUpdateBuildSourceSecretFileBody: t.Object({ content: t.Optional(t.String()) }),
  deleteBuildSourceSecretFileParams: t.Object({ envVarKey: t.String() }),
  linkEnvGroupToBuildSourceParams: t.Object({ envGroupId: t.String() }),
  unlinkEnvGroupFromBuildSourceParams: t.Object({ envGroupId: t.String() }),
} as const

export type BuildSourcesModel = {
  [k in keyof typeof BuildSourcesModel]: UnwrapSchema<(typeof BuildSourcesModel)[k]>
}
