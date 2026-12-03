import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WorkspaceSchema,
  WorkspaceOutputSchema,
  WorkspaceSearchSchema,
  DeploymentOutputSchema,
  WorkspaceExportSchema,
  NameSearchSchema,
  UserGroupListSchema,
} from '../components'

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

export const workspacesHandler = new Hono()
  .post(
    '/workspaces',
    describeRoute({
      operationId: 'workspaceCreate',
      summary: 'Create a workspace',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the created workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceOutputSchema)),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(WorkspaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspaceGetById',
      summary: 'Retrieve a workspace',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the retrieved workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceOutputSchema)),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspaceUpdate',
      summary: 'Update a workspace',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the updated workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceOutputSchema)),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkspaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    describeRoute({
      operationId: 'workspaceDestroy',
      summary: 'Delete a workspace',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the deleted workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceOutputSchema)),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    describeRoute({
      operationId: 'workspacePublish',
      summary: 'Publish a workspace',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the deployment object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeploymentOutputSchema)),
              examples: { deployment: { $ref: '#/components/examples/deploymentOutput' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    describeRoute({
      operationId: 'workspaceUnpublish',
      summary: 'Unpublish a workspace',
      tags: ['workspaces'],
      responses: { '204': { description: 'The workspace was published successfully.' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    describeRoute({
      operationId: 'workspaceImport',
      summary: 'Import a workspace to an existing workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      tags: ['workspaces'],
      responses: { '204': { description: 'Workspace has been updated.' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          encryptedPassword: Type.Optional(
            Type.String({ description: 'Password for the file if it is encrypted.' }),
          ),
          file: Type.String({ description: 'The export to import.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    describeRoute({
      operationId: 'workspaceExport',
      summary: 'Export a workspace 🔒',
      description: 'This endpoint is only available on an enterprise license.',
      tags: ['workspaces'],
      responses: {
        '200': {
          description:
            'A gzip tarball containing the workspace export, encrypted if password provided.',
          content: {
            'application/gzip': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: ['Tarball containing database and object store contents...'],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkspaceExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    describeRoute({
      operationId: 'workspaceListGroups',
      summary: 'List user groups for a workspace',
      description:
        'Returns groups that grant role or builder access to this workspace. Requires a global admin API key and the user groups and expanded public API features. Both development and production workspace IDs are accepted. SCIM-managed groups are included but their memberships cannot be changed through the public user API.',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the groups associated with the workspace.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserGroupListSchema)),
              examples: { userGroups: { $ref: '#/components/examples/userGroups' } },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/search',
    describeRoute({
      operationId: 'workspaceSearch',
      summary: 'Search for workspaces',
      description: 'Based on workspace properties (currently only name) search for workspaces.',
      tags: ['workspaces'],
      responses: {
        '200': {
          description: 'Returns the workspaces that were found based on the search parameters.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceSearchSchema)),
              examples: { workspaces: { $ref: '#/components/examples/workspaces' } },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(NameSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
