import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AppIdSchema = Type.String({ ref: 'AppId' })

export type AppId = Static<typeof AppIdSchema>

export const ImportedAppIdSchema = Type.String({ ref: 'ImportedAppId' })

export type ImportedAppId = Static<typeof ImportedAppIdSchema>

export const AppNameSchema = Type.String({ ref: 'AppName' })

export type AppName = Static<typeof AppNameSchema>

export const AppDescriptionSchema = Type.String({ ref: 'AppDescription' })

export type AppDescription = Static<typeof AppDescriptionSchema>

export const AppStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'AppStatus' },
)

export type AppStatus = Static<typeof AppStatusSchema>

export const AppStatusMessageSchema = Type.String({ ref: 'AppStatusMessage' })

export type AppStatusMessage = Static<typeof AppStatusMessageSchema>

export const AppReplicationConfigurationStatusSchema = Type.Union(
  [Type.Literal('NOT_CONFIGURED'), Type.Literal('CONFIGURED')],
  { ref: 'AppReplicationConfigurationStatus' },
)

export type AppReplicationConfigurationStatus = Static<
  typeof AppReplicationConfigurationStatusSchema
>

export const AppReplicationStatusSchema = Type.Union(
  [
    Type.Literal('READY_FOR_CONFIGURATION'),
    Type.Literal('CONFIGURATION_IN_PROGRESS'),
    Type.Literal('CONFIGURATION_INVALID'),
    Type.Literal('READY_FOR_REPLICATION'),
    Type.Literal('VALIDATION_IN_PROGRESS'),
    Type.Literal('REPLICATION_PENDING'),
    Type.Literal('REPLICATION_IN_PROGRESS'),
    Type.Literal('REPLICATED'),
    Type.Literal('PARTIALLY_REPLICATED'),
    Type.Literal('DELTA_REPLICATION_IN_PROGRESS'),
    Type.Literal('DELTA_REPLICATED'),
    Type.Literal('DELTA_REPLICATION_FAILED'),
    Type.Literal('REPLICATION_FAILED'),
    Type.Literal('REPLICATION_STOPPING'),
    Type.Literal('REPLICATION_STOP_FAILED'),
    Type.Literal('REPLICATION_STOPPED'),
  ],
  { ref: 'AppReplicationStatus' },
)

export type AppReplicationStatus = Static<typeof AppReplicationStatusSchema>

export const AppReplicationStatusMessageSchema = Type.String({ ref: 'AppReplicationStatusMessage' })

export type AppReplicationStatusMessage = Static<typeof AppReplicationStatusMessageSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AppLaunchConfigurationStatusSchema = Type.Union(
  [Type.Literal('NOT_CONFIGURED'), Type.Literal('CONFIGURED')],
  { ref: 'AppLaunchConfigurationStatus' },
)

export type AppLaunchConfigurationStatus = Static<typeof AppLaunchConfigurationStatusSchema>

export const AppLaunchStatusSchema = Type.Union(
  [
    Type.Literal('READY_FOR_CONFIGURATION'),
    Type.Literal('CONFIGURATION_IN_PROGRESS'),
    Type.Literal('CONFIGURATION_INVALID'),
    Type.Literal('READY_FOR_LAUNCH'),
    Type.Literal('VALIDATION_IN_PROGRESS'),
    Type.Literal('LAUNCH_PENDING'),
    Type.Literal('LAUNCH_IN_PROGRESS'),
    Type.Literal('LAUNCHED'),
    Type.Literal('PARTIALLY_LAUNCHED'),
    Type.Literal('DELTA_LAUNCH_IN_PROGRESS'),
    Type.Literal('DELTA_LAUNCH_FAILED'),
    Type.Literal('LAUNCH_FAILED'),
    Type.Literal('TERMINATE_IN_PROGRESS'),
    Type.Literal('TERMINATE_FAILED'),
    Type.Literal('TERMINATED'),
  ],
  { ref: 'AppLaunchStatus' },
)

export type AppLaunchStatus = Static<typeof AppLaunchStatusSchema>

export const AppLaunchStatusMessageSchema = Type.String({ ref: 'AppLaunchStatusMessage' })

export type AppLaunchStatusMessage = Static<typeof AppLaunchStatusMessageSchema>

export const StackNameSchema = Type.String({ ref: 'StackName' })

export type StackName = Static<typeof StackNameSchema>

export const StackIdSchema = Type.String({ ref: 'StackId' })

export type StackId = Static<typeof StackIdSchema>

export const LaunchDetailsSchema = Type.Object(
  {
    latestLaunchTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The latest time that this application was launched successfully.',
        }),
      ]),
    ),
    stackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: 'The name of the latest stack launched for this application.' }),
      ]),
    ),
    stackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({ description: 'The ID of the latest stack launched for this application.' }),
      ]),
    ),
  },
  { ref: 'LaunchDetails', description: 'Details about the latest launch of an application.' },
)

export type LaunchDetails = Static<typeof LaunchDetailsSchema>

export const RoleNameSchema = Type.String({ ref: 'RoleName' })

export type RoleName = Static<typeof RoleNameSchema>

export const TotalServerGroupsSchema = Type.Integer({ ref: 'TotalServerGroups' })

export type TotalServerGroups = Static<typeof TotalServerGroupsSchema>

export const TotalServersSchema = Type.Integer({ ref: 'TotalServers' })

export type TotalServers = Static<typeof TotalServersSchema>

export const AppSummarySchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The unique ID of the application.' })]),
    ),
    importedAppId: Type.Optional(
      Type.Intersect([
        ImportedAppIdSchema,
        Type.Any({ description: 'The ID of the application.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([AppNameSchema, Type.Any({ description: 'The name of the application.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AppDescriptionSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([AppStatusSchema, Type.Any({ description: 'Status of the application.' })]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        AppStatusMessageSchema,
        Type.Any({ description: 'A message related to the status of the application' }),
      ]),
    ),
    replicationConfigurationStatus: Type.Optional(
      Type.Intersect([
        AppReplicationConfigurationStatusSchema,
        Type.Any({ description: 'Status of the replication configuration.' }),
      ]),
    ),
    replicationStatus: Type.Optional(
      Type.Intersect([
        AppReplicationStatusSchema,
        Type.Any({ description: 'The replication status of the application.' }),
      ]),
    ),
    replicationStatusMessage: Type.Optional(
      Type.Intersect([
        AppReplicationStatusMessageSchema,
        Type.Any({
          description: 'A message related to the replication status of the application.',
        }),
      ]),
    ),
    latestReplicationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: "The timestamp of the application's most recent successful replication.",
        }),
      ]),
    ),
    launchConfigurationStatus: Type.Optional(
      Type.Intersect([
        AppLaunchConfigurationStatusSchema,
        Type.Any({ description: 'Status of the launch configuration.' }),
      ]),
    ),
    launchStatus: Type.Optional(
      Type.Intersect([
        AppLaunchStatusSchema,
        Type.Any({ description: 'The launch status of the application.' }),
      ]),
    ),
    launchStatusMessage: Type.Optional(
      Type.Intersect([
        AppLaunchStatusMessageSchema,
        Type.Any({ description: 'A message related to the launch status of the application.' }),
      ]),
    ),
    launchDetails: Type.Optional(
      Type.Intersect([
        LaunchDetailsSchema,
        Type.Any({ description: 'Details about the latest launch of the application.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The creation time of the application.' }),
      ]),
    ),
    lastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last modified time of the application.' }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "The name of the service role in the customer's account used by Server Migration Service.",
        }),
      ]),
    ),
    totalServerGroups: Type.Optional(
      Type.Intersect([
        TotalServerGroupsSchema,
        Type.Any({ description: 'The number of server groups present in the application.' }),
      ]),
    ),
    totalServers: Type.Optional(
      Type.Intersect([
        TotalServersSchema,
        Type.Any({ description: 'The number of servers present in the application.' }),
      ]),
    ),
  },
  { ref: 'AppSummary', description: 'Information about the application.' },
)

export type AppSummary = Static<typeof AppSummarySchema>

export const ServerGroupIdSchema = Type.String({ ref: 'ServerGroupId' })

export type ServerGroupId = Static<typeof ServerGroupIdSchema>

export const ServerGroupNameSchema = Type.String({ ref: 'ServerGroupName' })

export type ServerGroupName = Static<typeof ServerGroupNameSchema>

export const ServerIdSchema = Type.String({ ref: 'ServerId' })

export type ServerId = Static<typeof ServerIdSchema>

export const ServerTypeSchema = Type.Literal('VIRTUAL_MACHINE', { ref: 'ServerType' })

export type ServerType = Static<typeof ServerTypeSchema>

export const VmManagerIdSchema = Type.String({ ref: 'VmManagerId' })

export type VmManagerId = Static<typeof VmManagerIdSchema>

export const VmIdSchema = Type.String({ ref: 'VmId' })

export type VmId = Static<typeof VmIdSchema>

export const VmServerAddressSchema = Type.Object(
  {
    vmManagerId: Type.Optional(
      Type.Intersect([VmManagerIdSchema, Type.Any({ description: 'The ID of the VM manager.' })]),
    ),
    vmId: Type.Optional(
      Type.Intersect([VmIdSchema, Type.Any({ description: 'The ID of the VM.' })]),
    ),
  },
  { ref: 'VmServerAddress', description: 'Represents a VM server location.' },
)

export type VmServerAddress = Static<typeof VmServerAddressSchema>

export const VmNameSchema = Type.String({ ref: 'VmName' })

export type VmName = Static<typeof VmNameSchema>

export const VmManagerNameSchema = Type.String({ ref: 'VmManagerName' })

export type VmManagerName = Static<typeof VmManagerNameSchema>

export const VmManagerTypeSchema = Type.Union(
  [Type.Literal('VSPHERE'), Type.Literal('SCVMM'), Type.Literal('HYPERV-MANAGER')],
  { ref: 'VmManagerType' },
)

export type VmManagerType = Static<typeof VmManagerTypeSchema>

export const VmPathSchema = Type.String({ ref: 'VmPath' })

export type VmPath = Static<typeof VmPathSchema>

export const VmServerSchema = Type.Object(
  {
    vmServerAddress: Type.Optional(
      Type.Intersect([VmServerAddressSchema, Type.Any({ description: 'The VM server location.' })]),
    ),
    vmName: Type.Optional(
      Type.Intersect([VmNameSchema, Type.Any({ description: 'The name of the VM.' })]),
    ),
    vmManagerName: Type.Optional(
      Type.Intersect([
        VmManagerNameSchema,
        Type.Any({ description: 'The name of the VM manager.' }),
      ]),
    ),
    vmManagerType: Type.Optional(
      Type.Intersect([
        VmManagerTypeSchema,
        Type.Any({ description: 'The type of VM management product.' }),
      ]),
    ),
    vmPath: Type.Optional(
      Type.Intersect([
        VmPathSchema,
        Type.Any({
          description: 'The VM folder path in the vCenter Server virtual machine inventory tree.',
        }),
      ]),
    ),
  },
  { ref: 'VmServer', description: 'Represents a VM server.' },
)

export type VmServer = Static<typeof VmServerSchema>

export const ReplicationJobIdSchema = Type.String({ ref: 'ReplicationJobId' })

export type ReplicationJobId = Static<typeof ReplicationJobIdSchema>

export const ReplicationJobTerminatedSchema = Type.Boolean({ ref: 'ReplicationJobTerminated' })

export type ReplicationJobTerminated = Static<typeof ReplicationJobTerminatedSchema>

export const ServerSchema = Type.Object(
  {
    serverId: Type.Optional(
      Type.Intersect([ServerIdSchema, Type.Any({ description: 'The ID of the server.' })]),
    ),
    serverType: Type.Optional(
      Type.Intersect([ServerTypeSchema, Type.Any({ description: 'The type of server.' })]),
    ),
    vmServer: Type.Optional(
      Type.Intersect([
        VmServerSchema,
        Type.Any({ description: 'Information about the VM server.' }),
      ]),
    ),
    replicationJobId: Type.Optional(
      Type.Intersect([
        ReplicationJobIdSchema,
        Type.Any({ description: 'The ID of the replication job.' }),
      ]),
    ),
    replicationJobTerminated: Type.Optional(
      Type.Intersect([
        ReplicationJobTerminatedSchema,
        Type.Any({ description: 'Indicates whether the replication job is deleted or failed.' }),
      ]),
    ),
  },
  { ref: 'Server', description: 'Represents a server.' },
)

export type Server = Static<typeof ServerSchema>

export const ServerListSchema = Type.Array(ServerSchema, { ref: 'ServerList' })

export type ServerList = Static<typeof ServerListSchema>

export const ServerGroupSchema = Type.Object(
  {
    serverGroupId: Type.Optional(
      Type.Intersect([ServerGroupIdSchema, Type.Any({ description: 'The ID of a server group.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ServerGroupNameSchema,
        Type.Any({ description: 'The name of a server group.' }),
      ]),
    ),
    serverList: Type.Optional(
      Type.Intersect([
        ServerListSchema,
        Type.Any({ description: 'The servers that belong to a server group.' }),
      ]),
    ),
  },
  { ref: 'ServerGroup', description: 'Logical grouping of servers.' },
)

export type ServerGroup = Static<typeof ServerGroupSchema>

export const ServerGroupsSchema = Type.Array(ServerGroupSchema, { ref: 'ServerGroups' })

export type ServerGroups = Static<typeof ServerGroupsSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })])),
    value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
    ),
  },
  { ref: 'Tag', description: 'Key/value pair that can be assigned to an application.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateAppResponseSchema = Type.Object(
  {
    appSummary: Type.Optional(
      Type.Intersect([
        AppSummarySchema,
        Type.Any({ description: 'A summary description of the application.' }),
      ]),
    ),
    serverGroups: Type.Optional(
      Type.Intersect([
        ServerGroupsSchema,
        Type.Any({ description: 'The server groups included in the application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the application.' }),
      ]),
    ),
  },
  { ref: 'CreateAppResponse' },
)

export type CreateAppResponse = Static<typeof CreateAppResponseSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken' })

export type ClientToken = Static<typeof ClientTokenSchema>

export const CreateAppRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        AppNameSchema,
        Type.Any({ description: 'The name of the new application.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AppDescriptionSchema,
        Type.Any({ description: 'The description of the new application' }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "The name of the service role in the customer's account to be used by Server Migration Service.",
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of application creation.',
        }),
      ]),
    ),
    serverGroups: Type.Optional(
      Type.Intersect([
        ServerGroupsSchema,
        Type.Any({ description: 'The server groups to include in the application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to be associated with the application.' }),
      ]),
    ),
  },
  { ref: 'CreateAppRequest' },
)

export type CreateAppRequest = Static<typeof CreateAppRequestSchema>

export const UnauthorizedOperationExceptionSchema = Type.Any({
  ref: 'UnauthorizedOperationException',
})

export type UnauthorizedOperationException = Static<typeof UnauthorizedOperationExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const MissingRequiredParameterExceptionSchema = Type.Any({
  ref: 'MissingRequiredParameterException',
})

export type MissingRequiredParameterException = Static<
  typeof MissingRequiredParameterExceptionSchema
>

export const InternalErrorSchema = Type.Any({ ref: 'InternalError' })

export type InternalError = Static<typeof InternalErrorSchema>

export const OperationNotPermittedExceptionSchema = Type.Any({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const CreateReplicationJobResponseSchema = Type.Object(
  {
    replicationJobId: Type.Optional(
      Type.Intersect([
        ReplicationJobIdSchema,
        Type.Any({ description: 'The unique identifier of the replication job.' }),
      ]),
    ),
  },
  { ref: 'CreateReplicationJobResponse' },
)

export type CreateReplicationJobResponse = Static<typeof CreateReplicationJobResponseSchema>

export const FrequencySchema = Type.Integer({ ref: 'Frequency' })

export type Frequency = Static<typeof FrequencySchema>

export const RunOnceSchema = Type.Boolean({ ref: 'RunOnce' })

export type RunOnce = Static<typeof RunOnceSchema>

export const LicenseTypeSchema = Type.Union([Type.Literal('AWS'), Type.Literal('BYOL')], {
  ref: 'LicenseType',
})

export type LicenseType = Static<typeof LicenseTypeSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const NumberOfRecentAmisToKeepSchema = Type.Integer({ ref: 'NumberOfRecentAmisToKeep' })

export type NumberOfRecentAmisToKeep = Static<typeof NumberOfRecentAmisToKeepSchema>

export const EncryptedSchema = Type.Boolean({ ref: 'Encrypted' })

export type Encrypted = Static<typeof EncryptedSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId' })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const CreateReplicationJobRequestSchema = Type.Object(
  {
    serverId: Type.Intersect([ServerIdSchema, Type.Any({ description: 'The ID of the server.' })]),
    seedReplicationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The seed replication time.' }),
    ]),
    frequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The time between consecutive replication runs, in hours.' }),
      ]),
    ),
    runOnce: Type.Optional(
      Type.Intersect([
        RunOnceSchema,
        Type.Any({ description: 'Indicates whether to run the replication job one time.' }),
      ]),
    ),
    licenseType: Type.Optional(
      Type.Intersect([
        LicenseTypeSchema,
        Type.Any({
          description:
            'The license type to be used for the AMI created by a successful replication run.',
        }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description: 'The name of the IAM role to be used by the Server Migration Service.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication job.' }),
      ]),
    ),
    numberOfRecentAmisToKeep: Type.Optional(
      Type.Intersect([
        NumberOfRecentAmisToKeepSchema,
        Type.Any({
          description:
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({ description: 'Indicates whether the replication job produces encrypted AMIs.' }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateReplicationJobRequest' },
)

export type CreateReplicationJobRequest = Static<typeof CreateReplicationJobRequestSchema>

export const ServerCannotBeReplicatedExceptionSchema = Type.Any({
  ref: 'ServerCannotBeReplicatedException',
})

export type ServerCannotBeReplicatedException = Static<
  typeof ServerCannotBeReplicatedExceptionSchema
>

export const ReplicationJobAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ReplicationJobAlreadyExistsException',
})

export type ReplicationJobAlreadyExistsException = Static<
  typeof ReplicationJobAlreadyExistsExceptionSchema
>

export const NoConnectorsAvailableExceptionSchema = Type.Any({
  ref: 'NoConnectorsAvailableException',
})

export type NoConnectorsAvailableException = Static<typeof NoConnectorsAvailableExceptionSchema>

export const TemporarilyUnavailableExceptionSchema = Type.Any({
  ref: 'TemporarilyUnavailableException',
})

export type TemporarilyUnavailableException = Static<typeof TemporarilyUnavailableExceptionSchema>

export const DeleteAppResponseSchema = Type.Object({}, { ref: 'DeleteAppResponse' })

export type DeleteAppResponse = Static<typeof DeleteAppResponseSchema>

export const ForceStopAppReplicationSchema = Type.Boolean({ ref: 'ForceStopAppReplication' })

export type ForceStopAppReplication = Static<typeof ForceStopAppReplicationSchema>

export const ForceTerminateAppSchema = Type.Boolean({ ref: 'ForceTerminateApp' })

export type ForceTerminateApp = Static<typeof ForceTerminateAppSchema>

export const DeleteAppRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
    forceStopAppReplication: Type.Optional(
      Type.Intersect([
        ForceStopAppReplicationSchema,
        Type.Any({
          description:
            'Indicates whether to stop all replication jobs corresponding to the servers in the application while deleting the application.',
        }),
      ]),
    ),
    forceTerminateApp: Type.Optional(
      Type.Intersect([
        ForceTerminateAppSchema,
        Type.Any({
          description:
            'Indicates whether to terminate the stack corresponding to the application while deleting the application.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAppRequest' },
)

export type DeleteAppRequest = Static<typeof DeleteAppRequestSchema>

export const DeleteAppLaunchConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAppLaunchConfigurationResponse' },
)

export type DeleteAppLaunchConfigurationResponse = Static<
  typeof DeleteAppLaunchConfigurationResponseSchema
>

export const DeleteAppLaunchConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'DeleteAppLaunchConfigurationRequest' },
)

export type DeleteAppLaunchConfigurationRequest = Static<
  typeof DeleteAppLaunchConfigurationRequestSchema
>

export const DeleteAppReplicationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAppReplicationConfigurationResponse' },
)

export type DeleteAppReplicationConfigurationResponse = Static<
  typeof DeleteAppReplicationConfigurationResponseSchema
>

export const DeleteAppReplicationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'DeleteAppReplicationConfigurationRequest' },
)

export type DeleteAppReplicationConfigurationRequest = Static<
  typeof DeleteAppReplicationConfigurationRequestSchema
>

export const DeleteAppValidationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAppValidationConfigurationResponse' },
)

export type DeleteAppValidationConfigurationResponse = Static<
  typeof DeleteAppValidationConfigurationResponseSchema
>

export const AppIdWithValidationSchema = Type.String({
  ref: 'AppIdWithValidation',
  pattern: '^app-[0-9a-f]{17}$',
})

export type AppIdWithValidation = Static<typeof AppIdWithValidationSchema>

export const DeleteAppValidationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdWithValidationSchema,
      Type.Any({ description: 'The ID of the application.' }),
    ]),
  },
  { ref: 'DeleteAppValidationConfigurationRequest' },
)

export type DeleteAppValidationConfigurationRequest = Static<
  typeof DeleteAppValidationConfigurationRequestSchema
>

export const DeleteReplicationJobResponseSchema = Type.Object(
  {},
  { ref: 'DeleteReplicationJobResponse' },
)

export type DeleteReplicationJobResponse = Static<typeof DeleteReplicationJobResponseSchema>

export const DeleteReplicationJobRequestSchema = Type.Object(
  {
    replicationJobId: Type.Intersect([
      ReplicationJobIdSchema,
      Type.Any({ description: 'The ID of the replication job.' }),
    ]),
  },
  { ref: 'DeleteReplicationJobRequest' },
)

export type DeleteReplicationJobRequest = Static<typeof DeleteReplicationJobRequestSchema>

export const ReplicationJobNotFoundExceptionSchema = Type.Any({
  ref: 'ReplicationJobNotFoundException',
})

export type ReplicationJobNotFoundException = Static<typeof ReplicationJobNotFoundExceptionSchema>

export const DeleteServerCatalogResponseSchema = Type.Object(
  {},
  { ref: 'DeleteServerCatalogResponse' },
)

export type DeleteServerCatalogResponse = Static<typeof DeleteServerCatalogResponseSchema>

export const DeleteServerCatalogRequestSchema = Type.Object(
  {},
  { ref: 'DeleteServerCatalogRequest' },
)

export type DeleteServerCatalogRequest = Static<typeof DeleteServerCatalogRequestSchema>

export const DisassociateConnectorResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateConnectorResponse' },
)

export type DisassociateConnectorResponse = Static<typeof DisassociateConnectorResponseSchema>

export const ConnectorIdSchema = Type.String({ ref: 'ConnectorId' })

export type ConnectorId = Static<typeof ConnectorIdSchema>

export const DisassociateConnectorRequestSchema = Type.Object(
  {
    connectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({ description: 'The ID of the connector.' }),
    ]),
  },
  { ref: 'DisassociateConnectorRequest' },
)

export type DisassociateConnectorRequest = Static<typeof DisassociateConnectorRequestSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName', minLength: 3, maxLength: 63 })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeyNameSchema = Type.String({ ref: 'S3KeyName', maxLength: 1024 })

export type S3KeyName = Static<typeof S3KeyNameSchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'The Amazon S3 bucket name.' })]),
    ),
    key: Type.Optional(
      Type.Intersect([S3KeyNameSchema, Type.Any({ description: 'The Amazon S3 bucket key.' })]),
    ),
  },
  { ref: 'S3Location', description: 'Location of an Amazon S3 object.' },
)

export type S3Location = Static<typeof S3LocationSchema>

export const GenerateChangeSetResponseSchema = Type.Object(
  {
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The location of the Amazon S3 object.' }),
      ]),
    ),
  },
  { ref: 'GenerateChangeSetResponse' },
)

export type GenerateChangeSetResponse = Static<typeof GenerateChangeSetResponseSchema>

export const OutputFormatSchema = Type.Union([Type.Literal('JSON'), Type.Literal('YAML')], {
  ref: 'OutputFormat',
})

export type OutputFormat = Static<typeof OutputFormatSchema>

export const GenerateChangeSetRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([
        AppIdSchema,
        Type.Any({ description: 'The ID of the application associated with the change set.' }),
      ]),
    ),
    changesetFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({ description: 'The format for the change set.' }),
      ]),
    ),
  },
  { ref: 'GenerateChangeSetRequest' },
)

export type GenerateChangeSetRequest = Static<typeof GenerateChangeSetRequestSchema>

export const GenerateTemplateResponseSchema = Type.Object(
  {
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The location of the Amazon S3 object.' }),
      ]),
    ),
  },
  { ref: 'GenerateTemplateResponse' },
)

export type GenerateTemplateResponse = Static<typeof GenerateTemplateResponseSchema>

export const GenerateTemplateRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([
        AppIdSchema,
        Type.Any({
          description: 'The ID of the application associated with the CloudFormation template.',
        }),
      ]),
    ),
    templateFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({ description: 'The format for generating the CloudFormation template.' }),
      ]),
    ),
  },
  { ref: 'GenerateTemplateRequest' },
)

export type GenerateTemplateRequest = Static<typeof GenerateTemplateRequestSchema>

export const GetAppResponseSchema = Type.Object(
  {
    appSummary: Type.Optional(
      Type.Intersect([
        AppSummarySchema,
        Type.Any({ description: 'Information about the application.' }),
      ]),
    ),
    serverGroups: Type.Optional(
      Type.Intersect([
        ServerGroupsSchema,
        Type.Any({ description: 'The server groups that belong to the application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the application.' }),
      ]),
    ),
  },
  { ref: 'GetAppResponse' },
)

export type GetAppResponse = Static<typeof GetAppResponseSchema>

export const GetAppRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'GetAppRequest' },
)

export type GetAppRequest = Static<typeof GetAppRequestSchema>

export const AutoLaunchSchema = Type.Boolean({ ref: 'AutoLaunch' })

export type AutoLaunch = Static<typeof AutoLaunchSchema>

export const LaunchOrderSchema = Type.Integer({ ref: 'LaunchOrder' })

export type LaunchOrder = Static<typeof LaunchOrderSchema>

export const LogicalIdSchema = Type.String({ ref: 'LogicalId' })

export type LogicalId = Static<typeof LogicalIdSchema>

export const VPCSchema = Type.String({ ref: 'VPC' })

export type VPC = Static<typeof VPCSchema>

export const SubnetSchema = Type.String({ ref: 'Subnet' })

export type Subnet = Static<typeof SubnetSchema>

export const SecurityGroupSchema = Type.String({ ref: 'SecurityGroup' })

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const EC2KeyNameSchema = Type.String({ ref: 'EC2KeyName' })

export type EC2KeyName = Static<typeof EC2KeyNameSchema>

export const UserDataSchema = Type.Object(
  {
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'Amazon S3 location of the user-data script.' }),
      ]),
    ),
  },
  {
    ref: 'UserData',
    description:
      'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
  },
)

export type UserData = Static<typeof UserDataSchema>

export const InstanceTypeSchema = Type.String({ ref: 'InstanceType' })

export type InstanceType = Static<typeof InstanceTypeSchema>

export const AssociatePublicIpAddressSchema = Type.Boolean({ ref: 'AssociatePublicIpAddress' })

export type AssociatePublicIpAddress = Static<typeof AssociatePublicIpAddressSchema>

export const ScriptTypeSchema = Type.Union(
  [Type.Literal('SHELL_SCRIPT'), Type.Literal('POWERSHELL_SCRIPT')],
  { ref: 'ScriptType' },
)

export type ScriptType = Static<typeof ScriptTypeSchema>

export const ServerLaunchConfigurationSchema = Type.Object(
  {
    server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({
          description: 'The ID of the server with which the launch configuration is associated.',
        }),
      ]),
    ),
    logicalId: Type.Optional(
      Type.Intersect([
        LogicalIdSchema,
        Type.Any({ description: 'The logical ID of the server in the CloudFormation template.' }),
      ]),
    ),
    vpc: Type.Optional(
      Type.Intersect([
        VPCSchema,
        Type.Any({ description: 'The ID of the VPC into which the server should be launched.' }),
      ]),
    ),
    subnet: Type.Optional(
      Type.Intersect([
        SubnetSchema,
        Type.Any({ description: 'The ID of the subnet the server should be launched into.' }),
      ]),
    ),
    securityGroup: Type.Optional(
      Type.Intersect([
        SecurityGroupSchema,
        Type.Any({
          description: 'The ID of the security group that applies to the launched server.',
        }),
      ]),
    ),
    ec2KeyName: Type.Optional(
      Type.Intersect([
        EC2KeyNameSchema,
        Type.Any({
          description:
            'The name of the Amazon EC2 SSH key to be used for connecting to the launched server.',
        }),
      ]),
    ),
    userData: Type.Optional(
      Type.Intersect([
        UserDataSchema,
        Type.Any({
          description: 'Location of the user-data script to be executed when launching the server.',
        }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        InstanceTypeSchema,
        Type.Any({ description: 'The instance type to use when launching the server.' }),
      ]),
    ),
    associatePublicIpAddress: Type.Optional(
      Type.Intersect([
        AssociatePublicIpAddressSchema,
        Type.Any({
          description:
            'Indicates whether a publicly accessible IP address is created when launching the server.',
        }),
      ]),
    ),
    iamInstanceProfileName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({ description: 'The name of the IAM instance profile.' }),
      ]),
    ),
    configureScript: Type.Optional(S3LocationSchema),
    configureScriptType: Type.Optional(
      Type.Intersect([
        ScriptTypeSchema,
        Type.Any({ description: 'The type of configuration script.' }),
      ]),
    ),
  },
  { ref: 'ServerLaunchConfiguration', description: 'Launch configuration for a server.' },
)

export type ServerLaunchConfiguration = Static<typeof ServerLaunchConfigurationSchema>

export const ServerLaunchConfigurationsSchema = Type.Array(ServerLaunchConfigurationSchema, {
  ref: 'ServerLaunchConfigurations',
})

export type ServerLaunchConfigurations = Static<typeof ServerLaunchConfigurationsSchema>

export const ServerGroupLaunchConfigurationSchema = Type.Object(
  {
    serverGroupId: Type.Optional(
      Type.Intersect([
        ServerGroupIdSchema,
        Type.Any({
          description:
            'The ID of the server group with which the launch configuration is associated.',
        }),
      ]),
    ),
    launchOrder: Type.Optional(
      Type.Intersect([
        LaunchOrderSchema,
        Type.Any({ description: 'The launch order of servers in the server group.' }),
      ]),
    ),
    serverLaunchConfigurations: Type.Optional(
      Type.Intersect([
        ServerLaunchConfigurationsSchema,
        Type.Any({ description: 'The launch configuration for servers in the server group.' }),
      ]),
    ),
  },
  {
    ref: 'ServerGroupLaunchConfiguration',
    description: 'Launch configuration for a server group.',
  },
)

export type ServerGroupLaunchConfiguration = Static<typeof ServerGroupLaunchConfigurationSchema>

export const ServerGroupLaunchConfigurationsSchema = Type.Array(
  ServerGroupLaunchConfigurationSchema,
  { ref: 'ServerGroupLaunchConfigurations' },
)

export type ServerGroupLaunchConfigurations = Static<typeof ServerGroupLaunchConfigurationsSchema>

export const GetAppLaunchConfigurationResponseSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "The name of the service role in the customer's account that CloudFormation uses to launch the application.",
        }),
      ]),
    ),
    autoLaunch: Type.Optional(
      Type.Intersect([
        AutoLaunchSchema,
        Type.Any({
          description:
            'Indicates whether the application is configured to launch automatically after replication is complete.',
        }),
      ]),
    ),
    serverGroupLaunchConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupLaunchConfigurationsSchema,
        Type.Any({
          description: 'The launch configurations for server groups in this application.',
        }),
      ]),
    ),
  },
  { ref: 'GetAppLaunchConfigurationResponse' },
)

export type GetAppLaunchConfigurationResponse = Static<
  typeof GetAppLaunchConfigurationResponseSchema
>

export const GetAppLaunchConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'GetAppLaunchConfigurationRequest' },
)

export type GetAppLaunchConfigurationRequest = Static<typeof GetAppLaunchConfigurationRequestSchema>

export const ServerReplicationParametersSchema = Type.Object(
  {
    seedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The seed time for creating a replication job for the server.' }),
      ]),
    ),
    frequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The frequency of creating replication jobs for the server.' }),
      ]),
    ),
    runOnce: Type.Optional(
      Type.Intersect([
        RunOnceSchema,
        Type.Any({ description: 'Indicates whether to run the replication job one time.' }),
      ]),
    ),
    licenseType: Type.Optional(
      Type.Intersect([
        LicenseTypeSchema,
        Type.Any({
          description: 'The license type for creating a replication job for the server.',
        }),
      ]),
    ),
    numberOfRecentAmisToKeep: Type.Optional(
      Type.Intersect([
        NumberOfRecentAmisToKeepSchema,
        Type.Any({
          description:
            'The number of recent AMIs to keep when creating a replication job for this server.',
        }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({ description: 'Indicates whether the replication job produces encrypted AMIs.' }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ServerReplicationParameters',
    description: 'The replication parameters for replicating a server.',
  },
)

export type ServerReplicationParameters = Static<typeof ServerReplicationParametersSchema>

export const ServerReplicationConfigurationSchema = Type.Object(
  {
    server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({
          description:
            'The ID of the server with which this replication configuration is associated.',
        }),
      ]),
    ),
    serverReplicationParameters: Type.Optional(
      Type.Intersect([
        ServerReplicationParametersSchema,
        Type.Any({ description: 'The parameters for replicating the server.' }),
      ]),
    ),
  },
  { ref: 'ServerReplicationConfiguration', description: 'Replication configuration of a server.' },
)

export type ServerReplicationConfiguration = Static<typeof ServerReplicationConfigurationSchema>

export const ServerReplicationConfigurationsSchema = Type.Array(
  ServerReplicationConfigurationSchema,
  { ref: 'ServerReplicationConfigurations' },
)

export type ServerReplicationConfigurations = Static<typeof ServerReplicationConfigurationsSchema>

export const ServerGroupReplicationConfigurationSchema = Type.Object(
  {
    serverGroupId: Type.Optional(
      Type.Intersect([
        ServerGroupIdSchema,
        Type.Any({
          description:
            'The ID of the server group with which this replication configuration is associated.',
        }),
      ]),
    ),
    serverReplicationConfigurations: Type.Optional(
      Type.Intersect([
        ServerReplicationConfigurationsSchema,
        Type.Any({ description: 'The replication configuration for servers in the server group.' }),
      ]),
    ),
  },
  {
    ref: 'ServerGroupReplicationConfiguration',
    description: 'Replication configuration for a server group.',
  },
)

export type ServerGroupReplicationConfiguration = Static<
  typeof ServerGroupReplicationConfigurationSchema
>

export const ServerGroupReplicationConfigurationsSchema = Type.Array(
  ServerGroupReplicationConfigurationSchema,
  { ref: 'ServerGroupReplicationConfigurations' },
)

export type ServerGroupReplicationConfigurations = Static<
  typeof ServerGroupReplicationConfigurationsSchema
>

export const GetAppReplicationConfigurationResponseSchema = Type.Object(
  {
    serverGroupReplicationConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupReplicationConfigurationsSchema,
        Type.Any({
          description:
            'The replication configurations associated with server groups in this application.',
        }),
      ]),
    ),
  },
  { ref: 'GetAppReplicationConfigurationResponse' },
)

export type GetAppReplicationConfigurationResponse = Static<
  typeof GetAppReplicationConfigurationResponseSchema
>

export const GetAppReplicationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'GetAppReplicationConfigurationRequest' },
)

export type GetAppReplicationConfigurationRequest = Static<
  typeof GetAppReplicationConfigurationRequestSchema
>

export const ValidationIdSchema = Type.String({
  ref: 'ValidationId',
  pattern: '^val-[0-9a-f]{17}$',
})

export type ValidationId = Static<typeof ValidationIdSchema>

export const NonEmptyStringWithMaxLen255Schema = Type.String({
  ref: 'NonEmptyStringWithMaxLen255',
  pattern: '^[\\S]+$',
  minLength: 1,
  maxLength: 255,
})

export type NonEmptyStringWithMaxLen255 = Static<typeof NonEmptyStringWithMaxLen255Schema>

export const AppValidationStrategySchema = Type.Literal('SSM', { ref: 'AppValidationStrategy' })

export type AppValidationStrategy = Static<typeof AppValidationStrategySchema>

export const SourceSchema = Type.Object(
  { s3Location: Type.Optional(S3LocationSchema) },
  { ref: 'Source', description: 'Contains the location of a validation script.' },
)

export type Source = Static<typeof SourceSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '(^i-(\\w{8}|\\w{17})$)|(^mi-\\w{17}$)',
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const CommandSchema = Type.String({ ref: 'Command', minLength: 1, maxLength: 64000 })

export type Command = Static<typeof CommandSchema>

export const ExecutionTimeoutSecondsSchema = Type.Integer({
  ref: 'ExecutionTimeoutSeconds',
  minimum: 60,
  maximum: 28800,
})

export type ExecutionTimeoutSeconds = Static<typeof ExecutionTimeoutSecondsSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName' })

export type BucketName = Static<typeof BucketNameSchema>

export const SSMValidationParametersSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The location of the validation script.' }),
      ]),
    ),
    instanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'The ID of the instance. The instance must have the following tag: UserForSMSApplicationValidation=true.',
        }),
      ]),
    ),
    scriptType: Type.Optional(
      Type.Intersect([
        ScriptTypeSchema,
        Type.Any({ description: 'The type of validation script.' }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        CommandSchema,
        Type.Any({ description: 'The command to run the validation script.' }),
      ]),
    ),
    executionTimeoutSeconds: Type.Optional(
      Type.Intersect([
        ExecutionTimeoutSecondsSchema,
        Type.Any({ description: 'The timeout interval, in seconds.' }),
      ]),
    ),
    outputS3BucketName: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: 'The name of the S3 bucket for output.' }),
      ]),
    ),
  },
  { ref: 'SSMValidationParameters', description: 'Contains validation parameters.' },
)

export type SSMValidationParameters = Static<typeof SSMValidationParametersSchema>

export const AppValidationConfigurationSchema = Type.Object(
  {
    validationId: Type.Optional(
      Type.Intersect([ValidationIdSchema, Type.Any({ description: 'The ID of the validation.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithMaxLen255Schema,
        Type.Any({ description: 'The name of the configuration.' }),
      ]),
    ),
    appValidationStrategy: Type.Optional(
      Type.Intersect([
        AppValidationStrategySchema,
        Type.Any({ description: 'The validation strategy.' }),
      ]),
    ),
    ssmValidationParameters: Type.Optional(
      Type.Intersect([
        SSMValidationParametersSchema,
        Type.Any({ description: 'The validation parameters.' }),
      ]),
    ),
  },
  {
    ref: 'AppValidationConfiguration',
    description: 'Configuration for validating an application.',
  },
)

export type AppValidationConfiguration = Static<typeof AppValidationConfigurationSchema>

export const AppValidationConfigurationsSchema = Type.Array(AppValidationConfigurationSchema, {
  ref: 'AppValidationConfigurations',
})

export type AppValidationConfigurations = Static<typeof AppValidationConfigurationsSchema>

export const ServerValidationStrategySchema = Type.Literal('USERDATA', {
  ref: 'ServerValidationStrategy',
})

export type ServerValidationStrategy = Static<typeof ServerValidationStrategySchema>

export const UserDataValidationParametersSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({ description: 'The location of the validation script.' }),
      ]),
    ),
    scriptType: Type.Optional(
      Type.Intersect([
        ScriptTypeSchema,
        Type.Any({ description: 'The type of validation script.' }),
      ]),
    ),
  },
  { ref: 'UserDataValidationParameters', description: 'Contains validation parameters.' },
)

export type UserDataValidationParameters = Static<typeof UserDataValidationParametersSchema>

export const ServerValidationConfigurationSchema = Type.Object(
  {
    server: Type.Optional(ServerSchema),
    validationId: Type.Optional(
      Type.Intersect([ValidationIdSchema, Type.Any({ description: 'The ID of the validation.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithMaxLen255Schema,
        Type.Any({ description: 'The name of the configuration.' }),
      ]),
    ),
    serverValidationStrategy: Type.Optional(
      Type.Intersect([
        ServerValidationStrategySchema,
        Type.Any({ description: 'The validation strategy.' }),
      ]),
    ),
    userDataValidationParameters: Type.Optional(
      Type.Intersect([
        UserDataValidationParametersSchema,
        Type.Any({ description: 'The validation parameters.' }),
      ]),
    ),
  },
  {
    ref: 'ServerValidationConfiguration',
    description: 'Configuration for validating an instance.',
  },
)

export type ServerValidationConfiguration = Static<typeof ServerValidationConfigurationSchema>

export const ServerValidationConfigurationsSchema = Type.Array(
  ServerValidationConfigurationSchema,
  { ref: 'ServerValidationConfigurations' },
)

export type ServerValidationConfigurations = Static<typeof ServerValidationConfigurationsSchema>

export const ServerGroupValidationConfigurationSchema = Type.Object(
  {
    serverGroupId: Type.Optional(
      Type.Intersect([
        ServerGroupIdSchema,
        Type.Any({ description: 'The ID of the server group.' }),
      ]),
    ),
    serverValidationConfigurations: Type.Optional(
      Type.Intersect([
        ServerValidationConfigurationsSchema,
        Type.Any({ description: 'The validation configuration.' }),
      ]),
    ),
  },
  {
    ref: 'ServerGroupValidationConfiguration',
    description: 'Configuration for validating an instance.',
  },
)

export type ServerGroupValidationConfiguration = Static<
  typeof ServerGroupValidationConfigurationSchema
>

export const ServerGroupValidationConfigurationsSchema = Type.Array(
  ServerGroupValidationConfigurationSchema,
  { ref: 'ServerGroupValidationConfigurations' },
)

export type ServerGroupValidationConfigurations = Static<
  typeof ServerGroupValidationConfigurationsSchema
>

export const GetAppValidationConfigurationResponseSchema = Type.Object(
  {
    appValidationConfigurations: Type.Optional(
      Type.Intersect([
        AppValidationConfigurationsSchema,
        Type.Any({ description: 'The configuration for application validation.' }),
      ]),
    ),
    serverGroupValidationConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupValidationConfigurationsSchema,
        Type.Any({ description: 'The configuration for instance validation.' }),
      ]),
    ),
  },
  { ref: 'GetAppValidationConfigurationResponse' },
)

export type GetAppValidationConfigurationResponse = Static<
  typeof GetAppValidationConfigurationResponseSchema
>

export const GetAppValidationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdWithValidationSchema,
      Type.Any({ description: 'The ID of the application.' }),
    ]),
  },
  { ref: 'GetAppValidationConfigurationRequest' },
)

export type GetAppValidationConfigurationRequest = Static<
  typeof GetAppValidationConfigurationRequestSchema
>

export const ValidationStatusSchema = Type.Union(
  [
    Type.Literal('READY_FOR_VALIDATION'),
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ValidationStatus' },
)

export type ValidationStatus = Static<typeof ValidationStatusSchema>

export const ValidationStatusMessageSchema = Type.String({
  ref: 'ValidationStatusMessage',
  maxLength: 2500,
})

export type ValidationStatusMessage = Static<typeof ValidationStatusMessageSchema>

export const SSMOutputSchema = Type.Object(
  { s3Location: Type.Optional(S3LocationSchema) },
  { ref: 'SSMOutput', description: 'Contains the location of validation output.' },
)

export type SSMOutput = Static<typeof SSMOutputSchema>

export const AppValidationOutputSchema = Type.Object(
  {
    ssmOutput: Type.Optional(
      Type.Intersect([
        SSMOutputSchema,
        Type.Any({ description: 'Output from using SSM to validate the application.' }),
      ]),
    ),
  },
  { ref: 'AppValidationOutput', description: 'Output from validating an application.' },
)

export type AppValidationOutput = Static<typeof AppValidationOutputSchema>

export const ServerValidationOutputSchema = Type.Object(
  { server: Type.Optional(ServerSchema) },
  { ref: 'ServerValidationOutput', description: 'Contains output from validating an instance.' },
)

export type ServerValidationOutput = Static<typeof ServerValidationOutputSchema>

export const ValidationOutputSchema = Type.Object(
  {
    validationId: Type.Optional(
      Type.Intersect([ValidationIdSchema, Type.Any({ description: 'The ID of the validation.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithMaxLen255Schema,
        Type.Any({ description: 'The name of the validation.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ValidationStatusSchema,
        Type.Any({ description: 'The status of the validation.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        ValidationStatusMessageSchema,
        Type.Any({ description: 'The status message.' }),
      ]),
    ),
    latestValidationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The latest time that the validation was performed.' }),
      ]),
    ),
    appValidationOutput: Type.Optional(
      Type.Intersect([
        AppValidationOutputSchema,
        Type.Any({ description: 'The output from validating an application.' }),
      ]),
    ),
    serverValidationOutput: Type.Optional(
      Type.Intersect([
        ServerValidationOutputSchema,
        Type.Any({ description: 'The output from validation an instance.' }),
      ]),
    ),
  },
  { ref: 'ValidationOutput', description: 'Contains validation output.' },
)

export type ValidationOutput = Static<typeof ValidationOutputSchema>

export const ValidationOutputListSchema = Type.Array(ValidationOutputSchema, {
  ref: 'ValidationOutputList',
})

export type ValidationOutputList = Static<typeof ValidationOutputListSchema>

export const GetAppValidationOutputResponseSchema = Type.Object(
  {
    validationOutputList: Type.Optional(
      Type.Intersect([
        ValidationOutputListSchema,
        Type.Any({ description: 'The validation output.' }),
      ]),
    ),
  },
  { ref: 'GetAppValidationOutputResponse' },
)

export type GetAppValidationOutputResponse = Static<typeof GetAppValidationOutputResponseSchema>

export const GetAppValidationOutputRequestSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdWithValidationSchema,
      Type.Any({ description: 'The ID of the application.' }),
    ]),
  },
  { ref: 'GetAppValidationOutputRequest' },
)

export type GetAppValidationOutputRequest = Static<typeof GetAppValidationOutputRequestSchema>

export const ConnectorVersionSchema = Type.String({ ref: 'ConnectorVersion' })

export type ConnectorVersion = Static<typeof ConnectorVersionSchema>

export const ConnectorStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')],
  { ref: 'ConnectorStatus' },
)

export type ConnectorStatus = Static<typeof ConnectorStatusSchema>

export const ConnectorCapabilitySchema = Type.Union(
  [
    Type.Literal('VSPHERE'),
    Type.Literal('SCVMM'),
    Type.Literal('HYPERV-MANAGER'),
    Type.Literal('SNAPSHOT_BATCHING'),
    Type.Literal('SMS_OPTIMIZED'),
  ],
  { ref: 'ConnectorCapability' },
)

export type ConnectorCapability = Static<typeof ConnectorCapabilitySchema>

export const ConnectorCapabilityListSchema = Type.Array(ConnectorCapabilitySchema, {
  ref: 'ConnectorCapabilityList',
})

export type ConnectorCapabilityList = Static<typeof ConnectorCapabilityListSchema>

export const IpAddressSchema = Type.String({ ref: 'IpAddress' })

export type IpAddress = Static<typeof IpAddressSchema>

export const MacAddressSchema = Type.String({ ref: 'MacAddress' })

export type MacAddress = Static<typeof MacAddressSchema>

export const ConnectorSchema = Type.Object(
  {
    connectorId: Type.Optional(
      Type.Intersect([ConnectorIdSchema, Type.Any({ description: 'The ID of the connector.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([ConnectorVersionSchema, Type.Any({ description: 'The connector version.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ConnectorStatusSchema,
        Type.Any({ description: 'The status of the connector.' }),
      ]),
    ),
    capabilityList: Type.Optional(
      Type.Intersect([
        ConnectorCapabilityListSchema,
        Type.Any({ description: 'The capabilities of the connector.' }),
      ]),
    ),
    vmManagerName: Type.Optional(
      Type.Intersect([
        VmManagerNameSchema,
        Type.Any({ description: 'The name of the VM manager.' }),
      ]),
    ),
    vmManagerType: Type.Optional(
      Type.Intersect([
        VmManagerTypeSchema,
        Type.Any({ description: 'The VM management product.' }),
      ]),
    ),
    vmManagerId: Type.Optional(
      Type.Intersect([VmManagerIdSchema, Type.Any({ description: 'The ID of the VM manager.' })]),
    ),
    ipAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'The IP address of the connector.' }),
      ]),
    ),
    macAddress: Type.Optional(
      Type.Intersect([
        MacAddressSchema,
        Type.Any({ description: 'The MAC address of the connector.' }),
      ]),
    ),
    associatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the connector was associated.' }),
      ]),
    ),
  },
  { ref: 'Connector', description: 'Represents a connector.' },
)

export type Connector = Static<typeof ConnectorSchema>

export const ConnectorListSchema = Type.Array(ConnectorSchema, { ref: 'ConnectorList' })

export type ConnectorList = Static<typeof ConnectorListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetConnectorsResponseSchema = Type.Object(
  {
    connectorList: Type.Optional(
      Type.Intersect([
        ConnectorListSchema,
        Type.Any({ description: 'Information about the registered connectors.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'GetConnectorsResponse' },
)

export type GetConnectorsResponse = Static<typeof GetConnectorsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetConnectorsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'GetConnectorsRequest' },
)

export type GetConnectorsRequest = Static<typeof GetConnectorsRequestSchema>

export const AmiIdSchema = Type.String({ ref: 'AmiId' })

export type AmiId = Static<typeof AmiIdSchema>

export const ReplicationJobStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('COMPLETED'),
    Type.Literal('PAUSED_ON_FAILURE'),
    Type.Literal('FAILING'),
  ],
  { ref: 'ReplicationJobState' },
)

export type ReplicationJobState = Static<typeof ReplicationJobStateSchema>

export const ReplicationJobStatusMessageSchema = Type.String({ ref: 'ReplicationJobStatusMessage' })

export type ReplicationJobStatusMessage = Static<typeof ReplicationJobStatusMessageSchema>

export const ReplicationRunIdSchema = Type.String({ ref: 'ReplicationRunId' })

export type ReplicationRunId = Static<typeof ReplicationRunIdSchema>

export const ReplicationRunStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('MISSED'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'ReplicationRunState' },
)

export type ReplicationRunState = Static<typeof ReplicationRunStateSchema>

export const ReplicationRunTypeSchema = Type.Union(
  [Type.Literal('ON_DEMAND'), Type.Literal('AUTOMATIC')],
  { ref: 'ReplicationRunType' },
)

export type ReplicationRunType = Static<typeof ReplicationRunTypeSchema>

export const ReplicationRunStageSchema = Type.String({ ref: 'ReplicationRunStage' })

export type ReplicationRunStage = Static<typeof ReplicationRunStageSchema>

export const ReplicationRunStageProgressSchema = Type.String({ ref: 'ReplicationRunStageProgress' })

export type ReplicationRunStageProgress = Static<typeof ReplicationRunStageProgressSchema>

export const ReplicationRunStageDetailsSchema = Type.Object(
  {
    stage: Type.Optional(
      Type.Intersect([
        ReplicationRunStageSchema,
        Type.Any({ description: 'The current stage of a replication run.' }),
      ]),
    ),
    stageProgress: Type.Optional(
      Type.Intersect([
        ReplicationRunStageProgressSchema,
        Type.Any({ description: 'The progress of the current stage of a replication run.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationRunStageDetails',
    description: 'Details of the current stage of a replication run.',
  },
)

export type ReplicationRunStageDetails = Static<typeof ReplicationRunStageDetailsSchema>

export const ReplicationRunStatusMessageSchema = Type.String({ ref: 'ReplicationRunStatusMessage' })

export type ReplicationRunStatusMessage = Static<typeof ReplicationRunStatusMessageSchema>

export const ReplicationRunSchema = Type.Object(
  {
    replicationRunId: Type.Optional(
      Type.Intersect([
        ReplicationRunIdSchema,
        Type.Any({ description: 'The ID of the replication run.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ReplicationRunStateSchema,
        Type.Any({ description: 'The state of the replication run.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ReplicationRunTypeSchema,
        Type.Any({ description: 'The type of replication run.' }),
      ]),
    ),
    stageDetails: Type.Optional(
      Type.Intersect([
        ReplicationRunStageDetailsSchema,
        Type.Any({ description: 'Details about the current stage of the replication run.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        ReplicationRunStatusMessageSchema,
        Type.Any({ description: 'The description of the current status of the replication job.' }),
      ]),
    ),
    amiId: Type.Optional(
      Type.Intersect([
        AmiIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Machine Image (AMI) from the replication run.',
        }),
      ]),
    ),
    scheduledStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the next replication run.' }),
      ]),
    ),
    completedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The completion time of the last replication run.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication run.' }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({
          description: 'Indicates whether the replication run should produce an encrypted AMI.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
        }),
      ]),
    ),
  },
  { ref: 'ReplicationRun', description: 'Represents a replication run.' },
)

export type ReplicationRun = Static<typeof ReplicationRunSchema>

export const ReplicationRunListSchema = Type.Array(ReplicationRunSchema, {
  ref: 'ReplicationRunList',
})

export type ReplicationRunList = Static<typeof ReplicationRunListSchema>

export const ReplicationJobSchema = Type.Object(
  {
    replicationJobId: Type.Optional(
      Type.Intersect([
        ReplicationJobIdSchema,
        Type.Any({ description: 'The ID of the replication job.' }),
      ]),
    ),
    serverId: Type.Optional(
      Type.Intersect([ServerIdSchema, Type.Any({ description: 'The ID of the server.' })]),
    ),
    serverType: Type.Optional(
      Type.Intersect([ServerTypeSchema, Type.Any({ description: 'The type of server.' })]),
    ),
    vmServer: Type.Optional(
      Type.Intersect([
        VmServerSchema,
        Type.Any({ description: 'Information about the VM server.' }),
      ]),
    ),
    seedReplicationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The seed replication time.' })]),
    ),
    frequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The time between consecutive replication runs, in hours.' }),
      ]),
    ),
    runOnce: Type.Optional(
      Type.Intersect([
        RunOnceSchema,
        Type.Any({ description: 'Indicates whether to run the replication job one time.' }),
      ]),
    ),
    nextReplicationRunStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the next replication run.' }),
      ]),
    ),
    licenseType: Type.Optional(
      Type.Intersect([
        LicenseTypeSchema,
        Type.Any({
          description:
            'The license type to be used for the AMI created by a successful replication run.',
        }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description: 'The name of the IAM role to be used by Server Migration Service.',
        }),
      ]),
    ),
    latestAmiId: Type.Optional(
      Type.Intersect([
        AmiIdSchema,
        Type.Any({ description: 'The ID of the latest Amazon Machine Image (AMI).' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ReplicationJobStateSchema,
        Type.Any({ description: 'The state of the replication job.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        ReplicationJobStatusMessageSchema,
        Type.Any({ description: 'The description of the current status of the replication job.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication job.' }),
      ]),
    ),
    numberOfRecentAmisToKeep: Type.Optional(
      Type.Intersect([
        NumberOfRecentAmisToKeepSchema,
        Type.Any({
          description:
            "The number of recent AMIs to keep in the customer's account for a replication job. By default, the value is set to zero, meaning that all AMIs are kept.",
        }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({
          description: 'Indicates whether the replication job should produce encrypted AMIs.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following: </p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
        }),
      ]),
    ),
    replicationRunList: Type.Optional(
      Type.Intersect([
        ReplicationRunListSchema,
        Type.Any({ description: 'Information about the replication runs.' }),
      ]),
    ),
  },
  { ref: 'ReplicationJob', description: 'Represents a replication job.' },
)

export type ReplicationJob = Static<typeof ReplicationJobSchema>

export const ReplicationJobListSchema = Type.Array(ReplicationJobSchema, {
  ref: 'ReplicationJobList',
})

export type ReplicationJobList = Static<typeof ReplicationJobListSchema>

export const GetReplicationJobsResponseSchema = Type.Object(
  {
    replicationJobList: Type.Optional(
      Type.Intersect([
        ReplicationJobListSchema,
        Type.Any({ description: 'Information about the replication jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'GetReplicationJobsResponse' },
)

export type GetReplicationJobsResponse = Static<typeof GetReplicationJobsResponseSchema>

export const GetReplicationJobsRequestSchema = Type.Object(
  {
    replicationJobId: Type.Optional(
      Type.Intersect([
        ReplicationJobIdSchema,
        Type.Any({ description: 'The ID of the replication job.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'GetReplicationJobsRequest' },
)

export type GetReplicationJobsRequest = Static<typeof GetReplicationJobsRequestSchema>

export const GetReplicationRunsResponseSchema = Type.Object(
  {
    replicationJob: Type.Optional(
      Type.Intersect([
        ReplicationJobSchema,
        Type.Any({ description: 'Information about the replication job.' }),
      ]),
    ),
    replicationRunList: Type.Optional(
      Type.Intersect([
        ReplicationRunListSchema,
        Type.Any({ description: 'Information about the replication runs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'GetReplicationRunsResponse' },
)

export type GetReplicationRunsResponse = Static<typeof GetReplicationRunsResponseSchema>

export const GetReplicationRunsRequestSchema = Type.Object(
  {
    replicationJobId: Type.Intersect([
      ReplicationJobIdSchema,
      Type.Any({ description: 'The ID of the replication job.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'GetReplicationRunsRequest' },
)

export type GetReplicationRunsRequest = Static<typeof GetReplicationRunsRequestSchema>

export const ServerCatalogStatusSchema = Type.Union(
  [
    Type.Literal('NOT_IMPORTED'),
    Type.Literal('IMPORTING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'ServerCatalogStatus' },
)

export type ServerCatalogStatus = Static<typeof ServerCatalogStatusSchema>

export const GetServersResponseSchema = Type.Object(
  {
    lastModifiedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the server was last modified.' }),
      ]),
    ),
    serverCatalogStatus: Type.Optional(
      Type.Intersect([
        ServerCatalogStatusSchema,
        Type.Any({ description: 'The status of the server catalog.' }),
      ]),
    ),
    serverList: Type.Optional(
      Type.Intersect([
        ServerListSchema,
        Type.Any({ description: 'Information about the servers.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'GetServersResponse' },
)

export type GetServersResponse = Static<typeof GetServersResponseSchema>

export const VmServerAddressListSchema = Type.Array(VmServerAddressSchema, {
  ref: 'VmServerAddressList',
})

export type VmServerAddressList = Static<typeof VmServerAddressListSchema>

export const GetServersRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
      ]),
    ),
    vmServerAddressList: Type.Optional(
      Type.Intersect([
        VmServerAddressListSchema,
        Type.Any({ description: 'The server addresses.' }),
      ]),
    ),
  },
  { ref: 'GetServersRequest' },
)

export type GetServersRequest = Static<typeof GetServersRequestSchema>

export const ImportAppCatalogResponseSchema = Type.Object({}, { ref: 'ImportAppCatalogResponse' })

export type ImportAppCatalogResponse = Static<typeof ImportAppCatalogResponseSchema>

export const ImportAppCatalogRequestSchema = Type.Object(
  {
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            'The name of the service role. If you omit this parameter, we create a service-linked role for Migration Hub in your account. Otherwise, the role that you provide must have the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/new-customer-setup.html#sms-managed">policy and trust policy</a> described in the <i>Migration Hub User Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ImportAppCatalogRequest' },
)

export type ImportAppCatalogRequest = Static<typeof ImportAppCatalogRequestSchema>

export const ImportServerCatalogResponseSchema = Type.Object(
  {},
  { ref: 'ImportServerCatalogResponse' },
)

export type ImportServerCatalogResponse = Static<typeof ImportServerCatalogResponseSchema>

export const ImportServerCatalogRequestSchema = Type.Object(
  {},
  { ref: 'ImportServerCatalogRequest' },
)

export type ImportServerCatalogRequest = Static<typeof ImportServerCatalogRequestSchema>

export const LaunchAppResponseSchema = Type.Object({}, { ref: 'LaunchAppResponse' })

export type LaunchAppResponse = Static<typeof LaunchAppResponseSchema>

export const LaunchAppRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'LaunchAppRequest' },
)

export type LaunchAppRequest = Static<typeof LaunchAppRequestSchema>

export const AppsSchema = Type.Array(AppSummarySchema, { ref: 'Apps' })

export type Apps = Static<typeof AppsSchema>

export const ListAppsResponseSchema = Type.Object(
  {
    apps: Type.Optional(
      Type.Intersect([AppsSchema, Type.Any({ description: 'The application summaries.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListAppsResponse' },
)

export type ListAppsResponse = Static<typeof ListAppsResponseSchema>

export const AppIdsSchema = Type.Array(AppIdSchema, { ref: 'AppIds' })

export type AppIds = Static<typeof AppIdsSchema>

export const ListAppsRequestSchema = Type.Object(
  {
    appIds: Type.Optional(
      Type.Intersect([AppIdsSchema, Type.Any({ description: 'The unique application IDs.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return in a single call. The default value is 100. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAppsRequest' },
)

export type ListAppsRequest = Static<typeof ListAppsRequestSchema>

export const NotifyAppValidationOutputResponseSchema = Type.Object(
  {},
  { ref: 'NotifyAppValidationOutputResponse' },
)

export type NotifyAppValidationOutputResponse = Static<
  typeof NotifyAppValidationOutputResponseSchema
>

export const NotificationContextSchema = Type.Object(
  {
    validationId: Type.Optional(
      Type.Intersect([ValidationIdSchema, Type.Any({ description: 'The ID of the validation.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ValidationStatusSchema,
        Type.Any({ description: 'The status of the validation.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        ValidationStatusMessageSchema,
        Type.Any({ description: 'The status message.' }),
      ]),
    ),
  },
  { ref: 'NotificationContext', description: 'Contains the status of validating an application.' },
)

export type NotificationContext = Static<typeof NotificationContextSchema>

export const NotifyAppValidationOutputRequestSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdWithValidationSchema,
      Type.Any({ description: 'The ID of the application.' }),
    ]),
    notificationContext: Type.Optional(
      Type.Intersect([
        NotificationContextSchema,
        Type.Any({ description: 'The notification information.' }),
      ]),
    ),
  },
  { ref: 'NotifyAppValidationOutputRequest' },
)

export type NotifyAppValidationOutputRequest = Static<typeof NotifyAppValidationOutputRequestSchema>

export const PutAppLaunchConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'PutAppLaunchConfigurationResponse' },
)

export type PutAppLaunchConfigurationResponse = Static<
  typeof PutAppLaunchConfigurationResponseSchema
>

export const PutAppLaunchConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "The name of service role in the customer's account that CloudFormation uses to launch the application.",
        }),
      ]),
    ),
    autoLaunch: Type.Optional(
      Type.Intersect([
        AutoLaunchSchema,
        Type.Any({
          description:
            'Indicates whether the application is configured to launch automatically after replication is complete.',
        }),
      ]),
    ),
    serverGroupLaunchConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupLaunchConfigurationsSchema,
        Type.Any({
          description:
            'Information about the launch configurations for server groups in the application.',
        }),
      ]),
    ),
  },
  { ref: 'PutAppLaunchConfigurationRequest' },
)

export type PutAppLaunchConfigurationRequest = Static<typeof PutAppLaunchConfigurationRequestSchema>

export const PutAppReplicationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'PutAppReplicationConfigurationResponse' },
)

export type PutAppReplicationConfigurationResponse = Static<
  typeof PutAppReplicationConfigurationResponseSchema
>

export const PutAppReplicationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
    serverGroupReplicationConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupReplicationConfigurationsSchema,
        Type.Any({
          description:
            'Information about the replication configurations for server groups in the application.',
        }),
      ]),
    ),
  },
  { ref: 'PutAppReplicationConfigurationRequest' },
)

export type PutAppReplicationConfigurationRequest = Static<
  typeof PutAppReplicationConfigurationRequestSchema
>

export const PutAppValidationConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'PutAppValidationConfigurationResponse' },
)

export type PutAppValidationConfigurationResponse = Static<
  typeof PutAppValidationConfigurationResponseSchema
>

export const PutAppValidationConfigurationRequestSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdWithValidationSchema,
      Type.Any({ description: 'The ID of the application.' }),
    ]),
    appValidationConfigurations: Type.Optional(
      Type.Intersect([
        AppValidationConfigurationsSchema,
        Type.Any({ description: 'The configuration for application validation.' }),
      ]),
    ),
    serverGroupValidationConfigurations: Type.Optional(
      Type.Intersect([
        ServerGroupValidationConfigurationsSchema,
        Type.Any({ description: 'The configuration for instance validation.' }),
      ]),
    ),
  },
  { ref: 'PutAppValidationConfigurationRequest' },
)

export type PutAppValidationConfigurationRequest = Static<
  typeof PutAppValidationConfigurationRequestSchema
>

export const StartAppReplicationResponseSchema = Type.Object(
  {},
  { ref: 'StartAppReplicationResponse' },
)

export type StartAppReplicationResponse = Static<typeof StartAppReplicationResponseSchema>

export const StartAppReplicationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'StartAppReplicationRequest' },
)

export type StartAppReplicationRequest = Static<typeof StartAppReplicationRequestSchema>

export const StartOnDemandAppReplicationResponseSchema = Type.Object(
  {},
  { ref: 'StartOnDemandAppReplicationResponse' },
)

export type StartOnDemandAppReplicationResponse = Static<
  typeof StartOnDemandAppReplicationResponseSchema
>

export const StartOnDemandAppReplicationRequestSchema = Type.Object(
  {
    appId: Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication run.' }),
      ]),
    ),
  },
  { ref: 'StartOnDemandAppReplicationRequest' },
)

export type StartOnDemandAppReplicationRequest = Static<
  typeof StartOnDemandAppReplicationRequestSchema
>

export const StartOnDemandReplicationRunResponseSchema = Type.Object(
  {
    replicationRunId: Type.Optional(
      Type.Intersect([
        ReplicationRunIdSchema,
        Type.Any({ description: 'The ID of the replication run.' }),
      ]),
    ),
  },
  { ref: 'StartOnDemandReplicationRunResponse' },
)

export type StartOnDemandReplicationRunResponse = Static<
  typeof StartOnDemandReplicationRunResponseSchema
>

export const StartOnDemandReplicationRunRequestSchema = Type.Object(
  {
    replicationJobId: Type.Intersect([
      ReplicationJobIdSchema,
      Type.Any({ description: 'The ID of the replication job.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication run.' }),
      ]),
    ),
  },
  { ref: 'StartOnDemandReplicationRunRequest' },
)

export type StartOnDemandReplicationRunRequest = Static<
  typeof StartOnDemandReplicationRunRequestSchema
>

export const ReplicationRunLimitExceededExceptionSchema = Type.Any({
  ref: 'ReplicationRunLimitExceededException',
})

export type ReplicationRunLimitExceededException = Static<
  typeof ReplicationRunLimitExceededExceptionSchema
>

export const DryRunOperationExceptionSchema = Type.Any({ ref: 'DryRunOperationException' })

export type DryRunOperationException = Static<typeof DryRunOperationExceptionSchema>

export const StopAppReplicationResponseSchema = Type.Object(
  {},
  { ref: 'StopAppReplicationResponse' },
)

export type StopAppReplicationResponse = Static<typeof StopAppReplicationResponseSchema>

export const StopAppReplicationRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'StopAppReplicationRequest' },
)

export type StopAppReplicationRequest = Static<typeof StopAppReplicationRequestSchema>

export const TerminateAppResponseSchema = Type.Object({}, { ref: 'TerminateAppResponse' })

export type TerminateAppResponse = Static<typeof TerminateAppResponseSchema>

export const TerminateAppRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
  },
  { ref: 'TerminateAppRequest' },
)

export type TerminateAppRequest = Static<typeof TerminateAppRequestSchema>

export const UpdateAppResponseSchema = Type.Object(
  {
    appSummary: Type.Optional(
      Type.Intersect([
        AppSummarySchema,
        Type.Any({ description: 'A summary description of the application.' }),
      ]),
    ),
    serverGroups: Type.Optional(
      Type.Intersect([
        ServerGroupsSchema,
        Type.Any({ description: 'The updated server groups in the application.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with the application.' }),
      ]),
    ),
  },
  { ref: 'UpdateAppResponse' },
)

export type UpdateAppResponse = Static<typeof UpdateAppResponseSchema>

export const UpdateAppRequestSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.Intersect([AppIdSchema, Type.Any({ description: 'The ID of the application.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        AppNameSchema,
        Type.Any({ description: 'The new name of the application.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AppDescriptionSchema,
        Type.Any({ description: 'The new description of the application.' }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            "The name of the service role in the customer's account used by Server Migration Service.",
        }),
      ]),
    ),
    serverGroups: Type.Optional(
      Type.Intersect([
        ServerGroupsSchema,
        Type.Any({ description: 'The server groups in the application to update.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to associate with the application.' }),
      ]),
    ),
  },
  { ref: 'UpdateAppRequest' },
)

export type UpdateAppRequest = Static<typeof UpdateAppRequestSchema>

export const UpdateReplicationJobResponseSchema = Type.Object(
  {},
  { ref: 'UpdateReplicationJobResponse' },
)

export type UpdateReplicationJobResponse = Static<typeof UpdateReplicationJobResponseSchema>

export const UpdateReplicationJobRequestSchema = Type.Object(
  {
    replicationJobId: Type.Intersect([
      ReplicationJobIdSchema,
      Type.Any({ description: 'The ID of the replication job.' }),
    ]),
    frequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The time between consecutive replication runs, in hours.' }),
      ]),
    ),
    nextReplicationRunStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the next replication run.' }),
      ]),
    ),
    licenseType: Type.Optional(
      Type.Intersect([
        LicenseTypeSchema,
        Type.Any({
          description:
            'The license type to be used for the AMI created by a successful replication run.',
        }),
      ]),
    ),
    roleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description: 'The name of the IAM role to be used by Server Migration Service.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the replication job.' }),
      ]),
    ),
    numberOfRecentAmisToKeep: Type.Optional(
      Type.Intersect([
        NumberOfRecentAmisToKeepSchema,
        Type.Any({
          description:
            'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
        }),
      ]),
    ),
    encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({
          description:
            'When true, the replication job produces encrypted AMIs. For more information, <code>KmsKeyId</code>.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateReplicationJobRequest' },
)

export type UpdateReplicationJobRequest = Static<typeof UpdateReplicationJobRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
