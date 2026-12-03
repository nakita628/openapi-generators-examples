import { Elysia } from 'elysia'
import {
  AuditDestinationARNSchema,
  Boolean2Schema,
  CacheAttributesSchema,
  CacheStaleTimeoutInSecondsSchema,
  FileShareARNSchema,
  FileShareClientListSchema,
  FileShareNameSchema,
  IPV4AddressCIDRSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  NFSFileShareDefaultsSchema,
  NotificationPolicySchema,
  ObjectACLSchema,
  PermissionIdSchema,
  PermissionModeSchema,
  SquashSchema,
  StorageClassSchema,
  UpdateNFSFileShareInputSchema,
  UpdateNFSFileShareOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatenfsfileshareModel } from './model'

export const xAmzTargetStoragegateway20130630Updatenfsfileshare = new Elysia()
  .model({
    AuditDestinationARN: AuditDestinationARNSchema,
    Boolean2: Boolean2Schema,
    CacheAttributes: CacheAttributesSchema,
    CacheStaleTimeoutInSeconds: CacheStaleTimeoutInSecondsSchema,
    FileShareARN: FileShareARNSchema,
    FileShareClientList: FileShareClientListSchema,
    FileShareName: FileShareNameSchema,
    IPV4AddressCIDR: IPV4AddressCIDRSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    NFSFileShareDefaults: NFSFileShareDefaultsSchema,
    NotificationPolicy: NotificationPolicySchema,
    ObjectACL: ObjectACLSchema,
    PermissionId: PermissionIdSchema,
    PermissionMode: PermissionModeSchema,
    Squash: SquashSchema,
    StorageClass: StorageClassSchema,
    UpdateNFSFileShareInput: UpdateNFSFileShareInputSchema,
    UpdateNFSFileShareOutput: UpdateNFSFileShareOutputSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630UpdatenfsfileshareModel.UpdateNFSFileShareHeaders,
    body: 'UpdateNFSFileShareInput',
    response: {
      200: 'UpdateNFSFileShareOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <p>Updates the following file share settings:</p> <ul> <li> <p>Default storage class for your S3 bucket</p> </li> <li> <p>Metadata defaults for your S3 bucket</p> </li> <li> <p>Allowed NFS clients for your file share</p> </li> <li> <p>Squash settings</p> </li> <li> <p>Write status of your file share</p> </li> </ul>',
      operationId: 'UpdateNFSFileShare',
    },
  })
