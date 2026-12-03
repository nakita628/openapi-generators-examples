import { Elysia } from 'elysia'
import {
  ConfigurationEventSchema,
  ConfigurationEventDetailSchema,
  ConfigurationEventListSchema,
  ConfigurationEventMonitoredResourceARNSchema,
  ConfigurationEventResourceNameSchema,
  ConfigurationEventResourceTypeSchema,
  ConfigurationEventStatusSchema,
  ConfigurationEventTimeSchema,
  EndTimeSchema,
  InternalServerExceptionSchema,
  ListConfigurationHistoryRequestSchema,
  ListConfigurationHistoryResponseSchema,
  MaxEntitiesSchema,
  PaginationTokenSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  StartTimeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceListconfigurationhistory = new Elysia()
  .model({
    ConfigurationEvent: ConfigurationEventSchema,
    ConfigurationEventDetail: ConfigurationEventDetailSchema,
    ConfigurationEventList: ConfigurationEventListSchema,
    ConfigurationEventMonitoredResourceARN: ConfigurationEventMonitoredResourceARNSchema,
    ConfigurationEventResourceName: ConfigurationEventResourceNameSchema,
    ConfigurationEventResourceType: ConfigurationEventResourceTypeSchema,
    ConfigurationEventStatus: ConfigurationEventStatusSchema,
    ConfigurationEventTime: ConfigurationEventTimeSchema,
    EndTime: EndTimeSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListConfigurationHistoryRequest: ListConfigurationHistoryRequestSchema,
    ListConfigurationHistoryResponse: ListConfigurationHistoryResponseSchema,
    MaxEntities: MaxEntitiesSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartTime: StartTimeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel.ListConfigurationHistoryQuery,
      headers:
        XAmzTargetEc2windowsbarleyserviceListconfigurationhistoryModel.ListConfigurationHistoryHeaders,
      body: 'ListConfigurationHistoryRequest',
      response: {
        200: 'ListConfigurationHistoryResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p> Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: </p> <ul> <li> <p>INFO: creating a new alarm or updating an alarm threshold.</p> </li> <li> <p>WARN: alarm not created due to insufficient data points used to predict thresholds.</p> </li> <li> <p>ERROR: alarm not created due to permission errors or exceeding quotas. </p> </li> </ul>',
        operationId: 'ListConfigurationHistory',
      },
    },
  )
