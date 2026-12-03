import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResultSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteapplicationModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteapplication = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteApplicationRequest: DeleteApplicationRequestSchema,
    DeleteApplicationResult: DeleteApplicationResultSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeleteapplicationModel.DeleteApplicationHeaders,
    body: 'DeleteApplicationRequest',
    response: {
      200: 'DeleteApplicationResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceInUseException',
      482: 'ResourceNotFoundException',
      483: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Deletes an application.', operationId: 'DeleteApplication' },
  })
