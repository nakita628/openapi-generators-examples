import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AuthenticationErrorSchema, ErrorSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders/',
    describeRoute({
      operationId: 'listFolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 'fld_000000000000000003',
                      name: 'nested folder 1',
                      parent_folder_id: 'fld_000000000000000002',
                      path: '/Folder 2',
                    },
                    {
                      id: 'fld_000000000000000002',
                      name: 'Folder 2',
                      parent_folder_id: null,
                      path: '/',
                    },
                    {
                      id: 'fld_000000000000000001',
                      name: 'Folder 1',
                      parent_folder_id: null,
                      path: '/',
                    },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    id: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    parent_folder_id: z.string().nullable().exactOptional(),
                    path: z.string().exactOptional(),
                  }),
                ),
              ),
            },
          },
          description: 'enumerate all folders',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all folders',
      tags: ['PDF'],
    }),
    validator('query', z.object({ parent_folder_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/',
    describeRoute({
      operationId: 'createFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'fld_0000000000000000n1',
                    name: 'Folder 3',
                    parent_folder_id: null,
                    path: '/',
                  },
                },
              },
              schema: resolver(
                z.object({
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  parent_folder_id: z.string().nullable().exactOptional(),
                  path: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'folder created inside another folder',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'parent folder doesnt exist',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  parent_folder_id: z.string().nullable().exactOptional(),
                  path: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'name already exist',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Create a folder',
      tags: ['PDF'],
    }),
    validator(
      'json',
      z
        .object({
          folder: z.object({ name: z.string(), parent_folder_id: z.string().exactOptional() }),
        })
        .meta({ examples: [{ folder: { name: 'Folder 3' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:folder_id',
    describeRoute({
      operationId: 'deleteFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'fld_000000000000000001',
                    name: 'Folder 1',
                    parent_folder_id: null,
                    path: '/',
                  },
                },
              },
              schema: resolver(
                z.object({
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  parent_folder_id: z.string().nullable().exactOptional(),
                  path: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'folder is empty',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'folder doesnt exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'folder has contents',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Delete a folder',
      tags: ['PDF'],
    }),
    validator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/move',
    describeRoute({
      operationId: 'moveFolderToFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'fld_000000000000000001',
                    name: 'Folder 1',
                    parent_folder_id: 'fld_000000000000000002',
                    path: '/Folder 2',
                  },
                },
              },
              schema: resolver(
                z.object({
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  parent_folder_id: z.string().nullable().exactOptional(),
                  path: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'move to root folder',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'parent folder doesnt exist',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Move a folder',
      tags: ['PDF'],
    }),
    validator('param', z.object({ folder_id: z.string() })),
    validator(
      'json',
      z
        .object({ parent_folder_id: z.string().exactOptional() })
        .meta({ examples: [{ parent_folder_id: 'fld_000000000000000002' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:folder_id/rename',
    describeRoute({
      operationId: 'renameFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'fld_000000000000000001',
                    name: 'Folder 3',
                    parent_folder_id: null,
                    path: '/',
                  },
                },
              },
            },
          },
          description: 'successful rename',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(AuthenticationErrorSchema),
            },
          },
          description: 'authentication failed',
        },
        '404': { description: 'folder doesnt belong to me' },
        '422': { description: 'name already exist' },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Rename a folder',
      tags: ['PDF'],
    }),
    validator('param', z.object({ folder_id: z.string() })),
    validator('json', z.object({ name: z.string() }).meta({ examples: [{ name: 'Folder 3' }] })),
    (c) => { throw new Error('Not implemented') },
  )
