import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  CollaboratorSchema,
  CommonSearchSchema,
  FundingInformationSchema,
  ProjectSchema,
  ProjectCompleteSchema,
  ProjectsSearchSchema,
  TimelineSchema,
  TimelineUpdateSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Article: ArticleSchema,
    Collaborator: CollaboratorSchema,
    CommonSearch: CommonSearchSchema,
    FundingInformation: FundingInformationSchema,
    Project: ProjectSchema,
    ProjectComplete: ProjectCompleteSchema,
    ProjectsSearch: ProjectsSearchSchema,
    Timeline: TimelineSchema,
    TimelineUpdate: TimelineUpdateSchema,
  })
  .get('/projects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.projects_listQuery,
    headers: ProjectsModel.projects_listHeaders,
    response: {
      200: ProjectsModel.projects_listResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Public Projects',
      description: 'Returns a list of public projects',
      operationId: 'projects_list',
    },
  })
  .post('/projects/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProjectsModel.projects_searchHeaders,
    body: 'ProjectsSearch',
    response: {
      200: ProjectsModel.projects_searchResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Public Projects Search',
      description: 'Returns a list of public articles',
      operationId: 'projects_search',
    },
  })
  .get('/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.project_detailsParams,
    response: { 200: 'ProjectComplete', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Public Project',
      description: 'View a project',
      operationId: 'project_details',
    },
  })
  .get('/projects/:project_id/articles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.project_articlesParams,
    response: {
      200: ProjectsModel.project_articlesResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Public Project Articles',
      description: 'List articles in project',
      operationId: 'project_articles',
    },
  })
