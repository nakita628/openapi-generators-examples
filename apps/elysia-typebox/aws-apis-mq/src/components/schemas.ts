import { t } from 'elysia'

export const StringSchema = t.String()

export const CreateBrokerResponseSchema = t.Object({
  BrokerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const ListOfStringSchema = t.Array(StringSchema)

export const DayOfWeekSchema = t.UnionEnum(
  ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  { default: undefined },
)

export const UserSchema = t.Object(
  {
    ConsoleAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Password: t.Intersect([StringSchema, t.Unknown()]),
    Username: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationUser: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A user associated with the broker. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
  },
)

export const BadRequestExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const AuthenticationStrategySchema = t.UnionEnum(['SIMPLE', 'LDAP'], {
  description:
    'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
  default: undefined,
})

export const TimestampIso8601Schema = t.Date()

export const ConfigurationRevisionSchema = t.Object(
  {
    Created: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Revision: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Returns information about the specified configuration revision.' },
)

export const CreateConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const CreateUserResponseSchema = t.Object({})

export const DeleteBrokerResponseSchema = t.Object({
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteUserResponseSchema = t.Object({})

export const ActionRequiredSchema = t.Object(
  {
    ActionRequiredCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ActionRequiredInfo: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Action required for a broker.' },
)

export const ListOfActionRequiredSchema = t.Array(ActionRequiredSchema)

export const BrokerInstanceSchema = t.Object(
  {
    ConsoleURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returns information about all brokers.' },
)

export const ListOfBrokerInstanceSchema = t.Array(BrokerInstanceSchema)

export const BrokerStateSchema = t.UnionEnum(
  [
    'CREATION_IN_PROGRESS',
    'CREATION_FAILED',
    'DELETION_IN_PROGRESS',
    'RUNNING',
    'REBOOT_IN_PROGRESS',
    'CRITICAL_ACTION_REQUIRED',
    'REPLICA',
  ],
  { description: "The broker's status.", default: undefined },
)

export const ConfigurationIdSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Revision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'A list of information about the configuration.' },
)

export const ListOfConfigurationIdSchema = t.Array(ConfigurationIdSchema)

export const ConfigurationsSchema = t.Object(
  {
    Current: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
    History: t.Optional(t.Intersect([ListOfConfigurationIdSchema, t.Unknown()])),
    Pending: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
  },
  { description: 'Broker configuration information' },
)

export const DeploymentModeSchema = t.UnionEnum(
  ['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ'],
  { description: "The broker's deployment mode.", default: undefined },
)

export const EncryptionOptionsSchema = t.Object(
  {
    KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UseAwsOwnedKey: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'Encryption options for the broker.' },
)

export const EngineTypeSchema = t.UnionEnum(['ACTIVEMQ', 'RABBITMQ'], {
  description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
  default: undefined,
})

export const LdapServerMetadataOutputSchema = t.Object(
  {
    Hosts: t.Intersect([ListOfStringSchema, t.Unknown()]),
    RoleBase: t.Intersect([StringSchema, t.Unknown()]),
    RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleSearchMatching: t.Intersect([StringSchema, t.Unknown()]),
    RoleSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceAccountUsername: t.Intersect([StringSchema, t.Unknown()]),
    UserBase: t.Intersect([StringSchema, t.Unknown()]),
    UserRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserSearchMatching: t.Intersect([StringSchema, t.Unknown()]),
    UserSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
  },
)

export const PendingLogsSchema = t.Object(
  {
    Audit: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    General: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The list of information about logs to be enabled for the specified broker.' },
)

export const LogsSummarySchema = t.Object(
  {
    Audit: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AuditLogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    General: t.Intersect([BooleanSchema, t.Unknown()]),
    GeneralLogGroup: t.Intersect([StringSchema, t.Unknown()]),
    Pending: t.Optional(t.Intersect([PendingLogsSchema, t.Unknown()])),
  },
  {
    description:
      'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
  },
)

export const WeeklyStartTimeSchema = t.Object(
  {
    DayOfWeek: t.Intersect([DayOfWeekSchema, t.Unknown()]),
    TimeOfDay: t.Intersect([StringSchema, t.Unknown()]),
    TimeZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
  },
)

export const BrokerStorageTypeSchema = t.UnionEnum(['EBS', 'EFS'], {
  description:
    "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
  default: undefined,
})

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const ChangeTypeSchema = t.UnionEnum(['CREATE', 'UPDATE', 'DELETE'], {
  description: 'The type of change pending for the ActiveMQ user.',
  default: undefined,
})

export const UserSummarySchema = t.Object(
  {
    PendingChange: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
    Username: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Returns a list of all broker users. Does not apply to RabbitMQ brokers.' },
)

export const ListOfUserSummarySchema = t.Array(UserSummarySchema)

export const DataReplicationCounterpartSchema = t.Object(
  {
    BrokerId: t.Intersect([StringSchema, t.Unknown()]),
    Region: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Specifies a broker in a data replication pair.' },
)

export const DataReplicationMetadataOutputSchema = t.Object(
  {
    DataReplicationCounterpart: t.Optional(
      t.Intersect([DataReplicationCounterpartSchema, t.Unknown()]),
    ),
    DataReplicationRole: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode or pendingDataReplicationMode is set to CRDR.',
  },
)

export const DataReplicationModeSchema = t.UnionEnum(['NONE', 'CRDR'], {
  description: 'Specifies whether a broker is a part of a data replication pair.',
  default: undefined,
})

export const DescribeBrokerResponseSchema = t.Object({
  ActionsRequired: t.Optional(t.Intersect([ListOfActionRequiredSchema, t.Unknown()])),
  AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
  AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  BrokerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BrokerInstances: t.Optional(t.Intersect([ListOfBrokerInstanceSchema, t.Unknown()])),
  BrokerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BrokerState: t.Optional(t.Intersect([BrokerStateSchema, t.Unknown()])),
  Configurations: t.Optional(t.Intersect([ConfigurationsSchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  DeploymentMode: t.Optional(t.Intersect([DeploymentModeSchema, t.Unknown()])),
  EncryptionOptions: t.Optional(t.Intersect([EncryptionOptionsSchema, t.Unknown()])),
  EngineType: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
  EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LdapServerMetadata: t.Optional(t.Intersect([LdapServerMetadataOutputSchema, t.Unknown()])),
  Logs: t.Optional(t.Intersect([LogsSummarySchema, t.Unknown()])),
  MaintenanceWindowStartTime: t.Optional(t.Intersect([WeeklyStartTimeSchema, t.Unknown()])),
  PendingAuthenticationStrategy: t.Optional(
    t.Intersect([AuthenticationStrategySchema, t.Unknown()]),
  ),
  PendingEngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PendingHostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PendingLdapServerMetadata: t.Optional(t.Intersect([LdapServerMetadataOutputSchema, t.Unknown()])),
  PendingSecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  PubliclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  StorageType: t.Optional(t.Intersect([BrokerStorageTypeSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  Users: t.Optional(t.Intersect([ListOfUserSummarySchema, t.Unknown()])),
  DataReplicationMetadata: t.Optional(
    t.Intersect([DataReplicationMetadataOutputSchema, t.Unknown()]),
  ),
  DataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
  PendingDataReplicationMetadata: t.Optional(
    t.Intersect([DataReplicationMetadataOutputSchema, t.Unknown()]),
  ),
  PendingDataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
})

export const EngineVersionSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Id of the engine version.' },
)

export const ListOfEngineVersionSchema = t.Array(EngineVersionSchema)

export const BrokerEngineTypeSchema = t.Object(
  {
    EngineType: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
    EngineVersions: t.Optional(t.Intersect([ListOfEngineVersionSchema, t.Unknown()])),
  },
  { description: 'Types of broker engines.' },
)

export const ListOfBrokerEngineTypeSchema = t.Array(BrokerEngineTypeSchema)

export const IntegerMin5Max100Schema = t.Integer({ minimum: 5, maximum: 100 })

export const DescribeBrokerEngineTypesResponseSchema = t.Object({
  BrokerEngineTypes: t.Optional(t.Intersect([ListOfBrokerEngineTypeSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerMin5Max100Schema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AvailabilityZoneSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Name of the availability zone.' },
)

export const ListOfAvailabilityZoneSchema = t.Array(AvailabilityZoneSchema)

export const ListOfDeploymentModeSchema = t.Array(DeploymentModeSchema)

export const BrokerInstanceOptionSchema = t.Object(
  {
    AvailabilityZones: t.Optional(t.Intersect([ListOfAvailabilityZoneSchema, t.Unknown()])),
    EngineType: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
    HostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([BrokerStorageTypeSchema, t.Unknown()])),
    SupportedDeploymentModes: t.Optional(t.Intersect([ListOfDeploymentModeSchema, t.Unknown()])),
    SupportedEngineVersions: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  },
  { description: 'Option for host instance type.' },
)

export const ListOfBrokerInstanceOptionSchema = t.Array(BrokerInstanceOptionSchema)

export const DescribeBrokerInstanceOptionsResponseSchema = t.Object({
  BrokerInstanceOptions: t.Optional(t.Intersect([ListOfBrokerInstanceOptionSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerMin5Max100Schema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EngineType: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
  EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const DescribeConfigurationRevisionResponseSchema = t.Object({
  ConfigurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Data: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UserPendingChangesSchema = t.Object(
  {
    ConsoleAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    PendingChange: t.Intersect([ChangeTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Returns information about the status of the changes pending for the ActiveMQ user.',
  },
)

export const DescribeUserResponseSchema = t.Object({
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ConsoleAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  Groups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  Pending: t.Optional(t.Intersect([UserPendingChangesSchema, t.Unknown()])),
  Username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ReplicationUser: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const BrokerSummarySchema = t.Object(
  {
    BrokerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BrokerState: t.Optional(t.Intersect([BrokerStateSchema, t.Unknown()])),
    Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
    DeploymentMode: t.Intersect([DeploymentModeSchema, t.Unknown()]),
    EngineType: t.Intersect([EngineTypeSchema, t.Unknown()]),
    HostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Returns information about all brokers.' },
)

export const ListOfBrokerSummarySchema = t.Array(BrokerSummarySchema)

export const ListBrokersResponseSchema = t.Object({
  BrokerSummaries: t.Optional(t.Intersect([ListOfBrokerSummarySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfConfigurationRevisionSchema = t.Array(ConfigurationRevisionSchema)

export const ListConfigurationRevisionsResponseSchema = t.Object({
  ConfigurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Revisions: t.Optional(t.Intersect([ListOfConfigurationRevisionSchema, t.Unknown()])),
})

export const ConfigurationSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    AuthenticationStrategy: t.Intersect([AuthenticationStrategySchema, t.Unknown()]),
    Created: t.Intersect([TimestampIso8601Schema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    EngineType: t.Intersect([EngineTypeSchema, t.Unknown()]),
    EngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LatestRevision: t.Intersect([ConfigurationRevisionSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { description: 'Returns information about all configurations.' },
)

export const ListOfConfigurationSchema = t.Array(ConfigurationSchema)

export const ListConfigurationsResponseSchema = t.Object({
  Configurations: t.Optional(t.Intersect([ListOfConfigurationSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const ListUsersResponseSchema = t.Object({
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MaxResults: t.Optional(t.Intersect([IntegerMin5Max100Schema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Users: t.Optional(t.Intersect([ListOfUserSummarySchema, t.Unknown()])),
})

export const PromoteResponseSchema = t.Object({
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RebootBrokerResponseSchema = t.Object({})

export const LogsSchema = t.Object(
  {
    Audit: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    General: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The list of information about logs to be enabled for the specified broker.' },
)

export const UpdateBrokerResponseSchema = t.Object({
  AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
  AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  BrokerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Configuration: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
  EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  HostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LdapServerMetadata: t.Optional(t.Intersect([LdapServerMetadataOutputSchema, t.Unknown()])),
  Logs: t.Optional(t.Intersect([LogsSchema, t.Unknown()])),
  MaintenanceWindowStartTime: t.Optional(t.Intersect([WeeklyStartTimeSchema, t.Unknown()])),
  SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  DataReplicationMetadata: t.Optional(
    t.Intersect([DataReplicationMetadataOutputSchema, t.Unknown()]),
  ),
  DataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
  PendingDataReplicationMetadata: t.Optional(
    t.Intersect([DataReplicationMetadataOutputSchema, t.Unknown()]),
  ),
  PendingDataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
})

export const SanitizationWarningReasonSchema = t.UnionEnum(
  ['DISALLOWED_ELEMENT_REMOVED', 'DISALLOWED_ATTRIBUTE_REMOVED', 'INVALID_ATTRIBUTE_VALUE_REMOVED'],
  {
    description: 'The reason for which the configuration elements or attributes were sanitized.',
    default: undefined,
  },
)

export const SanitizationWarningSchema = t.Object(
  {
    AttributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElementName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Reason: t.Intersect([SanitizationWarningReasonSchema, t.Unknown()]),
  },
  {
    description:
      'Returns information about the configuration element or attribute that was sanitized in the configuration.',
  },
)

export const ListOfSanitizationWarningSchema = t.Array(SanitizationWarningSchema)

export const UpdateConfigurationResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Created: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LatestRevision: t.Optional(t.Intersect([ConfigurationRevisionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Warnings: t.Optional(t.Intersect([ListOfSanitizationWarningSchema, t.Unknown()])),
})

export const UpdateUserResponseSchema = t.Object({})

export const LdapServerMetadataInputSchema = t.Object(
  {
    Hosts: t.Intersect([ListOfStringSchema, t.Unknown()]),
    RoleBase: t.Intersect([StringSchema, t.Unknown()]),
    RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RoleSearchMatching: t.Intersect([StringSchema, t.Unknown()]),
    RoleSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ServiceAccountPassword: t.Intersect([StringSchema, t.Unknown()]),
    ServiceAccountUsername: t.Intersect([StringSchema, t.Unknown()]),
    UserBase: t.Intersect([StringSchema, t.Unknown()]),
    UserRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserSearchMatching: t.Intersect([StringSchema, t.Unknown()]),
    UserSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
  },
)

export const ListOfUserSchema = t.Array(UserSchema)

export const CreateBrokerRequestSchema = t.Object(
  {
    AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Intersect([BooleanSchema, t.Unknown()]),
    BrokerName: t.Intersect([StringSchema, t.Unknown()]),
    Configuration: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
    CreatorRequestId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DeploymentMode: t.Intersect([DeploymentModeSchema, t.Unknown()]),
    EncryptionOptions: t.Optional(t.Intersect([EncryptionOptionsSchema, t.Unknown()])),
    EngineType: t.Intersect([EngineTypeSchema, t.Unknown()]),
    EngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    HostInstanceType: t.Intersect([StringSchema, t.Unknown()]),
    LdapServerMetadata: t.Optional(t.Intersect([LdapServerMetadataInputSchema, t.Unknown()])),
    Logs: t.Optional(t.Intersect([LogsSchema, t.Unknown()])),
    MaintenanceWindowStartTime: t.Optional(t.Intersect([WeeklyStartTimeSchema, t.Unknown()])),
    PubliclyAccessible: t.Intersect([BooleanSchema, t.Unknown()]),
    SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    StorageType: t.Optional(t.Intersect([BrokerStorageTypeSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Users: t.Intersect([ListOfUserSchema, t.Unknown()]),
    DataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
    DataReplicationPrimaryBrokerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateBrokerRequest', description: 'Creates a broker using the specified properties.' },
)

export const CreateConfigurationRequestSchema = t.Object(
  {
    AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
    EngineType: t.Intersect([EngineTypeSchema, t.Unknown()]),
    EngineVersion: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    title: 'CreateConfigurationRequest',
    description:
      'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
  },
)

export const CreateTagsRequestSchema = t.Object(
  { Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])) },
  { title: 'CreateTagsRequest', description: 'A map of the key-value pairs for the resource tag.' },
)

export const CreateUserRequestSchema = t.Object(
  {
    ConsoleAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Password: t.Intersect([StringSchema, t.Unknown()]),
    ReplicationUser: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateUserRequest', description: 'Creates a new ActiveMQ user.' },
)

export const DeleteBrokerRequestSchema = t.Object({}, { title: 'DeleteBrokerRequest' })

export const DeleteTagsRequestSchema = t.Object({}, { title: 'DeleteTagsRequest' })

export const DeleteUserRequestSchema = t.Object({}, { title: 'DeleteUserRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeBrokerEngineTypesRequestSchema = t.Object(
  {},
  { title: 'DescribeBrokerEngineTypesRequest' },
)

export const DescribeBrokerInstanceOptionsRequestSchema = t.Object(
  {},
  { title: 'DescribeBrokerInstanceOptionsRequest' },
)

export const DescribeBrokerRequestSchema = t.Object({}, { title: 'DescribeBrokerRequest' })

export const DescribeConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeConfigurationRequest' },
)

export const DescribeConfigurationRevisionRequestSchema = t.Object(
  {},
  { title: 'DescribeConfigurationRevisionRequest' },
)

export const DescribeUserRequestSchema = t.Object({}, { title: 'DescribeUserRequest' })

export const ListBrokersRequestSchema = t.Object({}, { title: 'ListBrokersRequest' })

export const ListConfigurationRevisionsRequestSchema = t.Object(
  {},
  { title: 'ListConfigurationRevisionsRequest' },
)

export const ListConfigurationsRequestSchema = t.Object({}, { title: 'ListConfigurationsRequest' })

export const ListTagsRequestSchema = t.Object({}, { title: 'ListTagsRequest' })

export const ListUsersRequestSchema = t.Object({}, { title: 'ListUsersRequest' })

export const PromoteModeSchema = t.UnionEnum(['SWITCHOVER', 'FAILOVER'], {
  description: 'The Promote mode requested.',
  default: undefined,
})

export const PromoteRequestSchema = t.Object(
  { Mode: t.Intersect([PromoteModeSchema, t.Unknown()]) },
  {
    title: 'PromoteRequest',
    description: 'Promotes a data replication replica broker to the primary broker role.',
  },
)

export const RebootBrokerRequestSchema = t.Object({}, { title: 'RebootBrokerRequest' })

export const UpdateBrokerRequestSchema = t.Object(
  {
    AuthenticationStrategy: t.Optional(t.Intersect([AuthenticationStrategySchema, t.Unknown()])),
    AutoMinorVersionUpgrade: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([ConfigurationIdSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HostInstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LdapServerMetadata: t.Optional(t.Intersect([LdapServerMetadataInputSchema, t.Unknown()])),
    Logs: t.Optional(t.Intersect([LogsSchema, t.Unknown()])),
    MaintenanceWindowStartTime: t.Optional(t.Intersect([WeeklyStartTimeSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    DataReplicationMode: t.Optional(t.Intersect([DataReplicationModeSchema, t.Unknown()])),
  },
  {
    title: 'UpdateBrokerRequest',
    description: 'Updates the broker using the specified properties.',
  },
)

export const UpdateConfigurationRequestSchema = t.Object(
  {
    Data: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateConfigurationRequest', description: 'Updates the specified configuration.' },
)

export const UpdateUserRequestSchema = t.Object(
  {
    ConsoleAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationUser: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateUserRequest', description: 'Updates the information for an ActiveMQ user.' },
)
