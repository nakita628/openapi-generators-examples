import { Elysia } from 'elysia'
import {
  CompanyCodeSchema,
  DateTimeSchema,
  DisplayNameSchema,
  FleetArnSchema,
  FleetNameSchema,
  FleetStatusSchema,
  FleetSummarySchema,
  FleetSummaryListSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ListFleetsResponseSchema,
  NextTokenSchema,
  TagMapSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ListfleetsModel } from './model'

export const listfleets = new Elysia()
  .model({
    CompanyCode: CompanyCodeSchema,
    DateTime: DateTimeSchema,
    DisplayName: DisplayNameSchema,
    FleetArn: FleetArnSchema,
    FleetName: FleetNameSchema,
    FleetStatus: FleetStatusSchema,
    FleetSummary: FleetSummarySchema,
    FleetSummaryList: FleetSummaryListSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFleetsResponse: ListFleetsResponseSchema,
    NextToken: NextTokenSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/listFleets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListfleetsModel.ListFleetsQuery,
    headers: ListfleetsModel.ListFleetsHeaders,
    body: ListfleetsModel.ListFleetsBody,
    response: {
      200: 'ListFleetsResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of fleets for the current account and Region.',
      operationId: 'ListFleets',
    },
  })
