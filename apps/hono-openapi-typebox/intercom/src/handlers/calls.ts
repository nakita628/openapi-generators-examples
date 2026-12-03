import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CallSchema,
  CallListSchema,
  CallTranscriptTurnSchema,
  ErrorSchema,
  IntercomVersionSchema,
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

export const callsHandler = new Hono()
  .get(
    '/calls',
    describeRoute({
      summary: 'List all calls',
      tags: ['Calls'],
      operationId: 'listCalls',
      description:
        'Retrieve a paginated list of calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [],
                    total_count: 0,
                    pages: { type: 'pages', page: 1, per_page: 25, total_pages: 0 },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CallListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too large': {
                  value: {
                    type: 'error.list',
                    request_id: '5d1f7a3c-8e2b-4c64-9a0f-1b7e3c2d4f90',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
                'Per page too small': {
                  value: {
                    type: 'error.list',
                    request_id: '0c9b6e41-27d3-4a85-b1f6-6e8a3d5c7b12',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too small' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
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
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calls/:call_id',
    describeRoute({
      summary: 'Get a call',
      tags: ['Calls'],
      operationId: 'showCall',
      description:
        'Retrieve a single call by id.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'call',
                    id: '123',
                    conversation_id: '456',
                    admin_id: '789',
                    contact_id: '6762f0dd1bb69f9f2193bb83',
                    state: 'ended',
                    initiated_at: 1734537437,
                    answered_at: 1734537440,
                    ended_at: 1734537530,
                    created_at: 1734537437,
                    updated_at: 1734537531,
                    recording_url: 'https://api.intercom.io/calls/123/recording',
                    transcription_url: 'https://api.intercom.io/calls/123/transcript',
                    call_type: 'phone',
                    direction: 'outbound',
                    ended_reason: null,
                    phone: '+15551234567',
                    fin_recording_url: 'https://api.intercom.io/calls/124/recording',
                    fin_transcription_url: 'https://api.intercom.io/calls/124/transcript',
                    duration: 90,
                    talk_time: 85,
                    queue_time: null,
                    hold_time: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CallSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '9bc4fc62-7cdf-4f72-a56e-02af4836d499',
                    errors: [{ code: 'not_found', message: 'Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calls/:call_id/recording',
    describeRoute({
      summary: 'Get call recording by call id',
      tags: ['Calls'],
      operationId: 'showCallRecording',
      description:
        "Redirects to a signed URL for the call's recording if it exists.\n\nRequires the `read_conversations` OAuth scope.\n",
      responses: {
        '302': {
          description: 'Redirect to signed recording URL',
          headers: {
            Location: {
              description: 'The signed recording URL',
              schema: { type: 'string', format: 'uri' },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Call or recording not found',
          content: {
            'application/json': {
              examples: {
                'Recording not found': {
                  value: {
                    type: 'error.list',
                    request_id: '9bc4fc62-7cdf-4f72-a56e-02af4836d499',
                    errors: [{ code: 'call_recording_not_found', message: 'Recording Not Found' }],
                  },
                },
                'Call not found': {
                  value: {
                    type: 'error.list',
                    request_id: '4f2d8b17-6a39-4e0c-8d51-c3b7a90e1f26',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ call_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calls/:id/transcript',
    describeRoute({
      summary: 'Get call transcript by call id',
      tags: ['Calls'],
      operationId: 'showCallTranscript',
      description:
        'Returns the transcript for the specified call as a JSON array of turns.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CallTranscriptTurnSchema))),
              examples: {
                transcript: {
                  value: [
                    {
                      start_time: '0.0',
                      end_time: '3.00',
                      speaker_label: 'Teammate 1',
                      speaker: 'Teammate 1',
                      content: 'Hello, thanks for calling. How can I help today?',
                      speaker_type: 'admin',
                      speaker_id: '789',
                    },
                    {
                      start_time: '3.00',
                      end_time: '9.00',
                      speaker_label: 'User',
                      speaker: 'User',
                      content: 'I need help recovering access to my account.',
                      speaker_type: 'user',
                      speaker_id: '6762f0dd1bb69f9f2193bb83',
                    },
                  ],
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'e097e446-9ae6-44a8-8e13-2bf3008b87ef',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              examples: {
                'Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: '9bc4fc62-7cdf-4f72-a56e-02af4836d499',
                    errors: [{ code: 'not_found', message: 'Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/search',
    describeRoute({
      summary: 'List calls with transcripts',
      tags: ['Calls'],
      operationId: 'listCallsWithTranscripts',
      description:
        'Retrieve calls by a list of conversation ids and include transcripts when available.\nA maximum of 20 `conversation_ids` can be provided. If none are provided or more than 20 are provided, a 400 error is returned.\n\nRequires the `read_conversations` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'call',
                        id: '123',
                        conversation_id: '64619700005694',
                        transcript: [
                          {
                            start_time: '0.0',
                            end_time: '3.00',
                            speaker_label: 'Teammate 1',
                            speaker: 'Teammate 1',
                            content: 'Hello, thanks for calling. How can I help today?',
                            speaker_type: 'admin',
                            speaker_id: '789',
                          },
                        ],
                        transcript_status: 'completed',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    type: Type.Optional(Type.String({ examples: ['list'] })),
                    data: Type.Optional(
                      Type.Array(
                        Type.Intersect([
                          CallSchema,
                          Type.Object({
                            transcript: Type.Optional(
                              Type.Array(Type.Any(), {
                                description:
                                  'The call transcript if available, otherwise an empty array.',
                              }),
                            ),
                            transcript_status: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'The status of the transcript if available.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ]),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                too_many_ids: {
                  value: {
                    type: 'error.list',
                    errors: [
                      {
                        code: 'conversation_id_limit_exceeded',
                        message: 'A list of up to 20 conversation IDs is required',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          conversation_ids: Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 20,
            description: 'A list of conversation ids to fetch calls for. Maximum 20.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
