import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TrueSuccessResponse, AuthorizationErrorResponse } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/emoji-custom.all',
    describeRoute({
      tags: ['Custom Emoji'],
      summary: 'List All Custom Emojis',
      description:
        'List all custom emojis.\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.11.0            | Added the `name` query parameter       |\n|0.63.0            | Added       |',
      operationId: 'get-api-v1-emoji-custom.all',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    emojis: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          aliases: Type.Optional(Type.Array(Type.String())),
                          extension: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    emojis: [
                      {
                        _id: '6542e83aa2f73c7460e18efb',
                        name: 'happy',
                        aliases: ['happy-gang'],
                        extension: 'png',
                        _updatedAt: '2023-11-02T00:07:22.433Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ examples: ['emoji-one'] })),
          offset: Type.Optional(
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
          count: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.create',
    describeRoute({
      tags: ['Custom Emoji'],
      summary: 'Create an Emoji',
      description:
        'Upload a custom emoji to the workspace. Make sure that you have configured the storage system. For details, refer to the [Manage Custom Sounds and Emojis](https://docs.rocket.chat/docs/manage-custom-sounds-and-emojis) document.\n\nPermission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |\n',
      operationId: 'post-api-v1-emoji-custom.create',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': { value: { success: false, error: 'Missing Content-Type' } },
                'Example 2': {
                  value: {
                    success: false,
                    error: '[No file uploaded]',
                    errorType: 'No file uploaded',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          emoji: Type.String({ description: 'The image file to use as the new custom emoji.' }),
          name: Type.String({
            description: 'The name of the new custom emoji.',
            examples: ['grinning_cat'],
          }),
          aliases: Type.Optional(
            Type.String({
              description:
                'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
              examples: ['happy_cat,smiley_cat'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.delete',
    describeRoute({
      tags: ['Custom Emoji'],
      summary: 'Delete a Custom Emoji',
      description:
        'Delete a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
      operationId: 'post-api-v1-emoji-custom.delete',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: { success: false, error: 'The "emojiId" params is required!' },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: 'Invalid emoji [Custom_Emoji_Error_Invalid_Emoji]',
                    errorType: 'Custom_Emoji_Error_Invalid_Emoji',
                    details: { method: 'deleteEmojiCustom' },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ emojiId: Type.String({ description: 'Enter the emoji ID to delete.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/emoji-custom.list',
    describeRoute({
      tags: ['Custom Emoji'],
      summary: 'Get Updated List of Custom Emojis',
      description:
        'Get a list of updated and removed emojis.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0            | Added  `_id` and  `_updatedAt` query parameter     |\n|0.75.0            | Added       |',
      operationId: 'get-api-v1-emoji-custom.list',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    emojis: Type.Optional(
                      Type.Object({
                        update: Type.Optional(
                          Type.Array(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              aliases: Type.Optional(Type.Array(Type.Object({}))),
                              extension: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        remove: Type.Optional(
                          Type.Array(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              aliases: Type.Optional(Type.Array(Type.Object({}))),
                              extension: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    emojis: {
                      update: [
                        {
                          _id: 'S5XvYppoLrLd9JvQm',
                          name: 'teste',
                          aliases: [],
                          extension: 'jpg',
                          _updatedAt: '2019-02-18T16:48:35.119Z',
                        },
                      ],
                      remove: [
                        {
                          _id: '2dbVBG434dnsdh23',
                          name: 'teste3',
                          aliases: [],
                          extension: 'jpg',
                          _updatedAt: '2019-02-18T16:48:35.119Z',
                        },
                      ],
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(Type.String()),
          _updatedAt: Type.Optional(Type.String()),
          _id: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.update',
    describeRoute({
      tags: ['Custom Emoji'],
      summary: 'Update a Custom Emoji',
      description:
        'Update a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
      operationId: 'post-api-v1-emoji-custom.update',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: '[The required "_id" query param is missing.]',
                    errorType: 'The required "_id" query param is missing.',
                  },
                },
                'Example 2': {
                  value: {
                    success: false,
                    error: '[Emoji not found.]',
                    errorType: 'Emoji not found.',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          emoji: Type.Optional(
            Type.String({
              description: 'Upload the emoji file that you want to update as form-data.',
            }),
          ),
          name: Type.String({
            description: 'Enter the name of the emoji that you want to update.',
            examples: ['my-custom-emoji'],
          }),
          _id: Type.String({
            description: 'Enter the emoji ID to be updated.',
            examples: ['AG7DSB2H32YHS'],
          }),
          aliases: Type.Optional(
            Type.String({
              description:
                'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
              examples: ['emoji-alias'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-sounds.list',
    describeRoute({
      tags: ['Custom Sounds'],
      summary: 'List Custom Sounds',
      description:
        'List all custom sounds. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n| 2.4.0            | Added       |\n| 2.4.0            | Added `name` query parameter for filtering.      |',
      operationId: 'get-api-v1-custom-sounds.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sounds: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          extension: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                Success: {
                  value: {
                    sounds: [
                      {
                        _id: '65462caea2f73c7460e18f83',
                        name: 'doremi',
                        extension: 'mp3',
                        _updatedAt: '2023-11-04T11:36:14.171Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          count: Type.Optional(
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
          name: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.create',
    describeRoute({
      tags: ['Custom Sounds'],
      summary: 'Create Custom Sound',
      description:
        'Upload a new custom sound to the workspace.\n\n- The request must be sent as `multipart/form-data` and contain the audio file in the `sound` field and the display name in the `name` field.\n\n- The file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sound: Type.Optional(Type.Object({ _id: Type.Optional(Type.String()) })),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: { sound: { _id: '65462caea2f73c7460e18f83' }, success: true },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'MIME type not allowed': {
                  value: { success: false, error: 'MIME type not allowed' },
                },
                'File too large': { value: { success: false, error: '[error-file-too-large]' } },
                'Name already in use': {
                  value: {
                    success: false,
                    error:
                      'The custom sound name is already in use [Custom_Sound_Error_Name_Already_In_Use]',
                  },
                },
                'Invalid name': {
                  value: { success: false, error: '<script> is not a valid name' },
                },
                'Missing required field': {
                  value: {
                    success: false,
                    error: "must have required property 'name' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          sound: Type.String({
            description:
              'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
          }),
          name: Type.String({
            description:
              'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
            examples: ['doremi'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.update',
    describeRoute({
      tags: ['Custom Sounds'],
      summary: 'Update Custom Sound',
      description:
        'Update an existing custom sound.\n\n- The request must be sent as `multipart/form-data`. The `_id` and `name` fields are required; the `sound` file field is optional and only required when replacing the audio file.\n\n- When a new file is provided, the file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.update',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Sound not found': { value: { success: false, error: 'Custom Sound not found.' } },
                'MIME type not allowed': {
                  value: { success: false, error: 'MIME type not allowed' },
                },
                'File too large': { value: { success: false, error: '[error-file-too-large]' } },
                'Name already in use': {
                  value: {
                    success: false,
                    error:
                      'The custom sound name is already in use [Custom_Sound_Error_Name_Already_In_Use]',
                  },
                },
                'Invalid name': {
                  value: { success: false, error: '<script> is not a valid name' },
                },
                'Missing required field': {
                  value: {
                    success: false,
                    error: "must have required property '_id' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          _id: Type.String({
            description: 'The ID of the custom sound to update.',
            examples: ['65462caea2f73c7460e18f83'],
          }),
          name: Type.String({
            description:
              'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
            examples: ['doremi-v2'],
          }),
          sound: Type.Optional(
            Type.String({
              description:
                'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-user-status.list',
    describeRoute({
      tags: ['Custom User Status'],
      summary: 'List Custom User Status',
      description:
        "Lists all available custom user's status.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0           | Added `name` and `_id` query parameters for filtering.      |\n|2.4.0            | Added       |",
      operationId: 'get-api-v1-custom-user-status.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    statuses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          statusType: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    statuses: [
                      {
                        _id: '63f61be0b000b6b6d86704c8',
                        name: 'brb',
                        statusType: 'away',
                        _updatedAt: '2023-02-22T13:42:56.811Z',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          _id: Type.Optional(Type.String()),
          count: Type.Optional(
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
          offset: Type.Optional(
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
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.create',
    describeRoute({
      tags: ['Custom User Status'],
      summary: 'Create Custom Status',
      description:
        'Create a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |\n',
      operationId: 'post-api-v1-custom-user-status.create',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    customUserStatus: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        statusType: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    customUserStatus: {
                      _id: '65462e97a2f73c7460e18f84',
                      name: 'caught up',
                      statusType: 'busy',
                      _updatedAt: '2023-11-04T11:44:23.366Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(Type.Object({ method: Type.Optional(Type.String()) })),
                  }),
                ),
              ),
              examples: {
                'Missing Name Param': {
                  value: {
                    success: false,
                    error: 'The field Name is required [error-the-field-is-required]',
                    errorType: 'error-the-field-is-required',
                    details: { method: 'insertOrUpdateUserStatus', field: 'Name' },
                  },
                },
                'Status name already in use': {
                  value: {
                    success: false,
                    error:
                      'The custom user status name is already in use [Custom_User_Status_Error_Name_Already_In_Use]',
                    errorType: 'Custom_User_Status_Error_Name_Already_In_Use',
                    details: { method: 'insertOrUpdateUserStatus' },
                  },
                },
                'Invalid Status Type': {
                  value: {
                    success: false,
                    error: 'Offline is not a valid status type [error-input-is-not-a-valid-field]',
                    errorType: 'error-input-is-not-a-valid-field',
                    details: {
                      method: 'insertOrUpdateUserStatus',
                      input: 'Offline',
                      field: 'StatusType',
                    },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the custom status.' }),
          statusType: Type.String({
            description:
              'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.update',
    describeRoute({
      tags: ['Custom User Status'],
      summary: 'Update Custom Status',
      description:
        'Update a custom status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'post-api-v1-custom-user-status.update',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    customUserStatus: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        statusType: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    customUserStatus: {
                      _id: '65462e97a2f73c7460e18f84',
                      name: 'caught up again',
                      statusType: 'busy',
                      _updatedAt: '2023-11-04T11:51:28.353Z',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User status not found': {
                  value: {
                    success: false,
                    error: 'No custom user status found with the id of "SeZHHb77QXWRbnDh".',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          _id: Type.String({ description: 'The `_id` of the custom status.' }),
          name: Type.String({ description: 'The updated name of the custom status.' }),
          statusType: Type.String({ description: 'The updated `statusType` of the custom status' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.delete',
    describeRoute({
      tags: ['Custom User Status'],
      summary: 'Delete Custom User Status',
      description:
        'Delete a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'post-api-v1-custom-user-status.delete',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'User status Id is required:': {
                  value: { success: false, error: 'The "customUserStatusId" params is required!' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          customUserStatusId: Type.String({ description: 'The `_id` of the custom status' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/assets.setAsset',
    describeRoute({
      tags: ['Assets'],
      summary: 'Set Asset',
      description:
        "Upload an <a href=\"https://docs.rocket.chat/docs/assets\" target=\"_blank\"> asset</a> by name. Permissions required: `manage-assets`. Make sure that the workspace's <a href='https://docs.rocket.chat/docs/file-upload' target='_blank'>file upload settings</a> are configured as required. The allowed file size and type depend on the file upload settings.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |",
      operationId: 'post-api-v1-assets.setAsset',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'No asset name': { value: { success: false, error: 'Invalid asset' } },
                'Example 1': {
                  value: {
                    success: false,
                    error: '[No file uploaded]',
                    errorType: 'No file uploaded',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          asset: Type.String({ description: 'Upload the file as form-data.' }),
          assetName: Type.String({
            description:
              'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
            examples: ['logo'],
          }),
          refreshAllClients: Type.Optional(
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
    '/api/v1/assets.unsetAsset',
    describeRoute({
      tags: ['Assets'],
      summary: 'Unset Asset',
      description:
        'Remove an asset by name. Permissions required: `manage-assets` .\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |',
      operationId: 'post-api-v1-assets.unsetAsset',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Example 1': {
                  value: {
                    success: false,
                    error: "must have required property 'assetName' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assetName: Type.String({
            description:
              'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
          }),
          refreshAllClients: Type.Optional(
            Type.Boolean({
              description:
                'Set to true if all clients must be refreshed to immediately apply the changes.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.delete',
    describeRoute({
      tags: ['Custom Sounds'],
      summary: 'Delete Custom Sound',
      description:
        'Delete a custom sound from the workspace by its `_id`. This also removes the associated audio file from storage. This endpoint replaces the DDP method `deleteCustomSound`, which was removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0   | Added       |',
      operationId: 'post-api-v1-custom-sounds.delete',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid sound': {
                  value: { success: false, error: 'Custom_Sound_Error_Invalid_Sound' },
                },
                'Missing required field': {
                  value: {
                    success: false,
                    error: "must have required property '_id' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          _id: Type.String({
            description:
              'The ID of the custom sound to delete. Must be at least one character long.',
            examples: ['65462caea2f73c7460e18f83'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-sounds.getOne',
    describeRoute({
      summary: 'Get Custom Sound',
      tags: ['Custom Sounds'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    sound: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        extension: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Request succeeded; returns the sound metadata.': {
                  value: {
                    success: true,
                    sound: {
                      _id: '65462caea2f73c7460e18f83',
                      name: 'doremi',
                      extension: 'mp3',
                      _updatedAt: '2023-11-04T11:36:14.171Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Invalid or missing _id': {
                  value: {
                    success: false,
                    error: '[The required "_id" query param is missing.]',
                    errorType: 'The required "_id" query param is missing.',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Unauthorized login attempt': {
                  value: { success: false, error: 'You must be logged in to do this.' },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'No permission': {
                  value: {
                    success: false,
                    error: 'User does not have the permissions required for this action',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: {
                'Sound not found': { value: { success: false, error: 'Custom Sound not found.' } },
              },
            },
          },
        },
      },
      operationId: 'get-api-v1-custom-sounds.getOne',
      description:
        '- Returns one custom sound record for the workspace. You must pass the sound’s `_id` as a query parameter.\n\n- Authentication is required. The response includes the sound’s metadata (`name`, `extension`, `_updatedAt`), not the binary file.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.3.0   | Added       |',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ _id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
