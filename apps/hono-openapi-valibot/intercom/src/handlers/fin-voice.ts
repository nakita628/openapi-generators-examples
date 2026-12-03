import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AiCallResponseSchema,
  ErrorSchema,
  IntercomVersionSchema,
  RegisterFinVoiceCallRequestSchema,
} from '../components'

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
              schema: resolver(AiCallResponseSchema),
            },
          },
        },
        '400': {
          description: 'bad request - missing phone_number or call_id',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '409': {
          description: 'conflict - duplicate call registration',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
              schema: resolver(ErrorSchema),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    validator('json', RegisterFinVoiceCallRequestSchema),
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
          content: { 'application/json': { schema: resolver(AiCallResponseSchema) } },
        },
        '404': {
          description: 'not found - external reference not found or not matched',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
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
          content: { 'application/json': { schema: resolver(AiCallResponseSchema) } },
        },
        '404': {
          description: 'not found - external reference not found or not matched',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ external_id: v.string() })),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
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
          content: { 'application/json': { schema: resolver(AiCallResponseSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '404': {
          description: 'not found - no call found for phone number or not matched',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ phone_number: v.string() })),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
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
          content: { 'application/json': { schema: resolver(v.array(AiCallResponseSchema)) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ conversation_id: v.string() })),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
