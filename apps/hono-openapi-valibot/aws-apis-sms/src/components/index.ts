import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AppIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AppId' }))

export type AppId = v.InferOutput<typeof AppIdSchema>

export const ImportedAppIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ImportedAppId' }))

export type ImportedAppId = v.InferOutput<typeof ImportedAppIdSchema>

export const AppNameSchema = v.pipe(v.string(), v.metadata({ ref: 'AppName' }))

export type AppName = v.InferOutput<typeof AppNameSchema>

export const AppDescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'AppDescription' }))

export type AppDescription = v.InferOutput<typeof AppDescriptionSchema>

export const AppStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'DELETED', 'DELETE_FAILED']),
  v.metadata({ ref: 'AppStatus' }),
)

export type AppStatus = v.InferOutput<typeof AppStatusSchema>

export const AppStatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'AppStatusMessage' }))

export type AppStatusMessage = v.InferOutput<typeof AppStatusMessageSchema>

export const AppReplicationConfigurationStatusSchema = v.pipe(
  v.picklist(['NOT_CONFIGURED', 'CONFIGURED']),
  v.metadata({ ref: 'AppReplicationConfigurationStatus' }),
)

export type AppReplicationConfigurationStatus = v.InferOutput<
  typeof AppReplicationConfigurationStatusSchema
>

export const AppReplicationStatusSchema = v.pipe(
  v.picklist([
    'READY_FOR_CONFIGURATION',
    'CONFIGURATION_IN_PROGRESS',
    'CONFIGURATION_INVALID',
    'READY_FOR_REPLICATION',
    'VALIDATION_IN_PROGRESS',
    'REPLICATION_PENDING',
    'REPLICATION_IN_PROGRESS',
    'REPLICATED',
    'PARTIALLY_REPLICATED',
    'DELTA_REPLICATION_IN_PROGRESS',
    'DELTA_REPLICATED',
    'DELTA_REPLICATION_FAILED',
    'REPLICATION_FAILED',
    'REPLICATION_STOPPING',
    'REPLICATION_STOP_FAILED',
    'REPLICATION_STOPPED',
  ]),
  v.metadata({ ref: 'AppReplicationStatus' }),
)

export type AppReplicationStatus = v.InferOutput<typeof AppReplicationStatusSchema>

export const AppReplicationStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AppReplicationStatusMessage' }),
)

export type AppReplicationStatusMessage = v.InferOutput<typeof AppReplicationStatusMessageSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AppLaunchConfigurationStatusSchema = v.pipe(
  v.picklist(['NOT_CONFIGURED', 'CONFIGURED']),
  v.metadata({ ref: 'AppLaunchConfigurationStatus' }),
)

export type AppLaunchConfigurationStatus = v.InferOutput<typeof AppLaunchConfigurationStatusSchema>

export const AppLaunchStatusSchema = v.pipe(
  v.picklist([
    'READY_FOR_CONFIGURATION',
    'CONFIGURATION_IN_PROGRESS',
    'CONFIGURATION_INVALID',
    'READY_FOR_LAUNCH',
    'VALIDATION_IN_PROGRESS',
    'LAUNCH_PENDING',
    'LAUNCH_IN_PROGRESS',
    'LAUNCHED',
    'PARTIALLY_LAUNCHED',
    'DELTA_LAUNCH_IN_PROGRESS',
    'DELTA_LAUNCH_FAILED',
    'LAUNCH_FAILED',
    'TERMINATE_IN_PROGRESS',
    'TERMINATE_FAILED',
    'TERMINATED',
  ]),
  v.metadata({ ref: 'AppLaunchStatus' }),
)

export type AppLaunchStatus = v.InferOutput<typeof AppLaunchStatusSchema>

export const AppLaunchStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AppLaunchStatusMessage' }),
)

export type AppLaunchStatusMessage = v.InferOutput<typeof AppLaunchStatusMessageSchema>

export const StackNameSchema = v.pipe(v.string(), v.metadata({ ref: 'StackName' }))

export type StackName = v.InferOutput<typeof StackNameSchema>

export const StackIdSchema = v.pipe(v.string(), v.metadata({ ref: 'StackId' }))

export type StackId = v.InferOutput<typeof StackIdSchema>

export const LaunchDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latestLaunchTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The latest time that this application was launched successfully.'),
          ),
        ]),
        stackName: v.intersect([
          StackNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the latest stack launched for this application.'),
          ),
        ]),
        stackId: v.intersect([
          StackIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the latest stack launched for this application.'),
          ),
        ]),
      }),
    ),
    v.description('Details about the latest launch of an application.'),
  ),
  v.metadata({ ref: 'LaunchDetails' }),
)

export type LaunchDetails = v.InferOutput<typeof LaunchDetailsSchema>

export const RoleNameSchema = v.pipe(v.string(), v.metadata({ ref: 'RoleName' }))

export type RoleName = v.InferOutput<typeof RoleNameSchema>

export const TotalServerGroupsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalServerGroups' }),
)

export type TotalServerGroups = v.InferOutput<typeof TotalServerGroupsSchema>

export const TotalServersSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalServers' }),
)

export type TotalServers = v.InferOutput<typeof TotalServersSchema>

export const AppSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appId: v.intersect([
          AppIdSchema,
          v.pipe(v.any(), v.description('The unique ID of the application.')),
        ]),
        importedAppId: v.intersect([
          ImportedAppIdSchema,
          v.pipe(v.any(), v.description('The ID of the application.')),
        ]),
        name: v.intersect([
          AppNameSchema,
          v.pipe(v.any(), v.description('The name of the application.')),
        ]),
        description: v.intersect([
          AppDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the application.')),
        ]),
        status: v.intersect([
          AppStatusSchema,
          v.pipe(v.any(), v.description('Status of the application.')),
        ]),
        statusMessage: v.intersect([
          AppStatusMessageSchema,
          v.pipe(v.any(), v.description('A message related to the status of the application')),
        ]),
        replicationConfigurationStatus: v.intersect([
          AppReplicationConfigurationStatusSchema,
          v.pipe(v.any(), v.description('Status of the replication configuration.')),
        ]),
        replicationStatus: v.intersect([
          AppReplicationStatusSchema,
          v.pipe(v.any(), v.description('The replication status of the application.')),
        ]),
        replicationStatusMessage: v.intersect([
          AppReplicationStatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('A message related to the replication status of the application.'),
          ),
        ]),
        latestReplicationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description("The timestamp of the application's most recent successful replication."),
          ),
        ]),
        launchConfigurationStatus: v.intersect([
          AppLaunchConfigurationStatusSchema,
          v.pipe(v.any(), v.description('Status of the launch configuration.')),
        ]),
        launchStatus: v.intersect([
          AppLaunchStatusSchema,
          v.pipe(v.any(), v.description('The launch status of the application.')),
        ]),
        launchStatusMessage: v.intersect([
          AppLaunchStatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('A message related to the launch status of the application.'),
          ),
        ]),
        launchDetails: v.intersect([
          LaunchDetailsSchema,
          v.pipe(v.any(), v.description('Details about the latest launch of the application.')),
        ]),
        creationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The creation time of the application.')),
        ]),
        lastModified: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The last modified time of the application.')),
        ]),
        roleName: v.intersect([
          RoleNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the service role in the customer's account used by Server Migration Service.",
            ),
          ),
        ]),
        totalServerGroups: v.intersect([
          TotalServerGroupsSchema,
          v.pipe(v.any(), v.description('The number of server groups present in the application.')),
        ]),
        totalServers: v.intersect([
          TotalServersSchema,
          v.pipe(v.any(), v.description('The number of servers present in the application.')),
        ]),
      }),
    ),
    v.description('Information about the application.'),
  ),
  v.metadata({ ref: 'AppSummary' }),
)

export type AppSummary = v.InferOutput<typeof AppSummarySchema>

export const ServerGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ServerGroupId' }))

export type ServerGroupId = v.InferOutput<typeof ServerGroupIdSchema>

export const ServerGroupNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ServerGroupName' }))

export type ServerGroupName = v.InferOutput<typeof ServerGroupNameSchema>

export const ServerIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ServerId' }))

export type ServerId = v.InferOutput<typeof ServerIdSchema>

export const ServerTypeSchema = v.pipe(
  v.literal('VIRTUAL_MACHINE'),
  v.metadata({ ref: 'ServerType' }),
)

export type ServerType = v.InferOutput<typeof ServerTypeSchema>

export const VmManagerIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VmManagerId' }))

export type VmManagerId = v.InferOutput<typeof VmManagerIdSchema>

export const VmIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VmId' }))

export type VmId = v.InferOutput<typeof VmIdSchema>

export const VmServerAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vmManagerId: v.intersect([
          VmManagerIdSchema,
          v.pipe(v.any(), v.description('The ID of the VM manager.')),
        ]),
        vmId: v.intersect([VmIdSchema, v.pipe(v.any(), v.description('The ID of the VM.'))]),
      }),
    ),
    v.description('Represents a VM server location.'),
  ),
  v.metadata({ ref: 'VmServerAddress' }),
)

export type VmServerAddress = v.InferOutput<typeof VmServerAddressSchema>

export const VmNameSchema = v.pipe(v.string(), v.metadata({ ref: 'VmName' }))

export type VmName = v.InferOutput<typeof VmNameSchema>

export const VmManagerNameSchema = v.pipe(v.string(), v.metadata({ ref: 'VmManagerName' }))

export type VmManagerName = v.InferOutput<typeof VmManagerNameSchema>

export const VmManagerTypeSchema = v.pipe(
  v.picklist(['VSPHERE', 'SCVMM', 'HYPERV-MANAGER']),
  v.metadata({ ref: 'VmManagerType' }),
)

export type VmManagerType = v.InferOutput<typeof VmManagerTypeSchema>

export const VmPathSchema = v.pipe(v.string(), v.metadata({ ref: 'VmPath' }))

export type VmPath = v.InferOutput<typeof VmPathSchema>

export const VmServerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vmServerAddress: v.intersect([
          VmServerAddressSchema,
          v.pipe(v.any(), v.description('The VM server location.')),
        ]),
        vmName: v.intersect([VmNameSchema, v.pipe(v.any(), v.description('The name of the VM.'))]),
        vmManagerName: v.intersect([
          VmManagerNameSchema,
          v.pipe(v.any(), v.description('The name of the VM manager.')),
        ]),
        vmManagerType: v.intersect([
          VmManagerTypeSchema,
          v.pipe(v.any(), v.description('The type of VM management product.')),
        ]),
        vmPath: v.intersect([
          VmPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The VM folder path in the vCenter Server virtual machine inventory tree.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a VM server.'),
  ),
  v.metadata({ ref: 'VmServer' }),
)

export type VmServer = v.InferOutput<typeof VmServerSchema>

export const ReplicationJobIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ReplicationJobId' }))

export type ReplicationJobId = v.InferOutput<typeof ReplicationJobIdSchema>

export const ReplicationJobTerminatedSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ReplicationJobTerminated' }),
)

export type ReplicationJobTerminated = v.InferOutput<typeof ReplicationJobTerminatedSchema>

export const ServerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serverId: v.intersect([
          ServerIdSchema,
          v.pipe(v.any(), v.description('The ID of the server.')),
        ]),
        serverType: v.intersect([
          ServerTypeSchema,
          v.pipe(v.any(), v.description('The type of server.')),
        ]),
        vmServer: v.intersect([
          VmServerSchema,
          v.pipe(v.any(), v.description('Information about the VM server.')),
        ]),
        replicationJobId: v.intersect([
          ReplicationJobIdSchema,
          v.pipe(v.any(), v.description('The ID of the replication job.')),
        ]),
        replicationJobTerminated: v.intersect([
          ReplicationJobTerminatedSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the replication job is deleted or failed.'),
          ),
        ]),
      }),
    ),
    v.description('Represents a server.'),
  ),
  v.metadata({ ref: 'Server' }),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const ServerListSchema = v.pipe(v.array(ServerSchema), v.metadata({ ref: 'ServerList' }))

export type ServerList = v.InferOutput<typeof ServerListSchema>

export const ServerGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serverGroupId: v.intersect([
          ServerGroupIdSchema,
          v.pipe(v.any(), v.description('The ID of a server group.')),
        ]),
        name: v.intersect([
          ServerGroupNameSchema,
          v.pipe(v.any(), v.description('The name of a server group.')),
        ]),
        serverList: v.intersect([
          ServerListSchema,
          v.pipe(v.any(), v.description('The servers that belong to a server group.')),
        ]),
      }),
    ),
    v.description('Logical grouping of servers.'),
  ),
  v.metadata({ ref: 'ServerGroup' }),
)

export type ServerGroup = v.InferOutput<typeof ServerGroupSchema>

export const ServerGroupsSchema = v.pipe(
  v.array(ServerGroupSchema),
  v.metadata({ ref: 'ServerGroups' }),
)

export type ServerGroups = v.InferOutput<typeof ServerGroupsSchema>

export const TagKeySchema = v.pipe(v.string(), v.metadata({ ref: 'TagKey' }))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TagValue' }))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The tag key.'))]),
        value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The tag value.'))]),
      }),
    ),
    v.description('Key/value pair that can be assigned to an application.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAppResponseSchema = v.pipe(
  v.partial(
    v.object({
      appSummary: v.intersect([
        AppSummarySchema,
        v.pipe(v.any(), v.description('A summary description of the application.')),
      ]),
      serverGroups: v.intersect([
        ServerGroupsSchema,
        v.pipe(v.any(), v.description('The server groups included in the application.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags associated with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAppResponse' }),
)

export type CreateAppResponse = v.InferOutput<typeof CreateAppResponseSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientToken' }))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CreateAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        AppNameSchema,
        v.pipe(v.any(), v.description('The name of the new application.')),
      ]),
      description: v.intersect([
        AppDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the new application')),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service role in the customer's account to be used by Server Migration Service.",
          ),
        ),
      ]),
      clientToken: v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of application creation.',
          ),
        ),
      ]),
      serverGroups: v.intersect([
        ServerGroupsSchema,
        v.pipe(v.any(), v.description('The server groups to include in the application.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags to be associated with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAppRequest' }),
)

export type CreateAppRequest = v.InferOutput<typeof CreateAppRequestSchema>

export const UnauthorizedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedOperationException' }),
)

export type UnauthorizedOperationException = v.InferOutput<
  typeof UnauthorizedOperationExceptionSchema
>

export const InvalidParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterException' }),
)

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const MissingRequiredParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingRequiredParameterException' }),
)

export type MissingRequiredParameterException = v.InferOutput<
  typeof MissingRequiredParameterExceptionSchema
>

export const InternalErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalError' }))

export type InternalError = v.InferOutput<typeof InternalErrorSchema>

export const OperationNotPermittedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotPermittedException' }),
)

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const CreateReplicationJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      replicationJobId: v.intersect([
        ReplicationJobIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the replication job.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateReplicationJobResponse' }),
)

export type CreateReplicationJobResponse = v.InferOutput<typeof CreateReplicationJobResponseSchema>

export const FrequencySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Frequency' }),
)

export type Frequency = v.InferOutput<typeof FrequencySchema>

export const RunOnceSchema = v.pipe(v.boolean(), v.metadata({ ref: 'RunOnce' }))

export type RunOnce = v.InferOutput<typeof RunOnceSchema>

export const LicenseTypeSchema = v.pipe(
  v.picklist(['AWS', 'BYOL']),
  v.metadata({ ref: 'LicenseType' }),
)

export type LicenseType = v.InferOutput<typeof LicenseTypeSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const NumberOfRecentAmisToKeepSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfRecentAmisToKeep' }),
)

export type NumberOfRecentAmisToKeep = v.InferOutput<typeof NumberOfRecentAmisToKeepSchema>

export const EncryptedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Encrypted' }))

export type Encrypted = v.InferOutput<typeof EncryptedSchema>

export const KmsKeyIdSchema = v.pipe(v.string(), v.metadata({ ref: 'KmsKeyId' }))

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const CreateReplicationJobRequestSchema = v.pipe(
  v.object({
    serverId: v.intersect([
      ServerIdSchema,
      v.pipe(v.any(), v.description('The ID of the server.')),
    ]),
    seedReplicationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The seed replication time.')),
    ]),
    frequency: v.optional(
      v.intersect([
        FrequencySchema,
        v.pipe(v.any(), v.description('The time between consecutive replication runs, in hours.')),
      ]),
    ),
    runOnce: v.optional(
      v.intersect([
        RunOnceSchema,
        v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
      ]),
    ),
    licenseType: v.optional(
      v.intersect([
        LicenseTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The license type to be used for the AMI created by a successful replication run.',
          ),
        ),
      ]),
    ),
    roleName: v.optional(
      v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IAM role to be used by the Server Migration Service.'),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication job.')),
      ]),
    ),
    numberOfRecentAmisToKeep: v.optional(
      v.intersect([
        NumberOfRecentAmisToKeepSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
          ),
        ),
      ]),
    ),
    encrypted: v.optional(
      v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the replication job produces encrypted AMIs.'),
        ),
      ]),
    ),
    kmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateReplicationJobRequest' }),
)

export type CreateReplicationJobRequest = v.InferOutput<typeof CreateReplicationJobRequestSchema>

export const ServerCannotBeReplicatedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServerCannotBeReplicatedException' }),
)

export type ServerCannotBeReplicatedException = v.InferOutput<
  typeof ServerCannotBeReplicatedExceptionSchema
>

export const ReplicationJobAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationJobAlreadyExistsException' }),
)

export type ReplicationJobAlreadyExistsException = v.InferOutput<
  typeof ReplicationJobAlreadyExistsExceptionSchema
>

export const NoConnectorsAvailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoConnectorsAvailableException' }),
)

export type NoConnectorsAvailableException = v.InferOutput<
  typeof NoConnectorsAvailableExceptionSchema
>

export const TemporarilyUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TemporarilyUnavailableException' }),
)

export type TemporarilyUnavailableException = v.InferOutput<
  typeof TemporarilyUnavailableExceptionSchema
>

export const DeleteAppResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppResponse' }),
)

export type DeleteAppResponse = v.InferOutput<typeof DeleteAppResponseSchema>

export const ForceStopAppReplicationSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'ForceStopAppReplication' }),
)

export type ForceStopAppReplication = v.InferOutput<typeof ForceStopAppReplicationSchema>

export const ForceTerminateAppSchema = v.pipe(v.boolean(), v.metadata({ ref: 'ForceTerminateApp' }))

export type ForceTerminateApp = v.InferOutput<typeof ForceTerminateAppSchema>

export const DeleteAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      forceStopAppReplication: v.intersect([
        ForceStopAppReplicationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to stop all replication jobs corresponding to the servers in the application while deleting the application.',
          ),
        ),
      ]),
      forceTerminateApp: v.intersect([
        ForceTerminateAppSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to terminate the stack corresponding to the application while deleting the application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAppRequest' }),
)

export type DeleteAppRequest = v.InferOutput<typeof DeleteAppRequestSchema>

export const DeleteAppLaunchConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppLaunchConfigurationResponse' }),
)

export type DeleteAppLaunchConfigurationResponse = v.InferOutput<
  typeof DeleteAppLaunchConfigurationResponseSchema
>

export const DeleteAppLaunchConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAppLaunchConfigurationRequest' }),
)

export type DeleteAppLaunchConfigurationRequest = v.InferOutput<
  typeof DeleteAppLaunchConfigurationRequestSchema
>

export const DeleteAppReplicationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppReplicationConfigurationResponse' }),
)

export type DeleteAppReplicationConfigurationResponse = v.InferOutput<
  typeof DeleteAppReplicationConfigurationResponseSchema
>

export const DeleteAppReplicationConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteAppReplicationConfigurationRequest' }),
)

export type DeleteAppReplicationConfigurationRequest = v.InferOutput<
  typeof DeleteAppReplicationConfigurationRequestSchema
>

export const DeleteAppValidationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppValidationConfigurationResponse' }),
)

export type DeleteAppValidationConfigurationResponse = v.InferOutput<
  typeof DeleteAppValidationConfigurationResponseSchema
>

export const AppIdWithValidationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^app-[0-9a-f]{17}$/)),
  v.metadata({ ref: 'AppIdWithValidation' }),
)

export type AppIdWithValidation = v.InferOutput<typeof AppIdWithValidationSchema>

export const DeleteAppValidationConfigurationRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([
      AppIdWithValidationSchema,
      v.pipe(v.any(), v.description('The ID of the application.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteAppValidationConfigurationRequest' }),
)

export type DeleteAppValidationConfigurationRequest = v.InferOutput<
  typeof DeleteAppValidationConfigurationRequestSchema
>

export const DeleteReplicationJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteReplicationJobResponse' }),
)

export type DeleteReplicationJobResponse = v.InferOutput<typeof DeleteReplicationJobResponseSchema>

export const DeleteReplicationJobRequestSchema = v.pipe(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication job.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteReplicationJobRequest' }),
)

export type DeleteReplicationJobRequest = v.InferOutput<typeof DeleteReplicationJobRequestSchema>

export const ReplicationJobNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationJobNotFoundException' }),
)

export type ReplicationJobNotFoundException = v.InferOutput<
  typeof ReplicationJobNotFoundExceptionSchema
>

export const DeleteServerCatalogResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServerCatalogResponse' }),
)

export type DeleteServerCatalogResponse = v.InferOutput<typeof DeleteServerCatalogResponseSchema>

export const DeleteServerCatalogRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteServerCatalogRequest' }),
)

export type DeleteServerCatalogRequest = v.InferOutput<typeof DeleteServerCatalogRequestSchema>

export const DisassociateConnectorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateConnectorResponse' }),
)

export type DisassociateConnectorResponse = v.InferOutput<
  typeof DisassociateConnectorResponseSchema
>

export const ConnectorIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ConnectorId' }))

export type ConnectorId = v.InferOutput<typeof ConnectorIdSchema>

export const DisassociateConnectorRequestSchema = v.pipe(
  v.object({
    connectorId: v.intersect([
      ConnectorIdSchema,
      v.pipe(v.any(), v.description('The ID of the connector.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateConnectorRequest' }),
)

export type DisassociateConnectorRequest = v.InferOutput<typeof DisassociateConnectorRequestSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeyNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3KeyName' }),
)

export type S3KeyName = v.InferOutput<typeof S3KeyNameSchema>

export const S3LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.intersect([
          S3BucketNameSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
        ]),
        key: v.intersect([
          S3KeyNameSchema,
          v.pipe(v.any(), v.description('The Amazon S3 bucket key.')),
        ]),
      }),
    ),
    v.description('Location of an Amazon S3 object.'),
  ),
  v.metadata({ ref: 'S3Location' }),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const GenerateChangeSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      s3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The location of the Amazon S3 object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateChangeSetResponse' }),
)

export type GenerateChangeSetResponse = v.InferOutput<typeof GenerateChangeSetResponseSchema>

export const OutputFormatSchema = v.pipe(
  v.picklist(['JSON', 'YAML']),
  v.metadata({ ref: 'OutputFormat' }),
)

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const GenerateChangeSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application associated with the change set.')),
      ]),
      changesetFormat: v.intersect([
        OutputFormatSchema,
        v.pipe(v.any(), v.description('The format for the change set.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateChangeSetRequest' }),
)

export type GenerateChangeSetRequest = v.InferOutput<typeof GenerateChangeSetRequestSchema>

export const GenerateTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      s3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The location of the Amazon S3 object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateTemplateResponse' }),
)

export type GenerateTemplateResponse = v.InferOutput<typeof GenerateTemplateResponseSchema>

export const GenerateTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the application associated with the CloudFormation template.'),
        ),
      ]),
      templateFormat: v.intersect([
        OutputFormatSchema,
        v.pipe(v.any(), v.description('The format for generating the CloudFormation template.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateTemplateRequest' }),
)

export type GenerateTemplateRequest = v.InferOutput<typeof GenerateTemplateRequestSchema>

export const GetAppResponseSchema = v.pipe(
  v.partial(
    v.object({
      appSummary: v.intersect([
        AppSummarySchema,
        v.pipe(v.any(), v.description('Information about the application.')),
      ]),
      serverGroups: v.intersect([
        ServerGroupsSchema,
        v.pipe(v.any(), v.description('The server groups that belong to the application.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags associated with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppResponse' }),
)

export type GetAppResponse = v.InferOutput<typeof GetAppResponseSchema>

export const GetAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppRequest' }),
)

export type GetAppRequest = v.InferOutput<typeof GetAppRequestSchema>

export const AutoLaunchSchema = v.pipe(v.boolean(), v.metadata({ ref: 'AutoLaunch' }))

export type AutoLaunch = v.InferOutput<typeof AutoLaunchSchema>

export const LaunchOrderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LaunchOrder' }),
)

export type LaunchOrder = v.InferOutput<typeof LaunchOrderSchema>

export const LogicalIdSchema = v.pipe(v.string(), v.metadata({ ref: 'LogicalId' }))

export type LogicalId = v.InferOutput<typeof LogicalIdSchema>

export const VPCSchema = v.pipe(v.string(), v.metadata({ ref: 'VPC' }))

export type VPC = v.InferOutput<typeof VPCSchema>

export const SubnetSchema = v.pipe(v.string(), v.metadata({ ref: 'Subnet' }))

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SecurityGroupSchema = v.pipe(v.string(), v.metadata({ ref: 'SecurityGroup' }))

export type SecurityGroup = v.InferOutput<typeof SecurityGroupSchema>

export const EC2KeyNameSchema = v.pipe(v.string(), v.metadata({ ref: 'EC2KeyName' }))

export type EC2KeyName = v.InferOutput<typeof EC2KeyNameSchema>

export const UserDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        s3Location: v.intersect([
          S3LocationSchema,
          v.pipe(v.any(), v.description('Amazon S3 location of the user-data script.')),
        ]),
      }),
    ),
    v.description(
      'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
    ),
  ),
  v.metadata({ ref: 'UserData' }),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const InstanceTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceType' }))

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const AssociatePublicIpAddressSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'AssociatePublicIpAddress' }),
)

export type AssociatePublicIpAddress = v.InferOutput<typeof AssociatePublicIpAddressSchema>

export const ScriptTypeSchema = v.pipe(
  v.picklist(['SHELL_SCRIPT', 'POWERSHELL_SCRIPT']),
  v.metadata({ ref: 'ScriptType' }),
)

export type ScriptType = v.InferOutput<typeof ScriptTypeSchema>

export const ServerLaunchConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        server: v.intersect([
          ServerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the server with which the launch configuration is associated.',
            ),
          ),
        ]),
        logicalId: v.intersect([
          LogicalIdSchema,
          v.pipe(
            v.any(),
            v.description('The logical ID of the server in the CloudFormation template.'),
          ),
        ]),
        vpc: v.intersect([
          VPCSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the VPC into which the server should be launched.'),
          ),
        ]),
        subnet: v.intersect([
          SubnetSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the subnet the server should be launched into.'),
          ),
        ]),
        securityGroup: v.intersect([
          SecurityGroupSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the security group that applies to the launched server.'),
          ),
        ]),
        ec2KeyName: v.intersect([
          EC2KeyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon EC2 SSH key to be used for connecting to the launched server.',
            ),
          ),
        ]),
        userData: v.intersect([
          UserDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Location of the user-data script to be executed when launching the server.',
            ),
          ),
        ]),
        instanceType: v.intersect([
          InstanceTypeSchema,
          v.pipe(v.any(), v.description('The instance type to use when launching the server.')),
        ]),
        associatePublicIpAddress: v.intersect([
          AssociatePublicIpAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether a publicly accessible IP address is created when launching the server.',
            ),
          ),
        ]),
        iamInstanceProfileName: v.intersect([
          RoleNameSchema,
          v.pipe(v.any(), v.description('The name of the IAM instance profile.')),
        ]),
        configureScript: S3LocationSchema,
        configureScriptType: v.intersect([
          ScriptTypeSchema,
          v.pipe(v.any(), v.description('The type of configuration script.')),
        ]),
      }),
    ),
    v.description('Launch configuration for a server.'),
  ),
  v.metadata({ ref: 'ServerLaunchConfiguration' }),
)

export type ServerLaunchConfiguration = v.InferOutput<typeof ServerLaunchConfigurationSchema>

export const ServerLaunchConfigurationsSchema = v.pipe(
  v.array(ServerLaunchConfigurationSchema),
  v.metadata({ ref: 'ServerLaunchConfigurations' }),
)

export type ServerLaunchConfigurations = v.InferOutput<typeof ServerLaunchConfigurationsSchema>

export const ServerGroupLaunchConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serverGroupId: v.intersect([
          ServerGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the server group with which the launch configuration is associated.',
            ),
          ),
        ]),
        launchOrder: v.intersect([
          LaunchOrderSchema,
          v.pipe(v.any(), v.description('The launch order of servers in the server group.')),
        ]),
        serverLaunchConfigurations: v.intersect([
          ServerLaunchConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description('The launch configuration for servers in the server group.'),
          ),
        ]),
      }),
    ),
    v.description('Launch configuration for a server group.'),
  ),
  v.metadata({ ref: 'ServerGroupLaunchConfiguration' }),
)

export type ServerGroupLaunchConfiguration = v.InferOutput<
  typeof ServerGroupLaunchConfigurationSchema
>

export const ServerGroupLaunchConfigurationsSchema = v.pipe(
  v.array(ServerGroupLaunchConfigurationSchema),
  v.metadata({ ref: 'ServerGroupLaunchConfigurations' }),
)

export type ServerGroupLaunchConfigurations = v.InferOutput<
  typeof ServerGroupLaunchConfigurationsSchema
>

export const GetAppLaunchConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service role in the customer's account that CloudFormation uses to launch the application.",
          ),
        ),
      ]),
      autoLaunch: v.intersect([
        AutoLaunchSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the application is configured to launch automatically after replication is complete.',
          ),
        ),
      ]),
      serverGroupLaunchConfigurations: v.intersect([
        ServerGroupLaunchConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The launch configurations for server groups in this application.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppLaunchConfigurationResponse' }),
)

export type GetAppLaunchConfigurationResponse = v.InferOutput<
  typeof GetAppLaunchConfigurationResponseSchema
>

export const GetAppLaunchConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppLaunchConfigurationRequest' }),
)

export type GetAppLaunchConfigurationRequest = v.InferOutput<
  typeof GetAppLaunchConfigurationRequestSchema
>

export const ServerReplicationParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        seedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The seed time for creating a replication job for the server.'),
          ),
        ]),
        frequency: v.intersect([
          FrequencySchema,
          v.pipe(
            v.any(),
            v.description('The frequency of creating replication jobs for the server.'),
          ),
        ]),
        runOnce: v.intersect([
          RunOnceSchema,
          v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
        ]),
        licenseType: v.intersect([
          LicenseTypeSchema,
          v.pipe(
            v.any(),
            v.description('The license type for creating a replication job for the server.'),
          ),
        ]),
        numberOfRecentAmisToKeep: v.intersect([
          NumberOfRecentAmisToKeepSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of recent AMIs to keep when creating a replication job for this server.',
            ),
          ),
        ]),
        encrypted: v.intersect([
          EncryptedSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the replication job produces encrypted AMIs.'),
          ),
        ]),
        kmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('The replication parameters for replicating a server.'),
  ),
  v.metadata({ ref: 'ServerReplicationParameters' }),
)

export type ServerReplicationParameters = v.InferOutput<typeof ServerReplicationParametersSchema>

export const ServerReplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        server: v.intersect([
          ServerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the server with which this replication configuration is associated.',
            ),
          ),
        ]),
        serverReplicationParameters: v.intersect([
          ServerReplicationParametersSchema,
          v.pipe(v.any(), v.description('The parameters for replicating the server.')),
        ]),
      }),
    ),
    v.description('Replication configuration of a server.'),
  ),
  v.metadata({ ref: 'ServerReplicationConfiguration' }),
)

export type ServerReplicationConfiguration = v.InferOutput<
  typeof ServerReplicationConfigurationSchema
>

export const ServerReplicationConfigurationsSchema = v.pipe(
  v.array(ServerReplicationConfigurationSchema),
  v.metadata({ ref: 'ServerReplicationConfigurations' }),
)

export type ServerReplicationConfigurations = v.InferOutput<
  typeof ServerReplicationConfigurationsSchema
>

export const ServerGroupReplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serverGroupId: v.intersect([
          ServerGroupIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the server group with which this replication configuration is associated.',
            ),
          ),
        ]),
        serverReplicationConfigurations: v.intersect([
          ServerReplicationConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description('The replication configuration for servers in the server group.'),
          ),
        ]),
      }),
    ),
    v.description('Replication configuration for a server group.'),
  ),
  v.metadata({ ref: 'ServerGroupReplicationConfiguration' }),
)

export type ServerGroupReplicationConfiguration = v.InferOutput<
  typeof ServerGroupReplicationConfigurationSchema
>

export const ServerGroupReplicationConfigurationsSchema = v.pipe(
  v.array(ServerGroupReplicationConfigurationSchema),
  v.metadata({ ref: 'ServerGroupReplicationConfigurations' }),
)

export type ServerGroupReplicationConfigurations = v.InferOutput<
  typeof ServerGroupReplicationConfigurationsSchema
>

export const GetAppReplicationConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      serverGroupReplicationConfigurations: v.intersect([
        ServerGroupReplicationConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The replication configurations associated with server groups in this application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppReplicationConfigurationResponse' }),
)

export type GetAppReplicationConfigurationResponse = v.InferOutput<
  typeof GetAppReplicationConfigurationResponseSchema
>

export const GetAppReplicationConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppReplicationConfigurationRequest' }),
)

export type GetAppReplicationConfigurationRequest = v.InferOutput<
  typeof GetAppReplicationConfigurationRequestSchema
>

export const ValidationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^val-[0-9a-f]{17}$/)),
  v.metadata({ ref: 'ValidationId' }),
)

export type ValidationId = v.InferOutput<typeof ValidationIdSchema>

export const NonEmptyStringWithMaxLen255Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\S]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'NonEmptyStringWithMaxLen255' }),
)

export type NonEmptyStringWithMaxLen255 = v.InferOutput<typeof NonEmptyStringWithMaxLen255Schema>

export const AppValidationStrategySchema = v.pipe(
  v.literal('SSM'),
  v.metadata({ ref: 'AppValidationStrategy' }),
)

export type AppValidationStrategy = v.InferOutput<typeof AppValidationStrategySchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ s3Location: S3LocationSchema })),
    v.description('Contains the location of a validation script.'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const InstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)),
  v.metadata({ ref: 'InstanceId' }),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const CommandSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64000)),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const ExecutionTimeoutSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(28800)),
  v.metadata({ ref: 'ExecutionTimeoutSeconds' }),
)

export type ExecutionTimeoutSeconds = v.InferOutput<typeof ExecutionTimeoutSecondsSchema>

export const BucketNameSchema = v.pipe(v.string(), v.metadata({ ref: 'BucketName' }))

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const SSMValidationParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          SourceSchema,
          v.pipe(v.any(), v.description('The location of the validation script.')),
        ]),
        instanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the instance. The instance must have the following tag: UserForSMSApplicationValidation=true.',
            ),
          ),
        ]),
        scriptType: v.intersect([
          ScriptTypeSchema,
          v.pipe(v.any(), v.description('The type of validation script.')),
        ]),
        command: v.intersect([
          CommandSchema,
          v.pipe(v.any(), v.description('The command to run the validation script.')),
        ]),
        executionTimeoutSeconds: v.intersect([
          ExecutionTimeoutSecondsSchema,
          v.pipe(v.any(), v.description('The timeout interval, in seconds.')),
        ]),
        outputS3BucketName: v.intersect([
          BucketNameSchema,
          v.pipe(v.any(), v.description('The name of the S3 bucket for output.')),
        ]),
      }),
    ),
    v.description('Contains validation parameters.'),
  ),
  v.metadata({ ref: 'SSMValidationParameters' }),
)

export type SSMValidationParameters = v.InferOutput<typeof SSMValidationParametersSchema>

export const AppValidationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validationId: v.intersect([
          ValidationIdSchema,
          v.pipe(v.any(), v.description('The ID of the validation.')),
        ]),
        name: v.intersect([
          NonEmptyStringWithMaxLen255Schema,
          v.pipe(v.any(), v.description('The name of the configuration.')),
        ]),
        appValidationStrategy: v.intersect([
          AppValidationStrategySchema,
          v.pipe(v.any(), v.description('The validation strategy.')),
        ]),
        ssmValidationParameters: v.intersect([
          SSMValidationParametersSchema,
          v.pipe(v.any(), v.description('The validation parameters.')),
        ]),
      }),
    ),
    v.description('Configuration for validating an application.'),
  ),
  v.metadata({ ref: 'AppValidationConfiguration' }),
)

export type AppValidationConfiguration = v.InferOutput<typeof AppValidationConfigurationSchema>

export const AppValidationConfigurationsSchema = v.pipe(
  v.array(AppValidationConfigurationSchema),
  v.metadata({ ref: 'AppValidationConfigurations' }),
)

export type AppValidationConfigurations = v.InferOutput<typeof AppValidationConfigurationsSchema>

export const ServerValidationStrategySchema = v.pipe(
  v.literal('USERDATA'),
  v.metadata({ ref: 'ServerValidationStrategy' }),
)

export type ServerValidationStrategy = v.InferOutput<typeof ServerValidationStrategySchema>

export const UserDataValidationParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          SourceSchema,
          v.pipe(v.any(), v.description('The location of the validation script.')),
        ]),
        scriptType: v.intersect([
          ScriptTypeSchema,
          v.pipe(v.any(), v.description('The type of validation script.')),
        ]),
      }),
    ),
    v.description('Contains validation parameters.'),
  ),
  v.metadata({ ref: 'UserDataValidationParameters' }),
)

export type UserDataValidationParameters = v.InferOutput<typeof UserDataValidationParametersSchema>

export const ServerValidationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        server: ServerSchema,
        validationId: v.intersect([
          ValidationIdSchema,
          v.pipe(v.any(), v.description('The ID of the validation.')),
        ]),
        name: v.intersect([
          NonEmptyStringWithMaxLen255Schema,
          v.pipe(v.any(), v.description('The name of the configuration.')),
        ]),
        serverValidationStrategy: v.intersect([
          ServerValidationStrategySchema,
          v.pipe(v.any(), v.description('The validation strategy.')),
        ]),
        userDataValidationParameters: v.intersect([
          UserDataValidationParametersSchema,
          v.pipe(v.any(), v.description('The validation parameters.')),
        ]),
      }),
    ),
    v.description('Configuration for validating an instance.'),
  ),
  v.metadata({ ref: 'ServerValidationConfiguration' }),
)

export type ServerValidationConfiguration = v.InferOutput<
  typeof ServerValidationConfigurationSchema
>

export const ServerValidationConfigurationsSchema = v.pipe(
  v.array(ServerValidationConfigurationSchema),
  v.metadata({ ref: 'ServerValidationConfigurations' }),
)

export type ServerValidationConfigurations = v.InferOutput<
  typeof ServerValidationConfigurationsSchema
>

export const ServerGroupValidationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        serverGroupId: v.intersect([
          ServerGroupIdSchema,
          v.pipe(v.any(), v.description('The ID of the server group.')),
        ]),
        serverValidationConfigurations: v.intersect([
          ServerValidationConfigurationsSchema,
          v.pipe(v.any(), v.description('The validation configuration.')),
        ]),
      }),
    ),
    v.description('Configuration for validating an instance.'),
  ),
  v.metadata({ ref: 'ServerGroupValidationConfiguration' }),
)

export type ServerGroupValidationConfiguration = v.InferOutput<
  typeof ServerGroupValidationConfigurationSchema
>

export const ServerGroupValidationConfigurationsSchema = v.pipe(
  v.array(ServerGroupValidationConfigurationSchema),
  v.metadata({ ref: 'ServerGroupValidationConfigurations' }),
)

export type ServerGroupValidationConfigurations = v.InferOutput<
  typeof ServerGroupValidationConfigurationsSchema
>

export const GetAppValidationConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      appValidationConfigurations: v.intersect([
        AppValidationConfigurationsSchema,
        v.pipe(v.any(), v.description('The configuration for application validation.')),
      ]),
      serverGroupValidationConfigurations: v.intersect([
        ServerGroupValidationConfigurationsSchema,
        v.pipe(v.any(), v.description('The configuration for instance validation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppValidationConfigurationResponse' }),
)

export type GetAppValidationConfigurationResponse = v.InferOutput<
  typeof GetAppValidationConfigurationResponseSchema
>

export const GetAppValidationConfigurationRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([
      AppIdWithValidationSchema,
      v.pipe(v.any(), v.description('The ID of the application.')),
    ]),
  }),
  v.metadata({ ref: 'GetAppValidationConfigurationRequest' }),
)

export type GetAppValidationConfigurationRequest = v.InferOutput<
  typeof GetAppValidationConfigurationRequestSchema
>

export const ValidationStatusSchema = v.pipe(
  v.picklist(['READY_FOR_VALIDATION', 'PENDING', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'ValidationStatus' }),
)

export type ValidationStatus = v.InferOutput<typeof ValidationStatusSchema>

export const ValidationStatusMessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2500)),
  v.metadata({ ref: 'ValidationStatusMessage' }),
)

export type ValidationStatusMessage = v.InferOutput<typeof ValidationStatusMessageSchema>

export const SSMOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ s3Location: S3LocationSchema })),
    v.description('Contains the location of validation output.'),
  ),
  v.metadata({ ref: 'SSMOutput' }),
)

export type SSMOutput = v.InferOutput<typeof SSMOutputSchema>

export const AppValidationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ssmOutput: v.intersect([
          SSMOutputSchema,
          v.pipe(v.any(), v.description('Output from using SSM to validate the application.')),
        ]),
      }),
    ),
    v.description('Output from validating an application.'),
  ),
  v.metadata({ ref: 'AppValidationOutput' }),
)

export type AppValidationOutput = v.InferOutput<typeof AppValidationOutputSchema>

export const ServerValidationOutputSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ server: ServerSchema })),
    v.description('Contains output from validating an instance.'),
  ),
  v.metadata({ ref: 'ServerValidationOutput' }),
)

export type ServerValidationOutput = v.InferOutput<typeof ServerValidationOutputSchema>

export const ValidationOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validationId: v.intersect([
          ValidationIdSchema,
          v.pipe(v.any(), v.description('The ID of the validation.')),
        ]),
        name: v.intersect([
          NonEmptyStringWithMaxLen255Schema,
          v.pipe(v.any(), v.description('The name of the validation.')),
        ]),
        status: v.intersect([
          ValidationStatusSchema,
          v.pipe(v.any(), v.description('The status of the validation.')),
        ]),
        statusMessage: v.intersect([
          ValidationStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message.')),
        ]),
        latestValidationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The latest time that the validation was performed.')),
        ]),
        appValidationOutput: v.intersect([
          AppValidationOutputSchema,
          v.pipe(v.any(), v.description('The output from validating an application.')),
        ]),
        serverValidationOutput: v.intersect([
          ServerValidationOutputSchema,
          v.pipe(v.any(), v.description('The output from validation an instance.')),
        ]),
      }),
    ),
    v.description('Contains validation output.'),
  ),
  v.metadata({ ref: 'ValidationOutput' }),
)

export type ValidationOutput = v.InferOutput<typeof ValidationOutputSchema>

export const ValidationOutputListSchema = v.pipe(
  v.array(ValidationOutputSchema),
  v.metadata({ ref: 'ValidationOutputList' }),
)

export type ValidationOutputList = v.InferOutput<typeof ValidationOutputListSchema>

export const GetAppValidationOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      validationOutputList: v.intersect([
        ValidationOutputListSchema,
        v.pipe(v.any(), v.description('The validation output.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAppValidationOutputResponse' }),
)

export type GetAppValidationOutputResponse = v.InferOutput<
  typeof GetAppValidationOutputResponseSchema
>

export const GetAppValidationOutputRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([
      AppIdWithValidationSchema,
      v.pipe(v.any(), v.description('The ID of the application.')),
    ]),
  }),
  v.metadata({ ref: 'GetAppValidationOutputRequest' }),
)

export type GetAppValidationOutputRequest = v.InferOutput<
  typeof GetAppValidationOutputRequestSchema
>

export const ConnectorVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'ConnectorVersion' }))

export type ConnectorVersion = v.InferOutput<typeof ConnectorVersionSchema>

export const ConnectorStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'UNHEALTHY']),
  v.metadata({ ref: 'ConnectorStatus' }),
)

export type ConnectorStatus = v.InferOutput<typeof ConnectorStatusSchema>

export const ConnectorCapabilitySchema = v.pipe(
  v.picklist(['VSPHERE', 'SCVMM', 'HYPERV-MANAGER', 'SNAPSHOT_BATCHING', 'SMS_OPTIMIZED']),
  v.metadata({ ref: 'ConnectorCapability' }),
)

export type ConnectorCapability = v.InferOutput<typeof ConnectorCapabilitySchema>

export const ConnectorCapabilityListSchema = v.pipe(
  v.array(ConnectorCapabilitySchema),
  v.metadata({ ref: 'ConnectorCapabilityList' }),
)

export type ConnectorCapabilityList = v.InferOutput<typeof ConnectorCapabilityListSchema>

export const IpAddressSchema = v.pipe(v.string(), v.metadata({ ref: 'IpAddress' }))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const MacAddressSchema = v.pipe(v.string(), v.metadata({ ref: 'MacAddress' }))

export type MacAddress = v.InferOutput<typeof MacAddressSchema>

export const ConnectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        connectorId: v.intersect([
          ConnectorIdSchema,
          v.pipe(v.any(), v.description('The ID of the connector.')),
        ]),
        version: v.intersect([
          ConnectorVersionSchema,
          v.pipe(v.any(), v.description('The connector version.')),
        ]),
        status: v.intersect([
          ConnectorStatusSchema,
          v.pipe(v.any(), v.description('The status of the connector.')),
        ]),
        capabilityList: v.intersect([
          ConnectorCapabilityListSchema,
          v.pipe(v.any(), v.description('The capabilities of the connector.')),
        ]),
        vmManagerName: v.intersect([
          VmManagerNameSchema,
          v.pipe(v.any(), v.description('The name of the VM manager.')),
        ]),
        vmManagerType: v.intersect([
          VmManagerTypeSchema,
          v.pipe(v.any(), v.description('The VM management product.')),
        ]),
        vmManagerId: v.intersect([
          VmManagerIdSchema,
          v.pipe(v.any(), v.description('The ID of the VM manager.')),
        ]),
        ipAddress: v.intersect([
          IpAddressSchema,
          v.pipe(v.any(), v.description('The IP address of the connector.')),
        ]),
        macAddress: v.intersect([
          MacAddressSchema,
          v.pipe(v.any(), v.description('The MAC address of the connector.')),
        ]),
        associatedOn: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the connector was associated.')),
        ]),
      }),
    ),
    v.description('Represents a connector.'),
  ),
  v.metadata({ ref: 'Connector' }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ConnectorListSchema = v.pipe(
  v.array(ConnectorSchema),
  v.metadata({ ref: 'ConnectorList' }),
)

export type ConnectorList = v.InferOutput<typeof ConnectorListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const GetConnectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      connectorList: v.intersect([
        ConnectorListSchema,
        v.pipe(v.any(), v.description('Information about the registered connectors.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectorsResponse' }),
)

export type GetConnectorsResponse = v.InferOutput<typeof GetConnectorsResponseSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetConnectorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectorsRequest' }),
)

export type GetConnectorsRequest = v.InferOutput<typeof GetConnectorsRequestSchema>

export const AmiIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AmiId' }))

export type AmiId = v.InferOutput<typeof AmiIdSchema>

export const ReplicationJobStateSchema = v.pipe(
  v.picklist([
    'PENDING',
    'ACTIVE',
    'FAILED',
    'DELETING',
    'DELETED',
    'COMPLETED',
    'PAUSED_ON_FAILURE',
    'FAILING',
  ]),
  v.metadata({ ref: 'ReplicationJobState' }),
)

export type ReplicationJobState = v.InferOutput<typeof ReplicationJobStateSchema>

export const ReplicationJobStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicationJobStatusMessage' }),
)

export type ReplicationJobStatusMessage = v.InferOutput<typeof ReplicationJobStatusMessageSchema>

export const ReplicationRunIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ReplicationRunId' }))

export type ReplicationRunId = v.InferOutput<typeof ReplicationRunIdSchema>

export const ReplicationRunStateSchema = v.pipe(
  v.picklist(['PENDING', 'MISSED', 'ACTIVE', 'FAILED', 'COMPLETED', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'ReplicationRunState' }),
)

export type ReplicationRunState = v.InferOutput<typeof ReplicationRunStateSchema>

export const ReplicationRunTypeSchema = v.pipe(
  v.picklist(['ON_DEMAND', 'AUTOMATIC']),
  v.metadata({ ref: 'ReplicationRunType' }),
)

export type ReplicationRunType = v.InferOutput<typeof ReplicationRunTypeSchema>

export const ReplicationRunStageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicationRunStage' }),
)

export type ReplicationRunStage = v.InferOutput<typeof ReplicationRunStageSchema>

export const ReplicationRunStageProgressSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicationRunStageProgress' }),
)

export type ReplicationRunStageProgress = v.InferOutput<typeof ReplicationRunStageProgressSchema>

export const ReplicationRunStageDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stage: v.intersect([
          ReplicationRunStageSchema,
          v.pipe(v.any(), v.description('The current stage of a replication run.')),
        ]),
        stageProgress: v.intersect([
          ReplicationRunStageProgressSchema,
          v.pipe(v.any(), v.description('The progress of the current stage of a replication run.')),
        ]),
      }),
    ),
    v.description('Details of the current stage of a replication run.'),
  ),
  v.metadata({ ref: 'ReplicationRunStageDetails' }),
)

export type ReplicationRunStageDetails = v.InferOutput<typeof ReplicationRunStageDetailsSchema>

export const ReplicationRunStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReplicationRunStatusMessage' }),
)

export type ReplicationRunStatusMessage = v.InferOutput<typeof ReplicationRunStatusMessageSchema>

export const ReplicationRunSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        replicationRunId: v.intersect([
          ReplicationRunIdSchema,
          v.pipe(v.any(), v.description('The ID of the replication run.')),
        ]),
        state: v.intersect([
          ReplicationRunStateSchema,
          v.pipe(v.any(), v.description('The state of the replication run.')),
        ]),
        type: v.intersect([
          ReplicationRunTypeSchema,
          v.pipe(v.any(), v.description('The type of replication run.')),
        ]),
        stageDetails: v.intersect([
          ReplicationRunStageDetailsSchema,
          v.pipe(v.any(), v.description('Details about the current stage of the replication run.')),
        ]),
        statusMessage: v.intersect([
          ReplicationRunStatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The description of the current status of the replication job.'),
          ),
        ]),
        amiId: v.intersect([
          AmiIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Amazon Machine Image (AMI) from the replication run.'),
          ),
        ]),
        scheduledStartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The start time of the next replication run.')),
        ]),
        completedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The completion time of the last replication run.')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the replication run.')),
        ]),
        encrypted: v.intersect([
          EncryptedSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the replication run should produce an encrypted AMI.'),
          ),
        ]),
        kmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents a replication run.'),
  ),
  v.metadata({ ref: 'ReplicationRun' }),
)

export type ReplicationRun = v.InferOutput<typeof ReplicationRunSchema>

export const ReplicationRunListSchema = v.pipe(
  v.array(ReplicationRunSchema),
  v.metadata({ ref: 'ReplicationRunList' }),
)

export type ReplicationRunList = v.InferOutput<typeof ReplicationRunListSchema>

export const ReplicationJobSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        replicationJobId: v.intersect([
          ReplicationJobIdSchema,
          v.pipe(v.any(), v.description('The ID of the replication job.')),
        ]),
        serverId: v.intersect([
          ServerIdSchema,
          v.pipe(v.any(), v.description('The ID of the server.')),
        ]),
        serverType: v.intersect([
          ServerTypeSchema,
          v.pipe(v.any(), v.description('The type of server.')),
        ]),
        vmServer: v.intersect([
          VmServerSchema,
          v.pipe(v.any(), v.description('Information about the VM server.')),
        ]),
        seedReplicationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The seed replication time.')),
        ]),
        frequency: v.intersect([
          FrequencySchema,
          v.pipe(
            v.any(),
            v.description('The time between consecutive replication runs, in hours.'),
          ),
        ]),
        runOnce: v.intersect([
          RunOnceSchema,
          v.pipe(v.any(), v.description('Indicates whether to run the replication job one time.')),
        ]),
        nextReplicationRunStartTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The start time of the next replication run.')),
        ]),
        licenseType: v.intersect([
          LicenseTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The license type to be used for the AMI created by a successful replication run.',
            ),
          ),
        ]),
        roleName: v.intersect([
          RoleNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the IAM role to be used by Server Migration Service.'),
          ),
        ]),
        latestAmiId: v.intersect([
          AmiIdSchema,
          v.pipe(v.any(), v.description('The ID of the latest Amazon Machine Image (AMI).')),
        ]),
        state: v.intersect([
          ReplicationJobStateSchema,
          v.pipe(v.any(), v.description('The state of the replication job.')),
        ]),
        statusMessage: v.intersect([
          ReplicationJobStatusMessageSchema,
          v.pipe(
            v.any(),
            v.description('The description of the current status of the replication job.'),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the replication job.')),
        ]),
        numberOfRecentAmisToKeep: v.intersect([
          NumberOfRecentAmisToKeepSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of recent AMIs to keep in the customer's account for a replication job. By default, the value is set to zero, meaning that all AMIs are kept.",
            ),
          ),
        ]),
        encrypted: v.intersect([
          EncryptedSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the replication job should produce encrypted AMIs.'),
          ),
        ]),
        kmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following: </p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
            ),
          ),
        ]),
        replicationRunList: v.intersect([
          ReplicationRunListSchema,
          v.pipe(v.any(), v.description('Information about the replication runs.')),
        ]),
      }),
    ),
    v.description('Represents a replication job.'),
  ),
  v.metadata({ ref: 'ReplicationJob' }),
)

export type ReplicationJob = v.InferOutput<typeof ReplicationJobSchema>

export const ReplicationJobListSchema = v.pipe(
  v.array(ReplicationJobSchema),
  v.metadata({ ref: 'ReplicationJobList' }),
)

export type ReplicationJobList = v.InferOutput<typeof ReplicationJobListSchema>

export const GetReplicationJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      replicationJobList: v.intersect([
        ReplicationJobListSchema,
        v.pipe(v.any(), v.description('Information about the replication jobs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetReplicationJobsResponse' }),
)

export type GetReplicationJobsResponse = v.InferOutput<typeof GetReplicationJobsResponseSchema>

export const GetReplicationJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      replicationJobId: v.intersect([
        ReplicationJobIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication job.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetReplicationJobsRequest' }),
)

export type GetReplicationJobsRequest = v.InferOutput<typeof GetReplicationJobsRequestSchema>

export const GetReplicationRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      replicationJob: v.intersect([
        ReplicationJobSchema,
        v.pipe(v.any(), v.description('Information about the replication job.')),
      ]),
      replicationRunList: v.intersect([
        ReplicationRunListSchema,
        v.pipe(v.any(), v.description('Information about the replication runs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetReplicationRunsResponse' }),
)

export type GetReplicationRunsResponse = v.InferOutput<typeof GetReplicationRunsResponseSchema>

export const GetReplicationRunsRequestSchema = v.pipe(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication job.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetReplicationRunsRequest' }),
)

export type GetReplicationRunsRequest = v.InferOutput<typeof GetReplicationRunsRequestSchema>

export const ServerCatalogStatusSchema = v.pipe(
  v.picklist(['NOT_IMPORTED', 'IMPORTING', 'AVAILABLE', 'DELETED', 'EXPIRED']),
  v.metadata({ ref: 'ServerCatalogStatus' }),
)

export type ServerCatalogStatus = v.InferOutput<typeof ServerCatalogStatusSchema>

export const GetServersResponseSchema = v.pipe(
  v.partial(
    v.object({
      lastModifiedOn: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the server was last modified.')),
      ]),
      serverCatalogStatus: v.intersect([
        ServerCatalogStatusSchema,
        v.pipe(v.any(), v.description('The status of the server catalog.')),
      ]),
      serverList: v.intersect([
        ServerListSchema,
        v.pipe(v.any(), v.description('Information about the servers.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServersResponse' }),
)

export type GetServersResponse = v.InferOutput<typeof GetServersResponseSchema>

export const VmServerAddressListSchema = v.pipe(
  v.array(VmServerAddressSchema),
  v.metadata({ ref: 'VmServerAddressList' }),
)

export type VmServerAddressList = v.InferOutput<typeof VmServerAddressListSchema>

export const GetServersRequestSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
          ),
        ),
      ]),
      vmServerAddressList: v.intersect([
        VmServerAddressListSchema,
        v.pipe(v.any(), v.description('The server addresses.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetServersRequest' }),
)

export type GetServersRequest = v.InferOutput<typeof GetServersRequestSchema>

export const ImportAppCatalogResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ImportAppCatalogResponse' }),
)

export type ImportAppCatalogResponse = v.InferOutput<typeof ImportAppCatalogResponseSchema>

export const ImportAppCatalogRequestSchema = v.pipe(
  v.partial(
    v.object({
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the service role. If you omit this parameter, we create a service-linked role for Migration Hub in your account. Otherwise, the role that you provide must have the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/new-customer-setup.html#sms-managed">policy and trust policy</a> described in the <i>Migration Hub User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportAppCatalogRequest' }),
)

export type ImportAppCatalogRequest = v.InferOutput<typeof ImportAppCatalogRequestSchema>

export const ImportServerCatalogResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ImportServerCatalogResponse' }),
)

export type ImportServerCatalogResponse = v.InferOutput<typeof ImportServerCatalogResponseSchema>

export const ImportServerCatalogRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ImportServerCatalogRequest' }),
)

export type ImportServerCatalogRequest = v.InferOutput<typeof ImportServerCatalogRequestSchema>

export const LaunchAppResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'LaunchAppResponse' }),
)

export type LaunchAppResponse = v.InferOutput<typeof LaunchAppResponseSchema>

export const LaunchAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'LaunchAppRequest' }),
)

export type LaunchAppRequest = v.InferOutput<typeof LaunchAppRequestSchema>

export const AppsSchema = v.pipe(v.array(AppSummarySchema), v.metadata({ ref: 'Apps' }))

export type Apps = v.InferOutput<typeof AppsSchema>

export const ListAppsResponseSchema = v.pipe(
  v.partial(
    v.object({
      apps: v.intersect([AppsSchema, v.pipe(v.any(), v.description('The application summaries.'))]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAppsResponse' }),
)

export type ListAppsResponse = v.InferOutput<typeof ListAppsResponseSchema>

export const AppIdsSchema = v.pipe(v.array(AppIdSchema), v.metadata({ ref: 'AppIds' }))

export type AppIds = v.InferOutput<typeof AppIdsSchema>

export const ListAppsRequestSchema = v.pipe(
  v.partial(
    v.object({
      appIds: v.intersect([
        AppIdsSchema,
        v.pipe(v.any(), v.description('The unique application IDs.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. The default value is 100. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAppsRequest' }),
)

export type ListAppsRequest = v.InferOutput<typeof ListAppsRequestSchema>

export const NotifyAppValidationOutputResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'NotifyAppValidationOutputResponse' }),
)

export type NotifyAppValidationOutputResponse = v.InferOutput<
  typeof NotifyAppValidationOutputResponseSchema
>

export const NotificationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        validationId: v.intersect([
          ValidationIdSchema,
          v.pipe(v.any(), v.description('The ID of the validation.')),
        ]),
        status: v.intersect([
          ValidationStatusSchema,
          v.pipe(v.any(), v.description('The status of the validation.')),
        ]),
        statusMessage: v.intersect([
          ValidationStatusMessageSchema,
          v.pipe(v.any(), v.description('The status message.')),
        ]),
      }),
    ),
    v.description('Contains the status of validating an application.'),
  ),
  v.metadata({ ref: 'NotificationContext' }),
)

export type NotificationContext = v.InferOutput<typeof NotificationContextSchema>

export const NotifyAppValidationOutputRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([
      AppIdWithValidationSchema,
      v.pipe(v.any(), v.description('The ID of the application.')),
    ]),
    notificationContext: v.optional(
      v.intersect([
        NotificationContextSchema,
        v.pipe(v.any(), v.description('The notification information.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'NotifyAppValidationOutputRequest' }),
)

export type NotifyAppValidationOutputRequest = v.InferOutput<
  typeof NotifyAppValidationOutputRequestSchema
>

export const PutAppLaunchConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutAppLaunchConfigurationResponse' }),
)

export type PutAppLaunchConfigurationResponse = v.InferOutput<
  typeof PutAppLaunchConfigurationResponseSchema
>

export const PutAppLaunchConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of service role in the customer's account that CloudFormation uses to launch the application.",
          ),
        ),
      ]),
      autoLaunch: v.intersect([
        AutoLaunchSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the application is configured to launch automatically after replication is complete.',
          ),
        ),
      ]),
      serverGroupLaunchConfigurations: v.intersect([
        ServerGroupLaunchConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the launch configurations for server groups in the application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAppLaunchConfigurationRequest' }),
)

export type PutAppLaunchConfigurationRequest = v.InferOutput<
  typeof PutAppLaunchConfigurationRequestSchema
>

export const PutAppReplicationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutAppReplicationConfigurationResponse' }),
)

export type PutAppReplicationConfigurationResponse = v.InferOutput<
  typeof PutAppReplicationConfigurationResponseSchema
>

export const PutAppReplicationConfigurationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      serverGroupReplicationConfigurations: v.intersect([
        ServerGroupReplicationConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the replication configurations for server groups in the application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutAppReplicationConfigurationRequest' }),
)

export type PutAppReplicationConfigurationRequest = v.InferOutput<
  typeof PutAppReplicationConfigurationRequestSchema
>

export const PutAppValidationConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutAppValidationConfigurationResponse' }),
)

export type PutAppValidationConfigurationResponse = v.InferOutput<
  typeof PutAppValidationConfigurationResponseSchema
>

export const PutAppValidationConfigurationRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([
      AppIdWithValidationSchema,
      v.pipe(v.any(), v.description('The ID of the application.')),
    ]),
    appValidationConfigurations: v.optional(
      v.intersect([
        AppValidationConfigurationsSchema,
        v.pipe(v.any(), v.description('The configuration for application validation.')),
      ]),
    ),
    serverGroupValidationConfigurations: v.optional(
      v.intersect([
        ServerGroupValidationConfigurationsSchema,
        v.pipe(v.any(), v.description('The configuration for instance validation.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutAppValidationConfigurationRequest' }),
)

export type PutAppValidationConfigurationRequest = v.InferOutput<
  typeof PutAppValidationConfigurationRequestSchema
>

export const StartAppReplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartAppReplicationResponse' }),
)

export type StartAppReplicationResponse = v.InferOutput<typeof StartAppReplicationResponseSchema>

export const StartAppReplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartAppReplicationRequest' }),
)

export type StartAppReplicationRequest = v.InferOutput<typeof StartAppReplicationRequestSchema>

export const StartOnDemandAppReplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartOnDemandAppReplicationResponse' }),
)

export type StartOnDemandAppReplicationResponse = v.InferOutput<
  typeof StartOnDemandAppReplicationResponseSchema
>

export const StartOnDemandAppReplicationRequestSchema = v.pipe(
  v.object({
    appId: v.intersect([AppIdSchema, v.pipe(v.any(), v.description('The ID of the application.'))]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication run.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartOnDemandAppReplicationRequest' }),
)

export type StartOnDemandAppReplicationRequest = v.InferOutput<
  typeof StartOnDemandAppReplicationRequestSchema
>

export const StartOnDemandReplicationRunResponseSchema = v.pipe(
  v.partial(
    v.object({
      replicationRunId: v.intersect([
        ReplicationRunIdSchema,
        v.pipe(v.any(), v.description('The ID of the replication run.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartOnDemandReplicationRunResponse' }),
)

export type StartOnDemandReplicationRunResponse = v.InferOutput<
  typeof StartOnDemandReplicationRunResponseSchema
>

export const StartOnDemandReplicationRunRequestSchema = v.pipe(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication job.')),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication run.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartOnDemandReplicationRunRequest' }),
)

export type StartOnDemandReplicationRunRequest = v.InferOutput<
  typeof StartOnDemandReplicationRunRequestSchema
>

export const ReplicationRunLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplicationRunLimitExceededException' }),
)

export type ReplicationRunLimitExceededException = v.InferOutput<
  typeof ReplicationRunLimitExceededExceptionSchema
>

export const DryRunOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DryRunOperationException' }),
)

export type DryRunOperationException = v.InferOutput<typeof DryRunOperationExceptionSchema>

export const StopAppReplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopAppReplicationResponse' }),
)

export type StopAppReplicationResponse = v.InferOutput<typeof StopAppReplicationResponseSchema>

export const StopAppReplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopAppReplicationRequest' }),
)

export type StopAppReplicationRequest = v.InferOutput<typeof StopAppReplicationRequestSchema>

export const TerminateAppResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TerminateAppResponse' }),
)

export type TerminateAppResponse = v.InferOutput<typeof TerminateAppResponseSchema>

export const TerminateAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TerminateAppRequest' }),
)

export type TerminateAppRequest = v.InferOutput<typeof TerminateAppRequestSchema>

export const UpdateAppResponseSchema = v.pipe(
  v.partial(
    v.object({
      appSummary: v.intersect([
        AppSummarySchema,
        v.pipe(v.any(), v.description('A summary description of the application.')),
      ]),
      serverGroups: v.intersect([
        ServerGroupsSchema,
        v.pipe(v.any(), v.description('The updated server groups in the application.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags associated with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAppResponse' }),
)

export type UpdateAppResponse = v.InferOutput<typeof UpdateAppResponseSchema>

export const UpdateAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description('The ID of the application.')),
      ]),
      name: v.intersect([
        AppNameSchema,
        v.pipe(v.any(), v.description('The new name of the application.')),
      ]),
      description: v.intersect([
        AppDescriptionSchema,
        v.pipe(v.any(), v.description('The new description of the application.')),
      ]),
      roleName: v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the service role in the customer's account used by Server Migration Service.",
          ),
        ),
      ]),
      serverGroups: v.intersect([
        ServerGroupsSchema,
        v.pipe(v.any(), v.description('The server groups in the application to update.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags to associate with the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAppRequest' }),
)

export type UpdateAppRequest = v.InferOutput<typeof UpdateAppRequestSchema>

export const UpdateReplicationJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateReplicationJobResponse' }),
)

export type UpdateReplicationJobResponse = v.InferOutput<typeof UpdateReplicationJobResponseSchema>

export const UpdateReplicationJobRequestSchema = v.pipe(
  v.object({
    replicationJobId: v.intersect([
      ReplicationJobIdSchema,
      v.pipe(v.any(), v.description('The ID of the replication job.')),
    ]),
    frequency: v.optional(
      v.intersect([
        FrequencySchema,
        v.pipe(v.any(), v.description('The time between consecutive replication runs, in hours.')),
      ]),
    ),
    nextReplicationRunStartTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the next replication run.')),
      ]),
    ),
    licenseType: v.optional(
      v.intersect([
        LicenseTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The license type to be used for the AMI created by a successful replication run.',
          ),
        ),
      ]),
    ),
    roleName: v.optional(
      v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IAM role to be used by Server Migration Service.'),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the replication job.')),
      ]),
    ),
    numberOfRecentAmisToKeep: v.optional(
      v.intersect([
        NumberOfRecentAmisToKeepSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
          ),
        ),
      ]),
    ),
    encrypted: v.optional(
      v.intersect([
        EncryptedSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, the replication job produces encrypted AMIs. For more information, <code>KmsKeyId</code>.',
          ),
        ),
      ]),
    ),
    kmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateReplicationJobRequest' }),
)

export type UpdateReplicationJobRequest = v.InferOutput<typeof UpdateReplicationJobRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
