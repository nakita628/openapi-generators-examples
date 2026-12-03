import { Elysia, t } from 'elysia'
import {
  AssignTemplateTagsRequestSchema,
  AssignedTemplateTagsSchema,
  BuildLogEntrySchema,
  BuildStatusReasonSchema,
  CPUCountSchema,
  DeleteTemplateTagsRequestSchema,
  DiskSizeMBSchema,
  EnvdVersionSchema,
  ErrorSchema,
  LogLevelSchema,
  MemoryMBSchema,
  TeamUserSchema,
  TemplateSchema,
  TemplateAliasResponseSchema,
  TemplateBuildSchema,
  TemplateBuildFileUploadSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  TemplateBuildStatusSchema,
  TemplateBuildWithTagsSchema,
  TemplateTagSchema,
  TemplateTagAssignmentSchema,
  TemplateTagAssignmentsResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagGroupSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagsCountResponseSchema,
  TemplateUpdateRequestSchema,
  TemplateWithBuildsSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    AssignTemplateTagsRequest: AssignTemplateTagsRequestSchema,
    AssignedTemplateTags: AssignedTemplateTagsSchema,
    BuildLogEntry: BuildLogEntrySchema,
    BuildStatusReason: BuildStatusReasonSchema,
    CPUCount: CPUCountSchema,
    DeleteTemplateTagsRequest: DeleteTemplateTagsRequestSchema,
    DiskSizeMB: DiskSizeMBSchema,
    EnvdVersion: EnvdVersionSchema,
    Error: ErrorSchema,
    LogLevel: LogLevelSchema,
    MemoryMB: MemoryMBSchema,
    TeamUser: TeamUserSchema,
    Template: TemplateSchema,
    TemplateAliasResponse: TemplateAliasResponseSchema,
    TemplateBuild: TemplateBuildSchema,
    TemplateBuildFileUpload: TemplateBuildFileUploadSchema,
    TemplateBuildInfo: TemplateBuildInfoSchema,
    TemplateBuildLogsResponse: TemplateBuildLogsResponseSchema,
    TemplateBuildStatus: TemplateBuildStatusSchema,
    TemplateBuildWithTags: TemplateBuildWithTagsSchema,
    TemplateTag: TemplateTagSchema,
    TemplateTagAssignment: TemplateTagAssignmentSchema,
    TemplateTagAssignmentsResponse: TemplateTagAssignmentsResponseSchema,
    TemplateTagExistsResponse: TemplateTagExistsResponseSchema,
    TemplateTagGroup: TemplateTagGroupSchema,
    TemplateTagGroupsResponse: TemplateTagGroupsResponseSchema,
    TemplateTagsCountResponse: TemplateTagsCountResponseSchema,
    TemplateUpdateRequest: TemplateUpdateRequestSchema,
    TemplateWithBuilds: TemplateWithBuildsSchema,
  })
  .get('/templates/:templateID/files/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDFilesByHashParams,
    response: {
      201: 'TemplateBuildFileUpload',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Template build file upload URL',
      description: 'Get an upload link for a tar file containing build layer files',
      operationId: 'getTemplatesByTemplateIDFilesByHash',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.getTemplatesQuery,
    response: {
      200: TemplatesModel.getTemplatesResponse200,
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'List templates',
      description:
        'List all templates. Returns 400 when the team has more than 5000 templates; use /v2/templates to page through them.',
      operationId: 'getTemplates',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDParams,
    query: TemplatesModel.getTemplatesByTemplateIDQuery,
    response: { 200: 'TemplateWithBuilds', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['templates'],
      summary: 'List template builds',
      description: 'List all builds for a template',
      operationId: 'getTemplatesByTemplateID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .delete('/templates/:templateID', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.deleteTemplatesByTemplateIDParams,
    response: { 204: t.Void(), 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['templates'],
      summary: 'Delete template',
      description: 'Delete a template',
      operationId: 'deleteTemplatesByTemplateID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .patch('/templates/:templateID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.patchTemplatesByTemplateIDParams,
    body: 'TemplateUpdateRequest',
    response: { 200: t.Void(), 400: 'Error', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['templates'],
      summary: 'Update template',
      description: 'Update template',
      operationId: 'patchTemplatesByTemplateID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDBuildsParams,
    query: TemplatesModel.getTemplatesByTemplateIDBuildsQuery,
    response: {
      200: TemplatesModel.getTemplatesByTemplateIDBuildsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: "List a template's builds",
      description:
        'List the builds of a template, newest first. The template is given by its ID or name. A template named `aliases` is given by its ID or by its name with the team prefix.',
      operationId: 'getTemplatesByTemplateIDBuilds',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/builds/:buildID/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDBuildsByBuildIDStatusParams,
    query: TemplatesModel.getTemplatesByTemplateIDBuildsByBuildIDStatusQuery,
    response: { 200: 'TemplateBuildInfo', 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['templates'],
      summary: 'Template build status',
      description: 'Get template build info',
      operationId: 'getTemplatesByTemplateIDBuildsByBuildIDStatus',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/builds/:buildID/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDBuildsByBuildIDLogsParams,
    query: TemplatesModel.getTemplatesByTemplateIDBuildsByBuildIDLogsQuery,
    response: {
      200: 'TemplateBuildLogsResponse',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Template build logs',
      description: 'Get template build logs',
      operationId: 'getTemplatesByTemplateIDBuildsByBuildIDLogs',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/templates/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TemplatesModel.postTemplatesTagsHeaders,
    body: 'AssignTemplateTagsRequest',
    response: {
      201: 'AssignedTemplateTags',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      408: 'Error',
      409: 'Error',
      413: t.Void(),
      422: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Assign template tags',
      description: 'Assign tag(s) to a template build.',
      operationId: 'postTemplatesTags',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .delete('/templates/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteTemplateTagsRequest',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Delete template tags',
      description: 'Delete multiple tags from templates',
      operationId: 'deleteTemplatesTags',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDTagsParams,
    response: {
      200: TemplatesModel.getTemplatesByTemplateIDTagsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'List template tags',
      description: 'List all tags for a template',
      operationId: 'getTemplatesByTemplateIDTags',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/tags/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDTagsGroupsParams,
    query: TemplatesModel.getTemplatesByTemplateIDTagsGroupsQuery,
    response: {
      200: 'TemplateTagGroupsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'List template tag groups',
      description:
        "Lists the template's tags that have at least one ready build, each with its most recent ready assignments, paginated over tags with a keyset cursor. Returns 404 when the template does not exist or belongs to another team.\n",
      operationId: 'getTemplatesByTemplateIDTagsGroups',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/tags/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDTagsCountParams,
    response: {
      200: 'TemplateTagsCountResponse',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Count template tags',
      description:
        'Returns the number of distinct tags of the template that have at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      operationId: 'getTemplatesByTemplateIDTagsCount',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/tags/exists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDTagsExistsParams,
    query: TemplatesModel.getTemplatesByTemplateIDTagsExistsQuery,
    response: {
      200: 'TemplateTagExistsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'Check template tag',
      description:
        'Checks whether a tag of the template has at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      operationId: 'getTemplatesByTemplateIDTagsExists',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/:templateID/tags/:tag/assignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesByTemplateIDTagsByTagAssignmentsParams,
    query: TemplatesModel.getTemplatesByTemplateIDTagsByTagAssignmentsQuery,
    response: {
      200: 'TemplateTagAssignmentsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['tags'],
      summary: 'List template tag assignments',
      description:
        'Lists the ready assignments of one tag of the template, newest first, with keyset cursor pagination. Returns 404 when the template does not exist or belongs to another team.\n',
      operationId: 'getTemplatesByTemplateIDTagsByTagAssignments',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/templates/aliases/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getTemplatesAliasesByAliasParams,
    response: {
      200: 'TemplateAliasResponse',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['templates'],
      summary: 'Check template alias',
      description: 'Check if template with given alias exists',
      operationId: 'getTemplatesAliasesByAlias',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
