import { Elysia } from 'elysia'
import {
  CertificateLoadingRequestSchema,
  CertificateLoadingResponseSchema,
  DefaultErrorResponseEntitySchema,
  InvalidFieldSchema,
  SubMerchantDataSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    CertificateLoadingRequest: CertificateLoadingRequestSchema,
    CertificateLoadingResponse: CertificateLoadingResponseSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    InvalidField: InvalidFieldSchema,
    SubMerchantData: SubMerchantDataSchema,
  })
  .post('/auth/certificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuthModel.postAuthCertificateHeaders,
    body: 'CertificateLoadingRequest',
    response: {
      201: 'CertificateLoadingResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Session authentication'],
      summary: 'Create a communication session',
      description:
        'Establishes a secure communication session between the Mobile SDK and the Adyen payments platform, through mutual authentication. The request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.',
      operationId: 'post-auth-certificate',
    },
  })
