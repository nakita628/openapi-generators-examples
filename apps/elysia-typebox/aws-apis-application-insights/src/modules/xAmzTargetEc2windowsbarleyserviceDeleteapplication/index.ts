import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResponseSchema,
  InternalServerExceptionSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDeleteapplication = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeleteApplicationRequest: DeleteApplicationRequestSchema,
    DeleteApplicationResponse: DeleteApplicationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel.DeleteApplicationHeaders,
    body: 'DeleteApplicationRequest',
    response: {
      200: 'DeleteApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'BadRequestException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Removes the specified application from monitoring. Does not delete the application.',
      operationId: 'DeleteApplication',
    },
  })
