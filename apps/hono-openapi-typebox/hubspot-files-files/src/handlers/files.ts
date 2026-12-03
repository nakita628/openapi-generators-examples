import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)), example: null },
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
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            charsetHunch: Type.Optional(Type.String({ examples: [null] })),
            file: Type.Optional(Type.String({ examples: [null] })),
            fileName: Type.Optional(Type.String({ examples: [null] })),
            folderId: Type.Optional(Type.String({ examples: [null] })),
            folderPath: Type.Optional(Type.String({ examples: [null] })),
            options: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ImportFromUrlTaskLocatorSchema)),
              example: null,
            },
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
    validator('json', toStandardSchemaV1(ImportFromUrlInputSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileActionResponseSchema)),
              example: null,
            },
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
      'param',
      toStandardSchemaV1(Type.Object({ taskId: Type.String({ examples: [null] }) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponseFileSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          allowsAnonymousAccess: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          before: Type.Optional(Type.String({ examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          encoding: Type.Optional(Type.String({ examples: [null] })),
          expiresAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          expiresAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          expiresAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          extension: Type.Optional(Type.String({ examples: [null] })),
          fileMd5: Type.Optional(Type.String({ examples: [null] })),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          heightGte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          heightLte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          idGte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          idLte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { examples: [null] },
            ),
          ),
          isUsableInContent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String({ examples: [null] })),
          parentFolderIds: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { examples: [null] },
            ),
          ),
          path: Type.Optional(Type.String({ examples: [null] })),
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sizeGte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sizeLte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          type: Type.Optional(Type.String({ examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          url: Type.Optional(Type.String({ examples: [null] })),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          widthGte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          widthLte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FileStatSchema)),
              example: null,
            },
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
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String({ pattern: '.+', examples: [null] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)), example: null },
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
      'param',
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)), example: null },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            charsetHunch: Type.Optional(Type.String({ examples: [null] })),
            file: Type.Optional(Type.String({ examples: [null] })),
            options: Type.Optional(Type.String({ examples: [null] })),
          },
          { examples: [null] },
        ),
      ),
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
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)), example: null },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(FileUpdateInputSchema)),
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
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignedUrlSchema)),
              example: null,
            },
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
      'param',
      toStandardSchemaV1(
        Type.Object({ fileId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expirationSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Type.Union(
              [
                Type.Literal('icon'),
                Type.Literal('medium'),
                Type.Literal('preview'),
                Type.Literal('thumb'),
              ],
              { examples: [null] },
            ),
          ),
          upscale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FolderSchema)),
              example: null,
            },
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
    validator('json', toStandardSchemaV1(FolderInputSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionResponseFolderSchema)),
              example: null,
            },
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
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          before: Type.Optional(Type.String({ examples: [null] })),
          createdAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          createdAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          idGte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          idLte: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { examples: [null] },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String({ examples: [null] })),
          parentFolderIds: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { examples: [null] },
            ),
          ),
          path: Type.Optional(Type.String({ examples: [null] })),
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
          sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
          updatedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAtGte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
          updatedAtLte: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FolderSchema)),
              example: null,
            },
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
      'param',
      toStandardSchemaV1(
        Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FolderSchema)),
              example: null,
            },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ folderId: Type.String({ pattern: '\\d+', examples: [null] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(FolderUpdateInputSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FolderSchema)),
              example: null,
            },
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
      'param',
      toStandardSchemaV1(
        Type.Object({ folderPath: Type.String({ pattern: '.+', examples: [null] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          properties: Type.Optional(
            Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ folderPath: Type.String({ pattern: '.+', examples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
