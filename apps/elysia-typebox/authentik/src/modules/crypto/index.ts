import { Elysia, t } from 'elysia'
import {
  AlgEnumSchema,
  AutocompleteSchema,
  CertificateDataSchema,
  CertificateGenerationRequestSchema,
  CertificateKeyPairSchema,
  CertificateKeyPairKeyTypeEnumSchema,
  CertificateKeyPairRequestSchema,
  GenericErrorSchema,
  PaginatedCertificateKeyPairListSchema,
  PaginationSchema,
  PatchedCertificateKeyPairRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CryptoModel } from './model'

export const crypto = new Elysia()
  .model({
    AlgEnum: AlgEnumSchema,
    Autocomplete: AutocompleteSchema,
    CertificateData: CertificateDataSchema,
    CertificateGenerationRequest: CertificateGenerationRequestSchema,
    CertificateKeyPair: CertificateKeyPairSchema,
    CertificateKeyPairKeyTypeEnum: CertificateKeyPairKeyTypeEnumSchema,
    CertificateKeyPairRequest: CertificateKeyPairRequestSchema,
    GenericError: GenericErrorSchema,
    PaginatedCertificateKeyPairList: PaginatedCertificateKeyPairListSchema,
    Pagination: PaginationSchema,
    PatchedCertificateKeyPairRequest: PatchedCertificateKeyPairRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/crypto/certificatekeypairs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CryptoModel.crypto_certificatekeypairs_listQuery,
    response: {
      200: 'PaginatedCertificateKeyPairList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/crypto/certificatekeypairs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CertificateKeyPairRequest',
    response: { 201: 'CertificateKeyPair', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/crypto/certificatekeypairs/:kp_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_retrieveParams,
    response: { 200: 'CertificateKeyPair', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/crypto/certificatekeypairs/:kp_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_updateParams,
    body: 'CertificateKeyPairRequest',
    response: { 200: 'CertificateKeyPair', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/crypto/certificatekeypairs/:kp_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/crypto/certificatekeypairs/:kp_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_partial_updateParams,
    body: 'PatchedCertificateKeyPairRequest',
    response: { 200: 'CertificateKeyPair', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'CertificateKeyPair Viewset',
      operationId: 'crypto_certificatekeypairs_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/crypto/certificatekeypairs/:kp_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_used_by_listParams,
    response: {
      200: CryptoModel.crypto_certificatekeypairs_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['crypto'],
      description: 'Get a list of all objects that use this object',
      operationId: 'crypto_certificatekeypairs_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/crypto/certificatekeypairs/:kp_uuid/view_certificate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_view_certificate_retrieveParams,
    query: CryptoModel.crypto_certificatekeypairs_view_certificate_retrieveQuery,
    response: { 200: 'CertificateData', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'Return certificate-key pairs certificate and log access',
      operationId: 'crypto_certificatekeypairs_view_certificate_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/crypto/certificatekeypairs/:kp_uuid/view_private_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CryptoModel.crypto_certificatekeypairs_view_private_key_retrieveParams,
    query: CryptoModel.crypto_certificatekeypairs_view_private_key_retrieveQuery,
    response: { 200: 'CertificateData', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'Return certificate-key pairs private key and log access',
      operationId: 'crypto_certificatekeypairs_view_private_key_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .post('/crypto/certificatekeypairs/generate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CertificateGenerationRequest',
    response: { 200: 'CertificateKeyPair', 400: t.Void(), 403: 'GenericError' },
    detail: {
      tags: ['crypto'],
      description: 'Generate a new, self-signed certificate-key pair',
      operationId: 'crypto_certificatekeypairs_generate_create',
      security: [{ authentik: [] }],
    },
  })
