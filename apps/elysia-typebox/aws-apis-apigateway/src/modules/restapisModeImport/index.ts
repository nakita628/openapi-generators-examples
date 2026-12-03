import { Elysia } from 'elysia'
import {
  ApiKeySourceTypeSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  EndpointConfigurationSchema,
  EndpointTypeSchema,
  LimitExceededExceptionSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  NullableIntegerSchema,
  RestApiSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { RestapisModeImportModel } from './model'

export const restapisModeImport = new Elysia()
  .model({
    ApiKeySourceType: ApiKeySourceTypeSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    EndpointConfiguration: EndpointConfigurationSchema,
    EndpointType: EndpointTypeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfEndpointType: ListOfEndpointTypeSchema,
    ListOfString: ListOfStringSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    NullableInteger: NullableIntegerSchema,
    RestApi: RestApiSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/restapis#mode=import', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RestapisModeImportModel.ImportRestApiQuery,
    headers: RestapisModeImportModel.ImportRestApiHeaders,
    body: RestapisModeImportModel.ImportRestApiBody,
    response: {
      201: 'RestApi',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'A feature of the API Gateway control service for creating a new API from an external API definition file.',
      operationId: 'ImportRestApi',
    },
  })
