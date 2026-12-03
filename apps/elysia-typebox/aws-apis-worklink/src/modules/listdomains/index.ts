import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DisplayNameSchema,
  DomainNameSchema,
  DomainStatusSchema,
  DomainSummarySchema,
  DomainSummaryListSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDomainsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ListdomainsModel } from './model'

export const listdomains = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DisplayName: DisplayNameSchema,
    DomainName: DomainNameSchema,
    DomainStatus: DomainStatusSchema,
    DomainSummary: DomainSummarySchema,
    DomainSummaryList: DomainSummaryListSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDomainsResponse: ListDomainsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/listDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListdomainsModel.ListDomainsQuery,
    headers: ListdomainsModel.ListDomainsHeaders,
    body: ListdomainsModel.ListDomainsBody,
    response: {
      200: 'ListDomainsResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of domains associated to a specified fleet.',
      operationId: 'ListDomains',
    },
  })
