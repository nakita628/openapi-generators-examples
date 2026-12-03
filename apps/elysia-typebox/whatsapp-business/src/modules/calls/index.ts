import { Elysia } from 'elysia'
import {
  CallRequestPayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateRequestPayloadSchema,
  CallTerminateResponsePayloadSchema,
} from '../../components/schemas'
import { CallsModel } from './model'

export const calls = new Elysia()
  .model({
    CallRequestPayload: CallRequestPayloadSchema,
    CallResponsePayload: CallResponsePayloadSchema,
    CallTerminateRequestPayload: CallTerminateRequestPayloadSchema,
    CallTerminateResponsePayload: CallTerminateResponsePayloadSchema,
  })
  .post('/:Version/:Phone-Number-ID/calls', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.manageCallsParams,
    headers: CallsModel.manageCallsHeaders,
    body: CallsModel.manageCallsBody,
    response: { 200: CallsModel.manageCallsResponse200 },
    detail: {
      tags: ['Calls'],
      summary: 'Manage Calls',
      description:
        'Use this endpoint to initiate, accept, reject, or terminate WhatsApp calls.\n\n**For initiating or managing a call:**\nSend a POST request with the appropriate action (connect, pre_accept, accept, reject, terminate).\n\n**For terminating a call:**\nSend a POST request with action "terminate" and the call_id.\n\n**Note:** Response with error code 138006 indicates a lack of a call request permission for this business number from the WhatsApp user.\n',
      operationId: 'manageCalls',
      security: [{ bearerAuth: [] }],
    },
  })
