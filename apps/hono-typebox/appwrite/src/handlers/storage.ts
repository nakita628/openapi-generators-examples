import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const storageHandler = new Hono()
  .get(
    '/storage/buckets',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/buckets',
    tbValidator(
      'json',
      Type.Object({
        bucketId: Type.String({
          description:
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Bucket name' }),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        fileSecurity: Type.Optional(
          Type.Boolean({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          }),
        ),
        maximumFileSize: Type.Optional(
          Type.Integer({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          }),
        ),
        allowedFileExtensions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          }),
        ),
        compression: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('gzip'), Type.Literal('zstd')], {
            description:
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          }),
        ),
        encryption: Type.Optional(
          Type.Boolean({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          }),
        ),
        antivirus: Type.Optional(
          Type.Boolean({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId',
    tbValidator('param', Type.Object({ bucketId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId',
    tbValidator('param', Type.Object({ bucketId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Bucket name' }),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        fileSecurity: Type.Optional(
          Type.Boolean({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          }),
        ),
        maximumFileSize: Type.Optional(
          Type.Integer({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          }),
        ),
        allowedFileExtensions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          }),
        ),
        compression: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('gzip'), Type.Literal('zstd')], {
            description:
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          }),
        ),
        encryption: Type.Optional(
          Type.Boolean({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          }),
        ),
        antivirus: Type.Optional(
          Type.Boolean({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/buckets/:bucketId',
    tbValidator('param', Type.Object({ bucketId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files',
    tbValidator('param', Type.Object({ bucketId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage/buckets/:bucketId/files',
    tbValidator('param', Type.Object({ bucketId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        fileId: Type.String({
          description:
            "File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        file: Type.String({
          description:
            'Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).',
        }),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/storage/buckets/:bucketId/files/:fileId',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ description: 'Name of the file' })),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/storage/buckets/:bucketId/files/:fileId',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/download',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String({ default: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/preview',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gravity: Type.Optional(
          Type.Union(
            [
              Type.Literal('center'),
              Type.Literal('top-left'),
              Type.Literal('top'),
              Type.Literal('top-right'),
              Type.Literal('left'),
              Type.Literal('right'),
              Type.Literal('bottom-left'),
              Type.Literal('bottom'),
              Type.Literal('bottom-right'),
            ],
            { default: 'center' },
          ),
        ),
        quality: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        borderWidth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        borderColor: Type.Optional(Type.String({ default: '' })),
        borderRadius: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        opacity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '1',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rotation: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        background: Type.Optional(Type.String({ default: '' })),
        output: Type.Optional(
          Type.Union([
            Type.Literal('jpg'),
            Type.Literal('jpeg'),
            Type.Literal('png'),
            Type.Literal('webp'),
            Type.Literal('heic'),
            Type.Literal('avif'),
            Type.Literal('gif'),
          ]),
        ),
        token: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/storage/buckets/:bucketId/files/:fileId/view',
    tbValidator('param', Type.Object({ bucketId: Type.String(), fileId: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String({ default: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
