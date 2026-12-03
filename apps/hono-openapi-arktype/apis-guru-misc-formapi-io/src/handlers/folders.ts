import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(
                  type({
                    'id?': 'string',
                    'name?': 'string',
                    'parent_folder_id?': 'string | null',
                    'path?': 'string',
                  }),
                ).array(),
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
    validator('query', type({ 'parent_folder_id?': 'string' })),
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
                type({
                  'id?': 'string',
                  'name?': 'string',
                  'parent_folder_id?': 'string | null',
                  'path?': 'string',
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
                type({
                  'id?': 'string',
                  'name?': 'string',
                  'parent_folder_id?': 'string | null',
                  'path?': 'string',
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
    validator('json', type({ folder: type({ name: 'string', 'parent_folder_id?': 'string' }) })),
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
                type({
                  'id?': 'string',
                  'name?': 'string',
                  'parent_folder_id?': 'string | null',
                  'path?': 'string',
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
    validator('param', type({ folder_id: 'string' })),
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
                type({
                  'id?': 'string',
                  'name?': 'string',
                  'parent_folder_id?': 'string | null',
                  'path?': 'string',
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
    validator('param', type({ folder_id: 'string' })),
    validator('json', type({ 'parent_folder_id?': 'string' })),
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
    validator('param', type({ folder_id: 'string' })),
    validator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
