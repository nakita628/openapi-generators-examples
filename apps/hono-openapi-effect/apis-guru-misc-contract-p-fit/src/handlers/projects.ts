import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProjectModelPatchSchema, ProjectModelPostSchema } from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      description:
        'Return the list of projects in the organization\n\n\n**Deprecated**: default_format',
      operationId: 'get_projects_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'Get the list of projects',
      tags: ['projects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    describeRoute({
      description:
        'Simply create a new project\n\n**Deprecated**: default_format\n\n**Permission required:** create_inbox',
      operationId: 'post_projects_resource',
      responses: {
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Format Not Found' },
      },
      summary: 'Create a project',
      tags: ['projects'],
    }),
    validator('json', Schema.toStandardSchemaV1(ProjectModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    describeRoute({
      description: 'Get the attributes of the given project\n\n\n**Deprecated**: default_format',
      operationId: 'get_project_resource',
      responses: { '404': { description: 'Not Found' } },
      summary: 'Get project attributes',
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    describeRoute({
      description:
        'Delete the given project.\n\n**WARNING** This will completely remove the project, this is not recoverable\n\n**Permission required:** edit_format_settings',
      operationId: 'delete_project_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete project',
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    describeRoute({
      description:
        'Update the project attributes with the provided arguments\n\n\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'patch_project_resource',
      responses: {
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update project',
      tags: ['projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
