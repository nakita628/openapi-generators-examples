import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  IntegerSchema,
  BooleanSchema,
  ListOfStringSchema,
  DayOfWeekSchema,
  UserSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/brokers',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
        'tags?': type({ '[string]': StringSchema }).describe(
          'Create tags when creating the broker.',
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resource-arn',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resource-arn',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value pair for the resource tag.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', type({ 'broker-id': 'string', username: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', type({ 'broker-id': 'string', username: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', type({ 'broker-id': 'string', username: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', type({ 'broker-id': 'string', username: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    sValidator('param', type({ 'resource-arn': 'string' })),
    sValidator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-engine-types',
    sValidator(
      'query',
      type({
        'engineType?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-instance-options',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id',
    sValidator('param', type({ 'configuration-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:configuration-id',
    sValidator('param', type({ 'configuration-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        data: type('string').describe(
          'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
        ),
        'description?': type('string').describe('The description of the configuration.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions/:configuration-revision',
    sValidator('param', type({ 'configuration-id': 'string', 'configuration-revision': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions',
    sValidator('param', type({ 'configuration-id': 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/promote',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ mode: type("'SWITCHOVER' | 'FAILOVER'").describe('The Promote mode requested.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/reboot',
    sValidator('param', type({ 'broker-id': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
