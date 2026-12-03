import { Elysia, t } from 'elysia'
import { ProjectModelPatchSchema, ProjectModelPostSchema } from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({ ProjectModelPatch: ProjectModelPatchSchema, ProjectModelPost: ProjectModelPostSchema })
  .get('/projects', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get the list of projects',
      description:
        'Return the list of projects in the organization\n\n\n**Deprecated**: default_format',
      operationId: 'get_projects_resource',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectModelPost',
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Create a project',
      description:
        'Simply create a new project\n\n**Deprecated**: default_format\n\n**Permission required:** create_inbox',
      operationId: 'post_projects_resource',
    },
  })
  .get('/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.get_project_resourceParams,
    response: { 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Get project attributes',
      description: 'Get the attributes of the given project\n\n\n**Deprecated**: default_format',
      operationId: 'get_project_resource',
    },
  })
  .delete('/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.delete_project_resourceParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Delete project',
      description:
        'Delete the given project.\n\n**WARNING** This will completely remove the project, this is not recoverable\n\n**Permission required:** edit_format_settings',
      operationId: 'delete_project_resource',
    },
  })
  .patch('/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.patch_project_resourceParams,
    body: 'ProjectModelPatch',
    response: { 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['projects'],
      summary: 'Update project',
      description:
        'Update the project attributes with the provided arguments\n\n\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'patch_project_resource',
    },
  })
