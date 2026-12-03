import { Elysia } from 'elysia'
import {
  IntegrationFieldsSchema,
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    IntegrationFields: IntegrationFieldsSchema,
    Integrations: IntegrationsSchema,
    JiraIssuePriority: JiraIssuePrioritySchema,
    JiraIssueStatus: JiraIssueStatusSchema,
    JiraIssueType: JiraIssueTypeSchema,
    JiraProject: JiraProjectSchema,
  })
  .get('/integrations', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Integrations',
      401: IntegrationsModel.getIntegrationsResponse401,
      403: IntegrationsModel.getIntegrationsResponse403,
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Integrations available and installed in the account',
      operationId: 'getIntegrations',
    },
  })
  .get('/integrations/jira-cloud/projects', () => { throw new Error('Not implemented') }, {
    response: {
      200: IntegrationsModel.getIntegrationsJiraCloudProjectsResponse200,
      401: IntegrationsModel.getIntegrationsJiraCloudProjectsResponse401,
      403: IntegrationsModel.getIntegrationsJiraCloudProjectsResponse403,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'List Jira Projects',
      operationId: 'getIntegrationsJiraCloudProjects',
    },
  })
  .get('/integrations/jira-cloud/projects/:project_id/issue_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesParams,
    response: {
      200: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse200,
      401: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse401,
      403: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse403,
      404: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse404,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve project issue types',
      operationId: 'getIntegrationsJiraCloudProjectsByProject_idIssue_types',
    },
  })
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/priorities',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesParams,
      response: {
        200: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse200,
        401: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse401,
        403: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse403,
      },
      detail: {
        tags: ['Jira Cloud Integration'],
        summary: 'Retrieve issue priorities',
        operationId:
          'getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPriorities',
      },
    },
  )
  .get(
    '/integrations/jira-cloud/projects/:project_id/issue_types/:issue_type_id/status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusParams,
      response: {
        200: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse200,
        401: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse401,
        403: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse403,
        404: IntegrationsModel.getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse404,
      },
      detail: {
        tags: ['Jira Cloud Integration'],
        summary: 'Retrieve issue statuses',
        operationId: 'getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatus',
      },
    },
  )
  .get('/integrations/jira-server/projects', () => { throw new Error('Not implemented') }, {
    response: {
      200: IntegrationsModel.getIntegrationsJiraServerProjectsResponse200,
      401: IntegrationsModel.getIntegrationsJiraServerProjectsResponse401,
      403: IntegrationsModel.getIntegrationsJiraServerProjectsResponse403,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'List Jira Projects',
      operationId: 'getIntegrationsJiraServerProjects',
    },
  })
  .get('/integrations/jira-server/projects/:project_id/issue_types', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesParams,
    response: {
      200: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse200,
      401: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse401,
      403: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse403,
      404: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse404,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Retrieve project issue types',
      operationId: 'getIntegrationsJiraServerProjectsByProject_idIssue_types',
    },
  })
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/priorities',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesParams,
      response: {
        200: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse200,
        401: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse401,
        403: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse403,
      },
      detail: {
        tags: ['Jira Server Integration'],
        summary: 'Retrieve issue priorities',
        operationId:
          'getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPriorities',
      },
    },
  )
  .get(
    '/integrations/jira-server/projects/:project_id/issue_types/:issue_type_id/status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusParams,
      response: {
        200: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse200,
        401: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse401,
        403: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse403,
        404: IntegrationsModel.getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse404,
      },
      detail: {
        tags: ['Jira Server Integration'],
        summary: 'Retrieve issue statuses',
        operationId:
          'getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatus',
      },
    },
  )
