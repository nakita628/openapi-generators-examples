import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  FileShareARNSchema,
  FolderSchema,
  FolderListSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  NotificationIdSchema,
  RefreshCacheInputSchema,
  RefreshCacheOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630RefreshcacheModel } from './model'

export const xAmzTargetStoragegateway20130630Refreshcache = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    FileShareARN: FileShareARNSchema,
    Folder: FolderSchema,
    FolderList: FolderListSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    NotificationId: NotificationIdSchema,
    RefreshCacheInput: RefreshCacheInputSchema,
    RefreshCacheOutput: RefreshCacheOutputSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.RefreshCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630RefreshcacheModel.RefreshCacheHeaders,
    body: 'RefreshCacheInput',
    response: {
      200: 'RefreshCacheOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Refreshes the cached inventory of objects for the specified file share. This operation finds objects in the Amazon S3 bucket that were added, removed, or replaced since the gateway last listed the bucket\'s contents and cached the results. This operation does not import files into the S3 File Gateway cache storage. It only updates the cached inventory to reflect changes in the inventory of the objects in the S3 bucket. This operation is only supported in the S3 File Gateway types.</p> <p>You can subscribe to be notified through an Amazon CloudWatch event when your <code>RefreshCache</code> operation completes. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>. This operation is Only supported for S3 File Gateways.</p> <p>When this API is called, it only initiates the refresh operation. When the API call completes and returns a success code, it doesn\'t necessarily mean that the file refresh has completed. You should use the refresh-complete notification to determine that the operation has completed before you check for new files on the gateway file share. You can subscribe to be notified through a CloudWatch event when your <code>RefreshCache</code> operation completes.</p> <p>Throttle limit: This API is asynchronous, so the gateway will accept no more than two refreshes at any time. We recommend using the refresh-complete CloudWatch event notification before issuing additional requests. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p> <important> <ul> <li> <p>Wait at least 60 seconds between consecutive RefreshCache API requests.</p> </li> <li> <p>RefreshCache does not evict cache entries if invoked consecutively within 60 seconds of a previous RefreshCache request.</p> </li> <li> <p>If you invoke the RefreshCache API when two requests are already being processed, any new request will cause an <code>InvalidGatewayRequestException</code> error because too many requests were sent to the server.</p> </li> </ul> </important> <note> <p>The S3 bucket name does not need to be included when entering the list of folders in the FolderList parameter.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/monitoring-file-gateway.html#get-notification">Getting notified about file operations</a> in the <i>Storage Gateway User Guide</i>.</p>',
      operationId: 'RefreshCache',
    },
  })
