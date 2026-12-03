import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DisplayNameSchema,
  IdSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListWebsiteCertificateAuthoritiesResponseSchema,
  NextTokenSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  WebsiteCaSummarySchema,
  WebsiteCaSummaryListSchema,
} from '../../components/schemas'
import { ListwebsitecertificateauthoritiesModel } from './model'

export const listwebsitecertificateauthorities = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DisplayName: DisplayNameSchema,
    Id: IdSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListWebsiteCertificateAuthoritiesResponse: ListWebsiteCertificateAuthoritiesResponseSchema,
    NextToken: NextTokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    WebsiteCaSummary: WebsiteCaSummarySchema,
    WebsiteCaSummaryList: WebsiteCaSummaryListSchema,
  })
  .post('/listWebsiteCertificateAuthorities', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListwebsitecertificateauthoritiesModel.ListWebsiteCertificateAuthoritiesQuery,
    headers: ListwebsitecertificateauthoritiesModel.ListWebsiteCertificateAuthoritiesHeaders,
    body: ListwebsitecertificateauthoritiesModel.ListWebsiteCertificateAuthoritiesBody,
    response: {
      200: 'ListWebsiteCertificateAuthoritiesResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of certificate authorities added for the current account and Region.',
      operationId: 'ListWebsiteCertificateAuthorities',
    },
  })
