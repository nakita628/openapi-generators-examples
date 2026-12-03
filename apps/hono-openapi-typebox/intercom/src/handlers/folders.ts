import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FolderSchema,
  DeletedFolderObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  PagesLinkSchema,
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

export const foldersHandler = new Hono()
  .get(
    '/folders',
    describeRoute({
      summary: 'List all folders',
      tags: ['Folders'],
      operationId: 'listFolders',
      description:
        'You can fetch a list of all folders for organizing content by making a GET request to `https://api.intercom.io/folders`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description:
            'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
          content: {
            'application/json': {
              example: {
                type: 'list',
                data: [
                  {
                    id: 6,
                    name: 'Product Documentation',
                    description: 'Internal product docs',
                    emoji: '📚',
                    content_count: 5,
                    created_at: 1672928359,
                    updated_at: 1672928610,
                  },
                ],
                total_count: 1,
                pages: { type: 'pages', page: 1, per_page: 50, total_pages: 1 },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    type: Type.Optional(Type.Literal('list', { examples: ['list'] })),
                    data: Type.Optional(
                      Type.Array(FolderSchema, {
                        description:
                          'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
                      }),
                    ),
                    total_count: Type.Optional(
                      Type.Integer({ description: 'Total number of folders', examples: [2] }),
                    ),
                    pages: Type.Optional(PagesLinkSchema),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          parent_folder_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders',
    describeRoute({
      summary: 'Create a folder',
      tags: ['Folders'],
      operationId: 'createFolder',
      description:
        'You can create a new folder for organizing content by making a POST request to `https://api.intercom.io/folders`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'folder created',
          content: {
            'application/json': {
              example: {
                id: 6,
                name: 'Product Documentation',
                description: 'Internal product docs',
                emoji: '📚',
                parent_folder_id: null,
                content_count: 0,
                created_at: 1672928359,
                updated_at: 1672928359,
              },
              schema: resolver(toStandardSchemaV1(FolderSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Object({
            name: Type.String({
              description: 'The name of the folder',
              examples: ['Product Documentation'],
            }),
            description: Type.Optional(
              Type.String({
                description: 'The description of the folder',
                examples: ['Internal product documentation'],
              }),
            ),
            emoji: Type.Optional(
              Type.String({ description: 'An emoji for the folder', examples: ['📚'] }),
            ),
            parent_folder_id: Type.Optional(
              Type.Union([
                Type.Integer({ description: 'The ID of the parent folder', examples: [null] }),
                Type.Null(),
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:id',
    describeRoute({
      summary: 'Retrieve a folder',
      tags: ['Folders'],
      operationId: 'retrieveFolder',
      description:
        'You can fetch the details of a single folder by making a GET request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'folder found',
          content: {
            'application/json': {
              example: {
                id: 6,
                name: 'Product Documentation',
                description: 'Internal product docs',
                emoji: '📚',
                parent_folder_id: null,
                content_count: 5,
                created_at: 1672928359,
                updated_at: 1672928610,
              },
              schema: resolver(toStandardSchemaV1(FolderSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid folder ID',
          content: {
            'application/json': {
              examples: {
                'Invalid folder ID': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'id must be an integer' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:id',
    describeRoute({
      summary: 'Update a folder',
      tags: ['Folders'],
      operationId: 'updateFolder',
      description:
        'You can update a folder by making a PUT request to `https://api.intercom.io/folders/<id>`.\n\nFields you leave out keep their current values. Send `parent_folder_id` as `null` to move the folder to the top level. Folder names longer than 191 characters are truncated.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'folder updated',
          content: {
            'application/json': {
              example: {
                id: 6,
                name: 'Updated Product Documentation',
                description: 'Internal product docs',
                emoji: '📖',
                parent_folder_id: null,
                content_count: 5,
                created_at: 1672928359,
                updated_at: 1672928900,
              },
              schema: resolver(toStandardSchemaV1(FolderSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, for example an invalid folder ID',
          content: {
            'application/json': {
              examples: {
                'Invalid folder ID': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'id must be an integer' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Object({
            name: Type.Optional(
              Type.String({
                description: 'The name of the folder',
                examples: ['Updated Product Documentation'],
              }),
            ),
            description: Type.Optional(
              Type.String({
                description: 'The description of the folder',
                examples: ['Updated internal product documentation'],
              }),
            ),
            emoji: Type.Optional(
              Type.String({ description: 'An emoji for the folder', examples: ['📖'] }),
            ),
            parent_folder_id: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
                  examples: [null],
                }),
                Type.Null(),
              ]),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:id',
    describeRoute({
      summary: 'Delete a folder',
      tags: ['Folders'],
      operationId: 'deleteFolder',
      description:
        'You can delete a folder (if it contains no content) by making a DELETE request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'folder deleted',
          content: {
            'application/json': {
              example: { id: '6', object: 'folder', deleted: true },
              schema: resolver(toStandardSchemaV1(DeletedFolderObjectSchema)),
            },
          },
        },
        '400': {
          description:
            'Invalid folder ID, or the folder is synced from an external source and cannot be deleted',
          content: {
            'application/json': {
              examples: {
                'Invalid folder ID': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [{ code: 'parameter_invalid', message: 'id must be an integer' }],
                  },
                },
                'Synced folder': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      { code: 'parameter_invalid', message: 'Cannot delete synced folders' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description: 'Folder contains content',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
