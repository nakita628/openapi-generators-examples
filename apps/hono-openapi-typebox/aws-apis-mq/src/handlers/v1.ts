import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateBrokerResponseSchema,
  StringSchema,
  IntegerSchema,
  BooleanSchema,
  ListOfStringSchema,
  DayOfWeekSchema,
  UserSchema,
  BadRequestExceptionSchema,
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  ConflictExceptionSchema,
  ForbiddenExceptionSchema,
  CreateConfigurationResponseSchema,
  NotFoundExceptionSchema,
  CreateUserResponseSchema,
  DeleteBrokerResponseSchema,
  DeleteUserResponseSchema,
  DescribeBrokerResponseSchema,
  DescribeBrokerEngineTypesResponseSchema,
  DescribeBrokerInstanceOptionsResponseSchema,
  DescribeConfigurationResponseSchema,
  DescribeConfigurationRevisionResponseSchema,
  DescribeUserResponseSchema,
  ListBrokersResponseSchema,
  ListConfigurationRevisionsResponseSchema,
  ListConfigurationsResponseSchema,
  ListTagsResponseSchema,
  ListUsersResponseSchema,
  PromoteResponseSchema,
  RebootBrokerResponseSchema,
  UpdateBrokerResponseSchema,
  UpdateConfigurationResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/brokers',
    describeRoute({
      operationId: 'ListBrokers',
      description: 'Returns a list of all brokers.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListBrokersResponseSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers',
    describeRoute({
      operationId: 'CreateBroker',
      description:
        '<p>Creates a broker. Note: This API is asynchronous.</p> <p>To create a broker, you must either use the AmazonMQFullAccess IAM policy or include the following EC2 permissions in your IAM policy.</p> <ul><li><p>ec2:CreateNetworkInterface</p> <p>This permission is required to allow Amazon MQ to create an elastic network interface (ENI) on behalf of your account.</p></li> <li><p>ec2:CreateNetworkInterfacePermission</p> <p>This permission is required to attach the ENI to the broker instance.</p></li> <li><p>ec2:DeleteNetworkInterface</p></li> <li><p>ec2:DeleteNetworkInterfacePermission</p></li> <li><p>ec2:DetachNetworkInterface</p></li> <li><p>ec2:DescribeInternetGateways</p></li> <li><p>ec2:DescribeNetworkInterfaces</p></li> <li><p>ec2:DescribeNetworkInterfacePermissions</p></li> <li><p>ec2:DescribeRouteTables</p></li> <li><p>ec2:DescribeSecurityGroups</p></li> <li><p>ec2:DescribeSubnets</p></li> <li><p>ec2:DescribeVpcs</p></li></ul> <p>For more information, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/amazon-mq-setting-up.html#create-iam-user">Create an IAM User and Get Your Amazon Web Services Credentials</a> and <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/connecting-to-amazon-mq.html#never-modify-delete-elastic-network-interface">Never Modify or Delete the Amazon MQ Elastic Network Interface</a> in the <i>Amazon MQ Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBrokerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authenticationStrategy: Type.Optional(
            Type.Union([Type.Literal('SIMPLE'), Type.Literal('LDAP')], {
              description:
                'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            }),
          ),
          autoMinorVersionUpgrade: Type.Boolean({
            description:
              'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot. Set to true by default, if no value is specified.',
          }),
          brokerName: Type.String({
            description:
              "<p>Required. The broker's name. This value must be unique in your Amazon Web Services account, 1-50 characters long, must contain only letters, numbers, dashes, and underscores, and must not contain white spaces, brackets, wildcard characters, or special characters.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker names. Broker names are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker names are not intended to be used for private or sensitive data.</p></important>",
          }),
          configuration: Type.Optional(
            Type.Object(
              {
                Id: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Required. The unique ID that Amazon MQ generates for the configuration.',
                    }),
                  ]),
                ),
                Revision: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'The revision number of the configuration.' }),
                  ]),
                ),
              },
              { description: 'A list of information about the configuration.' },
            ),
          ),
          creatorRequestId: Type.Optional(
            Type.String({
              description:
                "<p>The unique ID that the requester receives for the created broker. Amazon MQ passes your ID with the API action.</p> <note><p>We recommend using a Universally Unique Identifier (UUID) for the creatorRequestId. You may omit the creatorRequestId if your application doesn't require idempotency.</p></note>",
            }),
          ),
          deploymentMode: Type.Union(
            [
              Type.Literal('SINGLE_INSTANCE'),
              Type.Literal('ACTIVE_STANDBY_MULTI_AZ'),
              Type.Literal('CLUSTER_MULTI_AZ'),
            ],
            { description: "The broker's deployment mode." },
          ),
          encryptionOptions: Type.Optional(
            Type.Object(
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
                UseAwsOwnedKey: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Enables the use of an Amazon Web Services owned CMK using KMS (KMS). Set to true by default, if no value is provided, for example, for RabbitMQ brokers.',
                    }),
                  ]),
                ),
              },
              { description: 'Encryption options for the broker.' },
            ),
          ),
          engineType: Type.Union([Type.Literal('ACTIVEMQ'), Type.Literal('RABBITMQ')], {
            description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
          }),
          engineVersion: Type.String({
            description:
              'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          }),
          hostInstanceType: Type.String({ description: "Required. The broker's instance type." }),
          ldapServerMetadata: Type.Optional(
            Type.Object(
              {
                Hosts: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
                    }),
                  ]),
                ),
                RoleBase: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
                    }),
                  ]),
                ),
                RoleName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
                    }),
                  ]),
                ),
                RoleSearchMatching: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
                    }),
                  ]),
                ),
                RoleSearchSubtree: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
                    }),
                  ]),
                ),
                ServiceAccountPassword: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    }),
                  ]),
                ),
                ServiceAccountUsername: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    }),
                  ]),
                ),
                UserBase: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
                    }),
                  ]),
                ),
                UserRoleName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Specifies the name of the LDAP attribute for the user group membership.',
                    }),
                  ]),
                ),
                UserSearchMatching: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
                    }),
                  ]),
                ),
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
                description:
                  '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
              },
            ),
          ),
          logs: Type.Optional(
            Type.Object(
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
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Enables general logging.' }),
                  ]),
                ),
              },
              {
                description:
                  'The list of information about logs to be enabled for the specified broker.',
              },
            ),
          ),
          maintenanceWindowStartTime: Type.Optional(
            Type.Object(
              {
                DayOfWeek: Type.Optional(
                  Type.Intersect([
                    DayOfWeekSchema,
                    Type.Any({ description: 'Required. The day of the week.' }),
                  ]),
                ),
                TimeOfDay: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'Required. The time, in 24-hour format.' }),
                  ]),
                ),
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
                description:
                  'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
              },
            ),
          ),
          publiclyAccessible: Type.Boolean({
            description:
              "Enables connections from applications outside of the VPC that hosts the broker's subnets. Set to false by default, if no value is provided.",
          }),
          securityGroups: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'The list of rules (1 minimum, 125 maximum) that authorize connections to brokers.',
            }),
          ),
          storageType: Type.Optional(
            Type.Union([Type.Literal('EBS'), Type.Literal('EFS')], {
              description:
                "<p>The broker's storage type.</p> <important><p>EFS is not supported for RabbitMQ engine type.</p></important>",
            }),
          ),
          subnetIds: Type.Optional(
            Type.Array(StringSchema, {
              description:
                '<p>The list of groups that define which subnets and IP ranges the broker can use from different Availability Zones. If you specify more than one subnet, the subnets must be in different Availability Zones. Amazon MQ will not be able to create VPC endpoints for your broker with multiple subnets in the same Availability Zone. A SINGLE_INSTANCE deployment requires one subnet (for example, the default subnet). An ACTIVE_STANDBY_MULTI_AZ Amazon MQ for ActiveMQ deployment requires two subnets. A CLUSTER_MULTI_AZ Amazon MQ for RabbitMQ deployment has no subnet requirements when deployed with public accessibility. Deployment without public accessibility requires at least one subnet.</p> <important><p>If you specify subnets in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing.html">shared VPC</a> for a RabbitMQ broker, the associated VPC to which the specified subnets belong must be owned by your Amazon Web Services account. Amazon MQ will not be able to create VPC endpoints in VPCs that are not owned by your Amazon Web Services account.</p></important>',
            }),
          ),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Create tags when creating the broker.',
            }),
          ),
          users: Type.Array(UserSchema, {
            description:
              'The list of broker users (persons or applications) who can access queues and topics. For Amazon MQ for RabbitMQ brokers, one and only one administrative user is accepted and created when a broker is first provisioned. All subsequent broker users are created by making RabbitMQ API calls directly to brokers or via the RabbitMQ web console.',
          }),
          dataReplicationMode: Type.Optional(
            Type.Union([Type.Literal('NONE'), Type.Literal('CRDR')], {
              description: 'Specifies whether a broker is a part of a data replication pair.',
            }),
          ),
          dataReplicationPrimaryBrokerArn: Type.Optional(
            Type.String({
              description:
                'The Amazon Resource Name (ARN) of the primary broker that is used to replicate data from in a data replication pair, and is applied to the replica broker. Must be set when dataReplicationMode is set to CRDR.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    describeRoute({
      operationId: 'ListConfigurations',
      description: 'Returns a list of all configurations.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListConfigurationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    describeRoute({
      operationId: 'CreateConfiguration',
      description:
        'Creates a new configuration for the specified configuration name. Amazon MQ uses the default configuration (the engine type and version).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authenticationStrategy: Type.Optional(
            Type.Union([Type.Literal('SIMPLE'), Type.Literal('LDAP')], {
              description:
                'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            }),
          ),
          engineType: Type.Union([Type.Literal('ACTIVEMQ'), Type.Literal('RABBITMQ')], {
            description: 'The type of broker engine. Amazon MQ supports ActiveMQ and RabbitMQ.',
          }),
          engineVersion: Type.String({
            description:
              'Required. The broker engine\'s version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
          }),
          name: Type.String({
            description:
              'Required. The name of the configuration. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 1-150 characters long.',
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Create tags when creating the configuration.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags/:resource-arn',
    describeRoute({
      operationId: 'ListTags',
      description: 'Lists tags for a resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListTagsResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tags/:resource-arn',
    describeRoute({
      operationId: 'CreateTags',
      description: 'Add a tag to a resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'The key-value pair for the resource tag.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users/:username',
    describeRoute({
      operationId: 'DescribeUser',
      description: 'Returns information about an ActiveMQ user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeUserResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'broker-id': Type.String(), username: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id/users/:username',
    describeRoute({
      operationId: 'UpdateUser',
      description: 'Updates the information for an ActiveMQ user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateUserResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'broker-id': Type.String(), username: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          consoleAccess: Type.Optional(
            Type.Boolean({
              description: 'Enables access to the the ActiveMQ Web Console for the ActiveMQ user.',
            }),
          ),
          groups: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
            }),
          ),
          password: Type.Optional(
            Type.String({
              description:
                'The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
            }),
          ),
          replicationUser: Type.Optional(
            Type.Boolean({
              description: 'Defines whether the user is intended for data replication.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/users/:username',
    describeRoute({
      operationId: 'CreateUser',
      description:
        '<p>Creates an ActiveMQ user.</p> <important><p>Do not add personally identifiable information (PII) or other confidential or sensitive information in broker usernames. Broker usernames are accessible to other Amazon Web Services services, including CloudWatch Logs. Broker usernames are not intended to be used for private or sensitive data.</p></important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateUserResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'broker-id': Type.String(), username: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          consoleAccess: Type.Optional(
            Type.Boolean({
              description: 'Enables access to the ActiveMQ Web Console for the ActiveMQ user.',
            }),
          ),
          groups: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'The list of groups (20 maximum) to which the ActiveMQ user belongs. This value can contain only alphanumeric characters, dashes, periods, underscores, and tildes (- . _ ~). This value must be 2-100 characters long.',
            }),
          ),
          password: Type.String({
            description:
              'Required. The password of the user. This value must be at least 12 characters long, must contain at least 4 unique characters, and must not contain commas, colons, or equal signs (,:=).',
          }),
          replicationUser: Type.Optional(
            Type.Boolean({
              description: 'Defines if this user is intended for CRDR replication purposes.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id/users/:username',
    describeRoute({
      operationId: 'DeleteUser',
      description: 'Deletes an ActiveMQ user.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteUserResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'broker-id': Type.String(), username: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id',
    describeRoute({
      operationId: 'DescribeBroker',
      description: 'Returns information about the specified broker.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBrokerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/brokers/:broker-id',
    describeRoute({
      operationId: 'UpdateBroker',
      description: 'Adds a pending configuration change to a broker.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateBrokerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authenticationStrategy: Type.Optional(
            Type.Union([Type.Literal('SIMPLE'), Type.Literal('LDAP')], {
              description:
                'Optional. The authentication strategy used to secure the broker. The default is SIMPLE.',
            }),
          ),
          autoMinorVersionUpgrade: Type.Optional(
            Type.Boolean({
              description:
                'Enables automatic upgrades to new minor versions for brokers, as new versions are released and supported by Amazon MQ. Automatic upgrades occur during the scheduled maintenance window of the broker or after a manual broker reboot.',
            }),
          ),
          configuration: Type.Optional(
            Type.Object(
              {
                Id: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Required. The unique ID that Amazon MQ generates for the configuration.',
                    }),
                  ]),
                ),
                Revision: Type.Optional(
                  Type.Intersect([
                    IntegerSchema,
                    Type.Any({ description: 'The revision number of the configuration.' }),
                  ]),
                ),
              },
              { description: 'A list of information about the configuration.' },
            ),
          ),
          engineVersion: Type.Optional(
            Type.String({
              description:
                'The broker engine version. For a list of supported engine versions, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker-engine.html">Supported engines</a>.',
            }),
          ),
          hostInstanceType: Type.Optional(
            Type.String({
              description:
                'The broker\'s host instance type to upgrade to. For a list of supported instance types, see <a href="https://docs.aws.amazon.com//amazon-mq/latest/developer-guide/broker.html#broker-instance-types">Broker instance types</a>.',
            }),
          ),
          ldapServerMetadata: Type.Optional(
            Type.Object(
              {
                Hosts: Type.Optional(
                  Type.Intersect([
                    ListOfStringSchema,
                    Type.Any({
                      description:
                        'Specifies the location of the LDAP server such as Directory Service for Microsoft Active Directory. Optional failover server.',
                    }),
                  ]),
                ),
                RoleBase: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'The distinguished name of the node in the directory information tree (DIT) to search for roles or groups. For example, ou=group, ou=corp, dc=corp,\n                  dc=example, dc=com.',
                    }),
                  ]),
                ),
                RoleName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Specifies the LDAP attribute that identifies the group name attribute in the object returned from the group membership query.',
                    }),
                  ]),
                ),
                RoleSearchMatching: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "The LDAP search filter used to find roles within the roleBase. The distinguished name of the user matched by userSearchMatching is substituted into the {0} placeholder in the search filter. The client's username is substituted into the {1} placeholder. For example, if you set this option to (member=uid={1})for the user janedoe, the search filter becomes (member=uid=janedoe) after string substitution. It matches all role entries that have a member attribute equal to uid=janedoe under the subtree selected by the roleBase.",
                    }),
                  ]),
                ),
                RoleSearchSubtree: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'The directory search scope for the role. If set to true, scope is to search the entire subtree.',
                    }),
                  ]),
                ),
                ServiceAccountPassword: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Service account password. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    }),
                  ]),
                ),
                ServiceAccountUsername: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Service account username. A service account is an account in your LDAP server that has access to initiate a connection. For example, cn=admin,dc=corp, dc=example,\n                  dc=com.',
                    }),
                  ]),
                ),
                UserBase: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Select a particular subtree of the directory information tree (DIT) to search for user entries. The subtree is specified by a DN, which specifies the base node of the subtree. For example, by setting this option to ou=Users,ou=corp, dc=corp,\n                  dc=example, dc=com, the search for user entries is restricted to the subtree beneath ou=Users, ou=corp, dc=corp, dc=example, dc=com.',
                    }),
                  ]),
                ),
                UserRoleName: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        'Specifies the name of the LDAP attribute for the user group membership.',
                    }),
                  ]),
                ),
                UserSearchMatching: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "The LDAP search filter used to find users within the userBase. The client's username is substituted into the {0} placeholder in the search filter. For example, if this option is set to (uid={0}) and the received username is janedoe, the search filter becomes (uid=janedoe) after string substitution. It will result in matching an entry like uid=janedoe, ou=Users,ou=corp, dc=corp, dc=example,\n                  dc=com.",
                    }),
                  ]),
                ),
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
                description:
                  '<p>Optional. The metadata of the LDAP server used to authenticate and authorize connections to the broker.</p> <important><p>Does not apply to RabbitMQ brokers.</p></important>',
              },
            ),
          ),
          logs: Type.Optional(
            Type.Object(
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
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Enables general logging.' }),
                  ]),
                ),
              },
              {
                description:
                  'The list of information about logs to be enabled for the specified broker.',
              },
            ),
          ),
          maintenanceWindowStartTime: Type.Optional(
            Type.Object(
              {
                DayOfWeek: Type.Optional(
                  Type.Intersect([
                    DayOfWeekSchema,
                    Type.Any({ description: 'Required. The day of the week.' }),
                  ]),
                ),
                TimeOfDay: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'Required. The time, in 24-hour format.' }),
                  ]),
                ),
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
                description:
                  'The scheduled time period relative to UTC during which Amazon MQ begins to apply pending updates or patches to the broker.',
              },
            ),
          ),
          securityGroups: Type.Optional(
            Type.Array(StringSchema, {
              description:
                'The list of security groups (1 minimum, 5 maximum) that authorizes connections to brokers.',
            }),
          ),
          dataReplicationMode: Type.Optional(
            Type.Union([Type.Literal('NONE'), Type.Literal('CRDR')], {
              description: 'Specifies whether a broker is a part of a data replication pair.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/brokers/:broker-id',
    describeRoute({
      operationId: 'DeleteBroker',
      description: 'Deletes a broker. Note: This API is asynchronous.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBrokerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:resource-arn#tagKeys',
    describeRoute({
      operationId: 'DeleteTags',
      description: 'Removes a tag from a resource.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'resource-arn': Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ tagKeys: Type.Array(StringSchema) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-engine-types',
    describeRoute({
      operationId: 'DescribeBrokerEngineTypes',
      description: 'Describe available engine types and versions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBrokerEngineTypesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          engineType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broker-instance-options',
    describeRoute({
      operationId: 'DescribeBrokerInstanceOptions',
      description: 'Describe available broker instance options.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBrokerInstanceOptionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          engineType: Type.Optional(Type.String()),
          hostInstanceType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
          storageType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id',
    describeRoute({
      operationId: 'DescribeConfiguration',
      description: 'Returns information about the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'configuration-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/configurations/:configuration-id',
    describeRoute({
      operationId: 'UpdateConfiguration',
      description: 'Updates the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'configuration-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          data: Type.String({
            description:
              'Amazon MQ for Active MQ: The base64-encoded XML configuration. Amazon MQ for RabbitMQ: the base64-encoded Cuttlefish configuration.',
          }),
          description: Type.Optional(
            Type.String({ description: 'The description of the configuration.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions/:configuration-revision',
    describeRoute({
      operationId: 'DescribeConfigurationRevision',
      description: 'Returns the specified configuration revision for the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeConfigurationRevisionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'configuration-id': Type.String(), 'configuration-revision': Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:configuration-id/revisions',
    describeRoute({
      operationId: 'ListConfigurationRevisions',
      description: 'Returns a list of all revisions for the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListConfigurationRevisionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'configuration-id': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brokers/:broker-id/users',
    describeRoute({
      operationId: 'ListUsers',
      description: 'Returns a list of all ActiveMQ users.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListUsersResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/promote',
    describeRoute({
      operationId: 'Promote',
      description: 'Promotes a data replication replica broker to the primary broker role.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PromoteResponseSchema)) },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Union([Type.Literal('SWITCHOVER'), Type.Literal('FAILOVER')], {
            description: 'The Promote mode requested.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brokers/:broker-id/reboot',
    describeRoute({
      operationId: 'RebootBroker',
      description: 'Reboots a broker. Note: This API is asynchronous.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RebootBrokerResponseSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServerErrorException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'broker-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
