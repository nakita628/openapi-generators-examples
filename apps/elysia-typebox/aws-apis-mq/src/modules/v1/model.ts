import { t, type UnwrapSchema } from 'elysia'
import {
  DayOfWeekSchema,
  UserSchema,
  BooleanSchema,
  IntegerSchema,
  ListOfStringSchema,
  StringSchema,
} from '../../components/schemas'

export const V1Model = {
  ListBrokersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListBrokersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBrokerBody: t.Object({
    authenticationStrategy: t.Optional(
      t.UnionEnum(['SIMPLE', 'LDAP'], {
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        default: undefined,
      }),
    ),
    autoMinorVersionUpgrade: t.Boolean({
      description:
        'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
    }),
    brokerName: t.String({
      description:
        "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
    }),
    configuration: t.Optional(
      t.Object(
        {
          Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Revision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'A list of information about the configuration.' },
      ),
    ),
    creatorRequestId: t.Optional(
      t.String({
        description:
          "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
      }),
    ),
    deploymentMode: t.UnionEnum(
      ['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ'],
      { description: "The broker's deployment mode.", default: undefined },
    ),
    encryptionOptions: t.Optional(
      t.Object(
        {
          KmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UseAwsOwnedKey: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Encryption options for the broker.' },
      ),
    ),
    engineType: t.UnionEnum(['ACTIVEMQ', 'RABBITMQ'], {
      description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      default: undefined,
    }),
    engineVersion: t.String({
      description:
        'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    }),
    hostInstanceType: t.String({ description: "Required. The broker's instance type." }),
    ldapServerMetadata: t.Optional(
      t.Object(
        {
          Hosts: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          RoleBase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleSearchMatching: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ServiceAccountPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ServiceAccountUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserBase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserSearchMatching: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
        },
      ),
    ),
    logs: t.Optional(
      t.Object(
        {
          Audit: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          General: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description: 'The list of information about logs to be enabled for the specified broker.',
        },
      ),
    ),
    maintenanceWindowStartTime: t.Optional(
      t.Object(
        {
          DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
          TimeOfDay: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TimeZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
        },
      ),
    ),
    publiclyAccessible: t.Boolean({
      description:
        "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
    }),
    securityGroups: t.Optional(
      t.Array(StringSchema, {
        description:
          'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
      }),
    ),
    storageType: t.Optional(
      t.UnionEnum(['EBS', 'EFS'], {
        description:
          "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
        default: undefined,
      }),
    ),
    subnetIds: t.Optional(
      t.Array(StringSchema, {
        description:
          '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, { description: 'Create tags when creating the broker.' }),
    ),
    users: t.Array(UserSchema, {
      description:
        'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
    }),
    dataReplicationMode: t.Optional(
      t.UnionEnum(['NONE', 'CRDR'], {
        description: 'Specifies whether a broker is a part of a data replication pair.',
        default: undefined,
      }),
    ),
    dataReplicationPrimaryBrokerArn: t.Optional(
      t.String({
        description:
          'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
      }),
    ),
  }),
  ListConfigurationsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigurationBody: t.Object({
    authenticationStrategy: t.Optional(
      t.UnionEnum(['SIMPLE', 'LDAP'], {
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        default: undefined,
      }),
    ),
    engineType: t.UnionEnum(['ACTIVEMQ', 'RABBITMQ'], {
      description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
      default: undefined,
    }),
    engineVersion: t.String({
      description:
        'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
    }),
    name: t.String({
      description:
        'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'Create tags when creating the configuration.',
      }),
    ),
  }),
  ListTagsParams: t.Object({ 'resource-arn': t.String() }),
  ListTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsParams: t.Object({ 'resource-arn': t.String() }),
  CreateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'The key-value pair for the resource tag.',
      }),
    ),
  }),
  DescribeUserParams: t.Object({ 'broker-id': t.String(), username: t.String() }),
  DescribeUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserParams: t.Object({ 'broker-id': t.String(), username: t.String() }),
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserBody: t.Object({
    consoleAccess: t.Optional(
      t.Boolean({
        description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
      }),
    ),
    groups: t.Optional(
      t.Array(StringSchema, {
        description:
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
      }),
    ),
    replicationUser: t.Optional(
      t.Boolean({ description: 'Defines whether the user is intended for data replication.' }),
    ),
  }),
  CreateUserParams: t.Object({ 'broker-id': t.String(), username: t.String() }),
  CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUserBody: t.Object({
    consoleAccess: t.Optional(
      t.Boolean({
        description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
      }),
    ),
    groups: t.Optional(
      t.Array(StringSchema, {
        description:
          'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
      }),
    ),
    password: t.String({
      description:
        'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
    }),
    replicationUser: t.Optional(
      t.Boolean({ description: 'Defines if this user is intended for CRDR replication purposes.' }),
    ),
  }),
  DeleteUserParams: t.Object({ 'broker-id': t.String(), username: t.String() }),
  DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBrokerParams: t.Object({ 'broker-id': t.String() }),
  DescribeBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBrokerParams: t.Object({ 'broker-id': t.String() }),
  UpdateBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBrokerBody: t.Object({
    authenticationStrategy: t.Optional(
      t.UnionEnum(['SIMPLE', 'LDAP'], {
        description:
          'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
        default: undefined,
      }),
    ),
    autoMinorVersionUpgrade: t.Optional(
      t.Boolean({
        description:
          'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
      }),
    ),
    configuration: t.Optional(
      t.Object(
        {
          Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Revision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
        },
        { description: 'A list of information about the configuration.' },
      ),
    ),
    engineVersion: t.Optional(
      t.String({
        description:
          'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
      }),
    ),
    hostInstanceType: t.Optional(
      t.String({
        description:
          'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
      }),
    ),
    ldapServerMetadata: t.Optional(
      t.Object(
        {
          Hosts: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
          RoleBase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleSearchMatching: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RoleSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ServiceAccountPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          ServiceAccountUsername: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserBase: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserRoleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserSearchMatching: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          UserSearchSubtree: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
        },
      ),
    ),
    logs: t.Optional(
      t.Object(
        {
          Audit: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          General: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description: 'The list of information about logs to be enabled for the specified broker.',
        },
      ),
    ),
    maintenanceWindowStartTime: t.Optional(
      t.Object(
        {
          DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
          TimeOfDay: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TimeZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
        },
      ),
    ),
    securityGroups: t.Optional(
      t.Array(StringSchema, {
        description:
          'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
      }),
    ),
    dataReplicationMode: t.Optional(
      t.UnionEnum(['NONE', 'CRDR'], {
        description: 'Specifies whether a broker is a part of a data replication pair.',
        default: undefined,
      }),
    ),
  }),
  DeleteBrokerParams: t.Object({ 'broker-id': t.String() }),
  DeleteBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBrokerEngineTypesQuery: t.Object({
    engineType: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  DescribeBrokerEngineTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeBrokerInstanceOptionsQuery: t.Object({
    engineType: t.Optional(t.String()),
    hostInstanceType: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    storageType: t.Optional(t.String()),
  }),
  DescribeBrokerInstanceOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeConfigurationParams: t.Object({ 'configuration-id': t.String() }),
  DescribeConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationParams: t.Object({ 'configuration-id': t.String() }),
  UpdateConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigurationBody: t.Object({
    data: t.String({
      description:
        'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
    }),
    description: t.Optional(t.String({ description: 'The description of the configuration.' })),
  }),
  DescribeConfigurationRevisionParams: t.Object({
    'configuration-id': t.String(),
    'configuration-revision': t.String(),
  }),
  DescribeConfigurationRevisionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListConfigurationRevisionsParams: t.Object({ 'configuration-id': t.String() }),
  ListConfigurationRevisionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListConfigurationRevisionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListUsersParams: t.Object({ 'broker-id': t.String() }),
  ListUsersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PromoteParams: t.Object({ 'broker-id': t.String() }),
  PromoteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PromoteBody: t.Object({
    mode: t.UnionEnum(['SWITCHOVER', 'FAILOVER'], {
      description: 'The Promote mode requested.',
      default: undefined,
    }),
  }),
  RebootBrokerParams: t.Object({ 'broker-id': t.String() }),
  RebootBrokerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
