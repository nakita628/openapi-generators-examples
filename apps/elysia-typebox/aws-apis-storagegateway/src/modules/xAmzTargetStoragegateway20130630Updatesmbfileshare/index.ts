import { Elysia } from 'elysia'
import {
  AuditDestinationARNSchema,
  Boolean2Schema,
  CacheAttributesSchema,
  CacheStaleTimeoutInSecondsSchema,
  CaseSensitivitySchema,
  FileShareARNSchema,
  FileShareNameSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  KMSKeySchema,
  NotificationPolicySchema,
  ObjectACLSchema,
  StorageClassSchema,
  UpdateSMBFileShareInputSchema,
  UpdateSMBFileShareOutputSchema,
  UserListSchema,
  UserListUserSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatesmbfileshareModel } from './model'

export const xAmzTargetStoragegateway20130630Updatesmbfileshare = new Elysia()
  .model({
    AuditDestinationARN: AuditDestinationARNSchema,
    Boolean2: Boolean2Schema,
    CacheAttributes: CacheAttributesSchema,
    CacheStaleTimeoutInSeconds: CacheStaleTimeoutInSecondsSchema,
    CaseSensitivity: CaseSensitivitySchema,
    FileShareARN: FileShareARNSchema,
    FileShareName: FileShareNameSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    KMSKey: KMSKeySchema,
    NotificationPolicy: NotificationPolicySchema,
    ObjectACL: ObjectACLSchema,
    StorageClass: StorageClassSchema,
    UpdateSMBFileShareInput: UpdateSMBFileShareInputSchema,
    UpdateSMBFileShareOutput: UpdateSMBFileShareOutputSchema,
    UserList: UserListSchema,
    UserListUser: UserListUserSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630UpdatesmbfileshareModel.UpdateSMBFileShareHeaders,
    body: 'UpdateSMBFileShareInput',
    response: {
      200: 'UpdateSMBFileShareOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a Server Message Block (SMB) file share. This operation is only supported for S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <important> <p>File gateways require Security Token Service (Amazon Web Services STS) to be activated to enable you to create a file share. Make sure that Amazon Web Services STS is activated in the Amazon Web Services Region you are creating your file gateway in. If Amazon Web Services STS is not activated in this Amazon Web Services Region, activate it. For information about how to activate Amazon Web Services STS, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and deactivating Amazon Web Services STS in an Amazon Web Services Region</a> in the <i>Identity and Access Management User Guide</i>.</p> <p>File gateways don\'t support creating hard or symbolic links on a file share.</p> </important>',
      operationId: 'UpdateSMBFileShare',
    },
  })
