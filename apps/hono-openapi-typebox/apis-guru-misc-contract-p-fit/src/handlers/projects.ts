import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProjectModelPatchSchema, ProjectModelPostSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(ProjectModelPostSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ project_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
