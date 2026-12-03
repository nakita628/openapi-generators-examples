import { Elysia, t } from 'elysia'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .get('/organizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrganizationsModel.listOrganizationsQuery,
    response: {
      200: OrganizationsModel.listOrganizationsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'List Your Organizations',
      description:
        'Return a list of organizations available to the authenticated session in a region.\nThis is particularly useful for requests with a user bound context. For API key-based requests this will only return the organization that belongs to the key.',
      operationId: 'listOrganizations',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationParams,
    query: OrganizationsModel.getOrganizationQuery,
    response: {
      200: OrganizationsModel.getOrganizationResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve an Organization',
      description:
        'Return details on an individual organization, including various details\nsuch as membership access and teams.',
      operationId: 'getOrganization',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationParams,
    body: OrganizationsModel.updateOrganizationBody,
    response: {
      200: OrganizationsModel.updateOrganizationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an Organization',
      description:
        'Update various attributes and configurable settings for the given organization.',
      operationId: 'updateOrganization',
      security: [{ auth_token: ['org:admin', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/agents/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationAIConversationsParams,
    query: OrganizationsModel.listOrganizationAIConversationsQuery,
    response: {
      200: OrganizationsModel.listOrganizationAIConversationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: "List an Organization's AI Conversations",
      description:
        '**Experimental:** This API is under active development and may change.\n\nReturn AI conversations ordered by latest span time.\n\n`query` uses Sentry search syntax.\n\n**Span filters**\n\n- Description: `"payment failed"`; status: `span.status:[error,internal_error]`.\n- Operation: `gen_ai.operation.type:tool`; tool: `gen_ai.tool.name:get_weather`.\n- Duration: `span.duration:>2s`; ID: `gen_ai.conversation.id:"session:123"`\n  or `conversation.conversationId:"session:123"`.\n\n**Conversation filters**\n\n- Calls: `conversation.llmCalls` or `conversation.messages`, and\n  `conversation.toolCalls`; failures: `conversation.errors` and\n  `conversation.toolErrors`.\n- Usage: `conversation.inputTokens`, `conversation.outputTokens`,\n  `conversation.totalTokens`, and `conversation.totalCost`.\n- Timespan: `conversation.timeSpan` measures elapsed time between first and last AI spans;\n  `conversation.generationDuration` sums LLM call durations. Both use milliseconds.\n\nUse numeric comparisons such as `conversation.toolCalls:>2`. Queries return\nconversations, not spans. Each `AND` condition may match a different span.\nReturned totals include all AI spans in selected project, environment, and time\nfilters, not only matching spans.\n\nNegation means no span matches, including when an attribute is absent. Payloads\nare searchable only when recorded and not scrubbed. Payload failure text does\nnot mark a span as failed; set `span.status:error` for reliable failure search.\n\nConversations are searchable for the last 30 days. Ranges that reach further back,\nincluding a `statsPeriod` longer than 30 days, return a 400.',
      operationId: 'listOrganizationAIConversations',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/agents/conversations/:conversation_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.retrieveOrganizationAIConversationParams,
      query: OrganizationsModel.retrieveOrganizationAIConversationQuery,
      response: {
        200: OrganizationsModel.retrieveOrganizationAIConversationResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Explore'],
        summary: "Retrieve an Organization's AI Conversation",
        description:
          '**Experimental:** This API is under active development and may change.\n\nReturn spans recorded for one AI conversation in start-time order.\n\nMessage, tool, and response attributes contain their recorded string values.\n`stats.errors` counts spans whose status is not `ok`, `cancelled`, or `unknown`.\n`stats.errorToolNames` lists tools used by those spans.\n`stats.inputTokens` includes cache-read and cache-write tokens. In `stats.usageByModel`,\n`inputCost` includes cache-read and cache-write costs, and `outputCost` includes\nreasoning cost. These cost breakdowns are not added to `totalCost`.\nStats are returned on the first page only. Without an explicit range, Sentry widens\nthe search to the last 30 days. Ranges that reach further back, including a\n`statsPeriod` longer than 30 days, return a 400. A missing conversation returns an\nempty `spans` list.',
        operationId: 'retrieveOrganizationAIConversation',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organization_id_or_slug/artifactbundle/assemble',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.assembleOrganizationArtifactBundleParams,
      body: OrganizationsModel.assembleOrganizationArtifactBundleBody,
      response: {
        200: OrganizationsModel.assembleOrganizationArtifactBundleResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Assemble an Artifact Bundle',
        description:
          "**Experimental:** This API is under active development and may change.\n\nAssemble previously uploaded chunks into an artifact bundle, such as source maps, and\nstore its debug IDs.\n\nThe response reports the bundle's `state`. If chunks are missing, upload them and send\nthe request again. Repeat the request to poll until the state is `ok` or `error`.\nResending an identical request is safe: a bundle that is already assembling or\nassembled reports its state instead of starting a new job.",
        operationId: 'assembleOrganizationArtifactBundle',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/available-actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.fetchOrganizationAvailableActionsParams,
    query: OrganizationsModel.fetchOrganizationAvailableActionsQuery,
    response: {
      200: OrganizationsModel.fetchOrganizationAvailableActionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'List Available Alert Actions',
      description:
        '**Experimental:** This API is under active development and may change.\n\nReturns a list of available actions for a given org',
      operationId: 'fetchOrganizationAvailableActions',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/chunk-upload', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationChunkUploadOptionsParams,
    response: {
      200: OrganizationsModel.getOrganizationChunkUploadOptionsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve Chunk Upload Options',
      description:
        '**Experimental:** This API is under active development and may change.\n\nReturn the URL and limits to use when uploading file chunks, such as the chunk size,\nthe number of chunks per request, and the supported compression.',
      operationId: 'getOrganizationChunkUploadOptions',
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
  })
  .post('/organizations/:organization_id_or_slug/chunk-upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.uploadOrganizationChunksParams,
    body: OrganizationsModel.uploadOrganizationChunksBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Upload File Chunks',
      description:
        '**Experimental:** This API is under active development and may change.\n\nUpload file chunks so they can be assembled into debug information files or artifact\nbundles. Send requests to the URL from the chunk upload options, which uses the\nregion-specific domain (for example `us.sentry.io` or `de.sentry.io`).\n\nChunks may be compressed with one of the codecs listed in the options. Select it with\nthe `Content-Encoding` request header. Resending a chunk is safe: chunks are stored\nby checksum, so an identical upload changes nothing.',
      operationId: 'uploadOrganizationChunks',
      security: [{ auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/code-mappings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationCodeMappingsParams,
    query: OrganizationsModel.listOrganizationCodeMappingsQuery,
    response: {
      200: OrganizationsModel.listOrganizationCodeMappingsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: "List an Organization's Code Mappings",
      description: 'Return repository path mappings for projects the user can access.',
      operationId: 'listOrganizationCodeMappings',
      security: [
        { auth_token: ['org:admin', 'org:ci', 'org:integrations', 'org:read', 'org:write'] },
      ],
    },
  })
  .post('/organizations/:organization_id_or_slug/code-mappings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationCodeMappingParams,
    body: OrganizationsModel.createOrganizationCodeMappingBody,
    response: {
      201: OrganizationsModel.createOrganizationCodeMappingResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Create an Organization Code Mapping',
      description: 'Create a repository path mapping for a project and installed integration.',
      operationId: 'createOrganizationCodeMapping',
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/code-mappings/:config_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationCodeMappingParams,
      body: OrganizationsModel.updateOrganizationCodeMappingBody,
      response: {
        200: OrganizationsModel.updateOrganizationCodeMappingResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'Update an Organization Code Mapping',
        description: 'Update the repository, project, or path settings for a code mapping.',
        operationId: 'updateOrganizationCodeMapping',
        security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      },
    },
  )
  .delete('/organizations/:organization_id_or_slug/code-mappings/:config_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationCodeMappingParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Delete an Organization Code Mapping',
      description: 'Delete a repository project path config\n\n:auth: required',
      operationId: 'deleteOrganizationCodeMapping',
      security: [{ auth_token: ['org:admin', 'org:integrations'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/code-mappings/bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.bulkUpsertOrganizationCodeMappingsParams,
    body: OrganizationsModel.bulkUpsertOrganizationCodeMappingsBody,
    response: {
      200: OrganizationsModel.bulkUpsertOrganizationCodeMappingsResponse200,
      207: OrganizationsModel.bulkUpsertOrganizationCodeMappingsResponse207,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Create or Update Organization Code Mappings in Bulk',
      description:
        'Create or update multiple repository path mappings for a project. Mappings with matching project, stack root, and source root are updated.',
      operationId: 'bulkUpsertOrganizationCodeMappings',
      security: [
        { auth_token: ['org:admin', 'org:ci', 'org:integrations', 'org:read', 'org:write'] },
      ],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/codeowners-associations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationCodeownersAssociationsParams,
      query: OrganizationsModel.listOrganizationCodeownersAssociationsQuery,
      response: {
        200: OrganizationsModel.listOrganizationCodeownersAssociationsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'List Code Owner Associations',
        description:
          'Return CODEOWNERS associations for projects the authenticated user is a member of. Specify `project` to filter the results.',
        operationId: 'listOrganizationCodeownersAssociations',
        security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/config/integrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationConfigIntegrationsParams,
    query: OrganizationsModel.getOrganizationConfigIntegrationsQuery,
    response: {
      200: OrganizationsModel.getOrganizationConfigIntegrationsResponse200,
      404: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Get Integration Provider Information',
      description:
        'Get integration provider information about all available integrations for an organization.',
      operationId: 'getOrganizationConfigIntegrations',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/dashboards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationDashboardsParams,
    query: OrganizationsModel.listOrganizationDashboardsQuery,
    response: {
      200: OrganizationsModel.listOrganizationDashboardsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: "List an Organization's Custom Dashboards",
      description:
        'Retrieve a list of custom dashboards that are associated with the given organization.',
      operationId: 'listOrganizationDashboards',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/dashboards', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationDashboardParams,
    body: OrganizationsModel.createOrganizationDashboardBody,
    response: {
      201: OrganizationsModel.createOrganizationDashboardResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create a New Dashboard for an Organization',
      description: 'Create a new dashboard for the given Organization',
      operationId: 'createOrganizationDashboard',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/dashboards/:dashboard_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDashboardParams,
    response: {
      200: OrganizationsModel.getOrganizationDashboardResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Dashboards'],
      summary: "Retrieve an Organization's Custom Dashboard",
      description: "Return details about an organization's custom dashboard.",
      operationId: 'getOrganizationDashboard',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationDashboardParams,
      body: OrganizationsModel.updateOrganizationDashboardBody,
      response: {
        200: OrganizationsModel.updateOrganizationDashboardResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Dashboards'],
        summary: "Edit an Organization's Custom Dashboard",
        description:
          "Edit an organization's custom dashboard as well as any bulk\nedits on widgets that may have been made. (For example, widgets\nthat have been rearranged, updated queries and fields, specific\ndisplay types, and so on.)",
        operationId: 'updateOrganizationDashboard',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .delete('/organizations/:organization_id_or_slug/dashboards/:dashboard_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationDashboardParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Dashboards'],
      summary: "Delete an Organization's Custom Dashboard",
      description: "Delete an organization's custom dashboard.",
      operationId: 'deleteOrganizationDashboard',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationDashboardRevisionsParams,
      query: OrganizationsModel.listOrganizationDashboardRevisionsQuery,
      response: {
        200: OrganizationsModel.listOrganizationDashboardRevisionsResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Dashboards'],
        summary: "List a Custom Dashboard's Revisions",
        description:
          "Return the revision history of an organization's custom dashboard, newest first.\n\nEach edit or restore of the dashboard records a revision holding the dashboard as it\nwas just before the change. Only the 10 most recent revisions are kept. Pass a\nrevision's `id` to the restore endpoint to roll the dashboard back to it.",
        operationId: 'listOrganizationDashboardRevisions',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organization_id_or_slug/dashboards/:dashboard_id/revisions/:revision_id/restore',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.restoreOrganizationDashboardRevisionParams,
      response: {
        200: OrganizationsModel.restoreOrganizationDashboardRevisionResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Dashboards'],
        summary: 'Restore a Custom Dashboard Revision',
        description:
          "Restore an organization's custom dashboard to the state saved in one of its revisions,\nreplacing its title, widgets and saved settings such as filters, and return the restored\ndashboard.\n\nThe dashboard's current state is first recorded as a new revision with the source\n`pre-restore`, so a restore can itself be undone. Restoring again records another\nrevision, so retrying a restore is not idempotent. The requesting user needs edit\naccess to the dashboard. Returns 400 if the revision can no longer be restored, for\nexample because its snapshot format is unsupported or it fails validation, and 409 if\nanother dashboard already uses the revision's title.",
        operationId: 'restoreOrganizationDashboardRevision',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/detectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationDetectorsParams,
    query: OrganizationsModel.listOrganizationDetectorsQuery,
    response: {
      200: OrganizationsModel.listOrganizationDetectorsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: "Fetch an Organization's Monitors",
      description: "List an Organization's Monitors",
      operationId: 'listOrganizationDetectors',
      security: [{ auth_token: ['alerts:read', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/detectors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationDetectorsParams,
    query: OrganizationsModel.updateOrganizationDetectorsQuery,
    body: OrganizationsModel.updateOrganizationDetectorsBody,
    response: {
      200: OrganizationsModel.updateOrganizationDetectorsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: "Mutate an Organization's Monitors",
      description: "Bulk enable or disable an Organization's Monitors",
      operationId: 'updateOrganizationDetectors',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/detectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationDetectorsParams,
    query: OrganizationsModel.deleteOrganizationDetectorsQuery,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Bulk Delete Monitors',
      description: 'Bulk delete Monitors for a given organization',
      operationId: 'deleteOrganizationDetectors',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/detectors/:detector_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDetectorParams,
    response: {
      200: OrganizationsModel.getOrganizationDetectorResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Fetch a Monitor',
      description: 'Return details on an individual monitor',
      operationId: 'getOrganizationDetector',
      security: [{ auth_token: ['alerts:read', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/detectors/:detector_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationDetectorParams,
    body: OrganizationsModel.updateOrganizationDetectorBody,
    response: {
      200: OrganizationsModel.updateOrganizationDetectorResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Update a Monitor by ID',
      description: 'Update an existing monitor',
      operationId: 'updateOrganizationDetector',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/detectors/:detector_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationDetectorParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Monitors'],
      summary: 'Delete a Monitor',
      description: 'Delete a monitor',
      operationId: 'deleteOrganizationDetector',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/discover/saved', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationDiscoverSavedQueriesParams,
    query: OrganizationsModel.listOrganizationDiscoverSavedQueriesQuery,
    response: {
      200: OrganizationsModel.listOrganizationDiscoverSavedQueriesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: "List an Organization's Discover Saved Queries",
      description:
        'Retrieve a list of saved queries that are associated with the given organization.',
      operationId: 'listOrganizationDiscoverSavedQueries',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/discover/saved', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationDiscoverSavedQueryParams,
    body: OrganizationsModel.createOrganizationDiscoverSavedQueryBody,
    response: {
      201: OrganizationsModel.createOrganizationDiscoverSavedQueryResponse201,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: 'Create a New Saved Query',
      description: 'Create a new saved query for the given organization.',
      operationId: 'createOrganizationDiscoverSavedQuery',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/discover/saved/:query_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationDiscoverSavedQueryParams,
    response: {
      200: OrganizationsModel.getOrganizationDiscoverSavedQueryResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: "Retrieve an Organization's Discover Saved Query",
      description: 'Retrieve a saved query.',
      operationId: 'getOrganizationDiscoverSavedQuery',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/discover/saved/:query_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationDiscoverSavedQueryParams,
      body: OrganizationsModel.updateOrganizationDiscoverSavedQueryBody,
      response: {
        200: OrganizationsModel.updateOrganizationDiscoverSavedQueryResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Discover'],
        summary: "Edit an Organization's Discover Saved Query",
        description: 'Modify a saved query.',
        operationId: 'updateOrganizationDiscoverSavedQuery',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .delete('/organizations/:organization_id_or_slug/discover/saved/:query_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationDiscoverSavedQueryParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Discover'],
      summary: "Delete an Organization's Discover Saved Query",
      description: 'Delete a saved query.',
      operationId: 'deleteOrganizationDiscoverSavedQuery',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/dsn-lookup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.resolveOrganizationDsnParams,
    query: OrganizationsModel.resolveOrganizationDsnQuery,
    response: {
      200: OrganizationsModel.resolveOrganizationDsnResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Resolve a DSN to Its Project',
      description:
        "Return the project and client key that a DSN belongs to. Only the DSN's public key\nis used: the host and project ID in the DSN are ignored.\n\nReturns 400 when `dsn` is missing. Returns 404 when the DSN has no public key, or\nwhen it doesn't match an active client key of an active project in this\norganization that you can access.",
      operationId: 'resolveOrganizationDsn',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/environments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationEnvironmentsParams,
    query: OrganizationsModel.listOrganizationEnvironmentsQuery,
    response: {
      200: OrganizationsModel.listOrganizationEnvironmentsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: "List an Organization's Environments",
      description: "Lists an organization's environments.",
      operationId: 'listOrganizationEnvironments',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/eventids/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.resolveOrganizationEventIdParams,
    response: {
      200: OrganizationsModel.resolveOrganizationEventIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Resolve an Event ID',
      description:
        'Resolve an event ID to its project slug, issue ID, and event details. Only projects the\ncaller can access are searched.',
      operationId: 'resolveOrganizationEventId',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationEventsParams,
    query: OrganizationsModel.listOrganizationEventsQuery,
    response: {
      200: OrganizationsModel.listOrganizationEventsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: 'Query Explore Events in Table Format',
      description:
        'Retrieves explore data for a given organization.\n\n**Note**: This endpoint is intended to get a table of results, and is not for doing a full export of data sent to\nSentry.\n\nThe `field` query parameter determines what fields will be selected in the `data` and `meta` keys of the endpoint response.\n- The `data` key contains a list of results row by row that match the `query` made\n- The `meta` key contains information about the response, including the unit or type of the fields requested\n- EAP table results may include `meta.routingHint`. Pass this opaque value unchanged as\n  `routing_hint` when fetching item details for a row in this response. It identifies how\n  the table query was routed and is omitted when no hint is available.',
      operationId: 'listOrganizationEvents',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/events-dropped', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationEventsDroppedParams,
    query: OrganizationsModel.listOrganizationEventsDroppedQuery,
    response: {
      200: OrganizationsModel.listOrganizationEventsDroppedResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: 'Query Dropped and Accepted Events/Stats by Outcome and Reason',
      description:
        '**Experimental:** This API is under active development and may change.\n\nReturn the events Sentry received but dropped (rate limited, filtered,\ninvalid, abuse, client discarded, cardinality limited) bucketed over the\nrequested interval, alongside the accepted volume per bucket so a caller\ncan compute the dropped share.\n\nSelect the dropped-data type with ``dataset`` and the bucket size with\n``interval``. Optionally scope the dropped side to one classification with\n``outcome`` (top-level) and/or ``reason`` (sub-classification within an\noutcome); the accepted volume is always returned in full.',
      operationId: 'listOrganizationEventsDropped',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/events-timeseries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationEventsTimeseriesParams,
    query: OrganizationsModel.listOrganizationEventsTimeseriesQuery,
    response: {
      200: OrganizationsModel.listOrganizationEventsTimeseriesResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: 'Query Explore Events in Timeseries Format',
      description:
        'Retrieves explore data for a given organization as a timeseries.\n\nThis endpoint can return timeseries for either 1 or many axis, and results grouped to the top events depending\non the parameters passed\n\n**Note**: For queries extending past `30d`, spanning billions of rows, or running on projects with low\nsample rates, the aggregation `yAxis=count_unique()` and filters on high-cardinality\nfields (such as `query=user.id:bc`) will not return accurate results. Use these queries for rough\nestimation only.',
      operationId: 'listOrganizationEventsTimeseries',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/external-users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationExternalUserParams,
    body: OrganizationsModel.createOrganizationExternalUserBody,
    response: {
      200: OrganizationsModel.createOrganizationExternalUserResponse200,
      201: OrganizationsModel.createOrganizationExternalUserResponse201,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Create an External User',
      description: 'Link a user from an external provider to a Sentry user.',
      operationId: 'createOrganizationExternalUser',
      security: [{ auth_token: ['org:admin', 'org:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationExternalUserParams,
      body: OrganizationsModel.updateOrganizationExternalUserBody,
      response: {
        200: OrganizationsModel.updateOrganizationExternalUserResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'Update an External User',
        description:
          'Update a user in an external provider that is currently linked to a Sentry user.',
        operationId: 'updateOrganizationExternalUser',
        security: [{ auth_token: ['org:admin', 'org:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/external-users/:external_user_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationExternalUserParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Delete an External User',
        description: 'Delete the link between a user from an external provider and a Sentry user.',
        operationId: 'deleteOrganizationExternalUser',
        security: [{ auth_token: ['org:admin', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/flags/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationFlagLogsParams,
    query: OrganizationsModel.listOrganizationFlagLogsQuery,
    response: {
      200: OrganizationsModel.listOrganizationFlagLogsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Flags'],
      summary: "List an Organization's Flag Logs",
      description:
        'Return a paginated list of feature flag changes (creations, updates and deletions)\nrecorded for an organization within the requested time range.',
      operationId: 'listOrganizationFlagLogs',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/flags/logs/:flag_log_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.retrieveOrganizationFlagLogParams,
    response: {
      200: OrganizationsModel.retrieveOrganizationFlagLogResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Flags'],
      summary: "Retrieve an Organization's Flag Log",
      description: 'Return a single feature flag change recorded for an organization.',
      operationId: 'retrieveOrganizationFlagLog',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/forwarding', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationForwardingParams,
    response: { 200: OrganizationsModel.listOrganizationForwardingResponse200 },
    detail: {
      tags: ['Integrations'],
      summary: 'Retrieve Data Forwarders for an Organization',
      description: 'Returns a list of data forwarders for an organization.',
      operationId: 'listOrganizationForwarding',
      security: [{ auth_token: ['org:read'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/forwarding', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationForwardingParams,
    body: OrganizationsModel.createOrganizationForwardingBody,
    response: {
      201: OrganizationsModel.createOrganizationForwardingResponse201,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Create a Data Forwarder for an Organization',
      description:
        'Creates a new data forwarder for an organization.\nOnly one data forwarder can be created per provider for a given organization.\n\nProject-specific overrides can only be created after creating the data forwarder.',
      operationId: 'createOrganizationForwarding',
      security: [{ auth_token: ['org:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationForwardingParams,
      body: OrganizationsModel.updateOrganizationForwardingBody,
      response: {
        200: OrganizationsModel.updateOrganizationForwardingResponse200,
        400: t.Void(),
        403: t.Void(),
      },
      detail: {
        tags: ['Integrations'],
        summary: 'Update a Data Forwarder for an Organization',
        description:
          "Updates a data forwarder for an organization or update a project-specific override.\nUpdates to the data forwarder's configuration require `org:write` permissions, and the entire\nconfiguration to be provided, including the `project_ids` field.\n\nTo configure project-specific overrides, specify only the following fields:\n\n  - 'project_id': The ID of the project to create/modify the override for.\n  - 'overrides': Follows the same format as `config` but all provider fields are optional, since only specified fields are overridden.\n  - 'is_enabled': To enable/disable the forwarder for events on the specific project.\n\nOverrides can be performed with `project:write` permissions on the project being modified.",
        operationId: 'updateOrganizationForwarding',
        security: [{ auth_token: ['org:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/forwarding/:data_forwarder_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationForwardingParams,
      response: { 204: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Delete a Data Forwarder for an Organization',
        description:
          'Deletes a data forwarder for an organization. All project-specific overrides will be deleted as well.',
        operationId: 'deleteOrganizationForwarding',
        security: [{ auth_token: ['org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/group-search-views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationIssueViewsParams,
    query: OrganizationsModel.listOrganizationIssueViewsQuery,
    response: {
      200: OrganizationsModel.listOrganizationIssueViewsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: 'List Issue Views',
      description:
        "Return the current organization member's issue views, with starred views first. Set\n`createdBy=others` to list organization-visible views created by other members instead.",
      operationId: 'listOrganizationIssueViews',
      security: [{ auth_token: ['member:read', 'member:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/group-search-views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationIssueViewParams,
    body: OrganizationsModel.createOrganizationIssueViewBody,
    response: {
      201: OrganizationsModel.createOrganizationIssueViewResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: 'Create an Issue View',
      description: 'Create a new custom view for the current organization member.',
      operationId: 'createOrganizationIssueView',
      security: [{ auth_token: ['member:read', 'member:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/integrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationIntegrationsParams,
    query: OrganizationsModel.listOrganizationIntegrationsQuery,
    response: { 200: OrganizationsModel.listOrganizationIntegrationsResponse200, 400: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: "List an Organization's Available Integrations",
      description: 'Lists all the available Integrations for an Organization.',
      operationId: 'listOrganizationIntegrations',
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/integrations/:integration_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationIntegrationParams,
    response: { 200: OrganizationsModel.getOrganizationIntegrationResponse200 },
    detail: {
      tags: ['Integrations'],
      summary: 'Retrieve an Integration for an Organization',
      description:
        'OrganizationIntegrationBaseEndpoints expect both Integration and\nOrganizationIntegration DB entries to exist for a given organization and\nintegration_id.',
      operationId: 'getOrganizationIntegration',
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
    },
  })
  .delete(
    '/organizations/:organization_id_or_slug/integrations/:integration_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationIntegrationParams,
      response: { 204: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Delete an Integration for an Organization',
        description:
          'OrganizationIntegrationBaseEndpoints expect both Integration and\nOrganizationIntegration DB entries to exist for a given organization and\nintegration_id.',
        operationId: 'deleteOrganizationIntegration',
        security: [{ auth_token: ['org:admin', 'org:integrations'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channel-validate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.validateOrganizationIntegrationChannelParams,
      query: OrganizationsModel.validateOrganizationIntegrationChannelQuery,
      response: {
        200: OrganizationsModel.validateOrganizationIntegrationChannelResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        summary: 'Validate a Messaging Channel for an Integration',
        description:
          '**Experimental:** This API is under active development and may change.\n\nValidate whether a channel exists for the given integration.',
        operationId: 'validateOrganizationIntegrationChannel',
        security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/channels',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIntegrationChannelsParams,
      response: {
        200: OrganizationsModel.listOrganizationIntegrationChannelsResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        summary: 'List Messaging Channels for an Integration',
        description:
          '**Experimental:** This API is under active development and may change.\n\nList all messaging channels for an integration.',
        operationId: 'listOrganizationIntegrationChannels',
        security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/integrations/:integration_id/repos',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIntegrationRepositoriesParams,
      query: OrganizationsModel.listOrganizationIntegrationRepositoriesQuery,
      response: {
        200: OrganizationsModel.listOrganizationIntegrationRepositoriesResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        summary: 'List Repositories Available to an Integration',
        description:
          "**Experimental:** This API is under active development and may change.\n\nGet the list of repositories available in an integration\n````````````````````````````````````````````````````````\n\nGets all repositories that an integration makes available,\nand indicates whether or not you can search repositories\nby name.\n\n:qparam string search: Name fragment to search repositories by.\n:qparam bool installableOnly: If true, return only repositories that can be installed.\n                              If false or not provided, return all repositories.\n:qparam bool accessibleOnly: If true, only return repositories that the integration\n                             installation has access to, filtering locally instead of\n                             using the provider's search API which may return results\n                             beyond the installation's scope.",
        operationId: 'listOrganizationIntegrationRepositories',
        security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationIssuesParams,
    query: OrganizationsModel.listOrganizationIssuesQuery,
    response: {
      200: OrganizationsModel.listOrganizationIssuesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: "List an Organization's Issues",
      description:
        'Return a list of issues for an organization. All parameters are supplied as query string parameters. A default query of `is:unresolved` is applied. To return all results, use an empty query value (i.e. ``?query=`). ',
      operationId: 'listOrganizationIssues',
      security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/issues', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationIssuesParams,
    query: OrganizationsModel.updateOrganizationIssuesQuery,
    body: OrganizationsModel.updateOrganizationIssuesBody,
    response: {
      200: OrganizationsModel.updateOrganizationIssuesResponse200,
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: "Bulk Mutate an Organization's Issues",
      description:
        "Bulk mutate various attributes on a maxmimum of 1000 issues. \n- For non-status updates, the `id` query parameter is required. \n- For status updates, the `id` query parameter may be omitted to update issues that match the filtering. \nIf any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.",
      operationId: 'updateOrganizationIssues',
      security: [{ auth_token: ['event:admin', 'event:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationIssuesParams,
    query: OrganizationsModel.deleteOrganizationIssuesQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: "Bulk Remove an Organization's Issues",
      description:
        "Permanently remove the given issues. If IDs are provided, queries and filtering will be ignored. If any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.",
      operationId: 'deleteOrganizationIssues',
      security: [{ auth_token: ['event:admin'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationMembersParams,
    query: OrganizationsModel.listOrganizationMembersQuery,
    response: {
      200: OrganizationsModel.listOrganizationMembersResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's Members",
      description:
        'List all organization members.\n\nResponse includes pending invites that are approved by organization owners or managers but waiting to be accepted by the invitee.',
      operationId: 'listOrganizationMembers',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.addOrganizationMemberParams,
    body: OrganizationsModel.addOrganizationMemberBody,
    response: {
      201: OrganizationsModel.addOrganizationMemberResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Add a Member to an Organization',
      description: 'Add or invite a member to an organization.',
      operationId: 'addOrganizationMember',
      security: [{ auth_token: ['member:admin', 'member:invite', 'member:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationMemberParams,
    response: {
      200: OrganizationsModel.getOrganizationMemberResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve an Organization Member',
      description:
        "Retrieve an organization member's details.\n\nResponse will be a pending invite if it has been approved by organization owners or managers but is waiting to be accepted by the invitee.",
      operationId: 'getOrganizationMember',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/members/:member_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationMemberParams,
    body: OrganizationsModel.updateOrganizationMemberBody,
    response: {
      200: OrganizationsModel.updateOrganizationMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "Update an Organization Member's Roles",
      description:
        "Update a member's [organization-level](https://docs.sentry.io/organization/membership/#organization-level-roles) and [team-level](https://docs.sentry.io/organization/membership/#team-level-roles) roles.\n\nNote that for changing organization-roles, this endpoint is restricted to\n[user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens).\nAdditionally, both the original and desired organization role must have\nthe same or lower permissions than the role of the organization user making the request\n\nFor example, an organization Manager may change someone's role from\nMember to Manager, but not to Owner.",
      operationId: 'updateOrganizationMember',
      security: [{ auth_token: ['member:admin', 'member:invite', 'member:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationMemberParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an Organization Member',
      description: 'Remove an organization member.',
      operationId: 'deleteOrganizationMember',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .put(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationMemberTeamParams,
      body: OrganizationsModel.updateOrganizationMemberTeamBody,
      response: {
        200: OrganizationsModel.updateOrganizationMemberTeamResponse200,
        400: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Teams'],
        summary: "Update an Organization Member's Team Role",
        description:
          'The relevant organization member must already be a part of the team.\n\nNote that for organization admins, managers, and owners, they are\nautomatically granted a minimum team role of `admin` on all teams they\nare part of. Read more about [team roles](https://docs.sentry.io/product/teams/roles/).',
        operationId: 'updateOrganizationMemberTeam',
        security: [
          {
            auth_token: [
              'member:admin',
              'member:read',
              'member:write',
              'org:admin',
              'org:read',
              'org:write',
              'team:admin',
              'team:write',
            ],
          },
        ],
      },
    },
  )
  .post(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.addOrganizationMemberTeamParams,
      response: {
        201: OrganizationsModel.addOrganizationMemberTeamResponse201,
        202: t.Void(),
        204: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Teams'],
        summary: 'Add an Organization Member to a Team',
        description:
          'This request can return various success codes depending on the context of the team:\n- **`201`**: The member has been successfully added.\n- **`202`**: The member needs permission to join the team and an access request\nhas been generated.\n- **`204`**: The member is already on the team.\n\nIf the team is provisioned through an identity provider, the member cannot join the\nteam through Sentry.\n\nNote the permission scopes vary depending on the organization setting `"Open Membership"`\nand the type of authorization token. The following table outlines the accepted scopes.\n<table style="width: 100%;">\n<thead>\n    <tr>\n    <th style="width: 33%;"></th>\n    <th colspan="2" style="text-align: center; font-weight: bold; width: 33%;">Open Membership</th>\n    </tr>\n</thead>\n<tbody>\n    <tr>\n    <td style="width: 34%;"></td>\n    <td style="text-align: center; font-weight: bold; width: 33%;">On</td>\n    <td style="text-align: center; font-weight: bold; width: 33%;">Off</td>\n    </tr>\n    <tr>\n    <td style="text-align: center; font-weight: bold; vertical-align: middle;"><a\n    href="https://docs.sentry.io/account/auth-tokens/#internal-integrations">Internal Integration Token</a></td>\n    <td style="text-align: left; width: 33%;">\n        <ul style="list-style-type: none; padding-left: 0;">\n        <li><strong style="color: #9c5f99;">&bull; org:read</strong></li>\n        </ul>\n    </td>\n    <td style="text-align: left; width: 33%;">\n        <ul style="list-style-type: none; padding-left: 0;">\n        <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>\n        <li><strong style="color: #9c5f99;">&bull; team:write</strong></li>\n        </ul>\n    </td>\n    </tr>\n    <tr>\n    <td style="text-align: center; font-weight: bold; vertical-align: middle;"><a\n    href="https://docs.sentry.io/account/auth-tokens/#user-auth-tokens">User Auth Token</a></td>\n    <td style="text-align: left; width: 33%;">\n        <ul style="list-style-type: none; padding-left: 0;">\n        <li><strong style="color: #9c5f99;">&bull; org:read</strong></li>\n        </ul>\n    </td>\n    <td style="text-align: left; width: 33%;">\n        <ul style="list-style-type: none; padding-left: 0;">\n        <li><strong style="color: #9c5f99;">&bull; org:read*</strong></li>\n        <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>\n        <li><strong style="color: #9c5f99;">&bull; org:read +</strong></li>\n        <li><strong style="color: #9c5f99;">&nbsp; &nbsp;team:write**</strong></li>\n        </ul>\n    </td>\n    </tr>\n</tbody>\n</table>\n\n\n*Organization members are restricted to this scope. When sending a request, it will always\nreturn a 202 and request an invite to the team.\n\n\n\\*\\*Team Admins must have both **`org:read`** and **`team:write`** scopes in their user\nauthorization token to add members to their teams.',
        operationId: 'addOrganizationMemberTeam',
        security: [{ auth_token: ['org:read', 'org:write', 'team:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/members/:member_id/teams/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationMemberTeamParams,
      response: {
        200: OrganizationsModel.deleteOrganizationMemberTeamResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Teams'],
        summary: 'Delete an Organization Member from a Team',
        description:
          'Delete an organization member from a team.\n\nNote the permission scopes vary depending on the type of authorization token. The following\ntable outlines the accepted scopes.\n<table style="width: 100%;">\n    <tr style="width: 50%;">\n        <td style="width: 50%; text-align: center; font-weight: bold; vertical-align: middle;"><a href="https://docs.sentry.io/api/auth/#auth-tokens">Org Auth Token</a></td>\n        <td style="width: 50%; text-align: left;">\n            <ul style="list-style-type: none; padding-left: 0;">\n                <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; org:admin</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; team:admin</strong></li>\n            </ul>\n        </td>\n    </tr>\n    <tr style="width: 50%;">\n        <td style="width: 50%; text-align: center; font-weight: bold; vertical-align: middle;"><a href="https://docs.sentry.io/api/auth/#user-authentication-tokens">User Auth Token</a></td>\n        <td style="width: 50%; text-align: left;">\n            <ul style="list-style-type: none; padding-left: 0;">\n                <li><strong style="color: #9c5f99;">&bull; org:read*</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; org:admin</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; team:admin</strong></li>\n                <li><strong style="color: #9c5f99;">&bull; org:read + team:admin**</strong></li>\n            </ul>\n        </td>\n    </tr>\n</table>\n\n\n\\***`org:read`** can only be used to remove yourself from the teams you are a member of.\n\n\n\\*\\*Team Admins must have both **`org:read`** and **`team:admin`** scopes in their user\nauthorization token to delete members from their teams.',
        operationId: 'deleteOrganizationMemberTeam',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write', 'team:admin'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/monitors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationMonitorsParams,
    query: OrganizationsModel.listOrganizationMonitorsQuery,
    response: {
      200: OrganizationsModel.listOrganizationMonitorsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Crons'],
      summary: 'Retrieve Monitors for an Organization',
      description:
        'Lists monitors, including nested monitor environments. May be filtered to a project or environment.',
      operationId: 'listOrganizationMonitors',
      security: [{ auth_token: ['alerts:read', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/monitors', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationMonitorParams,
    body: OrganizationsModel.createOrganizationMonitorBody,
    response: {
      201: OrganizationsModel.createOrganizationMonitorResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Crons'],
      summary: 'Create a Monitor',
      description: 'Create a new monitor.',
      operationId: 'createOrganizationMonitor',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationMonitorParams,
      query: OrganizationsModel.getOrganizationMonitorQuery,
      response: {
        200: OrganizationsModel.getOrganizationMonitorResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Retrieve a Monitor',
        description: 'Retrieves details for a monitor.',
        operationId: 'getOrganizationMonitor',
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
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationMonitorParams,
      body: OrganizationsModel.updateOrganizationMonitorBody,
      response: {
        200: OrganizationsModel.updateOrganizationMonitorResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Update a Monitor',
        description: 'Update a monitor.',
        operationId: 'updateOrganizationMonitor',
        security: [{ auth_token: ['alerts:write', 'project:admin', 'project:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationMonitorParams,
      query: OrganizationsModel.deleteOrganizationMonitorQuery,
      response: { 202: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Crons'],
        summary: 'Delete a Monitor or Monitor Environments',
        description: 'Delete a monitor or monitor environments.',
        operationId: 'deleteOrganizationMonitor',
        security: [{ auth_token: ['alerts:write', 'project:admin', 'project:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/monitors/:monitor_id_or_slug/checkins',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationMonitorCheckinsParams,
      query: OrganizationsModel.listOrganizationMonitorCheckinsQuery,
      response: {
        200: OrganizationsModel.listOrganizationMonitorCheckinsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Crons'],
        summary: 'Retrieve Check-Ins for a Monitor',
        description: 'Retrieve a list of check-ins for a monitor',
        operationId: 'listOrganizationMonitorCheckins',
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
  .post('/organizations/:organization_id_or_slug/notebooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.CreateANotebookParams,
    body: OrganizationsModel.CreateANotebookBody,
    response: {
      200: OrganizationsModel.CreateANotebookResponse200,
      201: OrganizationsModel.CreateANotebookResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Notebooks'],
      description:
        "**Experimental:** This API is under active development and may change.\n\nCreate a blank notebook, or a notebook for a producer's source. Returns 201 with\nnotebook details, blocks, parameters, and orchestration summary, or 200 when an active\nnotebook for the same source already exists. Requires a user or service account.\nRequires the organizations:investigations feature and open organization membership.",
      operationId: 'Create a Notebook',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/notebooks/:notebook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.RetrieveANotebookParams,
    response: {
      200: OrganizationsModel.RetrieveANotebookResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Notebooks'],
      description:
        '**Experimental:** This API is under active development and may change.\n\nReturn notebook metadata, source context, filters, project IDs, parameter definitions\nand saved values, and ordered active blocks. Poll this endpoint for notebook and block\noutput updates. Requires the organizations:investigations feature and open organization\nmembership.',
      operationId: 'Retrieve a Notebook',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.CreateANotebookBlockParams,
      body: OrganizationsModel.CreateANotebookBlockBody,
      response: {
        200: OrganizationsModel.CreateANotebookBlockResponse200,
        201: OrganizationsModel.CreateANotebookBlockResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Notebooks'],
        description:
          "**Experimental:** This API is under active development and may change.\n\nAppend a text or query block to an active investigation, using notebookVersion for\nconcurrency. A producer sends key and revision instead to write its text block: the\nsame key updates the block, overwriting user edits and bringing back a deleted block,\nand a block with a newer revision returns 409. Returns 201 with the new block, or 200\nwhen a producer's write updates one; fetch investigation details for the updated\nnotebook version. Requires a user or service account; key and revision require a\nservice account or Seer agent token. Requires the\norganizations:investigations feature and open organization membership.",
        operationId: 'Create a Notebook Block',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.UpdateANotebookBlockParams,
      body: OrganizationsModel.UpdateANotebookBlockBody,
      response: {
        200: OrganizationsModel.UpdateANotebookBlockResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Notebooks'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nUpdate at least one of title, content, generationPrompt, config, or display. Send both\nnotebook and block versions. The block kind cannot change. Returns the updated block.\nRequires a user or service account. Requires the organizations:investigations feature\nand open organization membership.',
        operationId: 'Update a Notebook Block',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/:block_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.DeleteANotebookBlockParams,
      body: OrganizationsModel.DeleteANotebookBlockBody,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Notebooks'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nSoft-delete an active block using notebook and block versions. Active executions and\nother state conflicts return 409. Returns no body. Requires a user or service account.\nRequires the organizations:investigations feature and open organization membership.',
        operationId: 'Delete a Notebook Block',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organization_id_or_slug/notebooks/:notebook_id/blocks/order',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.ReorderNotebookBlocksParams,
      body: OrganizationsModel.ReorderNotebookBlocksBody,
      response: {
        200: OrganizationsModel.ReorderNotebookBlocksResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Notebooks'],
        description:
          '**Experimental:** This API is under active development and may change.\n\nSet the order of all active blocks. Supply every active block ID exactly once and the\ncurrent notebook version. Returns the updated notebook with ordered blocks. Requires a\nuser or service account. Requires the organizations:investigations feature and open\norganization membership.',
        operationId: 'Reorder Notebook Blocks',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/notifications/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationNotificationsActionsParams,
    query: OrganizationsModel.listOrganizationNotificationsActionsQuery,
    response: {
      201: OrganizationsModel.listOrganizationNotificationsActionsResponse201,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Spike Protection'],
      summary: 'List Spike Protection Notifications',
      description:
        'Returns all Spike Protection Notification Actions for an organization.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.\n\nYou can use the `project` query parameter with project IDs or slugs to filter for certain projects.\nA legacy project slug query parameter is also supported and takes priority if both are present.',
      operationId: 'listOrganizationNotificationsActions',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/notifications/actions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationNotificationsActionParams,
    body: OrganizationsModel.createOrganizationNotificationsActionBody,
    response: {
      201: OrganizationsModel.createOrganizationNotificationsActionResponse201,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Spike Protection'],
      summary: 'Create a Spike Protection Notification Action',
      description:
        'Creates a new Notification Action for Spike Protection.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.',
      operationId: 'createOrganizationNotificationsAction',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationNotificationsActionParams,
      response: { 200: OrganizationsModel.getOrganizationNotificationsActionResponse200 },
      detail: {
        tags: ['Spike Protection'],
        summary: 'Retrieve a Spike Protection Notification Action',
        description:
          'Returns a serialized Spike Protection Notification Action object.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.',
        operationId: 'getOrganizationNotificationsAction',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationNotificationsActionParams,
      body: OrganizationsModel.updateOrganizationNotificationsActionBody,
      response: {
        202: OrganizationsModel.updateOrganizationNotificationsActionResponse202,
        400: t.Void(),
      },
      detail: {
        tags: ['Spike Protection'],
        summary: 'Update a Spike Protection Notification Action',
        description:
          'Updates a Spike Protection Notification Action.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.',
        operationId: 'updateOrganizationNotificationsAction',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/notifications/actions/:action_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationNotificationsActionParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Spike Protection'],
        summary: 'Delete a Spike Protection Notification Action',
        description:
          'Deletes a Spike Protection Notification Action.\n\nNotification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry.\nFor example, organization owners and managers can receive an email when a spike occurs.',
        operationId: 'deleteOrganizationNotificationsAction',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/org-auth-tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationAuthTokensParams,
    response: {
      200: OrganizationsModel.listOrganizationAuthTokensResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's Org Auth Tokens",
      description:
        "Return an organization's active org auth tokens, most recently used first, with\ntokens that were never used last. The list is not paginated.\n\nThe response never includes a token's value, only its last four characters. The full\ntoken is returned once, by the request that creates it.\n\nOrg auth tokens can be managed from a signed-in session, or with an OAuth application\ntoken that has the `org:tokens` scope in addition to one of the scopes listed here.\nPersonal auth tokens, org auth tokens and integration tokens can't call this endpoint\nand get a 403.",
      operationId: 'listOrganizationAuthTokens',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/org-auth-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationAuthTokenParams,
    body: OrganizationsModel.createOrganizationAuthTokenBody,
    response: {
      201: OrganizationsModel.createOrganizationAuthTokenResponse201,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an Org Auth Token',
      description:
        "Create an org auth token for an organization, for tools such as CI pipelines.\n\nThe response includes the full token in `token`. This is the only time the token is\nreturned: store it securely, because it can't be retrieved again.\n\nOrg auth tokens aren't tied to a member and keep working after the member who\ncreated them leaves the organization, so they can only be granted `org:ci`. Every new\ntoken is recorded in the organization's audit log, and every organization owner is\nemailed about it. Sending the same request again creates another token.\n\nOrg auth tokens can be managed from a signed-in session, or with an OAuth application\ntoken that has the `org:tokens` scope in addition to one of the scopes listed here.\nAn OAuth application token can only create a token with scopes that it holds itself;\notherwise the request gets a 403. Personal auth tokens, org auth tokens and\nintegration tokens can't call this endpoint and get a 403.",
      operationId: 'createOrganizationAuthToken',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/org-auth-tokens/:token_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationAuthTokenParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Revoke an Org Auth Token',
      description:
        "Revoke an organization's org auth token, so it can no longer authenticate requests.\nThe revocation is recorded in the organization's audit log. Revoking a token that\nwas already revoked returns 404.\n\nOrg auth tokens can be managed from a signed-in session, or with an OAuth application\ntoken that has the `org:tokens` scope in addition to one of the scopes listed here.\nPersonal auth tokens, org auth tokens and integration tokens can't call this endpoint\nand get a 403.",
      operationId: 'deleteOrganizationAuthToken',
      security: [{ auth_token: ['org:admin', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/install-details',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodArtifactInstallDetailsParams,
      response: {
        200: OrganizationsModel.getOrganizationPreprodArtifactInstallDetailsResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Retrieve install info for a given artifact',
        description:
          'Retrieve install info for a given artifact.\n\nReturns distribution and installation details for a specific preprod artifact,\nincluding whether the artifact is installable, the install URL, download count,\nand iOS-specific code signing information.',
        operationId: 'getOrganizationPreprodArtifactInstallDetails',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/:artifact_id/size-analysis',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodArtifactSizeAnalysisParams,
      query: OrganizationsModel.getOrganizationPreprodArtifactSizeAnalysisQuery,
      response: {
        200: OrganizationsModel.getOrganizationPreprodArtifactSizeAnalysisResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Mobile Builds'],
        summary: 'Retrieve Size Analysis results for a given artifact',
        description:
          'Retrieve size analysis results for a given artifact.\n\nReturns size metrics including download size, install size, and optional insights.\nWhen a base artifact exists (either from commit comparison or via the `baseArtifactId` parameter),\ncomparison data showing size differences is included.\n\nThe response `state` field indicates the analysis status:\n- `PENDING`: Analysis has not started yet.\n- `PROCESSING`: Analysis is currently running.\n- `FAILED` / `NOT_RAN`: Analysis did not complete; `errorCode` and `errorMessage` are included.\n- `COMPLETED`: Analysis finished successfully with full size data.',
        operationId: 'getOrganizationPreprodArtifactSizeAnalysis',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodArtifactSnapshotParams,
      query: OrganizationsModel.getOrganizationPreprodArtifactSnapshotQuery,
      response: {
        200: OrganizationsModel.getOrganizationPreprodArtifactSnapshotResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Retrieve Snapshot details',
        description:
          'Retrieve full details for a snapshot, including categorized image lists\nand comparison status.\n\nWhen a comparison exists (`comparison_type` is `diff`), images are\ncategorized into `changed`, `added`, `removed`, `renamed`, `unchanged`,\n`errored`, and `skipped` lists with counts, and the top-level `images`\narray is empty because those images are already present in the\ncategorized lists. For `solo` and `waiting_for_base` snapshots the\ncategorized lists are empty and `images` is the only populated source.\n`image_count` is accurate in all modes.\n\nUse `compact_metadata=1` to strip image objects down to `display_name`,\n`image_file_name`, `group`, and `description` only.\n\nThis endpoint requires a bearer token with `project:read` access.',
        operationId: 'getOrganizationPreprodArtifactSnapshot',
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
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationPreprodArtifactSnapshotParams,
      response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Snapshots'],
        summary: 'Delete a Snapshot',
        description:
          'Delete a snapshot and all associated data (images, comparisons, metrics).\n\nThis is a permanent, irreversible operation. The snapshot and its images\nwill no longer be accessible after deletion.\n\nThis endpoint requires a bearer token with `project:write` access.',
        operationId: 'deleteOrganizationPreprodArtifactSnapshot',
        security: [{ auth_token: ['project:admin', 'project:releases'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodSnapshotArchiveStatusParams,
      response: {
        200: OrganizationsModel.getOrganizationPreprodSnapshotArchiveStatusResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: "Retrieve a Snapshot Archive's Status",
        description:
          "**Experimental:** This API is under active development and may change.\n\nCheck whether the zip archive of a snapshot's images is ready to download.\n\nStart building the archive with a POST to this endpoint. Returns 404 when the\nsnapshot doesn't exist, the requester can't access its project, or it has no image\nmanifest.",
        operationId: 'getOrganizationPreprodSnapshotArchiveStatus',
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
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/archive',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.startOrganizationPreprodSnapshotArchiveParams,
      response: {
        202: OrganizationsModel.startOrganizationPreprodSnapshotArchiveResponse202,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Build a Snapshot Archive',
        description:
          "**Experimental:** This API is under active development and may change.\n\nStart building a zip archive of a snapshot's images and its manifest.\n\nThe archive is built in the background, and the requesting user gets an email with\na download link when it's ready. Poll the GET method of this endpoint to see when it's\nready. Each request starts another build and sends another email.\n\nReturns 404 when the snapshot doesn't exist, the requester can't access its project,\nor it has no image manifest, and 503 when the build couldn't be queued.",
        operationId: 'startOrganizationPreprodSnapshotArchive',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/:snapshot_id/images/:image_identifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodArtifactSnapshotImageParams,
      response: {
        200: OrganizationsModel.getOrganizationPreprodArtifactSnapshotImageResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Retrieve Snapshot image detail',
        description:
          'Retrieve detailed information for a single image within a snapshot.\n\nThe `image_identifier` can be either the image filename or its content\nhash. The response includes head and base image metadata, comparison\nstatus, diff image URL, diff percentage, and previous filename for\nrenames.\n\nThis endpoint uses a flat response format with nullable fields designed\nfor LLM/MCP consumers.\n\nThis endpoint requires a bearer token with `project:read` access.',
        operationId: 'getOrganizationPreprodArtifactSnapshotImage',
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
    '/organizations/:organization_id_or_slug/preprodartifacts/snapshots/latest-base',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreprodArtifactSnapshotLatestBaseParams,
      query: OrganizationsModel.getOrganizationPreprodArtifactSnapshotLatestBaseQuery,
      response: {
        200: OrganizationsModel.getOrganizationPreprodArtifactSnapshotLatestBaseResponse200,
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Snapshots'],
        summary: 'Retrieve latest base Snapshot',
        description:
          'Retrieve the most recent base snapshot for a given app.\n\nA base snapshot is one uploaded without a `base_sha` (i.e., a snapshot\nfrom a base branch like `main`). Use the optional `branch` and `project`\nparameters to narrow the search.\n\nThe response includes the full image list with download URLs. Use\n`compact_metadata=1` to reduce image metadata.\n\nThis endpoint requires a bearer token with `project:read` access.',
        operationId: 'getOrganizationPreprodArtifactSnapshotLatestBase',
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
  .get('/organizations/:organization_id_or_slug/profiling/chunks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationProfilingChunksParams,
    query: OrganizationsModel.listOrganizationProfilingChunksQuery,
    response: {
      200: OrganizationsModel.listOrganizationProfilingChunksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Profiling'],
      summary: 'Retrieve Profile Chunks for an Organization',
      description:
        'Retrieve continuous profiling data for a profiler over a time range.\n\nExactly one project must be specified via the `project` query parameter.\n\nRequires continuous profiling to be enabled for the organization.',
      operationId: 'listOrganizationProfilingChunks',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/profiling/flamegraph', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationProfilingFlamegraphParams,
    query: OrganizationsModel.getOrganizationProfilingFlamegraphQuery,
    response: {
      200: OrganizationsModel.getOrganizationProfilingFlamegraphResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Profiling'],
      summary: 'Retrieve a Flamegraph for an Organization',
      description:
        'Retrieve an aggregated flamegraph for the organization, built from the\nrequested data source (transactions, profiles, functions, or spans).\n\nPass `expand=metrics` to include aggregated function metrics in the response.\n\nRequires profiling to be enabled for the organization.',
      operationId: 'getOrganizationProfilingFlamegraph',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/project-keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationProjectKeysParams,
    query: OrganizationsModel.listOrganizationProjectKeysQuery,
    response: {
      200: OrganizationsModel.listOrganizationProjectKeysResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's Client Keys",
      description:
        "Return a list of client keys (DSNs) for all projects in an organization.\n\nThis paginated endpoint lists client keys across all projects in an organization. Each key includes the project ID\nto identify which project it belongs to.\n\nQuery Parameters:\n- team: Filter by team slug or ID to get keys only for that team's projects\n- status: Filter by 'active' or 'inactive' to get keys with specific status",
      operationId: 'listOrganizationProjectKeys',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationProjectsParams,
    query: OrganizationsModel.listOrganizationProjectsQuery,
    response: {
      200: OrganizationsModel.listOrganizationProjectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's Projects",
      description: 'Return a list of projects bound to a organization.',
      operationId: 'listOrganizationProjects',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationProjectParams,
    body: OrganizationsModel.createOrganizationProjectBody,
    response: {
      201: OrganizationsModel.createOrganizationProjectResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a Project for an Organization',
      description:
        'Create a new project for an organization. A personal team (`team-{username}`) is automatically created for the caller with Team Admin role, and the project is bound to it. If the org has member project creation disabled (`disable_member_project_creation`), `org:write` scope is required.',
      operationId: 'createOrganizationProject',
      security: [{ auth_token: ['project:admin', 'project:read', 'project:write'] }],
    },
  })
  .post(
    '/organizations/:organization_id_or_slug/projects/:project_id_or_slug/detectors',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationProjectDetectorParams,
      body: OrganizationsModel.createOrganizationProjectDetectorBody,
      response: {
        201: OrganizationsModel.createOrganizationProjectDetectorResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Monitors'],
        summary: 'Create a Monitor for a Project',
        description: 'Create a Monitor for a project',
        operationId: 'createOrganizationProjectDetector',
        security: [{ auth_token: ['alerts:write', 'project:admin', 'project:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/relay_usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationRelayUsageParams,
    response: { 200: OrganizationsModel.listOrganizationRelayUsageResponse200, 404: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's trusted Relays",
      description: 'Return a list of trusted relays bound to an organization.',
      operationId: 'listOrganizationRelayUsage',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/release-threshold-statuses',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationReleaseThresholdStatusesParams,
      query: OrganizationsModel.listOrganizationReleaseThresholdStatusesQuery,
      response: {
        200: OrganizationsModel.listOrganizationReleaseThresholdStatusesResponse200,
        400: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Retrieve Statuses of Release Thresholds (Alpha)',
        description:
          "**Experimental:** This API is under active development and may change.\n\nList all derived statuses of releases that fall within the provided start/end datetimes.\n\nConstructs a response key'd off \\{`release_version`\\}-\\{`project_slug`\\} that lists thresholds with their status for *specified* projects.\nEach returned enriched threshold will contain the full serialized `release_threshold` instance as well as it's derived health statuses.",
        operationId: 'listOrganizationReleaseThresholdStatuses',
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
  .get('/organizations/:organization_id_or_slug/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationReleasesParams,
    query: OrganizationsModel.listOrganizationReleasesQuery,
    response: {
      200: OrganizationsModel.listOrganizationReleasesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Releases'],
      summary: "List an Organization's Releases",
      description: 'Return a list of releases for a given organization, sorted by most recent.',
      operationId: 'listOrganizationReleases',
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
  })
  .post('/organizations/:organization_id_or_slug/releases', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationReleaseParams,
    body: OrganizationsModel.createOrganizationReleaseBody,
    response: {
      201: OrganizationsModel.createOrganizationReleaseResponse201,
      208: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Releases'],
      summary: 'Create a New Release for an Organization',
      description:
        'Create a new release for the given organization. Releases are used by Sentry to\nimprove error reporting by correlating first-seen events with the release that may\nhave introduced them, and are required for source maps and other debug features.\n\nRelease versions that are the same across multiple projects within an organization\nare treated as the same release in Sentry.',
      operationId: 'createOrganizationRelease',
      security: [{ auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/releases/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationReleaseParams,
    query: OrganizationsModel.getOrganizationReleaseQuery,
    response: {
      200: OrganizationsModel.getOrganizationReleaseResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Releases'],
      summary: "Retrieve an Organization's Release",
      description: 'Return details on an individual release.',
      operationId: 'getOrganizationRelease',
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
  })
  .put('/organizations/:organization_id_or_slug/releases/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationReleaseParams,
    body: OrganizationsModel.updateOrganizationReleaseBody,
    response: {
      200: OrganizationsModel.updateOrganizationReleaseResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Releases'],
      summary: "Update an Organization's Release",
      description:
        'Update a release. This can change some metadata associated with\nthe release (the ref, url, and dates).',
      operationId: 'updateOrganizationRelease',
      security: [{ auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/releases/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationReleaseParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Releases'],
      summary: "Delete an Organization's Release",
      description: 'Permanently remove a release and all of its files.',
      operationId: 'deleteOrganizationRelease',
      security: [{ auth_token: ['project:admin', 'project:releases'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationReleaseCommitsParams,
      query: OrganizationsModel.listOrganizationReleaseCommitsQuery,
      response: {
        200: OrganizationsModel.listOrganizationReleaseCommitsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "List an Organization Release's Commits",
        description: 'Retrieve a list of commits for a given release.',
        operationId: 'listOrganizationReleaseCommits',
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
    '/organizations/:organization_id_or_slug/releases/:version/deploys',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationReleaseDeploysParams,
      query: OrganizationsModel.listOrganizationReleaseDeploysQuery,
      response: { 200: OrganizationsModel.listOrganizationReleaseDeploysResponse200 },
      detail: {
        tags: ['Releases'],
        summary: "List a Release's Deploys",
        description: 'Returns a list of deploys based on the organization, version, and project.',
        operationId: 'listOrganizationReleaseDeploys',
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
    '/organizations/:organization_id_or_slug/releases/:version/deploys',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.createOrganizationReleaseDeployParams,
      body: OrganizationsModel.createOrganizationReleaseDeployBody,
      response: {
        201: OrganizationsModel.createOrganizationReleaseDeployResponse201,
        400: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Create a Deploy',
        description: 'Create a deploy for a given release.',
        operationId: 'createOrganizationReleaseDeploy',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationReleaseFilesParams,
      query: OrganizationsModel.listOrganizationReleaseFilesQuery,
      response: {
        200: OrganizationsModel.listOrganizationReleaseFilesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "List an Organization's Release Files",
        description: 'Retrieve a list of files for a given release.',
        operationId: 'listOrganizationReleaseFiles',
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
    '/organizations/:organization_id_or_slug/releases/:version/files',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.uploadOrganizationReleaseFileParams,
      body: OrganizationsModel.uploadOrganizationReleaseFileBody,
      response: {
        201: OrganizationsModel.uploadOrganizationReleaseFileResponse201,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Upload a New Organization Release File',
        description:
          'Upload a new file for the given release.\n\nFiles must be uploaded using the `multipart/form-data` content type, against the\nregion-specific domain (e.g. `us.sentry.io` or `de.sentry.io`).',
        operationId: 'uploadOrganizationReleaseFile',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationReleaseFileParams,
      query: OrganizationsModel.getOrganizationReleaseFileQuery,
      response: {
        200: OrganizationsModel.getOrganizationReleaseFileResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "Retrieve an Organization Release's File",
        description:
          'Return metadata for an individual file within a release. Does not return the file\ncontents unless `download` is set.',
        operationId: 'getOrganizationReleaseFile',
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
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationReleaseFileParams,
      body: OrganizationsModel.updateOrganizationReleaseFileBody,
      response: {
        200: OrganizationsModel.updateOrganizationReleaseFileResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: 'Update an Organization Release File',
        description:
          'Update metadata of an existing release file. Currently only the name of the file\ncan be changed.',
        operationId: 'updateOrganizationReleaseFile',
        security: [
          { auth_token: ['org:ci', 'project:admin', 'project:releases', 'project:write'] },
        ],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/releases/:version/files/:file_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationReleaseFileParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Releases'],
        summary: "Delete an Organization Release's File",
        description:
          'Permanently remove a file from a release. Also removes the physical file from\nstorage.',
        operationId: 'deleteOrganizationReleaseFile',
        security: [{ auth_token: ['project:admin', 'project:releases'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/previous-with-commits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationPreviousReleaseWithCommitsParams,
      query: OrganizationsModel.getOrganizationPreviousReleaseWithCommitsQuery,
      response: {
        200: OrganizationsModel.getOrganizationPreviousReleaseWithCommitsResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Releases'],
        summary: "Retrieve an Organization's Previous Release with Commits",
        description:
          "Return the most recent release with commits that was released at or before the given\nrelease, in the same projects. The given release is returned when it has commits\nitself. Pass `project` to narrow the search to some of the release's projects.\n\nReturns an empty object when there's no such release, or when none of the requested\nprojects are accessible. `firstEvent` and `lastEvent` are always null.",
        operationId: 'getOrganizationPreviousReleaseWithCommits',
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
  .get('/organizations/:organization_id_or_slug/replay-count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationReplayCountParams,
    query: OrganizationsModel.getOrganizationReplayCountQuery,
    response: {
      200: OrganizationsModel.getOrganizationReplayCountResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Replays'],
      summary: 'Retrieve a Count of Replays for a Given Issue or Transaction',
      description:
        'Return a count of replays for a list of issue or transaction IDs.\n\nThe `query` parameter is required. It is a search query that includes exactly one of `issue.id`, `transaction`, or `replay_id` (string or list of strings).',
      operationId: 'getOrganizationReplayCount',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/replay-selectors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationReplaySelectorsParams,
    query: OrganizationsModel.listOrganizationReplaySelectorsQuery,
    response: {
      200: OrganizationsModel.listOrganizationReplaySelectorsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Replays'],
      summary: "List an Organization's Selectors",
      description: 'Return a list of selectors for a given organization.',
      operationId: 'listOrganizationReplaySelectors',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/replays', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationReplaysParams,
    query: OrganizationsModel.listOrganizationReplaysQuery,
    response: {
      200: OrganizationsModel.listOrganizationReplaysResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Replays'],
      summary: "List an Organization's Replays",
      description: 'Return a list of replays belonging to an organization.',
      operationId: 'listOrganizationReplays',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/replays/:replay_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationReplayParams,
    query: OrganizationsModel.getOrganizationReplayQuery,
    response: {
      200: OrganizationsModel.getOrganizationReplayResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Replays'],
      summary: 'Retrieve a Replay Instance',
      description: 'Return details on an individual replay.',
      operationId: 'getOrganizationReplay',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationReposParams,
    query: OrganizationsModel.listOrganizationReposQuery,
    response: {
      200: OrganizationsModel.listOrganizationReposResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "List an Organization's Repositories",
      description: 'Return a list of version control repositories for a given organization.',
      operationId: 'listOrganizationRepos',
      security: [
        { auth_token: ['org:admin', 'org:ci', 'org:integrations', 'org:read', 'org:write'] },
      ],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/repos/:repo_id/commits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationRepoCommitsParams,
      query: OrganizationsModel.listOrganizationRepoCommitsQuery,
      response: {
        200: OrganizationsModel.listOrganizationRepoCommitsResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Organizations'],
        summary: "List a Repository's Commits",
        description: "List a Repository's Commits",
        operationId: 'listOrganizationRepoCommits',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .put('/organizations/:organization_id_or_slug/repos/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationRepositorySettingsParams,
    body: OrganizationsModel.updateOrganizationRepositorySettingsBody,
    response: {
      200: OrganizationsModel.updateOrganizationRepositorySettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Update Settings for Organization Repositories',
      description:
        'Update code review settings for one or more repositories in the organization. Provide at least one of `enabledCodeReview` or `codeReviewTriggers`.',
      operationId: 'updateOrganizationRepositorySettings',
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/scim/v2/Groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationScimV2GroupsParams,
    query: OrganizationsModel.listOrganizationScimV2GroupsQuery,
    response: {
      200: OrganizationsModel.listOrganizationScimV2GroupsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: "List an Organization's Paginated Teams",
      description:
        'Returns a paginated list of teams bound to a organization with a SCIM Groups GET Request.\n\nNote that the members field will only contain up to 10,000 members.',
      operationId: 'listOrganizationScimV2Groups',
      security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/scim/v2/Groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.provisionOrganizationScimV2GroupParams,
    body: OrganizationsModel.provisionOrganizationScimV2GroupBody,
    response: {
      201: OrganizationsModel.provisionOrganizationScimV2GroupResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: 'Provision a New Team',
      description:
        'Create a new team bound to an organization via a SCIM Groups POST\nRequest. The slug will have a normalization of uppercases/spaces to\nlowercases and dashes.\n\nNote that teams are always created with an empty member set.',
      operationId: 'provisionOrganizationScimV2Group',
      security: [{ auth_token: ['team:admin', 'team:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationScimV2GroupParams,
      response: {
        200: OrganizationsModel.getOrganizationScimV2GroupResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['SCIM'],
        summary: 'Query an Individual Team',
        description:
          'Query an individual team with a SCIM Group GET Request.\n- Note that the members field will only contain up to 10000 members.',
        operationId: 'getOrganizationScimV2Group',
        security: [{ auth_token: ['team:admin', 'team:read', 'team:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationScimV2GroupParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['SCIM'],
        summary: 'Delete an Individual Team',
        description: 'Delete a team with a SCIM Group DELETE Request.',
        operationId: 'deleteOrganizationScimV2Group',
        security: [{ auth_token: ['team:admin'] }],
      },
    },
  )
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Groups/:team_id_or_slug',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationScimV2GroupParams,
      body: OrganizationsModel.updateOrganizationScimV2GroupBody,
      response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['SCIM'],
        summary: "Update a Team's Attributes",
        description: "Update a team's attributes with a SCIM Group PATCH Request.",
        operationId: 'updateOrganizationScimV2Group',
        security: [{ auth_token: ['team:admin', 'team:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/scim/v2/ResourceTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationScimV2ResourceTypesParams,
    response: {
      200: OrganizationsModel.listOrganizationScimV2ResourceTypesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: 'List the SCIM Resource Types',
      description:
        'List the resource types available via SCIM: User (organization\nmembers) and Group (teams). Pagination parameters are ignored per\nRFC 7644 section 4; both resource types are always returned.',
      operationId: 'listOrganizationScimV2ResourceTypes',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ResourceTypes/:resource_type_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationScimV2ResourceTypeParams,
      response: {
        200: OrganizationsModel.getOrganizationScimV2ResourceTypeResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['SCIM'],
        summary: 'Query an Individual SCIM Resource Type',
        description: 'Return a single SCIM resource type by name (`User` or `Group`).',
        operationId: 'getOrganizationScimV2ResourceType',
        security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/scim/v2/Schemas/:schema_uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationScimV2SchemaParams,
    response: {
      200: OrganizationsModel.getOrganizationScimV2SchemaResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: 'Query an Individual SCIM Schema',
      description:
        'Return a single SCIM schema definition by its URI. Sentry supports the\ncore User and Group schemas.',
      operationId: 'getOrganizationScimV2Schema',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/scim/v2/ServiceProviderConfig',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationScimV2ServiceProviderConfigParams,
      response: {
        200: OrganizationsModel.getOrganizationScimV2ServiceProviderConfigResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['SCIM'],
        summary: 'Retrieve the SCIM Service Provider Configuration',
        description:
          'Return the SCIM Service Provider Configuration, which describes the\nSCIM 2.0 protocol features Sentry supports (RFC 7643 section 5).',
        operationId: 'getOrganizationScimV2ServiceProviderConfig',
        security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/scim/v2/Users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationScimV2UsersParams,
    query: OrganizationsModel.listOrganizationScimV2UsersQuery,
    response: {
      200: OrganizationsModel.listOrganizationScimV2UsersResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: "List an Organization's SCIM Members",
      description:
        'Returns a paginated list of members bound to a organization with a SCIM Users GET Request.',
      operationId: 'listOrganizationScimV2Users',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/scim/v2/Users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.provisionOrganizationScimV2UserParams,
    body: OrganizationsModel.provisionOrganizationScimV2UserBody,
    response: {
      201: OrganizationsModel.provisionOrganizationScimV2UserResponse201,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: 'Provision a New Organization Member',
      description:
        'Create a new Organization Member via a SCIM Users POST Request.\n\nNote that this API does not support setting secondary emails.',
      operationId: 'provisionOrganizationScimV2User',
      security: [{ auth_token: ['member:admin', 'member:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/scim/v2/Users/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationScimV2UserParams,
    response: {
      200: OrganizationsModel.getOrganizationScimV2UserResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['SCIM'],
      summary: 'Query an Individual Organization Member',
      description:
        "Query an individual organization member with a SCIM User GET Request.\n- The `name` object will contain fields `firstName` and `lastName` with the values of `N/A`.\nSentry's SCIM API does not currently support these fields but returns them for compatibility purposes.",
      operationId: 'getOrganizationScimV2User',
      security: [{ auth_token: ['member:admin', 'member:read', 'member:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/scim/v2/Users/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationScimV2UserParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['SCIM'],
      summary: 'Delete an Organization Member via SCIM',
      description: 'Delete an organization member with a SCIM User DELETE Request.',
      operationId: 'deleteOrganizationScimV2User',
      security: [{ auth_token: ['member:admin'] }],
    },
  })
  .patch(
    '/organizations/:organization_id_or_slug/scim/v2/Users/:member_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateOrganizationScimV2UserParams,
      body: OrganizationsModel.updateOrganizationScimV2UserBody,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['SCIM'],
        summary: "Update an Organization Member's Attributes",
        description: "Update an organization member's attributes with a SCIM PATCH Request.",
        operationId: 'updateOrganizationScimV2User',
        security: [{ auth_token: ['member:admin', 'member:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/sentry-app-components', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationSentryAppComponentsParams,
    query: OrganizationsModel.listOrganizationSentryAppComponentsQuery,
    response: {
      200: OrganizationsModel.listOrganizationSentryAppComponentsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integration'],
      summary: "List an Organization's Installed Sentry App Components",
      description:
        "**Experimental:** This API is under active development and may change.\n\nRetrieve prepared UI components for installed custom integrations, including issue-link forms.\n\nAPI clients can use `filter=issue-link` to create or link an external issue through\nan app such as Linear. The `uri` values in `schema` are paths on the app's own server.\nClients never call them directly; Sentry calls the app on their behalf:\n\n- To load a select field's choices, pass the field's `uri` to\n  `GET /sentry-app-installations/{installationUuid}/external-requests/`.\n- To create or link the issue, send the form values with the `uri` from\n  `schema.create` or `schema.link` to\n  `POST /sentry-app-installations/{installationUuid}/external-issue-actions/`.",
      operationId: 'listOrganizationSentryAppComponents',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/sentry-apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationSentryAppsParams,
    response: { 200: OrganizationsModel.listOrganizationSentryAppsResponse200 },
    detail: {
      tags: ['Integration'],
      summary: 'Retrieve the custom integrations created by an organization',
      description: 'Retrieve the custom integrations for an organization',
      operationId: 'listOrganizationSentryApps',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSessionsParams,
    query: OrganizationsModel.getOrganizationSessionsQuery,
    response: {
      200: OrganizationsModel.getOrganizationSessionsResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Releases'],
      summary: 'Retrieve Release Health Session Statistics',
      description:
        'Returns a time series of release health session statistics for projects bound to an organization.\n\nThe interval and date range are subject to certain restrictions and rounding rules.\n\nThe date range is rounded to align with the interval, and is rounded to at least one\nhour. The interval can at most be one day and at least one hour currently. It has to cleanly\ndivide one day, for rounding reasons.\n\nBecause of technical limitations, this endpoint returns\nat most 10000 data points. For example, if you select a 90 day window grouped by releases,\nyou will see at most `floor(10k / (90 + 1)) = 109` releases. To get more results, reduce the\n`statsPeriod`.',
      operationId: 'getOrganizationSessions',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/shortids/:issue_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.resolveOrganizationShortIdParams,
    query: OrganizationsModel.resolveOrganizationShortIdQuery,
    response: {
      200: OrganizationsModel.resolveOrganizationShortIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Resolve a Short ID',
      description: 'Resolve a short ID to the project slug and group details.',
      operationId: 'resolveOrganizationShortId',
      security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/starred-service-spans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.starOrganizationServiceSpanParams,
    body: OrganizationsModel.starOrganizationServiceSpanBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Explore'],
      summary: 'Star a Service Span',
      description:
        '**Experimental:** This API is under active development and may change.\n\nStar a service span for the requesting user. Span queries expose this as the\n`is_starred_transaction` field. Returns `403` if the user has already starred\nthe service span.',
      operationId: 'starOrganizationServiceSpan',
      security: [{ auth_token: ['member:read', 'member:write'] }],
    },
  })
  .delete(
    '/organizations/:organization_id_or_slug/starred-service-spans',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.unstarOrganizationServiceSpanParams,
      query: OrganizationsModel.unstarOrganizationServiceSpanQuery,
      response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Explore'],
        summary: 'Unstar a Service Span',
        description:
          '**Experimental:** This API is under active development and may change.\n\nUnstar a service span for the requesting user. Succeeds even if the\nservice span was not starred.',
        operationId: 'unstarOrganizationServiceSpan',
        security: [{ auth_token: ['member:read', 'member:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/stats-summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationStatsSummaryParams,
    query: OrganizationsModel.getOrganizationStatsSummaryQuery,
    response: {
      200: OrganizationsModel.getOrganizationStatsSummaryResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: "Retrieve an Organization's Events Count by Project",
      description:
        'Query summarized event counts by project for your Organization. Also see https://docs.sentry.io/api/organizations/retrieve-event-counts-for-an-organization-v2/ for reference.',
      operationId: 'getOrganizationStatsSummary',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/stats_v2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationStatsV2Params,
    query: OrganizationsModel.listOrganizationStatsV2Query,
    response: {
      200: OrganizationsModel.listOrganizationStatsV2Response200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve Event Counts for an Organization (v2)',
      description:
        'Query event counts for your Organization.\nSelect a field, define a date range, and group or filter by columns.',
      operationId: 'listOrganizationStatsV2',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationTagsParams,
    query: OrganizationsModel.listOrganizationTagsQuery,
    response: {
      200: OrganizationsModel.listOrganizationTagsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: "List an Organization's Tags",
      description: 'Return a list of tag keys for the given organization.',
      operationId: 'listOrganizationTags',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationTeamsParams,
    query: OrganizationsModel.listOrganizationTeamsQuery,
    response: {
      200: OrganizationsModel.listOrganizationTeamsResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Teams'],
      summary: "List an Organization's Teams",
      description: 'Returns a list of teams bound to a organization.',
      operationId: 'listOrganizationTeams',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationTeamParams,
    body: OrganizationsModel.createOrganizationTeamBody,
    response: {
      201: OrganizationsModel.createOrganizationTeamResponse201,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create a New Team',
      description:
        'Create a new team bound to an organization. Requires at least one of the `name`\nor `slug` body params to be set.',
      operationId: 'createOrganizationTeam',
      security: [{ auth_token: ['org:admin', 'org:write', 'team:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/trace-items/attributes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationTraceItemAttributesParams,
      query: OrganizationsModel.listOrganizationTraceItemAttributesQuery,
      response: {
        200: OrganizationsModel.listOrganizationTraceItemAttributesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Discover'],
        summary: 'List Trace Item Attributes',
        description:
          "List the attribute keys available on a given trace item dataset (spans, logs,\ntrace metrics, etc.), with optional substring and structured filtering.\n\nPass `expand=context` (experimental) to include each attribute's metadata:\na brief description, examples, and deprecation details.",
        operationId: 'listOrganizationTraceItemAttributes',
        security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/trace-items/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationTraceMetricsParams,
    query: OrganizationsModel.listOrganizationTraceMetricsQuery,
    response: {
      200: OrganizationsModel.listOrganizationTraceMetricsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: "List an Organization's Trace Metrics",
      description:
        '**Experimental:** This API is under active development and may change.\n\nList trace metrics (name, type, unit, count, last seen) with optional context.',
      operationId: 'listOrganizationTraceMetrics',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/trace-items/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.RetrieveTraceItemStatisticsParams,
    query: OrganizationsModel.RetrieveTraceItemStatisticsQuery,
    response: {
      200: OrganizationsModel.RetrieveTraceItemStatisticsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      description:
        'Compute statistics, such as attribute value distributions, over the trace\nitems (spans or occurrences) matching the given query within the requested\ntime range.',
      operationId: 'Retrieve Trace Item Statistics',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/trace-logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationTraceLogsParams,
    query: OrganizationsModel.listOrganizationTraceLogsQuery,
    response: {
      200: OrganizationsModel.listOrganizationTraceLogsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Explore'],
      summary: 'List Logs for Traces or a Replay',
      description:
        'List the logs belonging to one or more traces, or to a replay, across all projects\nin the organization the caller can access. A trace can span many projects, so the\n`project` filter is ignored.',
      operationId: 'listOrganizationTraceLogs',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/trace-meta/:trace_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationTraceMetaParams,
    query: OrganizationsModel.getOrganizationTraceMetaQuery,
    response: {
      200: OrganizationsModel.getOrganizationTraceMetaResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: 'Retrieve Trace Metadata',
      description:
        'Retrieve aggregate metadata for a single trace, including counts of spans,\nerrors, performance issues, logs, and metrics, along with per-span-operation\nand per-transaction child-count breakdowns.',
      operationId: 'getOrganizationTraceMeta',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/trace/:trace_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationTraceParams,
    query: OrganizationsModel.getOrganizationTraceQuery,
    response: {
      200: OrganizationsModel.getOrganizationTraceResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Discover'],
      summary: 'Retrieve a Trace',
      description:
        'Retrieve the spans, errors, and (optionally) uptime checks that make up a single trace.\n\nThe response is a list of top-level events; each item may have nested `children`, `errors`,\nand `occurrences` arrays representing related items. Top-level entries are spans by default\nand may also be uptime checks when `include_uptime=1` is passed.',
      operationId: 'getOrganizationTrace',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/user-teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationUserTeamsParams,
    response: {
      200: OrganizationsModel.listOrganizationUserTeamsResponse200,
      400: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Teams'],
      summary: "List a User's Teams for an Organization",
      description:
        'Returns a list of teams the user has access to in the specified organization.\nNote that this endpoint is restricted to [user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens).',
      operationId: 'listOrganizationUserTeams',
      security: [{ auth_token: ['org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationWorkflowsParams,
    query: OrganizationsModel.listOrganizationWorkflowsQuery,
    response: {
      200: OrganizationsModel.listOrganizationWorkflowsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Fetch Alerts',
      description: 'Returns a list of alerts for a given organization',
      operationId: 'listOrganizationWorkflows',
      security: [{ auth_token: ['alerts:read', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/workflows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationWorkflowsParams,
    query: OrganizationsModel.updateOrganizationWorkflowsQuery,
    body: OrganizationsModel.updateOrganizationWorkflowsBody,
    response: {
      200: OrganizationsModel.updateOrganizationWorkflowsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: "Mutate an Organization's Alerts",
      description: 'Bulk enable or disable alerts for a given Organization',
      operationId: 'updateOrganizationWorkflows',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .post('/organizations/:organization_id_or_slug/workflows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationWorkflowParams,
    body: OrganizationsModel.createOrganizationWorkflowBody,
    response: {
      201: OrganizationsModel.createOrganizationWorkflowResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Create an Alert for an Organization',
      description: 'Creates an alert for an organization',
      operationId: 'createOrganizationWorkflow',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationWorkflowsParams,
    query: OrganizationsModel.deleteOrganizationWorkflowsQuery,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Bulk Delete Alerts',
      description: 'Bulk delete alerts for a given organization',
      operationId: 'deleteOrganizationWorkflows',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationWorkflowParams,
    response: {
      200: OrganizationsModel.getOrganizationWorkflowResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Fetch an Alert',
      description: 'Returns an alert.',
      operationId: 'getOrganizationWorkflow',
      security: [{ auth_token: ['alerts:read', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/workflows/:workflow_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationWorkflowParams,
    body: OrganizationsModel.updateOrganizationWorkflowBody,
    response: {
      200: OrganizationsModel.updateOrganizationWorkflowResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Monitors'],
      summary: 'Update an Alert by ID',
      description: 'Updates an alert.',
      operationId: 'updateOrganizationWorkflow',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationWorkflowParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Monitors'],
      summary: 'Delete an Alert',
      description: 'Deletes an alert.',
      operationId: 'deleteOrganizationWorkflow',
      security: [{ auth_token: ['alerts:write', 'org:admin', 'org:read', 'org:write'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/releases/:version/commitfiles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.RetrieveFilesChangedInAReleaseSCommitsParams,
      response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Releases'],
        description: "Retrieve files changed in a release's commits",
        operationId: "Retrieve Files Changed in a Release's Commits",
        security: [{ auth_token: ['project:releases'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/sentry-app-installations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.ListAnOrganizationSIntegrationPlatformInstallationsParams,
      query: OrganizationsModel.ListAnOrganizationSIntegrationPlatformInstallationsQuery,
      response: {
        200: OrganizationsModel.ListAnOrganizationSIntegrationPlatformInstallationsResponse200,
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        description:
          'Return a list of integration platform installations for a given organization.',
        operationId: "List an Organization's Integration Platform Installations",
        security: [{ auth_token: ['org:read', 'org:integrations'] }],
      },
    },
  )
  .post('/organizations/:organization_id_or_slug/spike-protections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.EnableSpikeProtectionParams,
    body: OrganizationsModel.EnableSpikeProtectionBody,
    response: { 201: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      description:
        'Enables Spike Protection feature for some of the projects within the organization.',
      operationId: 'Enable Spike Protection',
      security: [{ auth_token: ['project:read', 'project:write', 'project:admin'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/spike-protections', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.DisableSpikeProtectionParams,
    body: OrganizationsModel.DisableSpikeProtectionBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Projects'],
      description:
        'Disables Spike Protection feature for some of the projects within the organization.',
      operationId: 'Disable Spike Protection',
      security: [{ auth_token: ['project:read', 'project:write', 'project:admin'] }],
    },
  })
  .get('/organizations/:organization_id_or_slug/issues/:issue_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationIssueParams,
    query: OrganizationsModel.getOrganizationIssueQuery,
    response: {
      200: OrganizationsModel.getOrganizationIssueResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve an Issue',
      description:
        'Return details on an individual issue, including its basic stats, comment count, and\nuser-report count.',
      operationId: 'getOrganizationIssue',
      security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
    },
  })
  .put('/organizations/:organization_id_or_slug/issues/:issue_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationIssueParams,
    body: OrganizationsModel.updateOrganizationIssueBody,
    response: {
      200: OrganizationsModel.updateOrganizationIssueResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Events'],
      summary: 'Update an Issue',
      description:
        "Update an individual issue's attributes. Only the attributes submitted\nare modified.",
      operationId: 'updateOrganizationIssue',
      security: [{ auth_token: ['event:admin', 'event:write'] }],
    },
  })
  .delete('/organizations/:organization_id_or_slug/issues/:issue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationIssueParams,
    response: { 202: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Remove an Issue',
      description: 'Asynchronously queue an individual issue for deletion.',
      operationId: 'deleteOrganizationIssue',
      security: [{ auth_token: ['event:admin'] }],
    },
  })
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationIssueAutofixStateParams,
      query: OrganizationsModel.getOrganizationIssueAutofixStateQuery,
      response: {
        200: OrganizationsModel.getOrganizationIssueAutofixStateResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Seer'],
        summary: 'Retrieve Seer Issue Fix State',
        description:
          '**Experimental:** This API is under active development and may change.\n\nRetrieve the current detailed state of an issue fix process for a specific issue including:\n\n- Current status\n- Steps performed and their outcomes\n- Repository information and permissions\n- Root Cause Analysis\n- Proposed Solution\n- Generated code changes',
        operationId: 'getOrganizationIssueAutofixState',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/autofix',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.startOrganizationIssueAutofixParams,
      body: OrganizationsModel.startOrganizationIssueAutofixBody,
      response: {
        202: OrganizationsModel.startOrganizationIssueAutofixResponse202,
        400: t.Void(),
        401: t.Void(),
        402: OrganizationsModel.startOrganizationIssueAutofixResponse402,
        403: t.Void(),
        404: t.Void(),
        409: OrganizationsModel.startOrganizationIssueAutofixResponse409,
      },
      detail: {
        tags: ['Seer'],
        summary: 'Start Seer Issue Fix',
        description:
          'Trigger a Seer Issue Fix run for a specific issue.\n\nThe issue fix process can:\n- Identify the root cause of the issue\n- Propose a solution\n- Generate code changes\n- Create a pull request with the fix\n\nThe process runs asynchronously, and you can get the state using the GET endpoint.',
        operationId: 'startOrganizationIssueAutofix',
        security: [{ auth_token: ['event:admin', 'event:write', 'seer:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIssueEventsParams,
      query: OrganizationsModel.listOrganizationIssueEventsQuery,
      response: {
        200: OrganizationsModel.listOrganizationIssueEventsResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: "List an Issue's Events",
        description: 'Return a list of events bound to an issue.',
        operationId: 'listOrganizationIssueEvents',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/events/:event_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationIssueEventParams,
      query: OrganizationsModel.getOrganizationIssueEventQuery,
      response: {
        200: OrganizationsModel.getOrganizationIssueEventResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: 'Retrieve an Issue Event',
        description: 'Retrieves the details of an issue event.',
        operationId: 'getOrganizationIssueEvent',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIssueExternalIssuesParams,
      query: OrganizationsModel.listOrganizationIssueExternalIssuesQuery,
      response: { 200: OrganizationsModel.listOrganizationIssueExternalIssuesResponse200 },
      detail: {
        tags: ['Integration'],
        summary: 'Retrieve custom integration issue links for the given Sentry issue',
        description: 'Retrieve custom integration issue links for the given Sentry issue',
        operationId: 'listOrganizationIssueExternalIssues',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/external-issues/:external_issue_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationIssueExternalIssueParams,
      response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Integration'],
        summary: "Unlink a Custom Integration's External Issue",
        description:
          "**Experimental:** This API is under active development and may change.\n\nRemove a custom integration's association with a Sentry issue. The external issue is not deleted.",
        operationId: 'deleteOrganizationIssueExternalIssue',
        security: [{ auth_token: ['event:admin', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/hashes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIssueHashesParams,
      query: OrganizationsModel.listOrganizationIssueHashesQuery,
      response: {
        200: OrganizationsModel.listOrganizationIssueHashesResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: "List an Issue's Hashes",
        description:
          'List the hashes that make up an issue. Each hash represents a grouping\nsignature used to aggregate individual events into this issue.',
        operationId: 'listOrganizationIssueHashes',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIssueIntegrationsParams,
      query: OrganizationsModel.listOrganizationIssueIntegrationsQuery,
      response: { 200: OrganizationsModel.listOrganizationIssueIntegrationsResponse200 },
      detail: {
        tags: ['Integration'],
        summary: "List an Issue's Tracker Integrations and Links",
        description:
          "**Experimental:** This API is under active development and may change.\n\nList the organization's issue-tracker integrations and the external issues\nlinked to this Sentry issue through each integration. The external issue's\n`id` is the Sentry link identifier used by the unlink endpoint.",
        operationId: 'listOrganizationIssueIntegrations',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.RetrieveAnIntegrationSIssueConfigForAnIssueParams,
      query: OrganizationsModel.RetrieveAnIntegrationSIssueConfigForAnIssueQuery,
      response: {
        200: OrganizationsModel.RetrieveAnIntegrationSIssueConfigForAnIssueResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        description:
          'Retrieve the form fields needed to either link an existing external issue\n(such as a Jira ticket or GitHub issue) to a Sentry issue, or create a new\none. The returned `linkIssueConfig`/`createIssueConfig` describes the fields\nto submit back to this endpoint via `PUT`/`POST` respectively.',
        operationId: "Retrieve an Integration's Issue Config for an Issue",
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .put(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.LinkAnExistingExternalIssueToAnIssueParams,
      body: OrganizationsModel.LinkAnExistingExternalIssueToAnIssueBody,
      response: {
        200: OrganizationsModel.LinkAnExistingExternalIssueToAnIssueResponse200,
        201: OrganizationsModel.LinkAnExistingExternalIssueToAnIssueResponse201,
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        409: OrganizationsModel.LinkAnExistingExternalIssueToAnIssueResponse409,
      },
      detail: {
        tags: ['Integration'],
        description:
          'Link an issue that already exists in the external provider (such as a Jira\nticket or GitHub issue) to the given Sentry issue. Additional accepted fields\nare integration-specific; fetch them from the `linkIssueConfig` returned by\nthe `GET` endpoint with `?action=link`. Linking the same issue again returns\nthe existing link with HTTP 200, without repeating provider comments. A new\nlink returns HTTP 201.',
        operationId: 'Link an Existing External Issue to an Issue',
        security: [{ auth_token: ['event:admin', 'event:write'] }],
      },
    },
  )
  .post(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.CreateAnExternalIssueAndLinkItToAnIssueParams,
      body: OrganizationsModel.CreateAnExternalIssueAndLinkItToAnIssueBody,
      response: {
        201: OrganizationsModel.CreateAnExternalIssueAndLinkItToAnIssueResponse201,
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Integration'],
        description:
          'Create a new issue in the external provider (such as a Jira ticket or GitHub\nissue) and link it to the given Sentry issue. The accepted fields are\nintegration-specific; fetch them from the `createIssueConfig` returned by the\n`GET` endpoint with `?action=create`.',
        operationId: 'Create an External Issue and Link It to an Issue',
        security: [{ auth_token: ['event:admin', 'event:write'] }],
      },
    },
  )
  .delete(
    '/organizations/:organization_id_or_slug/issues/:issue_id/integrations/:integration_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.UnlinkAnExternalIssueFromAnIssueParams,
      query: OrganizationsModel.UnlinkAnExternalIssueFromAnIssueQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: OrganizationsModel.UnlinkAnExternalIssueFromAnIssueResponse409,
      },
      detail: {
        tags: ['Integration'],
        description:
          'Remove the link between a Sentry issue and an external issue. If no other\nSentry issues reference the external issue, the link record is deleted\nentirely. An absent link also returns 204. This does not delete the issue\nin the external provider.',
        operationId: 'Unlink an External Issue from an Issue',
        security: [{ auth_token: ['event:admin', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationIssueTagParams,
      query: OrganizationsModel.getOrganizationIssueTagQuery,
      response: {
        200: OrganizationsModel.getOrganizationIssueTagResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: 'Retrieve Tag Details',
        description:
          'Return a list of values associated with this key for an issue. When paginated can return at most 1000 values.',
        operationId: 'getOrganizationIssueTag',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get(
    '/organizations/:organization_id_or_slug/issues/:issue_id/tags/:key/values',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.listOrganizationIssueTagValuesParams,
      query: OrganizationsModel.listOrganizationIssueTagValuesQuery,
      response: {
        200: OrganizationsModel.listOrganizationIssueTagValuesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
      },
      detail: {
        tags: ['Events'],
        summary: "List a Tag's Values for an Issue",
        description:
          'Returns a list of values associated with this key for an issue.\nReturns at most 1000 values when paginated.',
        operationId: 'listOrganizationIssueTagValues',
        security: [{ auth_token: ['event:admin', 'event:read', 'event:write'] }],
      },
    },
  )
  .get('/organizations/:organization_id_or_slug/shared/issues/:share_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationSharedIssueParams,
    response: { 200: OrganizationsModel.getOrganizationSharedIssueResponse200, 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve a Shared Issue',
      description:
        "Return an issue that was shared with a public link. This endpoint doesn't need\nauthentication: the share ID grants access.\n\nThe response holds less than the issue details endpoint, and its latest event\nleaves out the user, tags, contexts, SDK, extra data, processing errors and\nbreadcrumbs.\n\nReturns 404 when the share ID doesn't exist, when the issue belongs to another\norganization, or when the organization turned off issue sharing.",
      operationId: 'getOrganizationSharedIssue',
    },
  })
