import { Elysia } from 'elysia'
import {
  CertificateSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  CertificateModeSchema,
  CertificateStatusSchema,
  CertificatesSchema,
  DateTypeSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListCertificatesByCAResponseSchema,
  MarkerSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CertificatesByCaModel } from './model'

export const certificatesByCa = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateArn: CertificateArnSchema,
    CertificateId: CertificateIdSchema,
    CertificateMode: CertificateModeSchema,
    CertificateStatus: CertificateStatusSchema,
    Certificates: CertificatesSchema,
    DateType: DateTypeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListCertificatesByCAResponse: ListCertificatesByCAResponseSchema,
    Marker: MarkerSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/certificates-by-ca/:caCertificateId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CertificatesByCaModel.ListCertificatesByCAParams,
    query: CertificatesByCaModel.ListCertificatesByCAQuery,
    headers: CertificatesByCaModel.ListCertificatesByCAHeaders,
    response: {
      200: 'ListCertificatesByCAResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>List the device certificates signed by the specified CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificatesByCA</a> action.</p>',
      operationId: 'ListCertificatesByCA',
    },
  })
