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

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const CreateBrokerResponseSchema = Type.Object(
  {
    BrokerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The broker's Amazon Resource Name (ARN)." }),
      ]),
    ),
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      ]),
    ),
  },
  { ref: 'CreateBrokerResponse' },
)

export type CreateBrokerResponse = Static<typeof CreateBrokerResponseSchema>

export const IntegerSchema = Type.Integer({ ref: '__integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: '__listOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
    Type.Literal('SUNDAY'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const UserSchema = Type.Object(
  {
    ConsoleAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables access to the ActiveMQ Web Console for the ActiveMQ user. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    Password: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      }),
    ]),
    Username: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The username of the broker user. The following restrictions apply to broker usernames:</p> <ul><li><p>For Amazon MQ for ActiveMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.</p></li> <li><p>para>For Amazon MQ for RabbitMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores (- . _). This value must not contain a tilde (~) character. Amazon MQ prohibts using guest as a valid usename. This value must be 2-100 characters long.</p></para></li></ul> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker usernames. Broker usernames are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker usernames are not intended to be used for private or sensitive data.</p></important>',
      }),
    ]),
    ReplicationUser: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Defines if this user is intended for CRDR replication purposes.',
        }),
      ]),
    ),
  },
  {
    ref: 'User',
    description:
      'A user associated with the broker. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
  },
)

export type User = Static<typeof UserSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const AuthenticationStrategySchema = Type.Union(
  [Type.Literal('SIMPLE'), Type.Literal('LDAP')],
  {
    ref: 'AuthenticationStrategy',
    description:
      'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
  },
)

export type AuthenticationStrategy = Static<typeof AuthenticationStrategySchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = Type.Object(
  {
    Created: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'Required. The date and time of the configuration revision.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the configuration revision.' }),
      ]),
    ),
    Revision: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Required. The revision number of the configuration.' }),
    ]),
  },
  {
    ref: 'ConfigurationRevision',
    description: 'Returns information about the specified configuration revision.',
  },
)

export type ConfigurationRevision = Static<typeof ConfigurationRevisionSchema>

export const CreateConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Required. The Amazon Resource Name (ARN) of the configuration.' }),
      ]),
    ),
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'Required. The date and time of the configuration.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({ description: 'The latest revision of the configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConfigurationResponse' },
)

export type CreateConfigurationResponse = Static<typeof CreateConfigurationResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const CreateUserResponseSchema = Type.Object({}, { ref: 'CreateUserResponse' })

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const DeleteBrokerResponseSchema = Type.Object(
  {
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      ]),
    ),
  },
  { ref: 'DeleteBrokerResponse' },
)

export type DeleteBrokerResponse = Static<typeof DeleteBrokerResponseSchema>

export const DeleteUserResponseSchema = Type.Object({}, { ref: 'DeleteUserResponse' })

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const ActionRequiredSchema = Type.Object(
  {
    ActionRequiredCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The code you can use to find instructions on the action required to resolve your broker issue.',
        }),
      ]),
    ),
    ActionRequiredInfo: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Information about the action required to resolve your broker issue.',
        }),
      ]),
    ),
  },
  { ref: 'ActionRequired', description: 'Action required for a broker.' },
)

export type ActionRequired = Static<typeof ActionRequiredSchema>

export const ListOfActionRequiredSchema = Type.Array(ActionRequiredSchema, {
  ref: '__listOfActionRequired',
})

export type ListOfActionRequired = Static<typeof ListOfActionRequiredSchema>

export const BrokerInstanceSchema = Type.Object(
  {
    ConsoleURL: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The brokers web console URL.' })]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: "The broker's wire-level protocol endpoints." }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address of the Elastic Network Interface (ENI) attached to the broker. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
  },
  { ref: 'BrokerInstance', description: 'Returns information about all brokers.' },
)

export type BrokerInstance = Static<typeof BrokerInstanceSchema>

export const ListOfBrokerInstanceSchema = Type.Array(BrokerInstanceSchema, {
  ref: '__listOfBrokerInstance',
})

export type ListOfBrokerInstance = Static<typeof ListOfBrokerInstanceSchema>

export const BrokerStateSchema = Type.Union(
  [
    Type.Literal('CREATION_IN_PROGRESS'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('DELETION_IN_PROGRESS'),
    Type.Literal('RUNNING'),
    Type.Literal('REBOOT_IN_PROGRESS'),
    Type.Literal('CRITICAL_ACTION_REQUIRED'),
    Type.Literal('REPLICA'),
  ],
  { ref: 'BrokerState', description: "The broker's status." },
)

export type BrokerState = Static<typeof BrokerStateSchema>

export const ConfigurationIdSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
      }),
    ]),
    Revision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The revision number of the configuration.' }),
      ]),
    ),
  },
  { ref: 'ConfigurationId', description: 'A list of information about the configuration.' },
)

export type ConfigurationId = Static<typeof ConfigurationIdSchema>

export const ListOfConfigurationIdSchema = Type.Array(ConfigurationIdSchema, {
  ref: '__listOfConfigurationId',
})

export type ListOfConfigurationId = Static<typeof ListOfConfigurationIdSchema>

export const ConfigurationsSchema = Type.Object(
  {
    Current: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({ description: "The broker's current configuration." }),
      ]),
    ),
    History: Type.Optional(
      Type.Intersect([
        ListOfConfigurationIdSchema,
        Type.Any({ description: 'The history of configurations applied to the broker.' }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({ description: "The broker's pending configuration." }),
      ]),
    ),
  },
  { ref: 'Configurations', description: 'Broker configuration information' },
)

export type Configurations = Static<typeof ConfigurationsSchema>

export const DeploymentModeSchema = Type.Union(
  [
    Type.Literal('SINGLE_INSTANCE'),
    Type.Literal('ACTIVE_STANDBY_MULTI_AZ'),
    Type.Literal('CLUSTER_MULTI_AZ'),
  ],
  { ref: 'DeploymentMode', description: "The broker's deployment mode." },
)

export type DeploymentMode = Static<typeof DeploymentModeSchema>

export const EncryptionOptionsSchema = Type.Object(
  {
    KmsKeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
        }),
      ]),
    ),
    UseAwsOwnedKey: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
      }),
    ]),
  },
  { ref: 'EncryptionOptions', description: 'Encryption options for the broker.' },
)

export type EncryptionOptions = Static<typeof EncryptionOptionsSchema>

export const EngineTypeSchema = Type.Union([Type.Literal('ACTIVEMQ'), Type.Literal('RABBITMQ')], {
  ref: 'EngineType',
  description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
})

export type EngineType = Static<typeof EngineTypeSchema>

export const LdapServerMetadataOutputSchema = Type.Object(
  {
    Hosts: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
      }),
    ]),
    RoleBase: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
      }),
    ]),
    RoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
        }),
      ]),
    ),
    RoleSearchMatching: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
      }),
    ]),
    RoleSearchSubtree: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
        }),
      ]),
    ),
    ServiceAccountUsername: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
      }),
    ]),
    UserBase: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
      }),
    ]),
    UserRoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the name of the LDAP attribute for the user group membership.',
        }),
      ]),
    ),
    UserSearchMatching: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n               dc=com.",
      }),
    ]),
    UserSearchSubtree: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
        }),
      ]),
    ),
  },
  {
    ref: 'LdapServerMetadataOutput',
    description:
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
  },
)

export type LdapServerMetadataOutput = Static<typeof LdapServerMetadataOutputSchema>

export const PendingLogsSchema = Type.Object(
  {
    Audit: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
        }),
      ]),
    ),
    General: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enables general logging.' })]),
    ),
  },
  {
    ref: 'PendingLogs',
    description: 'The list of information about logs to be enabled for the specified broker.',
  },
)

export type PendingLogs = Static<typeof PendingLogsSchema>

export const LogsSummarySchema = Type.Object(
  {
    Audit: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
        }),
      ]),
    ),
    AuditLogGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The location of the CloudWatch Logs log group where audit logs are sent.',
        }),
      ]),
    ),
    General: Type.Intersect([BooleanSchema, Type.Any({ description: 'Enables general logging.' })]),
    GeneralLogGroup: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The location of the CloudWatch Logs log group where general logs are sent.',
      }),
    ]),
    Pending: Type.Optional(
      Type.Intersect([
        PendingLogsSchema,
        Type.Any({
          description:
            'The list of information about logs pending to be deployed for the specified broker.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogsSummary',
    description:
      'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
  },
)

export type LogsSummary = Static<typeof LogsSummarySchema>

export const WeeklyStartTimeSchema = Type.Object(
  {
    DayOfWeek: Type.Intersect([
      DayOfWeekSchema,
      Type.Any({ description: 'Required. The day of the week.' }),
    ]),
    TimeOfDay: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Required. The time, in 24-hour format.' }),
    ]),
    TimeZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
        }),
      ]),
    ),
  },
  {
    ref: 'WeeklyStartTime',
    description:
      'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
  },
)

export type WeeklyStartTime = Static<typeof WeeklyStartTimeSchema>

export const BrokerStorageTypeSchema = Type.Union([Type.Literal('EBS'), Type.Literal('EFS')], {
  ref: 'BrokerStorageType',
  description:
    "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
})

export type BrokerStorageType = Static<typeof BrokerStorageTypeSchema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema, {
  ref: '__mapOf__string',
})

export type MapOfString = Static<typeof MapOfStringSchema>

export const ChangeTypeSchema = Type.Union(
  [Type.Literal('CREATE'), Type.Literal('UPDATE'), Type.Literal('DELETE')],
  { ref: 'ChangeType', description: 'The type of change pending for the ActiveMQ user.' },
)

export type ChangeType = Static<typeof ChangeTypeSchema>

export const UserSummarySchema = Type.Object(
  {
    PendingChange: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({ description: 'The type of change pending for the broker user.' }),
      ]),
    ),
    Username: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The username of the broker user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
      }),
    ]),
  },
  {
    ref: 'UserSummary',
    description: 'Returns a list of all broker users. Does not apply to RabbitMQ brokers.',
  },
)

export type UserSummary = Static<typeof UserSummarySchema>

export const ListOfUserSummarySchema = Type.Array(UserSummarySchema, { ref: '__listOfUserSummary' })

export type ListOfUserSummary = Static<typeof ListOfUserSummarySchema>

export const DataReplicationCounterpartSchema = Type.Object(
  {
    BrokerId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Required. The unique broker id generated by Amazon MQ.' }),
    ]),
    Region: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Required. The region of the broker.' }),
    ]),
  },
  {
    ref: 'DataReplicationCounterpart',
    description: 'Specifies a broker in a data replication pair.',
  },
)

export type DataReplicationCounterpart = Static<typeof DataReplicationCounterpartSchema>

export const DataReplicationMetadataOutputSchema = Type.Object(
  {
    DataReplicationCounterpart: Type.Optional(
      Type.Intersect([
        DataReplicationCounterpartSchema,
        Type.Any({
          description:
            "Describes the replica/primary broker. Only returned if this broker is currently set as a primary or replica in the broker's dataReplicationRole property.",
        }),
      ]),
    ),
    DataReplicationRole: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Defines the role of this broker in a data replication pair. When a replica broker is promoted to primary, this role is interchanged.',
      }),
    ]),
  },
  {
    ref: 'DataReplicationMetadataOutput',
    description:
      'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode or pendingDataReplicationMode is set to CRDR.',
  },
)

export type DataReplicationMetadataOutput = Static<typeof DataReplicationMetadataOutputSchema>

export const DataReplicationModeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('CRDR')], {
  ref: 'DataReplicationMode',
  description: 'Specifies whether a broker is a part of a data replication pair.',
})

export type DataReplicationMode = Static<typeof DataReplicationModeSchema>

export const DescribeBrokerResponseSchema = Type.Object(
  {
    ActionsRequired: Type.Optional(
      Type.Intersect([
        ListOfActionRequiredSchema,
        Type.Any({ description: 'Actions required for a broker.' }),
      ]),
    ),
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
        }),
      ]),
    ),
    BrokerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The broker's Amazon Resource Name (ARN)." }),
      ]),
    ),
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      ]),
    ),
    BrokerInstances: Type.Optional(
      Type.Intersect([
        ListOfBrokerInstanceSchema,
        Type.Any({ description: 'A list of information about allocated brokers.' }),
      ]),
    ),
    BrokerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The broker's name. This value must be unique in your Amazon Web Services account account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
        }),
      ]),
    ),
    BrokerState: Type.Optional(
      Type.Intersect([BrokerStateSchema, Type.Any({ description: "The broker's status." })]),
    ),
    Configurations: Type.Optional(
      Type.Intersect([
        ConfigurationsSchema,
        Type.Any({ description: 'The list of all revisions for the specified configuration.' }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The time when the broker was created.' }),
      ]),
    ),
    DeploymentMode: Type.Optional(
      Type.Intersect([
        DeploymentModeSchema,
        Type.Any({ description: "The broker's deployment mode." }),
      ]),
    ),
    EncryptionOptions: Type.Optional(
      Type.Intersect([
        EncryptionOptionsSchema,
        Type.Any({ description: 'Encryption options for the broker.' }),
      ]),
    ),
    EngineType: Type.Optional(
      Type.Intersect([
        EngineTypeSchema,
        Type.Any({
          description:
            'The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
      ]),
    ),
    HostInstanceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The broker's instance type." })]),
    ),
    LdapServerMetadata: Type.Optional(
      Type.Intersect([
        LdapServerMetadataOutputSchema,
        Type.Any({
          description:
            'The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
        }),
      ]),
    ),
    Logs: Type.Optional(
      Type.Intersect([
        LogsSummarySchema,
        Type.Any({
          description:
            'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
        }),
      ]),
    ),
    MaintenanceWindowStartTime: Type.Optional(
      Type.Intersect([
        WeeklyStartTimeSchema,
        Type.Any({ description: 'The parameters that determine the WeeklyStartTime.' }),
      ]),
    ),
    PendingAuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'The authentication strategy that will be applied when the broker is rebooted. The default is SIMPLE.',
        }),
      ]),
    ),
    PendingEngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
      ]),
    ),
    PendingHostInstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        }),
      ]),
    ),
    PendingLdapServerMetadata: Type.Optional(
      Type.Intersect([
        LdapServerMetadataOutputSchema,
        Type.Any({
          description:
            'The metadata of the LDAP server that will be used to authenticate and authorize connections to the broker after it is rebooted.',
        }),
      ]),
    ),
    PendingSecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'The list of pending security groups to authorize connections to brokers.',
        }),
      ]),
    ),
    PubliclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Enables connections from applications outside of the VPC that hosts the broker's subnets.",
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        BrokerStorageTypeSchema,
        Type.Any({ description: "The broker's storage type." }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The list of all tags associated with this broker.' }),
      ]),
    ),
    Users: Type.Optional(
      Type.Intersect([
        ListOfUserSummarySchema,
        Type.Any({ description: 'The list of all broker usernames for the specified broker.' }),
      ]),
    ),
    DataReplicationMetadata: Type.Optional(
      Type.Intersect([
        DataReplicationMetadataOutputSchema,
        Type.Any({
          description:
            'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        }),
      ]),
    ),
    DataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description: 'Describes whether this broker is a part of a data replication pair.',
        }),
      ]),
    ),
    PendingDataReplicationMetadata: Type.Optional(
      Type.Intersect([
        DataReplicationMetadataOutputSchema,
        Type.Any({
          description:
            'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        }),
      ]),
    ),
    PendingDataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description:
            'Describes whether this broker will be a part of a data replication pair after reboot.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBrokerResponse' },
)

export type DescribeBrokerResponse = Static<typeof DescribeBrokerResponseSchema>

export const EngineVersionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Id for the version.' })]),
    ),
  },
  { ref: 'EngineVersion', description: 'Id of the engine version.' },
)

export type EngineVersion = Static<typeof EngineVersionSchema>

export const ListOfEngineVersionSchema = Type.Array(EngineVersionSchema, {
  ref: '__listOfEngineVersion',
})

export type ListOfEngineVersion = Static<typeof ListOfEngineVersionSchema>

export const BrokerEngineTypeSchema = Type.Object(
  {
    EngineType: Type.Optional(
      Type.Intersect([EngineTypeSchema, Type.Any({ description: "The broker's engine type." })]),
    ),
    EngineVersions: Type.Optional(
      Type.Intersect([
        ListOfEngineVersionSchema,
        Type.Any({ description: 'The list of engine versions.' }),
      ]),
    ),
  },
  { ref: 'BrokerEngineType', description: 'Types of broker engines.' },
)

export type BrokerEngineType = Static<typeof BrokerEngineTypeSchema>

export const ListOfBrokerEngineTypeSchema = Type.Array(BrokerEngineTypeSchema, {
  ref: '__listOfBrokerEngineType',
})

export type ListOfBrokerEngineType = Static<typeof ListOfBrokerEngineTypeSchema>

export const IntegerMin5Max100Schema = Type.Integer({
  ref: '__integerMin5Max100',
  minimum: 5,
  maximum: 100,
})

export type IntegerMin5Max100 = Static<typeof IntegerMin5Max100Schema>

export const DescribeBrokerEngineTypesResponseSchema = Type.Object(
  {
    BrokerEngineTypes: Type.Optional(
      Type.Intersect([
        ListOfBrokerEngineTypeSchema,
        Type.Any({ description: 'List of available engine types and versions.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerMin5Max100Schema,
        Type.Any({
          description:
            'Required. The maximum number of engine types that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBrokerEngineTypesResponse' },
)

export type DescribeBrokerEngineTypesResponse = Static<
  typeof DescribeBrokerEngineTypesResponseSchema
>

export const AvailabilityZoneSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Id for the availability zone.' })]),
    ),
  },
  { ref: 'AvailabilityZone', description: 'Name of the availability zone.' },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const ListOfAvailabilityZoneSchema = Type.Array(AvailabilityZoneSchema, {
  ref: '__listOfAvailabilityZone',
})

export type ListOfAvailabilityZone = Static<typeof ListOfAvailabilityZoneSchema>

export const ListOfDeploymentModeSchema = Type.Array(DeploymentModeSchema, {
  ref: '__listOfDeploymentMode',
})

export type ListOfDeploymentMode = Static<typeof ListOfDeploymentModeSchema>

export const BrokerInstanceOptionSchema = Type.Object(
  {
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        ListOfAvailabilityZoneSchema,
        Type.Any({ description: 'The list of available az.' }),
      ]),
    ),
    EngineType: Type.Optional(
      Type.Intersect([EngineTypeSchema, Type.Any({ description: "The broker's engine type." })]),
    ),
    HostInstanceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The broker's instance type." })]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        BrokerStorageTypeSchema,
        Type.Any({ description: "The broker's storage type." }),
      ]),
    ),
    SupportedDeploymentModes: Type.Optional(
      Type.Intersect([
        ListOfDeploymentModeSchema,
        Type.Any({ description: 'The list of supported deployment modes.' }),
      ]),
    ),
    SupportedEngineVersions: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'The list of supported engine versions.' }),
      ]),
    ),
  },
  { ref: 'BrokerInstanceOption', description: 'Option for host instance type.' },
)

export type BrokerInstanceOption = Static<typeof BrokerInstanceOptionSchema>

export const ListOfBrokerInstanceOptionSchema = Type.Array(BrokerInstanceOptionSchema, {
  ref: '__listOfBrokerInstanceOption',
})

export type ListOfBrokerInstanceOption = Static<typeof ListOfBrokerInstanceOptionSchema>

export const DescribeBrokerInstanceOptionsResponseSchema = Type.Object(
  {
    BrokerInstanceOptions: Type.Optional(
      Type.Intersect([
        ListOfBrokerInstanceOptionSchema,
        Type.Any({ description: 'List of available broker instance options.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerMin5Max100Schema,
        Type.Any({
          description:
            'Required. The maximum number of instance options that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBrokerInstanceOptionsResponse' },
)

export type DescribeBrokerInstanceOptionsResponse = Static<
  typeof DescribeBrokerInstanceOptionsResponseSchema
>

export const DescribeConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Required. The ARN of the configuration.' }),
      ]),
    ),
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'Required. The date and time of the configuration revision.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Required. The description of the configuration.' }),
      ]),
    ),
    EngineType: Type.Optional(
      Type.Intersect([
        EngineTypeSchema,
        Type.Any({
          description:
            'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({ description: 'Required. The latest revision of the configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The list of all tags associated with this configuration.' }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationResponse' },
)

export type DescribeConfigurationResponse = Static<typeof DescribeConfigurationResponseSchema>

export const DescribeConfigurationRevisionResponseSchema = Type.Object(
  {
    ConfigurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'Required. The date and time of the configuration.' }),
      ]),
    ),
    Data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon MQ for ActiveMQ: the base64-encoded XML configuration. Amazon MQ for RabbitMQ: base64-encoded Cuttlefish.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the configuration.' }),
      ]),
    ),
  },
  { ref: 'DescribeConfigurationRevisionResponse' },
)

export type DescribeConfigurationRevisionResponse = Static<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const UserPendingChangesSchema = Type.Object(
  {
    ConsoleAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
      ]),
    ),
    PendingChange: Type.Intersect([
      ChangeTypeSchema,
      Type.Any({ description: 'Required. The type of change pending for the ActiveMQ user.' }),
    ]),
  },
  {
    ref: 'UserPendingChanges',
    description:
      'Returns information about the status of the changes pending for the ActiveMQ user.',
  },
)

export type UserPendingChanges = Static<typeof UserPendingChangesSchema>

export const DescribeUserResponseSchema = Type.Object(
  {
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the broker.',
        }),
      ]),
    ),
    ConsoleAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
      ]),
    ),
    Pending: Type.Optional(
      Type.Intersect([
        UserPendingChangesSchema,
        Type.Any({ description: 'The status of the changes pending for the ActiveMQ user.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Required. The username of the ActiveMQ user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
      ]),
    ),
    ReplicationUser: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Describes whether the user is intended for data replication' }),
      ]),
    ),
  },
  { ref: 'DescribeUserResponse' },
)

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const BrokerSummarySchema = Type.Object(
  {
    BrokerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The broker's Amazon Resource Name (ARN)." }),
      ]),
    ),
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      ]),
    ),
    BrokerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The broker's name. This value is unique in your Amazon Web Services account, 1-50 characters long, and containing only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
        }),
      ]),
    ),
    BrokerState: Type.Optional(
      Type.Intersect([BrokerStateSchema, Type.Any({ description: "The broker's status." })]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'The time when the broker was created.' }),
      ]),
    ),
    DeploymentMode: Type.Intersect([
      DeploymentModeSchema,
      Type.Any({ description: "The broker's deployment mode." }),
    ]),
    EngineType: Type.Intersect([
      EngineTypeSchema,
      Type.Any({ description: 'The type of broker engine.' }),
    ]),
    HostInstanceType: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The broker's instance type." })]),
    ),
  },
  { ref: 'BrokerSummary', description: 'Returns information about all brokers.' },
)

export type BrokerSummary = Static<typeof BrokerSummarySchema>

export const ListOfBrokerSummarySchema = Type.Array(BrokerSummarySchema, {
  ref: '__listOfBrokerSummary',
})

export type ListOfBrokerSummary = Static<typeof ListOfBrokerSummarySchema>

export const ListBrokersResponseSchema = Type.Object(
  {
    BrokerSummaries: Type.Optional(
      Type.Intersect([
        ListOfBrokerSummarySchema,
        Type.Any({ description: 'A list of information about all brokers.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListBrokersResponse' },
)

export type ListBrokersResponse = Static<typeof ListBrokersResponseSchema>

export const ListOfConfigurationRevisionSchema = Type.Array(ConfigurationRevisionSchema, {
  ref: '__listOfConfigurationRevision',
})

export type ListOfConfigurationRevision = Static<typeof ListOfConfigurationRevisionSchema>

export const ListConfigurationRevisionsResponseSchema = Type.Object(
  {
    ConfigurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the configuration.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of configuration revisions that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
    Revisions: Type.Optional(
      Type.Intersect([
        ListOfConfigurationRevisionSchema,
        Type.Any({ description: 'The list of all revisions for the specified configuration.' }),
      ]),
    ),
  },
  { ref: 'ListConfigurationRevisionsResponse' },
)

export type ListConfigurationRevisionsResponse = Static<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = Type.Object(
  {
    Arn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Required. The ARN of the configuration.' }),
    ]),
    AuthenticationStrategy: Type.Intersect([
      AuthenticationStrategySchema,
      Type.Any({
        description:
          'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
      }),
    ]),
    Created: Type.Intersect([
      TimestampIso8601Schema,
      Type.Any({ description: 'Required. The date and time of the configuration revision.' }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Required. The description of the configuration.' }),
    ]),
    EngineType: Type.Intersect([
      EngineTypeSchema,
      Type.Any({
        description:
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
      }),
    ]),
    EngineVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
      }),
    ]),
    LatestRevision: Type.Intersect([
      ConfigurationRevisionSchema,
      Type.Any({ description: 'Required. The latest revision of the configuration.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The list of all tags associated with this configuration.' }),
      ]),
    ),
  },
  { ref: 'Configuration', description: 'Returns information about all configurations.' },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = Type.Array(ConfigurationSchema, {
  ref: '__listOfConfiguration',
})

export type ListOfConfiguration = Static<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = Type.Object(
  {
    Configurations: Type.Optional(
      Type.Intersect([
        ListOfConfigurationSchema,
        Type.Any({ description: 'The list of all revisions for the specified configuration.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of configurations that Amazon MQ can return per page (20 by default). This value must be an integer from 5 to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListConfigurationsResponse' },
)

export type ListConfigurationsResponse = Static<typeof ListConfigurationsResponseSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The key-value pair for the resource tag.' }),
      ]),
    ),
  },
  { ref: 'ListTagsResponse' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the broker.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerMin5Max100Schema,
        Type.Any({
          description:
            'Required. The maximum number of ActiveMQ users that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
      ]),
    ),
    Users: Type.Optional(
      Type.Intersect([
        ListOfUserSummarySchema,
        Type.Any({
          description:
            'Required. The list of all ActiveMQ usernames for the specified broker. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const PromoteResponseSchema = Type.Object(
  {
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      ]),
    ),
  },
  { ref: 'PromoteResponse' },
)

export type PromoteResponse = Static<typeof PromoteResponseSchema>

export const RebootBrokerResponseSchema = Type.Object({}, { ref: 'RebootBrokerResponse' })

export type RebootBrokerResponse = Static<typeof RebootBrokerResponseSchema>

export const LogsSchema = Type.Object(
  {
    Audit: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    General: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enables general logging.' })]),
    ),
  },
  {
    ref: 'Logs',
    description: 'The list of information about logs to be enabled for the specified broker.',
  },
)

export type Logs = Static<typeof LogsSchema>

export const UpdateBrokerResponseSchema = Type.Object(
  {
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The new boolean value that specifies whether broker engines automatically upgrade to new minor versions as new versions are released and supported by Amazon MQ.',
        }),
      ]),
    ),
    BrokerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Required. The unique ID that Amazon MQ generates for the broker.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({ description: 'The ID of the updated configuration.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
      ]),
    ),
    HostInstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        }),
      ]),
    ),
    LdapServerMetadata: Type.Optional(
      Type.Intersect([
        LdapServerMetadataOutputSchema,
        Type.Any({
          description:
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    Logs: Type.Optional(
      Type.Intersect([
        LogsSchema,
        Type.Any({
          description: 'The list of information about logs to be enabled for the specified broker.',
        }),
      ]),
    ),
    MaintenanceWindowStartTime: Type.Optional(
      Type.Intersect([
        WeeklyStartTimeSchema,
        Type.Any({ description: 'The parameters that determine the WeeklyStartTime.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
        }),
      ]),
    ),
    DataReplicationMetadata: Type.Optional(
      Type.Intersect([
        DataReplicationMetadataOutputSchema,
        Type.Any({
          description:
            'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        }),
      ]),
    ),
    DataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description: 'Describes whether this broker is a part of a data replication pair.',
        }),
      ]),
    ),
    PendingDataReplicationMetadata: Type.Optional(
      Type.Intersect([
        DataReplicationMetadataOutputSchema,
        Type.Any({
          description:
            'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        }),
      ]),
    ),
    PendingDataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description:
            'Describes whether this broker will be a part of a data replication pair after reboot.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBrokerResponse' },
)

export type UpdateBrokerResponse = Static<typeof UpdateBrokerResponseSchema>

export const SanitizationWarningReasonSchema = Type.Union(
  [
    Type.Literal('DISALLOWED_ELEMENT_REMOVED'),
    Type.Literal('DISALLOWED_ATTRIBUTE_REMOVED'),
    Type.Literal('INVALID_ATTRIBUTE_VALUE_REMOVED'),
  ],
  {
    ref: 'SanitizationWarningReason',
    description: 'The reason for which the configuration elements or attributes were sanitized.',
  },
)

export type SanitizationWarningReason = Static<typeof SanitizationWarningReasonSchema>

export const SanitizationWarningSchema = Type.Object(
  {
    AttributeName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the configuration attribute that has been sanitized.',
        }),
      ]),
    ),
    ElementName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the configuration element that has been sanitized.' }),
      ]),
    ),
    Reason: Type.Intersect([
      SanitizationWarningReasonSchema,
      Type.Any({
        description:
          'The reason for which the configuration elements or attributes were sanitized.',
      }),
    ]),
  },
  {
    ref: 'SanitizationWarning',
    description:
      'Returns information about the configuration element or attribute that was sanitized in the configuration.',
  },
)

export type SanitizationWarning = Static<typeof SanitizationWarningSchema>

export const ListOfSanitizationWarningSchema = Type.Array(SanitizationWarningSchema, {
  ref: '__listOfSanitizationWarning',
})

export type ListOfSanitizationWarning = Static<typeof ListOfSanitizationWarningSchema>

export const UpdateConfigurationResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the configuration.' }),
      ]),
    ),
    Created: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({ description: 'Required. The date and time of the configuration.' }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID that Amazon MQ generates for the configuration.' }),
      ]),
    ),
    LatestRevision: Type.Optional(
      Type.Intersect([
        ConfigurationRevisionSchema,
        Type.Any({ description: 'The latest revision of the configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
      ]),
    ),
    Warnings: Type.Optional(
      Type.Intersect([
        ListOfSanitizationWarningSchema,
        Type.Any({
          description:
            'The list of the first 20 warnings about the configuration elements or attributes that were sanitized.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConfigurationResponse' },
)

export type UpdateConfigurationResponse = Static<typeof UpdateConfigurationResponseSchema>

export const UpdateUserResponseSchema = Type.Object({}, { ref: 'UpdateUserResponse' })

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const LdapServerMetadataInputSchema = Type.Object(
  {
    Hosts: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description:
          'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
      }),
    ]),
    RoleBase: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
      }),
    ]),
    RoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
        }),
      ]),
    ),
    RoleSearchMatching: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
      }),
    ]),
    RoleSearchSubtree: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
        }),
      ]),
    ),
    ServiceAccountPassword: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
      }),
    ]),
    ServiceAccountUsername: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
      }),
    ]),
    UserBase: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
      }),
    ]),
    UserRoleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the name of the LDAP attribute for the user group membership.',
        }),
      ]),
    ),
    UserSearchMatching: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
      }),
    ]),
    UserSearchSubtree: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
        }),
      ]),
    ),
  },
  {
    ref: 'LdapServerMetadataInput',
    description:
      '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
  },
)

export type LdapServerMetadataInput = Static<typeof LdapServerMetadataInputSchema>

export const ListOfUserSchema = Type.Array(UserSchema, { ref: '__listOfUser' })

export type ListOfUser = Static<typeof ListOfUserSchema>

export const CreateBrokerRequestSchema = Type.Object(
  {
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
      }),
    ]),
    BrokerName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
      }),
    ]),
    Configuration: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({ description: 'A list of information about the configuration.' }),
      ]),
    ),
    CreatorRequestId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
        }),
      ]),
    ),
    DeploymentMode: Type.Intersect([
      DeploymentModeSchema,
      Type.Any({ description: "Required. The broker's deployment mode." }),
    ]),
    EncryptionOptions: Type.Optional(
      Type.Intersect([
        EncryptionOptionsSchema,
        Type.Any({ description: 'Encryption options for the broker.' }),
      ]),
    ),
    EngineType: Type.Intersect([
      EngineTypeSchema,
      Type.Any({
        description:
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
      }),
    ]),
    EngineVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    ]),
    HostInstanceType: Type.Intersect([
      StringSchema,
      Type.Any({ description: "Required. The broker's instance type." }),
    ]),
    LdapServerMetadata: Type.Optional(
      Type.Intersect([
        LdapServerMetadataInputSchema,
        Type.Any({
          description:
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    Logs: Type.Optional(
      Type.Intersect([
        LogsSchema,
        Type.Any({ description: 'Enables Amazon CloudWatch logging for brokers.' }),
      ]),
    ),
    MaintenanceWindowStartTime: Type.Optional(
      Type.Intersect([
        WeeklyStartTimeSchema,
        Type.Any({ description: 'The parameters that determine the WeeklyStartTime.' }),
      ]),
    ),
    PubliclyAccessible: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
      }),
    ]),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
        }),
      ]),
    ),
    StorageType: Type.Optional(
      Type.Intersect([
        BrokerStorageTypeSchema,
        Type.Any({ description: "The broker's storage type." }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Create tags when creating the broker.' }),
      ]),
    ),
    Users: Type.Intersect([
      ListOfUserSchema,
      Type.Any({
        description:
          'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
      }),
    ]),
    DataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description: 'Defines whether this broker is a part of a data replication pair.',
        }),
      ]),
    ),
    DataReplicationPrimaryBrokerArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBrokerRequest', description: 'Creates a broker using the specified properties.' },
)

export type CreateBrokerRequest = Static<typeof CreateBrokerRequestSchema>

export const CreateConfigurationRequestSchema = Type.Object(
  {
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
      ]),
    ),
    EngineType: Type.Intersect([
      EngineTypeSchema,
      Type.Any({
        description:
          'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
      }),
    ]),
    EngineVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'Create tags when creating the configuration.' }),
      ]),
    ),
  },
  {
    ref: 'CreateConfigurationRequest',
    description:
      'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
  },
)

export type CreateConfigurationRequest = Static<typeof CreateConfigurationRequestSchema>

export const CreateTagsRequestSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        MapOfStringSchema,
        Type.Any({ description: 'The key-value pair for the resource tag.' }),
      ]),
    ),
  },
  { ref: 'CreateTagsRequest', description: 'A map of the key-value pairs for the resource tag.' },
)

export type CreateTagsRequest = Static<typeof CreateTagsRequestSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    ConsoleAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
      ]),
    ),
    Password: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      }),
    ]),
    ReplicationUser: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Defines if this user is intended for CRDR replication purposes.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserRequest', description: 'Creates a new ActiveMQ user.' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const DeleteBrokerRequestSchema = Type.Object({}, { ref: 'DeleteBrokerRequest' })

export type DeleteBrokerRequest = Static<typeof DeleteBrokerRequestSchema>

export const DeleteTagsRequestSchema = Type.Object({}, { ref: 'DeleteTagsRequest' })

export type DeleteTagsRequest = Static<typeof DeleteTagsRequestSchema>

export const DeleteUserRequestSchema = Type.Object({}, { ref: 'DeleteUserRequest' })

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeBrokerEngineTypesRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBrokerEngineTypesRequest' },
)

export type DescribeBrokerEngineTypesRequest = Static<typeof DescribeBrokerEngineTypesRequestSchema>

export const DescribeBrokerInstanceOptionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBrokerInstanceOptionsRequest' },
)

export type DescribeBrokerInstanceOptionsRequest = Static<
  typeof DescribeBrokerInstanceOptionsRequestSchema
>

export const DescribeBrokerRequestSchema = Type.Object({}, { ref: 'DescribeBrokerRequest' })

export type DescribeBrokerRequest = Static<typeof DescribeBrokerRequestSchema>

export const DescribeConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeConfigurationRequest' },
)

export type DescribeConfigurationRequest = Static<typeof DescribeConfigurationRequestSchema>

export const DescribeConfigurationRevisionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeConfigurationRevisionRequest' },
)

export type DescribeConfigurationRevisionRequest = Static<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeUserRequestSchema = Type.Object({}, { ref: 'DescribeUserRequest' })

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const ListBrokersRequestSchema = Type.Object({}, { ref: 'ListBrokersRequest' })

export type ListBrokersRequest = Static<typeof ListBrokersRequestSchema>

export const ListConfigurationRevisionsRequestSchema = Type.Object(
  {},
  { ref: 'ListConfigurationRevisionsRequest' },
)

export type ListConfigurationRevisionsRequest = Static<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = Type.Object({}, { ref: 'ListConfigurationsRequest' })

export type ListConfigurationsRequest = Static<typeof ListConfigurationsRequestSchema>

export const ListTagsRequestSchema = Type.Object({}, { ref: 'ListTagsRequest' })

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const ListUsersRequestSchema = Type.Object({}, { ref: 'ListUsersRequest' })

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const PromoteModeSchema = Type.Union(
  [Type.Literal('SWITCHOVER'), Type.Literal('FAILOVER')],
  { ref: 'PromoteMode', description: 'The Promote mode requested.' },
)

export type PromoteMode = Static<typeof PromoteModeSchema>

export const PromoteRequestSchema = Type.Object(
  {
    Mode: Type.Intersect([
      PromoteModeSchema,
      Type.Any({
        description:
          'The Promote mode requested. Note: Valid values for the parameter are SWITCHOVER, FAILOVER.',
      }),
    ]),
  },
  {
    ref: 'PromoteRequest',
    description: 'Promotes a data replication replica broker to the primary broker role.',
  },
)

export type PromoteRequest = Static<typeof PromoteRequestSchema>

export const RebootBrokerRequestSchema = Type.Object({}, { ref: 'RebootBrokerRequest' })

export type RebootBrokerRequest = Static<typeof RebootBrokerRequestSchema>

export const UpdateBrokerRequestSchema = Type.Object(
  {
    AuthenticationStrategy: Type.Optional(
      Type.Intersect([
        AuthenticationStrategySchema,
        Type.Any({
          description:
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
      ]),
    ),
    AutoMinorVersionUpgrade: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
        }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        ConfigurationIdSchema,
        Type.Any({ description: 'A list of information about the configuration.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
      ]),
    ),
    HostInstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        }),
      ]),
    ),
    LdapServerMetadata: Type.Optional(
      Type.Intersect([
        LdapServerMetadataInputSchema,
        Type.Any({
          description:
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
        }),
      ]),
    ),
    Logs: Type.Optional(
      Type.Intersect([
        LogsSchema,
        Type.Any({ description: 'Enables Amazon CloudWatch logging for brokers.' }),
      ]),
    ),
    MaintenanceWindowStartTime: Type.Optional(
      Type.Intersect([
        WeeklyStartTimeSchema,
        Type.Any({ description: 'The parameters that determine the WeeklyStartTime.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
        }),
      ]),
    ),
    DataReplicationMode: Type.Optional(
      Type.Intersect([
        DataReplicationModeSchema,
        Type.Any({
          description: 'Defines whether this broker is a part of a data replication pair.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBrokerRequest', description: 'Updates the broker using the specified properties.' },
)

export type UpdateBrokerRequest = Static<typeof UpdateBrokerRequestSchema>

export const UpdateConfigurationRequestSchema = Type.Object(
  {
    Data: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateConfigurationRequest', description: 'Updates the specified configuration.' },
)

export type UpdateConfigurationRequest = Static<typeof UpdateConfigurationRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    ConsoleAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
        }),
      ]),
    ),
    ReplicationUser: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Defines whether the user is intended for data replication.' }),
      ]),
    ),
  },
  { ref: 'UpdateUserRequest', description: 'Updates the information for an ActiveMQ user.' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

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
