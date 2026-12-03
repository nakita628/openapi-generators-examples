import { Elysia } from 'elysia'
import {
  CustomComponentNameSchema,
  InternalServerExceptionSchema,
  ResourceARNSchema,
  ResourceGroupNameSchema,
  ResourceInUseExceptionSchema,
  ResourceListSchema,
  ResourceNotFoundExceptionSchema,
  UpdateComponentRequestSchema,
  UpdateComponentResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceUpdatecomponentModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceUpdatecomponent = new Elysia()
  .model({
    CustomComponentName: CustomComponentNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceList: ResourceListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateComponentRequest: UpdateComponentRequestSchema,
    UpdateComponentResponse: UpdateComponentResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceUpdatecomponentModel.UpdateComponentHeaders,
    body: 'UpdateComponentRequest',
    response: {
      200: 'UpdateComponentResponse',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Updates the custom component name and/or the list of resources that make up the component.',
      operationId: 'UpdateComponent',
    },
  })
