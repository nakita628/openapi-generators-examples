import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Enables general logging.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The list of information about logs to be enabled for the specified broker.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resource-arn',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resource-arn',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The key-value pair for the resource tag.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', z.object({ 'broker-id': z.string(), username: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', z.object({ 'broker-id': z.string(), username: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', z.object({ 'broker-id': z.string(), username: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        consoleAccess: z
          .boolean()
          .meta({
            description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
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
              'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
          }),
        replicationUser: z
          .boolean()
          .meta({ description: 'Defines if this user is intended for CRDR replication purposes.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', z.object({ 'broker-id': z.string(), username: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Enables general logging.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The list of information about logs to be enabled for the specified broker.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    sValidator('param', z.object({ 'resource-arn': z.string() })),
    sValidator(
      'query',
      z.object({
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-engine-types',
    sValidator(
      'query',
      z.object({
        engineType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-instance-options',
    sValidator(
      'query',
      z.object({
        engineType: z.string().exactOptional(),
        hostInstanceType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        storageType: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id',
    sValidator('param', z.object({ 'configuration-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:configuration-id',
    sValidator('param', z.object({ 'configuration-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions/:configuration-revision',
    sValidator(
      'param',
      z.object({ 'configuration-id': z.string(), 'configuration-revision': z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions',
    sValidator('param', z.object({ 'configuration-id': z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/promote',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        mode: z
          .enum(['SWITCHOVER', 'FAILOVER'])
          .meta({ description: 'The Promote mode requested.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/reboot',
    sValidator('param', z.object({ 'broker-id': z.string() })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
