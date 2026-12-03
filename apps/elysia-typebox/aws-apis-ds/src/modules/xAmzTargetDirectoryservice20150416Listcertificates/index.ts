import { Elysia } from 'elysia'
import {
  CertificateCNSchema,
  CertificateExpiryDateTimeSchema,
  CertificateIdSchema,
  CertificateInfoSchema,
  CertificateStateSchema,
  CertificateTypeSchema,
  CertificatesInfoSchema,
  ClientExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  DirectoryIdSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListCertificatesRequestSchema,
  ListCertificatesResultSchema,
  NextTokenSchema,
  PageLimitSchema,
  ServiceExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ListcertificatesModel } from './model'

export const xAmzTargetDirectoryservice20150416Listcertificates = new Elysia()
  .model({
    CertificateCN: CertificateCNSchema,
    CertificateExpiryDateTime: CertificateExpiryDateTimeSchema,
    CertificateId: CertificateIdSchema,
    CertificateInfo: CertificateInfoSchema,
    CertificateState: CertificateStateSchema,
    CertificateType: CertificateTypeSchema,
    CertificatesInfo: CertificatesInfoSchema,
    ClientException: ClientExceptionSchema,
    DirectoryDoesNotExistException: DirectoryDoesNotExistExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListCertificatesRequest: ListCertificatesRequestSchema,
    ListCertificatesResult: ListCertificatesResultSchema,
    NextToken: NextTokenSchema,
    PageLimit: PageLimitSchema,
    ServiceException: ServiceExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.ListCertificates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDirectoryservice20150416ListcertificatesModel.ListCertificatesQuery,
      headers: XAmzTargetDirectoryservice20150416ListcertificatesModel.ListCertificatesHeaders,
      body: 'ListCertificatesRequest',
      response: {
        200: 'ListCertificatesResult',
        480: 'DirectoryDoesNotExistException',
        481: 'UnsupportedOperationException',
        482: 'InvalidParameterException',
        483: 'InvalidNextTokenException',
        484: 'ClientException',
        485: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          'For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication.',
        operationId: 'ListCertificates',
      },
    },
  )
