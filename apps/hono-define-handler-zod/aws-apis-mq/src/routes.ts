import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CreateBrokerResponseSchema = z.object({
  BrokerArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: "The broker's Amazon Resource Name (ARN)." }),
    )
    .exactOptional(),
  BrokerId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
})

export type CreateBrokerResponse = z.infer<typeof CreateBrokerResponseSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const DayOfWeekSchema = z.enum([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const UserSchema = z
  .object({
    ConsoleAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables access to the ActiveMQ Web Console for the ActiveMQ user. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
    Password: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
        }),
    ),
    Username: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The username of the broker user. The following restrictions apply to broker usernames:</p> <ul><li><p>For Amazon MQ for ActiveMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.</p></li> <li><p>para>For Amazon MQ for RabbitMQ brokers, this value can contain only alphanumeric characters, dashes, periods, underscores (- . _). This value must not contain a tilde (~) character. Amazon MQ prohibts using guest as a valid usename. This value must be 2-100 characters long.</p></para></li></ul> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker usernames. Broker usernames are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker usernames are not intended to be used for private or sensitive data.</p></important>',
        }),
    ),
    ReplicationUser: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Defines if this user is intended for CRDR replication purposes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A user associated with the broker. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
  })

export type User = z.infer<typeof UserSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const AuthenticationStrategySchema = z
  .enum(['SIMPLE', 'LDAP'])
  .meta({
    description:
      'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
  })

export type AuthenticationStrategy = z.infer<typeof AuthenticationStrategySchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const ConfigurationRevisionSchema = z
  .object({
    Created: z.intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration revision.' }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the configuration revision.' }),
      )
      .exactOptional(),
    Revision: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'Required. The revision number of the configuration.' }),
    ),
  })
  .meta({ description: 'Returns information about the specified configuration revision.' })

export type ConfigurationRevision = z.infer<typeof ConfigurationRevisionSchema>

export const CreateConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Required. The Amazon Resource Name (ARN) of the configuration.' }),
    )
    .exactOptional(),
  AuthenticationStrategy: z
    .intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
    )
    .exactOptional(),
  LatestRevision: z
    .intersection(
      ConfigurationRevisionSchema,
      z.any().meta({ description: 'The latest revision of the configuration.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
    )
    .exactOptional(),
})

export type CreateConfigurationResponse = z.infer<typeof CreateConfigurationResponseSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const CreateUserResponseSchema = z.object({})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const DeleteBrokerResponseSchema = z.object({
  BrokerId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
})

export type DeleteBrokerResponse = z.infer<typeof DeleteBrokerResponseSchema>

export const DeleteUserResponseSchema = z.object({})

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const ActionRequiredSchema = z
  .object({
    ActionRequiredCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The code you can use to find instructions on the action required to resolve your broker issue.',
          }),
      )
      .exactOptional(),
    ActionRequiredInfo: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Information about the action required to resolve your broker issue.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Action required for a broker.' })

export type ActionRequired = z.infer<typeof ActionRequiredSchema>

export const ListOfActionRequiredSchema = z.array(ActionRequiredSchema)

export type ListOfActionRequired = z.infer<typeof ListOfActionRequiredSchema>

export const BrokerInstanceSchema = z
  .object({
    ConsoleURL: z
      .intersection(StringSchema, z.any().meta({ description: 'The brokers web console URL.' }))
      .exactOptional(),
    Endpoints: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: "The broker's wire-level protocol endpoints." }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the Elastic Network Interface (ENI) attached to the broker. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about all brokers.' })

export type BrokerInstance = z.infer<typeof BrokerInstanceSchema>

export const ListOfBrokerInstanceSchema = z.array(BrokerInstanceSchema)

export type ListOfBrokerInstance = z.infer<typeof ListOfBrokerInstanceSchema>

export const BrokerStateSchema = z
  .enum([
    'CREATION_IN_PROGRESS',
    'CREATION_FAILED',
    'DELETION_IN_PROGRESS',
    'RUNNING',
    'REBOOT_IN_PROGRESS',
    'CRITICAL_ACTION_REQUIRED',
    'REPLICA',
  ])
  .meta({ description: "The broker's status." })

export type BrokerState = z.infer<typeof BrokerStateSchema>

export const ConfigurationIdSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
    ),
    Revision: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The revision number of the configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of information about the configuration.' })

export type ConfigurationId = z.infer<typeof ConfigurationIdSchema>

export const ListOfConfigurationIdSchema = z.array(ConfigurationIdSchema)

export type ListOfConfigurationId = z.infer<typeof ListOfConfigurationIdSchema>

export const ConfigurationsSchema = z
  .object({
    Current: z
      .intersection(
        ConfigurationIdSchema,
        z.any().meta({ description: "The broker's current configuration." }),
      )
      .exactOptional(),
    History: z
      .intersection(
        ListOfConfigurationIdSchema,
        z.any().meta({ description: 'The history of configurations applied to the broker.' }),
      )
      .exactOptional(),
    Pending: z
      .intersection(
        ConfigurationIdSchema,
        z.any().meta({ description: "The broker's pending configuration." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Broker configuration information' })

export type Configurations = z.infer<typeof ConfigurationsSchema>

export const DeploymentModeSchema = z
  .enum(['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ'])
  .meta({ description: "The broker's deployment mode." })

export type DeploymentMode = z.infer<typeof DeploymentModeSchema>

export const EncryptionOptionsSchema = z
  .object({
    KmsKeyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
          }),
      )
      .exactOptional(),
    UseAwsOwnedKey: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
        }),
    ),
  })
  .meta({ description: 'Encryption options for the broker.' })

export type EncryptionOptions = z.infer<typeof EncryptionOptionsSchema>

export const EngineTypeSchema = z
  .enum(['ACTIVEMQ', 'RABBITMQ'])
  .meta({ description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.' })

export type EngineType = z.infer<typeof EngineTypeSchema>

export const LdapServerMetadataOutputSchema = z
  .object({
    Hosts: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
        }),
    ),
    RoleBase: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
        }),
    ),
    RoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          }),
      )
      .exactOptional(),
    RoleSearchMatching: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
        }),
    ),
    RoleSearchSubtree: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          }),
      )
      .exactOptional(),
    ServiceAccountUsername: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        }),
    ),
    UserBase: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
        }),
    ),
    UserRoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the name of the LDAP attribute for the user group membership.',
          }),
      )
      .exactOptional(),
    UserSearchMatching: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n               dc=com.",
        }),
    ),
    UserSearchSubtree: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
  })

export type LdapServerMetadataOutput = z.infer<typeof LdapServerMetadataOutputSchema>

export const PendingLogsSchema = z
  .object({
    Audit: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
          }),
      )
      .exactOptional(),
    General: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enables general logging.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The list of information about logs to be enabled for the specified broker.',
  })

export type PendingLogs = z.infer<typeof PendingLogsSchema>

export const LogsSummarySchema = z
  .object({
    Audit: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged.',
          }),
      )
      .exactOptional(),
    AuditLogGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The location of the CloudWatch Logs log group where audit logs are sent.',
          }),
      )
      .exactOptional(),
    General: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Enables general logging.' }),
    ),
    GeneralLogGroup: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The location of the CloudWatch Logs log group where general logs are sent.',
        }),
    ),
    Pending: z
      .intersection(
        PendingLogsSchema,
        z
          .any()
          .meta({
            description:
              'The list of information about logs pending to be deployed for the specified broker.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
  })

export type LogsSummary = z.infer<typeof LogsSummarySchema>

export const WeeklyStartTimeSchema = z
  .object({
    DayOfWeek: z.intersection(
      DayOfWeekSchema,
      z.any().meta({ description: 'Required. The day of the week.' }),
    ),
    TimeOfDay: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The time, in 24-hour format.' }),
    ),
    TimeZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
  })

export type WeeklyStartTime = z.infer<typeof WeeklyStartTimeSchema>

export const BrokerStorageTypeSchema = z
  .enum(['EBS', 'EFS'])
  .meta({
    description:
      "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
  })

export type BrokerStorageType = z.infer<typeof BrokerStorageTypeSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const ChangeTypeSchema = z
  .enum(['CREATE', 'UPDATE', 'DELETE'])
  .meta({ description: 'The type of change pending for the ActiveMQ user.' })

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const UserSummarySchema = z
  .object({
    PendingChange: z
      .intersection(
        ChangeTypeSchema,
        z.any().meta({ description: 'The type of change pending for the broker user.' }),
      )
      .exactOptional(),
    Username: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The username of the broker user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
    ),
  })
  .meta({ description: 'Returns a list of all broker users. Does not apply to RabbitMQ brokers.' })

export type UserSummary = z.infer<typeof UserSummarySchema>

export const ListOfUserSummarySchema = z.array(UserSummarySchema)

export type ListOfUserSummary = z.infer<typeof ListOfUserSummarySchema>

export const DataReplicationCounterpartSchema = z
  .object({
    BrokerId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The unique broker id generated by Amazon MQ.' }),
    ),
    Region: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The region of the broker.' }),
    ),
  })
  .meta({ description: 'Specifies a broker in a data replication pair.' })

export type DataReplicationCounterpart = z.infer<typeof DataReplicationCounterpartSchema>

export const DataReplicationMetadataOutputSchema = z
  .object({
    DataReplicationCounterpart: z
      .intersection(
        DataReplicationCounterpartSchema,
        z
          .any()
          .meta({
            description:
              "Describes the replica/primary broker. Only returned if this broker is currently set as a primary or replica in the broker's dataReplicationRole property.",
          }),
      )
      .exactOptional(),
    DataReplicationRole: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Defines the role of this broker in a data replication pair. When a replica broker is promoted to primary, this role is interchanged.',
        }),
    ),
  })
  .meta({
    description:
      'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode or pendingDataReplicationMode is set to CRDR.',
  })

export type DataReplicationMetadataOutput = z.infer<typeof DataReplicationMetadataOutputSchema>

export const DataReplicationModeSchema = z
  .enum(['NONE', 'CRDR'])
  .meta({ description: 'Specifies whether a broker is a part of a data replication pair.' })

export type DataReplicationMode = z.infer<typeof DataReplicationModeSchema>

export const DescribeBrokerResponseSchema = z.object({
  ActionsRequired: z
    .intersection(
      ListOfActionRequiredSchema,
      z.any().meta({ description: 'Actions required for a broker.' }),
    )
    .exactOptional(),
  AuthenticationStrategy: z
    .intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
    )
    .exactOptional(),
  AutoMinorVersionUpgrade: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
        }),
    )
    .exactOptional(),
  BrokerArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: "The broker's Amazon Resource Name (ARN)." }),
    )
    .exactOptional(),
  BrokerId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
  BrokerInstances: z
    .intersection(
      ListOfBrokerInstanceSchema,
      z.any().meta({ description: 'A list of information about allocated brokers.' }),
    )
    .exactOptional(),
  BrokerName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The broker's name. This value must be unique in your Amazon Web Services account account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
        }),
    )
    .exactOptional(),
  BrokerState: z
    .intersection(BrokerStateSchema, z.any().meta({ description: "The broker's status." }))
    .exactOptional(),
  Configurations: z
    .intersection(
      ConfigurationsSchema,
      z.any().meta({ description: 'The list of all revisions for the specified configuration.' }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'The time when the broker was created.' }),
    )
    .exactOptional(),
  DeploymentMode: z
    .intersection(
      DeploymentModeSchema,
      z.any().meta({ description: "The broker's deployment mode." }),
    )
    .exactOptional(),
  EncryptionOptions: z
    .intersection(
      EncryptionOptionsSchema,
      z.any().meta({ description: 'Encryption options for the broker.' }),
    )
    .exactOptional(),
  EngineType: z
    .intersection(
      EngineTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    )
    .exactOptional(),
  HostInstanceType: z
    .intersection(StringSchema, z.any().meta({ description: "The broker's instance type." }))
    .exactOptional(),
  LdapServerMetadata: z
    .intersection(
      LdapServerMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The metadata of the LDAP server used to authenticate and authorize connections to the broker.',
        }),
    )
    .exactOptional(),
  Logs: z
    .intersection(
      LogsSummarySchema,
      z
        .any()
        .meta({
          description:
            'The list of information about logs currently enabled and pending to be deployed for the specified broker.',
        }),
    )
    .exactOptional(),
  MaintenanceWindowStartTime: z
    .intersection(
      WeeklyStartTimeSchema,
      z.any().meta({ description: 'The parameters that determine the WeeklyStartTime.' }),
    )
    .exactOptional(),
  PendingAuthenticationStrategy: z
    .intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'The authentication strategy that will be applied when the broker is rebooted. The default is SIMPLE.',
        }),
    )
    .exactOptional(),
  PendingEngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    )
    .exactOptional(),
  PendingHostInstanceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        }),
    )
    .exactOptional(),
  PendingLdapServerMetadata: z
    .intersection(
      LdapServerMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The metadata of the LDAP server that will be used to authenticate and authorize connections to the broker after it is rebooted.',
        }),
    )
    .exactOptional(),
  PendingSecurityGroups: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description: 'The list of pending security groups to authorize connections to brokers.',
        }),
    )
    .exactOptional(),
  PubliclyAccessible: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Enables connections from applications outside of the VPC that hosts the broker's subnets.",
        }),
    )
    .exactOptional(),
  SecurityGroups: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
        }),
    )
    .exactOptional(),
  StorageType: z
    .intersection(
      BrokerStorageTypeSchema,
      z.any().meta({ description: "The broker's storage type." }),
    )
    .exactOptional(),
  SubnetIds: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z.any().meta({ description: 'The list of all tags associated with this broker.' }),
    )
    .exactOptional(),
  Users: z
    .intersection(
      ListOfUserSummarySchema,
      z.any().meta({ description: 'The list of all broker usernames for the specified broker.' }),
    )
    .exactOptional(),
  DataReplicationMetadata: z
    .intersection(
      DataReplicationMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        }),
    )
    .exactOptional(),
  DataReplicationMode: z
    .intersection(
      DataReplicationModeSchema,
      z
        .any()
        .meta({
          description: 'Describes whether this broker is a part of a data replication pair.',
        }),
    )
    .exactOptional(),
  PendingDataReplicationMetadata: z
    .intersection(
      DataReplicationMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        }),
    )
    .exactOptional(),
  PendingDataReplicationMode: z
    .intersection(
      DataReplicationModeSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether this broker will be a part of a data replication pair after reboot.',
        }),
    )
    .exactOptional(),
})

export type DescribeBrokerResponse = z.infer<typeof DescribeBrokerResponseSchema>

export const EngineVersionSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Id for the version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Id of the engine version.' })

export type EngineVersion = z.infer<typeof EngineVersionSchema>

export const ListOfEngineVersionSchema = z.array(EngineVersionSchema)

export type ListOfEngineVersion = z.infer<typeof ListOfEngineVersionSchema>

export const BrokerEngineTypeSchema = z
  .object({
    EngineType: z
      .intersection(EngineTypeSchema, z.any().meta({ description: "The broker's engine type." }))
      .exactOptional(),
    EngineVersions: z
      .intersection(
        ListOfEngineVersionSchema,
        z.any().meta({ description: 'The list of engine versions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Types of broker engines.' })

export type BrokerEngineType = z.infer<typeof BrokerEngineTypeSchema>

export const ListOfBrokerEngineTypeSchema = z.array(BrokerEngineTypeSchema)

export type ListOfBrokerEngineType = z.infer<typeof ListOfBrokerEngineTypeSchema>

export const IntegerMin5Max100Schema = z.int().min(5).max(100)

export type IntegerMin5Max100 = z.infer<typeof IntegerMin5Max100Schema>

export const DescribeBrokerEngineTypesResponseSchema = z.object({
  BrokerEngineTypes: z
    .intersection(
      ListOfBrokerEngineTypeSchema,
      z.any().meta({ description: 'List of available engine types and versions.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerMin5Max100Schema,
      z
        .any()
        .meta({
          description:
            'Required. The maximum number of engine types that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeBrokerEngineTypesResponse = z.infer<
  typeof DescribeBrokerEngineTypesResponseSchema
>

export const AvailabilityZoneSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Id for the availability zone.' }))
      .exactOptional(),
  })
  .meta({ description: 'Name of the availability zone.' })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const ListOfAvailabilityZoneSchema = z.array(AvailabilityZoneSchema)

export type ListOfAvailabilityZone = z.infer<typeof ListOfAvailabilityZoneSchema>

export const ListOfDeploymentModeSchema = z.array(DeploymentModeSchema)

export type ListOfDeploymentMode = z.infer<typeof ListOfDeploymentModeSchema>

export const BrokerInstanceOptionSchema = z
  .object({
    AvailabilityZones: z
      .intersection(
        ListOfAvailabilityZoneSchema,
        z.any().meta({ description: 'The list of available az.' }),
      )
      .exactOptional(),
    EngineType: z
      .intersection(EngineTypeSchema, z.any().meta({ description: "The broker's engine type." }))
      .exactOptional(),
    HostInstanceType: z
      .intersection(StringSchema, z.any().meta({ description: "The broker's instance type." }))
      .exactOptional(),
    StorageType: z
      .intersection(
        BrokerStorageTypeSchema,
        z.any().meta({ description: "The broker's storage type." }),
      )
      .exactOptional(),
    SupportedDeploymentModes: z
      .intersection(
        ListOfDeploymentModeSchema,
        z.any().meta({ description: 'The list of supported deployment modes.' }),
      )
      .exactOptional(),
    SupportedEngineVersions: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'The list of supported engine versions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Option for host instance type.' })

export type BrokerInstanceOption = z.infer<typeof BrokerInstanceOptionSchema>

export const ListOfBrokerInstanceOptionSchema = z.array(BrokerInstanceOptionSchema)

export type ListOfBrokerInstanceOption = z.infer<typeof ListOfBrokerInstanceOptionSchema>

export const DescribeBrokerInstanceOptionsResponseSchema = z.object({
  BrokerInstanceOptions: z
    .intersection(
      ListOfBrokerInstanceOptionSchema,
      z.any().meta({ description: 'List of available broker instance options.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerMin5Max100Schema,
      z
        .any()
        .meta({
          description:
            'Required. The maximum number of instance options that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeBrokerInstanceOptionsResponse = z.infer<
  typeof DescribeBrokerInstanceOptionsResponseSchema
>

export const DescribeConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The ARN of the configuration.' }),
    )
    .exactOptional(),
  AuthenticationStrategy: z
    .intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration revision.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The description of the configuration.' }),
    )
    .exactOptional(),
  EngineType: z
    .intersection(
      EngineTypeSchema,
      z
        .any()
        .meta({
          description:
            'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
    )
    .exactOptional(),
  LatestRevision: z
    .intersection(
      ConfigurationRevisionSchema,
      z.any().meta({ description: 'Required. The latest revision of the configuration.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z.any().meta({ description: 'The list of all tags associated with this configuration.' }),
    )
    .exactOptional(),
})

export type DescribeConfigurationResponse = z.infer<typeof DescribeConfigurationResponseSchema>

export const DescribeConfigurationRevisionResponseSchema = z.object({
  ConfigurationId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration.' }),
    )
    .exactOptional(),
  Data: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon MQ for ActiveMQ: the base64-encoded XML configuration. Amazon MQ for RabbitMQ: base64-encoded Cuttlefish.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The description of the configuration.' }),
    )
    .exactOptional(),
})

export type DescribeConfigurationRevisionResponse = z.infer<
  typeof DescribeConfigurationRevisionResponseSchema
>

export const UserPendingChangesSchema = z
  .object({
    ConsoleAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          }),
      )
      .exactOptional(),
    PendingChange: z.intersection(
      ChangeTypeSchema,
      z.any().meta({ description: 'Required. The type of change pending for the ActiveMQ user.' }),
    ),
  })
  .meta({
    description:
      'Returns information about the status of the changes pending for the ActiveMQ user.',
  })

export type UserPendingChanges = z.infer<typeof UserPendingChangesSchema>

export const DescribeUserResponseSchema = z.object({
  BrokerId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Required. The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
  ConsoleAccess: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
        }),
    )
    .exactOptional(),
  Groups: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
    )
    .exactOptional(),
  Pending: z
    .intersection(
      UserPendingChangesSchema,
      z.any().meta({ description: 'The status of the changes pending for the ActiveMQ user.' }),
    )
    .exactOptional(),
  Username: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The username of the ActiveMQ user. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
        }),
    )
    .exactOptional(),
  ReplicationUser: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Describes whether the user is intended for data replication' }),
    )
    .exactOptional(),
})

export type DescribeUserResponse = z.infer<typeof DescribeUserResponseSchema>

export const BrokerSummarySchema = z
  .object({
    BrokerArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The broker's Amazon Resource Name (ARN)." }),
      )
      .exactOptional(),
    BrokerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
      )
      .exactOptional(),
    BrokerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The broker's name. This value is unique in your Amazon Web Services account, 1-50 characters long, and containing only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.",
          }),
      )
      .exactOptional(),
    BrokerState: z
      .intersection(BrokerStateSchema, z.any().meta({ description: "The broker's status." }))
      .exactOptional(),
    Created: z
      .intersection(
        TimestampIso8601Schema,
        z.any().meta({ description: 'The time when the broker was created.' }),
      )
      .exactOptional(),
    DeploymentMode: z.intersection(
      DeploymentModeSchema,
      z.any().meta({ description: "The broker's deployment mode." }),
    ),
    EngineType: z.intersection(
      EngineTypeSchema,
      z.any().meta({ description: 'The type of broker engine.' }),
    ),
    HostInstanceType: z
      .intersection(StringSchema, z.any().meta({ description: "The broker's instance type." }))
      .exactOptional(),
  })
  .meta({ description: 'Returns information about all brokers.' })

export type BrokerSummary = z.infer<typeof BrokerSummarySchema>

export const ListOfBrokerSummarySchema = z.array(BrokerSummarySchema)

export type ListOfBrokerSummary = z.infer<typeof ListOfBrokerSummarySchema>

export const ListBrokersResponseSchema = z.object({
  BrokerSummaries: z
    .intersection(
      ListOfBrokerSummarySchema,
      z.any().meta({ description: 'A list of information about all brokers.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
})

export type ListBrokersResponse = z.infer<typeof ListBrokersResponseSchema>

export const ListOfConfigurationRevisionSchema = z.array(ConfigurationRevisionSchema)

export type ListOfConfigurationRevision = z.infer<typeof ListOfConfigurationRevisionSchema>

export const ListConfigurationRevisionsResponseSchema = z.object({
  ConfigurationId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique ID that Amazon MQ generates for the configuration.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of configuration revisions that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
  Revisions: z
    .intersection(
      ListOfConfigurationRevisionSchema,
      z.any().meta({ description: 'The list of all revisions for the specified configuration.' }),
    )
    .exactOptional(),
})

export type ListConfigurationRevisionsResponse = z.infer<
  typeof ListConfigurationRevisionsResponseSchema
>

export const ConfigurationSchema = z
  .object({
    Arn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The ARN of the configuration.' }),
    ),
    AuthenticationStrategy: z.intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
        }),
    ),
    Created: z.intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration revision.' }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Required. The description of the configuration.' }),
    ),
    EngineType: z.intersection(
      EngineTypeSchema,
      z
        .any()
        .meta({
          description:
            'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
    ),
    EngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The broker engine\'s version. For a list of supported engine versions, see, <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    ),
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Required. The unique ID that Amazon MQ generates for the configuration.',
        }),
    ),
    LatestRevision: z.intersection(
      ConfigurationRevisionSchema,
      z.any().meta({ description: 'Required. The latest revision of the configuration.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'The list of all tags associated with this configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns information about all configurations.' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ListOfConfigurationSchema = z.array(ConfigurationSchema)

export type ListOfConfiguration = z.infer<typeof ListOfConfigurationSchema>

export const ListConfigurationsResponseSchema = z.object({
  Configurations: z
    .intersection(
      ListOfConfigurationSchema,
      z.any().meta({ description: 'The list of all revisions for the specified configuration.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of configurations that Amazon MQ can return per page (20 by default). This value must be an integer from 5 to 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
})

export type ListConfigurationsResponse = z.infer<typeof ListConfigurationsResponseSchema>

export const ListTagsResponseSchema = z.object({
  Tags: z
    .intersection(
      MapOfStringSchema,
      z.any().meta({ description: 'The key-value pair for the resource tag.' }),
    )
    .exactOptional(),
})

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListUsersResponseSchema = z.object({
  BrokerId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Required. The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerMin5Max100Schema,
      z
        .any()
        .meta({
          description:
            'Required. The maximum number of ActiveMQ users that can be returned per page (20 by default). This value must be an integer from 5 to 100.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token that specifies the next page of results Amazon MQ should return. To request the first page, leave nextToken empty.',
        }),
    )
    .exactOptional(),
  Users: z
    .intersection(
      ListOfUserSummarySchema,
      z
        .any()
        .meta({
          description:
            'Required. The list of all ActiveMQ usernames for the specified broker. Does not apply to RabbitMQ brokers.',
        }),
    )
    .exactOptional(),
})

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const PromoteResponseSchema = z.object({
  BrokerId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
})

export type PromoteResponse = z.infer<typeof PromoteResponseSchema>

export const RebootBrokerResponseSchema = z.object({})

export type RebootBrokerResponse = z.infer<typeof RebootBrokerResponseSchema>

export const LogsSchema = z
  .object({
    Audit: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
    General: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enables general logging.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The list of information about logs to be enabled for the specified broker.',
  })

export type Logs = z.infer<typeof LogsSchema>

export const UpdateBrokerResponseSchema = z.object({
  AuthenticationStrategy: z
    .intersection(
      AuthenticationStrategySchema,
      z
        .any()
        .meta({
          description:
            'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        }),
    )
    .exactOptional(),
  AutoMinorVersionUpgrade: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The new boolean value that specifies whether broker engines automatically upgrade to new minor versions as new versions are released and supported by Amazon MQ.',
        }),
    )
    .exactOptional(),
  BrokerId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Required. The unique ID that Amazon MQ generates for the broker.' }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      ConfigurationIdSchema,
      z.any().meta({ description: 'The ID of the updated configuration.' }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The broker engine version to upgrade to. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    )
    .exactOptional(),
  HostInstanceType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
        }),
    )
    .exactOptional(),
  LdapServerMetadata: z
    .intersection(
      LdapServerMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
        }),
    )
    .exactOptional(),
  Logs: z
    .intersection(
      LogsSchema,
      z
        .any()
        .meta({
          description: 'The list of information about logs to be enabled for the specified broker.',
        }),
    )
    .exactOptional(),
  MaintenanceWindowStartTime: z
    .intersection(
      WeeklyStartTimeSchema,
      z.any().meta({ description: 'The parameters that determine the WeeklyStartTime.' }),
    )
    .exactOptional(),
  SecurityGroups: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
        }),
    )
    .exactOptional(),
  DataReplicationMetadata: z
    .intersection(
      DataReplicationMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The replication details of the data replication-enabled broker. Only returned if dataReplicationMode is set to CRDR.',
        }),
    )
    .exactOptional(),
  DataReplicationMode: z
    .intersection(
      DataReplicationModeSchema,
      z
        .any()
        .meta({
          description: 'Describes whether this broker is a part of a data replication pair.',
        }),
    )
    .exactOptional(),
  PendingDataReplicationMetadata: z
    .intersection(
      DataReplicationMetadataOutputSchema,
      z
        .any()
        .meta({
          description:
            'The pending replication details of the data replication-enabled broker. Only returned if pendingDataReplicationMode is set to CRDR.',
        }),
    )
    .exactOptional(),
  PendingDataReplicationMode: z
    .intersection(
      DataReplicationModeSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether this broker will be a part of a data replication pair after reboot.',
        }),
    )
    .exactOptional(),
})

export type UpdateBrokerResponse = z.infer<typeof UpdateBrokerResponseSchema>

export const SanitizationWarningReasonSchema = z
  .enum([
    'DISALLOWED_ELEMENT_REMOVED',
    'DISALLOWED_ATTRIBUTE_REMOVED',
    'INVALID_ATTRIBUTE_VALUE_REMOVED',
  ])
  .meta({
    description: 'The reason for which the configuration elements or attributes were sanitized.',
  })

export type SanitizationWarningReason = z.infer<typeof SanitizationWarningReasonSchema>

export const SanitizationWarningSchema = z
  .object({
    AttributeName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the configuration attribute that has been sanitized.',
          }),
      )
      .exactOptional(),
    ElementName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the configuration element that has been sanitized.' }),
      )
      .exactOptional(),
    Reason: z.intersection(
      SanitizationWarningReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason for which the configuration elements or attributes were sanitized.',
        }),
    ),
  })
  .meta({
    description:
      'Returns information about the configuration element or attribute that was sanitized in the configuration.',
  })

export type SanitizationWarning = z.infer<typeof SanitizationWarningSchema>

export const ListOfSanitizationWarningSchema = z.array(SanitizationWarningSchema)

export type ListOfSanitizationWarning = z.infer<typeof ListOfSanitizationWarningSchema>

export const UpdateConfigurationResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the configuration.' }),
    )
    .exactOptional(),
  Created: z
    .intersection(
      TimestampIso8601Schema,
      z.any().meta({ description: 'Required. The date and time of the configuration.' }),
    )
    .exactOptional(),
  Id: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The unique ID that Amazon MQ generates for the configuration.' }),
    )
    .exactOptional(),
  LatestRevision: z
    .intersection(
      ConfigurationRevisionSchema,
      z.any().meta({ description: 'The latest revision of the configuration.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
    )
    .exactOptional(),
  Warnings: z
    .intersection(
      ListOfSanitizationWarningSchema,
      z
        .any()
        .meta({
          description:
            'The list of the first 20 warnings about the configuration elements or attributes that were sanitized.',
        }),
    )
    .exactOptional(),
})

export type UpdateConfigurationResponse = z.infer<typeof UpdateConfigurationResponseSchema>

export const UpdateUserResponseSchema = z.object({})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const LdapServerMetadataInputSchema = z
  .object({
    Hosts: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
        }),
    ),
    RoleBase: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
        }),
    ),
    RoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
          }),
      )
      .exactOptional(),
    RoleSearchMatching: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
        }),
    ),
    RoleSearchSubtree: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
          }),
      )
      .exactOptional(),
    ServiceAccountPassword: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        }),
    ),
    ServiceAccountUsername: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
        }),
    ),
    UserBase: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
        }),
    ),
    UserRoleName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the name of the LDAP attribute for the user group membership.',
          }),
      )
      .exactOptional(),
    UserSearchMatching: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
        }),
    ),
    UserSearchSubtree: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
  })

export type LdapServerMetadataInput = z.infer<typeof LdapServerMetadataInputSchema>

export const ListOfUserSchema = z.array(UserSchema)

export type ListOfUser = z.infer<typeof ListOfUserSchema>

export const CreateBrokerRequestSchema = z
  .object({
    AuthenticationStrategy: z
      .intersection(
        AuthenticationStrategySchema,
        z
          .any()
          .meta({
            description:
              'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
        }),
    ),
    BrokerName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
        }),
    ),
    Configuration: z
      .intersection(
        ConfigurationIdSchema,
        z.any().meta({ description: 'A list of information about the configuration.' }),
      )
      .exactOptional(),
    CreatorRequestId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
          }),
      )
      .exactOptional(),
    DeploymentMode: z.intersection(
      DeploymentModeSchema,
      z.any().meta({ description: "Required. The broker's deployment mode." }),
    ),
    EncryptionOptions: z
      .intersection(
        EncryptionOptionsSchema,
        z.any().meta({ description: 'Encryption options for the broker.' }),
      )
      .exactOptional(),
    EngineType: z.intersection(
      EngineTypeSchema,
      z
        .any()
        .meta({
          description:
            'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
    ),
    EngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    ),
    HostInstanceType: z.intersection(
      StringSchema,
      z.any().meta({ description: "Required. The broker's instance type." }),
    ),
    LdapServerMetadata: z
      .intersection(
        LdapServerMetadataInputSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
    Logs: z
      .intersection(
        LogsSchema,
        z.any().meta({ description: 'Enables Amazon CloudWatch logging for brokers.' }),
      )
      .exactOptional(),
    MaintenanceWindowStartTime: z
      .intersection(
        WeeklyStartTimeSchema,
        z.any().meta({ description: 'The parameters that determine the WeeklyStartTime.' }),
      )
      .exactOptional(),
    PubliclyAccessible: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
        }),
    ),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
          }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        BrokerStorageTypeSchema,
        z.any().meta({ description: "The broker's storage type." }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Create tags when creating the broker.' }),
      )
      .exactOptional(),
    Users: z.intersection(
      ListOfUserSchema,
      z
        .any()
        .meta({
          description:
            'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
        }),
    ),
    DataReplicationMode: z
      .intersection(
        DataReplicationModeSchema,
        z
          .any()
          .meta({
            description: 'Defines whether this broker is a part of a data replication pair.',
          }),
      )
      .exactOptional(),
    DataReplicationPrimaryBrokerArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a broker using the specified properties.' })

export type CreateBrokerRequest = z.infer<typeof CreateBrokerRequestSchema>

export const CreateConfigurationRequestSchema = z
  .object({
    AuthenticationStrategy: z
      .intersection(
        AuthenticationStrategySchema,
        z
          .any()
          .meta({
            description:
              'Optional. The authentication strategy associated with the configuration. The default is SIMPLE.',
          }),
      )
      .exactOptional(),
    EngineType: z.intersection(
      EngineTypeSchema,
      z
        .any()
        .meta({
          description:
            'Required. The type of broker engine. Currently, Amazon MQ supports ACTIVEMQ and RABBITMQ.',
        }),
    ),
    EngineVersion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
        }),
    ),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'Create tags when creating the configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
  })

export type CreateConfigurationRequest = z.infer<typeof CreateConfigurationRequestSchema>

export const CreateTagsRequestSchema = z
  .object({
    Tags: z
      .intersection(
        MapOfStringSchema,
        z.any().meta({ description: 'The key-value pair for the resource tag.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A map of the key-value pairs for the resource tag.' })

export type CreateTagsRequest = z.infer<typeof CreateTagsRequestSchema>

export const CreateUserRequestSchema = z
  .object({
    ConsoleAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          }),
      )
      .exactOptional(),
    Password: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
        }),
    ),
    ReplicationUser: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Defines if this user is intended for CRDR replication purposes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates a new ActiveMQ user.' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const DeleteBrokerRequestSchema = z.object({})

export type DeleteBrokerRequest = z.infer<typeof DeleteBrokerRequestSchema>

export const DeleteTagsRequestSchema = z.object({})

export type DeleteTagsRequest = z.infer<typeof DeleteTagsRequestSchema>

export const DeleteUserRequestSchema = z.object({})

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeBrokerEngineTypesRequestSchema = z.object({})

export type DescribeBrokerEngineTypesRequest = z.infer<
  typeof DescribeBrokerEngineTypesRequestSchema
>

export const DescribeBrokerInstanceOptionsRequestSchema = z.object({})

export type DescribeBrokerInstanceOptionsRequest = z.infer<
  typeof DescribeBrokerInstanceOptionsRequestSchema
>

export const DescribeBrokerRequestSchema = z.object({})

export type DescribeBrokerRequest = z.infer<typeof DescribeBrokerRequestSchema>

export const DescribeConfigurationRequestSchema = z.object({})

export type DescribeConfigurationRequest = z.infer<typeof DescribeConfigurationRequestSchema>

export const DescribeConfigurationRevisionRequestSchema = z.object({})

export type DescribeConfigurationRevisionRequest = z.infer<
  typeof DescribeConfigurationRevisionRequestSchema
>

export const DescribeUserRequestSchema = z.object({})

export type DescribeUserRequest = z.infer<typeof DescribeUserRequestSchema>

export const ListBrokersRequestSchema = z.object({})

export type ListBrokersRequest = z.infer<typeof ListBrokersRequestSchema>

export const ListConfigurationRevisionsRequestSchema = z.object({})

export type ListConfigurationRevisionsRequest = z.infer<
  typeof ListConfigurationRevisionsRequestSchema
>

export const ListConfigurationsRequestSchema = z.object({})

export type ListConfigurationsRequest = z.infer<typeof ListConfigurationsRequestSchema>

export const ListTagsRequestSchema = z.object({})

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const ListUsersRequestSchema = z.object({})

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const PromoteModeSchema = z
  .enum(['SWITCHOVER', 'FAILOVER'])
  .meta({ description: 'The Promote mode requested.' })

export type PromoteMode = z.infer<typeof PromoteModeSchema>

export const PromoteRequestSchema = z
  .object({
    Mode: z.intersection(
      PromoteModeSchema,
      z
        .any()
        .meta({
          description:
            'The Promote mode requested. Note: Valid values for the parameter are SWITCHOVER, FAILOVER.',
        }),
    ),
  })
  .meta({ description: 'Promotes a data replication replica broker to the primary broker role.' })

export type PromoteRequest = z.infer<typeof PromoteRequestSchema>

export const RebootBrokerRequestSchema = z.object({})

export type RebootBrokerRequest = z.infer<typeof RebootBrokerRequestSchema>

export const UpdateBrokerRequestSchema = z
  .object({
    AuthenticationStrategy: z
      .intersection(
        AuthenticationStrategySchema,
        z
          .any()
          .meta({
            description:
              'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
          }),
      )
      .exactOptional(),
    AutoMinorVersionUpgrade: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
          }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        ConfigurationIdSchema,
        z.any().meta({ description: 'A list of information about the configuration.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          }),
      )
      .exactOptional(),
    HostInstanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
          }),
      )
      .exactOptional(),
    LdapServerMetadata: z
      .intersection(
        LdapServerMetadataInputSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker. Does not apply to RabbitMQ brokers.',
          }),
      )
      .exactOptional(),
    Logs: z
      .intersection(
        LogsSchema,
        z.any().meta({ description: 'Enables Amazon CloudWatch logging for brokers.' }),
      )
      .exactOptional(),
    MaintenanceWindowStartTime: z
      .intersection(
        WeeklyStartTimeSchema,
        z.any().meta({ description: 'The parameters that determine the WeeklyStartTime.' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
          }),
      )
      .exactOptional(),
    DataReplicationMode: z
      .intersection(
        DataReplicationModeSchema,
        z
          .any()
          .meta({
            description: 'Defines whether this broker is a part of a data replication pair.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates the broker using the specified properties.' })

export type UpdateBrokerRequest = z.infer<typeof UpdateBrokerRequestSchema>

export const UpdateConfigurationRequestSchema = z
  .object({
    Data: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates the specified configuration.' })

export type UpdateConfigurationRequest = z.infer<typeof UpdateConfigurationRequestSchema>

export const UpdateUserRequestSchema = z
  .object({
    ConsoleAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
          }),
      )
      .exactOptional(),
    ReplicationUser: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Defines whether the user is intended for data replication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates the information for an ActiveMQ user.' })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1BrokersHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListBrokersResponseSchema,
})

export const postV1BrokersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authenticationStrategy: z
      .enum(['SIMPLE', 'LDAP'])
      .meta({
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      })
      .exactOptional(),
    autoMinorVersionUpgrade: z
      .boolean()
      .meta({
        description:
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
      }),
    brokerName: z
      .string()
      .meta({
        description:
          "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
      }),
    configuration: z
      .object({
        Id: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Required. The unique ID that Amazon MQ generates for the configuration.',
              }),
          )
          .exactOptional(),
        Revision: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The revision number of the configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A list of information about the configuration.' })
      .exactOptional(),
    creatorRequestId: z
      .string()
      .meta({
        description:
          "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
      })
      .exactOptional(),
    deploymentMode: z
      .enum(['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ'])
      .meta({ description: "The broker's deployment mode." }),
    encryptionOptions: z
      .object({
        KmsKeyId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
              }),
          )
          .exactOptional(),
        UseAwsOwnedKey: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Encryption options for the broker.' })
      .exactOptional(),
    engineType: z
      .enum(['ACTIVEMQ', 'RABBITMQ'])
      .meta({
        description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      }),
    engineVersion: z
      .string()
      .meta({
        description:
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    hostInstanceType: z.string().meta({ description: "Required. The broker's instance type." }),
    ldapServerMetadata: z
      .object({
        Hosts: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
              }),
          )
          .exactOptional(),
        RoleBase: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
              }),
          )
          .exactOptional(),
        RoleName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
              }),
          )
          .exactOptional(),
        RoleSearchMatching: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
              }),
          )
          .exactOptional(),
        RoleSearchSubtree: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
              }),
          )
          .exactOptional(),
        ServiceAccountPassword: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
              }),
          )
          .exactOptional(),
        ServiceAccountUsername: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
              }),
          )
          .exactOptional(),
        UserBase: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
              }),
          )
          .exactOptional(),
        UserRoleName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the name of the LDAP attribute for the user group membership.',
              }),
          )
          .exactOptional(),
        UserSearchMatching: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
              }),
          )
          .exactOptional(),
        UserSearchSubtree: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
      })
      .exactOptional(),
    logs: z
      .object({
        Audit: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
              }),
          )
          .exactOptional(),
        General: z
          .intersection(BooleanSchema, z.any().meta({ description: 'Enables general logging.' }))
          .exactOptional(),
      })
      .meta({
        description: 'The list of information about logs to be enabled for the specified broker.',
      })
      .exactOptional(),
    maintenanceWindowStartTime: z
      .object({
        DayOfWeek: z
          .intersection(
            DayOfWeekSchema,
            z.any().meta({ description: 'Required. The day of the week.' }),
          )
          .exactOptional(),
        TimeOfDay: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Required. The time, in 24-hour format.' }),
          )
          .exactOptional(),
        TimeZone: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
      })
      .exactOptional(),
    publiclyAccessible: z
      .boolean()
      .meta({
        description:
          "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
      }),
    securityGroups: z
      .array(StringSchema)
      .meta({
        description:
          'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
      })
      .exactOptional(),
    storageType: z
      .enum(['EBS', 'EFS'])
      .meta({
        description:
          "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
      })
      .exactOptional(),
    subnetIds: z
      .array(StringSchema)
      .meta({
        description:
          '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Create tags when creating the broker.' })
      .exactOptional(),
    users: z
      .array(UserSchema)
      .meta({
        description:
          'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
      }),
    dataReplicationMode: z
      .enum(['NONE', 'CRDR'])
      .meta({ description: 'Specifies whether a broker is a part of a data replication pair.' })
      .exactOptional(),
    dataReplicationPrimaryBrokerArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
      })
      .exactOptional(),
  }),
  response: CreateBrokerResponseSchema,
})

export const getV1ConfigurationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListConfigurationsResponseSchema,
})

export const postV1ConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authenticationStrategy: z
      .enum(['SIMPLE', 'LDAP'])
      .meta({
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      })
      .exactOptional(),
    engineType: z
      .enum(['ACTIVEMQ', 'RABBITMQ'])
      .meta({
        description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      }),
    engineVersion: z
      .string()
      .meta({
        description:
          'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    name: z
      .string()
      .meta({
        description:
          'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
      }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Create tags when creating the configuration.' })
      .exactOptional(),
  }),
  response: CreateConfigurationResponseSchema,
})

export const getV1TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsResponseSchema,
})

export const postV1TagsResourceArnHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'The key-value pair for the resource tag.' })
      .exactOptional(),
  }),
})

export const getV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: z.object({ 'broker-id': z.string(), username: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeUserResponseSchema,
})

export const putV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: z.object({ 'broker-id': z.string(), username: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    consoleAccess: z
      .boolean()
      .meta({
        description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
      })
      .exactOptional(),
    groups: z
      .array(StringSchema)
      .meta({
        description:
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      })
      .exactOptional(),
    replicationUser: z
      .boolean()
      .meta({ description: 'Defines whether the user is intended for data replication.' })
      .exactOptional(),
  }),
  response: UpdateUserResponseSchema,
})

export const postV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: z.object({ 'broker-id': z.string(), username: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    consoleAccess: z
      .boolean()
      .meta({ description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.' })
      .exactOptional(),
    groups: z
      .array(StringSchema)
      .meta({
        description:
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      }),
    replicationUser: z
      .boolean()
      .meta({ description: 'Defines if this user is intended for CRDR replication purposes.' })
      .exactOptional(),
  }),
  response: CreateUserResponseSchema,
})

export const deleteV1BrokersBrokerIdUsersUsernameHandler = defineHandler({
  param: z.object({ 'broker-id': z.string(), username: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteUserResponseSchema,
})

export const getV1BrokersBrokerIdHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBrokerResponseSchema,
})

export const putV1BrokersBrokerIdHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authenticationStrategy: z
      .enum(['SIMPLE', 'LDAP'])
      .meta({
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
      })
      .exactOptional(),
    autoMinorVersionUpgrade: z
      .boolean()
      .meta({
        description:
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
      })
      .exactOptional(),
    configuration: z
      .object({
        Id: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Required. The unique ID that Amazon MQ generates for the configuration.',
              }),
          )
          .exactOptional(),
        Revision: z
          .intersection(
            IntegerSchema,
            z.any().meta({ description: 'The revision number of the configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A list of information about the configuration.' })
      .exactOptional(),
    engineVersion: z
      .string()
      .meta({
        description:
          'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      })
      .exactOptional(),
    hostInstanceType: z
      .string()
      .meta({
        description:
          'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
      })
      .exactOptional(),
    ldapServerMetadata: z
      .object({
        Hosts: z
          .intersection(
            ListOfStringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
              }),
          )
          .exactOptional(),
        RoleBase: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
              }),
          )
          .exactOptional(),
        RoleName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
              }),
          )
          .exactOptional(),
        RoleSearchMatching: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
              }),
          )
          .exactOptional(),
        RoleSearchSubtree: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
              }),
          )
          .exactOptional(),
        ServiceAccountPassword: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
              }),
          )
          .exactOptional(),
        ServiceAccountUsername: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
              }),
          )
          .exactOptional(),
        UserBase: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
              }),
          )
          .exactOptional(),
        UserRoleName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the name of the LDAP attribute for the user group membership.',
              }),
          )
          .exactOptional(),
        UserSearchMatching: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
              }),
          )
          .exactOptional(),
        UserSearchSubtree: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
      })
      .exactOptional(),
    logs: z
      .object({
        Audit: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
              }),
          )
          .exactOptional(),
        General: z
          .intersection(BooleanSchema, z.any().meta({ description: 'Enables general logging.' }))
          .exactOptional(),
      })
      .meta({
        description: 'The list of information about logs to be enabled for the specified broker.',
      })
      .exactOptional(),
    maintenanceWindowStartTime: z
      .object({
        DayOfWeek: z
          .intersection(
            DayOfWeekSchema,
            z.any().meta({ description: 'Required. The day of the week.' }),
          )
          .exactOptional(),
        TimeOfDay: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'Required. The time, in 24-hour format.' }),
          )
          .exactOptional(),
        TimeZone: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
      })
      .exactOptional(),
    securityGroups: z
      .array(StringSchema)
      .meta({
        description:
          'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
      })
      .exactOptional(),
    dataReplicationMode: z
      .enum(['NONE', 'CRDR'])
      .meta({ description: 'Specifies whether a broker is a part of a data replication pair.' })
      .exactOptional(),
  }),
  response: UpdateBrokerResponseSchema,
})

export const deleteV1BrokersBrokerIdHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBrokerResponseSchema,
})

export const deleteV1TagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ 'resource-arn': z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getV1BrokerEngineTypesHandler = defineHandler({
  query: z.object({
    engineType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBrokerEngineTypesResponseSchema,
})

export const getV1BrokerInstanceOptionsHandler = defineHandler({
  query: z.object({
    engineType: z.string().exactOptional(),
    hostInstanceType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    storageType: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBrokerInstanceOptionsResponseSchema,
})

export const getV1ConfigurationsConfigurationIdHandler = defineHandler({
  param: z.object({ 'configuration-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeConfigurationResponseSchema,
})

export const putV1ConfigurationsConfigurationIdHandler = defineHandler({
  param: z.object({ 'configuration-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    data: z
      .string()
      .meta({
        description:
          'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
      }),
    description: z
      .string()
      .meta({ description: 'The description of the configuration.' })
      .exactOptional(),
  }),
  response: UpdateConfigurationResponseSchema,
})

export const getV1ConfigurationsConfigurationIdRevisionsConfigurationRevisionHandler =
  defineHandler({
    param: z.object({ 'configuration-id': z.string(), 'configuration-revision': z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DescribeConfigurationRevisionResponseSchema,
  })

export const getV1ConfigurationsConfigurationIdRevisionsHandler = defineHandler({
  param: z.object({ 'configuration-id': z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListConfigurationRevisionsResponseSchema,
})

export const getV1BrokersBrokerIdUsersHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListUsersResponseSchema,
})

export const postV1BrokersBrokerIdPromoteHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    mode: z.enum(['SWITCHOVER', 'FAILOVER']).meta({ description: 'The Promote mode requested.' }),
  }),
  response: PromoteResponseSchema,
})

export const postV1BrokersBrokerIdRebootHandler = defineHandler({
  param: z.object({ 'broker-id': z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RebootBrokerResponseSchema,
})
