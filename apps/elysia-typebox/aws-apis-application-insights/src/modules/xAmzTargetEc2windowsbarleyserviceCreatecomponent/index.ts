import { Elysia } from 'elysia'
import {
  CreateComponentRequestSchema,
  CreateComponentResponseSchema,
  CustomComponentNameSchema,
  InternalServerExceptionSchema,
  ResourceARNSchema,
  ResourceGroupNameSchema,
  ResourceInUseExceptionSchema,
  ResourceListSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceCreatecomponentModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceCreatecomponent = new Elysia()
  .model({
    CreateComponentRequest: CreateComponentRequestSchema,
    CreateComponentResponse: CreateComponentResponseSchema,
    CustomComponentName: CustomComponentNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceList: ResourceListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceCreatecomponentModel.CreateComponentHeaders,
    body: 'CreateComponentRequest',
    response: {
      200: 'CreateComponentResponse',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a custom component by grouping similar standalone instances to monitor.',
      operationId: 'CreateComponent',
    },
  })
