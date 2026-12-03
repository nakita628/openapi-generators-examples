import { Elysia } from 'elysia'
import {
  CACertificateSchema,
  CACertificateStatusSchema,
  CACertificatesSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  DateTypeSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCACertificatesResponseSchema,
  MarkerSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CacertificatesModel } from './model'

export const cacertificates = new Elysia()
  .model({
    CACertificate: CACertificateSchema,
    CACertificateStatus: CACertificateStatusSchema,
    CACertificates: CACertificatesSchema,
    CertificateArn: CertificateArnSchema,
    CertificateId: CertificateIdSchema,
    DateType: DateTypeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCACertificatesResponse: ListCACertificatesResponseSchema,
    Marker: MarkerSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/cacertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CacertificatesModel.ListCACertificatesQuery,
    headers: CacertificatesModel.ListCACertificatesHeaders,
    response: {
      200: 'ListCACertificatesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the CA certificates registered for your Amazon Web Services account.</p> <p>The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCACertificates</a> action.</p>',
      operationId: 'ListCACertificates',
    },
  })
