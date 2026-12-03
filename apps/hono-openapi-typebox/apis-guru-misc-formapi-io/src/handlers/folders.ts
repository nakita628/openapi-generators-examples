import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthenticationErrorSchema, ErrorSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.String()),
                      name: Type.Optional(Type.String()),
                      parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      path: Type.Optional(Type.String()),
                    }),
                  ),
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
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Get a list of all folders',
      tags: ['PDF'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ parent_folder_id: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    path: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'folder created inside another folder',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'parent folder doesnt exist',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    path: Type.Optional(Type.String()),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            folder: Type.Object({
              name: Type.String(),
              parent_folder_id: Type.Optional(Type.String()),
            }),
          },
          { examples: [{ folder: { name: 'Folder 3' } }] },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    path: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'folder is empty',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'folder doesnt exist',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'folder has contents',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Delete a folder',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    parent_folder_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    path: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'move to root folder',
        },
        '401': {
          content: {
            'application/json': {
              examples: { response: { value: { error: 'Unauthorized' } } },
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
            },
          },
          description: 'authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'parent folder doesnt exist',
        },
      },
      security: [{ api_token_basic: [] }],
      summary: 'Move a folder',
      tags: ['PDF'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { parent_folder_id: Type.Optional(Type.String()) },
          { examples: [{ parent_folder_id: 'fld_000000000000000002' }] },
        ),
      ),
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
              schema: resolver(toStandardSchemaV1(AuthenticationErrorSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ folder_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.String() }, { examples: [{ name: 'Folder 3' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
