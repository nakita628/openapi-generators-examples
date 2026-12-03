import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  ResourceDataSyncAwsOrganizationsSourceSchema,
  ResourceDataSyncConflictExceptionSchema,
  ResourceDataSyncEnableAllOpsDataSourcesSchema,
  ResourceDataSyncIncludeFutureRegionsSchema,
  ResourceDataSyncInvalidConfigurationExceptionSchema,
  ResourceDataSyncNameSchema,
  ResourceDataSyncNotFoundExceptionSchema,
  ResourceDataSyncOrganizationSourceTypeSchema,
  ResourceDataSyncOrganizationalUnitSchema,
  ResourceDataSyncOrganizationalUnitIdSchema,
  ResourceDataSyncOrganizationalUnitListSchema,
  ResourceDataSyncSourceSchema,
  ResourceDataSyncSourceRegionSchema,
  ResourceDataSyncSourceRegionListSchema,
  ResourceDataSyncSourceTypeSchema,
  ResourceDataSyncTypeSchema,
  UpdateResourceDataSyncRequestSchema,
  UpdateResourceDataSyncResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdateresourcedatasyncModel } from './model'

export const xAmzTargetAmazonssmUpdateresourcedatasync = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    ResourceDataSyncAwsOrganizationsSource: ResourceDataSyncAwsOrganizationsSourceSchema,
    ResourceDataSyncConflictException: ResourceDataSyncConflictExceptionSchema,
    ResourceDataSyncEnableAllOpsDataSources: ResourceDataSyncEnableAllOpsDataSourcesSchema,
    ResourceDataSyncIncludeFutureRegions: ResourceDataSyncIncludeFutureRegionsSchema,
    ResourceDataSyncInvalidConfigurationException:
      ResourceDataSyncInvalidConfigurationExceptionSchema,
    ResourceDataSyncName: ResourceDataSyncNameSchema,
    ResourceDataSyncNotFoundException: ResourceDataSyncNotFoundExceptionSchema,
    ResourceDataSyncOrganizationSourceType: ResourceDataSyncOrganizationSourceTypeSchema,
    ResourceDataSyncOrganizationalUnit: ResourceDataSyncOrganizationalUnitSchema,
    ResourceDataSyncOrganizationalUnitId: ResourceDataSyncOrganizationalUnitIdSchema,
    ResourceDataSyncOrganizationalUnitList: ResourceDataSyncOrganizationalUnitListSchema,
    ResourceDataSyncSource: ResourceDataSyncSourceSchema,
    ResourceDataSyncSourceRegion: ResourceDataSyncSourceRegionSchema,
    ResourceDataSyncSourceRegionList: ResourceDataSyncSourceRegionListSchema,
    ResourceDataSyncSourceType: ResourceDataSyncSourceTypeSchema,
    ResourceDataSyncType: ResourceDataSyncTypeSchema,
    UpdateResourceDataSyncRequest: UpdateResourceDataSyncRequestSchema,
    UpdateResourceDataSyncResult: UpdateResourceDataSyncResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUpdateresourcedatasyncModel.UpdateResourceDataSyncHeaders,
    body: 'UpdateResourceDataSyncRequest',
    response: {
      200: 'UpdateResourceDataSyncResult',
      480: 'ResourceDataSyncNotFoundException',
      481: 'ResourceDataSyncInvalidConfigurationException',
      482: 'ResourceDataSyncConflictException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Update a resource data sync. After you create a resource data sync for a Region, you can't change the account options for that sync. For example, if you create a sync in the us-east-2 (Ohio) Region and you choose the <code>Include only the current account</code> option, you can't edit that sync later and choose the <code>Include all accounts from my Organizations configuration</code> option. Instead, you must delete the first resource data sync, and create a new one.</p> <note> <p>This API operation only supports a resource data sync that was created with a SyncFromSource <code>SyncType</code>.</p> </note>",
      operationId: 'UpdateResourceDataSync',
    },
  })
