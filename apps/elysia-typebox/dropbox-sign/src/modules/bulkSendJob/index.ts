import { Elysia } from 'elysia'
import {
  BulkSendJobGetResponseSchema,
  BulkSendJobGetResponseSignatureRequestsSchema,
  BulkSendJobListResponseSchema,
  BulkSendJobResponseSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  ListInfoResponseSchema,
  SignatureRequestResponseSchema,
  SignatureRequestResponseAttachmentSchema,
  SignatureRequestResponseCustomFieldBaseSchema,
  SignatureRequestResponseDataBaseSchema,
  SignatureRequestResponseSignaturesSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { BulkSendJobModel } from './model'

export const bulkSendJob = new Elysia()
  .model({
    BulkSendJobGetResponse: BulkSendJobGetResponseSchema,
    BulkSendJobGetResponseSignatureRequests: BulkSendJobGetResponseSignatureRequestsSchema,
    BulkSendJobListResponse: BulkSendJobListResponseSchema,
    BulkSendJobResponse: BulkSendJobResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    ListInfoResponse: ListInfoResponseSchema,
    SignatureRequestResponse: SignatureRequestResponseSchema,
    SignatureRequestResponseAttachment: SignatureRequestResponseAttachmentSchema,
    SignatureRequestResponseCustomFieldBase: SignatureRequestResponseCustomFieldBaseSchema,
    SignatureRequestResponseDataBase: SignatureRequestResponseDataBaseSchema,
    SignatureRequestResponseSignatures: SignatureRequestResponseSignaturesSchema,
    WarningResponse: WarningResponseSchema,
  })
  .get('/bulk_send_job/:bulk_send_job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BulkSendJobModel.bulkSendJobGetParams,
    query: BulkSendJobModel.bulkSendJobGetQuery,
    response: { 200: 'BulkSendJobGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Bulk Send Job'],
      summary: 'Get Bulk Send Job',
      description:
        'Returns the status of the BulkSendJob and its SignatureRequests specified by the `bulk_send_job_id` parameter.',
      operationId: 'bulkSendJobGet',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/bulk_send_job/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: BulkSendJobModel.bulkSendJobListQuery,
    response: { 200: 'BulkSendJobListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Bulk Send Job'],
      summary: 'List Bulk Send Jobs',
      description: 'Returns a list of BulkSendJob that you can access.',
      operationId: 'bulkSendJobList',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
