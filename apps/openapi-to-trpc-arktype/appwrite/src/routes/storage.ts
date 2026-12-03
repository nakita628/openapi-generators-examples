import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BucketListSchema, BucketSchema, FileListSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const storageRouter = t.router({
  getStorageBuckets: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(BucketListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBuckets: t.procedure
    .input(
      type({
        bucketId: type('string').describe(
          "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Bucket name'),
        'permissions?': type('string[]').describe(
          'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'fileSecurity?': type('boolean').describe(
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'enabled?': type('boolean').describe(
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        ),
        'maximumFileSize?': type('number.integer').describe(
          'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
        ),
        'allowedFileExtensions?': type('string[]').describe(
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        ),
        'compression?': type("'none' | 'gzip' | 'zstd'").describe(
          "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        ),
        'encryption?': type('boolean').describe(
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        ),
        'antivirus?': type('boolean').describe(
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketId: t.procedure
    .input(type({ bucketId: 'string' }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketId: t.procedure
    .input(
      type({
        bucketId: 'string',
        name: type('string').describe('Bucket name'),
        'permissions?': type('string[]').describe(
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'fileSecurity?': type('boolean').describe(
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
        'enabled?': type('boolean').describe(
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
        ),
        'maximumFileSize?': type('number.integer').describe(
          'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
        ),
        'allowedFileExtensions?': type('string[]').describe(
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
        ),
        'compression?': type("'none' | 'gzip' | 'zstd'").describe(
          "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        ),
        'encryption?': type('boolean').describe(
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
        ),
        'antivirus?': type('boolean').describe(
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketId: t.procedure.input(type({ bucketId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStorageBucketsBucketIdFiles: t.procedure
    .input(type({ bucketId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBucketsBucketIdFiles: t.procedure
    .input(type({ bucketId: 'string' }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileId: t.procedure
    .input(type({ bucketId: 'string', fileId: 'string' }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      type({
        bucketId: 'string',
        fileId: 'string',
        'name?': type('string').describe('Name of the file'),
        'permissions?': type('string[]').describe(
          'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketIdFilesFileId: t.procedure
    .input(type({ bucketId: 'string', fileId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdDownload: t.procedure
    .input(type({ bucketId: 'string', fileId: 'string', 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdPreview: t.procedure
    .input(
      type({
        bucketId: 'string',
        fileId: 'string',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'gravity?':
          "'center' | 'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'",
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'borderWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'borderColor?': 'string',
        'borderRadius?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'opacity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'rotation?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'background?': 'string',
        'output?': "'jpg' | 'jpeg' | 'png' | 'webp' | 'heic' | 'avif' | 'gif'",
        'token?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdView: t.procedure
    .input(type({ bucketId: 'string', fileId: 'string', 'token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
