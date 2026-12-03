import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteStackRequestSchema,
  DeleteStackResultSchema,
  OperationNotPermittedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeletestackModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeletestack = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteStackRequest: DeleteStackRequestSchema,
    DeleteStackResult: DeleteStackResultSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteStack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeletestackModel.DeleteStackHeaders,
    body: 'DeleteStackRequest',
    response: {
      200: 'DeleteStackResult',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'OperationNotPermittedException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released.',
      operationId: 'DeleteStack',
    },
  })
