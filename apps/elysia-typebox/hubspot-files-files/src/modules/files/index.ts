import { Elysia, t } from 'elysia'
import {
  CollectionResponseFileSchema,
  CollectionResponseFolderSchema,
  ErrorDetailSchema,
  FileSchema,
  FileActionResponseSchema,
  FileStatSchema,
  FileUpdateInputSchema,
  FolderSchema,
  FolderInputSchema,
  FolderUpdateInputSchema,
  ImportFromUrlInputSchema,
  ImportFromUrlTaskLocatorSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  SignedUrlSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { FilesModel } from './model'

export const files = new Elysia()
  .model({
    CollectionResponseFile: CollectionResponseFileSchema,
    CollectionResponseFolder: CollectionResponseFolderSchema,
    ErrorDetail: ErrorDetailSchema,
    File: FileSchema,
    FileActionResponse: FileActionResponseSchema,
    FileStat: FileStatSchema,
    FileUpdateInput: FileUpdateInputSchema,
    Folder: FolderSchema,
    FolderInput: FolderInputSchema,
    FolderUpdateInput: FolderUpdateInputSchema,
    ImportFromUrlInput: ImportFromUrlInputSchema,
    ImportFromUrlTaskLocator: ImportFromUrlTaskLocatorSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    SignedUrl: SignedUrlSchema,
    StandardError: StandardErrorSchema,
  })
  .post('/files/2026-09/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: FilesModel.postFiles202609FilesBody,
    response: { 201: 'File', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Upload file',
      description:
        'Upload a new file to the HubSpot file manager. This endpoint allows you to specify the file, its name, and the folder where it should be stored. It supports additional options such as specifying a character set or additional options for the file.',
      operationId: 'post-/files/2026-09/files',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .post('/files/2026-09/files/import-from-url/async', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportFromUrlInput',
    response: { 202: 'ImportFromUrlTaskLocator', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Import File',
      description:
        'Import a file asynchronously from a specified URL into the HubSpot file manager. This endpoint allows you to specify various parameters such as access level, duplicate validation strategy, and whether to overwrite existing files. The operation is processed asynchronously, and a task locator is returned to check the status of the import.',
      operationId: 'post-/files/2026-09/files/import-from-url/async',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .get('/files/2026-09/files/import-from-url/async/tasks/:taskId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusParams,
    response: { 200: 'FileActionResponse', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve status',
      description:
        'Retrieve the status of an asynchronous file import task using the task ID. This endpoint provides information about the current state of the task, such as whether it is pending, processing, canceled, or complete.',
      operationId: 'get-/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .get('/files/2026-09/files/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFiles202609FilesSearchQuery,
    response: { 200: 'CollectionResponseFile', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Search files',
      description:
        'Search for files in the HubSpot account using various filters and criteria. This endpoint allows you to specify multiple query parameters to narrow down the search results based on properties like creation date, size, type, and more. It supports pagination and sorting to manage large sets of data effectively.',
      operationId: 'get-/files/2026-09/files/search',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .get('/files/2026-09/files/stat/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FilesStatPathParams,
    query: FilesModel.getFiles202609FilesStatPathQuery,
    response: { 200: 'FileStat', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve file stats',
      description:
        'Retrieve detailed statistics for a specific file or folder identified by its path. This endpoint provides information about the file or folder, which can be useful for managing and organizing files within your HubSpot account.',
      operationId: 'get-/files/2026-09/files/stat/{path}',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .get('/files/2026-09/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FilesFileIdParams,
    query: FilesModel.getFiles202609FilesFileIdQuery,
    response: { 200: 'File', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Retrieve file',
      description: 'Retrieve file metadata using its ID.',
      operationId: 'get-/files/2026-09/files/{fileId}',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .put('/files/2026-09/files/:fileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.putFiles202609FilesFileIdParams,
    body: FilesModel.putFiles202609FilesFileIdBody,
    response: { 200: 'File', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Update file',
      description:
        "Update an existing file in your HubSpot account by specifying the file ID. This operation allows you to modify the file's content and other attributes. It requires the file to be identified by its unique fileId.",
      operationId: 'put-/files/2026-09/files/{fileId}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .delete('/files/2026-09/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFiles202609FilesFileIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Delete file',
      description:
        'Delete a specific file from your HubSpot account using its ID. This will delete it from the FileManager and make its url inaccessible',
      operationId: 'delete-/files/2026-09/files/{fileId}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    },
  })
  .patch('/files/2026-09/files/:fileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.patchFiles202609FilesFileIdParams,
    body: 'FileUpdateInput',
    response: { 200: 'File', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Update file',
      description:
        'Update the details of a specific file in your HubSpot account using its unique identifier. This operation allows you to modify file properties such as name, parent folder, and access settings. It is useful for managing file metadata and ensuring files are organized and accessible as needed.',
      operationId: 'patch-/files/2026-09/files/{fileId}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .get('/files/2026-09/files/:fileId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FilesFileIdDownloadParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Download file',
      description:
        'Download a specific file from your HubSpot account using its ID. It is recommended that this endpoint is only used to access for SENSITIVE files. For PUBLIC files access via the public url. For PRIVATE files access via the signedUrl.',
      operationId: 'get-/files/2026-09/files/{fileId}/download',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .delete('/files/2026-09/files/:fileId/gdpr-delete', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFiles202609FilesFileIdGdprDeleteParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'GDPR Delete file',
      description:
        'Delete a file from your HubSpot account in compliance with GDPR regulations. This operation ensures that the specified file is permanently removed and cannot be recovered.',
      operationId: 'delete-/files/2026-09/files/{fileId}/gdpr-delete',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    },
  })
  .get('/files/2026-09/files/:fileId/signed-url', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FilesFileIdSignedUrlParams,
    query: FilesModel.getFiles202609FilesFileIdSignedUrlQuery,
    response: { 200: 'SignedUrl', default: t.Void() },
    detail: {
      tags: ['Files'],
      summary: 'Generate signed URL',
      description:
        'Generate a signed URL for a specific file in your HubSpot account. This endpoint allows you to specify the size of the file, the expiration time for the URL, and whether the image should be upscaled. It is useful for securely sharing files with a limited lifespan.',
      operationId: 'get-/files/2026-09/files/{fileId}/signed-url',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .post('/files/2026-09/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FolderInput',
    response: { 201: 'Folder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Create folder',
      description:
        'Create a new folder in the HubSpot file manager. This endpoint allows you to organize files by creating folders, which can be nested within other folders by specifying a parent folder ID or path.',
      operationId: 'post-/files/2026-09/folders',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .get('/files/2026-09/folders/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FilesModel.getFiles202609FoldersSearchQuery,
    response: { 200: 'CollectionResponseFolder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Search folders',
      description:
        'Search for folders in the HubSpot file manager using various query parameters to filter results. This endpoint allows you to retrieve folders based on specific criteria such as creation date, update date, folder name, and parent folder IDs. It supports pagination and sorting to help manage large sets of data efficiently.',
      operationId: 'get-/files/2026-09/folders/search',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .get('/files/2026-09/folders/:folderPath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FoldersFolderIdParams,
    query: FilesModel.getFiles202609FoldersFolderIdQuery,
    response: { 200: 'Folder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve folder',
      description: 'Retrieve folder metadata by its ID.',
      operationId: 'get-/files/2026-09/folders/{folderId}',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .delete('/files/2026-09/folders/:folderPath', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFiles202609FoldersFolderIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Delete folder by ID',
      description:
        'Delete a folder in your HubSpot account using its ID. This operation deletes the folder and its contents recursively.',
      operationId: 'delete-/files/2026-09/folders/{folderId}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    },
  })
  .patch('/files/2026-09/folders/:folderPath', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FilesModel.patchFiles202609FoldersFolderIdParams,
    body: 'FolderUpdateInput',
    response: { 200: 'Folder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Update folder',
      description:
        "Update the details of a specific folder in the file manager by providing the folder's unique identifier. This operation allows you to modify folder attributes such as its name or parent folder ID.",
      operationId: 'patch-/files/2026-09/folders/{folderId}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.write'] },
      ],
    },
  })
  .get('/files/2026-09/folders/:folderPath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FilesModel.getFiles202609FoldersFolderPathParams,
    query: FilesModel.getFiles202609FoldersFolderPathQuery,
    response: { 200: 'Folder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve folder by path',
      description: 'Retrieve details about a specific folder in the file manager using its path.',
      operationId: 'get-/files/2026-09/folders/{folderPath}',
      security: [
        { oauth2: ['files'] },
        { oauth2: ['files.read'] },
        { oauth2: ['files.ui_hidden.read'] },
      ],
    },
  })
  .delete('/files/2026-09/folders/:folderPath', ({ params }) => { throw new Error('Not implemented') }, {
    params: FilesModel.deleteFiles202609FoldersFolderPathParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Delete folder by path',
      description:
        'Delete a folder in your HubSpot account using its path. This operation deletes the folder and its contents recursively.',
      operationId: 'delete-/files/2026-09/folders/{folderPath}',
      security: [
        { oauth2: ['files.ui_hidden.write'] },
        { oauth2: ['files'] },
        { oauth2: ['files.delete'] },
      ],
    },
  })
