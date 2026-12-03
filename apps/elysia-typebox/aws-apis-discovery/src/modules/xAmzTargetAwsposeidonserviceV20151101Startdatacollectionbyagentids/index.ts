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
  StartDataCollectionByAgentIdsRequestSchema,
  StartDataCollectionByAgentIdsResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StartdatacollectionbyagentidsModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Startdatacollectionbyagentids = new Elysia()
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
    StartDataCollectionByAgentIdsRequest: StartDataCollectionByAgentIdsRequestSchema,
    StartDataCollectionByAgentIdsResponse: StartDataCollectionByAgentIdsResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartDataCollectionByAgentIds',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101StartdatacollectionbyagentidsModel.StartDataCollectionByAgentIdsHeaders,
      body: 'StartDataCollectionByAgentIdsRequest',
      response: {
        200: 'StartDataCollectionByAgentIdsResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description: 'Instructs the specified agents or connectors to start collecting data.',
        operationId: 'StartDataCollectionByAgentIds',
      },
    },
  )
