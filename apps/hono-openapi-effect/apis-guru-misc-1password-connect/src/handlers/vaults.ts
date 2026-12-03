import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorResponseSchema,
  FileSchema,
  FullItemSchema,
  ItemSchema,
  PatchSchema,
  VaultSchema,
} from '../components'

export const vaultsHandler = new Hono()
  .get(
    '/vaults',
    describeRoute({
      operationId: 'GetVaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VaultSchema))),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get all Vaults',
      tags: ['Vaults'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VaultSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'vault {itemUuid} not found', status: 404 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Vault not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get Vault details and metadata',
      tags: ['Vaults'],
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ItemSchema))),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} not found', status: 404 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Vault not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get all items for inside a Vault',
      tags: ['Items'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              example: { message: 'Invalid item category', status: 400 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unable to create item due to invalid input',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Create a new Item',
      tags: ['Items'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get the details of an Item',
      tags: ['Items'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                message: "The item doesn't have a {example field name} field.",
                status: 400,
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unable to create item due to invalid input',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Update an Item',
      tags: ['Items'],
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
      responses: {
        '204': { description: 'Successfully deleted an item' },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Delete an Item',
      tags: ['Items'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FullItemSchema)) },
          },
          description:
            'OK - Item updated. If no Patch operations were provided, Item is unmodified.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Update a subset of Item attributes',
      tags: ['Items'],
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileSchema))),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Item not found',
        },
        '413': {
          content: {
            'application/json': {
              examples: {
                fileTooLarge: {
                  summary: 'File too large',
                  value: {
                    message:
                      'File is too large to inline in request. Use the /v1/vaults/{vaultUUID}/items/{itemUUID}/files/{fileUUID}/content endpoint instead.',
                    status: 413,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File content too large to display',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get all the files inside an Item',
      tags: ['Files'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileSchema)) },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'vault {vaultUuid} is not in scope', status: 403 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized access',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                fileNotFound: {
                  summary: 'File not found',
                  value: { message: 'file {fileUuid} not found', status: 404 },
                },
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File not found',
        },
        '413': {
          content: {
            'application/json': {
              examples: {
                fileTooLarge: {
                  summary: 'File too large',
                  value: {
                    message:
                      'File is too large to inline in request. Use the /v1/vaults/{vaultUUID}/items/{itemUUID}/files/{fileUUID}/content endpoint instead.',
                    status: 413,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File content too large to display',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get the details of a File',
      tags: ['Files'],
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
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Success',
          headers: {
            'Content-Disposition': {
              schema: { example: 'attachment; filename="privkey.pem"', type: 'string' },
            },
            'Content-Length': { schema: { example: '6432', type: 'string' } },
          },
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Invalid token signature', status: 401 },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid or missing token',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                fileNotFound: {
                  summary: 'File not found',
                  value: { message: 'file {fileUuid} not found', status: 404 },
                },
                itemNotFound: {
                  summary: 'Item not found',
                  value: { message: 'item {itemUuid} not found', status: 404 },
                },
                vaultNotFound: {
                  summary: 'Vault not found',
                  value: { message: 'vault {vaultUuid} not found', status: 404 },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File not found',
        },
      },
      security: [{ ConnectToken: [] }],
      summary: 'Get the content of a File',
      tags: ['Files'],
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
