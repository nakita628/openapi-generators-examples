import { Elysia } from 'elysia'
import {
  AiCallResponseSchema,
  ErrorSchema,
  RegisterFinVoiceCallRequestSchema,
} from '../../components/schemas'
import { FinVoiceModel } from './model'

export const finVoice = new Elysia()
  .model({
    AiCallResponse: AiCallResponseSchema,
    Error: ErrorSchema,
    RegisterFinVoiceCallRequest: RegisterFinVoiceCallRequestSchema,
  })
  .post('/fin_voice/register', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FinVoiceModel.registerFinVoiceCallHeaders,
    body: 'RegisterFinVoiceCallRequest',
    response: { 200: 'AiCallResponse', 400: 'Error', 409: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Register a Fin Voice call',
      description:
        'Register a Fin Voice call with Intercom. This endpoint creates an external reference\nthat links an external call identifier to an Intercom call and conversation.\n\nThe call can be from different sources:\n- AWS Connect (default)\n- Five9\n- Zoom Phone\n- NICE CXone\n- Dialpad\n- Generic\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'registerFinVoiceCall',
    },
  })
  .get('/fin_voice/collect/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FinVoiceModel.collectFinVoiceCallByIdParams,
    headers: FinVoiceModel.collectFinVoiceCallByIdHeaders,
    response: { 200: 'AiCallResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by ID',
      description:
        'Retrieve information about a Fin Voice call using the external reference ID.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallById',
    },
  })
  .get('/fin_voice/external_id/:external_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FinVoiceModel.collectFinVoiceCallByExternalIdParams,
    headers: FinVoiceModel.collectFinVoiceCallByExternalIdHeaders,
    response: { 200: 'AiCallResponse', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by external ID',
      description:
        'Retrieve information about a Fin Voice call using the external call identifier.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallByExternalId',
    },
  })
  .get('/fin_voice/phone_number/:phone_number', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FinVoiceModel.collectFinVoiceCallByPhoneNumberParams,
    headers: FinVoiceModel.collectFinVoiceCallByPhoneNumberHeaders,
    response: { 200: 'AiCallResponse', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by phone number',
      description:
        'Retrieve information about a Fin Voice call using the phone number.\n\nReturns the most recent matched call for the given phone number, ordered by creation date.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallByPhoneNumber',
    },
  })
  .get('/fin_voice/conversation/:conversation_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FinVoiceModel.collectFinVoiceCallsByConversationIdParams,
    headers: FinVoiceModel.collectFinVoiceCallsByConversationIdHeaders,
    response: {
      200: FinVoiceModel.collectFinVoiceCallsByConversationIdResponse200,
      401: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Calls'],
      summary: 'Collect Fin Voice calls by conversation ID',
      description:
        'Retrieve information about Fin Voice calls associated with a conversation.\n\nReturns all matched calls for the given conversation ID. A conversation may have multiple associated calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      operationId: 'collectFinVoiceCallsByConversationId',
    },
  })
