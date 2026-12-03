import { t, type UnwrapSchema } from 'elysia'

export const StorageModel = {
  storageListBucketsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  storageCreateBucketBody: t.Object({
    bucketId: t.String({
      description:
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Bucket name' }),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    fileSecurity: t.Optional(
      t.Boolean({
        description:
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      }),
    ),
    maximumFileSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      }),
    ),
    allowedFileExtensions: t.Optional(
      t.Array(t.String(), {
        description:
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      }),
    ),
    compression: t.Optional(
      t.UnionEnum(['none', 'gzip', 'zstd'], {
        description:
          "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        default: undefined,
      }),
    ),
    encryption: t.Optional(
      t.Boolean({
        description:
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      }),
    ),
    antivirus: t.Optional(
      t.Boolean({
        description:
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      }),
    ),
  }),
  storageGetBucketParams: t.Object({ bucketId: t.String() }),
  storageUpdateBucketParams: t.Object({ bucketId: t.String() }),
  storageUpdateBucketBody: t.Object({
    name: t.String({ description: 'Bucket name' }),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    fileSecurity: t.Optional(
      t.Boolean({
        description:
          'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      }),
    ),
    maximumFileSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      }),
    ),
    allowedFileExtensions: t.Optional(
      t.Array(t.String(), {
        description:
          'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      }),
    ),
    compression: t.Optional(
      t.UnionEnum(['none', 'gzip', 'zstd'], {
        description:
          "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
        default: undefined,
      }),
    ),
    encryption: t.Optional(
      t.Boolean({
        description:
          "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      }),
    ),
    antivirus: t.Optional(
      t.Boolean({
        description:
          "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      }),
    ),
  }),
  storageDeleteBucketParams: t.Object({ bucketId: t.String() }),
  storageListFilesParams: t.Object({ bucketId: t.String() }),
  storageListFilesQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  storageCreateFileParams: t.Object({ bucketId: t.String() }),
  storageCreateFileBody: t.Form({
    fileId: t.String({
      description:
        "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    file: t.String({
      description:
        'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
    }),
    permissions: t.Optional(
      t.ArrayQuery(t.String(), {
        description:
          'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
  }),
  storageGetFileParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageUpdateFileParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageUpdateFileBody: t.Object({
    name: t.Optional(t.String({ description: 'Name of the file' })),
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      }),
    ),
  }),
  storageDeleteFileParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageGetFileDownloadParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageGetFileDownloadQuery: t.Object({ token: t.Optional(t.String({ default: '' })) }),
  storageGetFilePreviewParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageGetFilePreviewQuery: t.Object({
    width: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    height: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    gravity: t.Optional(
      t.UnionEnum(
        [
          'center',
          'top-left',
          'top',
          'top-right',
          'left',
          'right',
          'bottom-left',
          'bottom',
          'bottom-right',
        ],
        { default: 'center' },
      ),
    ),
    quality: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: -1 }),
    ),
    borderWidth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    borderColor: t.Optional(t.String({ default: '' })),
    borderRadius: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    opacity: t.Optional(t.Number({ format: 'float', default: 1 })),
    rotation: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    background: t.Optional(t.String({ default: '' })),
    output: t.Optional(
      t.UnionEnum(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif'], { default: '' }),
    ),
    token: t.Optional(t.String({ default: '' })),
  }),
  storageGetFileViewParams: t.Object({ bucketId: t.String(), fileId: t.String() }),
  storageGetFileViewQuery: t.Object({ token: t.Optional(t.String({ default: '' })) }),
} as const

export type StorageModel = {
  [k in keyof typeof StorageModel]: UnwrapSchema<(typeof StorageModel)[k]>
}
