import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileListSchema, BucketListSchema, FileSchema, BucketSchema } from '../components'

export const storageHandler = new Hono()
  .get(
    '/storage/buckets',
    describeRoute({
      summary: 'List buckets',
      operationId: 'storageListBuckets',
      tags: ['storage'],
      description:
        'Get a list of all the storage buckets. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Buckets List',
          content: { 'application/json': { schema: resolver(BucketListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/buckets',
    describeRoute({
      summary: 'Create bucket',
      operationId: 'storageCreateBucket',
      tags: ['storage'],
      description: 'Create a new storage bucket.',
      responses: {
        '201': {
          description: 'Bucket',
          content: { 'application/json': { schema: resolver(BucketSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      z.object({
        bucketId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Bucket name' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        fileSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          })
          .exactOptional(),
        maximumFileSize: z
          .int()
          .meta({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          })
          .exactOptional(),
        allowedFileExtensions: z
          .array(z.string())
          .meta({
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          })
          .exactOptional(),
        compression: z
          .enum(['none', 'gzip', 'zstd'])
          .meta({
            description:
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          })
          .exactOptional(),
        encryption: z
          .boolean()
          .meta({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          })
          .exactOptional(),
        antivirus: z
          .boolean()
          .meta({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId',
    describeRoute({
      summary: 'Get bucket',
      operationId: 'storageGetBucket',
      tags: ['storage'],
      description:
        'Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.',
      responses: {
        '200': {
          description: 'Bucket',
          content: { 'application/json': { schema: resolver(BucketSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ bucketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId',
    describeRoute({
      summary: 'Update bucket',
      operationId: 'storageUpdateBucket',
      tags: ['storage'],
      description: 'Update a storage bucket by its unique ID.',
      responses: {
        '200': {
          description: 'Bucket',
          content: { 'application/json': { schema: resolver(BucketSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ bucketId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Bucket name' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        fileSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          })
          .exactOptional(),
        maximumFileSize: z
          .int()
          .meta({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          })
          .exactOptional(),
        allowedFileExtensions: z
          .array(z.string())
          .meta({
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          })
          .exactOptional(),
        compression: z
          .enum(['none', 'gzip', 'zstd'])
          .meta({
            description:
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          })
          .exactOptional(),
        encryption: z
          .boolean()
          .meta({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          })
          .exactOptional(),
        antivirus: z
          .boolean()
          .meta({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/buckets/:bucketId',
    describeRoute({
      summary: 'Delete bucket',
      operationId: 'storageDeleteBucket',
      tags: ['storage'],
      description: 'Delete a storage bucket by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ bucketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files',
    describeRoute({
      summary: 'List files',
      operationId: 'storageListFiles',
      tags: ['storage'],
      description:
        'Get a list of all the user files. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Files List',
          content: { 'application/json': { schema: resolver(FileListSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/buckets/:bucketId/files',
    describeRoute({
      summary: 'Create file',
      operationId: 'storageCreateFile',
      tags: ['storage'],
      description:
        "Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.\n\nLarger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.\n\nWhen the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.\n\nIf you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.\n",
      responses: {
        '201': {
          description: 'File',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string() })),
    validator(
      'form',
      z.object({
        fileId: z
          .string()
          .meta({
            description:
              "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        file: z
          .string()
          .meta({
            description:
              'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
          }),
        permissions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'Get file',
      operationId: 'storageGetFile',
      tags: ['storage'],
      description:
        'Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.',
      responses: {
        '200': {
          description: 'File',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'Update file',
      operationId: 'storageUpdateFile',
      tags: ['storage'],
      description:
        'Update a file by its unique ID. Only users with write permissions have access to update this resource.',
      responses: {
        '200': {
          description: 'File',
          content: { 'application/json': { schema: resolver(FileSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the file' }).exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/buckets/:bucketId/files/:fileId',
    describeRoute({
      summary: 'Delete file',
      operationId: 'storageDeleteFile',
      tags: ['storage'],
      description:
        'Delete a file by its unique ID. Only users with write permissions have access to delete this resource.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/download',
    describeRoute({
      summary: 'Get file for download',
      operationId: 'storageGetFileDownload',
      tags: ['storage'],
      description:
        "Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      responses: { '200': { description: 'File' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    validator('query', z.object({ token: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/preview',
    describeRoute({
      summary: 'Get file preview',
      operationId: 'storageGetFilePreview',
      tags: ['storage'],
      description:
        'Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Preview is supported only for image files smaller than 10MB.',
      responses: { '200': { description: 'Image' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    validator(
      'query',
      z.object({
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        gravity: z
          .enum([
            'center',
            'top-left',
            'top',
            'top-right',
            'left',
            'right',
            'bottom-left',
            'bottom',
            'bottom-right',
          ])
          .default('center')
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        borderWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        borderColor: z.string().default('').exactOptional(),
        borderRadius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        opacity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(1)
          .exactOptional(),
        rotation: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        background: z.string().default('').exactOptional(),
        output: z.enum(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif']).exactOptional(),
        token: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/view',
    describeRoute({
      summary: 'Get file for view',
      operationId: 'storageGetFileView',
      tags: ['storage'],
      description:
        "Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.",
      responses: { '200': { description: 'File' } },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    validator('query', z.object({ token: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
