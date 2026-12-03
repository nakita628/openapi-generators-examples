import { Elysia, t } from 'elysia'
import {
  BucketSchema,
  BucketListSchema,
  FileSchema,
  FileListSchema,
} from '../../components/schemas'
import { StorageModel } from './model'

export const storage = new Elysia()
  .model({
    Bucket: BucketSchema,
    BucketList: BucketListSchema,
    File: FileSchema,
    FileList: FileListSchema,
  })
  .get('/storage/buckets', ({ query }) => { throw new Error('Not implemented') }, {
    query: StorageModel.storageListBucketsQuery,
    response: { 200: 'BucketList' },
    detail: {
      tags: ['storage'],
      summary: 'List buckets',
      description:
        'Get a list of all the storage buckets. You can use the query params to filter your results.',
      operationId: 'storageListBuckets',
      security: [{ Project: [], Key: [] }],
    },
  })
  .post('/storage/buckets', ({ body }) => { throw new Error('Not implemented') }, {
    body: StorageModel.storageCreateBucketBody,
    response: { 201: 'Bucket' },
    detail: {
      tags: ['storage'],
      summary: 'Create bucket',
      description: 'Create a new storage bucket.',
      operationId: 'storageCreateBucket',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/storage/buckets/:bucketId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageGetBucketParams,
    response: { 200: 'Bucket' },
    detail: {
      tags: ['storage'],
      summary: 'Get bucket',
      description:
        'Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.',
      operationId: 'storageGetBucket',
      security: [{ Project: [], Key: [] }],
    },
  })
  .put('/storage/buckets/:bucketId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageUpdateBucketParams,
    body: StorageModel.storageUpdateBucketBody,
    response: { 200: 'Bucket' },
    detail: {
      tags: ['storage'],
      summary: 'Update bucket',
      description: 'Update a storage bucket by its unique ID.',
      operationId: 'storageUpdateBucket',
      security: [{ Project: [], Key: [] }],
    },
  })
  .delete('/storage/buckets/:bucketId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageDeleteBucketParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['storage'],
      summary: 'Delete bucket',
      description: 'Delete a storage bucket by its unique ID.',
      operationId: 'storageDeleteBucket',
      security: [{ Project: [], Key: [] }],
    },
  })
  .get('/storage/buckets/:bucketId/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageListFilesParams,
    query: StorageModel.storageListFilesQuery,
    response: { 200: 'FileList' },
    detail: {
      tags: ['storage'],
      summary: 'List files',
      description:
        'Get a list of all the user files. You can use the query params to filter your results.',
      operationId: 'storageListFiles',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .post('/storage/buckets/:bucketId/files', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageCreateFileParams,
    body: StorageModel.storageCreateFileBody,
    response: { 201: 'File' },
    detail: {
      tags: ['storage'],
      summary: 'Create file',
      description:
        "Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.\n\nLarger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.\n\nWhen the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.\n\nIf you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.\n",
      operationId: 'storageCreateFile',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/storage/buckets/:bucketId/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageGetFileParams,
    response: { 200: 'File' },
    detail: {
      tags: ['storage'],
      summary: 'Get file',
      description:
        'Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.',
      operationId: 'storageGetFile',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .put('/storage/buckets/:bucketId/files/:fileId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageUpdateFileParams,
    body: StorageModel.storageUpdateFileBody,
    response: { 200: 'File' },
    detail: {
      tags: ['storage'],
      summary: 'Update file',
      description:
        'Update a file by its unique ID. Only users with write permissions have access to update this resource.',
      operationId: 'storageUpdateFile',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .delete('/storage/buckets/:bucketId/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageDeleteFileParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['storage'],
      summary: 'Delete file',
      description:
        'Delete a file by its unique ID. Only users with write permissions have access to delete this resource.',
      operationId: 'storageDeleteFile',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/storage/buckets/:bucketId/files/:fileId/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageGetFileDownloadParams,
    query: StorageModel.storageGetFileDownloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['storage'],
      summary: 'Get file for download',
      description:
        "Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      operationId: 'storageGetFileDownload',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/storage/buckets/:bucketId/files/:fileId/preview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageGetFilePreviewParams,
    query: StorageModel.storageGetFilePreviewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['storage'],
      summary: 'Get file preview',
      description:
        'Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Preview is supported only for image files smaller than 10MB.',
      operationId: 'storageGetFilePreview',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/storage/buckets/:bucketId/files/:fileId/view', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StorageModel.storageGetFileViewParams,
    query: StorageModel.storageGetFileViewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['storage'],
      summary: 'Get file for view',
      description:
        "Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.",
      operationId: 'storageGetFileView',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
