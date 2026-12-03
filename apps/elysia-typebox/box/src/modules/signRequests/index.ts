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
  SignRequestCancelRequestSchema,
  SignRequestCreateRequestSchema,
  SignRequestCreateSignerSchema,
  SignRequestPrefillTagSchema,
  SignRequestSignerSchema,
  SignRequestSignerAttachmentSchema,
  SignRequestSignerInputSchema,
  SignRequestSignerInputCustomValidationSchema,
  SignRequestSignerInputDateAsiaValidationSchema,
  SignRequestSignerInputDateEUValidationSchema,
  SignRequestSignerInputDateISOValidationSchema,
  SignRequestSignerInputDateUSValidationSchema,
  SignRequestSignerInputEmailValidationSchema,
  SignRequestSignerInputNumberWithCommaValidationSchema,
  SignRequestSignerInputNumberWithPeriodValidationSchema,
  SignRequestSignerInputSSNValidationSchema,
  SignRequestSignerInputValidationSchema,
  SignRequestSignerInputZIP4ValidationSchema,
  SignRequestSignerInputZIPJPValidationSchema,
  SignRequestSignerInputZIPValidationSchema,
  SignRequestSignerVerificationMethodSchema,
  SignRequestSignerVerificationMethodCacPivSchema,
  SignRequestSignerVerificationMethodLoginSchema,
  SignRequestSignerVerificationMethodPhoneSMSSchema,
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
    SignRequestCancelRequest: SignRequestCancelRequestSchema,
    SignRequestCreateRequest: SignRequestCreateRequestSchema,
    SignRequestCreateSigner: SignRequestCreateSignerSchema,
    SignRequestPrefillTag: SignRequestPrefillTagSchema,
    SignRequestSigner: SignRequestSignerSchema,
    SignRequestSignerAttachment: SignRequestSignerAttachmentSchema,
    SignRequestSignerInput: SignRequestSignerInputSchema,
    SignRequestSignerInputCustomValidation: SignRequestSignerInputCustomValidationSchema,
    SignRequestSignerInputDateAsiaValidation: SignRequestSignerInputDateAsiaValidationSchema,
    SignRequestSignerInputDateEUValidation: SignRequestSignerInputDateEUValidationSchema,
    SignRequestSignerInputDateISOValidation: SignRequestSignerInputDateISOValidationSchema,
    SignRequestSignerInputDateUSValidation: SignRequestSignerInputDateUSValidationSchema,
    SignRequestSignerInputEmailValidation: SignRequestSignerInputEmailValidationSchema,
    SignRequestSignerInputNumberWithCommaValidation:
      SignRequestSignerInputNumberWithCommaValidationSchema,
    SignRequestSignerInputNumberWithPeriodValidation:
      SignRequestSignerInputNumberWithPeriodValidationSchema,
    SignRequestSignerInputSSNValidation: SignRequestSignerInputSSNValidationSchema,
    SignRequestSignerInputValidation: SignRequestSignerInputValidationSchema,
    SignRequestSignerInputZIP4Validation: SignRequestSignerInputZIP4ValidationSchema,
    SignRequestSignerInputZIPJPValidation: SignRequestSignerInputZIPJPValidationSchema,
    SignRequestSignerInputZIPValidation: SignRequestSignerInputZIPValidationSchema,
    SignRequestSignerVerificationMethod: SignRequestSignerVerificationMethodSchema,
    SignRequestSignerVerificationMethodCacPiv: SignRequestSignerVerificationMethodCacPivSchema,
    SignRequestSignerVerificationMethodLogin: SignRequestSignerVerificationMethodLoginSchema,
    SignRequestSignerVerificationMethodPhoneSMS: SignRequestSignerVerificationMethodPhoneSMSSchema,
    SignRequests: SignRequestsSchema,
  })
  .post('/sign_requests/:sign_request_id/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.post_sign_requests_id_cancelParams,
    body: 'SignRequestCancelRequest',
    response: { 200: 'SignRequest', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign requests'],
      summary: 'Cancel Box Sign request',
      description: 'Cancels a sign request.',
      operationId: 'post_sign_requests_id_cancel',
    },
  })
  .post('/sign_requests/:sign_request_id/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.post_sign_requests_id_resendParams,
    response: { 202: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign requests'],
      summary: 'Resend Box Sign request',
      description: 'Resends a signature request email to all outstanding signers.',
      operationId: 'post_sign_requests_id_resend',
    },
  })
  .get('/sign_requests/:sign_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignRequestsModel.get_sign_requests_idParams,
    response: { 200: 'SignRequest', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Sign requests'],
      summary: 'Get Box Sign request by ID',
      description: 'Gets a sign request by ID.',
      operationId: 'get_sign_requests_id',
    },
  })
  .get('/sign_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: SignRequestsModel.get_sign_requestsQuery,
    response: { 200: 'SignRequests', default: 'ClientError' },
    detail: {
      tags: ['Box Sign requests'],
      summary: 'List Box Sign requests',
      description:
        'Gets signature requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the signature request will not return in the list.',
      operationId: 'get_sign_requests',
    },
  })
  .post('/sign_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignRequestCreateRequest',
    response: { 201: 'SignRequest', default: 'ClientError' },
    detail: {
      tags: ['Box Sign requests'],
      summary: 'Create Box Sign request',
      description:
        'Creates a signature request. This involves preparing a document for signing and\nsending the signature request to signers.',
      operationId: 'post_sign_requests',
    },
  })
