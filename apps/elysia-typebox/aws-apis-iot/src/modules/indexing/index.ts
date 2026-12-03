import { Elysia } from 'elysia'
import {
  DeviceDefenderIndexingModeSchema,
  FieldSchema,
  FieldNameSchema,
  FieldTypeSchema,
  FieldsSchema,
  GetIndexingConfigurationResponseSchema,
  IndexingFilterSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  NamedShadowIndexingModeSchema,
  NamedShadowNamesFilterSchema,
  ServiceUnavailableExceptionSchema,
  ShadowNameSchema,
  ThingConnectivityIndexingModeSchema,
  ThingGroupIndexingConfigurationSchema,
  ThingGroupIndexingModeSchema,
  ThingIndexingConfigurationSchema,
  ThingIndexingModeSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateIndexingConfigurationResponseSchema,
} from '../../components/schemas'
import { IndexingModel } from './model'

export const indexing = new Elysia()
  .model({
    DeviceDefenderIndexingMode: DeviceDefenderIndexingModeSchema,
    Field: FieldSchema,
    FieldName: FieldNameSchema,
    FieldType: FieldTypeSchema,
    Fields: FieldsSchema,
    GetIndexingConfigurationResponse: GetIndexingConfigurationResponseSchema,
    IndexingFilter: IndexingFilterSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NamedShadowIndexingMode: NamedShadowIndexingModeSchema,
    NamedShadowNamesFilter: NamedShadowNamesFilterSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ShadowName: ShadowNameSchema,
    ThingConnectivityIndexingMode: ThingConnectivityIndexingModeSchema,
    ThingGroupIndexingConfiguration: ThingGroupIndexingConfigurationSchema,
    ThingGroupIndexingMode: ThingGroupIndexingModeSchema,
    ThingIndexingConfiguration: ThingIndexingConfigurationSchema,
    ThingIndexingMode: ThingIndexingModeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateIndexingConfigurationResponse: UpdateIndexingConfigurationResponseSchema,
  })
  .get('/indexing/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: IndexingModel.GetIndexingConfigurationHeaders,
    response: {
      200: 'GetIndexingConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the indexing configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetIndexingConfiguration</a> action.</p>',
      operationId: 'GetIndexingConfiguration',
    },
  })
  .post('/indexing/config', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IndexingModel.UpdateIndexingConfigurationHeaders,
    body: IndexingModel.UpdateIndexingConfigurationBody,
    response: {
      200: 'UpdateIndexingConfigurationResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the search configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateIndexingConfiguration</a> action.</p>',
      operationId: 'UpdateIndexingConfiguration',
    },
  })
