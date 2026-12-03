import { Elysia, t } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  SandboxBuildWithCursorSchema,
  SandboxGroupWithCursorSchema,
  SandboxSnapshotWithCursorSchema,
} from '../../components/schemas'
import { SandboxGroupsModel } from './model'

export const sandboxGroups = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    SandboxBuildWithCursor: SandboxBuildWithCursorSchema,
    SandboxGroupWithCursor: SandboxGroupWithCursorSchema,
    SandboxSnapshotWithCursor: SandboxSnapshotWithCursorSchema,
  })
  .get('/sandbox-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: SandboxGroupsModel.listSandboxGroupsQuery,
    response: {
      200: SandboxGroupsModel.listSandboxGroupsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandbox groups',
      description:
        "List sandbox groups in a workspace, newest first. Returns up to 20 groups by default, with a maximum of 100. To fetch the next page, pass the last result's cursor as `cursor`. Continue until the response is empty.\n",
      operationId: 'list-sandbox-groups',
    },
  })
  .post('/sandbox-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxGroupsModel.createSandboxGroupBody,
    response: {
      201: SandboxGroupsModel.createSandboxGroupResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create sandbox group',
      description: 'Create a sandbox group. The first group in a workspace becomes its default.',
      operationId: 'create-sandbox-group',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.retrieveSandboxGroupParams,
    response: {
      200: SandboxGroupsModel.retrieveSandboxGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox group',
      description: 'Retrieve a sandbox group by ID.',
      operationId: 'retrieve-sandbox-group',
    },
  })
  .patch('/sandbox-groups/:sandboxGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.updateSandboxGroupParams,
    body: SandboxGroupsModel.updateSandboxGroupBody,
    response: {
      200: SandboxGroupsModel.updateSandboxGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Update sandbox group',
      description:
        "Update a sandbox group's concurrency limit. The response contains the effective limit after applying Render's limit for the workspace.\n",
      operationId: 'update-sandbox-group',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/credentials', () => { throw new Error('Not implemented') }, {
    response: {
      200: SandboxGroupsModel.listSandboxGroupCredentialsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandbox group credentials',
      description:
        'List credentials in the sandbox group, sorted by credential ID. Returns credential settings and metadata. These endpoints do not return secret values, including to admins.\n',
      operationId: 'list-sandbox-group-credentials',
    },
  })
  .post('/sandbox-groups/:sandboxGroupId/credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxGroupsModel.createSandboxGroupCredentialBody,
    response: {
      201: SandboxGroupsModel.createSandboxGroupCredentialResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create sandbox group credential',
      description:
        'Configure a credential for injection into matching outbound HTTPS requests from sandboxes in this group. Requires an admin. You assign the credential ID.\n\nEach group supports up to 25 credentials. Current credential settings and secret values have a combined serialized size limit of 200 KiB (204800 bytes). Render retains the current configuration and three distinct prior configurations per credential, with a total storage limit of 1 MiB including version metadata.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      operationId: 'create-sandbox-group-credential',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.retrieveSandboxGroupCredentialParams,
    response: {
      200: SandboxGroupsModel.retrieveSandboxGroupCredentialResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox group credential',
      description:
        'Retrieve the settings and metadata for a credential in this sandbox group. These endpoints do not return secret values, including to admins.\n',
      operationId: 'retrieve-sandbox-group-credential',
    },
  })
  .delete('/sandbox-groups/:sandboxGroupId/credentials/:credentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.deleteSandboxGroupCredentialParams,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Delete sandbox group credential',
      description:
        'Delete a credential from the sandbox group. Requires an admin. Repeated delete requests are accepted, including if the credential is already absent.\n',
      operationId: 'delete-sandbox-group-credential',
    },
  })
  .patch('/sandbox-groups/:sandboxGroupId/credentials/:credentialId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.updateSandboxGroupCredentialParams,
    body: SandboxGroupsModel.updateSandboxGroupCredentialBody,
    response: {
      200: SandboxGroupsModel.updateSandboxGroupCredentialResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Update sandbox group credential',
      description:
        'Update a credential. Developers can change `injection`, `methods`, `paths`, and `enabled`. Changing `domain` or `value` requires an admin.\n\nOmitted top-level fields keep their current values. Providing `injection` replaces the entire object. Its `template` defaults to `${SECRET}` when omitted. An empty `methods` or `paths` list removes that filter. Providing `value` creates a new version. The combined serialized size of current credential settings and secret values in the group must remain within 200 KiB (204800 bytes).\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n',
      operationId: 'update-sandbox-group-credential',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/versions', () => { throw new Error('Not implemented') }, {
    response: {
      200: SandboxGroupsModel.listSandboxGroupCredentialVersionsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandbox credential versions',
      description:
        'List retained credential versions, newest version ID first. Versions with identical settings and secret values share a fingerprint.\n\nRender retains the current configuration and the three distinct prior configurations most recently active. When an older configuration is removed, all versions that refer to it are also removed. These endpoints do not return secret values.\n',
      operationId: 'list-sandbox-group-credential-versions',
    },
  })
  .post('/sandbox-groups/:sandboxGroupId/credentials/:credentialId/restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxGroupsModel.restoreSandboxGroupCredentialBody,
    response: {
      200: SandboxGroupsModel.restoreSandboxGroupCredentialResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Restore sandbox credential configuration',
      description:
        'Restore a retained credential version, including its routing settings, injection settings, and secret value, as a new current version. Requires an admin.\n\nThe new version has a higher ID, records who restored it and when, and identifies the source in `restoredFromVersionId`. Its fingerprint matches the source version. Render retains the current configuration and the three distinct prior configurations most recently active. Removing an older configuration also removes all versions that refer to it.\n\nThe response confirms the configuration was saved. It does not confirm that credential injection is active for a particular sandbox.\n\nThese endpoints do not return secret values.\n',
      operationId: 'restore-sandbox-group-credential',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: SandboxGroupsModel.listSandboxBuildsQuery,
    response: {
      200: SandboxGroupsModel.listSandboxBuildsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandbox builds',
      description: 'List builds in a sandbox group, newest first.',
      operationId: 'list-sandbox-builds',
    },
  })
  .post('/sandbox-groups/:sandboxGroupId/builds', ({ body }) => { throw new Error('Not implemented') }, {
    body: SandboxGroupsModel.createSandboxBuildBody,
    response: {
      201: SandboxGroupsModel.createSandboxBuildResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Create sandbox build',
      description:
        'Start converting an OCI container image into an image that sandboxes can use. New builds run asynchronously. Retrieve the build until its status is `succeeded` or `failed`. After it succeeds, provide its ID as `buildId` when creating a sandbox.\n\nIf the group already has a pending, running, or succeeded build for the same name and image digest, Render returns that build. Retrying a failed build starts a new build.\n',
      operationId: 'create-sandbox-build',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/builds/:buildId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.retrieveSandboxBuildParams,
    response: {
      200: SandboxGroupsModel.retrieveSandboxBuildResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox build',
      description: 'Retrieve a build by ID.',
      operationId: 'retrieve-sandbox-build',
    },
  })
  .delete('/sandbox-groups/:sandboxGroupId/builds/:buildId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.deleteSandboxBuildParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Delete sandbox build',
      description:
        'Delete a build of a sandbox image. The build no longer appears in lists and cannot be retrieved or used to create sandboxes, including by image name. Repeated requests to delete the build return HTTP 204.\n',
      operationId: 'delete-sandbox-build',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: SandboxGroupsModel.listSandboxSnapshotsQuery,
    response: {
      200: SandboxGroupsModel.listSandboxSnapshotsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'List sandbox snapshots',
      description:
        'List snapshots in a sandbox group, newest first. Excludes expired and deleted snapshots.\n',
      operationId: 'list-sandbox-snapshots',
    },
  })
  .get('/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.retrieveSandboxSnapshotParams,
    query: SandboxGroupsModel.retrieveSandboxSnapshotQuery,
    response: {
      200: SandboxGroupsModel.retrieveSandboxSnapshotResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Retrieve sandbox snapshot',
      description: 'Retrieve a snapshot by ID.',
      operationId: 'retrieve-sandbox-snapshot',
    },
  })
  .delete('/sandbox-groups/:sandboxGroupId/snapshots/:snapshotId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxGroupsModel.deleteSandboxSnapshotParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Sandboxes'],
      summary: 'Delete sandbox snapshot',
      description:
        'Delete a snapshot. Sandboxes created from it are not affected. Returns HTTP 204 if the snapshot is already deleted or expired.\n',
      operationId: 'delete-sandbox-snapshot',
    },
  })
