import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AppIdSchema = type('string').configure({ ref: 'AppId' })

export type AppId = typeof AppIdSchema.infer

export const ImportedAppIdSchema = type('string').configure({ ref: 'ImportedAppId' })

export type ImportedAppId = typeof ImportedAppIdSchema.infer

export const AppNameSchema = type('string').configure({ ref: 'AppName' })

export type AppName = typeof AppNameSchema.infer

export const AppDescriptionSchema = type('string').configure({ ref: 'AppDescription' })

export type AppDescription = typeof AppDescriptionSchema.infer

export const AppStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'DELETED' | 'DELETE_FAILED'",
).configure({ ref: 'AppStatus' })

export type AppStatus = typeof AppStatusSchema.infer

export const AppStatusMessageSchema = type('string').configure({ ref: 'AppStatusMessage' })

export type AppStatusMessage = typeof AppStatusMessageSchema.infer

export const AppReplicationConfigurationStatusSchema = type(
  "'NOT_CONFIGURED' | 'CONFIGURED'",
).configure({ ref: 'AppReplicationConfigurationStatus' })

export type AppReplicationConfigurationStatus = typeof AppReplicationConfigurationStatusSchema.infer

export const AppReplicationStatusSchema = type(
  "'READY_FOR_CONFIGURATION' | 'CONFIGURATION_IN_PROGRESS' | 'CONFIGURATION_INVALID' | 'READY_FOR_REPLICATION' | 'VALIDATION_IN_PROGRESS' | 'REPLICATION_PENDING' | 'REPLICATION_IN_PROGRESS' | 'REPLICATED' | 'PARTIALLY_REPLICATED' | 'DELTA_REPLICATION_IN_PROGRESS' | 'DELTA_REPLICATED' | 'DELTA_REPLICATION_FAILED' | 'REPLICATION_FAILED' | 'REPLICATION_STOPPING' | 'REPLICATION_STOP_FAILED' | 'REPLICATION_STOPPED'",
).configure({ ref: 'AppReplicationStatus' })

export type AppReplicationStatus = typeof AppReplicationStatusSchema.infer

export const AppReplicationStatusMessageSchema = type('string').configure({
  ref: 'AppReplicationStatusMessage',
})

export type AppReplicationStatusMessage = typeof AppReplicationStatusMessageSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AppLaunchConfigurationStatusSchema = type("'NOT_CONFIGURED' | 'CONFIGURED'").configure(
  { ref: 'AppLaunchConfigurationStatus' },
)

export type AppLaunchConfigurationStatus = typeof AppLaunchConfigurationStatusSchema.infer

export const AppLaunchStatusSchema = type(
  "'READY_FOR_CONFIGURATION' | 'CONFIGURATION_IN_PROGRESS' | 'CONFIGURATION_INVALID' | 'READY_FOR_LAUNCH' | 'VALIDATION_IN_PROGRESS' | 'LAUNCH_PENDING' | 'LAUNCH_IN_PROGRESS' | 'LAUNCHED' | 'PARTIALLY_LAUNCHED' | 'DELTA_LAUNCH_IN_PROGRESS' | 'DELTA_LAUNCH_FAILED' | 'LAUNCH_FAILED' | 'TERMINATE_IN_PROGRESS' | 'TERMINATE_FAILED' | 'TERMINATED'",
).configure({ ref: 'AppLaunchStatus' })

export type AppLaunchStatus = typeof AppLaunchStatusSchema.infer

export const AppLaunchStatusMessageSchema = type('string').configure({
  ref: 'AppLaunchStatusMessage',
})

export type AppLaunchStatusMessage = typeof AppLaunchStatusMessageSchema.infer

export const StackNameSchema = type('string').configure({ ref: 'StackName' })

export type StackName = typeof StackNameSchema.infer

export const StackIdSchema = type('string').configure({ ref: 'StackId' })

export type StackId = typeof StackIdSchema.infer

export const LaunchDetailsSchema = type({
  'latestLaunchTime?': type(TimestampSchema).and(
    type('unknown').describe('The latest time that this application was launched successfully.'),
  ),
  'stackName?': type(StackNameSchema).and(
    type('unknown').describe('The name of the latest stack launched for this application.'),
  ),
  'stackId?': type(StackIdSchema).and(
    type('unknown').describe('The ID of the latest stack launched for this application.'),
  ),
})
  .describe('Details about the latest launch of an application.')
  .configure({ ref: 'LaunchDetails' })

export type LaunchDetails = typeof LaunchDetailsSchema.infer

export const RoleNameSchema = type('string').configure({ ref: 'RoleName' })

export type RoleName = typeof RoleNameSchema.infer

export const TotalServerGroupsSchema = type('number.integer').configure({
  ref: 'TotalServerGroups',
})

export type TotalServerGroups = typeof TotalServerGroupsSchema.infer

export const TotalServersSchema = type('number.integer').configure({ ref: 'TotalServers' })

export type TotalServers = typeof TotalServersSchema.infer

export const AppSummarySchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The unique ID of the application.')),
  'importedAppId?': type(ImportedAppIdSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
  'name?': type(AppNameSchema).and(type('unknown').describe('The name of the application.')),
  'description?': type(AppDescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'status?': type(AppStatusSchema).and(type('unknown').describe('Status of the application.')),
  'statusMessage?': type(AppStatusMessageSchema).and(
    type('unknown').describe('A message related to the status of the application'),
  ),
  'replicationConfigurationStatus?': type(AppReplicationConfigurationStatusSchema).and(
    type('unknown').describe('Status of the replication configuration.'),
  ),
  'replicationStatus?': type(AppReplicationStatusSchema).and(
    type('unknown').describe('The replication status of the application.'),
  ),
  'replicationStatusMessage?': type(AppReplicationStatusMessageSchema).and(
    type('unknown').describe('A message related to the replication status of the application.'),
  ),
  'latestReplicationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The timestamp of the application's most recent successful replication.",
    ),
  ),
  'launchConfigurationStatus?': type(AppLaunchConfigurationStatusSchema).and(
    type('unknown').describe('Status of the launch configuration.'),
  ),
  'launchStatus?': type(AppLaunchStatusSchema).and(
    type('unknown').describe('The launch status of the application.'),
  ),
  'launchStatusMessage?': type(AppLaunchStatusMessageSchema).and(
    type('unknown').describe('A message related to the launch status of the application.'),
  ),
  'launchDetails?': type(LaunchDetailsSchema).and(
    type('unknown').describe('Details about the latest launch of the application.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The creation time of the application.'),
  ),
  'lastModified?': type(TimestampSchema).and(
    type('unknown').describe('The last modified time of the application.'),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "The name of the service role in the customer's account used by Server Migration Service.",
    ),
  ),
  'totalServerGroups?': type(TotalServerGroupsSchema).and(
    type('unknown').describe('The number of server groups present in the application.'),
  ),
  'totalServers?': type(TotalServersSchema).and(
    type('unknown').describe('The number of servers present in the application.'),
  ),
})
  .describe('Information about the application.')
  .configure({ ref: 'AppSummary' })

export type AppSummary = typeof AppSummarySchema.infer

export const ServerGroupIdSchema = type('string').configure({ ref: 'ServerGroupId' })

export type ServerGroupId = typeof ServerGroupIdSchema.infer

export const ServerGroupNameSchema = type('string').configure({ ref: 'ServerGroupName' })

export type ServerGroupName = typeof ServerGroupNameSchema.infer

export const ServerIdSchema = type('string').configure({ ref: 'ServerId' })

export type ServerId = typeof ServerIdSchema.infer

export const ServerTypeSchema = type("'VIRTUAL_MACHINE'").configure({ ref: 'ServerType' })

export type ServerType = typeof ServerTypeSchema.infer

export const VmManagerIdSchema = type('string').configure({ ref: 'VmManagerId' })

export type VmManagerId = typeof VmManagerIdSchema.infer

export const VmIdSchema = type('string').configure({ ref: 'VmId' })

export type VmId = typeof VmIdSchema.infer

export const VmServerAddressSchema = type({
  'vmManagerId?': type(VmManagerIdSchema).and(
    type('unknown').describe('The ID of the VM manager.'),
  ),
  'vmId?': type(VmIdSchema).and(type('unknown').describe('The ID of the VM.')),
})
  .describe('Represents a VM server location.')
  .configure({ ref: 'VmServerAddress' })

export type VmServerAddress = typeof VmServerAddressSchema.infer

export const VmNameSchema = type('string').configure({ ref: 'VmName' })

export type VmName = typeof VmNameSchema.infer

export const VmManagerNameSchema = type('string').configure({ ref: 'VmManagerName' })

export type VmManagerName = typeof VmManagerNameSchema.infer

export const VmManagerTypeSchema = type("'VSPHERE' | 'SCVMM' | 'HYPERV-MANAGER'").configure({
  ref: 'VmManagerType',
})

export type VmManagerType = typeof VmManagerTypeSchema.infer

export const VmPathSchema = type('string').configure({ ref: 'VmPath' })

export type VmPath = typeof VmPathSchema.infer

export const VmServerSchema = type({
  'vmServerAddress?': type(VmServerAddressSchema).and(
    type('unknown').describe('The VM server location.'),
  ),
  'vmName?': type(VmNameSchema).and(type('unknown').describe('The name of the VM.')),
  'vmManagerName?': type(VmManagerNameSchema).and(
    type('unknown').describe('The name of the VM manager.'),
  ),
  'vmManagerType?': type(VmManagerTypeSchema).and(
    type('unknown').describe('The type of VM management product.'),
  ),
  'vmPath?': type(VmPathSchema).and(
    type('unknown').describe(
      'The VM folder path in the vCenter Server virtual machine inventory tree.',
    ),
  ),
})
  .describe('Represents a VM server.')
  .configure({ ref: 'VmServer' })

export type VmServer = typeof VmServerSchema.infer

export const ReplicationJobIdSchema = type('string').configure({ ref: 'ReplicationJobId' })

export type ReplicationJobId = typeof ReplicationJobIdSchema.infer

export const ReplicationJobTerminatedSchema = type('boolean').configure({
  ref: 'ReplicationJobTerminated',
})

export type ReplicationJobTerminated = typeof ReplicationJobTerminatedSchema.infer

export const ServerSchema = type({
  'serverId?': type(ServerIdSchema).and(type('unknown').describe('The ID of the server.')),
  'serverType?': type(ServerTypeSchema).and(type('unknown').describe('The type of server.')),
  'vmServer?': type(VmServerSchema).and(
    type('unknown').describe('Information about the VM server.'),
  ),
  'replicationJobId?': type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'replicationJobTerminated?': type(ReplicationJobTerminatedSchema).and(
    type('unknown').describe('Indicates whether the replication job is deleted or failed.'),
  ),
})
  .describe('Represents a server.')
  .configure({ ref: 'Server' })

export type Server = typeof ServerSchema.infer

export const ServerListSchema = type(ServerSchema).array().configure({ ref: 'ServerList' })

export type ServerList = typeof ServerListSchema.infer

export const ServerGroupSchema = type({
  'serverGroupId?': type(ServerGroupIdSchema).and(
    type('unknown').describe('The ID of a server group.'),
  ),
  'name?': type(ServerGroupNameSchema).and(type('unknown').describe('The name of a server group.')),
  'serverList?': type(ServerListSchema).and(
    type('unknown').describe('The servers that belong to a server group.'),
  ),
})
  .describe('Logical grouping of servers.')
  .configure({ ref: 'ServerGroup' })

export type ServerGroup = typeof ServerGroupSchema.infer

export const ServerGroupsSchema = type(ServerGroupSchema).array().configure({ ref: 'ServerGroups' })

export type ServerGroups = typeof ServerGroupsSchema.infer

export const TagKeySchema = type('string').configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'key?': type(TagKeySchema).and(type('unknown').describe('The tag key.')),
  'value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
})
  .describe('Key/value pair that can be assigned to an application.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array().configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const CreateAppResponseSchema = type({
  'appSummary?': type(AppSummarySchema).and(
    type('unknown').describe('A summary description of the application.'),
  ),
  'serverGroups?': type(ServerGroupsSchema).and(
    type('unknown').describe('The server groups included in the application.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the application.'),
  ),
}).configure({ ref: 'CreateAppResponse' })

export type CreateAppResponse = typeof CreateAppResponseSchema.infer

export const ClientTokenSchema = type('string').configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const CreateAppRequestSchema = type({
  'name?': type(AppNameSchema).and(type('unknown').describe('The name of the new application.')),
  'description?': type(AppDescriptionSchema).and(
    type('unknown').describe('The description of the new application'),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "The name of the service role in the customer's account to be used by Server Migration Service.",
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of application creation.',
    ),
  ),
  'serverGroups?': type(ServerGroupsSchema).and(
    type('unknown').describe('The server groups to include in the application.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to be associated with the application.'),
  ),
}).configure({ ref: 'CreateAppRequest' })

export type CreateAppRequest = typeof CreateAppRequestSchema.infer

export const UnauthorizedOperationExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedOperationException',
})

export type UnauthorizedOperationException = typeof UnauthorizedOperationExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidParameterException',
})

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const MissingRequiredParameterExceptionSchema = type('unknown').configure({
  ref: 'MissingRequiredParameterException',
})

export type MissingRequiredParameterException = typeof MissingRequiredParameterExceptionSchema.infer

export const InternalErrorSchema = type('unknown').configure({ ref: 'InternalError' })

export type InternalError = typeof InternalErrorSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown').configure({
  ref: 'OperationNotPermittedException',
})

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const CreateReplicationJobResponseSchema = type({
  'replicationJobId?': type(ReplicationJobIdSchema).and(
    type('unknown').describe('The unique identifier of the replication job.'),
  ),
}).configure({ ref: 'CreateReplicationJobResponse' })

export type CreateReplicationJobResponse = typeof CreateReplicationJobResponseSchema.infer

export const FrequencySchema = type('number.integer').configure({ ref: 'Frequency' })

export type Frequency = typeof FrequencySchema.infer

export const RunOnceSchema = type('boolean').configure({ ref: 'RunOnce' })

export type RunOnce = typeof RunOnceSchema.infer

export const LicenseTypeSchema = type("'AWS' | 'BYOL'").configure({ ref: 'LicenseType' })

export type LicenseType = typeof LicenseTypeSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const NumberOfRecentAmisToKeepSchema = type('number.integer').configure({
  ref: 'NumberOfRecentAmisToKeep',
})

export type NumberOfRecentAmisToKeep = typeof NumberOfRecentAmisToKeepSchema.infer

export const EncryptedSchema = type('boolean').configure({ ref: 'Encrypted' })

export type Encrypted = typeof EncryptedSchema.infer

export const KmsKeyIdSchema = type('string').configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const CreateReplicationJobRequestSchema = type({
  serverId: type(ServerIdSchema).and(type('unknown').describe('The ID of the server.')),
  seedReplicationTime: type(TimestampSchema).and(
    type('unknown').describe('The seed replication time.'),
  ),
  'frequency?': type(FrequencySchema).and(
    type('unknown').describe('The time between consecutive replication runs, in hours.'),
  ),
  'runOnce?': type(RunOnceSchema).and(
    type('unknown').describe('Indicates whether to run the replication job one time.'),
  ),
  'licenseType?': type(LicenseTypeSchema).and(
    type('unknown').describe(
      'The license type to be used for the AMI created by a successful replication run.',
    ),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      'The name of the IAM role to be used by the Server Migration Service.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication job.'),
  ),
  'numberOfRecentAmisToKeep?': type(NumberOfRecentAmisToKeepSchema).and(
    type('unknown').describe(
      'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
    ),
  ),
  'encrypted?': type(EncryptedSchema).and(
    type('unknown').describe('Indicates whether the replication job produces encrypted AMIs.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
    ),
  ),
}).configure({ ref: 'CreateReplicationJobRequest' })

export type CreateReplicationJobRequest = typeof CreateReplicationJobRequestSchema.infer

export const ServerCannotBeReplicatedExceptionSchema = type('unknown').configure({
  ref: 'ServerCannotBeReplicatedException',
})

export type ServerCannotBeReplicatedException = typeof ServerCannotBeReplicatedExceptionSchema.infer

export const ReplicationJobAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ReplicationJobAlreadyExistsException',
})

export type ReplicationJobAlreadyExistsException =
  typeof ReplicationJobAlreadyExistsExceptionSchema.infer

export const NoConnectorsAvailableExceptionSchema = type('unknown').configure({
  ref: 'NoConnectorsAvailableException',
})

export type NoConnectorsAvailableException = typeof NoConnectorsAvailableExceptionSchema.infer

export const TemporarilyUnavailableExceptionSchema = type('unknown').configure({
  ref: 'TemporarilyUnavailableException',
})

export type TemporarilyUnavailableException = typeof TemporarilyUnavailableExceptionSchema.infer

export const DeleteAppResponseSchema = type({}).configure({ ref: 'DeleteAppResponse' })

export type DeleteAppResponse = typeof DeleteAppResponseSchema.infer

export const ForceStopAppReplicationSchema = type('boolean').configure({
  ref: 'ForceStopAppReplication',
})

export type ForceStopAppReplication = typeof ForceStopAppReplicationSchema.infer

export const ForceTerminateAppSchema = type('boolean').configure({ ref: 'ForceTerminateApp' })

export type ForceTerminateApp = typeof ForceTerminateAppSchema.infer

export const DeleteAppRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'forceStopAppReplication?': type(ForceStopAppReplicationSchema).and(
    type('unknown').describe(
      'Indicates whether to stop all replication jobs corresponding to the servers in the application while deleting the application.',
    ),
  ),
  'forceTerminateApp?': type(ForceTerminateAppSchema).and(
    type('unknown').describe(
      'Indicates whether to terminate the stack corresponding to the application while deleting the application.',
    ),
  ),
}).configure({ ref: 'DeleteAppRequest' })

export type DeleteAppRequest = typeof DeleteAppRequestSchema.infer

export const DeleteAppLaunchConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteAppLaunchConfigurationResponse',
})

export type DeleteAppLaunchConfigurationResponse =
  typeof DeleteAppLaunchConfigurationResponseSchema.infer

export const DeleteAppLaunchConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'DeleteAppLaunchConfigurationRequest' })

export type DeleteAppLaunchConfigurationRequest =
  typeof DeleteAppLaunchConfigurationRequestSchema.infer

export const DeleteAppReplicationConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteAppReplicationConfigurationResponse',
})

export type DeleteAppReplicationConfigurationResponse =
  typeof DeleteAppReplicationConfigurationResponseSchema.infer

export const DeleteAppReplicationConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'DeleteAppReplicationConfigurationRequest' })

export type DeleteAppReplicationConfigurationRequest =
  typeof DeleteAppReplicationConfigurationRequestSchema.infer

export const DeleteAppValidationConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteAppValidationConfigurationResponse',
})

export type DeleteAppValidationConfigurationResponse =
  typeof DeleteAppValidationConfigurationResponseSchema.infer

export const AppIdWithValidationSchema = type('string')
  .and(/^app-[0-9a-f]{17}$/)
  .configure({ ref: 'AppIdWithValidation' })

export type AppIdWithValidation = typeof AppIdWithValidationSchema.infer

export const DeleteAppValidationConfigurationRequestSchema = type({
  appId: type(AppIdWithValidationSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
}).configure({ ref: 'DeleteAppValidationConfigurationRequest' })

export type DeleteAppValidationConfigurationRequest =
  typeof DeleteAppValidationConfigurationRequestSchema.infer

export const DeleteReplicationJobResponseSchema = type({}).configure({
  ref: 'DeleteReplicationJobResponse',
})

export type DeleteReplicationJobResponse = typeof DeleteReplicationJobResponseSchema.infer

export const DeleteReplicationJobRequestSchema = type({
  replicationJobId: type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
}).configure({ ref: 'DeleteReplicationJobRequest' })

export type DeleteReplicationJobRequest = typeof DeleteReplicationJobRequestSchema.infer

export const ReplicationJobNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ReplicationJobNotFoundException',
})

export type ReplicationJobNotFoundException = typeof ReplicationJobNotFoundExceptionSchema.infer

export const DeleteServerCatalogResponseSchema = type({}).configure({
  ref: 'DeleteServerCatalogResponse',
})

export type DeleteServerCatalogResponse = typeof DeleteServerCatalogResponseSchema.infer

export const DeleteServerCatalogRequestSchema = type({}).configure({
  ref: 'DeleteServerCatalogRequest',
})

export type DeleteServerCatalogRequest = typeof DeleteServerCatalogRequestSchema.infer

export const DisassociateConnectorResponseSchema = type({}).configure({
  ref: 'DisassociateConnectorResponse',
})

export type DisassociateConnectorResponse = typeof DisassociateConnectorResponseSchema.infer

export const ConnectorIdSchema = type('string').configure({ ref: 'ConnectorId' })

export type ConnectorId = typeof ConnectorIdSchema.infer

export const DisassociateConnectorRequestSchema = type({
  connectorId: type(ConnectorIdSchema).and(type('unknown').describe('The ID of the connector.')),
}).configure({ ref: 'DisassociateConnectorRequest' })

export type DisassociateConnectorRequest = typeof DisassociateConnectorRequestSchema.infer

export const S3BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'S3BucketName' })

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeyNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3KeyName' })

export type S3KeyName = typeof S3KeyNameSchema.infer

export const S3LocationSchema = type({
  'bucket?': type(S3BucketNameSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
  'key?': type(S3KeyNameSchema).and(type('unknown').describe('The Amazon S3 bucket key.')),
})
  .describe('Location of an Amazon S3 object.')
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const GenerateChangeSetResponseSchema = type({
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the Amazon S3 object.'),
  ),
}).configure({ ref: 'GenerateChangeSetResponse' })

export type GenerateChangeSetResponse = typeof GenerateChangeSetResponseSchema.infer

export const OutputFormatSchema = type("'JSON' | 'YAML'").configure({ ref: 'OutputFormat' })

export type OutputFormat = typeof OutputFormatSchema.infer

export const GenerateChangeSetRequestSchema = type({
  'appId?': type(AppIdSchema).and(
    type('unknown').describe('The ID of the application associated with the change set.'),
  ),
  'changesetFormat?': type(OutputFormatSchema).and(
    type('unknown').describe('The format for the change set.'),
  ),
}).configure({ ref: 'GenerateChangeSetRequest' })

export type GenerateChangeSetRequest = typeof GenerateChangeSetRequestSchema.infer

export const GenerateTemplateResponseSchema = type({
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the Amazon S3 object.'),
  ),
}).configure({ ref: 'GenerateTemplateResponse' })

export type GenerateTemplateResponse = typeof GenerateTemplateResponseSchema.infer

export const GenerateTemplateRequestSchema = type({
  'appId?': type(AppIdSchema).and(
    type('unknown').describe(
      'The ID of the application associated with the CloudFormation template.',
    ),
  ),
  'templateFormat?': type(OutputFormatSchema).and(
    type('unknown').describe('The format for generating the CloudFormation template.'),
  ),
}).configure({ ref: 'GenerateTemplateRequest' })

export type GenerateTemplateRequest = typeof GenerateTemplateRequestSchema.infer

export const GetAppResponseSchema = type({
  'appSummary?': type(AppSummarySchema).and(
    type('unknown').describe('Information about the application.'),
  ),
  'serverGroups?': type(ServerGroupsSchema).and(
    type('unknown').describe('The server groups that belong to the application.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the application.'),
  ),
}).configure({ ref: 'GetAppResponse' })

export type GetAppResponse = typeof GetAppResponseSchema.infer

export const GetAppRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'GetAppRequest' })

export type GetAppRequest = typeof GetAppRequestSchema.infer

export const AutoLaunchSchema = type('boolean').configure({ ref: 'AutoLaunch' })

export type AutoLaunch = typeof AutoLaunchSchema.infer

export const LaunchOrderSchema = type('number.integer').configure({ ref: 'LaunchOrder' })

export type LaunchOrder = typeof LaunchOrderSchema.infer

export const LogicalIdSchema = type('string').configure({ ref: 'LogicalId' })

export type LogicalId = typeof LogicalIdSchema.infer

export const VPCSchema = type('string').configure({ ref: 'VPC' })

export type VPC = typeof VPCSchema.infer

export const SubnetSchema = type('string').configure({ ref: 'Subnet' })

export type Subnet = typeof SubnetSchema.infer

export const SecurityGroupSchema = type('string').configure({ ref: 'SecurityGroup' })

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const EC2KeyNameSchema = type('string').configure({ ref: 'EC2KeyName' })

export type EC2KeyName = typeof EC2KeyNameSchema.infer

export const UserDataSchema = type({
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('Amazon S3 location of the user-data script.'),
  ),
})
  .describe(
    'A script that runs on first launch of an Amazon EC2 instance. Used for configuring the server during launch.',
  )
  .configure({ ref: 'UserData' })

export type UserData = typeof UserDataSchema.infer

export const InstanceTypeSchema = type('string').configure({ ref: 'InstanceType' })

export type InstanceType = typeof InstanceTypeSchema.infer

export const AssociatePublicIpAddressSchema = type('boolean').configure({
  ref: 'AssociatePublicIpAddress',
})

export type AssociatePublicIpAddress = typeof AssociatePublicIpAddressSchema.infer

export const ScriptTypeSchema = type("'SHELL_SCRIPT' | 'POWERSHELL_SCRIPT'").configure({
  ref: 'ScriptType',
})

export type ScriptType = typeof ScriptTypeSchema.infer

export const ServerLaunchConfigurationSchema = type({
  'server?': type(ServerSchema).and(
    type('unknown').describe(
      'The ID of the server with which the launch configuration is associated.',
    ),
  ),
  'logicalId?': type(LogicalIdSchema).and(
    type('unknown').describe('The logical ID of the server in the CloudFormation template.'),
  ),
  'vpc?': type(VPCSchema).and(
    type('unknown').describe('The ID of the VPC into which the server should be launched.'),
  ),
  'subnet?': type(SubnetSchema).and(
    type('unknown').describe('The ID of the subnet the server should be launched into.'),
  ),
  'securityGroup?': type(SecurityGroupSchema).and(
    type('unknown').describe('The ID of the security group that applies to the launched server.'),
  ),
  'ec2KeyName?': type(EC2KeyNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon EC2 SSH key to be used for connecting to the launched server.',
    ),
  ),
  'userData?': type(UserDataSchema).and(
    type('unknown').describe(
      'Location of the user-data script to be executed when launching the server.',
    ),
  ),
  'instanceType?': type(InstanceTypeSchema).and(
    type('unknown').describe('The instance type to use when launching the server.'),
  ),
  'associatePublicIpAddress?': type(AssociatePublicIpAddressSchema).and(
    type('unknown').describe(
      'Indicates whether a publicly accessible IP address is created when launching the server.',
    ),
  ),
  'iamInstanceProfileName?': type(RoleNameSchema).and(
    type('unknown').describe('The name of the IAM instance profile.'),
  ),
  'configureScript?': S3LocationSchema,
  'configureScriptType?': type(ScriptTypeSchema).and(
    type('unknown').describe('The type of configuration script.'),
  ),
})
  .describe('Launch configuration for a server.')
  .configure({ ref: 'ServerLaunchConfiguration' })

export type ServerLaunchConfiguration = typeof ServerLaunchConfigurationSchema.infer

export const ServerLaunchConfigurationsSchema = type(ServerLaunchConfigurationSchema)
  .array()
  .configure({ ref: 'ServerLaunchConfigurations' })

export type ServerLaunchConfigurations = typeof ServerLaunchConfigurationsSchema.infer

export const ServerGroupLaunchConfigurationSchema = type({
  'serverGroupId?': type(ServerGroupIdSchema).and(
    type('unknown').describe(
      'The ID of the server group with which the launch configuration is associated.',
    ),
  ),
  'launchOrder?': type(LaunchOrderSchema).and(
    type('unknown').describe('The launch order of servers in the server group.'),
  ),
  'serverLaunchConfigurations?': type(ServerLaunchConfigurationsSchema).and(
    type('unknown').describe('The launch configuration for servers in the server group.'),
  ),
})
  .describe('Launch configuration for a server group.')
  .configure({ ref: 'ServerGroupLaunchConfiguration' })

export type ServerGroupLaunchConfiguration = typeof ServerGroupLaunchConfigurationSchema.infer

export const ServerGroupLaunchConfigurationsSchema = type(ServerGroupLaunchConfigurationSchema)
  .array()
  .configure({ ref: 'ServerGroupLaunchConfigurations' })

export type ServerGroupLaunchConfigurations = typeof ServerGroupLaunchConfigurationsSchema.infer

export const GetAppLaunchConfigurationResponseSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "The name of the service role in the customer's account that CloudFormation uses to launch the application.",
    ),
  ),
  'autoLaunch?': type(AutoLaunchSchema).and(
    type('unknown').describe(
      'Indicates whether the application is configured to launch automatically after replication is complete.',
    ),
  ),
  'serverGroupLaunchConfigurations?': type(ServerGroupLaunchConfigurationsSchema).and(
    type('unknown').describe('The launch configurations for server groups in this application.'),
  ),
}).configure({ ref: 'GetAppLaunchConfigurationResponse' })

export type GetAppLaunchConfigurationResponse = typeof GetAppLaunchConfigurationResponseSchema.infer

export const GetAppLaunchConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'GetAppLaunchConfigurationRequest' })

export type GetAppLaunchConfigurationRequest = typeof GetAppLaunchConfigurationRequestSchema.infer

export const ServerReplicationParametersSchema = type({
  'seedTime?': type(TimestampSchema).and(
    type('unknown').describe('The seed time for creating a replication job for the server.'),
  ),
  'frequency?': type(FrequencySchema).and(
    type('unknown').describe('The frequency of creating replication jobs for the server.'),
  ),
  'runOnce?': type(RunOnceSchema).and(
    type('unknown').describe('Indicates whether to run the replication job one time.'),
  ),
  'licenseType?': type(LicenseTypeSchema).and(
    type('unknown').describe('The license type for creating a replication job for the server.'),
  ),
  'numberOfRecentAmisToKeep?': type(NumberOfRecentAmisToKeepSchema).and(
    type('unknown').describe(
      'The number of recent AMIs to keep when creating a replication job for this server.',
    ),
  ),
  'encrypted?': type(EncryptedSchema).and(
    type('unknown').describe('Indicates whether the replication job produces encrypted AMIs.'),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
    ),
  ),
})
  .describe('The replication parameters for replicating a server.')
  .configure({ ref: 'ServerReplicationParameters' })

export type ServerReplicationParameters = typeof ServerReplicationParametersSchema.infer

export const ServerReplicationConfigurationSchema = type({
  'server?': type(ServerSchema).and(
    type('unknown').describe(
      'The ID of the server with which this replication configuration is associated.',
    ),
  ),
  'serverReplicationParameters?': type(ServerReplicationParametersSchema).and(
    type('unknown').describe('The parameters for replicating the server.'),
  ),
})
  .describe('Replication configuration of a server.')
  .configure({ ref: 'ServerReplicationConfiguration' })

export type ServerReplicationConfiguration = typeof ServerReplicationConfigurationSchema.infer

export const ServerReplicationConfigurationsSchema = type(ServerReplicationConfigurationSchema)
  .array()
  .configure({ ref: 'ServerReplicationConfigurations' })

export type ServerReplicationConfigurations = typeof ServerReplicationConfigurationsSchema.infer

export const ServerGroupReplicationConfigurationSchema = type({
  'serverGroupId?': type(ServerGroupIdSchema).and(
    type('unknown').describe(
      'The ID of the server group with which this replication configuration is associated.',
    ),
  ),
  'serverReplicationConfigurations?': type(ServerReplicationConfigurationsSchema).and(
    type('unknown').describe('The replication configuration for servers in the server group.'),
  ),
})
  .describe('Replication configuration for a server group.')
  .configure({ ref: 'ServerGroupReplicationConfiguration' })

export type ServerGroupReplicationConfiguration =
  typeof ServerGroupReplicationConfigurationSchema.infer

export const ServerGroupReplicationConfigurationsSchema = type(
  ServerGroupReplicationConfigurationSchema,
)
  .array()
  .configure({ ref: 'ServerGroupReplicationConfigurations' })

export type ServerGroupReplicationConfigurations =
  typeof ServerGroupReplicationConfigurationsSchema.infer

export const GetAppReplicationConfigurationResponseSchema = type({
  'serverGroupReplicationConfigurations?': type(ServerGroupReplicationConfigurationsSchema).and(
    type('unknown').describe(
      'The replication configurations associated with server groups in this application.',
    ),
  ),
}).configure({ ref: 'GetAppReplicationConfigurationResponse' })

export type GetAppReplicationConfigurationResponse =
  typeof GetAppReplicationConfigurationResponseSchema.infer

export const GetAppReplicationConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'GetAppReplicationConfigurationRequest' })

export type GetAppReplicationConfigurationRequest =
  typeof GetAppReplicationConfigurationRequestSchema.infer

export const ValidationIdSchema = type('string')
  .and(/^val-[0-9a-f]{17}$/)
  .configure({ ref: 'ValidationId' })

export type ValidationId = typeof ValidationIdSchema.infer

export const NonEmptyStringWithMaxLen255Schema = type('string')
  .and(/^[\S]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'NonEmptyStringWithMaxLen255' })

export type NonEmptyStringWithMaxLen255 = typeof NonEmptyStringWithMaxLen255Schema.infer

export const AppValidationStrategySchema = type("'SSM'").configure({ ref: 'AppValidationStrategy' })

export type AppValidationStrategy = typeof AppValidationStrategySchema.infer

export const SourceSchema = type({ 's3Location?': S3LocationSchema })
  .describe('Contains the location of a validation script.')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const InstanceIdSchema = type('string')
  .and(/(^i-(\w{8}|\w{17})$)|(^mi-\w{17}$)/)
  .configure({ ref: 'InstanceId' })

export type InstanceId = typeof InstanceIdSchema.infer

export const CommandSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64000 || ctx.mustBe('at most 64000 characters'))
  .configure({ ref: 'Command' })

export type Command = typeof CommandSchema.infer

export const ExecutionTimeoutSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 28800',
).configure({ ref: 'ExecutionTimeoutSeconds' })

export type ExecutionTimeoutSeconds = typeof ExecutionTimeoutSecondsSchema.infer

export const BucketNameSchema = type('string').configure({ ref: 'BucketName' })

export type BucketName = typeof BucketNameSchema.infer

export const SSMValidationParametersSchema = type({
  'source?': type(SourceSchema).and(
    type('unknown').describe('The location of the validation script.'),
  ),
  'instanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'The ID of the instance. The instance must have the following tag: UserForSMSApplicationValidation=true.',
    ),
  ),
  'scriptType?': type(ScriptTypeSchema).and(
    type('unknown').describe('The type of validation script.'),
  ),
  'command?': type(CommandSchema).and(
    type('unknown').describe('The command to run the validation script.'),
  ),
  'executionTimeoutSeconds?': type(ExecutionTimeoutSecondsSchema).and(
    type('unknown').describe('The timeout interval, in seconds.'),
  ),
  'outputS3BucketName?': type(BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket for output.'),
  ),
})
  .describe('Contains validation parameters.')
  .configure({ ref: 'SSMValidationParameters' })

export type SSMValidationParameters = typeof SSMValidationParametersSchema.infer

export const AppValidationConfigurationSchema = type({
  'validationId?': type(ValidationIdSchema).and(
    type('unknown').describe('The ID of the validation.'),
  ),
  'name?': type(NonEmptyStringWithMaxLen255Schema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  'appValidationStrategy?': type(AppValidationStrategySchema).and(
    type('unknown').describe('The validation strategy.'),
  ),
  'ssmValidationParameters?': type(SSMValidationParametersSchema).and(
    type('unknown').describe('The validation parameters.'),
  ),
})
  .describe('Configuration for validating an application.')
  .configure({ ref: 'AppValidationConfiguration' })

export type AppValidationConfiguration = typeof AppValidationConfigurationSchema.infer

export const AppValidationConfigurationsSchema = type(AppValidationConfigurationSchema)
  .array()
  .configure({ ref: 'AppValidationConfigurations' })

export type AppValidationConfigurations = typeof AppValidationConfigurationsSchema.infer

export const ServerValidationStrategySchema = type("'USERDATA'").configure({
  ref: 'ServerValidationStrategy',
})

export type ServerValidationStrategy = typeof ServerValidationStrategySchema.infer

export const UserDataValidationParametersSchema = type({
  'source?': type(SourceSchema).and(
    type('unknown').describe('The location of the validation script.'),
  ),
  'scriptType?': type(ScriptTypeSchema).and(
    type('unknown').describe('The type of validation script.'),
  ),
})
  .describe('Contains validation parameters.')
  .configure({ ref: 'UserDataValidationParameters' })

export type UserDataValidationParameters = typeof UserDataValidationParametersSchema.infer

export const ServerValidationConfigurationSchema = type({
  'server?': ServerSchema,
  'validationId?': type(ValidationIdSchema).and(
    type('unknown').describe('The ID of the validation.'),
  ),
  'name?': type(NonEmptyStringWithMaxLen255Schema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  'serverValidationStrategy?': type(ServerValidationStrategySchema).and(
    type('unknown').describe('The validation strategy.'),
  ),
  'userDataValidationParameters?': type(UserDataValidationParametersSchema).and(
    type('unknown').describe('The validation parameters.'),
  ),
})
  .describe('Configuration for validating an instance.')
  .configure({ ref: 'ServerValidationConfiguration' })

export type ServerValidationConfiguration = typeof ServerValidationConfigurationSchema.infer

export const ServerValidationConfigurationsSchema = type(ServerValidationConfigurationSchema)
  .array()
  .configure({ ref: 'ServerValidationConfigurations' })

export type ServerValidationConfigurations = typeof ServerValidationConfigurationsSchema.infer

export const ServerGroupValidationConfigurationSchema = type({
  'serverGroupId?': type(ServerGroupIdSchema).and(
    type('unknown').describe('The ID of the server group.'),
  ),
  'serverValidationConfigurations?': type(ServerValidationConfigurationsSchema).and(
    type('unknown').describe('The validation configuration.'),
  ),
})
  .describe('Configuration for validating an instance.')
  .configure({ ref: 'ServerGroupValidationConfiguration' })

export type ServerGroupValidationConfiguration =
  typeof ServerGroupValidationConfigurationSchema.infer

export const ServerGroupValidationConfigurationsSchema = type(
  ServerGroupValidationConfigurationSchema,
)
  .array()
  .configure({ ref: 'ServerGroupValidationConfigurations' })

export type ServerGroupValidationConfigurations =
  typeof ServerGroupValidationConfigurationsSchema.infer

export const GetAppValidationConfigurationResponseSchema = type({
  'appValidationConfigurations?': type(AppValidationConfigurationsSchema).and(
    type('unknown').describe('The configuration for application validation.'),
  ),
  'serverGroupValidationConfigurations?': type(ServerGroupValidationConfigurationsSchema).and(
    type('unknown').describe('The configuration for instance validation.'),
  ),
}).configure({ ref: 'GetAppValidationConfigurationResponse' })

export type GetAppValidationConfigurationResponse =
  typeof GetAppValidationConfigurationResponseSchema.infer

export const GetAppValidationConfigurationRequestSchema = type({
  appId: type(AppIdWithValidationSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
}).configure({ ref: 'GetAppValidationConfigurationRequest' })

export type GetAppValidationConfigurationRequest =
  typeof GetAppValidationConfigurationRequestSchema.infer

export const ValidationStatusSchema = type(
  "'READY_FOR_VALIDATION' | 'PENDING' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'",
).configure({ ref: 'ValidationStatus' })

export type ValidationStatus = typeof ValidationStatusSchema.infer

export const ValidationStatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))
  .configure({ ref: 'ValidationStatusMessage' })

export type ValidationStatusMessage = typeof ValidationStatusMessageSchema.infer

export const SSMOutputSchema = type({ 's3Location?': S3LocationSchema })
  .describe('Contains the location of validation output.')
  .configure({ ref: 'SSMOutput' })

export type SSMOutput = typeof SSMOutputSchema.infer

export const AppValidationOutputSchema = type({
  'ssmOutput?': type(SSMOutputSchema).and(
    type('unknown').describe('Output from using SSM to validate the application.'),
  ),
})
  .describe('Output from validating an application.')
  .configure({ ref: 'AppValidationOutput' })

export type AppValidationOutput = typeof AppValidationOutputSchema.infer

export const ServerValidationOutputSchema = type({ 'server?': ServerSchema })
  .describe('Contains output from validating an instance.')
  .configure({ ref: 'ServerValidationOutput' })

export type ServerValidationOutput = typeof ServerValidationOutputSchema.infer

export const ValidationOutputSchema = type({
  'validationId?': type(ValidationIdSchema).and(
    type('unknown').describe('The ID of the validation.'),
  ),
  'name?': type(NonEmptyStringWithMaxLen255Schema).and(
    type('unknown').describe('The name of the validation.'),
  ),
  'status?': type(ValidationStatusSchema).and(
    type('unknown').describe('The status of the validation.'),
  ),
  'statusMessage?': type(ValidationStatusMessageSchema).and(
    type('unknown').describe('The status message.'),
  ),
  'latestValidationTime?': type(TimestampSchema).and(
    type('unknown').describe('The latest time that the validation was performed.'),
  ),
  'appValidationOutput?': type(AppValidationOutputSchema).and(
    type('unknown').describe('The output from validating an application.'),
  ),
  'serverValidationOutput?': type(ServerValidationOutputSchema).and(
    type('unknown').describe('The output from validation an instance.'),
  ),
})
  .describe('Contains validation output.')
  .configure({ ref: 'ValidationOutput' })

export type ValidationOutput = typeof ValidationOutputSchema.infer

export const ValidationOutputListSchema = type(ValidationOutputSchema)
  .array()
  .configure({ ref: 'ValidationOutputList' })

export type ValidationOutputList = typeof ValidationOutputListSchema.infer

export const GetAppValidationOutputResponseSchema = type({
  'validationOutputList?': type(ValidationOutputListSchema).and(
    type('unknown').describe('The validation output.'),
  ),
}).configure({ ref: 'GetAppValidationOutputResponse' })

export type GetAppValidationOutputResponse = typeof GetAppValidationOutputResponseSchema.infer

export const GetAppValidationOutputRequestSchema = type({
  appId: type(AppIdWithValidationSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
}).configure({ ref: 'GetAppValidationOutputRequest' })

export type GetAppValidationOutputRequest = typeof GetAppValidationOutputRequestSchema.infer

export const ConnectorVersionSchema = type('string').configure({ ref: 'ConnectorVersion' })

export type ConnectorVersion = typeof ConnectorVersionSchema.infer

export const ConnectorStatusSchema = type("'HEALTHY' | 'UNHEALTHY'").configure({
  ref: 'ConnectorStatus',
})

export type ConnectorStatus = typeof ConnectorStatusSchema.infer

export const ConnectorCapabilitySchema = type(
  "'VSPHERE' | 'SCVMM' | 'HYPERV-MANAGER' | 'SNAPSHOT_BATCHING' | 'SMS_OPTIMIZED'",
).configure({ ref: 'ConnectorCapability' })

export type ConnectorCapability = typeof ConnectorCapabilitySchema.infer

export const ConnectorCapabilityListSchema = type(ConnectorCapabilitySchema)
  .array()
  .configure({ ref: 'ConnectorCapabilityList' })

export type ConnectorCapabilityList = typeof ConnectorCapabilityListSchema.infer

export const IpAddressSchema = type('string').configure({ ref: 'IpAddress' })

export type IpAddress = typeof IpAddressSchema.infer

export const MacAddressSchema = type('string').configure({ ref: 'MacAddress' })

export type MacAddress = typeof MacAddressSchema.infer

export const ConnectorSchema = type({
  'connectorId?': type(ConnectorIdSchema).and(type('unknown').describe('The ID of the connector.')),
  'version?': type(ConnectorVersionSchema).and(type('unknown').describe('The connector version.')),
  'status?': type(ConnectorStatusSchema).and(
    type('unknown').describe('The status of the connector.'),
  ),
  'capabilityList?': type(ConnectorCapabilityListSchema).and(
    type('unknown').describe('The capabilities of the connector.'),
  ),
  'vmManagerName?': type(VmManagerNameSchema).and(
    type('unknown').describe('The name of the VM manager.'),
  ),
  'vmManagerType?': type(VmManagerTypeSchema).and(
    type('unknown').describe('The VM management product.'),
  ),
  'vmManagerId?': type(VmManagerIdSchema).and(
    type('unknown').describe('The ID of the VM manager.'),
  ),
  'ipAddress?': type(IpAddressSchema).and(
    type('unknown').describe('The IP address of the connector.'),
  ),
  'macAddress?': type(MacAddressSchema).and(
    type('unknown').describe('The MAC address of the connector.'),
  ),
  'associatedOn?': type(TimestampSchema).and(
    type('unknown').describe('The time the connector was associated.'),
  ),
})
  .describe('Represents a connector.')
  .configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ConnectorListSchema = type(ConnectorSchema).array().configure({ ref: 'ConnectorList' })

export type ConnectorList = typeof ConnectorListSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const GetConnectorsResponseSchema = type({
  'connectorList?': type(ConnectorListSchema).and(
    type('unknown').describe('Information about the registered connectors.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'GetConnectorsResponse' })

export type GetConnectorsResponse = typeof GetConnectorsResponseSchema.infer

export const MaxResultsSchema = type('number.integer').configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const GetConnectorsRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
}).configure({ ref: 'GetConnectorsRequest' })

export type GetConnectorsRequest = typeof GetConnectorsRequestSchema.infer

export const AmiIdSchema = type('string').configure({ ref: 'AmiId' })

export type AmiId = typeof AmiIdSchema.infer

export const ReplicationJobStateSchema = type(
  "'PENDING' | 'ACTIVE' | 'FAILED' | 'DELETING' | 'DELETED' | 'COMPLETED' | 'PAUSED_ON_FAILURE' | 'FAILING'",
).configure({ ref: 'ReplicationJobState' })

export type ReplicationJobState = typeof ReplicationJobStateSchema.infer

export const ReplicationJobStatusMessageSchema = type('string').configure({
  ref: 'ReplicationJobStatusMessage',
})

export type ReplicationJobStatusMessage = typeof ReplicationJobStatusMessageSchema.infer

export const ReplicationRunIdSchema = type('string').configure({ ref: 'ReplicationRunId' })

export type ReplicationRunId = typeof ReplicationRunIdSchema.infer

export const ReplicationRunStateSchema = type(
  "'PENDING' | 'MISSED' | 'ACTIVE' | 'FAILED' | 'COMPLETED' | 'DELETING' | 'DELETED'",
).configure({ ref: 'ReplicationRunState' })

export type ReplicationRunState = typeof ReplicationRunStateSchema.infer

export const ReplicationRunTypeSchema = type("'ON_DEMAND' | 'AUTOMATIC'").configure({
  ref: 'ReplicationRunType',
})

export type ReplicationRunType = typeof ReplicationRunTypeSchema.infer

export const ReplicationRunStageSchema = type('string').configure({ ref: 'ReplicationRunStage' })

export type ReplicationRunStage = typeof ReplicationRunStageSchema.infer

export const ReplicationRunStageProgressSchema = type('string').configure({
  ref: 'ReplicationRunStageProgress',
})

export type ReplicationRunStageProgress = typeof ReplicationRunStageProgressSchema.infer

export const ReplicationRunStageDetailsSchema = type({
  'stage?': type(ReplicationRunStageSchema).and(
    type('unknown').describe('The current stage of a replication run.'),
  ),
  'stageProgress?': type(ReplicationRunStageProgressSchema).and(
    type('unknown').describe('The progress of the current stage of a replication run.'),
  ),
})
  .describe('Details of the current stage of a replication run.')
  .configure({ ref: 'ReplicationRunStageDetails' })

export type ReplicationRunStageDetails = typeof ReplicationRunStageDetailsSchema.infer

export const ReplicationRunStatusMessageSchema = type('string').configure({
  ref: 'ReplicationRunStatusMessage',
})

export type ReplicationRunStatusMessage = typeof ReplicationRunStatusMessageSchema.infer

export const ReplicationRunSchema = type({
  'replicationRunId?': type(ReplicationRunIdSchema).and(
    type('unknown').describe('The ID of the replication run.'),
  ),
  'state?': type(ReplicationRunStateSchema).and(
    type('unknown').describe('The state of the replication run.'),
  ),
  'type?': type(ReplicationRunTypeSchema).and(
    type('unknown').describe('The type of replication run.'),
  ),
  'stageDetails?': type(ReplicationRunStageDetailsSchema).and(
    type('unknown').describe('Details about the current stage of the replication run.'),
  ),
  'statusMessage?': type(ReplicationRunStatusMessageSchema).and(
    type('unknown').describe('The description of the current status of the replication job.'),
  ),
  'amiId?': type(AmiIdSchema).and(
    type('unknown').describe('The ID of the Amazon Machine Image (AMI) from the replication run.'),
  ),
  'scheduledStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the next replication run.'),
  ),
  'completedTime?': type(TimestampSchema).and(
    type('unknown').describe('The completion time of the last replication run.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication run.'),
  ),
  'encrypted?': type(EncryptedSchema).and(
    type('unknown').describe(
      'Indicates whether the replication run should produce an encrypted AMI.',
    ),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p> If encrypted is <i>true</i> but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used. </p>",
    ),
  ),
})
  .describe('Represents a replication run.')
  .configure({ ref: 'ReplicationRun' })

export type ReplicationRun = typeof ReplicationRunSchema.infer

export const ReplicationRunListSchema = type(ReplicationRunSchema)
  .array()
  .configure({ ref: 'ReplicationRunList' })

export type ReplicationRunList = typeof ReplicationRunListSchema.infer

export const ReplicationJobSchema = type({
  'replicationJobId?': type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'serverId?': type(ServerIdSchema).and(type('unknown').describe('The ID of the server.')),
  'serverType?': type(ServerTypeSchema).and(type('unknown').describe('The type of server.')),
  'vmServer?': type(VmServerSchema).and(
    type('unknown').describe('Information about the VM server.'),
  ),
  'seedReplicationTime?': type(TimestampSchema).and(
    type('unknown').describe('The seed replication time.'),
  ),
  'frequency?': type(FrequencySchema).and(
    type('unknown').describe('The time between consecutive replication runs, in hours.'),
  ),
  'runOnce?': type(RunOnceSchema).and(
    type('unknown').describe('Indicates whether to run the replication job one time.'),
  ),
  'nextReplicationRunStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the next replication run.'),
  ),
  'licenseType?': type(LicenseTypeSchema).and(
    type('unknown').describe(
      'The license type to be used for the AMI created by a successful replication run.',
    ),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe('The name of the IAM role to be used by Server Migration Service.'),
  ),
  'latestAmiId?': type(AmiIdSchema).and(
    type('unknown').describe('The ID of the latest Amazon Machine Image (AMI).'),
  ),
  'state?': type(ReplicationJobStateSchema).and(
    type('unknown').describe('The state of the replication job.'),
  ),
  'statusMessage?': type(ReplicationJobStatusMessageSchema).and(
    type('unknown').describe('The description of the current status of the replication job.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication job.'),
  ),
  'numberOfRecentAmisToKeep?': type(NumberOfRecentAmisToKeepSchema).and(
    type('unknown').describe(
      "The number of recent AMIs to keep in the customer's account for a replication job. By default, the value is set to zero, meaning that all AMIs are kept.",
    ),
  ),
  'encrypted?': type(EncryptedSchema).and(
    type('unknown').describe(
      'Indicates whether the replication job should produce encrypted AMIs.',
    ),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following: </p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
    ),
  ),
  'replicationRunList?': type(ReplicationRunListSchema).and(
    type('unknown').describe('Information about the replication runs.'),
  ),
})
  .describe('Represents a replication job.')
  .configure({ ref: 'ReplicationJob' })

export type ReplicationJob = typeof ReplicationJobSchema.infer

export const ReplicationJobListSchema = type(ReplicationJobSchema)
  .array()
  .configure({ ref: 'ReplicationJobList' })

export type ReplicationJobList = typeof ReplicationJobListSchema.infer

export const GetReplicationJobsResponseSchema = type({
  'replicationJobList?': type(ReplicationJobListSchema).and(
    type('unknown').describe('Information about the replication jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'GetReplicationJobsResponse' })

export type GetReplicationJobsResponse = typeof GetReplicationJobsResponseSchema.infer

export const GetReplicationJobsRequestSchema = type({
  'replicationJobId?': type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
}).configure({ ref: 'GetReplicationJobsRequest' })

export type GetReplicationJobsRequest = typeof GetReplicationJobsRequestSchema.infer

export const GetReplicationRunsResponseSchema = type({
  'replicationJob?': type(ReplicationJobSchema).and(
    type('unknown').describe('Information about the replication job.'),
  ),
  'replicationRunList?': type(ReplicationRunListSchema).and(
    type('unknown').describe('Information about the replication runs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'GetReplicationRunsResponse' })

export type GetReplicationRunsResponse = typeof GetReplicationRunsResponseSchema.infer

export const GetReplicationRunsRequestSchema = type({
  replicationJobId: type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
}).configure({ ref: 'GetReplicationRunsRequest' })

export type GetReplicationRunsRequest = typeof GetReplicationRunsRequestSchema.infer

export const ServerCatalogStatusSchema = type(
  "'NOT_IMPORTED' | 'IMPORTING' | 'AVAILABLE' | 'DELETED' | 'EXPIRED'",
).configure({ ref: 'ServerCatalogStatus' })

export type ServerCatalogStatus = typeof ServerCatalogStatusSchema.infer

export const GetServersResponseSchema = type({
  'lastModifiedOn?': type(TimestampSchema).and(
    type('unknown').describe('The time when the server was last modified.'),
  ),
  'serverCatalogStatus?': type(ServerCatalogStatusSchema).and(
    type('unknown').describe('The status of the server catalog.'),
  ),
  'serverList?': type(ServerListSchema).and(
    type('unknown').describe('Information about the servers.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'GetServersResponse' })

export type GetServersResponse = typeof GetServersResponseSchema.infer

export const VmServerAddressListSchema = type(VmServerAddressSchema)
  .array()
  .configure({ ref: 'VmServerAddressList' })

export type VmServerAddressList = typeof VmServerAddressListSchema.infer

export const GetServersRequestSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. The default value is 50. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
    ),
  ),
  'vmServerAddressList?': type(VmServerAddressListSchema).and(
    type('unknown').describe('The server addresses.'),
  ),
}).configure({ ref: 'GetServersRequest' })

export type GetServersRequest = typeof GetServersRequestSchema.infer

export const ImportAppCatalogResponseSchema = type({}).configure({
  ref: 'ImportAppCatalogResponse',
})

export type ImportAppCatalogResponse = typeof ImportAppCatalogResponseSchema.infer

export const ImportAppCatalogRequestSchema = type({
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      'The name of the service role. If you omit this parameter, we create a service-linked role for Migration Hub in your account. Otherwise, the role that you provide must have the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/new-customer-setup.html#sms-managed">policy and trust policy</a> described in the <i>Migration Hub User Guide</i>.',
    ),
  ),
}).configure({ ref: 'ImportAppCatalogRequest' })

export type ImportAppCatalogRequest = typeof ImportAppCatalogRequestSchema.infer

export const ImportServerCatalogResponseSchema = type({}).configure({
  ref: 'ImportServerCatalogResponse',
})

export type ImportServerCatalogResponse = typeof ImportServerCatalogResponseSchema.infer

export const ImportServerCatalogRequestSchema = type({}).configure({
  ref: 'ImportServerCatalogRequest',
})

export type ImportServerCatalogRequest = typeof ImportServerCatalogRequestSchema.infer

export const LaunchAppResponseSchema = type({}).configure({ ref: 'LaunchAppResponse' })

export type LaunchAppResponse = typeof LaunchAppResponseSchema.infer

export const LaunchAppRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'LaunchAppRequest' })

export type LaunchAppRequest = typeof LaunchAppRequestSchema.infer

export const AppsSchema = type(AppSummarySchema).array().configure({ ref: 'Apps' })

export type Apps = typeof AppsSchema.infer

export const ListAppsResponseSchema = type({
  'apps?': type(AppsSchema).and(type('unknown').describe('The application summaries.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token required to retrieve the next set of results. This value is null when there are no more results to return.',
    ),
  ),
}).configure({ ref: 'ListAppsResponse' })

export type ListAppsResponse = typeof ListAppsResponseSchema.infer

export const AppIdsSchema = type(AppIdSchema).array().configure({ ref: 'AppIds' })

export type AppIds = typeof AppIdsSchema.infer

export const ListAppsRequestSchema = type({
  'appIds?': type(AppIdsSchema).and(type('unknown').describe('The unique application IDs.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. The default value is 100. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value. ',
    ),
  ),
}).configure({ ref: 'ListAppsRequest' })

export type ListAppsRequest = typeof ListAppsRequestSchema.infer

export const NotifyAppValidationOutputResponseSchema = type({}).configure({
  ref: 'NotifyAppValidationOutputResponse',
})

export type NotifyAppValidationOutputResponse = typeof NotifyAppValidationOutputResponseSchema.infer

export const NotificationContextSchema = type({
  'validationId?': type(ValidationIdSchema).and(
    type('unknown').describe('The ID of the validation.'),
  ),
  'status?': type(ValidationStatusSchema).and(
    type('unknown').describe('The status of the validation.'),
  ),
  'statusMessage?': type(ValidationStatusMessageSchema).and(
    type('unknown').describe('The status message.'),
  ),
})
  .describe('Contains the status of validating an application.')
  .configure({ ref: 'NotificationContext' })

export type NotificationContext = typeof NotificationContextSchema.infer

export const NotifyAppValidationOutputRequestSchema = type({
  appId: type(AppIdWithValidationSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
  'notificationContext?': type(NotificationContextSchema).and(
    type('unknown').describe('The notification information.'),
  ),
}).configure({ ref: 'NotifyAppValidationOutputRequest' })

export type NotifyAppValidationOutputRequest = typeof NotifyAppValidationOutputRequestSchema.infer

export const PutAppLaunchConfigurationResponseSchema = type({}).configure({
  ref: 'PutAppLaunchConfigurationResponse',
})

export type PutAppLaunchConfigurationResponse = typeof PutAppLaunchConfigurationResponseSchema.infer

export const PutAppLaunchConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "The name of service role in the customer's account that CloudFormation uses to launch the application.",
    ),
  ),
  'autoLaunch?': type(AutoLaunchSchema).and(
    type('unknown').describe(
      'Indicates whether the application is configured to launch automatically after replication is complete.',
    ),
  ),
  'serverGroupLaunchConfigurations?': type(ServerGroupLaunchConfigurationsSchema).and(
    type('unknown').describe(
      'Information about the launch configurations for server groups in the application.',
    ),
  ),
}).configure({ ref: 'PutAppLaunchConfigurationRequest' })

export type PutAppLaunchConfigurationRequest = typeof PutAppLaunchConfigurationRequestSchema.infer

export const PutAppReplicationConfigurationResponseSchema = type({}).configure({
  ref: 'PutAppReplicationConfigurationResponse',
})

export type PutAppReplicationConfigurationResponse =
  typeof PutAppReplicationConfigurationResponseSchema.infer

export const PutAppReplicationConfigurationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'serverGroupReplicationConfigurations?': type(ServerGroupReplicationConfigurationsSchema).and(
    type('unknown').describe(
      'Information about the replication configurations for server groups in the application.',
    ),
  ),
}).configure({ ref: 'PutAppReplicationConfigurationRequest' })

export type PutAppReplicationConfigurationRequest =
  typeof PutAppReplicationConfigurationRequestSchema.infer

export const PutAppValidationConfigurationResponseSchema = type({}).configure({
  ref: 'PutAppValidationConfigurationResponse',
})

export type PutAppValidationConfigurationResponse =
  typeof PutAppValidationConfigurationResponseSchema.infer

export const PutAppValidationConfigurationRequestSchema = type({
  appId: type(AppIdWithValidationSchema).and(
    type('unknown').describe('The ID of the application.'),
  ),
  'appValidationConfigurations?': type(AppValidationConfigurationsSchema).and(
    type('unknown').describe('The configuration for application validation.'),
  ),
  'serverGroupValidationConfigurations?': type(ServerGroupValidationConfigurationsSchema).and(
    type('unknown').describe('The configuration for instance validation.'),
  ),
}).configure({ ref: 'PutAppValidationConfigurationRequest' })

export type PutAppValidationConfigurationRequest =
  typeof PutAppValidationConfigurationRequestSchema.infer

export const StartAppReplicationResponseSchema = type({}).configure({
  ref: 'StartAppReplicationResponse',
})

export type StartAppReplicationResponse = typeof StartAppReplicationResponseSchema.infer

export const StartAppReplicationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'StartAppReplicationRequest' })

export type StartAppReplicationRequest = typeof StartAppReplicationRequestSchema.infer

export const StartOnDemandAppReplicationResponseSchema = type({}).configure({
  ref: 'StartOnDemandAppReplicationResponse',
})

export type StartOnDemandAppReplicationResponse =
  typeof StartOnDemandAppReplicationResponseSchema.infer

export const StartOnDemandAppReplicationRequestSchema = type({
  appId: type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication run.'),
  ),
}).configure({ ref: 'StartOnDemandAppReplicationRequest' })

export type StartOnDemandAppReplicationRequest =
  typeof StartOnDemandAppReplicationRequestSchema.infer

export const StartOnDemandReplicationRunResponseSchema = type({
  'replicationRunId?': type(ReplicationRunIdSchema).and(
    type('unknown').describe('The ID of the replication run.'),
  ),
}).configure({ ref: 'StartOnDemandReplicationRunResponse' })

export type StartOnDemandReplicationRunResponse =
  typeof StartOnDemandReplicationRunResponseSchema.infer

export const StartOnDemandReplicationRunRequestSchema = type({
  replicationJobId: type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication run.'),
  ),
}).configure({ ref: 'StartOnDemandReplicationRunRequest' })

export type StartOnDemandReplicationRunRequest =
  typeof StartOnDemandReplicationRunRequestSchema.infer

export const ReplicationRunLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ReplicationRunLimitExceededException',
})

export type ReplicationRunLimitExceededException =
  typeof ReplicationRunLimitExceededExceptionSchema.infer

export const DryRunOperationExceptionSchema = type('unknown').configure({
  ref: 'DryRunOperationException',
})

export type DryRunOperationException = typeof DryRunOperationExceptionSchema.infer

export const StopAppReplicationResponseSchema = type({}).configure({
  ref: 'StopAppReplicationResponse',
})

export type StopAppReplicationResponse = typeof StopAppReplicationResponseSchema.infer

export const StopAppReplicationRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'StopAppReplicationRequest' })

export type StopAppReplicationRequest = typeof StopAppReplicationRequestSchema.infer

export const TerminateAppResponseSchema = type({}).configure({ ref: 'TerminateAppResponse' })

export type TerminateAppResponse = typeof TerminateAppResponseSchema.infer

export const TerminateAppRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
}).configure({ ref: 'TerminateAppRequest' })

export type TerminateAppRequest = typeof TerminateAppRequestSchema.infer

export const UpdateAppResponseSchema = type({
  'appSummary?': type(AppSummarySchema).and(
    type('unknown').describe('A summary description of the application.'),
  ),
  'serverGroups?': type(ServerGroupsSchema).and(
    type('unknown').describe('The updated server groups in the application.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with the application.'),
  ),
}).configure({ ref: 'UpdateAppResponse' })

export type UpdateAppResponse = typeof UpdateAppResponseSchema.infer

export const UpdateAppRequestSchema = type({
  'appId?': type(AppIdSchema).and(type('unknown').describe('The ID of the application.')),
  'name?': type(AppNameSchema).and(type('unknown').describe('The new name of the application.')),
  'description?': type(AppDescriptionSchema).and(
    type('unknown').describe('The new description of the application.'),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "The name of the service role in the customer's account used by Server Migration Service.",
    ),
  ),
  'serverGroups?': type(ServerGroupsSchema).and(
    type('unknown').describe('The server groups in the application to update.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to associate with the application.'),
  ),
}).configure({ ref: 'UpdateAppRequest' })

export type UpdateAppRequest = typeof UpdateAppRequestSchema.infer

export const UpdateReplicationJobResponseSchema = type({}).configure({
  ref: 'UpdateReplicationJobResponse',
})

export type UpdateReplicationJobResponse = typeof UpdateReplicationJobResponseSchema.infer

export const UpdateReplicationJobRequestSchema = type({
  replicationJobId: type(ReplicationJobIdSchema).and(
    type('unknown').describe('The ID of the replication job.'),
  ),
  'frequency?': type(FrequencySchema).and(
    type('unknown').describe('The time between consecutive replication runs, in hours.'),
  ),
  'nextReplicationRunStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the next replication run.'),
  ),
  'licenseType?': type(LicenseTypeSchema).and(
    type('unknown').describe(
      'The license type to be used for the AMI created by a successful replication run.',
    ),
  ),
  'roleName?': type(RoleNameSchema).and(
    type('unknown').describe('The name of the IAM role to be used by Server Migration Service.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the replication job.'),
  ),
  'numberOfRecentAmisToKeep?': type(NumberOfRecentAmisToKeepSchema).and(
    type('unknown').describe(
      'The maximum number of SMS-created AMIs to retain. The oldest is deleted after the maximum number is reached and a new AMI is created.',
    ),
  ),
  'encrypted?': type(EncryptedSchema).and(
    type('unknown').describe(
      'When true, the replication job produces encrypted AMIs. For more information, <code>KmsKeyId</code>.',
    ),
  ),
  'kmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the KMS key for replication jobs that produce encrypted AMIs. This value can be any of the following:</p> <ul> <li> <p>KMS key ID</p> </li> <li> <p>KMS key alias</p> </li> <li> <p>ARN referring to the KMS key ID</p> </li> <li> <p>ARN referring to the KMS key alias</p> </li> </ul> <p>If encrypted is enabled but a KMS key ID is not specified, the customer's default KMS key for Amazon EBS is used.</p>",
    ),
  ),
}).configure({ ref: 'UpdateReplicationJobRequest' })

export type UpdateReplicationJobRequest = typeof UpdateReplicationJobRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
