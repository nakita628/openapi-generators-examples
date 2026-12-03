import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
                    data: v.pipe(
                      v.array(FolderSchema),
                      v.description(
                        'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
                      ),
                    ),
                    total_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total number of folders'),
                      v.metadata({ examples: [2] }),
                    ),
                    pages: PagesLinkSchema,
                  }),
                ),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [50] }),
          ),
          parent_folder_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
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
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    validator(
      'json',
      v.object({
        folder: v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the folder'),
            v.metadata({ examples: ['Product Documentation'] }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Internal product documentation'] }),
            ),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📚'] }),
            ),
          ),
          parent_folder_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The ID of the parent folder'),
              v.metadata({ examples: [null] }),
            ),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    validator(
      'json',
      v.object({
        folder: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the folder'),
              v.metadata({ examples: ['Updated Product Documentation'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Updated internal product documentation'] }),
            ),
            emoji: v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📖'] }),
            ),
            parent_folder_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              ),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
