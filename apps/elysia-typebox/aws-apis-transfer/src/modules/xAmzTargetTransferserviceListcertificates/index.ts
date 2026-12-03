import { Elysia } from 'elysia'
import {
  ArnSchema,
  CertDateSchema,
  CertificateIdSchema,
  CertificateStatusTypeSchema,
  CertificateTypeSchema,
  CertificateUsageTypeSchema,
  DescriptionSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCertificatesRequestSchema,
  ListCertificatesResponseSchema,
  ListedCertificateSchema,
  ListedCertificatesSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListcertificatesModel } from './model'

export const xAmzTargetTransferserviceListcertificates = new Elysia()
  .model({
    Arn: ArnSchema,
    CertDate: CertDateSchema,
    CertificateId: CertificateIdSchema,
    CertificateStatusType: CertificateStatusTypeSchema,
    CertificateType: CertificateTypeSchema,
    CertificateUsageType: CertificateUsageTypeSchema,
    Description: DescriptionSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCertificatesRequest: ListCertificatesRequestSchema,
    ListCertificatesResponse: ListCertificatesResponseSchema,
    ListedCertificate: ListedCertificateSchema,
    ListedCertificates: ListedCertificatesSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListCertificates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListcertificatesModel.ListCertificatesQuery,
    headers: XAmzTargetTransferserviceListcertificatesModel.ListCertificatesHeaders,
    body: 'ListCertificatesRequest',
    response: {
      200: 'ListCertificatesResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of the current certificates that have been imported into Transfer Family. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for the <code>NextToken</code> parameter, you can supply that value to continue listing certificates from where you left off.',
      operationId: 'ListCertificates',
    },
  })
