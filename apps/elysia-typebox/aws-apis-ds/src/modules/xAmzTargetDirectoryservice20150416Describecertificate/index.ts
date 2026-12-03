import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateCNSchema,
  CertificateDoesNotExistExceptionSchema,
  CertificateExpiryDateTimeSchema,
  CertificateIdSchema,
  CertificateRegisteredDateTimeSchema,
  CertificateStateSchema,
  CertificateStateReasonSchema,
  CertificateTypeSchema,
  ClientCertAuthSettingsSchema,
  ClientExceptionSchema,
  DescribeCertificateRequestSchema,
  DescribeCertificateResultSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InvalidParameterExceptionSchema,
  OCSPUrlSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DescribecertificateModel } from './model'

export const xAmzTargetDirectoryservice20150416Describecertificate = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateCN: CertificateCNSchema,
    CertificateDoesNotExistException: CertificateDoesNotExistExceptionSchema,
    CertificateExpiryDateTime: CertificateExpiryDateTimeSchema,
    CertificateId: CertificateIdSchema,
    CertificateRegisteredDateTime: CertificateRegisteredDateTimeSchema,
    CertificateState: CertificateStateSchema,
    CertificateStateReason: CertificateStateReasonSchema,
    CertificateType: CertificateTypeSchema,
    ClientCertAuthSettings: ClientCertAuthSettingsSchema,
    ClientException: ClientExceptionSchema,
    DescribeCertificateRequest: DescribeCertificateRequestSchema,
    DescribeCertificateResult: DescribeCertificateResultSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OCSPUrl: OCSPUrlSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DescribecertificateModel.DescribeCertificateHeaders,
    body: 'DescribeCertificateRequest',
    response: {
      200: 'DescribeCertificateResult',
      480: 'DirectoryDoesNotExistException',
      481: 'UnsupportedOperationException',
      482: 'CertificateDoesNotExistException',
      483: 'InvalidParameterException',
      484: 'ClientException',
      485: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Displays information about the certificate registered for secure LDAP or client certificate authentication.',
      operationId: 'DescribeCertificate',
    },
  })
