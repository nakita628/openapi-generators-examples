import { Elysia, t } from 'elysia'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  GittypesGitAuthenticationSchema,
  GittypesGitSourceSchema,
  GittypesRepoConfigSchema,
  PortainerAccessPolicySchema,
  PortainerAutoUpdateSettingsSchema,
  PortainerEcrDataSchema,
  PortainerGithubRegistryDataSchema,
  PortainerGitlabRegistryDataSchema,
  PortainerHelmConfigSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistrySchema,
  PortainerRegistryAccessPoliciesSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistryManagementConfigurationSchema,
  PortainerRegistryTypeSchema,
  PortainerSourceSchema,
  PortainerSourceStatusSchema,
  PortainerSourceTypeSchema,
  PortainerTLSConfigurationSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationPayloadSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesGitSourceUpdatePayloadSchema,
  SourcesSourceSchema,
  SourcesSourceAccessSchema,
  SourcesSourceAccessUpdatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceTypeSchema,
  SourcesStatusSchema,
  SourcesWorkflowSchema,
  SourcesConnectionInfoSchema,
  SourcesGitAuthInfoSchema,
  WorkflowsArtifactDetailSchema,
  WorkflowsArtifactFileDetailSchema,
  WorkflowsDeploymentPlatformSchema,
  WorkflowsStatusSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsTargetSchema,
  WorkflowsTypeSchema,
  WorkflowsWorkflowSchema,
  WorkflowsWorkflowPhaseStatusSchema,
  WorkflowsWorkflowStatusObjectSchema,
} from '../../components/schemas'
import { GitopsModel } from './model'

export const gitops = new Elysia()
  .model({
    GitopsFileResponse: GitopsFileResponseSchema,
    GitopsRepositoryFilePreviewPayload: GitopsRepositoryFilePreviewPayloadSchema,
    GittypesGitAuthentication: GittypesGitAuthenticationSchema,
    GittypesGitSource: GittypesGitSourceSchema,
    GittypesRepoConfig: GittypesRepoConfigSchema,
    PortainerAccessPolicy: PortainerAccessPolicySchema,
    PortainerAutoUpdateSettings: PortainerAutoUpdateSettingsSchema,
    PortainerEcrData: PortainerEcrDataSchema,
    PortainerGithubRegistryData: PortainerGithubRegistryDataSchema,
    PortainerGitlabRegistryData: PortainerGitlabRegistryDataSchema,
    PortainerHelmConfig: PortainerHelmConfigSchema,
    PortainerQuayRegistryData: PortainerQuayRegistryDataSchema,
    PortainerRegistry: PortainerRegistrySchema,
    PortainerRegistryAccessPolicies: PortainerRegistryAccessPoliciesSchema,
    PortainerRegistryAccesses: PortainerRegistryAccessesSchema,
    PortainerRegistryManagementConfiguration: PortainerRegistryManagementConfigurationSchema,
    PortainerRegistryType: PortainerRegistryTypeSchema,
    PortainerSource: PortainerSourceSchema,
    PortainerSourceStatus: PortainerSourceStatusSchema,
    PortainerSourceType: PortainerSourceTypeSchema,
    PortainerTLSConfiguration: PortainerTLSConfigurationSchema,
    PortainerTeamAccessPolicies: PortainerTeamAccessPoliciesSchema,
    PortainerUserAccessPolicies: PortainerUserAccessPoliciesSchema,
    SourcesConnectionTestResult: SourcesConnectionTestResultSchema,
    SourcesGitAuthenticationPayload: SourcesGitAuthenticationPayloadSchema,
    SourcesGitAuthenticationUpdatePayload: SourcesGitAuthenticationUpdatePayloadSchema,
    SourcesGitSourceCreatePayload: SourcesGitSourceCreatePayloadSchema,
    SourcesGitSourceUpdatePayload: SourcesGitSourceUpdatePayloadSchema,
    SourcesSource: SourcesSourceSchema,
    SourcesSourceAccess: SourcesSourceAccessSchema,
    SourcesSourceAccessUpdatePayload: SourcesSourceAccessUpdatePayloadSchema,
    SourcesSourceDetail: SourcesSourceDetailSchema,
    SourcesSourceType: SourcesSourceTypeSchema,
    SourcesStatus: SourcesStatusSchema,
    SourcesWorkflow: SourcesWorkflowSchema,
    SourcesConnectionInfo: SourcesConnectionInfoSchema,
    SourcesGitAuthInfo: SourcesGitAuthInfoSchema,
    WorkflowsArtifactDetail: WorkflowsArtifactDetailSchema,
    WorkflowsArtifactFileDetail: WorkflowsArtifactFileDetailSchema,
    WorkflowsDeploymentPlatform: WorkflowsDeploymentPlatformSchema,
    WorkflowsStatus: WorkflowsStatusSchema,
    WorkflowsStatusSummary: WorkflowsStatusSummarySchema,
    WorkflowsTarget: WorkflowsTargetSchema,
    WorkflowsType: WorkflowsTypeSchema,
    WorkflowsWorkflow: WorkflowsWorkflowSchema,
    WorkflowsWorkflowPhaseStatus: WorkflowsWorkflowPhaseStatusSchema,
    WorkflowsWorkflowStatusObject: WorkflowsWorkflowStatusObjectSchema,
  })
  .post('/gitops/repo/file/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GitopsRepositoryFilePreviewPayload',
    response: { 200: 'GitopsFileResponse', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'preview the content of target file in the git repository',
      description:
        'Retrieve the compose file content based on git repository configuration\n**Access policy**: authenticated',
      operationId: 'GitOperationRepoFilePreview',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: GitopsModel.GitOpsSourcesListQuery,
    response: {
      200: GitopsModel.GitOpsSourcesListResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'List all GitOps sources',
      description:
        'Returns a deduplicated list of git repositories used across all GitOps workflows.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourceGetParams,
    response: {
      200: 'SourcesSourceDetail',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'Get a GitOps source by ID',
      description:
        'Returns a single GitOps source with its connection settings and access rules.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourceGet',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/gitops/sources/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourcesUpdateGitParams,
    body: 'SourcesGitSourceUpdatePayload',
    response: {
      200: 'PortainerSource',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'Update a Git source',
      description:
        'Updates an existing GitOps source backed by a Git repository.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesUpdateGit',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/gitops/sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourcesDeleteParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'Delete a source',
      description:
        'Deletes an existing GitOps source. Returns 409 if the source is referenced by any workflow or custom template.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/gitops/sources/:id/access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourcesUpdateAccessParams,
    body: 'SourcesSourceAccessUpdatePayload',
    response: {
      200: 'PortainerSource',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: "Update a GitOps source's access control",
      description:
        'Updates the access control settings for an existing GitOps source.\n**Access policy**: administrator',
      operationId: 'GitOpsSourcesUpdateAccess',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/gitops/sources/:id/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourcesTestByIdParams,
    body: 'SourcesGitSourceUpdatePayload',
    response: {
      200: 'SourcesConnectionTestResult',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'Test the connection of a stored source',
      description:
        'Tests connectivity for a GitOps source, applying optional overrides to the stored configuration.\nThe test ignores the name and interval fields. To send any other field, the user must be the owner of the source or an administrator. Other users can only test the stored settings.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesTestById',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/sources/:id/workflows', ({ params }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsSourceWorkflowsListParams,
    response: {
      200: GitopsModel.GitOpsSourceWorkflowsListResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'List the workflows using a GitOps source',
      description:
        'Returns the workflows (stacks or edge stacks) currently deployed from this source.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourceWorkflowsList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/gitops/sources/git', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourcesGitSourceCreatePayload',
    response: {
      201: 'PortainerSource',
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['gitops'],
      summary: 'Create a Git source',
      description:
        'Creates a new GitOps source backed by a Git repository.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesCreateGit',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/sources/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkflowsStatusSummary', 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'Summarize GitOps source status counts',
      description: 'Returns a count of sources per status.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesSummary',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/gitops/sources/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SourcesGitSourceCreatePayload',
    response: { 200: 'SourcesConnectionTestResult', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'Test a Git source connection',
      description:
        'Tests connectivity for Git connection details that have not been persisted yet.\n**Access policy**: authenticated',
      operationId: 'GitOpsSourcesTest',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: GitopsModel.GitOpsWorkflowsListQuery,
    response: { 200: GitopsModel.GitOpsWorkflowsListResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'List all GitOps workflows',
      description:
        'Returns a list of GitOps workflows, each with its aggregated status and the artifacts it contains.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowsList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/workflows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GitopsModel.GitOpsWorkflowGetParams,
    response: { 200: 'WorkflowsWorkflow', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'Get a GitOps workflow by ID',
      description:
        'Returns the detail view of a single GitOps workflow, with one entry per backing\nstack or edge stack artifact.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowGet',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/gitops/workflows/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WorkflowsStatusSummary', 500: t.Void() },
    detail: {
      tags: ['gitops'],
      summary: 'Summarize GitOps workflow status counts',
      description:
        'Returns a count of workflows per status across all environments.\n**Access policy**: authenticated',
      operationId: 'GitOpsWorkflowsSummary',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
