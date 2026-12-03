import { Elysia } from 'elysia'
import {
  CertificateDoesNotExistExceptionSchema,
  CertificateIdSchema,
  CertificateInUseExceptionSchema,
  ClientExceptionSchema,
  DeregisterCertificateRequestSchema,
  DeregisterCertificateResultSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  DirectoryUnavailableExceptionSchema,
  InvalidParameterExceptionSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeregistercertificateModel } from './model'

export const xAmzTargetDirectoryservice20150416Deregistercertificate = new Elysia()
  .model({
    CertificateDoesNotExistException: CertificateDoesNotExistExceptionSchema,
    CertificateId: CertificateIdSchema,
    CertificateInUseException: CertificateInUseExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeregisterCertificateRequest: DeregisterCertificateRequestSchema,
    DeregisterCertificateResult: DeregisterCertificateResultSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    DirectoryUnavailableException: DirectoryUnavailableExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416DeregistercertificateModel.DeregisterCertificateHeaders,
      body: 'DeregisterCertificateRequest',
      response: {
        200: 'DeregisterCertificateResult',
        480: 'DirectoryUnavailableException',
        481: 'DirectoryDoesNotExistException',
        482: 'CertificateDoesNotExistException',
        483: 'CertificateInUseException',
        484: 'UnsupportedOperationException',
        485: 'InvalidParameterException',
        486: 'ClientException',
        487: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication.',
        operationId: 'DeregisterCertificate',
      },
    },
  )
