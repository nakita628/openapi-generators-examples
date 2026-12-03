import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AlreadyExistsExceptionSchema,
  BackupVaultEventSchema,
  BackupVaultEventsSchema,
  BackupVaultListSchema,
  BackupVaultListMemberSchema,
  BackupVaultNameSchema,
  Boolean2Schema,
  CalculatedLifecycleSchema,
  CreateBackupVaultOutputSchema,
  DescribeBackupVaultOutputSchema,
  DescribeRecoveryPointOutputSchema,
  GetBackupVaultAccessPolicyOutputSchema,
  GetBackupVaultNotificationsOutputSchema,
  GetRecoveryPointRestoreMetadataOutputSchema,
  IAMPolicySchema,
  IAMRoleArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidResourceStateExceptionSchema,
  LifecycleSchema,
  LimitExceededExceptionSchema,
  ListBackupVaultsOutputSchema,
  ListRecoveryPointsByBackupVaultOutputSchema,
  LongSchema,
  Long2Schema,
  MetadataSchema,
  MetadataValueSchema,
  MissingParameterValueExceptionSchema,
  RecoveryPointByBackupVaultSchema,
  RecoveryPointByBackupVaultListSchema,
  RecoveryPointCreatorSchema,
  RecoveryPointStatusSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ServiceUnavailableExceptionSchema,
  StorageClassSchema,
  TagValueSchema,
  UpdateRecoveryPointLifecycleOutputSchema,
  BooleanSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { BackupVaultsModel } from './model'

export const backupVaults = new Elysia()
  .model({
    ARN: ARNSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    BackupVaultEvent: BackupVaultEventSchema,
    BackupVaultEvents: BackupVaultEventsSchema,
    BackupVaultList: BackupVaultListSchema,
    BackupVaultListMember: BackupVaultListMemberSchema,
    BackupVaultName: BackupVaultNameSchema,
    Boolean2: Boolean2Schema,
    CalculatedLifecycle: CalculatedLifecycleSchema,
    CreateBackupVaultOutput: CreateBackupVaultOutputSchema,
    DescribeBackupVaultOutput: DescribeBackupVaultOutputSchema,
    DescribeRecoveryPointOutput: DescribeRecoveryPointOutputSchema,
    GetBackupVaultAccessPolicyOutput: GetBackupVaultAccessPolicyOutputSchema,
    GetBackupVaultNotificationsOutput: GetBackupVaultNotificationsOutputSchema,
    GetRecoveryPointRestoreMetadataOutput: GetRecoveryPointRestoreMetadataOutputSchema,
    IAMPolicy: IAMPolicySchema,
    IAMRoleArn: IAMRoleArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    Lifecycle: LifecycleSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListBackupVaultsOutput: ListBackupVaultsOutputSchema,
    ListRecoveryPointsByBackupVaultOutput: ListRecoveryPointsByBackupVaultOutputSchema,
    Long: LongSchema,
    Long2: Long2Schema,
    Metadata: MetadataSchema,
    MetadataValue: MetadataValueSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    RecoveryPointByBackupVault: RecoveryPointByBackupVaultSchema,
    RecoveryPointByBackupVaultList: RecoveryPointByBackupVaultListSchema,
    RecoveryPointCreator: RecoveryPointCreatorSchema,
    RecoveryPointStatus: RecoveryPointStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StorageClass: StorageClassSchema,
    TagValue: TagValueSchema,
    UpdateRecoveryPointLifecycleOutput: UpdateRecoveryPointLifecycleOutputSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/backup-vaults/:backupVaultName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.DescribeBackupVaultParams,
    headers: BackupVaultsModel.DescribeBackupVaultHeaders,
    response: {
      200: 'DescribeBackupVaultOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata about a backup vault specified by its name.',
      operationId: 'DescribeBackupVault',
    },
  })
  .put('/backup-vaults/:backupVaultName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.CreateBackupVaultParams,
    headers: BackupVaultsModel.CreateBackupVaultHeaders,
    body: BackupVaultsModel.CreateBackupVaultBody,
    response: {
      200: 'CreateBackupVaultOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'LimitExceededException',
      484: 'AlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a logical container where backups are stored. A <code>CreateBackupVault</code> request includes a name, optionally one or more resource tags, an encryption key, and a request ID.</p> <note> <p>Do not include sensitive data, such as passport numbers, in the name of a backup vault.</p> </note>',
      operationId: 'CreateBackupVault',
    },
  })
  .delete('/backup-vaults/:backupVaultName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.DeleteBackupVaultParams,
    headers: BackupVaultsModel.DeleteBackupVaultHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the backup vault identified by its name. A vault can be deleted only if it is empty.',
      operationId: 'DeleteBackupVault',
    },
  })
  .get('/backup-vaults/:backupVaultName/access-policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.GetBackupVaultAccessPolicyParams,
    headers: BackupVaultsModel.GetBackupVaultAccessPolicyHeaders,
    response: {
      200: 'GetBackupVaultAccessPolicyOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns the access policy document that is associated with the named backup vault.',
      operationId: 'GetBackupVaultAccessPolicy',
    },
  })
  .put('/backup-vaults/:backupVaultName/access-policy', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.PutBackupVaultAccessPolicyParams,
    headers: BackupVaultsModel.PutBackupVaultAccessPolicyHeaders,
    body: BackupVaultsModel.PutBackupVaultAccessPolicyBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Sets a resource-based policy that is used to manage access permissions on the target backup vault. Requires a backup vault name and an access policy document in JSON format.',
      operationId: 'PutBackupVaultAccessPolicy',
    },
  })
  .delete('/backup-vaults/:backupVaultName/access-policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.DeleteBackupVaultAccessPolicyParams,
    headers: BackupVaultsModel.DeleteBackupVaultAccessPolicyHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Deletes the policy document that manages permissions on a backup vault.',
      operationId: 'DeleteBackupVaultAccessPolicy',
    },
  })
  .put('/backup-vaults/:backupVaultName/vault-lock', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.PutBackupVaultLockConfigurationParams,
    headers: BackupVaultsModel.PutBackupVaultLockConfigurationHeaders,
    body: BackupVaultsModel.PutBackupVaultLockConfigurationBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'InvalidRequestException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Applies Backup Vault Lock to a backup vault, preventing attempts to delete any recovery point stored in or created in a backup vault. Vault Lock also prevents attempts to update the lifecycle policy that controls the retention period of any recovery point currently stored in a backup vault. If specified, Vault Lock enforces a minimum and maximum retention period for future backup and copy jobs that target a backup vault.</p> <note> <p>Backup Vault Lock has been assessed by Cohasset Associates for use in environments that are subject to SEC 17a-4, CFTC, and FINRA regulations. For more information about how Backup Vault Lock relates to these regulations, see the <a href="samples/cohassetreport.zip">Cohasset Associates Compliance Assessment.</a> </p> </note>',
      operationId: 'PutBackupVaultLockConfiguration',
    },
  })
  .delete('/backup-vaults/:backupVaultName/vault-lock', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.DeleteBackupVaultLockConfigurationParams,
    headers: BackupVaultsModel.DeleteBackupVaultLockConfigurationHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'InvalidRequestException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes Backup Vault Lock from a backup vault specified by a backup vault name.</p> <p>If the Vault Lock configuration is immutable, then you cannot delete Vault Lock using API operations, and you will receive an <code>InvalidRequestException</code> if you attempt to do so. For more information, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html">Vault Lock</a> in the <i>Backup Developer Guide</i>.</p>',
      operationId: 'DeleteBackupVaultLockConfiguration',
    },
  })
  .get('/backup-vaults/:backupVaultName/notification-configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.GetBackupVaultNotificationsParams,
    headers: BackupVaultsModel.GetBackupVaultNotificationsHeaders,
    response: {
      200: 'GetBackupVaultNotificationsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns event notifications for the specified backup vault.',
      operationId: 'GetBackupVaultNotifications',
    },
  })
  .put(
    '/backup-vaults/:backupVaultName/notification-configuration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.PutBackupVaultNotificationsParams,
      headers: BackupVaultsModel.PutBackupVaultNotificationsHeaders,
      body: BackupVaultsModel.PutBackupVaultNotificationsBody,
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description: 'Turns on notifications on a backup vault for the specified topic and events.',
        operationId: 'PutBackupVaultNotifications',
      },
    },
  )
  .delete(
    '/backup-vaults/:backupVaultName/notification-configuration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.DeleteBackupVaultNotificationsParams,
      headers: BackupVaultsModel.DeleteBackupVaultNotificationsHeaders,
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description: 'Deletes event notifications for the specified backup vault.',
        operationId: 'DeleteBackupVaultNotifications',
      },
    },
  )
  .get(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.DescribeRecoveryPointParams,
      headers: BackupVaultsModel.DescribeRecoveryPointHeaders,
      response: {
        200: 'DescribeRecoveryPointOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Returns metadata associated with a recovery point, including ID, status, encryption, and lifecycle.',
        operationId: 'DescribeRecoveryPoint',
      },
    },
  )
  .post(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.UpdateRecoveryPointLifecycleParams,
      headers: BackupVaultsModel.UpdateRecoveryPointLifecycleHeaders,
      body: BackupVaultsModel.UpdateRecoveryPointLifecycleBody,
      response: {
        200: 'UpdateRecoveryPointLifecycleOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'InvalidRequestException',
        483: 'MissingParameterValueException',
        484: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description:
          '<p>Sets the transition lifecycle of a recovery point.</p> <p>The lifecycle defines when a protected resource is transitioned to cold storage and when it expires. Backup transitions and expires backups automatically according to the lifecycle that you define.</p> <p>Backups transitioned to cold storage must be stored in cold storage for a minimum of 90 days. Therefore, the “retention” setting must be 90 days greater than the “transition to cold after days” setting. The “transition to cold after days” setting cannot be changed after a backup has been transitioned to cold.</p> <p>Resource types that are able to be transitioned to cold storage are listed in the "Lifecycle to cold storage" section of the <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html#features-by-resource"> Feature availability by resource</a> table. Backup ignores this expression for other resource types.</p> <p>This operation does not support continuous backups.</p>',
        operationId: 'UpdateRecoveryPointLifecycle',
      },
    },
  )
  .delete(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.DeleteRecoveryPointParams,
      headers: BackupVaultsModel.DeleteRecoveryPointHeaders,
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'InvalidResourceStateException',
        484: 'ServiceUnavailableException',
        485: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the recovery point specified by a recovery point ID.</p> <p>If the recovery point ID belongs to a continuous backup, calling this endpoint deletes the existing continuous backup and stops future continuous backup.</p> <p>When an IAM role\'s permissions are insufficient to call this API, the service sends back an HTTP 200 response with an empty HTTP body, but the recovery point is not deleted. Instead, it enters an <code>EXPIRED</code> state.</p> <p> <code>EXPIRED</code> recovery points can be deleted with this API once the IAM role has the <code>iam:CreateServiceLinkedRole</code> action. To learn more about adding this role, see <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/deleting-backups.html#deleting-backups-troubleshooting"> Troubleshooting manual deletions</a>.</p> <p>If the user or role is deleted or the permission within the role is removed, the deletion will not be successful and will enter an <code>EXPIRED</code> state.</p>',
        operationId: 'DeleteRecoveryPoint',
      },
    },
  )
  .post(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/disassociate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.DisassociateRecoveryPointParams,
      headers: BackupVaultsModel.DisassociateRecoveryPointHeaders,
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'InvalidResourceStateException',
        484: 'ServiceUnavailableException',
        485: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified continuous backup recovery point from Backup and releases control of that continuous backup to the source service, such as Amazon RDS. The source service will continue to create and retain continuous backups using the lifecycle that you specified in your original backup plan.</p> <p>Does not support snapshot backup recovery points.</p>',
        operationId: 'DisassociateRecoveryPoint',
      },
    },
  )
  .delete(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/parentAssociation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.DisassociateRecoveryPointFromParentParams,
      headers: BackupVaultsModel.DisassociateRecoveryPointFromParentHeaders,
      response: {
        204: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'ServiceUnavailableException',
        484: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'This action to a specific child (nested) recovery point removes the relationship between the specified recovery point and its parent (composite) recovery point.',
        operationId: 'DisassociateRecoveryPointFromParent',
      },
    },
  )
  .get(
    '/backup-vaults/:backupVaultName/recovery-points/:recoveryPointArn/restore-metadata',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BackupVaultsModel.GetRecoveryPointRestoreMetadataParams,
      headers: BackupVaultsModel.GetRecoveryPointRestoreMetadataHeaders,
      response: {
        200: 'GetRecoveryPointRestoreMetadataOutput',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterValueException',
        482: 'MissingParameterValueException',
        483: 'ServiceUnavailableException',
      },
      detail: {
        tags: [],
        description:
          'Returns a set of metadata key-value pairs that were used to create the backup.',
        operationId: 'GetRecoveryPointRestoreMetadata',
      },
    },
  )
  .get('/backup-vaults', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BackupVaultsModel.ListBackupVaultsQuery,
    headers: BackupVaultsModel.ListBackupVaultsHeaders,
    response: {
      200: 'ListBackupVaultsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of recovery point storage containers along with information about them.',
      operationId: 'ListBackupVaults',
    },
  })
  .get('/backup-vaults/:backupVaultName/recovery-points', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BackupVaultsModel.ListRecoveryPointsByBackupVaultParams,
    query: BackupVaultsModel.ListRecoveryPointsByBackupVaultQuery,
    headers: BackupVaultsModel.ListRecoveryPointsByBackupVaultHeaders,
    response: {
      200: 'ListRecoveryPointsByBackupVaultOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns detailed information about the recovery points stored in a backup vault.',
      operationId: 'ListRecoveryPointsByBackupVault',
    },
  })
