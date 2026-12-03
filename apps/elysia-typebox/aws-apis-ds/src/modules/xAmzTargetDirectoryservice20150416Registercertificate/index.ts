import { Elysia } from 'elysia'
import {
  CertificateAlreadyExistsExceptionSchema,
  CertificateDataSchema,
  CertificateIdSchema,
  CertificateLimitExceededExceptionSchema,
  CertificateTypeSchema,
  ClientCertAuthSettingsSchema,
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  InvalidCertificateExceptionSchema,
  InvalidParameterExceptionSchema,
  OCSPUrlSchema,
  RegisterCertificateRequestSchema,
  RegisterCertificateResultSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RegistercertificateModel } from './model'

export const xAmzTargetDirectoryservice20150416Registercertificate = new Elysia()
  .model({
    CertificateAlreadyExistsException: CertificateAlreadyExistsExceptionSchema,
    CertificateData: CertificateDataSchema,
    CertificateId: CertificateIdSchema,
    CertificateLimitExceededException: CertificateLimitExceededExceptionSchema,
    CertificateType: CertificateTypeSchema,
    ClientCertAuthSettings: ClientCertAuthSettingsSchema,
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    InvalidCertificateException: InvalidCertificateExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OCSPUrl: OCSPUrlSchema,
    RegisterCertificateRequest: RegisterCertificateRequestSchema,
    RegisterCertificateResult: RegisterCertificateResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416RegistercertificateModel.RegisterCertificateHeaders,
    body: 'RegisterCertificateRequest',
    response: {
      200: 'RegisterCertificateResult',
      480: 'DirectoryUnavailableException',
      481: 'DirectoryDoesNotExistException',
      482: 'InvalidCertificateException',
      483: 'CertificateLimitExceededException',
      484: 'CertificateAlreadyExistsException',
      485: 'UnsupportedOperationException',
      486: 'InvalidParameterException',
      487: 'ClientException',
      488: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Registers a certificate for a secure LDAP or client certificate authentication.',
      operationId: 'RegisterCertificate',
    },
  })
