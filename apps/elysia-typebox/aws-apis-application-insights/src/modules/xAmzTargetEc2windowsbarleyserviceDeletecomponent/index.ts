import { Elysia } from 'elysia'
import {
  CustomComponentNameSchema,
  DeleteComponentRequestSchema,
  DeleteComponentResponseSchema,
  InternalServerExceptionSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDeletecomponentModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDeletecomponent = new Elysia()
  .model({
    CustomComponentName: CustomComponentNameSchema,
    DeleteComponentRequest: DeleteComponentRequestSchema,
    DeleteComponentResponse: DeleteComponentResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDeletecomponentModel.DeleteComponentHeaders,
    body: 'DeleteComponentRequest',
    response: {
      200: 'DeleteComponentResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status.',
      operationId: 'DeleteComponent',
    },
  })
