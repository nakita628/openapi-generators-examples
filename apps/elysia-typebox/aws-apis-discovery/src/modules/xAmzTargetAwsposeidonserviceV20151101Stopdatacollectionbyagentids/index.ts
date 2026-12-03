import { Elysia } from 'elysia'
import {
  AgentConfigurationStatusSchema,
  AgentConfigurationStatusListSchema,
  AgentIdSchema,
  AgentIdsSchema,
  AuthorizationErrorExceptionSchema,
  BooleanSchema,
  HomeRegionNotSetExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  StopDataCollectionByAgentIdsRequestSchema,
  StopDataCollectionByAgentIdsResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StopdatacollectionbyagentidsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Stopdatacollectionbyagentids = new Elysia()
  .model({
    AgentConfigurationStatus: AgentConfigurationStatusSchema,
    AgentConfigurationStatusList: AgentConfigurationStatusListSchema,
    AgentId: AgentIdSchema,
    AgentIds: AgentIdsSchema,
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    Boolean: BooleanSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    StopDataCollectionByAgentIdsRequest: StopDataCollectionByAgentIdsRequestSchema,
    StopDataCollectionByAgentIdsResponse: StopDataCollectionByAgentIdsResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopDataCollectionByAgentIds',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101StopdatacollectionbyagentidsModel.StopDataCollectionByAgentIdsHeaders,
      body: 'StopDataCollectionByAgentIdsRequest',
      response: {
        200: 'StopDataCollectionByAgentIdsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: 'Instructs the specified agents or connectors to stop collecting data.',
        operationId: 'StopDataCollectionByAgentIds',
      },
    },
  )
