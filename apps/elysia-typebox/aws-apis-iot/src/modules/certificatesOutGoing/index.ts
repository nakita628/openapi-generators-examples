import { Elysia } from 'elysia'
import {
  AwsAccountIdSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  DateTypeSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOutgoingCertificatesResponseSchema,
  MarkerSchema,
  MessageSchema,
  OutgoingCertificateSchema,
  OutgoingCertificatesSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { CertificatesOutGoingModel } from './model'

export const certificatesOutGoing = new Elysia()
  .model({
    AwsAccountId: AwsAccountIdSchema,
    CertificateArn: CertificateArnSchema,
    CertificateId: CertificateIdSchema,
    DateType: DateTypeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOutgoingCertificatesResponse: ListOutgoingCertificatesResponseSchema,
    Marker: MarkerSchema,
    Message: MessageSchema,
    OutgoingCertificate: OutgoingCertificateSchema,
    OutgoingCertificates: OutgoingCertificatesSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/certificates-out-going', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CertificatesOutGoingModel.ListOutgoingCertificatesQuery,
    headers: CertificatesOutGoingModel.ListOutgoingCertificatesHeaders,
    response: {
      200: 'ListOutgoingCertificatesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists certificates that are being transferred but not yet accepted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListOutgoingCertificates</a> action.</p>',
      operationId: 'ListOutgoingCertificates',
    },
  })
