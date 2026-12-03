import { Elysia } from 'elysia'
import {
  DeleteResourceDataSyncRequestSchema,
  DeleteResourceDataSyncResultSchema,
  InternalServerErrorSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  ResourceDataSyncNameSchema,
  ResourceDataSyncNotFoundExceptionSchema,
  ResourceDataSyncTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteresourcedatasyncModel } from './model'

export const xAmzTargetAmazonssmDeleteresourcedatasync = new Elysia()
  .model({
    DeleteResourceDataSyncRequest: DeleteResourceDataSyncRequestSchema,
    DeleteResourceDataSyncResult: DeleteResourceDataSyncResultSchema,
    InternalServerError: InternalServerErrorSchema,
    ResourceDataSyncInvalidConfigurationException:
      ResourceDataSyncInvalidConfigurationExceptionSchema,
    ResourceDataSyncName: ResourceDataSyncNameSchema,
    ResourceDataSyncNotFoundException: ResourceDataSyncNotFoundExceptionSchema,
    ResourceDataSyncType: ResourceDataSyncTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteresourcedatasyncModel.DeleteResourceDataSyncHeaders,
    body: 'DeleteResourceDataSyncRequest',
    response: {
      200: 'DeleteResourceDataSyncResult',
      480: 'InternalServerError',
      481: 'ResourceDataSyncNotFoundException',
      482: 'ResourceDataSyncInvalidConfigurationException',
    },
    detail: {
      tags: [],
      description:
        "Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data.",
      operationId: 'DeleteResourceDataSync',
    },
  })
