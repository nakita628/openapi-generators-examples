import { Elysia } from 'elysia'
import {
  DefaultSchema,
  DefaultPayloadSchema,
  ProjectSchema,
  ProjectSavedFilterSchema,
  ProjectSettingsSerializerSchema,
  RewritingRuleSerializerSchema,
  URLRewritingRulesSerializerSchema,
  UrlsAggsQueriesSchema,
  UrlsAggsQuerySchema,
  UserSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Default: DefaultSchema,
    DefaultPayload: DefaultPayloadSchema,
    Project: ProjectSchema,
    ProjectSavedFilter: ProjectSavedFilterSchema,
    ProjectSettingsSerializer: ProjectSettingsSerializerSchema,
    RewritingRuleSerializer: RewritingRuleSerializerSchema,
    URLRewritingRulesSerializer: URLRewritingRulesSerializerSchema,
    UrlsAggsQueries: UrlsAggsQueriesSchema,
    UrlsAggsQuery: UrlsAggsQuerySchema,
    User: UserSchema,
  })
  .get('/projects/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getUserProjectsParams,
    query: ProjectsModel.getUserProjectsQuery,
    response: { 200: ProjectsModel.getUserProjectsResponse200, default: 'DefaultPayload' },
    detail: {
      tags: ['User'],
      summary: 'List all active projects for the user',
      description: 'List all active projects for the user',
      operationId: 'getUserProjects',
    },
  })
  .post(
    '/projects/:username/:project_slug/features/url_rewriting/rules_validator',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.testUrlRewritingRulesParams,
      response: { 201: 'URLRewritingRulesSerializer', default: 'DefaultPayload' },
      detail: {
        tags: ['Project'],
        summary: 'Match and replace parts of a URL based on rules passed in POST data',
        description: 'Match and replace parts of a URL based on rules passed in POST data.',
        operationId: 'testUrlRewritingRules',
      },
    },
  )
  .get('/projects/:username/:project_slug/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getSavedFiltersParams,
    query: ProjectsModel.getSavedFiltersQuery,
    response: { 200: ProjectsModel.getSavedFiltersResponse200, default: 'DefaultPayload' },
    detail: {
      tags: ['Project'],
      summary: "List all the project's saved filters (each filter's name, ID and filter value)",
      description: "List all the project's saved filters (each filter's name, ID and filter value)",
      operationId: 'getSavedFilters',
    },
  })
  .get('/projects/:username/:project_slug/filters/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getSavedFilterParams,
    response: { 200: 'ProjectSavedFilter', default: 'DefaultPayload' },
    detail: {
      tags: ['Project'],
      summary: "Retrieves a specific saved filter's name, ID and filter value",
      description: "Retrieves a specific saved filter's name, ID and filter value",
      operationId: 'getSavedFilter',
    },
  })
  .post('/projects/:username/:project_slug/urls/aggs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectUrlsAggsParams,
    query: ProjectsModel.getProjectUrlsAggsQuery,
    body: 'UrlsAggsQueries',
    response: { 201: 'Default', default: 'DefaultPayload' },
    detail: {
      tags: ['Project'],
      summary: 'Project Query aggregator',
      description:
        'Project Query aggregator. It accepts multiple queries that will be executed on all completed analyses in the project',
      operationId: 'getProjectUrlsAggs',
    },
  })
