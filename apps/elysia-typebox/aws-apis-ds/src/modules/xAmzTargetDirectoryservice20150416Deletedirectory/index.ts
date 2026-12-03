import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteDirectoryRequestSchema,
  DeleteDirectoryResultSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416DeletedirectoryModel } from './model'

export const xAmzTargetDirectoryservice20150416Deletedirectory = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteDirectoryRequest: DeleteDirectoryRequestSchema,
    DeleteDirectoryResult: DeleteDirectoryResultSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.DeleteDirectory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416DeletedirectoryModel.DeleteDirectoryHeaders,
    body: 'DeleteDirectoryRequest',
    response: {
      200: 'DeleteDirectoryResult',
      480: 'EntityDoesNotExistException',
      481: 'ClientException',
      482: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Directory Service directory.</p> <p>Before you call <code>DeleteDirectory</code>, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the <code>DeleteDirectory</code> operation, see <a href="http://docs.aws.amazon.com/directoryservice/latest/admin-guide/UsingWithDS_IAM_ResourcePermissions.html">Directory Service API Permissions: Actions, Resources, and Conditions Reference</a>.</p>',
      operationId: 'DeleteDirectory',
    },
  })
