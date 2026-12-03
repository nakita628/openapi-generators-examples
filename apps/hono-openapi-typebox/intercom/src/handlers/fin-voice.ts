import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AiCallResponseSchema,
  ErrorSchema,
  IntercomVersionSchema,
  RegisterFinVoiceCallRequestSchema,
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

export const finVoiceHandler = new Hono()
  .post(
    '/fin_voice/register',
    describeRoute({
      summary: 'Register a Fin Voice call',
      description:
        'Register a Fin Voice call with Intercom. This endpoint creates an external reference\nthat links an external call identifier to an Intercom call and conversation.\n\nThe call can be from different sources:\n- AWS Connect (default)\n- Five9\n- Zoom Phone\n- NICE CXone\n- Dialpad\n- Generic\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'registerFinVoiceCall',
      tags: ['Calls'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                registered: {
                  value: {
                    id: 12345,
                    app_id: 12345,
                    user_phone_number: '+1234567890',
                    status: 'registered',
                    intercom_call_id: null,
                    external_call_id: 'call-123-abc',
                    vendor_internal_id: null,
                    intercom_conversation_id: null,
                    call_transcript: [{}],
                    call_summary: '',
                    intent: [],
                    fin_call_duration: null,
                    data: {},
                    language: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AiCallResponseSchema)),
            },
          },
        },
        '400': {
          description: 'bad request - missing phone_number or call_id',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '409': {
          description: 'conflict - duplicate call registration',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '422': {
          description:
            'unprocessable entity - data is not a string or an object, or a string field such as call_id or phone_number is a list or object',
          content: {
            'application/json': {
              examples: {
                'Invalid data type': {
                  value: {
                    type: 'error.list',
                    request_id: null,
                    errors: [
                      {
                        code: 'parameter_invalid',
                        field: 'data',
                        message: 'data must be a string or an object',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(RegisterFinVoiceCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/collect/:id',
    describeRoute({
      summary: 'Collect Fin Voice call by ID',
      description:
        'Retrieve information about a Fin Voice call using the external reference ID.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallById',
      tags: ['Calls'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiCallResponseSchema)) },
          },
        },
        '404': {
          description: 'not found - external reference not found or not matched',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/external_id/:external_id',
    describeRoute({
      summary: 'Collect Fin Voice call by external ID',
      description:
        'Retrieve information about a Fin Voice call using the external call identifier.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallByExternalId',
      tags: ['Calls'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiCallResponseSchema)) },
          },
        },
        '404': {
          description: 'not found - external reference not found or not matched',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/phone_number/:phone_number',
    describeRoute({
      summary: 'Collect Fin Voice call by phone number',
      description:
        'Retrieve information about a Fin Voice call using the phone number.\n\nReturns the most recent matched call for the given phone number, ordered by creation date.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallByPhoneNumber',
      tags: ['Calls'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiCallResponseSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'not found - no call found for phone number or not matched',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ phone_number: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fin_voice/conversation/:conversation_id',
    describeRoute({
      summary: 'Collect Fin Voice calls by conversation ID',
      description:
        'Retrieve information about Fin Voice calls associated with a conversation.\n\nReturns all matched calls for the given conversation ID. A conversation may have multiple associated calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallsByConversationId',
      tags: ['Calls'],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AiCallResponseSchema))),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
