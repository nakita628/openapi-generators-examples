import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonSuccessBaseSchema, CodedErrorSchema, SimpleSuccessResponse } from '../components'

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

export const botStorageHandler = new Hono()
  .get(
    '/bot_storage',
    describeRoute({
      operationId: 'get-bot-storage',
      summary: "Get a bot's stored data",
      tags: ['bots'],
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nRetrieve [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        storage: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.String({
                              description: '`{key}`: The stored string value for this key.\n',
                            }),
                            {
                              description:
                                'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [{ result: 'success', msg: '', storage: { foo: 'bar' } }],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "A typical failed JSON response when a requested key does not exist\nin the bot's storage:\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Key does not exist.', result: 'error' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bot_storage',
    describeRoute({
      operationId: 'update-bot-storage',
      summary: "Update a bot's stored data",
      tags: ['bots'],
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nAdd or update [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\nEach bot has a limited storage set by the server, which normally is a\ndefault of 10,000,000 characters.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "A typical failed JSON response when the request would exceed the\nserver's storage size limit:\n",
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Request exceeds storage limit by 42 characters. The limit is 10000000 characters.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          storage: Type.Record(Type.String(), Type.String(), {
            description:
              "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
            examples: [{ foo: 'bar' }],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot_storage',
    describeRoute({
      operationId: 'remove-bot-storage',
      summary: "Remove a bot's stored data",
      tags: ['bots'],
      description:
        '!!! warn ""\n\n    **Note:** This endpoint is only available to [bot user](/help/bots-overview)\n    accounts.\n\nDelete [data stored](/help/interactive-bots-api#bot_handlerstorage)\nfor a bot user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 494), users who\nwere not bots could access this endpoint.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "A typical failed JSON response when a key to be deleted does not exist\nin the bot's storage:\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Key does not exist.', result: 'error' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          keys: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
              examples: [['foo']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
