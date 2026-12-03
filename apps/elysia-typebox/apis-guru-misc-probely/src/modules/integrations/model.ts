import { t, type UnwrapSchema } from 'elysia'
import {
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../../components/schemas'

export const IntegrationsModel = {
  getIntegrationsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getIntegrationsJiraCloudProjectsResponse200: t.Array(JiraProjectSchema),
  getIntegrationsJiraCloudProjectsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsJiraCloudProjectsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesParams: t.Object({
    project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse200: t.Array(JiraIssueTypeSchema),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesParams: t.Object({
    project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
    issue_type_id: t.Readonly(t.String({ example: '10003', readOnly: true })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse200:
    t.Array(JiraIssuePrioritySchema),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse401:
    t.Object(
      { detail: t.Optional(t.String()) },
      { example: { detail: 'Authentication credentials were not provided.' } },
    ),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse403:
    t.Object({ detail: t.Optional(t.String({ description: 'Error message.' })) }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusParams: t.Object({
    project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
    issue_type_id: t.Readonly(t.String({ example: '10003', readOnly: true })),
  }),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse200:
    t.Array(JiraIssueStatusSchema),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse403: t.Object(
    { detail: t.Optional(t.String({ description: 'Error message.' })) },
  ),
  getIntegrationsJiraCloudProjectsByProject_idIssue_typesByIssue_type_idStatusResponse404: t.Object(
    { detail: t.Optional(t.String({ description: 'Not found.' })) },
  ),
  getIntegrationsJiraServerProjectsResponse200: t.Array(JiraProjectSchema),
  getIntegrationsJiraServerProjectsResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsJiraServerProjectsResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesParams: t.Object({
    project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
  }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse200: t.Array(JiraIssueTypeSchema),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesParams: t.Object(
    {
      project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
      issue_type_id: t.Readonly(t.String({ example: '10003', readOnly: true })),
    },
  ),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse200:
    t.Array(JiraIssuePrioritySchema),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse401:
    t.Object(
      { detail: t.Optional(t.String()) },
      { example: { detail: 'Authentication credentials were not provided.' } },
    ),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idPrioritiesResponse403:
    t.Object({ detail: t.Optional(t.String({ description: 'Error message.' })) }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusParams: t.Object({
    project_id: t.Readonly(t.String({ example: '10001', readOnly: true })),
    issue_type_id: t.Readonly(t.String({ example: '10003', readOnly: true })),
  }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse200:
    t.Array(JiraIssueStatusSchema),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse401:
    t.Object(
      { detail: t.Optional(t.String()) },
      { example: { detail: 'Authentication credentials were not provided.' } },
    ),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse403:
    t.Object({ detail: t.Optional(t.String({ description: 'Error message.' })) }),
  getIntegrationsJiraServerProjectsByProject_idIssue_typesByIssue_type_idStatusResponse404:
    t.Object({ detail: t.Optional(t.String({ description: 'Not found.' })) }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
