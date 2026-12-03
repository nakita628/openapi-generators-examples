import { Elysia, t } from 'elysia'
import { ProjectEntitySchema } from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({ ProjectEntity: ProjectEntitySchema })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.GetProjectsQuery,
    response: {
      200: ProjectsModel.GetProjectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'List Projects',
      description: 'List Projects',
      operationId: 'GetProjects',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProjectsModel.PostProjectsBody,
    response: {
      201: 'ProjectEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create Project',
      description: 'Create Project',
      operationId: 'PostProjects',
    },
  })
  .get('/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.GetProjectsIdParams,
    response: {
      200: 'ProjectEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Show Project',
      description: 'Show Project',
      operationId: 'GetProjectsId',
    },
  })
  .delete('/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.DeleteProjectsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Delete Project',
      description: 'Delete Project',
      operationId: 'DeleteProjectsId',
    },
  })
  .patch('/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.PatchProjectsIdParams,
    body: ProjectsModel.PatchProjectsIdBody,
    response: {
      200: 'ProjectEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update Project',
      description: 'Update Project',
      operationId: 'PatchProjectsId',
    },
  })
