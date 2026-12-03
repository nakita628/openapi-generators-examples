import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WorkspaceSchema,
  WorkspaceOutputSchema,
  WorkspaceSearchSchema,
  DeploymentOutputSchema,
  WorkspaceExportSchema,
  NameSearchSchema,
  UserGroupListSchema,
} from '../components'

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
              schema: resolver(WorkspaceOutputSchema),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator('json', WorkspaceSchema),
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
              schema: resolver(WorkspaceOutputSchema),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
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
              schema: resolver(WorkspaceOutputSchema),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    validator('json', WorkspaceSchema),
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
              schema: resolver(WorkspaceOutputSchema),
              examples: { workspace: { $ref: '#/components/examples/workspace' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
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
              schema: resolver(DeploymentOutputSchema),
              examples: { deployment: { $ref: '#/components/examples/deploymentOutput' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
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
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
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
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    validator(
      'form',
      z.object({
        encryptedPassword: z
          .string()
          .meta({ description: 'Password for the file if it is encrypted.' })
          .exactOptional(),
        file: z.file().meta({ description: 'The export to import.' }),
      }),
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
                z
                  .file()
                  .meta({ examples: ['Tarball containing database and object store contents...'] }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    validator('json', WorkspaceExportSchema),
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
              schema: resolver(UserGroupListSchema),
              examples: { userGroups: { $ref: '#/components/examples/userGroups' } },
            },
          },
        },
      },
    }),
    validator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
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
              schema: resolver(WorkspaceSearchSchema),
              examples: { workspaces: { $ref: '#/components/examples/workspaces' } },
            },
          },
        },
      },
    }),
    validator('json', NameSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
