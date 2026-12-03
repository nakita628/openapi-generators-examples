import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { JsonSuccessBaseSchema, CodedErrorSchema, SimpleSuccessResponse } from '../components'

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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      storage: z
                        .record(
                          z.string(),
                          z
                            .string()
                            .meta({
                              description: '`{key}`: The stored string value for this key.\n',
                            }),
                        )
                        .meta({
                          description:
                            'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ result: 'success', msg: '', storage: { foo: 'bar' } }] }),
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
                z.xor([
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "A typical failed JSON response when a requested key does not exist\nin the bot's storage:\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Key does not exist.', result: 'error' },
                        ],
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                  ),
                ]),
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
                z.xor([
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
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
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        storage: z
          .record(z.string(), z.string())
          .meta({
            description:
              "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
            examples: [{ foo: 'bar' }],
          }),
      }),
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
                z.xor([
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "A typical failed JSON response when a key to be deleted does not exist\nin the bot's storage:\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Key does not exist.', result: 'error' },
                        ],
                      }),
                  ),
                  z.intersection(
                    CodedErrorSchema,
                    z
                      .any()
                      .meta({
                        description: 'A typical failed JSON response when the user is not a bot:\n',
                        examples: [
                          { code: 'PERMISSION_DENIED', msg: 'Must be a bot user', result: 'error' },
                        ],
                      }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        keys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
            examples: [['foo']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
