import { Elysia, t } from 'elysia'
import {
  AddressMatchesSchema,
  BlankProblemSchema,
  CommonKycDocumentSchema,
  CustomerLinkSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  FileLinkSchema,
  IdentityMatchesSchema,
  InvalidErrorSchema,
  KycDocumentSchema,
  KycDocument2Schema,
  KycDocumentRejectionSchema,
  KycDocumentSubtypesSchema,
  KycDocumentTypesSchema,
  LinkSchema,
  ProblemSchema,
  ProofOfAddressSchema,
  ProofOfFundsSchema,
  ProofOfIdentitySchema,
  ProofOfPurchaseSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { KycDocumentsModel } from './model'

export const kycDocuments = new Elysia()
  .model({
    AddressMatches: AddressMatchesSchema,
    BlankProblem: BlankProblemSchema,
    CommonKycDocument: CommonKycDocumentSchema,
    CustomerLink: CustomerLinkSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    FileLink: FileLinkSchema,
    IdentityMatches: IdentityMatchesSchema,
    InvalidError: InvalidErrorSchema,
    KycDocument: KycDocumentSchema,
    KycDocument2: KycDocument2Schema,
    KycDocumentRejection: KycDocumentRejectionSchema,
    KycDocumentSubtypes: KycDocumentSubtypesSchema,
    KycDocumentTypes: KycDocumentTypesSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ProofOfAddress: ProofOfAddressSchema,
    ProofOfFunds: ProofOfFundsSchema,
    ProofOfIdentity: ProofOfIdentitySchema,
    ProofOfPurchase: ProofOfPurchaseSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/kyc-documents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: KycDocumentsModel.GetKycDocumentCollectionQuery,
    headers: KycDocumentsModel.GetKycDocumentCollectionHeaders,
    response: {
      200: KycDocumentsModel.GetKycDocumentCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Retrieve a list of KYC documents',
      description: 'Retrieve a list of KYC documents.\n',
      operationId: 'GetKycDocumentCollection',
    },
  })
  .post('/kyc-documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: KycDocumentsModel.PostKycDocumentHeaders,
    body: 'KycDocument2',
    response: { 201: 'KycDocument2', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Create a KYC Document',
      description: 'Create a KYC Document.\n',
      operationId: 'PostKycDocument',
    },
  })
  .get('/kyc-documents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.GetKycDocumentParams,
    headers: KycDocumentsModel.GetKycDocumentHeaders,
    response: { 200: 'KycDocument2', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Retrieve a KYC Document',
      description: 'Retrieve a KYC document with specified identifier string.',
      operationId: 'GetKycDocument',
    },
  })
  .put('/kyc-documents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.PutKycDocumentParams,
    headers: KycDocumentsModel.PutKycDocumentHeaders,
    body: 'KycDocument2',
    response: {
      200: 'KycDocument2',
      201: 'KycDocument2',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Create or update a KYC document with predefined ID',
      description: 'Create or update a KYC document with predefined identifier string.',
      operationId: 'PutKycDocument',
    },
  })
  .post('/kyc-documents/:id/acceptance', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.PostKycDocumentAcceptanceParams,
    headers: KycDocumentsModel.PostKycDocumentAcceptanceHeaders,
    response: { 201: 'KycDocument2', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Accept a KYC document',
      description:
        'Marks that status of the document as `accepted`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      operationId: 'PostKycDocumentAcceptance',
    },
  })
  .post('/kyc-documents/:id/matches', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.PostKycDocumentMatchesParams,
    headers: KycDocumentsModel.PostKycDocumentMatchesHeaders,
    body: KycDocumentsModel.PostKycDocumentMatchesBody,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['KYC Documents'],
      summary: "Update a KYC document's documentMatches",
      description:
        "Updates a KYC document's documentMatches. Intended to be used for manual overrides.\n",
      operationId: 'PostKycDocumentMatches',
    },
  })
  .post('/kyc-documents/:id/rejection', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.PostKycDocumentRejectionParams,
    headers: KycDocumentsModel.PostKycDocumentRejectionHeaders,
    body: 'KycDocumentRejection',
    response: {
      201: 'KycDocument2',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Reject a KYC document',
      description:
        'Marks that status of the document as `rejected`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      operationId: 'PostKycDocumentRejection',
    },
  })
  .post('/kyc-documents/:id/review', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: KycDocumentsModel.PostKycDocumentReviewParams,
    headers: KycDocumentsModel.PostKycDocumentReviewHeaders,
    response: {
      201: 'KycDocument2',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['KYC Documents'],
      summary: 'Review a KYC document',
      description:
        'Mark the KYC document as reviewed. Updates the review time and reviewer. information.',
      operationId: 'PostKycDocumentReview',
    },
  })
