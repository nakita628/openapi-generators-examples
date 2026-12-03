import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddUpdateEnvVarInputSchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  EnvGroupSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const buildSourcesHandler = new Hono()
  .get(
    '/build-sources',
    describeRoute({
      summary: 'List build sources',
      description:
        'List build sources matching the provided filters. If `ownerId` is\nomitted, returns build sources across every workspace you can view.\n',
      operationId: 'list-build-sources',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    buildSource: Paths1buildSourcesPostResponses201ContentApplication1jsonSchema,
                    cursor: z.string(),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Create a build source',
      description:
        'Create a build source that can be linked to one or more\nservices in the same workspace.\n\nExactly one of `git` or `image` must be set:\n- `git`: the build source is git-backed. The code is built in\n   the requested `region` (defaults to `oregon`).\n- `image`: the build source is image-backed. It points at an\n  existing image in an external registry; no build is performed.\n\n`envVars`, `secretFiles`, and `envGroupIds` set the build-time\nenvironment and are only valid for `git` sources; the request fails\nif any are provided with `image`.\n',
      operationId: 'create-build-source',
      tags: ['Build Sources'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: Paths1buildSources1BuildSourceIdParameters0Schema,
                  name: z.string(),
                  ownerId: z
                    .string()
                    .meta({ description: 'ID of the workspace this build source belongs to.' }),
                  projectId: z
                    .string()
                    .meta({
                      description: 'ID of the project this build source is scoped to, if any.',
                    })
                    .exactOptional(),
                  git: z
                    .lazy(
                      () =>
                        Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesGit,
                    )
                    .meta({
                      description:
                        'Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
                    })
                    .exactOptional(),
                  image: z
                    .lazy(
                      () =>
                        Paths1buildSourcesPostRequestBodyContentApplication1jsonSchemaPropertiesImage,
                    )
                    .meta({
                      description:
                        'Present when the build source is currently image-based. Mutually exclusive with `git`.\n',
                    })
                    .exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }),
                  updatedAt: z.iso.datetime({ offset: true }),
                  serviceLinks: z
                    .array(z.object({ id: z.string(), name: z.string() }))
                    .meta({ description: 'Services currently linked to this build source.' }),
                }),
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
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve a build source',
      description: 'Retrieve a shared build source by ID\n',
      operationId: 'get-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1build-sources/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ buildSourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId',
    describeRoute({
      summary: 'Delete a build source',
      description: 'Delete the build source with the provided ID.\n',
      operationId: 'delete-build-source',
      tags: ['Build Sources'],
      responses: {
        '204': { description: 'Build source deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ buildSourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/build-sources/:buildSourceId',
    describeRoute({
      summary: 'Update a build source',
      description:
        "Update a shared build source. Each top-level field is a true patch,\nunset fields are left unchanged.\n\nSupplying `git` or `image` can change the build source's\nunderlying identity:\n- `image` on a git-backed build source switches it to image-backed\n- `git` on an image-backed build source switches it to git-backed\n- `git` on a build source that's already git-backed is a pure\n  patch onto the existing config\n",
      operationId: 'update-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1build-sources/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ buildSourceId: z.string() })),
    validator(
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
    describeRoute({
      summary: 'List builds in a build source',
      description:
        "List builds in a build source, newest first. Pass the last item's\n`cursor` as the `cursor` parameter to fetch the next page.\n",
      operationId: 'list-builds-in-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    build:
                      Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
                    cursor: z.string(),
                  }),
                ),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Trigger a build',
      description:
        'Start a new build of the build source at the current HEAD of its\nbranch, even if an up-to-date build already exists.\n\nBy default, all services linked to the build source with autodeploy enabled\nwill be deployed. Use `deploy.serviceScope` to override this and choose specific\nlinked services.\n\nUpdating a build source or its build-time environment (env vars,\nsecret files, env groups) with the REST API does not build it. Call\nthis endpoint after those changes to build them.\n\nOnly `git` build sources can be built.\n',
      operationId: 'trigger-build-source-build',
      tags: ['Build Sources'],
      responses: {
        '201': {
          description: 'Build started',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  Paths1buildSources1BuildSourceId1builds1BuildIdGetResponses200ContentApplication1jsonSchema,
                  z.object({
                    deploys: z
                      .array(z.object({ serviceId: z.string(), deployId: z.string() }))
                      .meta({
                        description: 'The deploys that the build started, one for each service.',
                      }),
                    skippedServices: z
                      .array(
                        z.object({
                          serviceId: z.string(),
                          reason: z
                            .enum(['suspended', 'deploys_shut_off'])
                            .meta({
                              description:
                                "Why the service did not get a deploy:\n\n- `suspended`: the service is suspended.\n- `deploys_shut_off`: Render has temporarily paused deploys for the service's plan tier.\n",
                            }),
                        }),
                      )
                      .meta({
                        description:
                          'Services in `deploy.serviceScope` that did not get a deploy, with the reason for each. The build still runs for the other services. For `autodeploy_only`, suspended services are not listed.\n',
                      }),
                  }),
                ),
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
    describeRoute({
      summary: 'Retrieve a build',
      description: 'Retrieve a build of a build source, including its status.\n',
      operationId: 'retrieve-build-source-build',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: Paths1buildSources1BuildSourceId1builds1BuildIdParameters1Schema,
                  buildSourceId: Paths1buildSources1BuildSourceIdParameters0Schema,
                  buildRun: z
                    .object({
                      id: z.string(),
                      status: z
                        .enum([
                          'created',
                          'inProgress',
                          'succeeded',
                          'failed',
                          'canceled',
                          'unknown',
                        ])
                        .exactOptional(),
                      buildStartedAt: z.iso.datetime({ offset: true }).exactOptional(),
                      buildFinishedAt: z.iso.datetime({ offset: true }).exactOptional(),
                      runtime: z
                        .enum(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust'])
                        .exactOptional(),
                      commitId: z.string().exactOptional(),
                      commitUrl: z.string().exactOptional(),
                    })
                    .meta({
                      description:
                        'The Render build run that produced this build. Present when the build source is currently build-based. Mutually exclusive with `image`.\n',
                    })
                    .exactOptional(),
                  image: z
                    .object({
                      imageVersionId: z.string().exactOptional(),
                      SHA: z.string().exactOptional(),
                      ref: z.string().exactOptional(),
                      imageUrl: z.string().exactOptional(),
                      registryCredentialId: z.string().exactOptional(),
                    })
                    .meta({
                      description:
                        'Present when the build source is currently image-based. Mutually exclusive with `buildRun`.\n',
                    })
                    .exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }),
                  updatedAt: z.iso.datetime({ offset: true }),
                  assetsDeletedAt: z.iso.datetime({ offset: true }).exactOptional(),
                }),
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ buildId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars',
    describeRoute({
      summary: 'List environment variables',
      description: 'List all environment variables for the build source with the provided ID.\n',
      operationId: 'get-env-vars-for-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(EnvVarWithCursorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a build source with the provided list of environment variables.',
      operationId: 'update-env-vars-for-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(EnvVarWithCursorSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'retrieve-build-source-env-var',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'update-build-source-env-var',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    validator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Delete environment variable',
      description:
        'Delete a particular environment variable from a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'delete-build-source-env-var',
      tags: ['Build Sources'],
      responses: {
        '204': { description: 'Environment variable deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/build-sources/:buildSourceId/secret-files',
    describeRoute({
      summary: 'List secret files',
      description: 'List all secret files for the build source with the provided ID.\n',
      operationId: 'list-secret-files-for-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(SecretFileWithCursorSchema)) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update secret files',
      description:
        "Replace all secret files for a build source with the provided list of secret files.\n\n**Any of the build source's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n",
      operationId: 'update-secret-files-for-build-source',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(SecretFileWithCursorSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'retrieve-build-source-secret-file',
      tags: ['Build Sources'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SecretFileSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    describeRoute({
      summary: 'Add or update secret file',
      description:
        'Add or update a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'add-or-update-build-source-secret-file',
      tags: ['Build Sources'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(SecretFileSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    validator('json', z.object({ content: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/secret-files/:envVarKey',
    describeRoute({
      summary: 'Delete secret file',
      description:
        'Delete a particular secret file from a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'delete-build-source-secret-file',
      tags: ['Build Sources'],
      responses: {
        '204': { description: 'Secret file deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    describeRoute({
      operationId: 'link-env-group-to-build-source',
      tags: ['Build Sources'],
      summary: 'Link environment group',
      description:
        'Link a particular environment group to a particular build source.\n\nThe build source will have access to the environment variables and secret files in the group at build time.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvGroupSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/build-sources/:buildSourceId/env-groups/:envGroupId',
    describeRoute({
      operationId: 'unlink-env-group-from-build-source',
      tags: ['Build Sources'],
      summary: 'Unlink environment group',
      description:
        'Unlink a particular environment group from a particular build source.\n\nThe build source will lose access to the environment variables and secret files in the group.\n',
      responses: {
        '204': { description: 'environment group unlinked from build source' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
