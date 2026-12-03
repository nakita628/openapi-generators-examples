import { Elysia } from 'elysia'
import {
  CertificateSchema,
  DateTimeSchema,
  DescribeWebsiteCertificateAuthorityResponseSchema,
  DisplayNameSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribewebsitecertificateauthorityModel } from './model'

export const describewebsitecertificateauthority = new Elysia()
  .model({
    Certificate: CertificateSchema,
    DateTime: DateTimeSchema,
    DescribeWebsiteCertificateAuthorityResponse: DescribeWebsiteCertificateAuthorityResponseSchema,
    DisplayName: DisplayNameSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeWebsiteCertificateAuthority', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribewebsitecertificateauthorityModel.DescribeWebsiteCertificateAuthorityHeaders,
    body: DescribewebsitecertificateauthorityModel.DescribeWebsiteCertificateAuthorityBody,
    response: {
      200: 'DescribeWebsiteCertificateAuthorityResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Provides information about the certificate authority.',
      operationId: 'DescribeWebsiteCertificateAuthority',
    },
  })
