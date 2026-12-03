import { Elysia, t } from 'elysia'
import {
  AddUpdateEnvVarInputSchema,
  CursorSchema,
  EnvGroupSchema,
  EnvGroupLinkSchema,
  EnvGroupMetaSchema,
  EnvVarSchema,
  EnvVarGenerateValueSchema,
  EnvVarValueSchema,
  EnvVarWithCursorSchema,
  ErrorSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
  ServiceTypeShortSchema,
} from '../../components/schemas'
import { BuildSourcesModel } from './model'

export const buildSources = new Elysia()
  .model({
    AddUpdateEnvVarInput: AddUpdateEnvVarInputSchema,
    Cursor: CursorSchema,
    EnvGroup: EnvGroupSchema,
    EnvGroupLink: EnvGroupLinkSchema,
    EnvGroupMeta: EnvGroupMetaSchema,
    EnvVar: EnvVarSchema,
    EnvVarGenerateValue: EnvVarGenerateValueSchema,
    EnvVarValue: EnvVarValueSchema,
    EnvVarWithCursor: EnvVarWithCursorSchema,
    Error: ErrorSchema,
    SecretFile: SecretFileSchema,
    SecretFileWithCursor: SecretFileWithCursorSchema,
    ServiceTypeShort: ServiceTypeShortSchema,
  })
  .get('/build-sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: BuildSourcesModel.listBuildSourcesQuery,
    response: {
      200: BuildSourcesModel.listBuildSourcesResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'List build sources',
      description:
        'List build sources matching the provided filters. If `ownerId` is\nomitted, returns build sources across every workspace you can view.\n',
      operationId: 'list-build-sources',
    },
  })
  .post('/build-sources', ({ body }) => { throw new Error('Not implemented') }, {
    body: BuildSourcesModel.createBuildSourceBody,
    response: {
      201: BuildSourcesModel.createBuildSourceResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Create a build source',
      description:
        'Create a build source that can be linked to one or more\nservices in the same workspace.\n\nExactly one of `git` or `image` must be set:\n- `git`: the build source is git-backed. The code is built in\n   the requested `region` (defaults to `oregon`).\n- `image`: the build source is image-backed. It points at an\n  existing image in an external registry; no build is performed.\n\n`envVars`, `secretFiles`, and `envGroupIds` set the build-time\nenvironment and are only valid for `git` sources; the request fails\nif any are provided with `image`.\n',
      operationId: 'create-build-source',
    },
  })
  .get('/build-sources/:buildSourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.getBuildSourceParams,
    response: {
      200: BuildSourcesModel.getBuildSourceResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Retrieve a build source',
      description: 'Retrieve a shared build source by ID\n',
      operationId: 'get-build-source',
    },
  })
  .delete('/build-sources/:buildSourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.deleteBuildSourceParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Delete a build source',
      description: 'Delete the build source with the provided ID.\n',
      operationId: 'delete-build-source',
    },
  })
  .patch('/build-sources/:buildSourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.updateBuildSourceParams,
    body: BuildSourcesModel.updateBuildSourceBody,
    response: {
      200: BuildSourcesModel.updateBuildSourceResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Update a build source',
      description:
        "Update a shared build source. Each top-level field is a true patch,\nunset fields are left unchanged.\n\nSupplying `git` or `image` can change the build source's\nunderlying identity:\n- `image` on a git-backed build source switches it to image-backed\n- `git` on an image-backed build source switches it to git-backed\n- `git` on a build source that's already git-backed is a pure\n  patch onto the existing config\n",
      operationId: 'update-build-source',
    },
  })
  .get('/build-sources/:buildSourceId/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: BuildSourcesModel.listBuildsInBuildSourceQuery,
    response: {
      200: BuildSourcesModel.listBuildsInBuildSourceResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'List builds in a build source',
      description:
        "List builds in a build source, newest first. Pass the last item's\n`cursor` as the `cursor` parameter to fetch the next page.\n",
      operationId: 'list-builds-in-build-source',
    },
  })
  .post('/build-sources/:buildSourceId/builds', ({ body }) => { throw new Error('Not implemented') }, {
    body: BuildSourcesModel.triggerBuildSourceBuildBody,
    response: {
      201: BuildSourcesModel.triggerBuildSourceBuildResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Trigger a build',
      description:
        'Start a new build of the build source at the current HEAD of its\nbranch, even if an up-to-date build already exists.\n\nBy default, all services linked to the build source with autodeploy enabled\nwill be deployed. Use `deploy.serviceScope` to override this and choose specific\nlinked services.\n\nUpdating a build source or its build-time environment (env vars,\nsecret files, env groups) with the REST API does not build it. Call\nthis endpoint after those changes to build them.\n\nOnly `git` build sources can be built.\n',
      operationId: 'trigger-build-source-build',
    },
  })
  .get('/build-sources/:buildSourceId/builds/:buildId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.retrieveBuildSourceBuildParams,
    response: {
      200: BuildSourcesModel.retrieveBuildSourceBuildResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Retrieve a build',
      description: 'Retrieve a build of a build source, including its status.\n',
      operationId: 'retrieve-build-source-build',
    },
  })
  .get('/build-sources/:buildSourceId/env-vars', ({ query }) => { throw new Error('Not implemented') }, {
    query: BuildSourcesModel.getEnvVarsForBuildSourceQuery,
    response: {
      200: BuildSourcesModel.getEnvVarsForBuildSourceResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'List environment variables',
      description: 'List all environment variables for the build source with the provided ID.\n',
      operationId: 'get-env-vars-for-build-source',
    },
  })
  .put('/build-sources/:buildSourceId/env-vars', ({ body }) => { throw new Error('Not implemented') }, {
    body: BuildSourcesModel.updateEnvVarsForBuildSourceBody,
    response: {
      200: BuildSourcesModel.updateEnvVarsForBuildSourceResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a build source with the provided list of environment variables.',
      operationId: 'update-env-vars-for-build-source',
    },
  })
  .get('/build-sources/:buildSourceId/env-vars/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.retrieveBuildSourceEnvVarParams,
    response: {
      200: 'EnvVar',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'retrieve-build-source-env-var',
    },
  })
  .put('/build-sources/:buildSourceId/env-vars/:envVarKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.updateBuildSourceEnvVarParams,
    body: 'AddUpdateEnvVarInput',
    response: {
      200: 'EnvVar',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable for a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'update-build-source-env-var',
    },
  })
  .delete('/build-sources/:buildSourceId/env-vars/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.deleteBuildSourceEnvVarParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Delete environment variable',
      description:
        'Delete a particular environment variable from a particular build source.\n\nThis only applies to environment variables set directly on the build source, not to environment variables in a linked environment group.\n',
      operationId: 'delete-build-source-env-var',
    },
  })
  .get('/build-sources/:buildSourceId/secret-files', ({ query }) => { throw new Error('Not implemented') }, {
    query: BuildSourcesModel.listSecretFilesForBuildSourceQuery,
    response: {
      200: BuildSourcesModel.listSecretFilesForBuildSourceResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'List secret files',
      description: 'List all secret files for the build source with the provided ID.\n',
      operationId: 'list-secret-files-for-build-source',
    },
  })
  .put('/build-sources/:buildSourceId/secret-files', ({ body }) => { throw new Error('Not implemented') }, {
    body: BuildSourcesModel.updateSecretFilesForBuildSourceBody,
    response: {
      200: BuildSourcesModel.updateSecretFilesForBuildSourceResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Update secret files',
      description:
        "Replace all secret files for a build source with the provided list of secret files.\n\n**Any of the build source's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n",
      operationId: 'update-secret-files-for-build-source',
    },
  })
  .get('/build-sources/:buildSourceId/secret-files/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.retrieveBuildSourceSecretFileParams,
    response: {
      200: 'SecretFile',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'retrieve-build-source-secret-file',
    },
  })
  .put('/build-sources/:buildSourceId/secret-files/:envVarKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.addOrUpdateBuildSourceSecretFileParams,
    body: BuildSourcesModel.addOrUpdateBuildSourceSecretFileBody,
    response: {
      201: 'SecretFile',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Add or update secret file',
      description:
        'Add or update a particular secret file for a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'add-or-update-build-source-secret-file',
    },
  })
  .delete('/build-sources/:buildSourceId/secret-files/:envVarKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.deleteBuildSourceSecretFileParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Delete secret file',
      description:
        'Delete a particular secret file from a particular build source.\n\nThis only applies to secret files set directly on the build source, not to secret files in a linked environment group.\n',
      operationId: 'delete-build-source-secret-file',
    },
  })
  .post('/build-sources/:buildSourceId/env-groups/:envGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.linkEnvGroupToBuildSourceParams,
    response: {
      200: 'EnvGroup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Link environment group',
      description:
        'Link a particular environment group to a particular build source.\n\nThe build source will have access to the environment variables and secret files in the group at build time.\n',
      operationId: 'link-env-group-to-build-source',
    },
  })
  .delete('/build-sources/:buildSourceId/env-groups/:envGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildSourcesModel.unlinkEnvGroupFromBuildSourceParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Build Sources'],
      summary: 'Unlink environment group',
      description:
        'Unlink a particular environment group from a particular build source.\n\nThe build source will lose access to the environment variables and secret files in the group.\n',
      operationId: 'unlink-env-group-from-build-source',
    },
  })
