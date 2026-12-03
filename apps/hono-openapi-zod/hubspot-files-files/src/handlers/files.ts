import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CollectionResponseFileSchema,
  CollectionResponseFolderSchema,
  FileSchema,
  FileActionResponseSchema,
  FileStatSchema,
  FileUpdateInputSchema,
  FolderSchema,
  FolderInputSchema,
  FolderUpdateInputSchema,
  ImportFromUrlInputSchema,
  ImportFromUrlTaskLocatorSchema,
  SignedUrlSchema,
  ErrorResponse,
} from '../components'

export const filesHandler = new Hono()
  .post(
    '/files/2026-09/files',
    describeRoute({
      tags: ['Files'],
      summary: 'Upload file',
      description:
        'Upload a new file to the HubSpot file manager. This endpoint allows you to specify the file, its name, and the folder where it should be stored. It supports additional options such as specifying a character set or additional options for the file.',
      operationId: 'post-/files/2026-09/files',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: { 'application/json': { schema: resolver(FileSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator(
      'form',
      z
        .object({
          charsetHunch: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
          fileName: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          folderId: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          folderPath: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          options: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/2026-09/files/import-from-url/async',
    describeRoute({
      tags: ['Files'],
      summary: 'Import File',
      description:
        'Import a file asynchronously from a specified URL into the HubSpot file manager. This endpoint allows you to specify various parameters such as access level, duplicate validation strategy, and whether to overwrite existing files. The operation is processed asynchronously, and a task locator is returned to check the status of the import.',
      operationId: 'post-/files/2026-09/files/import-from-url/async',
      responses: {
        '202': {
          description: 'accepted',
          content: {
            'application/json': { schema: resolver(ImportFromUrlTaskLocatorSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator('json', ImportFromUrlInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/import-from-url/async/tasks/:taskId/status',
    describeRoute({
      tags: ['Files'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of an asynchronous file import task using the task ID. This endpoint provides information about the current state of the task, such as whether it is pending, processing, canceled, or complete.',
      operationId: 'get-/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(FileActionResponseSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator('param', z.object({ taskId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/search',
    describeRoute({
      tags: ['Files'],
      summary: 'Search files',
      description:
        'Search for files in the HubSpot account using various filters and criteria. This endpoint allows you to specify multiple query parameters to narrow down the search results based on properties like creation date, size, type, and more. It supports pagination and sorting to manage large sets of data effectively.',
      operationId: 'get-/files/2026-09/files/search',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(CollectionResponseFileSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        allowsAnonymousAccess: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        encoding: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        extension: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        fileMd5: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        heightGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        heightLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        isUsableInContent: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        widthGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        widthLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/stat/:path',
    describeRoute({
      tags: ['Files'],
      summary: 'Retrieve file stats',
      description:
        'Retrieve detailed statistics for a specific file or folder identified by its path. This endpoint provides information about the file or folder, which can be useful for managing and organizing files within your HubSpot account.',
      operationId: 'get-/files/2026-09/files/stat/{path}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FileStatSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId',
    describeRoute({
      tags: ['Files'],
      summary: 'Retrieve file',
      description: 'Retrieve file metadata using its ID.',
      operationId: 'get-/files/2026-09/files/{fileId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FileSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/2026-09/files/:fileId',
    describeRoute({
      tags: ['Files'],
      summary: 'Update file',
      description:
        "Update an existing file in your HubSpot account by specifying the file ID. This operation allows you to modify the file's content and other attributes. It requires the file to be identified by its unique fileId.",
      operationId: 'put-/files/2026-09/files/{fileId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FileSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'form',
      z
        .object({
          charsetHunch: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
          options: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId',
    describeRoute({
      tags: ['Files'],
      summary: 'Delete file',
      description:
        'Delete a specific file from your HubSpot account using its ID. This will delete it from the FileManager and make its url inaccessible',
      operationId: 'delete-/files/2026-09/files/{fileId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/files/:fileId',
    describeRoute({
      tags: ['Files'],
      summary: 'Update file',
      description:
        'Update the details of a specific file in your HubSpot account using its unique identifier. This operation allows you to modify file properties such as name, parent folder, and access settings. It is useful for managing file metadata and ensuring files are organized and accessible as needed.',
      operationId: 'patch-/files/2026-09/files/{fileId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FileSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator('json', FileUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/download',
    describeRoute({
      tags: ['Files'],
      summary: 'Download file',
      description:
        'Download a specific file from your HubSpot account using its ID. It is recommended that this endpoint is only used to access for SENSITIVE files. For PUBLIC files access via the public url. For PRIVATE files access via the signedUrl.',
      operationId: 'get-/files/2026-09/files/{fileId}/download',
      responses: { default: ErrorResponse },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId/gdpr-delete',
    describeRoute({
      tags: ['Files'],
      summary: 'GDPR Delete file',
      description:
        'Delete a file from your HubSpot account in compliance with GDPR regulations. This operation ensures that the specified file is permanently removed and cannot be recovered.',
      operationId: 'delete-/files/2026-09/files/{fileId}/gdpr-delete',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/signed-url',
    describeRoute({
      tags: ['Files'],
      summary: 'Generate signed URL',
      description:
        'Generate a signed URL for a specific file in your HubSpot account. This endpoint allows you to specify the size of the file, the expiration time for the URL, and whether the image should be upscaled. It is useful for securely sharing files with a limited lifespan.',
      operationId: 'get-/files/2026-09/files/{fileId}/signed-url',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(SignedUrlSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        expirationSeconds: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        size: z
          .enum(['icon', 'medium', 'preview', 'thumb'])
          .meta({ examples: [null] })
          .exactOptional(),
        upscale: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/2026-09/folders',
    describeRoute({
      tags: ['Folders'],
      summary: 'Create folder',
      description:
        'Create a new folder in the HubSpot file manager. This endpoint allows you to organize files by creating folders, which can be nested within other folders by specifying a parent folder ID or path.',
      operationId: 'post-/files/2026-09/folders',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: { 'application/json': { schema: resolver(FolderSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator('json', FolderInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/search',
    describeRoute({
      tags: ['Folders'],
      summary: 'Search folders',
      description:
        'Search for folders in the HubSpot file manager using various query parameters to filter results. This endpoint allows you to retrieve folders based on specific criteria such as creation date, update date, folder name, and parent folder IDs. It supports pagination and sorting to help manage large sets of data efficiently.',
      operationId: 'get-/files/2026-09/folders/search',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(CollectionResponseFolderSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderId',
    describeRoute({
      tags: ['Folders'],
      summary: 'Retrieve folder',
      description: 'Retrieve folder metadata by its ID.',
      operationId: 'get-/files/2026-09/folders/{folderId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FolderSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderId',
    describeRoute({
      tags: ['Folders'],
      summary: 'Delete folder by ID',
      description:
        'Delete a folder in your HubSpot account using its ID. This operation deletes the folder and its contents recursively.',
      operationId: 'delete-/files/2026-09/folders/{folderId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    }),
    validator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/folders/:folderId',
    describeRoute({
      tags: ['Folders'],
      summary: 'Update folder',
      description:
        "Update the details of a specific folder in the file manager by providing the folder's unique identifier. This operation allows you to modify folder attributes such as its name or parent folder ID.",
      operationId: 'patch-/files/2026-09/folders/{folderId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FolderSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    }),
    validator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator('json', FolderUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderPath',
    describeRoute({
      tags: ['Folders'],
      summary: 'Retrieve folder by path',
      description: 'Retrieve details about a specific folder in the file manager using its path.',
      operationId: 'get-/files/2026-09/folders/{folderPath}',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(FolderSchema), example: null } },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    }),
    validator(
      'param',
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderPath',
    describeRoute({
      tags: ['Folders'],
      summary: 'Delete folder by path',
      description:
        'Delete a folder in your HubSpot account using its path. This operation deletes the folder and its contents recursively.',
      operationId: 'delete-/files/2026-09/folders/{folderPath}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    }),
    validator(
      'param',
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
