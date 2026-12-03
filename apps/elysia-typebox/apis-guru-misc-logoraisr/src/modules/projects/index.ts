import { Elysia, t } from 'elysia'
import {
  ProcessSchema,
  ProjectSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Process: ProcessSchema,
    Project: ProjectSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
  })
  .get('/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Project', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get user project list.',
      description: "This GET-Method lists the user's projects.",
      operationId: 'projects_list',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectRequest',
    response: { 201: 'ProjectResponse', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create a new project.',
      description: 'This POST-Method creates a new project.',
      operationId: 'projects_create',
    },
  })
  .get('/projects/:project_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.projects_readParams,
    response: { 200: 'Project', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get project details.',
      description: 'This GET-Method returns a specific project.',
      operationId: 'projects_read',
    },
  })
