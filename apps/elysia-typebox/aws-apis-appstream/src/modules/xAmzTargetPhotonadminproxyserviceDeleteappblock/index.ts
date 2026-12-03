import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteAppBlockRequestSchema,
  DeleteAppBlockResultSchema,
  NameSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteappblockModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteappblock = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteAppBlockRequest: DeleteAppBlockRequestSchema,
    DeleteAppBlockResult: DeleteAppBlockResultSchema,
    Name: NameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeleteappblockModel.DeleteAppBlockHeaders,
    body: 'DeleteAppBlockRequest',
    response: {
      200: 'DeleteAppBlockResult',
      480: 'ConcurrentModificationException',
      481: 'ResourceInUseException',
      482: 'ResourceNotFoundException',
    },
    detail: { tags: [], description: 'Deletes an app block.', operationId: 'DeleteAppBlock' },
  })
