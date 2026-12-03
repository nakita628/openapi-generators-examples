import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SenderIdRequestSchema, SenderIDSchema } from '../components'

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

export const sendersHandler = new Hono()
  .get(
    '/senders',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**',
      operationId: 'GET_v3-senders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        address: '123 Elm St.',
                        address_2: 'Apt. 456',
                        city: 'Denver',
                        country: 'United States',
                        created_at: 1449872165,
                        from: { email: 'from@example.com', name: 'Example INC' },
                        id: 1,
                        locked: false,
                        nickname: 'My Sender ID',
                        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                        state: 'Colorado',
                        updated_at: 1449872165,
                        verified: true,
                        zip: '80202',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ result: Type.Optional(Type.Array(SenderIDSchema)) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get all Sender Identities',
      tags: ['Sender Identities API'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders',
    describeRoute({
      description:
        '**This endpoint allows you to create a new sender identity.**\n\nYou may create up to 100 unique sender identities.',
      operationId: 'POST_senders',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SenderIDSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: '', message: 'The JSON you have submitted cannot be parsed.' },
                      {
                        field: '',
                        message:
                          "You've reached your limit of 100 sender identities. Please delete one or more and try again.",
                      },
                      { field: 'nickname', message: 'nickname is required.' },
                      {
                        field: 'nickname',
                        message: 'You already have a sender identity with the same nickname.',
                      },
                      { field: 'from_name', message: 'from_name is required.' },
                      { field: 'from_email', message: 'from_email is required.' },
                      { field: 'from_email', message: 'From email is not a valid email address.' },
                      { field: 'reply_to', message: 'reply_to is required.' },
                      {
                        field: 'reply_to',
                        message: 'Reply to email is not a valid email address.',
                      },
                      { field: 'address', message: 'address is required.' },
                      { field: 'city', message: 'city is required.' },
                      { field: 'country', message: 'country is required.' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect(
          [
            SenderIdRequestSchema,
            Type.Object({
              from: Type.Optional(Type.Object({}, { required: ['email'] })),
              reply_to: Type.Optional(Type.Object({}, { required: ['email'] })),
              nickname: Type.Unknown(),
              address: Type.Unknown(),
              city: Type.Unknown(),
              country: Type.Unknown(),
            }),
          ],
          {
            examples: [
              {
                address: '123 Elm St.',
                address_2: 'Apt. 456',
                city: 'Denver',
                country: 'United States',
                from: { email: 'from@example.com', name: 'Example INC' },
                nickname: 'My Sender ID',
                reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                state: 'Colorado',
                zip: '80202',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/senders/:sender_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific sender identity.**',
      operationId: 'GET_v3-senders-sender_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SenderIDSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'View a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sender_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/senders/:sender_id',
    describeRoute({
      description: '**This endoint allows you to delete one of your sender identities.**',
      operationId: 'DELETE_v3-senders-sender_id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'locked',
                        message: 'You may only delete a sender identity when it is unlocked.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sender_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/senders/:sender_id',
    describeRoute({
      description:
        '**This endpoint allows you to update a sender identity.**\n\nUpdates to `from.email` require re-verification.\n\nPartial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.',
      operationId: 'PATCH_v3-senders-sender_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '123 Elm St.',
                    address_2: 'Apt. 456',
                    city: 'Denver',
                    country: 'United States',
                    created_at: 1449872165,
                    from: { email: 'from@example.com', name: 'Example INC' },
                    id: 1,
                    locked: false,
                    nickname: 'My Sender ID',
                    reply_to: { email: 'replyto@example.com', name: 'Example INC' },
                    state: 'Colorado',
                    updated_at: 1449872165,
                    verified: true,
                    zip: '80202',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SenderIDSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: '', message: 'The JSON you have submitted cannot be parsed.' },
                      { field: 'nickname', message: 'nickname is required.' },
                      {
                        field: 'nickname',
                        message: 'You already have a sender identity with the same nickname.',
                      },
                      { field: 'from_name', message: 'from_name is required.' },
                      { field: 'from_email', message: 'from_email is required.' },
                      { field: 'from_email', message: 'From email is not a valid email address.' },
                      { field: 'reply_to', message: 'reply_to is required.' },
                      {
                        field: 'reply_to',
                        message: 'Reply to email is not a valid email address.',
                      },
                      { field: 'address', message: 'address is required.' },
                      { field: 'city', message: 'city is required.' },
                      { field: 'country', message: 'country is required.' },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: 'locked',
                        message: 'You may only update a sender identity when it is unlocked.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a Sender Identity',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sender_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SenderIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/senders/:sender_id/resend_verification',
    describeRoute({
      description: '**This enpdoint allows you to resend a sender identity verification email.**',
      operationId: 'POST_v3-senders-sender_id-resend_verification',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        field: '',
                        message: 'The Sender Identity is already verified.  No email sent.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: 'id', message: 'resource not found' }] } },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.Optional(Type.String()),
                          message: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Resend Sender Identity Verification',
      tags: ['Sender Identities API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sender_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
