import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CommonKycRequestSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  KycDocumentSubtypesSchema,
  KycDocumentTypesSchema,
  KycDocumentsLinkSchema,
  KycGathererLinkSchema,
  KycRequestSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { KycRequestsModel } from './model'

export const kycRequests = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CommonKycRequest: CommonKycRequestSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    KycDocumentSubtypes: KycDocumentSubtypesSchema,
    KycDocumentTypes: KycDocumentTypesSchema,
    KycDocumentsLink: KycDocumentsLinkSchema,
    KycGathererLink: KycGathererLinkSchema,
    KycRequest: KycRequestSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/kyc-requests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: KycRequestsModel.GetKycRequestCollectionQuery,
    headers: KycRequestsModel.GetKycRequestCollectionHeaders,
    response: {
      200: KycRequestsModel.GetKycRequestCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Retrieve a list of KYC requests',
      description: 'Retrieve a list of KYC requests.\n',
      operationId: 'GetKycRequestCollection',
    },
  })
  .post('/kyc-requests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: KycRequestsModel.PostKycRequestHeaders,
    body: 'KycRequest',
    response: { 201: 'KycRequest', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Create a KYC Request',
      description: 'Create a KYC Request.\n',
      operationId: 'PostKycRequest',
    },
  })
  .get('/kyc-requests/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: KycRequestsModel.GetKycRequestParams,
    headers: KycRequestsModel.GetKycRequestHeaders,
    response: { 200: 'KycRequest', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Retrieve a KYC request',
      description: 'Retrieve a KYC request with specified identifier string.',
      operationId: 'GetKycRequest',
    },
  })
  .delete('/kyc-requests/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: KycRequestsModel.DeleteKycRequestParams,
    headers: KycRequestsModel.DeleteKycRequestHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Delete the KYC request',
      description: 'Delete the KYC request with the predefined identifier string.\n',
      operationId: 'DeleteKycRequest',
    },
  })
  .patch('/kyc-requests/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: KycRequestsModel.PatchKycRequestParams,
    headers: KycRequestsModel.PatchKycRequestHeaders,
    body: KycRequestsModel.PatchKycRequestBody,
    response: { 200: 'KycRequest', 401: 'Error', 403: 'Error', 404: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Update a KYC request',
      description: 'Update a KYC request.',
      operationId: 'PatchKycRequest',
    },
  })
