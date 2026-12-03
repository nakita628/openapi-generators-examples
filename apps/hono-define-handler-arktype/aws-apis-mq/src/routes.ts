import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CreateBrokerResponseSchema = type({
  'BrokerArn?': type(StringSchema).and(
    type('unknown').describe("The broker's Amazon Resource Name (ARN)."),
  ),
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the broker.'),
  ),
})

export type CreateBrokerResponse = typeof CreateBrokerResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const DayOfWeekSchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const UserSchema = type({
  'ConsoleAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables access to the ActiveMQ Web Console for the ActiveMQ user. Does not apply to RabbitMQ brokers.',
    ),
  ),
  'Groups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long. Does not apply to RabbitMQ brokers.',
    ),
  ),
  Password: type(StringSchema).and(
    type('unknown').describe(
      'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
    ),
  ),
  Username: type(StringSchema).and(
    type('unknown').describe(
      '<p>The username of the broker user. The following restrictions apply to broker usernames:</p> <ul><li><p>For Amazon MQ for ActiveMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.</p></li> <li><p>para>For Amazon MQ for RabbitMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores (- . _). This value must not contain a tilde (~) character. Amazon MQ prohibts using guest as a valid usename. This value must be 2-100 characters long.</p></para></li></ul> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker usernames. Broker usernames are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker usernames are not intended to be used for private or sensitive data.</p></important>',
    ),
  ),
  'ReplicationUser?': type(BooleanSchema).and(
    type('unknown').describe('Defines if this user is intended for CRDR replication purposes.'),
  ),
}).describe(
  'A user associated with the broker. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
)

export type User = typeof UserSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const AuthenticationStrategySchema = type("'SIMPLE' | 'LDAP'").describe(
  'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
)

export type AuthenticationStrategy = typeof AuthenticationStrategySchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const ConfigurationRevisionSchema = type({
  Created: type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration revision.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the configuration revision.'),
  ),
  Revision: type(IntegerSchema).and(
    type('unknown').describe('Required. The revision number of the configuration.'),
  ),
}).describe('Returns information about the specified configuration revision.')

export type ConfigurationRevision = typeof ConfigurationRevisionSchema.infer

export const CreateConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('Required. The Amazon Resource Name (ARN) of the configuration.'),
  ),
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
    ),
  ),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The unique ID that Amazon MQ generates for the configuration.',
    ),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe('The latest revision of the configuration.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    ),
  ),
})

export type CreateConfigurationResponse = typeof CreateConfigurationResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const CreateUserResponseSchema = type({})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const DeleteBrokerResponseSchema = type({
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the broker.'),
  ),
})

export type DeleteBrokerResponse = typeof DeleteBrokerResponseSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const ActionRequiredSchema = type({
  'ActionRequiredCode?': type(StringSchema).and(
    type('unknown').describe(
      'The code you can use to find instructions on the action required to resolve your broker issue.',
    ),
  ),
  'ActionRequiredInfo?': type(StringSchema).and(
    type('unknown').describe('Information about the action required to resolve your broker issue.'),
  ),
}).describe('Action required for a broker.')

export type ActionRequired = typeof ActionRequiredSchema.infer

export const ListOfActionRequiredSchema = type(ActionRequiredSchema).array()

export type ListOfActionRequired = typeof ListOfActionRequiredSchema.infer

export const BrokerInstanceSchema = type({
  'ConsoleURL?': type(StringSchema).and(type('unknown').describe('The brokers web console URL.')),
  'Endpoints?': type(ListOfStringSchema).and(
    type('unknown').describe("The broker's wire-level protocol endpoints."),
  ),
  'IpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address of the Elastic Network Interface (ENI) attached to the broker. Does not apply to RabbitMQ brokers.',
    ),
  ),
}).describe('Returns information about all brokers.')

export type BrokerInstance = typeof BrokerInstanceSchema.infer

export const ListOfBrokerInstanceSchema = type(BrokerInstanceSchema).array()

export type ListOfBrokerInstance = typeof ListOfBrokerInstanceSchema.infer

export const BrokerStateSchema = type(
  "'CREATION_IN_PROGRESS' | 'CREATION_FAILED' | 'DELETION_IN_PROGRESS' | 'RUNNING' | 'REBOOT_IN_PROGRESS' | 'CRITICAL_ACTION_REQUIRED' | 'REPLICA'",
).describe("The broker's status.")

export type BrokerState = typeof BrokerStateSchema.infer

export const ConfigurationIdSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'Required. The unique ID that Amazon MQ generates for the configuration.',
    ),
  ),
  'Revision?': type(IntegerSchema).and(
    type('unknown').describe('The revision number of the configuration.'),
  ),
}).describe('A list of information about the configuration.')

export type ConfigurationId = typeof ConfigurationIdSchema.infer

export const ListOfConfigurationIdSchema = type(ConfigurationIdSchema).array()

export type ListOfConfigurationId = typeof ListOfConfigurationIdSchema.infer

export const ConfigurationsSchema = type({
  'Current?': type(ConfigurationIdSchema).and(
    type('unknown').describe("The broker's current configuration."),
  ),
  'History?': type(ListOfConfigurationIdSchema).and(
    type('unknown').describe('The history of configurations applied to the broker.'),
  ),
  'Pending?': type(ConfigurationIdSchema).and(
    type('unknown').describe("The broker's pending configuration."),
  ),
}).describe('Broker configuration information')

export type Configurations = typeof ConfigurationsSchema.infer

export const DeploymentModeSchema = type(
  "'SINGLE_INSTANCE' | 'ACTIVE_STANDBY_MULTI_AZ' | 'CLUSTER_MULTI_AZ'",
).describe("The broker's deployment mode.")

export type DeploymentMode = typeof DeploymentModeSchema.infer

export const EncryptionOptionsSchema = type({
  'KmsKeyId?': type(StringSchema).and(
    type('unknown').describe(
      'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
    ),
  ),
  UseAwsOwnedKey: type(BooleanSchema).and(
    type('unknown').describe(
      'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
    ),
  ),
}).describe('Encryption options for the broker.')

export type EncryptionOptions = typeof EncryptionOptionsSchema.infer

export const EngineTypeSchema = type("'ACTIVEMQ' | 'RABBITMQ'").describe(
  'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
)

export type EngineType = typeof EngineTypeSchema.infer

export const LdapServerMetadataOutputSchema = type({
  Hosts: type(ListOfStringSchema).and(
    type('unknown').describe(
      'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
    ),
  ),
  RoleBase: type(StringSchema).and(
    type('unknown').describe(
      'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
    ),
  ),
  'RoleName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
    ),
  ),
  RoleSearchMatching: type(StringSchema).and(
    type('unknown').describe(
      "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
    ),
  ),
  'RoleSearchSubtree?': type(BooleanSchema).and(
    type('unknown').describe(
      'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
    ),
  ),
  ServiceAccountUsername: type(StringSchema).and(
    type('unknown').describe(
      'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
    ),
  ),
  UserBase: type(StringSchema).and(
    type('unknown').describe(
      'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
    ),
  ),
  'UserRoleName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the LDAP attribute for the user group membership.',
    ),
  ),
  UserSearchMatching: type(StringSchema).and(
    type('unknown').describe(
      "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n               dc=com.",
    ),
  ),
  'UserSearchSubtree?': type(BooleanSchema).and(
    type('unknown').describe(
      'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
    ),
  ),
}).describe(
  'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
)

export type LdapServerMetadataOutput = typeof LdapServerMetadataOutputSchema.infer

export const PendingLogsSchema = type({
  'Audit?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
    ),
  ),
  'General?': type(BooleanSchema).and(type('unknown').describe('Enables general logging.')),
}).describe('The list of information about logs to be enabled for the specified broker.')

export type PendingLogs = typeof PendingLogsSchema.infer

export const LogsSummarySchema = type({
  'Audit?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
    ),
  ),
  'AuditLogGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The location of the CloudWatch Logs log group where audit logs are sent.',
    ),
  ),
  General: type(BooleanSchema).and(type('unknown').describe('Enables general logging.')),
  GeneralLogGroup: type(StringSchema).and(
    type('unknown').describe(
      'The location of the CloudWatch Logs log group where general logs are sent.',
    ),
  ),
  'Pending?': type(PendingLogsSchema).and(
    type('unknown').describe(
      'The list of information about logs pending to be deployed for the specified broker.',
    ),
  ),
}).describe(
  'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
)

export type LogsSummary = typeof LogsSummarySchema.infer

export const WeeklyStartTimeSchema = type({
  DayOfWeek: type(DayOfWeekSchema).and(type('unknown').describe('Required. The day of the week.')),
  TimeOfDay: type(StringSchema).and(
    type('unknown').describe('Required. The time, in 24-hour format.'),
  ),
  'TimeZone?': type(StringSchema).and(
    type('unknown').describe(
      'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
    ),
  ),
}).describe(
  'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
)

export type WeeklyStartTime = typeof WeeklyStartTimeSchema.infer

export const BrokerStorageTypeSchema = type("'EBS' | 'EFS'").describe(
  "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
)

export type BrokerStorageType = typeof BrokerStorageTypeSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfString = typeof MapOfStringSchema.infer

export const ChangeTypeSchema = type("'CREATE' | 'UPDATE' | 'DELETE'").describe(
  'The type of change pending for the ActiveMQ user.',
)

export type ChangeType = typeof ChangeTypeSchema.infer

export const UserSummarySchema = type({
  'PendingChange?': type(ChangeTypeSchema).and(
    type('unknown').describe('The type of change pending for the broker user.'),
  ),
  Username: type(StringSchema).and(
    type('unknown').describe(
      'Required. The username of the broker user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
}).describe('Returns a list of all broker users. Does not apply to RabbitMQ brokers.')

export type UserSummary = typeof UserSummarySchema.infer

export const ListOfUserSummarySchema = type(UserSummarySchema).array()

export type ListOfUserSummary = typeof ListOfUserSummarySchema.infer

export const DataReplicationCounterpartSchema = type({
  BrokerId: type(StringSchema).and(
    type('unknown').describe('Required. The unique broker id generated by Amazon MQ.'),
  ),
  Region: type(StringSchema).and(type('unknown').describe('Required. The region of the broker.')),
}).describe('Specifies a broker in a data replication pair.')

export type DataReplicationCounterpart = typeof DataReplicationCounterpartSchema.infer

export const DataReplicationMetadataOutputSchema = type({
  'DataReplicationCounterpart?': type(DataReplicationCounterpartSchema).and(
    type('unknown').describe(
      "Describes the replica/primary broker. Only returned if this broker is currently set as a primary or replica in the broker's dataReplicationRole property.",
    ),
  ),
  DataReplicationRole: type(StringSchema).and(
    type('unknown').describe(
      'Defines the role of this broker in a data replication pair. When a replica broker is promoted to primary, this role is interchanged.',
    ),
  ),
}).describe(
  'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode or pendingDataReplicationMode is set to CRDR.',
)

export type DataReplicationMetadataOutput = typeof DataReplicationMetadataOutputSchema.infer

export const DataReplicationModeSchema = type("'NONE' | 'CRDR'").describe(
  'Specifies whether a broker is a part of a data replication pair.',
)

export type DataReplicationMode = typeof DataReplicationModeSchema.infer

export const DescribeBrokerResponseSchema = type({
  'ActionsRequired?': type(ListOfActionRequiredSchema).and(
    type('unknown').describe('Actions required for a broker.'),
  ),
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'The authentication strategy used to secure the broker. The default is SIMPLE.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
    ),
  ),
  'BrokerArn?': type(StringSchema).and(
    type('unknown').describe("The broker's Amazon Resource Name (ARN)."),
  ),
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the broker.'),
  ),
  'BrokerInstances?': type(ListOfBrokerInstanceSchema).and(
    type('unknown').describe('A list of information about allocated brokers.'),
  ),
  'BrokerName?': type(StringSchema).and(
    type('unknown').describe(
      "The broker's name. This value must be unique in your Amazon Web Services account account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
    ),
  ),
  'BrokerState?': type(BrokerStateSchema).and(type('unknown').describe("The broker's status.")),
  'Configurations?': type(ConfigurationsSchema).and(
    type('unknown').describe('The list of all revisions for the specified configuration.'),
  ),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The time when the broker was created.'),
  ),
  'DeploymentMode?': type(DeploymentModeSchema).and(
    type('unknown').describe("The broker's deployment mode."),
  ),
  'EncryptionOptions?': type(EncryptionOptionsSchema).and(
    type('unknown').describe('Encryption options for the broker.'),
  ),
  'EngineType?': type(EngineTypeSchema).and(
    type('unknown').describe(
      'The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  'HostInstanceType?': type(StringSchema).and(
    type('unknown').describe("The broker's instance type."),
  ),
  'LdapServerMetadata?': type(LdapServerMetadataOutputSchema).and(
    type('unknown').describe(
      'The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
    ),
  ),
  'Logs?': type(LogsSummarySchema).and(
    type('unknown').describe(
      'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
    ),
  ),
  'MaintenanceWindowStartTime?': type(WeeklyStartTimeSchema).and(
    type('unknown').describe('The parameters that determine the WeeklyStartTime.'),
  ),
  'PendingAuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'The authentication strategy that will be applied when the broker is rebooted. The default is SIMPLE.',
    ),
  ),
  'PendingEngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  'PendingHostInstanceType?': type(StringSchema).and(
    type('unknown').describe(
      'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
    ),
  ),
  'PendingLdapServerMetadata?': type(LdapServerMetadataOutputSchema).and(
    type('unknown').describe(
      'The metadata of the LDAP server that will be used to authenticate and authorize connections to the broker after it is rebooted.',
    ),
  ),
  'PendingSecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of pending security groups to authorize connections to brokers.',
    ),
  ),
  'PubliclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      "Enables connections from applications outside of the VPC that hosts the broker's subnets.",
    ),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
    ),
  ),
  'StorageType?': type(BrokerStorageTypeSchema).and(
    type('unknown').describe("The broker's storage type."),
  ),
  'SubnetIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The list of all tags associated with this broker.'),
  ),
  'Users?': type(ListOfUserSummarySchema).and(
    type('unknown').describe('The list of all broker usernames for the specified broker.'),
  ),
  'DataReplicationMetadata?': type(DataReplicationMetadataOutputSchema).and(
    type('unknown').describe(
      'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
    ),
  ),
  'DataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe('Describes whether this broker is a part of a data replication pair.'),
  ),
  'PendingDataReplicationMetadata?': type(DataReplicationMetadataOutputSchema).and(
    type('unknown').describe(
      'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
    ),
  ),
  'PendingDataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe(
      'Describes whether this broker will be a part of a data replication pair after reboot.',
    ),
  ),
})

export type DescribeBrokerResponse = typeof DescribeBrokerResponseSchema.infer

export const EngineVersionSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Id for the version.')),
}).describe('Id of the engine version.')

export type EngineVersion = typeof EngineVersionSchema.infer

export const ListOfEngineVersionSchema = type(EngineVersionSchema).array()

export type ListOfEngineVersion = typeof ListOfEngineVersionSchema.infer

export const BrokerEngineTypeSchema = type({
  'EngineType?': type(EngineTypeSchema).and(type('unknown').describe("The broker's engine type.")),
  'EngineVersions?': type(ListOfEngineVersionSchema).and(
    type('unknown').describe('The list of engine versions.'),
  ),
}).describe('Types of broker engines.')

export type BrokerEngineType = typeof BrokerEngineTypeSchema.infer

export const ListOfBrokerEngineTypeSchema = type(BrokerEngineTypeSchema).array()

export type ListOfBrokerEngineType = typeof ListOfBrokerEngineTypeSchema.infer

export const IntegerMin5Max100Schema = type('number.integer >= 5 & number.integer <= 100')

export type IntegerMin5Max100 = typeof IntegerMin5Max100Schema.infer

export const DescribeBrokerEngineTypesResponseSchema = type({
  'BrokerEngineTypes?': type(ListOfBrokerEngineTypeSchema).and(
    type('unknown').describe('List of available engine types and versions.'),
  ),
  'MaxResults?': type(IntegerMin5Max100Schema).and(
    type('unknown').describe(
      'Required. The maximum number of engine types that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
})

export type DescribeBrokerEngineTypesResponse = typeof DescribeBrokerEngineTypesResponseSchema.infer

export const AvailabilityZoneSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Id for the availability zone.')),
}).describe('Name of the availability zone.')

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const ListOfAvailabilityZoneSchema = type(AvailabilityZoneSchema).array()

export type ListOfAvailabilityZone = typeof ListOfAvailabilityZoneSchema.infer

export const ListOfDeploymentModeSchema = type(DeploymentModeSchema).array()

export type ListOfDeploymentMode = typeof ListOfDeploymentModeSchema.infer

export const BrokerInstanceOptionSchema = type({
  'AvailabilityZones?': type(ListOfAvailabilityZoneSchema).and(
    type('unknown').describe('The list of available az.'),
  ),
  'EngineType?': type(EngineTypeSchema).and(type('unknown').describe("The broker's engine type.")),
  'HostInstanceType?': type(StringSchema).and(
    type('unknown').describe("The broker's instance type."),
  ),
  'StorageType?': type(BrokerStorageTypeSchema).and(
    type('unknown').describe("The broker's storage type."),
  ),
  'SupportedDeploymentModes?': type(ListOfDeploymentModeSchema).and(
    type('unknown').describe('The list of supported deployment modes.'),
  ),
  'SupportedEngineVersions?': type(ListOfStringSchema).and(
    type('unknown').describe('The list of supported engine versions.'),
  ),
}).describe('Option for host instance type.')

export type BrokerInstanceOption = typeof BrokerInstanceOptionSchema.infer

export const ListOfBrokerInstanceOptionSchema = type(BrokerInstanceOptionSchema).array()

export type ListOfBrokerInstanceOption = typeof ListOfBrokerInstanceOptionSchema.infer

export const DescribeBrokerInstanceOptionsResponseSchema = type({
  'BrokerInstanceOptions?': type(ListOfBrokerInstanceOptionSchema).and(
    type('unknown').describe('List of available broker instance options.'),
  ),
  'MaxResults?': type(IntegerMin5Max100Schema).and(
    type('unknown').describe(
      'Required. The maximum number of instance options that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
})

export type DescribeBrokerInstanceOptionsResponse =
  typeof DescribeBrokerInstanceOptionsResponseSchema.infer

export const DescribeConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('Required. The ARN of the configuration.'),
  ),
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
    ),
  ),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration revision.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Required. The description of the configuration.'),
  ),
  'EngineType?': type(EngineTypeSchema).and(
    type('unknown').describe(
      'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The unique ID that Amazon MQ generates for the configuration.',
    ),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe('Required. The latest revision of the configuration.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The list of all tags associated with this configuration.'),
  ),
})

export type DescribeConfigurationResponse = typeof DescribeConfigurationResponseSchema.infer

export const DescribeConfigurationRevisionResponseSchema = type({
  'ConfigurationId?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The unique ID that Amazon MQ generates for the configuration.',
    ),
  ),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration.'),
  ),
  'Data?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon MQ for ActiveMQ: the base64-encoded XML configuration. Amazon MQ for RabbitMQ: base64-encoded Cuttlefish.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the configuration.'),
  ),
})

export type DescribeConfigurationRevisionResponse =
  typeof DescribeConfigurationRevisionResponseSchema.infer

export const UserPendingChangesSchema = type({
  'ConsoleAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
    ),
  ),
  'Groups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
  PendingChange: type(ChangeTypeSchema).and(
    type('unknown').describe('Required. The type of change pending for the ActiveMQ user.'),
  ),
}).describe('Returns information about the status of the changes pending for the ActiveMQ user.')

export type UserPendingChanges = typeof UserPendingChangesSchema.infer

export const DescribeUserResponseSchema = type({
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('Required. The unique ID that Amazon MQ generates for the broker.'),
  ),
  'ConsoleAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
    ),
  ),
  'Groups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
  'Pending?': type(UserPendingChangesSchema).and(
    type('unknown').describe('The status of the changes pending for the ActiveMQ user.'),
  ),
  'Username?': type(StringSchema).and(
    type('unknown').describe(
      'Required. The username of the ActiveMQ user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
  'ReplicationUser?': type(BooleanSchema).and(
    type('unknown').describe('Describes whether the user is intended for data replication'),
  ),
})

export type DescribeUserResponse = typeof DescribeUserResponseSchema.infer

export const BrokerSummarySchema = type({
  'BrokerArn?': type(StringSchema).and(
    type('unknown').describe("The broker's Amazon Resource Name (ARN)."),
  ),
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the broker.'),
  ),
  'BrokerName?': type(StringSchema).and(
    type('unknown').describe(
      "The broker's name. This value is unique in your Amazon Web Services account, 1-50 characters long, and containing only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
    ),
  ),
  'BrokerState?': type(BrokerStateSchema).and(type('unknown').describe("The broker's status.")),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('The time when the broker was created.'),
  ),
  DeploymentMode: type(DeploymentModeSchema).and(
    type('unknown').describe("The broker's deployment mode."),
  ),
  EngineType: type(EngineTypeSchema).and(type('unknown').describe('The type of broker engine.')),
  'HostInstanceType?': type(StringSchema).and(
    type('unknown').describe("The broker's instance type."),
  ),
}).describe('Returns information about all brokers.')

export type BrokerSummary = typeof BrokerSummarySchema.infer

export const ListOfBrokerSummarySchema = type(BrokerSummarySchema).array()

export type ListOfBrokerSummary = typeof ListOfBrokerSummarySchema.infer

export const ListBrokersResponseSchema = type({
  'BrokerSummaries?': type(ListOfBrokerSummarySchema).and(
    type('unknown').describe('A list of information about all brokers.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
})

export type ListBrokersResponse = typeof ListBrokersResponseSchema.infer

export const ListOfConfigurationRevisionSchema = type(ConfigurationRevisionSchema).array()

export type ListOfConfigurationRevision = typeof ListOfConfigurationRevisionSchema.infer

export const ListConfigurationRevisionsResponseSchema = type({
  'ConfigurationId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the configuration.'),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of configuration revisions that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
  'Revisions?': type(ListOfConfigurationRevisionSchema).and(
    type('unknown').describe('The list of all revisions for the specified configuration.'),
  ),
})

export type ListConfigurationRevisionsResponse =
  typeof ListConfigurationRevisionsResponseSchema.infer

export const ConfigurationSchema = type({
  Arn: type(StringSchema).and(type('unknown').describe('Required. The ARN of the configuration.')),
  AuthenticationStrategy: type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
    ),
  ),
  Created: type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration revision.'),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('Required. The description of the configuration.'),
  ),
  EngineType: type(EngineTypeSchema).and(
    type('unknown').describe(
      'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
    ),
  ),
  EngineVersion: type(StringSchema).and(
    type('unknown').describe(
      'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'Required. The unique ID that Amazon MQ generates for the configuration.',
    ),
  ),
  LatestRevision: type(ConfigurationRevisionSchema).and(
    type('unknown').describe('Required. The latest revision of the configuration.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The list of all tags associated with this configuration.'),
  ),
}).describe('Returns information about all configurations.')

export type Configuration = typeof ConfigurationSchema.infer

export const ListOfConfigurationSchema = type(ConfigurationSchema).array()

export type ListOfConfiguration = typeof ListOfConfigurationSchema.infer

export const ListConfigurationsResponseSchema = type({
  'Configurations?': type(ListOfConfigurationSchema).and(
    type('unknown').describe('The list of all revisions for the specified configuration.'),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of configurations that Amazon MQ can return per page (20 by default). This value must be an integer from 5 to 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
})

export type ListConfigurationsResponse = typeof ListConfigurationsResponseSchema.infer

export const ListTagsResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The key-value pair for the resource tag.'),
  ),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListUsersResponseSchema = type({
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('Required. The unique ID that Amazon MQ generates for the broker.'),
  ),
  'MaxResults?': type(IntegerMin5Max100Schema).and(
    type('unknown').describe(
      'Required. The maximum number of ActiveMQ users that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
    ),
  ),
  'Users?': type(ListOfUserSummarySchema).and(
    type('unknown').describe(
      'Required. The list of all ActiveMQ usernames for the specified broker. Does not apply to RabbitMQ brokers.',
    ),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const PromoteResponseSchema = type({
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the broker.'),
  ),
})

export type PromoteResponse = typeof PromoteResponseSchema.infer

export const RebootBrokerResponseSchema = type({})

export type RebootBrokerResponse = typeof RebootBrokerResponseSchema.infer

export const LogsSchema = type({
  'Audit?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
    ),
  ),
  'General?': type(BooleanSchema).and(type('unknown').describe('Enables general logging.')),
}).describe('The list of information about logs to be enabled for the specified broker.')

export type Logs = typeof LogsSchema.infer

export const UpdateBrokerResponseSchema = type({
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'The new boolean value that specifies whether broker engines automatically upgrade to new minor versions as new versions are released and supported by Amazon MQ.',
    ),
  ),
  'BrokerId?': type(StringSchema).and(
    type('unknown').describe('Required. The unique ID that Amazon MQ generates for the broker.'),
  ),
  'Configuration?': type(ConfigurationIdSchema).and(
    type('unknown').describe('The ID of the updated configuration.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  'HostInstanceType?': type(StringSchema).and(
    type('unknown').describe(
      'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
    ),
  ),
  'LdapServerMetadata?': type(LdapServerMetadataOutputSchema).and(
    type('unknown').describe(
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
    ),
  ),
  'Logs?': type(LogsSchema).and(
    type('unknown').describe(
      'The list of information about logs to be enabled for the specified broker.',
    ),
  ),
  'MaintenanceWindowStartTime?': type(WeeklyStartTimeSchema).and(
    type('unknown').describe('The parameters that determine the WeeklyStartTime.'),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
    ),
  ),
  'DataReplicationMetadata?': type(DataReplicationMetadataOutputSchema).and(
    type('unknown').describe(
      'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
    ),
  ),
  'DataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe('Describes whether this broker is a part of a data replication pair.'),
  ),
  'PendingDataReplicationMetadata?': type(DataReplicationMetadataOutputSchema).and(
    type('unknown').describe(
      'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
    ),
  ),
  'PendingDataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe(
      'Describes whether this broker will be a part of a data replication pair after reboot.',
    ),
  ),
})

export type UpdateBrokerResponse = typeof UpdateBrokerResponseSchema.infer

export const SanitizationWarningReasonSchema = type(
  "'DISALLOWED_ELEMENT_REMOVED' | 'DISALLOWED_ATTRIBUTE_REMOVED' | 'INVALID_ATTRIBUTE_VALUE_REMOVED'",
).describe('The reason for which the configuration elements or attributes were sanitized.')

export type SanitizationWarningReason = typeof SanitizationWarningReasonSchema.infer

export const SanitizationWarningSchema = type({
  'AttributeName?': type(StringSchema).and(
    type('unknown').describe('The name of the configuration attribute that has been sanitized.'),
  ),
  'ElementName?': type(StringSchema).and(
    type('unknown').describe('The name of the configuration element that has been sanitized.'),
  ),
  Reason: type(SanitizationWarningReasonSchema).and(
    type('unknown').describe(
      'The reason for which the configuration elements or attributes were sanitized.',
    ),
  ),
}).describe(
  'Returns information about the configuration element or attribute that was sanitized in the configuration.',
)

export type SanitizationWarning = typeof SanitizationWarningSchema.infer

export const ListOfSanitizationWarningSchema = type(SanitizationWarningSchema).array()

export type ListOfSanitizationWarning = typeof ListOfSanitizationWarningSchema.infer

export const UpdateConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the configuration.'),
  ),
  'Created?': type(TimestampIso8601Schema).and(
    type('unknown').describe('Required. The date and time of the configuration.'),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe('The unique ID that Amazon MQ generates for the configuration.'),
  ),
  'LatestRevision?': type(ConfigurationRevisionSchema).and(
    type('unknown').describe('The latest revision of the configuration.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    ),
  ),
  'Warnings?': type(ListOfSanitizationWarningSchema).and(
    type('unknown').describe(
      'The list of the first 20 warnings about the configuration elements or attributes that were sanitized.',
    ),
  ),
})

export type UpdateConfigurationResponse = typeof UpdateConfigurationResponseSchema.infer

export const UpdateUserResponseSchema = type({})

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const LdapServerMetadataInputSchema = type({
  Hosts: type(ListOfStringSchema).and(
    type('unknown').describe(
      'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
    ),
  ),
  RoleBase: type(StringSchema).and(
    type('unknown').describe(
      'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
    ),
  ),
  'RoleName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
    ),
  ),
  RoleSearchMatching: type(StringSchema).and(
    type('unknown').describe(
      "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
    ),
  ),
  'RoleSearchSubtree?': type(BooleanSchema).and(
    type('unknown').describe(
      'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
    ),
  ),
  ServiceAccountPassword: type(StringSchema).and(
    type('unknown').describe(
      'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
    ),
  ),
  ServiceAccountUsername: type(StringSchema).and(
    type('unknown').describe(
      'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
    ),
  ),
  UserBase: type(StringSchema).and(
    type('unknown').describe(
      'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
    ),
  ),
  'UserRoleName?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the name of the LDAP attribute for the user group membership.',
    ),
  ),
  UserSearchMatching: type(StringSchema).and(
    type('unknown').describe(
      "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
    ),
  ),
  'UserSearchSubtree?': type(BooleanSchema).and(
    type('unknown').describe(
      'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
    ),
  ),
}).describe(
  '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
)

export type LdapServerMetadataInput = typeof LdapServerMetadataInputSchema.infer

export const ListOfUserSchema = type(UserSchema).array()

export type ListOfUser = typeof ListOfUserSchema.infer

export const CreateBrokerRequestSchema = type({
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
    ),
  ),
  AutoMinorVersionUpgrade: type(BooleanSchema).and(
    type('unknown').describe(
      'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
    ),
  ),
  BrokerName: type(StringSchema).and(
    type('unknown').describe(
      "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
    ),
  ),
  'Configuration?': type(ConfigurationIdSchema).and(
    type('unknown').describe('A list of information about the configuration.'),
  ),
  'CreatorRequestId?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
    ),
  ),
  DeploymentMode: type(DeploymentModeSchema).and(
    type('unknown').describe("Required. The broker's deployment mode."),
  ),
  'EncryptionOptions?': type(EncryptionOptionsSchema).and(
    type('unknown').describe('Encryption options for the broker.'),
  ),
  EngineType: type(EngineTypeSchema).and(
    type('unknown').describe(
      'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
    ),
  ),
  EngineVersion: type(StringSchema).and(
    type('unknown').describe(
      'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  HostInstanceType: type(StringSchema).and(
    type('unknown').describe("Required. The broker's instance type."),
  ),
  'LdapServerMetadata?': type(LdapServerMetadataInputSchema).and(
    type('unknown').describe(
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
    ),
  ),
  'Logs?': type(LogsSchema).and(
    type('unknown').describe('Enables Amazon CloudWatch logging for brokers.'),
  ),
  'MaintenanceWindowStartTime?': type(WeeklyStartTimeSchema).and(
    type('unknown').describe('The parameters that determine the WeeklyStartTime.'),
  ),
  PubliclyAccessible: type(BooleanSchema).and(
    type('unknown').describe(
      "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
    ),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
    ),
  ),
  'StorageType?': type(BrokerStorageTypeSchema).and(
    type('unknown').describe("The broker's storage type."),
  ),
  'SubnetIds?': type(ListOfStringSchema).and(
    type('unknown').describe(
      '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('Create tags when creating the broker.'),
  ),
  Users: type(ListOfUserSchema).and(
    type('unknown').describe(
      'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
    ),
  ),
  'DataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe('Defines whether this broker is a part of a data replication pair.'),
  ),
  'DataReplicationPrimaryBrokerArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
    ),
  ),
}).describe('Creates a broker using the specified properties.')

export type CreateBrokerRequest = typeof CreateBrokerRequestSchema.infer

export const CreateConfigurationRequestSchema = type({
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
    ),
  ),
  EngineType: type(EngineTypeSchema).and(
    type('unknown').describe(
      'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
    ),
  ),
  EngineVersion: type(StringSchema).and(
    type('unknown').describe(
      'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    ),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('Create tags when creating the configuration.'),
  ),
}).describe(
  'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
)

export type CreateConfigurationRequest = typeof CreateConfigurationRequestSchema.infer

export const CreateTagsRequestSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The key-value pair for the resource tag.'),
  ),
}).describe('A map of the key-value pairs for the resource tag.')

export type CreateTagsRequest = typeof CreateTagsRequestSchema.infer

export const CreateUserRequestSchema = type({
  'ConsoleAccess?': type(BooleanSchema).and(
    type('unknown').describe('Enables access to the ActiveMQ Web Console for the ActiveMQ user.'),
  ),
  'Groups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
  Password: type(StringSchema).and(
    type('unknown').describe(
      'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
    ),
  ),
  'ReplicationUser?': type(BooleanSchema).and(
    type('unknown').describe('Defines if this user is intended for CRDR replication purposes.'),
  ),
}).describe('Creates a new ActiveMQ user.')

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const DeleteBrokerRequestSchema = type({})

export type DeleteBrokerRequest = typeof DeleteBrokerRequestSchema.infer

export const DeleteTagsRequestSchema = type({})

export type DeleteTagsRequest = typeof DeleteTagsRequestSchema.infer

export const DeleteUserRequestSchema = type({})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeBrokerEngineTypesRequestSchema = type({})

export type DescribeBrokerEngineTypesRequest = typeof DescribeBrokerEngineTypesRequestSchema.infer

export const DescribeBrokerInstanceOptionsRequestSchema = type({})

export type DescribeBrokerInstanceOptionsRequest =
  typeof DescribeBrokerInstanceOptionsRequestSchema.infer

export const DescribeBrokerRequestSchema = type({})

export type DescribeBrokerRequest = typeof DescribeBrokerRequestSchema.infer

export const DescribeConfigurationRequestSchema = type({})

export type DescribeConfigurationRequest = typeof DescribeConfigurationRequestSchema.infer

export const DescribeConfigurationRevisionRequestSchema = type({})

export type DescribeConfigurationRevisionRequest =
  typeof DescribeConfigurationRevisionRequestSchema.infer

export const DescribeUserRequestSchema = type({})

export type DescribeUserRequest = typeof DescribeUserRequestSchema.infer

export const ListBrokersRequestSchema = type({})

export type ListBrokersRequest = typeof ListBrokersRequestSchema.infer

export const ListConfigurationRevisionsRequestSchema = type({})

export type ListConfigurationRevisionsRequest = typeof ListConfigurationRevisionsRequestSchema.infer

export const ListConfigurationsRequestSchema = type({})

export type ListConfigurationsRequest = typeof ListConfigurationsRequestSchema.infer

export const ListTagsRequestSchema = type({})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const ListUsersRequestSchema = type({})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const PromoteModeSchema = type("'SWITCHOVER' | 'FAILOVER'").describe(
  'The Promote mode requested.',
)

export type PromoteMode = typeof PromoteModeSchema.infer

export const PromoteRequestSchema = type({
  Mode: type(PromoteModeSchema).and(
    type('unknown').describe(
      'The Promote mode requested. Note: Valid values for the parameter are SWITCHOVER, FAILOVER.',
    ),
  ),
}).describe('Promotes a data replication replica broker to the primary broker role.')

export type PromoteRequest = typeof PromoteRequestSchema.infer

export const RebootBrokerRequestSchema = type({})

export type RebootBrokerRequest = typeof RebootBrokerRequestSchema.infer

export const UpdateBrokerRequestSchema = type({
  'AuthenticationStrategy?': type(AuthenticationStrategySchema).and(
    type('unknown').describe(
      'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
    ),
  ),
  'AutoMinorVersionUpgrade?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
    ),
  ),
  'Configuration?': type(ConfigurationIdSchema).and(
    type('unknown').describe('A list of information about the configuration.'),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    ),
  ),
  'HostInstanceType?': type(StringSchema).and(
    type('unknown').describe(
      'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
    ),
  ),
  'LdapServerMetadata?': type(LdapServerMetadataInputSchema).and(
    type('unknown').describe(
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
    ),
  ),
  'Logs?': type(LogsSchema).and(
    type('unknown').describe('Enables Amazon CloudWatch logging for brokers.'),
  ),
  'MaintenanceWindowStartTime?': type(WeeklyStartTimeSchema).and(
    type('unknown').describe('The parameters that determine the WeeklyStartTime.'),
  ),
  'SecurityGroups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
    ),
  ),
  'DataReplicationMode?': type(DataReplicationModeSchema).and(
    type('unknown').describe('Defines whether this broker is a part of a data replication pair.'),
  ),
}).describe('Updates the broker using the specified properties.')

export type UpdateBrokerRequest = typeof UpdateBrokerRequestSchema.infer

export const UpdateConfigurationRequestSchema = type({
  Data: type(StringSchema).and(
    type('unknown').describe(
      'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the configuration.'),
  ),
}).describe('Updates the specified configuration.')

export type UpdateConfigurationRequest = typeof UpdateConfigurationRequestSchema.infer

export const UpdateUserRequestSchema = type({
  'ConsoleAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
    ),
  ),
  'Groups?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
    ),
  ),
  'Password?': type(StringSchema).and(
    type('unknown').describe(
      'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
    ),
  ),
  'ReplicationUser?': type(BooleanSchema).and(
    type('unknown').describe('Defines whether the user is intended for data replication.'),
  ),
}).describe('Updates the information for an ActiveMQ user.')

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1BrokersHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBrokersResponseSchema['~standard'] },
})

export const postV1BrokersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authenticationStrategy?': type("'SIMPLE' | 'LDAP'").describe(
        'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      ),
      autoMinorVersionUpgrade: type('boolean').describe(
        'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
      ),
      brokerName: type('string').describe(
        "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
      ),
      'configuration?': type({
        'Id?': type(StringSchema).and(
          type('unknown').describe(
            'Required. The unique ID that Amazon MQ generates for the configuration.',
          ),
        ),
        'Revision?': type(IntegerSchema).and(
          type('unknown').describe('The revision number of the configuration.'),
        ),
      }).describe('A list of information about the configuration.'),
      'creatorRequestId?': type('string').describe(
        "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
      ),
      deploymentMode: type(
        "'SINGLE_INSTANCE' | 'ACTIVE_STANDBY_MULTI_AZ' | 'CLUSTER_MULTI_AZ'",
      ).describe("The broker's deployment mode."),
      'encryptionOptions?': type({
        'KmsKeyId?': type(StringSchema).and(
          type('unknown').describe(
            'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
          ),
        ),
        'UseAwsOwnedKey?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
          ),
        ),
      }).describe('Encryption options for the broker.'),
      engineType: type("'ACTIVEMQ' | 'RABBITMQ'").describe(
        'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      ),
      engineVersion: type('string').describe(
        'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      ),
      hostInstanceType: type('string').describe("Required. The broker's instance type."),
      'ldapServerMetadata?': type({
        'Hosts?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
          ),
        ),
        'RoleBase?': type(StringSchema).and(
          type('unknown').describe(
            'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
          ),
        ),
        'RoleName?': type(StringSchema).and(
          type('unknown').describe(
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          ),
        ),
        'RoleSearchMatching?': type(StringSchema).and(
          type('unknown').describe(
            "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
          ),
        ),
        'RoleSearchSubtree?': type(BooleanSchema).and(
          type('unknown').describe(
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          ),
        ),
        'ServiceAccountPassword?': type(StringSchema).and(
          type('unknown').describe(
            'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
          ),
        ),
        'ServiceAccountUsername?': type(StringSchema).and(
          type('unknown').describe(
            'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
          ),
        ),
        'UserBase?': type(StringSchema).and(
          type('unknown').describe(
            'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
          ),
        ),
        'UserRoleName?': type(StringSchema).and(
          type('unknown').describe(
            'Specifies the name of the LDAP attribute for the user group membership.',
          ),
        ),
        'UserSearchMatching?': type(StringSchema).and(
          type('unknown').describe(
            "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
          ),
        ),
        'UserSearchSubtree?': type(BooleanSchema).and(
          type('unknown').describe(
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          ),
        ),
      }).describe(
        '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
      ),
      'logs?': type({
        'Audit?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
          ),
        ),
        'General?': type(BooleanSchema).and(type('unknown').describe('Enables general logging.')),
      }).describe('The list of information about logs to be enabled for the specified broker.'),
      'maintenanceWindowStartTime?': type({
        'DayOfWeek?': type(DayOfWeekSchema).and(
          type('unknown').describe('Required. The day of the week.'),
        ),
        'TimeOfDay?': type(StringSchema).and(
          type('unknown').describe('Required. The time, in 24-hour format.'),
        ),
        'TimeZone?': type(StringSchema).and(
          type('unknown').describe(
            'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
          ),
        ),
      }).describe(
        'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
      ),
      publiclyAccessible: type('boolean').describe(
        "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
      ),
      'securityGroups?': type(StringSchema)
        .array()
        .describe(
          'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
        ),
      'storageType?': type("'EBS' | 'EFS'").describe(
        "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
      ),
      'subnetIds?': type(StringSchema)
        .array()
        .describe(
          '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
        ),
      'tags?': type({ '[string]': StringSchema }).describe('Create tags when creating the broker.'),
      users: type(UserSchema)
        .array()
        .describe(
          'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
        ),
      'dataReplicationMode?': type("'NONE' | 'CRDR'").describe(
        'Specifies whether a broker is a part of a data replication pair.',
      ),
      'dataReplicationPrimaryBrokerArn?': type('string').describe(
        'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateBrokerResponseSchema['~standard'] },
})

export const getV1ConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConfigurationsResponseSchema['~standard'] },
})

export const postV1ConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authenticationStrategy?': type("'SIMPLE' | 'LDAP'").describe(
        'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      ),
      engineType: type("'ACTIVEMQ' | 'RABBITMQ'").describe(
        'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      ),
      engineVersion: type('string').describe(
        'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      ),
      name: type('string').describe(
        'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'Create tags when creating the configuration.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateConfigurationResponseSchema['~standard'] },
})

export const getV1TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postV1TagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe(
        'The key-value pair for the resource tag.',
      ),
    })['~standard'],
  },
})

export const getV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string', username: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeUserResponseSchema['~standard'] },
})

export const putV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string', username: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'consoleAccess?': type('boolean').describe(
        'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
      ),
      'groups?': type(StringSchema)
        .array()
        .describe(
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        ),
      'password?': type('string').describe(
        'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      ),
      'replicationUser?': type('boolean').describe(
        'Defines whether the user is intended for data replication.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})

export const postV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string', username: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'consoleAccess?': type('boolean').describe(
        'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
      ),
      'groups?': type(StringSchema)
        .array()
        .describe(
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        ),
      password: type('string').describe(
        'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      ),
      'replicationUser?': type('boolean').describe(
        'Defines if this user is intended for CRDR replication purposes.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const deleteV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string', username: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteUserResponseSchema['~standard'] },
})

export const getV1BrokersBrokerIdHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeBrokerResponseSchema['~standard'] },
})

export const putV1BrokersBrokerIdHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authenticationStrategy?': type("'SIMPLE' | 'LDAP'").describe(
        'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      ),
      'autoMinorVersionUpgrade?': type('boolean').describe(
        'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
      ),
      'configuration?': type({
        'Id?': type(StringSchema).and(
          type('unknown').describe(
            'Required. The unique ID that Amazon MQ generates for the configuration.',
          ),
        ),
        'Revision?': type(IntegerSchema).and(
          type('unknown').describe('The revision number of the configuration.'),
        ),
      }).describe('A list of information about the configuration.'),
      'engineVersion?': type('string').describe(
        'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      ),
      'hostInstanceType?': type('string').describe(
        'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
      ),
      'ldapServerMetadata?': type({
        'Hosts?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
          ),
        ),
        'RoleBase?': type(StringSchema).and(
          type('unknown').describe(
            'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
          ),
        ),
        'RoleName?': type(StringSchema).and(
          type('unknown').describe(
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          ),
        ),
        'RoleSearchMatching?': type(StringSchema).and(
          type('unknown').describe(
            "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
          ),
        ),
        'RoleSearchSubtree?': type(BooleanSchema).and(
          type('unknown').describe(
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          ),
        ),
        'ServiceAccountPassword?': type(StringSchema).and(
          type('unknown').describe(
            'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
          ),
        ),
        'ServiceAccountUsername?': type(StringSchema).and(
          type('unknown').describe(
            'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
          ),
        ),
        'UserBase?': type(StringSchema).and(
          type('unknown').describe(
            'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
          ),
        ),
        'UserRoleName?': type(StringSchema).and(
          type('unknown').describe(
            'Specifies the name of the LDAP attribute for the user group membership.',
          ),
        ),
        'UserSearchMatching?': type(StringSchema).and(
          type('unknown').describe(
            "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
          ),
        ),
        'UserSearchSubtree?': type(BooleanSchema).and(
          type('unknown').describe(
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          ),
        ),
      }).describe(
        '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
      ),
      'logs?': type({
        'Audit?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
          ),
        ),
        'General?': type(BooleanSchema).and(type('unknown').describe('Enables general logging.')),
      }).describe('The list of information about logs to be enabled for the specified broker.'),
      'maintenanceWindowStartTime?': type({
        'DayOfWeek?': type(DayOfWeekSchema).and(
          type('unknown').describe('Required. The day of the week.'),
        ),
        'TimeOfDay?': type(StringSchema).and(
          type('unknown').describe('Required. The time, in 24-hour format.'),
        ),
        'TimeZone?': type(StringSchema).and(
          type('unknown').describe(
            'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
          ),
        ),
      }).describe(
        'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
      ),
      'securityGroups?': type(StringSchema)
        .array()
        .describe(
          'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
        ),
      'dataReplicationMode?': type("'NONE' | 'CRDR'").describe(
        'Specifies whether a broker is a part of a data replication pair.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateBrokerResponseSchema['~standard'] },
})

export const deleteV1BrokersBrokerIdHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteBrokerResponseSchema['~standard'] },
})

export const deleteV1TagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getV1BrokerEngineTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'engineType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeBrokerEngineTypesResponseSchema['~standard'] },
})

export const getV1BrokerInstanceOptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'engineType?': 'string',
      'hostInstanceType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'storageType?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeBrokerInstanceOptionsResponseSchema['~standard'] },
})

export const getV1ConfigurationsConfigurationIdHandler = defineHandler({
  param: { '~standard': type({ 'configuration-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeConfigurationResponseSchema['~standard'] },
})

export const putV1ConfigurationsConfigurationIdHandler = defineHandler({
  param: { '~standard': type({ 'configuration-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      data: type('string').describe(
        'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
      ),
      'description?': type('string').describe('The description of the configuration.'),
    })['~standard'],
  },
  response: { '~standard': UpdateConfigurationResponseSchema['~standard'] },
})

export const getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionHandler =
  defineHandler({
    param: {
      '~standard': type({ 'configuration-id': 'string', 'configuration-revision': 'string' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DescribeConfigurationRevisionResponseSchema['~standard'] },
  })

export const getV1ConfigurationsConfigurationIdRevisionsHandler = defineHandler({
  param: { '~standard': type({ 'configuration-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListConfigurationRevisionsResponseSchema['~standard'] },
})

export const getV1BrokersBrokerIdUsersHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postV1BrokersBrokerIdPromoteHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      mode: type("'SWITCHOVER' | 'FAILOVER'").describe('The Promote mode requested.'),
    })['~standard'],
  },
  response: { '~standard': PromoteResponseSchema['~standard'] },
})

export const postV1BrokersBrokerIdRebootHandler = defineHandler({
  param: { '~standard': type({ 'broker-id': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': RebootBrokerResponseSchema['~standard'] },
})
