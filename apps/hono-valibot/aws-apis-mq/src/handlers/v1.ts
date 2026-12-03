import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        authenticationStrategy: v.optional(
          v.pipe(
            v.picklist(['SIMPLE', 'LDAP']),
            v.description(
              'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            ),
          ),
        ),
        autoMinorVersionUpgrade: v.pipe(
          v.boolean(),
          v.description(
            'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
          ),
        ),
        brokerName: v.pipe(
          v.string(),
          v.description(
            "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
          ),
        ),
        configuration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Id: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Required. The unique ID that Amazon MQ generates for the configuration.',
                    ),
                  ),
                ]),
                Revision: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The revision number of the configuration.')),
                ]),
              }),
            ),
            v.description('A list of information about the configuration.'),
          ),
        ),
        creatorRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
            ),
          ),
        ),
        deploymentMode: v.pipe(
          v.picklist(['SINGLE_INSTANCE', 'ACTIVE_STANDBY_MULTI_AZ', 'CLUSTER_MULTI_AZ']),
          v.description("The broker's deployment mode."),
        ),
        encryptionOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                KmsKeyId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The customer master key (CMK) to use for the A KMS (KMS). This key is used to encrypt your data at rest. If not provided, Amazon MQ will use a default CMK to encrypt your data.',
                    ),
                  ),
                ]),
                UseAwsOwnedKey: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Encryption options for the broker.'),
          ),
        ),
        engineType: v.pipe(
          v.picklist(['ACTIVEMQ', 'RABBITMQ']),
          v.description('The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.'),
        ),
        engineVersion: v.pipe(
          v.string(),
          v.description(
            'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          ),
        ),
        hostInstanceType: v.pipe(
          v.string(),
          v.description("Required. The broker's instance type."),
        ),
        ldapServerMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Hosts: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
                    ),
                  ),
                ]),
                RoleBase: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
                    ),
                  ),
                ]),
                RoleName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
                    ),
                  ),
                ]),
                RoleSearchMatching: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
                    ),
                  ),
                ]),
                RoleSearchSubtree: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
                    ),
                  ),
                ]),
                ServiceAccountPassword: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    ),
                  ),
                ]),
                ServiceAccountUsername: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    ),
                  ),
                ]),
                UserBase: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
                    ),
                  ),
                ]),
                UserRoleName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the name of the LDAP attribute for the user group membership.',
                    ),
                  ),
                ]),
                UserSearchMatching: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
                    ),
                  ),
                ]),
                UserSearchSubtree: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
            ),
          ),
        ),
        logs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Audit: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
                    ),
                  ),
                ]),
                General: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Enables general logging.')),
                ]),
              }),
            ),
            v.description(
              'The list of information about logs to be enabled for the specified broker.',
            ),
          ),
        ),
        maintenanceWindowStartTime: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DayOfWeek: v.intersect([
                  DayOfWeekSchema,
                  v.pipe(v.any(), v.description('Required. The day of the week.')),
                ]),
                TimeOfDay: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Required. The time, in 24-hour format.')),
                ]),
                TimeZone: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
            ),
          ),
        ),
        publiclyAccessible: v.pipe(
          v.boolean(),
          v.description(
            "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
          ),
        ),
        securityGroups: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
            ),
          ),
        ),
        storageType: v.optional(
          v.pipe(
            v.picklist(['EBS', 'EFS']),
            v.description(
              "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
            ),
          ),
        ),
        subnetIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Create tags when creating the broker.'),
          ),
        ),
        users: v.pipe(
          v.array(UserSchema),
          v.description(
            'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
          ),
        ),
        dataReplicationMode: v.optional(
          v.pipe(
            v.picklist(['NONE', 'CRDR']),
            v.description('Specifies whether a broker is a part of a data replication pair.'),
          ),
        ),
        dataReplicationPrimaryBrokerArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        authenticationStrategy: v.optional(
          v.pipe(
            v.picklist(['SIMPLE', 'LDAP']),
            v.description(
              'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            ),
          ),
        ),
        engineType: v.pipe(
          v.picklist(['ACTIVEMQ', 'RABBITMQ']),
          v.description('The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.'),
        ),
        engineVersion: v.pipe(
          v.string(),
          v.description(
            'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Create tags when creating the configuration.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resource-arn',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resource-arn',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The key-value pair for the resource tag.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', v.object({ 'broker-id': v.string(), username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', v.object({ 'broker-id': v.string(), username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          consoleAccess: v.pipe(
            v.boolean(),
            v.description('Enables access to the the ActiveMQ Web Console for the ActiveMQ user.'),
          ),
          groups: v.pipe(
            v.array(StringSchema),
            v.description(
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
            ),
          ),
          password: v.pipe(
            v.string(),
            v.description(
              'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
            ),
          ),
          replicationUser: v.pipe(
            v.boolean(),
            v.description('Defines whether the user is intended for data replication.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', v.object({ 'broker-id': v.string(), username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        consoleAccess: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enables access to the ActiveMQ Web Console for the ActiveMQ user.'),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
            ),
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description(
            'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
          ),
        ),
        replicationUser: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if this user is intended for CRDR replication purposes.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id/users/:username',
    sValidator('param', v.object({ 'broker-id': v.string(), username: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          authenticationStrategy: v.pipe(
            v.picklist(['SIMPLE', 'LDAP']),
            v.description(
              'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            ),
          ),
          autoMinorVersionUpgrade: v.pipe(
            v.boolean(),
            v.description(
              'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
            ),
          ),
          configuration: v.pipe(
            v.partial(
              v.object({
                Id: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Required. The unique ID that Amazon MQ generates for the configuration.',
                    ),
                  ),
                ]),
                Revision: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The revision number of the configuration.')),
                ]),
              }),
            ),
            v.description('A list of information about the configuration.'),
          ),
          engineVersion: v.pipe(
            v.string(),
            v.description(
              'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
            ),
          ),
          hostInstanceType: v.pipe(
            v.string(),
            v.description(
              'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
            ),
          ),
          ldapServerMetadata: v.pipe(
            v.partial(
              v.object({
                Hosts: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
                    ),
                  ),
                ]),
                RoleBase: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
                    ),
                  ),
                ]),
                RoleName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
                    ),
                  ),
                ]),
                RoleSearchMatching: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
                    ),
                  ),
                ]),
                RoleSearchSubtree: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
                    ),
                  ),
                ]),
                ServiceAccountPassword: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    ),
                  ),
                ]),
                ServiceAccountUsername: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    ),
                  ),
                ]),
                UserBase: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
                    ),
                  ),
                ]),
                UserRoleName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the name of the LDAP attribute for the user group membership.',
                    ),
                  ),
                ]),
                UserSearchMatching: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
                    ),
                  ),
                ]),
                UserSearchSubtree: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The directory search scope for the user. If set to true, scope is to search the entire subtree.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
            ),
          ),
          logs: v.pipe(
            v.partial(
              v.object({
                Audit: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Enables audit logging. Every user management action made using JMX or the ActiveMQ Web Console is logged. Does not apply to RabbitMQ brokers.',
                    ),
                  ),
                ]),
                General: v.intersect([
                  BooleanSchema,
                  v.pipe(v.any(), v.description('Enables general logging.')),
                ]),
              }),
            ),
            v.description(
              'The list of information about logs to be enabled for the specified broker.',
            ),
          ),
          maintenanceWindowStartTime: v.pipe(
            v.partial(
              v.object({
                DayOfWeek: v.intersect([
                  DayOfWeekSchema,
                  v.pipe(v.any(), v.description('Required. The day of the week.')),
                ]),
                TimeOfDay: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Required. The time, in 24-hour format.')),
                ]),
                TimeZone: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time zone, UTC by default, in either the Country/City format, or the UTC offset format.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
            ),
          ),
          securityGroups: v.pipe(
            v.array(StringSchema),
            v.description(
              'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
            ),
          ),
          dataReplicationMode: v.pipe(
            v.picklist(['NONE', 'CRDR']),
            v.description('Specifies whether a broker is a part of a data replication pair.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    sValidator('param', v.object({ 'resource-arn': v.string() })),
    sValidator(
      'query',
      v.object({
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-engine-types',
    sValidator(
      'query',
      v.partial(
        v.object({
          engineType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-instance-options',
    sValidator(
      'query',
      v.partial(
        v.object({
          engineType: v.string(),
          hostInstanceType: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          storageType: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id',
    sValidator('param', v.object({ 'configuration-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:configuration-id',
    sValidator('param', v.object({ 'configuration-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        data: v.pipe(
          v.string(),
          v.description(
            'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the configuration.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions/:configuration-revision',
    sValidator(
      'param',
      v.object({ 'configuration-id': v.string(), 'configuration-revision': v.string() }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions',
    sValidator('param', v.object({ 'configuration-id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/promote',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        mode: v.pipe(
          v.picklist(['SWITCHOVER', 'FAILOVER']),
          v.description('The Promote mode requested.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/reboot',
    sValidator('param', v.object({ 'broker-id': v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
