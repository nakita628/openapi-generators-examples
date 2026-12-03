import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FolderSchema,
  DeletedFolderObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  PagesLinkSchema,
} from '../components'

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
                z.object({
                  type: z
                    .literal('list')
                    .meta({ examples: ['list'] })
                    .exactOptional(),
                  data: z
                    .array(FolderSchema)
                    .meta({
                      description:
                        'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
                    })
                    .exactOptional(),
                  total_count: z
                    .int()
                    .meta({ description: 'Total number of folders', examples: [2] })
                    .exactOptional(),
                  pages: PagesLinkSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        parent_folder_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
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
              schema: resolver(FolderSchema),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    validator(
      'json',
      z.object({
        folder: z.object({
          name: z
            .string()
            .meta({ description: 'The name of the folder', examples: ['Product Documentation'] }),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📚'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({ description: 'The ID of the parent folder', examples: [null] })
            .exactOptional(),
        }),
      }),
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
              schema: resolver(FolderSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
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
              schema: resolver(FolderSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    validator(
      'json',
      z.object({
        folder: z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the folder',
              examples: ['Updated Product Documentation'],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Updated internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📖'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({
              description:
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              examples: [null],
            })
            .exactOptional(),
        }),
      }),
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
              schema: resolver(DeletedFolderObjectSchema),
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
              schema: resolver(ErrorSchema),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '422': {
          description: 'Folder contains content',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
