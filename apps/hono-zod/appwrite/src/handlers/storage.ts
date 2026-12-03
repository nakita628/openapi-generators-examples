import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const storageHandler = new Hono()
  .get(
    '/storage/buckets',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId',
    sValidator('param', z.object({ bucketId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files',
    sValidator('param', z.object({ bucketId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId/files/:fileId',
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/download',
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator('query', z.object({ token: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/preview',
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ bucketId: z.string(), fileId: z.string() })),
    sValidator('query', z.object({ token: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
