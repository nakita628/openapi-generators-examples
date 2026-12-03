import { Elysia } from 'elysia'
import {
  AcmCertificateArnSchema,
  DateTimeSchema,
  DescribeDomainResponseSchema,
  DisplayNameSchema,
  DomainNameSchema,
  DomainStatusSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribedomainModel } from './model'

export const describedomain = new Elysia()
  .model({
    AcmCertificateArn: AcmCertificateArnSchema,
    DateTime: DateTimeSchema,
    DescribeDomainResponse: DescribeDomainResponseSchema,
    DisplayName: DisplayNameSchema,
    DomainName: DomainNameSchema,
    DomainStatus: DomainStatusSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribedomainModel.DescribeDomainHeaders,
    body: DescribedomainModel.DescribeDomainBody,
    response: {
      200: 'DescribeDomainResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Provides information about the domain.',
      operationId: 'DescribeDomain',
    },
  })
