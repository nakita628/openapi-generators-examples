import { Elysia } from 'elysia'
import {
  DeleteDirectoryConfigRequestSchema,
  DeleteDirectoryConfigResultSchema,
  DirectoryNameSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeletedirectoryconfigModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeletedirectoryconfig = new Elysia()
  .model({
    DeleteDirectoryConfigRequest: DeleteDirectoryConfigRequestSchema,
    DeleteDirectoryConfigResult: DeleteDirectoryConfigResultSchema,
    DirectoryName: DirectoryNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetPhotonadminproxyserviceDeletedirectoryconfigModel.DeleteDirectoryConfigHeaders,
    body: 'DeleteDirectoryConfigRequest',
    response: {
      200: 'DeleteDirectoryConfigResult',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified Directory Config object from AppStream 2.0. This object includes the information required to join streaming instances to an Active Directory domain.',
      operationId: 'DeleteDirectoryConfig',
    },
  })
