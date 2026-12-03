import { Elysia } from 'elysia'
import {
  AuthorizationProviderTypeSchema,
  DateTimeSchema,
  DomainNameSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListWebsiteAuthorizationProvidersResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  WebsiteAuthorizationProviderSummarySchema,
  WebsiteAuthorizationProvidersSummaryListSchema,
} from '../../components/schemas'
import { ListwebsiteauthorizationprovidersModel } from './model'

export const listwebsiteauthorizationproviders = new Elysia()
  .model({
    AuthorizationProviderType: AuthorizationProviderTypeSchema,
    DateTime: DateTimeSchema,
    DomainName: DomainNameSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListWebsiteAuthorizationProvidersResponse: ListWebsiteAuthorizationProvidersResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    WebsiteAuthorizationProviderSummary: WebsiteAuthorizationProviderSummarySchema,
    WebsiteAuthorizationProvidersSummaryList: WebsiteAuthorizationProvidersSummaryListSchema,
  })
  .post('/listWebsiteAuthorizationProviders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListwebsiteauthorizationprovidersModel.ListWebsiteAuthorizationProvidersQuery,
    headers: ListwebsiteauthorizationprovidersModel.ListWebsiteAuthorizationProvidersHeaders,
    body: ListwebsiteauthorizationprovidersModel.ListWebsiteAuthorizationProvidersBody,
    response: {
      200: 'ListWebsiteAuthorizationProvidersResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of website authorization providers associated with a specified fleet.',
      operationId: 'ListWebsiteAuthorizationProviders',
    },
  })
