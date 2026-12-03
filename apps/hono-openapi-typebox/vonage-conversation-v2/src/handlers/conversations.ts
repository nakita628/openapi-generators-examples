import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AllEventsSchema, ConversationListSchema, MemberListSchema } from '../components'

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

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    describeRoute({
      description:
        "Please note that not all data is available in the list endpoint. Once \nyou've identified the conversation you need to work with, use the \n[GET /conversations/:id](#get-conversation) endpoint to fetch all of the conversation details\n",
      operationId: 'get-conversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object({
                        data: Type.Optional(
                          Type.Object({
                            conversations: Type.Optional(
                              Type.Array(ConversationListSchema, {
                                description: 'List of conversations matching the provided filter',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: Type.Optional(
                      Type.Object({
                        first: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10',
                                ],
                              }),
                            ),
                          }),
                        ),
                        next: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                                ],
                              }),
                            ),
                          }),
                        ),
                        prev: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                                ],
                              }),
                            ),
                          }),
                        ),
                        self: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                                ],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    cursor: Type.Optional(
                      Type.String({
                        description: 'Current cursor',
                        examples: [
                          '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                        ],
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of results returned on this page.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Conversations',
      tags: ['conversation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          cursor: Type.Optional(Type.String()),
          date_start: Type.Optional(Type.String()),
          date_end: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    describeRoute({
      operationId: 'get-events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object({
                        data: Type.Optional(
                          Type.Object({
                            events: Type.Optional(
                              Type.Array(AllEventsSchema, {
                                description: 'List of events matching the provided filter',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: Type.Optional(
                      Type.Object({
                        first: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                                ],
                              }),
                            ),
                          }),
                        ),
                        next: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                                ],
                              }),
                            ),
                          }),
                        ),
                        prev: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                                ],
                              }),
                            ),
                          }),
                        ),
                        self: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                                ],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of results returned on this page.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Events',
      tags: ['event'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          cursor: Type.Optional(Type.String()),
          start_id: Type.Optional(Type.String()),
          end_id: Type.Optional(Type.String()),
          event_type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    describeRoute({
      operationId: 'get-members',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Object({
                        data: Type.Optional(
                          Type.Object({
                            members: Type.Optional(
                              Type.Array(MemberListSchema, {
                                description: 'List of members matching the provided filter',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    _links: Type.Optional(
                      Type.Object({
                        first: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10',
                                ],
                              }),
                            ),
                          }),
                        ),
                        next: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                                ],
                              }),
                            ),
                          }),
                        ),
                        prev: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                                ],
                              }),
                            ),
                          }),
                        ),
                        self: Type.Optional(
                          Type.Object({
                            href: Type.Optional(
                              Type.String({
                                examples: [
                                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                                ],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of results returned on this page',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Members',
      tags: ['member'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
