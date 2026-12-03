import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientPropertiesSchema,
  InvalidParameterValuesExceptionSchema,
  LogUploadEnumSchema,
  ModifyClientPropertiesRequestSchema,
  ModifyClientPropertiesResultSchema,
  NonEmptyStringSchema,
  ReconnectEnumSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyclientpropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifyclientproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientProperties: ClientPropertiesSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    LogUploadEnum: LogUploadEnumSchema,
    ModifyClientPropertiesRequest: ModifyClientPropertiesRequestSchema,
    ModifyClientPropertiesResult: ModifyClientPropertiesResultSchema,
    NonEmptyString: NonEmptyStringSchema,
    ReconnectEnum: ReconnectEnumSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ModifyClientProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceModifyclientpropertiesModel.ModifyClientPropertiesHeaders,
    body: 'ModifyClientPropertiesRequest',
    response: {
      200: 'ModifyClientPropertiesResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Modifies the properties of the specified Amazon WorkSpaces clients.',
      operationId: 'ModifyClientProperties',
    },
  })
