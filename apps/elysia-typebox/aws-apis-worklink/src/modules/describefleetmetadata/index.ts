import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CompanyCodeSchema,
  DateTimeSchema,
  DescribeFleetMetadataResponseSchema,
  DisplayNameSchema,
  FleetNameSchema,
  FleetStatusSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribefleetmetadataModel } from './model'

export const describefleetmetadata = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CompanyCode: CompanyCodeSchema,
    DateTime: DateTimeSchema,
    DescribeFleetMetadataResponse: DescribeFleetMetadataResponseSchema,
    DisplayName: DisplayNameSchema,
    FleetName: FleetNameSchema,
    FleetStatus: FleetStatusSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeFleetMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribefleetmetadataModel.DescribeFleetMetadataHeaders,
    body: DescribefleetmetadataModel.DescribeFleetMetadataBody,
    response: {
      200: 'DescribeFleetMetadataResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Provides basic information for the specified fleet, excluding identity provider, networking, and device configuration details.',
      operationId: 'DescribeFleetMetadata',
    },
  })
