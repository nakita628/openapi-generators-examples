import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  BooleanSchema,
  BoxedIntegerSchema,
  ConfigurationIdSchema,
  ConfigurationIdListSchema,
  HomeRegionNotSetExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ListServerNeighborsRequestSchema,
  ListServerNeighborsResponseSchema,
  LongSchema,
  NeighborConnectionDetailSchema,
  NeighborDetailsListSchema,
  ServerInternalErrorExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101ListserverneighborsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Listserverneighbors = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    Boolean: BooleanSchema,
    BoxedInteger: BoxedIntegerSchema,
    ConfigurationId: ConfigurationIdSchema,
    ConfigurationIdList: ConfigurationIdListSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListServerNeighborsRequest: ListServerNeighborsRequestSchema,
    ListServerNeighborsResponse: ListServerNeighborsResponseSchema,
    Long: LongSchema,
    NeighborConnectionDetail: NeighborConnectionDetailSchema,
    NeighborDetailsList: NeighborDetailsListSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101ListserverneighborsModel.ListServerNeighborsHeaders,
      body: 'ListServerNeighborsRequest',
      response: {
        200: 'ListServerNeighborsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a list of servers that are one network hop away from a specified server.',
        operationId: 'ListServerNeighbors',
      },
    },
  )
