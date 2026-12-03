import { Elysia, t } from 'elysia'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .get('/projects/:organization_id_or_slug/:project_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectParams,
    response: {
      200: ProjectsModel.getProjectResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve a Project',
      description: 'Return details on an individual project.',
      operationId: 'getProject',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .put('/projects/:organization_id_or_slug/:project_id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    body: ProjectsModel.updateProjectBody,
    response: {
      200: ProjectsModel.updateProjectResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update a Project',
      description:
        'Update various attributes and configurable settings for the given project.\n\nNote that solely having the **`project:read`** scope restricts updatable settings to\n`isBookmarked`, `autofixAutomationTuning`, `seerScannerAutomation`,\n`preprodSizeStatusChecksEnabled`, `preprodSizeStatusChecksRules`,\n`preprodSizePrCommentsEnabled`, `preprodSizePrCommentsRules`,\n`preprodSizeEnabledQuery`, `preprodDistributionEnabledQuery`,\n`preprodSizeEnabledByCustomer`, `preprodDistributionEnabledByCustomer`,\nand `preprodDistributionPrCommentsEnabledByCustomer`.',
      operationId: 'updateProject',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .delete('/projects/:organization_id_or_slug/:project_id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Delete a Project',
      description:
        'Schedules a project for deletion.\n\nDeletion happens asynchronously and therefore is not immediate. However once deletion has\nbegun the state of a project changes and will be hidden from most public views.',
      operationId: 'deleteProject',
      security: [{ auth_token: ['project:admin'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listStackCodeMappingPrefixesParams,
      response: {
        200: ProjectsModel.listStackCodeMappingPrefixesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'List Stack Trace Directory Prefixes for Code Mapping Autocomplete',
        description:
          'Return ranked directory prefixes from stack traces and existing mappings to help configure a code mapping.',
        operationId: 'listStackCodeMappingPrefixes',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectCodeOwnersParams,
      query: ProjectsModel.listProjectCodeOwnersQuery,
      response: {
        200: ProjectsModel.listProjectCodeOwnersResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "List a Project's CODEOWNERS Configurations",
        description: 'Return the CODEOWNERS configurations for a project.',
        operationId: 'listProjectCodeOwners',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.createProjectCodeOwnersParams,
      body: ProjectsModel.createProjectCodeOwnersBody,
      response: {
        201: ProjectsModel.createProjectCodeOwnersResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: 'Create a CODEOWNERS Configuration for a Project',
        description: 'Create a CODEOWNERS configuration for a project.',
        operationId: 'createProjectCodeOwners',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.retrieveProjectCodeOwnersParams,
      response: {
        200: ProjectsModel.retrieveProjectCodeOwnersResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "Retrieve a Project's CODEOWNERS Configuration",
        description: 'Return a single CODEOWNERS configuration.',
        operationId: 'retrieveProjectCodeOwners',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectCodeOwnersParams,
      body: ProjectsModel.updateProjectCodeOwnersBody,
      response: {
        200: ProjectsModel.updateProjectCodeOwnersResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "Update a Project's CODEOWNERS Configuration",
        description: 'Update a CODEOWNERS configuration.',
        operationId: 'updateProjectCodeOwners',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectCodeOwnersParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: "Delete a Project's CODEOWNERS Configuration",
        description: 'Delete a CODEOWNERS configuration.',
        operationId: 'deleteProjectCodeOwners',
        security: [{ auth_token: ['project:admin'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.ListAProjectSCustomInboundFiltersParams,
      response: {
        200: ProjectsModel.ListAProjectSCustomInboundFiltersResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nList the custom inbound filters configured for a project.',
        operationId: "List a Project's Custom Inbound Filters",
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.CreateACustomInboundFilterParams,
      body: ProjectsModel.CreateACustomInboundFilterBody,
      response: {
        201: ProjectsModel.CreateACustomInboundFilterResponse201,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nCreate a custom inbound filter for a project.',
        operationId: 'Create a Custom Inbound Filter',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.RetrieveACustomInboundFilterParams,
      response: {
        200: ProjectsModel.RetrieveACustomInboundFilterResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nRetrieve a single custom inbound filter.',
        operationId: 'Retrieve a Custom Inbound Filter',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.UpdateACustomInboundFilterParams,
      body: ProjectsModel.UpdateACustomInboundFilterBody,
      response: {
        200: ProjectsModel.UpdateACustomInboundFilterResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          "**Experimental:** This API is under active development and may change.\n\nUpdate a custom inbound filter's name, active state, or conditions.",
        operationId: 'Update a Custom Inbound Filter',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.DeleteACustomInboundFilterParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nDelete a custom inbound filter.',
        operationId: 'Delete a Custom Inbound Filter',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectEnvironmentsParams,
      query: ProjectsModel.listProjectEnvironmentsQuery,
      response: {
        200: ProjectsModel.listProjectEnvironmentsResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Environments'],
        summary: "List a Project's Environments",
        description: "Lists a project's environments.",
        operationId: 'listProjectEnvironments',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.BulkUpdateProjectEnvironmentsParams,
      body: ProjectsModel.BulkUpdateProjectEnvironmentsBody,
      response: {
        200: ProjectsModel.BulkUpdateProjectEnvironmentsResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Environments'],
        description: "Bulk update the visibility for a project's environments.",
        operationId: 'Bulk Update Project Environments',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectEnvironmentParams,
      response: {
        200: ProjectsModel.getProjectEnvironmentResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Environments'],
        summary: 'Retrieve a Project Environment',
        description: 'Return details on a project environment.',
        operationId: 'getProjectEnvironment',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectEnvironmentParams,
      body: ProjectsModel.updateProjectEnvironmentBody,
      response: {
        200: ProjectsModel.updateProjectEnvironmentResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Environments'],
        summary: 'Update a Project Environment',
        description: 'Update the visibility for a project environment.',
        operationId: 'updateProjectEnvironment',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectEventsParams,
    query: ProjectsModel.listProjectEventsQuery,
    response: {
      200: ProjectsModel.listProjectEventsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: "List a Project's Error Events",
      description: 'Return a list of events bound to a project.',
      operationId: 'listProjectEvents',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectEventParams,
      query: ProjectsModel.getProjectEventQuery,
      response: {
        200: ProjectsModel.getProjectEventResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: 'Retrieve an Event for a Project',
        description: 'Return details on an individual event.',
        operationId: 'getProjectEvent',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectEventAttachmentsParams,
      query: ProjectsModel.listProjectEventAttachmentsQuery,
      response: {
        200: ProjectsModel.listProjectEventAttachmentsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: "List an Event's Attachments",
        description:
          'Retrieve a list of attachments uploaded for a given event.\n\nRequires the `event-attachments` organization feature.',
        operationId: 'listProjectEventAttachments',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectEventAttachmentParams,
      query: ProjectsModel.getProjectEventAttachmentQuery,
      response: {
        200: ProjectsModel.getProjectEventAttachmentResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: 'Retrieve an Event Attachment',
        description:
          'Retrieve metadata for a single attachment on an event, or download its\ncontents by passing the `download` query parameter.\n\nRequires the `event-attachments` organization feature.',
        operationId: 'getProjectEventAttachment',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectEventSourceMapDebugParams,
      response: {
        200: ProjectsModel.getProjectEventSourceMapDebugResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: 'Get Debug Information Related to Source Maps for a Given Event',
        description: 'Return a list of source map errors for a given event.',
        operationId: 'getProjectEventSourceMapDebug',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.assembleProjectDebugFilesParams,
      body: ProjectsModel.assembleProjectDebugFilesBody,
      response: {
        200: ProjectsModel.assembleProjectDebugFilesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: 'Assemble Debug Information Files',
        description:
          "**Experimental:** This API is under active development and may change.\n\nAssemble previously uploaded chunks into debug information files.\n\nThe response reports each file's `state`, keyed by the same checksums. If chunks are\nmissing, upload them and send the request again. Repeat the request to poll until the\nstate is `ok` or `error`. Resending an identical request is safe: a file that is\nalready assembling or assembled reports its state instead of starting a new job.",
        operationId: 'assembleProjectDebugFiles',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectDebugFilesParams,
      query: ProjectsModel.listProjectDebugFilesQuery,
      response: {
        200: ProjectsModel.listProjectDebugFilesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "List a Project's Debug Information Files",
        description: 'Retrieve a list of debug information files for a given project.',
        operationId: 'listProjectDebugFiles',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.assembleProjectPreprodArtifactParams,
      body: ProjectsModel.assembleProjectPreprodArtifactBody,
      response: {
        200: ProjectsModel.assembleProjectPreprodArtifactResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Assemble a Mobile Build',
        description:
          "Assemble previously uploaded chunks into a mobile build, such as an APK, AAB or\nXCArchive, and queue it for size analysis.\n\nUpload the build file's chunks with the chunk upload endpoint first. If chunks are\nmissing, the response has the state `not_found` and lists them in\n`missingChunks`: upload them and send the request again. Once all chunks are there,\nthe build is created, the response has the state `created`, and `artifactUrl` links\nto the build in Sentry.\n\nDon't resend a request that succeeded: each successful request creates a build.\nEmpty strings in optional fields count as not set. The VCS fields `head_sha`,\n`head_repo_name` and `provider` must be set together. `provider` must be one of\n`github`, `github_enterprise`, `gitlab`, `bitbucket` or `bitbucket_server`.",
        operationId: 'assembleProjectPreprodArtifact',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/filters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectFiltersParams,
    response: { 200: ProjectsModel.listProjectFiltersResponse200, 403: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: "List a Project's Data Filters",
      description:
        'Retrieve a list of filters for a given project.\n`active` will be either a boolean or a list for the legacy browser filters.',
      operationId: 'listProjectFilters',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectFilterParams,
      body: ProjectsModel.updateProjectFilterBody,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Update an Inbound Data Filter',
        description: 'Update various inbound data filters for a project.',
        operationId: 'updateProjectFilter',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectKeysParams,
    query: ProjectsModel.listProjectKeysQuery,
    response: { 200: ProjectsModel.listProjectKeysResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: "List a Project's Client Keys",
      description: 'Return a list of client keys bound to a project.',
      operationId: 'listProjectKeys',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .post('/projects/:organization_id_or_slug/:project_id_or_slug/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectKeyParams,
    body: ProjectsModel.createProjectKeyBody,
    response: { 201: ProjectsModel.createProjectKeyResponse201, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Create a New Client Key',
      description:
        "Create a new client key bound to a project.  The key's secret and public key\nare generated by the server.",
      operationId: 'createProjectKey',
      security: [{ auth_token: ['project:admin', 'project:write'] }],
    },
  })
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectKeyParams,
    response: { 200: ProjectsModel.getProjectKeyResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve a Client Key',
      description: 'Return a client key bound to a project.',
      operationId: 'getProjectKey',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectKeyParams,
      body: ProjectsModel.updateProjectKeyBody,
      response: {
        200: ProjectsModel.updateProjectKeyResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: 'Update a Client Key',
        description: 'Update various settings for a client key.',
        operationId: 'updateProjectKey',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectKeyParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Delete a Client Key',
        description: 'Delete a client key for a given project.',
        operationId: 'deleteProjectKey',
        security: [{ auth_token: ['project:admin'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectMembersParams,
    response: { 200: ProjectsModel.listProjectMembersResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: "List a Project's Organization Members",
      description:
        'Returns a list of active organization members that belong to any team assigned to the project.',
      operationId: 'listProjectMembers',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectMonitorParams,
      response: {
        200: ProjectsModel.getProjectMonitorResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Retrieve a Monitor for a Project',
        description: 'Retrieves details for a monitor.',
        operationId: 'getProjectMonitor',
        security: [
          {
            auth_token: [
              'alerts:read',
              'alerts:write',
              'project:admin',
              'project:read',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectMonitorParams,
      body: ProjectsModel.updateProjectMonitorBody,
      response: {
        200: ProjectsModel.updateProjectMonitorResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Update a Monitor for a Project',
        description: 'Update a monitor.',
        operationId: 'updateProjectMonitor',
        security: [{ auth_token: ['alerts:write', 'project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectMonitorParams,
      query: ProjectsModel.deleteProjectMonitorQuery,
      response: { 202: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Crons'],
        summary: 'Delete a Monitor or Monitor Environments for a Project',
        description: 'Delete a monitor or monitor environments.',
        operationId: 'deleteProjectMonitor',
        security: [{ auth_token: ['alerts:write', 'project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectMonitorCheckinsParams,
      response: {
        200: ProjectsModel.listProjectMonitorCheckinsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Retrieve Check-Ins for a Monitor by Project',
        description: 'Retrieve a list of check-ins for a monitor',
        operationId: 'listProjectMonitorCheckins',
        security: [
          {
            auth_token: [
              'alerts:read',
              'alerts:write',
              'project:admin',
              'project:read',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/ownership', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectOwnershipParams,
    response: { 200: ProjectsModel.getProjectOwnershipResponse200 },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve Ownership Configuration for a Project',
      description: "Returns details on a project's ownership configuration.",
      operationId: 'getProjectOwnership',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectOwnershipParams,
      body: ProjectsModel.updateProjectOwnershipBody,
      response: { 200: ProjectsModel.updateProjectOwnershipResponse200, 400: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Update Ownership Configuration for a Project',
        description:
          'Updates ownership configurations for a project. Note that only the\nattributes submitted are modified.',
        operationId: 'updateProjectOwnership',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectPreprodSizeAnalysisStatusCheckRulesParams,
      response: {
        200: ProjectsModel.getProjectPreprodSizeAnalysisStatusCheckRulesResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Retrieve Size Analysis status check rules for a project',
        description:
          'Retrieve the current Size Analysis status check rules configured for a project.\n\nUse this endpoint after receiving a `size_analysis.completed` webhook when you\nwant external CI to evaluate the same Size Analysis status check thresholds that\nSentry uses. The endpoint returns the current project configuration, not a\nhistorical snapshot from when the webhook was emitted.\n\nThe response includes whether status check enforcement is enabled and the\nnormalized rule list Sentry uses when evaluating Size Analysis thresholds.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules: []` means there are no configured thresholds to evaluate.\n- `value` is returned as a string. For `absolute` and `absolute_diff`\n  measurements it is a byte value; for `relative_diff` it is a percentage.\n- `filterQuery` is the original configured filter string.\n- `filters` is the machine-readable version of `filterQuery`.\n- `filters: []` means the rule has no filters and applies to all builds.\n- `filters: null` means the saved filter query could not be parsed; Sentry\'s\n  status check trigger treats that rule as non-matching.\n\nRule evaluation semantics:\n\n- Threshold comparisons are strict: a rule triggers only when the computed value\n  is greater than the configured threshold, not greater than or equal to it.\n- `absolute_diff` and `relative_diff` require a matching base metric/build.\n- `relative_diff` does not trigger when the base size is zero.\n- `artifactType` identifies the artifact scope the rule evaluates.\n  `main_artifact`, `watch_artifact`, `android_dynamic_feature_artifact`,\n  and `app_clip_artifact` target their matching artifact metric.\n  `all_artifacts` evaluates all available artifact metrics.\n- Rule filters support the keys `app_id`, `git_head_ref`,\n  `build_configuration_name`, and `platform_name`.\n- Filter objects are combined with AND. Multiple `conditions` inside one\n  filter object are combined with OR.\n- Each condition uses `values`; single-value operators still return a\n  one-item array.\n- Values in `filters` are decoded literal values for exact/simple operators,\n  not query syntax. For example, `app_id:\\*com` in `filterQuery` becomes\n  `values: ["*com"]` with `operator: "equals"`.\n- The same key can appear in more than one filter object when positive and\n  negative conditions both exist; those filter objects are still combined with\n  AND.\n- Supported filter operators are `equals`, `notEquals`, `in`, `notIn`,\n  `contains`, `notContains`, `startsWith`, `notStartsWith`, `endsWith`,\n  `notEndsWith`, `matches`, and `notMatches`.\n- `matches` and `notMatches` values use Sentry wildcard pattern syntax, not\n  regular expressions. `*` matches zero or more characters, escaped `\\*`\n  matches a literal asterisk, and a pattern without `*` is an exact match.\n- `in` and `notIn` are evaluated as one condition against all values, matching\n  Sentry\'s status check trigger behavior.\n- A rule applies only when the build metadata matches all filters. If a\n  referenced metadata key is missing, the filter does not match, even for\n  negated operators.',
        operationId: 'getProjectPreprodSizeAnalysisStatusCheckRules',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.createProjectPreprodSizeAnalysisSkippedStatusCheckParams,
      body: ProjectsModel.createProjectPreprodSizeAnalysisSkippedStatusCheckBody,
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
        502: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Create a skipped Size Analysis status check',
        description:
          "Create a neutral status check for a commit that intentionally skips an artifact upload.\n\nThe repository must be connected to the project's organization through an active repository\nintegration.\nThe same Sentry auth token configured for build uploads can also be used for this endpoint.",
        operationId: 'createProjectPreprodSizeAnalysisSkippedStatusCheck',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectPreprodSnapshotStatusCheckRulesParams,
      response: {
        200: ProjectsModel.getProjectPreprodSnapshotStatusCheckRulesResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Retrieve Snapshot status check rules for a project',
        description:
          'Retrieve the current Snapshot status check rules configured for a project.\n\nUse this endpoint when external CI needs to evaluate the same Snapshot\nchange-type rules that Sentry uses. The endpoint returns the current\nproject configuration, not a historical snapshot from when a build was\nprocessed.\n\nThe response includes whether status check enforcement is enabled and the\nSnapshot change types that fail the status check.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules` contains one boolean per Snapshot change type.\n- `failOnAdded`, `failOnRemoved`, `failOnChanged`, and `failOnRenamed`\n  indicate which unapproved change types fail the status check.',
        operationId: 'getProjectPreprodSnapshotStatusCheckRules',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.createProjectPreprodSnapshotSkippedStatusCheckParams,
      body: ProjectsModel.createProjectPreprodSnapshotSkippedStatusCheckBody,
      response: {
        200: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
        502: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Create a skipped Snapshot status check',
        description:
          "Create a neutral status check for a commit that intentionally skips an artifact upload.\n\nThe repository must be connected to the project's organization through an active repository\nintegration.\nThe same Sentry auth token configured for build uploads can also be used for this endpoint.",
        operationId: 'createProjectPreprodSnapshotSkippedStatusCheck',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectInstallableBuildLatestParams,
      query: ProjectsModel.getProjectInstallableBuildLatestQuery,
      response: {
        200: ProjectsModel.getProjectInstallableBuildLatestResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Get the latest installable build for a project',
        description:
          'Get the latest installable build for a project.\n\nReturns the latest installable build matching filter criteria.\nWhen buildVersion is provided, also returns the current build and\nwhether an update is available.',
        operationId: 'getProjectInstallableBuildLatest',
        security: [
          {
            auth_token: ['project:admin', 'project:distribution', 'project:read', 'project:write'],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.uploadProjectPreprodArtifactSnapshotParams,
      body: ProjectsModel.uploadProjectPreprodArtifactSnapshotBody,
      response: {
        200: ProjectsModel.uploadProjectPreprodArtifactSnapshotResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Upload a Snapshot',
        description:
          'Upload a new snapshot with image metadata.\n\nThe request body is a JSON object containing `app_id` (required),\n`images` (required, a mapping of filenames to image metadata objects),\nand optional VCS fields (`head_sha`, `base_sha`, `provider`,\n`head_repo_name`, `head_ref`, `base_repo_name`, `base_ref`, `pr_number`).\n\nThe body can be compressed with zstd: send it with the header\n`Content-Encoding: zstd`. It can be up to 256 MiB after decompression.\n\nWhen VCS info with a `base_sha` is provided and a matching base snapshot\nexists, a comparison is automatically triggered.\n\nThis endpoint requires a bearer token with `project:write` access.',
        operationId: 'uploadProjectPreprodArtifactSnapshot',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectProfilingProfileParams,
      response: {
        200: ProjectsModel.getProjectProfilingProfileResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Profiling'],
        summary: 'Retrieve a Profile',
        description:
          "Retrieve a single profile by its ID.\n\nThe response includes the profile's metadata, its sampled stack data, and the\nassociated release, when one is found.\n\nRequires profiling to be enabled for the organization.",
        operationId: 'getProjectProfilingProfile',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReleasesParams,
      query: ProjectsModel.listProjectReleasesQuery,
      response: {
        200: ProjectsModel.listProjectReleasesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "List a Project's Releases",
        description: 'Retrieve a list of releases for a given project.',
        operationId: 'listProjectReleases',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReleaseCommitsParams,
      query: ProjectsModel.listProjectReleaseCommitsQuery,
      response: {
        200: ProjectsModel.listProjectReleaseCommitsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "List a Project Release's Commits",
        description: 'Retrieve a list of commits for a given release.',
        operationId: 'listProjectReleaseCommits',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReleaseFilesParams,
      query: ProjectsModel.listProjectReleaseFilesQuery,
      response: {
        200: ProjectsModel.listProjectReleaseFilesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "List a Project's Release Files",
        description: 'Retrieve a list of files for a given release.',
        operationId: 'listProjectReleaseFiles',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.uploadProjectReleaseFileParams,
      body: ProjectsModel.uploadProjectReleaseFileBody,
      response: {
        201: ProjectsModel.uploadProjectReleaseFileResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Upload a New Project Release File',
        description:
          'Upload a new file for the given release.\n\nFiles must be uploaded using the `multipart/form-data` content type, against the\nregion-specific domain (e.g. `us.sentry.io` or `de.sentry.io`).',
        operationId: 'uploadProjectReleaseFile',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectReleaseFileParams,
      query: ProjectsModel.getProjectReleaseFileQuery,
      response: {
        200: ProjectsModel.getProjectReleaseFileResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "Retrieve a Project Release's File",
        description:
          'Return metadata for an individual file within a release. Does not return the file\ncontents unless `download` is set.',
        operationId: 'getProjectReleaseFile',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectReleaseFileParams,
      body: ProjectsModel.updateProjectReleaseFileBody,
      response: {
        200: ProjectsModel.updateProjectReleaseFileResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Update a Project Release File',
        description:
          'Update metadata of an existing release file. Currently only the name of the file\ncan be changed.',
        operationId: 'updateProjectReleaseFile',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectReleaseFileParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Releases'],
        summary: "Delete a Project Release's File",
        description:
          'Permanently remove a file from a release. Also removes the physical file from\nstorage, unless it is stored as part of an artifact bundle.',
        operationId: 'deleteProjectReleaseFile',
        security: [{ auth_token: ['project:admin', 'project:releases'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectReleaseSetupCompletionParams,
      response: {
        200: ProjectsModel.getProjectReleaseSetupCompletionResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "Retrieve a Project's Release Setup Progress",
        description:
          "Return the project's release-setup progress for these steps:\n\n- `tag`: The project has an issue with a recorded first release.\n- `repo`: The organization has at least one repository.\n- `commit`: At least one of the project's 1,000 most recent releases (by release ID) has an associated commit.\n- `deploy`: At least one of the project's releases has a deploy.\n\nResults are cached for one hour when a step is complete and one minute otherwise.",
        operationId: 'getProjectReleaseSetupCompletion',
        security: [
          {
            auth_token: [
              'org:ci',
              'project:admin',
              'project:read',
              'project:releases',
              'project:write',
            ],
          },
        ],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectReplayParams,
      response: { 204: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Replays'],
        summary: 'Delete a Replay Instance',
        description: 'Delete a replay.',
        operationId: 'deleteProjectReplay',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReplayClicksParams,
      query: ProjectsModel.listProjectReplayClicksQuery,
      response: {
        200: ProjectsModel.listProjectReplayClicksResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'List Clicked Nodes',
        description:
          'Retrieve a collection of RRWeb DOM node-ids and the timestamp they were clicked.',
        operationId: 'listProjectReplayClicks',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReplayRecordingSegmentsParams,
      query: ProjectsModel.listProjectReplayRecordingSegmentsQuery,
      response: {
        200: ProjectsModel.listProjectReplayRecordingSegmentsResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'List Recording Segments',
        description: 'Return a collection of replay recording segments.',
        operationId: 'listProjectReplayRecordingSegments',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectReplayRecordingSegmentParams,
      response: {
        200: ProjectsModel.getProjectReplayRecordingSegmentResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'Retrieve a Recording Segment',
        description: 'Return a replay recording segment.',
        operationId: 'getProjectReplayRecordingSegment',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReplayViewedByParams,
      response: {
        200: ProjectsModel.listProjectReplayViewedByResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'List Users Who Have Viewed a Replay',
        description: 'Return a list of users who have viewed a replay.',
        operationId: 'listProjectReplayViewedBy',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectReplayDeletionJobsParams,
      response: { 200: ProjectsModel.listProjectReplayDeletionJobsResponse200, 403: t.Void() },
      detail: {
        tags: ['Replays'],
        summary: 'List Replay Batch-Deletion Jobs',
        description: 'Retrieve a collection of replay delete jobs.',
        operationId: 'listProjectReplayDeletionJobs',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.createProjectReplayDeletionJobParams,
      body: ProjectsModel.createProjectReplayDeletionJobBody,
      response: {
        201: ProjectsModel.createProjectReplayDeletionJobResponse201,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'Create Replay Batch Deletion Job',
        description: 'Create a new replay deletion job.',
        operationId: 'createProjectReplayDeletionJob',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectReplayDeletionJobParams,
      response: {
        200: ProjectsModel.getProjectReplayDeletionJobResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Replays'],
        summary: 'Retrieve a Replay Batch-Deletion Job',
        description: 'Fetch a replay delete job instance.',
        operationId: 'getProjectReplayDeletionJob',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/repo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectRepositoriesParams,
    query: ProjectsModel.listProjectRepositoriesQuery,
    response: { 200: ProjectsModel.listProjectRepositoriesResponse200 },
    detail: {
      tags: ['Projects'],
      summary: 'List Repositories Linked to a Project',
      description:
        'List all repositories linked to a project.\n\nPass `?includeMappingCount=1` to include the number of code path mappings\nper repository. Omitting it keeps the query cheaper for callers that\nonly need the list of connections.',
      operationId: 'listProjectRepositories',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .post('/projects/:organization_id_or_slug/:project_id_or_slug/repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.linkProjectRepositoryParams,
    body: ProjectsModel.linkProjectRepositoryBody,
    response: { 201: ProjectsModel.linkProjectRepositoryResponse201, 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Link a Repository to a Project',
      description:
        'Link a repository to a project. The repository must already exist\nin the organization (connected via a VCS integration). Idempotent:\nreturns 200 if the link already exists, 201 if created.',
      operationId: 'linkProjectRepository',
      security: [{ auth_token: ['project:admin', 'project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectSeerRepositoriesParams,
      query: ProjectsModel.listProjectSeerRepositoriesQuery,
      response: {
        200: ProjectsModel.listProjectSeerRepositoriesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: 'List Repositories Configured for Seer',
        description:
          '**Experimental:** This API is under active development and may change.\n\nList repositories connected to Seer for the project.',
        operationId: 'listProjectSeerRepositories',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.replaceProjectSeerRepositoriesParams,
      body: ProjectsModel.replaceProjectSeerRepositoriesBody,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Replace Repositories Configured for Seer',
        description:
          "**Experimental:** This API is under active development and may change.\n\nReplace the project's active Seer repository configurations with the submitted repositories. An empty `repos` list removes all active Seer repository configurations. Inactive repository configurations are retained and become available again if the repositories are reactivated.",
        operationId: 'replaceProjectSeerRepositories',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.addProjectSeerRepositoriesParams,
      body: ProjectsModel.addProjectSeerRepositoriesBody,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Add Repositories to Seer for a Project',
        description:
          '**Experimental:** This API is under active development and may change.\n\nAdd the specified repositories to Seer without removing other repositories. At least one repository is required. Re-submitting a repository replaces its branchName, instructions, and branchOverrides; omitted values are cleared.',
        operationId: 'addProjectSeerRepositories',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectStacktraceLinkParams,
      query: ProjectsModel.getProjectStacktraceLinkQuery,
      response: {
        200: ProjectsModel.getProjectStacktraceLinkResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'Get a Source Code Link for a Stack Trace Frame',
        description:
          "Resolve a stack trace filename to its linked source file using the project's code mappings and connected source code integrations.",
        operationId: 'getProjectStacktraceLink',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectStatsParams,
    query: ProjectsModel.listProjectStatsQuery,
    response: {
      200: ProjectsModel.listProjectStatsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve Event Counts for a Project',
      description:
        "Return a set of points representing a normalized timestamp and the number of\nevents seen in the period.\n\nQuery ranges are limited to Sentry's configured time-series resolutions.\nThis endpoint may change in the future without notice.",
      operationId: 'listProjectStats',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.listProjectSymbolSourcesParams,
      query: ProjectsModel.listProjectSymbolSourcesQuery,
      response: {
        200: ProjectsModel.listProjectSymbolSourcesResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "Retrieve a Project's Symbol Sources",
        description: 'List custom symbol sources configured for a project.',
        operationId: 'listProjectSymbolSources',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectSymbolSourceParams,
      query: ProjectsModel.updateProjectSymbolSourceQuery,
      body: ProjectsModel.updateProjectSymbolSourceBody,
      response: {
        200: ProjectsModel.updateProjectSymbolSourceResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: "Update a Project's Symbol Source",
        description: 'Update a custom symbol source in a project.',
        operationId: 'updateProjectSymbolSource',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.addProjectSymbolSourceParams,
      body: ProjectsModel.addProjectSymbolSourceBody,
      response: {
        201: ProjectsModel.addProjectSymbolSourceResponse201,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        summary: 'Add a Symbol Source to a Project',
        description: 'Add a custom symbol source to a project.',
        operationId: 'addProjectSymbolSource',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectSymbolSourceParams,
      query: ProjectsModel.deleteProjectSymbolSourceQuery,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Delete a Symbol Source from a Project',
        description: 'Delete a custom symbol source from a project.',
        operationId: 'deleteProjectSymbolSource',
        security: [{ auth_token: ['project:admin'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectTeamsParams,
    query: ProjectsModel.listProjectTeamsQuery,
    response: { 200: ProjectsModel.listProjectTeamsResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Teams'],
      summary: "List a Project's Teams",
      description: 'Return a list of teams that have access to this project.',
      operationId: 'listProjectTeams',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.addProjectTeamParams,
      response: { 201: ProjectsModel.addProjectTeamResponse201, 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Add a Team to a Project',
        description: 'Give a team access to a project.',
        operationId: 'addProjectTeam',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectTeamParams,
      response: { 200: ProjectsModel.deleteProjectTeamResponse200, 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'Delete a Team from a Project',
        description:
          "Revoke a team's access to a project.\n\nNote that Team Admins can only revoke access to teams they are admins of.",
        operationId: 'deleteProjectTeam',
        security: [{ auth_token: ['project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.retrieveProjectTraceItemParams,
      query: ProjectsModel.retrieveProjectTraceItemQuery,
      response: {
        200: ProjectsModel.retrieveProjectTraceItemResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Explore'],
        summary: 'Retrieve a Trace Item',
        description:
          '**Experimental:** This API is under active development and may change.\n\nRetrieve a span, log or other trace item of a project, with all of its attributes.\n\nPass the `meta.routingHint` of the events response that listed the item as\n`routing_hint`, unchanged. An invalid hint returns 400.',
        operationId: 'retrieveProjectTraceItem',
        security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
      },
    },
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.ListAProjectSUserFeedbackParams,
      query: ProjectsModel.ListAProjectSUserFeedbackQuery,
      response: {
        200: ProjectsModel.ListAProjectSUserFeedbackResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          'Return a list of user feedback items within this project.\n\n*This list does not include submissions from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget). This is because it is based on an older format called User Reports - read more [here](https://develop.sentry.dev/application/feedback-architecture/#user-reports). To return a list of user feedback items from the widget, please use the [issue API](https://docs.sentry.io/api/events/list-a-projects-issues/) with the filter `issue.category:feedback`.*',
        operationId: "List a Project's User Feedback",
        security: [{ auth_token: ['project:read'] }],
      },
    },
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.SubmitUserFeedbackParams,
      body: ProjectsModel.SubmitUserFeedbackBody,
      response: {
        200: ProjectsModel.SubmitUserFeedbackResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description:
          "*This endpoint is DEPRECATED. We document it here for older SDKs and users who are still migrating to the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) or [API](https://docs.sentry.io/platforms/javascript/user-feedback/#user-feedback-api)(multi-platform). If you are a new user, do not use this endpoint - unless you don't have a JS frontend, and your platform's SDK does not offer a feedback API.*\n\nFeedback must be received by the server no more than 30 minutes after the event was saved.\n\nAdditionally, within 5 minutes of submitting feedback it may also be overwritten. This is useful in situations where you may need to retry sending a request due to network failures.\n\nIf feedback is rejected due to a mutability threshold, a 409 status code will be returned.\n\nNote: Feedback may be submitted with DSN authentication (see auth documentation).",
        operationId: 'Submit User Feedback',
        security: [{ auth_token: ['project:write'] }, { dsn: [] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectUsersParams,
    query: ProjectsModel.listProjectUsersQuery,
    response: {
      200: ProjectsModel.listProjectUsersResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "List a Project's Users",
      description: 'Return a list of users seen within this project.',
      operationId: 'listProjectUsers',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.ListATagSValuesParams,
      query: ProjectsModel.ListATagSValuesQuery,
      response: { 200: ProjectsModel.ListATagSValuesResponse200, 403: t.Void() },
      detail: {
        tags: ['Projects'],
        description:
          'Return a list of values associated with this key.  The `query`\nparameter can be used to to perform a "contains" match on\nvalues. \n\nWhen [paginated](/api/pagination) can return at most 1000 values.',
        operationId: "List a Tag's Values",
        security: [{ auth_token: ['project:read'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/hooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ListAProjectSServiceHooksParams,
    query: ProjectsModel.ListAProjectSServiceHooksQuery,
    response: { 200: ProjectsModel.ListAProjectSServiceHooksResponse200, 403: t.Void() },
    detail: {
      tags: ['Projects'],
      description: 'Return a list of service hooks bound to a project.',
      operationId: "List a Project's Service Hooks",
      security: [{ auth_token: ['project:read'] }],
    },
  })
  .post('/projects/:organization_id_or_slug/:project_id_or_slug/hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.RegisterANewServiceHookParams,
    body: ProjectsModel.RegisterANewServiceHookBody,
    response: {
      201: ProjectsModel.RegisterANewServiceHookResponse201,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      description:
        "Register a new service hook on a project.\n\nEvents include:\n\n- event.alert: An alert is generated for an event (via rules).\n- event.created: A new event has been processed.\n\nThis endpoint requires the 'servicehooks' feature to be enabled for your project.",
      operationId: 'Register a New Service Hook',
      security: [{ auth_token: ['project:write'] }],
    },
  })
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.RetrieveAServiceHookParams,
      response: {
        200: ProjectsModel.RetrieveAServiceHookResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description: 'Return a service hook bound to a project.',
        operationId: 'Retrieve a Service Hook',
        security: [{ auth_token: ['project:read'] }],
      },
    },
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.UpdateAServiceHookParams,
      body: ProjectsModel.UpdateAServiceHookBody,
      response: {
        200: ProjectsModel.UpdateAServiceHookResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Projects'],
        description: 'Update a service hook.',
        operationId: 'Update a Service Hook',
        security: [{ auth_token: ['project:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.RemoveAServiceHookParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Projects'],
        description: 'Remove a service hook.',
        operationId: 'Remove a Service Hook',
        security: [{ auth_token: ['project:admin'] }],
      },
    },
  )
  .get('/projects/:organization_id_or_slug/:project_id_or_slug/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.ListAProjectSIssuesParams,
    query: ProjectsModel.ListAProjectSIssuesQuery,
    response: { 200: ProjectsModel.ListAProjectSIssuesResponse200, 403: t.Void() },
    detail: {
      tags: ['Events'],
      description:
        '**Deprecated**: This endpoint has been replaced with the [Organization Issues endpoint](/api/events/list-an-organizations-issues/) which\nsupports filtering on project and additional functionality.\n\nReturn a list of issues (groups) bound to a project.  All parameters are supplied as query string parameters. \n\n A default query of ``is:unresolved`` is applied. To return results with other statuses send an new query value (i.e. ``?query=`` for all results).\n\nThe ``statsPeriod`` parameter can be used to select the timeline stats which should be present. Possible values are: ``""`` (disable),``"24h"`` (default), ``"14d"``\n\nUser feedback items from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) are built off the issue platform, so to return a list of user feedback items for a specific project, filter for `issue.category:feedback`.',
      operationId: "List a Project's Issues",
      security: [{ auth_token: ['event:read'] }],
    },
  })
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.BulkMutateAListOfIssuesParams,
      query: ProjectsModel.BulkMutateAListOfIssuesQuery,
      body: ProjectsModel.BulkMutateAListOfIssuesBody,
      response: {
        200: ProjectsModel.BulkMutateAListOfIssuesResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        description:
          'Bulk mutate various attributes on issues.  The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be modified.\n\n- For non-status updates, the `id` query parameter is required.\n- For status updates, the `id` query parameter may be omitted\nfor a batch "update all" query.\n- To restrict a batch "update all" to issues with a given status,\nuse the `query` parameter, e.g. `query=is:resolved`.\n\nThe following attributes can be modified and are supplied as JSON object in the body:\n\nIf any IDs are out of scope this operation will succeed without any data mutation.',
        operationId: 'Bulk Mutate a List of Issues',
        security: [{ auth_token: ['event:write'] }],
      },
    },
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.BulkRemoveAListOfIssuesParams,
      query: ProjectsModel.BulkRemoveAListOfIssuesQuery,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Events'],
        description:
          'Permanently remove the given issues. The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be removed.\n\nIf any IDs are out of scope this operation will succeed without any data mutation.',
        operationId: 'Bulk Remove a List of Issues',
        security: [{ auth_token: ['event:admin'] }],
      },
    },
  )
