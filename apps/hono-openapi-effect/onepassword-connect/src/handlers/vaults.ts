import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorResponseSchema,
  FileSchema,
  VaultSchema,
  ItemSchema,
  FullItemSchema,
  PatchSchema,
} from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    describeRoute({
      operationId: 'GetVaults',
      tags: ['Vaults'],
      summary: 'Get all Vaults',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VaultSchema))),
            },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name eq "Some Vault Name"'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid',
    describeRoute({
      operationId: 'GetVaultById',
      tags: ['Vaults'],
      summary: 'Get Vault details and metadata',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VaultSchema)) },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Vault not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 404, message: 'vault {itemUuid} not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items',
    describeRoute({
      operationId: 'GetVaultItems',
      tags: ['Items'],
      summary: 'Get all items for inside a Vault',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ItemSchema))),
            },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '404': {
          description: 'Vault not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 404, message: 'vault {vaultUuid} not found' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title eq "Some Item Name"'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vaults/:vaultUuid/items',
    describeRoute({
      operationId: 'CreateVaultItem',
      tags: ['Items'],
      summary: 'Create a new Item',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
        },
        '400': {
          description: 'Unable to create item due to invalid input',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 400, message: 'Invalid item category' },
            },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FullItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid',
    describeRoute({
      operationId: 'GetVaultItemById',
      tags: ['Items'],
      summary: 'Get the details of an Item',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vaults/:vaultUuid/items/:itemUuid',
    describeRoute({
      operationId: 'UpdateVaultItem',
      tags: ['Items'],
      summary: 'Update an Item',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
        },
        '400': {
          description: 'Unable to create item due to invalid input',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: {
                status: 400,
                message: "The item doesn't have a {example field name} field.",
              },
            },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FullItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vaults/:vaultUuid/items/:itemUuid',
    describeRoute({
      operationId: 'DeleteVaultItem',
      tags: ['Items'],
      summary: 'Delete an Item',
      security: [{ ConnectToken: [] }],
      responses: {
        '204': { description: 'Successfully deleted an item' },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vaults/:vaultUuid/items/:itemUuid',
    describeRoute({
      description:
        "Applies a modified [RFC6902 JSON Patch](https://tools.ietf.org/html/rfc6902) document to an Item or ItemField. This endpoint only supports `add`, `remove` and `replace` operations.\n\nWhen modifying a specific ItemField, the ItemField's ID in the `path` attribute of the operation object: `/fields/{fieldId}`\n",
      operationId: 'PatchVaultItem',
      tags: ['Items'],
      summary: 'Update a subset of Item attributes',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description:
            'OK - Item updated. If no Patch operations were provided, Item is unmodified.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
          itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files',
    describeRoute({
      operationId: 'GetItemFiles',
      tags: ['Files'],
      summary: 'Get all the files inside an Item',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSchema))),
            },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
        '413': {
          description: 'File content too large to display',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                fileTooLarge: {
                  summary: 'File too large',
                  value: {
                    status: 413,
                    message:
                      'File is too large to inline in request. Use the /v1/vaults/{vaultUUID}/items/{itemUUID}/files/{fileUUID}/content endpoint instead.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid',
    describeRoute({
      operationId: 'GetDetailsOfFileById',
      tags: ['Files'],
      summary: 'Get the details of a File',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '403': {
          description: 'Unauthorized access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 403, message: 'vault {vaultUuid} is not in scope' },
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                fileNotFound: {
                  summary: 'File not found',
                  value: { status: 404, message: 'file {fileUuid} not found' },
                },
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
        '413': {
          description: 'File content too large to display',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                fileTooLarge: {
                  summary: 'File too large',
                  value: {
                    status: 413,
                    message:
                      'File is too large to inline in request. Use the /v1/vaults/{vaultUUID}/items/{itemUUID}/files/{fileUUID}/content endpoint instead.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_files: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vaults/:vaultUuid/items/:itemUuid/files/:fileUuid/content',
    describeRoute({
      operationId: 'DownloadFileByID',
      tags: ['Files'],
      summary: 'Get the content of a File',
      security: [{ ConnectToken: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          headers: {
            'Content-Disposition': {
              schema: { type: 'string', example: 'attachment; filename="privkey.pem"' },
            },
            'Content-Length': { schema: { type: 'string', example: '6432' } },
          },
        },
        '401': {
          description: 'Invalid or missing token',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              example: { status: 401, message: 'Invalid token signature' },
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                fileNotFound: {
                  summary: 'File not found',
                  value: { status: 404, message: 'file {fileUuid} not found' },
                },
                itemNotFound: {
                  summary: 'Item not found',
                  value: { status: 404, message: 'item {itemUuid} not found' },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { status: 404, message: 'vault {vaultUuid} not found' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vaultUuid: Schema.String.check(Schema.isUUID()),
          itemUuid: Schema.String.check(Schema.isUUID()),
          fileUuid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
