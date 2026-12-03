import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientPropertiesSchema,
  ClientPropertiesListSchema,
  ClientPropertiesResultSchema,
  DescribeClientPropertiesRequestSchema,
  DescribeClientPropertiesResultSchema,
  InvalidParameterValuesExceptionSchema,
  LogUploadEnumSchema,
  NonEmptyStringSchema,
  ReconnectEnumSchema,
  ResourceIdListSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeclientpropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeclientproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientProperties: ClientPropertiesSchema,
    ClientPropertiesList: ClientPropertiesListSchema,
    ClientPropertiesResult: ClientPropertiesResultSchema,
    DescribeClientPropertiesRequest: DescribeClientPropertiesRequestSchema,
    DescribeClientPropertiesResult: DescribeClientPropertiesResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    LogUploadEnum: LogUploadEnumSchema,
    NonEmptyString: NonEmptyStringSchema,
    ReconnectEnum: ReconnectEnumSchema,
    ResourceIdList: ResourceIdListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeClientProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceDescribeclientpropertiesModel.DescribeClientPropertiesHeaders,
    body: 'DescribeClientPropertiesRequest',
    response: {
      200: 'DescribeClientPropertiesResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list that describes one or more specified Amazon WorkSpaces clients.',
      operationId: 'DescribeClientProperties',
    },
  })
