import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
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
      v.object({
        bucketId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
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
    validator('param', v.object({ bucketId: v.string() })),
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
    validator('param', v.object({ bucketId: v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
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
    validator('param', v.object({ bucketId: v.string() })),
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
    validator('param', v.object({ bucketId: v.string() })),
    validator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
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
    validator('param', v.object({ bucketId: v.string() })),
    validator(
      'form',
      v.object({
        fileId: v.pipe(
          v.string(),
          v.description(
            "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        file: v.pipe(
          v.string(),
          v.description(
            'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the file')),
          permissions: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    validator('query', v.object({ token: v.optional(v.string(), '') })),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    validator(
      'query',
      v.object({
        width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        height: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        gravity: v.optional(
          v.picklist([
            'center',
            'top-left',
            'top',
            'top-right',
            'left',
            'right',
            'bottom-left',
            'bottom',
            'bottom-right',
          ]),
          'center',
        ),
        quality: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        borderWidth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        borderColor: v.optional(v.string(), ''),
        borderRadius: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        opacity: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        rotation: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        background: v.optional(v.string(), ''),
        output: v.optional(v.picklist(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif'])),
        token: v.optional(v.string(), ''),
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
    validator('param', v.object({ bucketId: v.string(), fileId: v.string() })),
    validator('query', v.object({ token: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
