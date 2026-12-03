import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  SignRequestSchema,
  SignRequestBaseSchema,
  SignRequestCreateRequestSchema,
  SignRequestCreateSignerSchema,
  SignRequestPrefillTagSchema,
  SignRequestSignerSchema,
  SignRequestSignerInputSchema,
  SignRequestsSchema,
} from '../../components/schemas'
import { SignRequestsModel } from './model'

export const signRequests = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    SignRequest: SignRequestSchema,
    SignRequestBase: SignRequestBaseSchema,
    SignRequestCreateRequest: SignRequestCreateRequestSchema,
    SignRequestCreateSigner: SignRequestCreateSignerSchema,
    SignRequestPrefillTag: SignRequestPrefillTagSchema,
    SignRequestSigner: SignRequestSignerSchema,
    SignRequestSignerInput: SignRequestSignerInputSchema,
    SignRequests: SignRequestsSchema,
  })
  .get('/sign_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: SignRequestsModel.get_sign_requestsQuery,
    response: { 200: 'SignRequests', default: 'ClientError' },
    detail: {
      tags: ['Box Sign'],
      summary: 'List sign requests',
      description:
        'Gets sign requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the sign request will not return in the list.',
      operationId: 'get_sign_requests',
    },
  })
  .post('/sign_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignRequestCreateRequest',
    response: { 201: 'SignRequest', default: 'ClientError' },
    detail: {
      tags: ['Box Sign'],
      summary: 'Create sign request',
      description:
        'Creates a sign request. This involves preparing a document for signing and\nsending the sign request to signers.',
      operationId: 'post_sign_requests',
    },
  })
  .get('/sign_requests/:sign_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.get_sign_requests_idParams,
    response: { 200: 'SignRequest', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign'],
      summary: 'Get sign request by ID',
      description: 'Gets a sign request by ID.',
      operationId: 'get_sign_requests_id',
    },
  })
  .post('/sign_requests/:sign_request_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.post_sign_requests_id_cancelParams,
    response: { 200: 'SignRequest', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign'],
      summary: 'Cancel sign request',
      description: 'Cancels a sign request.',
      operationId: 'post_sign_requests_id_cancel',
    },
  })
  .post('/sign_requests/:sign_request_id/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.post_sign_requests_id_resendParams,
    response: { 202: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign'],
      summary: 'Resend sign request',
      description: 'Resends a sign request email to all outstanding signers.',
      operationId: 'post_sign_requests_id_resend',
    },
  })
