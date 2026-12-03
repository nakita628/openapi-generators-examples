import { Elysia } from 'elysia'
import { SenderIdRequestSchema, SenderIDSchema } from '../../components/schemas'
import { SendersModel } from './model'

export const senders = new Elysia()
  .model({ SenderIdRequest: SenderIdRequestSchema, SenderID: SenderIDSchema })
  .get('/senders', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SendersModel.GETV3SendersHeaders,
    response: { 200: SendersModel.GETV3SendersResponse200 },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'Get all Sender Identities',
      description:
        '**This endpoint allows you to retrieve a list of all sender identities that have been created for your account.**',
      operationId: 'GET_v3-senders',
      security: [{ Authorization: [] }],
    },
  })
  .post('/senders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SendersModel.POST_sendersHeaders,
    body: SendersModel.POST_sendersBody,
    response: { 201: 'SenderID', 400: SendersModel.POST_sendersResponse400 },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'Create a Sender Identity',
      description:
        '**This endpoint allows you to create a new sender identity.**\n\nYou may create up to 100 unique sender identities.',
      operationId: 'POST_senders',
      security: [{ Authorization: [] }],
    },
  })
  .get('/senders/:sender_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SendersModel.GETV3SendersSenderIdParams,
    headers: SendersModel.GETV3SendersSenderIdHeaders,
    response: { 200: 'SenderID', 404: SendersModel.GETV3SendersSenderIdResponse404 },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'View a Sender Identity',
      description: '**This endpoint allows you to retrieve a specific sender identity.**',
      operationId: 'GET_v3-senders-sender_id',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/senders/:sender_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SendersModel.DELETEV3SendersSenderIdParams,
    headers: SendersModel.DELETEV3SendersSenderIdHeaders,
    response: {
      204: SendersModel.DELETEV3SendersSenderIdResponse204,
      403: SendersModel.DELETEV3SendersSenderIdResponse403,
      404: SendersModel.DELETEV3SendersSenderIdResponse404,
    },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'Delete a Sender Identity',
      description: '**This endoint allows you to delete one of your sender identities.**',
      operationId: 'DELETE_v3-senders-sender_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/senders/:sender_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SendersModel.PATCHV3SendersSenderIdParams,
    headers: SendersModel.PATCHV3SendersSenderIdHeaders,
    body: 'SenderIdRequest',
    response: {
      200: 'SenderID',
      400: SendersModel.PATCHV3SendersSenderIdResponse400,
      403: SendersModel.PATCHV3SendersSenderIdResponse403,
      404: SendersModel.PATCHV3SendersSenderIdResponse404,
    },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'Update a Sender Identity',
      description:
        '**This endpoint allows you to update a sender identity.**\n\nUpdates to `from.email` require re-verification.\n\nPartial updates are allowed, but fields that are marked as "required" in the POST (create) endpoint must not be nil if that field is included in the PATCH request.',
      operationId: 'PATCH_v3-senders-sender_id',
      security: [{ Authorization: [] }],
    },
  })
  .post('/senders/:sender_id/resend_verification', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SendersModel.POSTV3SendersSenderIdResendVerificationParams,
    headers: SendersModel.POSTV3SendersSenderIdResendVerificationHeaders,
    response: {
      204: SendersModel.POSTV3SendersSenderIdResendVerificationResponse204,
      400: SendersModel.POSTV3SendersSenderIdResendVerificationResponse400,
      404: SendersModel.POSTV3SendersSenderIdResendVerificationResponse404,
    },
    detail: {
      tags: ['Sender Identities API'],
      summary: 'Resend Sender Identity Verification',
      description: '**This enpdoint allows you to resend a sender identity verification email.**',
      operationId: 'POST_v3-senders-sender_id-resend_verification',
      security: [{ Authorization: [] }],
    },
  })
