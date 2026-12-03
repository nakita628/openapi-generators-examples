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

export const NodeAssociationStatusTokenSchema = Type.String({
  ref: 'NodeAssociationStatusToken',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type NodeAssociationStatusToken = Static<typeof NodeAssociationStatusTokenSchema>

export const AssociateNodeResponseSchema = Type.Object(
  {
    NodeAssociationStatusToken: Type.Optional(
      Type.Intersect([
        NodeAssociationStatusTokenSchema,
        Type.Any({
          description:
            'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the association request. ',
        }),
      ]),
    ),
  },
  { ref: 'AssociateNodeResponse' },
)

export type AssociateNodeResponse = Static<typeof AssociateNodeResponseSchema>

export const ServerNameSchema = Type.String({
  ref: 'ServerName',
  pattern: '[a-zA-Z][a-zA-Z0-9\\-]*',
  minLength: 1,
  maxLength: 40,
})

export type ServerName = Static<typeof ServerNameSchema>

export const NodeNameSchema = Type.String({
  ref: 'NodeName',
  pattern: '^[\\-\\p{Alnum}_:.]+$',
  maxLength: 10000,
  description:
    'The node name that is used by <code>chef-client</code> or <code>puppet-agent</code>for a new node. We recommend to use a unique FQDN as hostname. For more information, see the <a href="https://docs.aws.amazon.com/https:/docs.chef.io/nodes.html#about-node-names">Chef</a> or <a href="https://docs.aws.amazon.com/https:/docs.puppet.com/puppet/4.10/man/agent.html">Puppet</a> documentation. ',
})

export type NodeName = Static<typeof NodeNameSchema>

export const EngineAttributeNameSchema = Type.String({
  ref: 'EngineAttributeName',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type EngineAttributeName = Static<typeof EngineAttributeNameSchema>

export const EngineAttributeValueSchema = Type.String({
  ref: 'EngineAttributeValue',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type EngineAttributeValue = Static<typeof EngineAttributeValueSchema>

export const EngineAttributeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EngineAttributeNameSchema,
        Type.Any({ description: 'The name of the engine attribute. ' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        EngineAttributeValueSchema,
        Type.Any({ description: 'The value of the engine attribute. ' }),
      ]),
    ),
  },
  {
    ref: 'EngineAttribute',
    description: 'A name and value pair that is specific to the engine of the server. ',
  },
)

export type EngineAttribute = Static<typeof EngineAttributeSchema>

export const EngineAttributesSchema = Type.Array(EngineAttributeSchema, { ref: 'EngineAttributes' })

export type EngineAttributes = Static<typeof EngineAttributesSchema>

export const AssociateNodeRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server with which to associate the node. ' }),
    ]),
    NodeName: Type.Intersect([NodeNameSchema, Type.Any({ description: 'The name of the node. ' })]),
    EngineAttributes: Type.Intersect([
      EngineAttributesSchema,
      Type.Any({
        description:
          '<p>Engine attributes used for associating the node. </p> <p class="title"> <b>Attributes accepted in a AssociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node is associated. By default only one organization named <code>default</code> can exist. </p> </li> <li> <p> <code>CHEF_NODE_PUBLIC_KEY</code>: A PEM-formatted public key. This key is required for the <code>chef-client</code> agent to access the Chef API. </p> </li> </ul> <p class="title"> <b>Attributes accepted in a AssociateNode request for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_NODE_CSR</code>: A PEM-formatted certificate-signing request (CSR) that is created by the node. </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AssociateNodeRequest' },
)

export type AssociateNodeRequest = Static<typeof AssociateNodeRequestSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type String = Static<typeof StringSchema>

export const BackupIdSchema = Type.String({
  ref: 'BackupId',
  pattern: '[a-zA-Z][a-zA-Z0-9\\-\\.\\:]*',
  maxLength: 79,
})

export type BackupId = Static<typeof BackupIdSchema>

export const BackupTypeSchema = Type.Union([Type.Literal('AUTOMATED'), Type.Literal('MANUAL')], {
  ref: 'BackupType',
})

export type BackupType = Static<typeof BackupTypeSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimeWindowDefinitionSchema = Type.String({
  ref: 'TimeWindowDefinition',
  pattern: '^((Mon|Tue|Wed|Thu|Fri|Sat|Sun):)?([0-1][0-9]|2[0-3]):[0-5][0-9]$',
  maxLength: 10000,
  description:
    '<p> <code>DDD:HH:MM</code> (weekly start time) or <code>HH:MM</code> (daily start time). </p> <p> Time windows always use coordinated universal time (UTC). Valid strings for day of week (<code>DDD</code>) are: <code>Mon</code>, <code>Tue</code>, <code>Wed</code>, <code>Thr</code>, <code>Fri</code>, <code>Sat</code>, or <code>Sun</code>.</p>',
})

export type TimeWindowDefinition = Static<typeof TimeWindowDefinitionSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const StringsSchema = Type.Array(StringSchema, { ref: 'Strings' })

export type Strings = Static<typeof StringsSchema>

export const BackupStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('OK'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
  ],
  { ref: 'BackupStatus' },
)

export type BackupStatus = Static<typeof BackupStatusSchema>

export const BackupSchema = Type.Object(
  {
    BackupArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the backup. ' })]),
    ),
    BackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            ' The generated ID of the backup. Example: <code>myServerName-yyyyMMddHHmmssSSS</code> ',
        }),
      ]),
    ),
    BackupType: Type.Optional(
      Type.Intersect([
        BackupTypeSchema,
        Type.Any({
          description:
            ' The backup type. Valid values are <code>automated</code> or <code>manual</code>. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time stamp when the backup was created in the database. Example: <code>2016-07-29T13:38:47.520Z</code> ',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A user-provided description for a manual backup. This field is empty for automated backups. ',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The engine type that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    EngineModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The engine model that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The engine version that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    InstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The EC2 instance profile ARN that is obtained from the server when the backup is created. Because this value is stored, you are not required to provide the InstanceProfileArn again if you restore a backup. ',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The instance type that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    KeyPair: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The key pair that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({
          description:
            ' The preferred backup period that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({
          description:
            ' The preferred maintenance period that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    S3DataSize: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: ' This field is deprecated and is no longer used. ',
          deprecated: true,
        }),
      ]),
    ),
    S3DataUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: ' This field is deprecated and is no longer used. ',
          deprecated: true,
        }),
      ]),
    ),
    S3LogUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: " The Amazon S3 URL of the backup's log file. " }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            ' The security group IDs that are obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        ServerNameSchema,
        Type.Any({ description: ' The name of the server from which the backup was made. ' }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The service role ARN that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        BackupStatusSchema,
        Type.Any({ description: 'The status of a backup while in progress. ' }),
      ]),
    ),
    StatusDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' An informational message about backup status. ' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            ' The subnet IDs that are obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    ToolsVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The version of AWS OpsWorks CM-specific tools that is obtained from the server when the backup is created. ',
        }),
      ]),
    ),
    UserArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The IAM user ARN of the requester for manual backups. This field is empty for automated backups. ',
        }),
      ]),
    ),
  },
  { ref: 'Backup', description: 'Describes a single backup. ' },
)

export type Backup = Static<typeof BackupSchema>

export const CreateBackupResponseSchema = Type.Object(
  {
    Backup: Type.Optional(
      Type.Intersect([BackupSchema, Type.Any({ description: 'Backup created by request.' })]),
    ),
  },
  { ref: 'CreateBackupResponse' },
)

export type CreateBackupResponse = Static<typeof CreateBackupResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'An optional tag value, such as <code>Production</code> or <code>test-owcm-server</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server. Leading and trailing white spaces are trimmed from both the key and value. A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateBackupRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server that you want to back up. ' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: ' A user-defined description of the backup. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks-CM server backup.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateBackupRequest' },
)

export type CreateBackupRequest = Static<typeof CreateBackupRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CustomDomainSchema = Type.String({
  ref: 'CustomDomain',
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  maxLength: 253,
})

export type CustomDomain = Static<typeof CustomDomainSchema>

export const MaintenanceStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'MaintenanceStatus' },
)

export type MaintenanceStatus = Static<typeof MaintenanceStatusSchema>

export const ServerStatusSchema = Type.Union(
  [
    Type.Literal('BACKING_UP'),
    Type.Literal('CONNECTION_LOST'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('MODIFYING'),
    Type.Literal('FAILED'),
    Type.Literal('HEALTHY'),
    Type.Literal('RUNNING'),
    Type.Literal('RESTORING'),
    Type.Literal('SETUP'),
    Type.Literal('UNDER_MAINTENANCE'),
    Type.Literal('UNHEALTHY'),
    Type.Literal('TERMINATED'),
  ],
  { ref: 'ServerStatus' },
)

export type ServerStatus = Static<typeof ServerStatusSchema>

export const ServerSchema = Type.Object(
  {
    AssociatePublicIpAddress: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Associate a public IP address with a server that you are launching. ',
        }),
      ]),
    ),
    BackupRetentionCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of automated backups to keep. ' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the server. ' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp of server creation. Example <code>2016-07-29T13:38:47.520Z</code> ',
        }),
      ]),
    ),
    CloudFormationStackArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The ARN of the CloudFormation stack that was used to create the server. ',
        }),
      ]),
    ),
    CustomDomain: Type.Optional(
      Type.Intersect([
        CustomDomainSchema,
        Type.Any({
          description:
            'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified.',
        }),
      ]),
    ),
    DisableAutomatedBackup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Disables automated backups. The number of stored backups is dependent on the value of PreferredBackupCount. ',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A DNS name that can be used to access the engine. Example: <code>myserver-asdfghjkl.us-east-1.opsworks.io</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified. ',
        }),
      ]),
    ),
    Engine: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The engine type of the server. Valid values in this release include <code>ChefAutomate</code> and <code>Puppet</code>. ',
        }),
      ]),
    ),
    EngineModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
        }),
      ]),
    ),
    EngineAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            '<p>The response of a createServer() request returns the master credential to access the server in EngineAttributes. These credentials are not stored by AWS OpsWorks CM; they are returned only as part of the result of createServer(). </p> <p class="title"> <b>Attributes returned in a createServer response for Chef</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA private key that is generated by AWS OpsWorks for Chef Automate. This private key is required to access the Chef API.</p> </li> <li> <p> <code>CHEF_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Chef starter kit, which includes a README, a configuration file, and the required RSA private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents. From this directory, you can run Knife commands.</p> </li> </ul> <p class="title"> <b>Attributes returned in a createServer response for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Puppet starter kit, including a README and a required private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents.</p> </li> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: An administrator password that you can use to sign in to the Puppet Enterprise console after the server is online.</p> </li> </ul>',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The engine version of the server. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, specify either <code>2019</code> or <code>2017</code>. ',
        }),
      ]),
    ),
    InstanceProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The instance profile ARN of the server. ' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The instance type for the server, as specified in the CloudFormation stack. This might not be the same instance type that is shown in the EC2 console. ',
        }),
      ]),
    ),
    KeyPair: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key pair associated with the server. ' }),
      ]),
    ),
    MaintenanceStatus: Type.Optional(
      Type.Intersect([
        MaintenanceStatusSchema,
        Type.Any({
          description:
            'The status of the most recent server maintenance run. Shows <code>SUCCESS</code> or <code>FAILED</code>. ',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({ description: 'The preferred maintenance period specified for the server. ' }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({ description: 'The preferred backup period specified for the server. ' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            ' The security group IDs for the server, as specified in the CloudFormation stack. These might not be the same security groups that are shown in the EC2 console. ',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The service role ARN used to create the server. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ServerStatusSchema,
        Type.Any({
          description:
            " The server's status. This field displays the states of actions in progress, such as creating, running, or backing up the server, as well as the server's health state. ",
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' Depending on the server status, this field has either a human-readable message (such as a create or backup error), or an escaped block of JSON (used for health check results). ',
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({ description: ' The subnet IDs specified in a CreateServer request. ' }),
      ]),
    ),
    ServerArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the server. ' })]),
    ),
  },
  { ref: 'Server', description: 'Describes a configuration management server. ' },
)

export type Server = Static<typeof ServerSchema>

export const CreateServerResponseSchema = Type.Object(
  {
    Server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({ description: 'The server that is created by the request. ' }),
      ]),
    ),
  },
  { ref: 'CreateServerResponse' },
)

export type CreateServerResponse = Static<typeof CreateServerResponseSchema>

export const CustomCertificateSchema = Type.String({
  ref: 'CustomCertificate',
  pattern: '\\(\\?s\\)\\s*-----BEGIN CERTIFICATE-----.\\+-----END CERTIFICATE-----\\s*',
  maxLength: 2097152,
})

export type CustomCertificate = Static<typeof CustomCertificateSchema>

export const CustomPrivateKeySchema = Type.String({
  ref: 'CustomPrivateKey',
  pattern:
    '\\(\\?ms\\)\\s*^-----BEGIN \\(\\?-s:.*\\)PRIVATE KEY-----$.*\\?^-----END \\(\\?-s:.*\\)PRIVATE KEY-----$\\s*',
  maxLength: 4096,
})

export type CustomPrivateKey = Static<typeof CustomPrivateKeySchema>

export const BackupRetentionCountDefinitionSchema = Type.Integer({
  ref: 'BackupRetentionCountDefinition',
  minimum: 1,
})

export type BackupRetentionCountDefinition = Static<typeof BackupRetentionCountDefinitionSchema>

export const InstanceProfileArnSchema = Type.String({
  ref: 'InstanceProfileArn',
  pattern: 'arn:aws:iam::[0-9]{12}:instance-profile/.*',
  maxLength: 10000,
})

export type InstanceProfileArn = Static<typeof InstanceProfileArnSchema>

export const KeyPairSchema = Type.String({ ref: 'KeyPair', pattern: '.*', maxLength: 10000 })

export type KeyPair = Static<typeof KeyPairSchema>

export const ServiceRoleArnSchema = Type.String({
  ref: 'ServiceRoleArn',
  pattern: 'arn:aws:iam::[0-9]{12}:role/.*',
  maxLength: 10000,
})

export type ServiceRoleArn = Static<typeof ServiceRoleArnSchema>

export const CreateServerRequestSchema = Type.Object(
  {
    AssociatePublicIpAddress: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Associate a public IP address with a server that you are launching. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        }),
      ]),
    ),
    CustomDomain: Type.Optional(
      Type.Intersect([
        CustomDomainSchema,
        Type.Any({
          description:
            'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. To access the server, create a CNAME DNS record in your preferred DNS service that points the custom domain to the endpoint that is generated when the server is created (the value of the CreateServer Endpoint attribute). You cannot access the server by using the generated <code>Endpoint</code> value if the server is using a custom domain. If you specify a custom domain, you must also specify values for <code>CustomCertificate</code> and <code>CustomPrivateKey</code>.',
        }),
      ]),
    ),
    CustomCertificate: Type.Optional(
      Type.Intersect([
        CustomCertificateSchema,
        Type.Any({
          description:
            "<p>A PEM-formatted HTTPS certificate. The value can be be a single, self-signed certificate, or a certificate chain. If you specify a custom certificate, you must also specify values for <code>CustomDomain</code> and <code>CustomPrivateKey</code>. The following are requirements for the <code>CustomCertificate</code> value:</p> <ul> <li> <p>You can provide either a self-signed, custom certificate, or the full certificate chain.</p> </li> <li> <p>The certificate must be a valid X509 certificate, or a certificate chain in PEM format.</p> </li> <li> <p>The certificate must be valid at the time of upload. A certificate can't be used before its validity period begins (the certificate's <code>NotBefore</code> date), or after it expires (the certificate's <code>NotAfter</code> date).</p> </li> <li> <p>The certificate’s common name or subject alternative names (SANs), if present, must match the value of <code>CustomDomain</code>.</p> </li> <li> <p>The certificate must match the value of <code>CustomPrivateKey</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    CustomPrivateKey: Type.Optional(
      Type.Intersect([
        CustomPrivateKeySchema,
        Type.Any({
          description:
            'A private key in PEM format for connecting to the server by using HTTPS. The private key must not be encrypted; it cannot be protected by a password or passphrase. If you specify a custom private key, you must also specify values for <code>CustomDomain</code> and <code>CustomCertificate</code>.',
        }),
      ]),
    ),
    DisableAutomatedBackup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Enable or disable scheduled backups. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        }),
      ]),
    ),
    Engine: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The configuration management engine to use. Valid values include <code>ChefAutomate</code> and <code>Puppet</code>. ',
      }),
    ]),
    EngineModel: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The major release version of the engine that you want to use. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, valid values are <code>2019</code> or <code>2017</code>. ',
        }),
      ]),
    ),
    EngineAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            '<p>Optional engine attributes on a specified server. </p> <p class="title"> <b>Attributes accepted in a Chef createServer request:</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA public key. The corresponding private key is required to access the Chef API. When no CHEF_AUTOMATE_PIVOTAL_KEY is set, a private key is generated and returned in the response. </p> </li> <li> <p> <code>CHEF_AUTOMATE_ADMIN_PASSWORD</code>: The password for the administrative user in the Chef Automate web-based dashboard. The password length is a minimum of eight characters, and a maximum of 32. The password can contain letters, numbers, and special characters (!/@#$%^&amp;+=_). The password must contain at least one lower case letter, one upper case letter, one number, and one special character. When no CHEF_AUTOMATE_ADMIN_PASSWORD is set, one is generated and returned in the response.</p> </li> </ul> <p class="title"> <b>Attributes accepted in a Puppet createServer request:</b> </p> <ul> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: To work with the Puppet Enterprise console, a password must use ASCII characters.</p> </li> <li> <p> <code>PUPPET_R10K_REMOTE</code>: The r10k remote is the URL of your control repository (for example, ssh://git@your.git-repo.com:user/control-repo.git). Specifying an r10k remote opens TCP port 8170.</p> </li> <li> <p> <code>PUPPET_R10K_PRIVATE_KEY</code>: If you are using a private Git repository, add PUPPET_R10K_PRIVATE_KEY to specify a PEM-encoded private SSH key.</p> </li> </ul>',
        }),
      ]),
    ),
    BackupRetentionCount: Type.Optional(
      Type.Intersect([
        BackupRetentionCountDefinitionSchema,
        Type.Any({
          description:
            ' The number of automated backups that you want to keep. Whenever a new backup is created, AWS OpsWorks CM deletes the oldest backups if this number is exceeded. The default value is <code>1</code>. ',
        }),
      ]),
    ),
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({
        description:
          ' The name of the server. The server name must be unique within your AWS account, within each region. Server names must start with a letter; then letters, numbers, or hyphens (-) are allowed, up to a maximum of 40 characters. ',
      }),
    ]),
    InstanceProfileArn: Type.Intersect([
      InstanceProfileArnSchema,
      Type.Any({
        description:
          ' The ARN of the instance profile that your Amazon EC2 instances use. Although the AWS OpsWorks console typically creates the instance profile for you, if you are using API commands instead, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the instance profile you need. ',
      }),
    ]),
    InstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description: ' The Amazon EC2 instance type to use. For example, <code>m5.large</code>. ',
      }),
    ]),
    KeyPair: Type.Optional(
      Type.Intersect([
        KeyPairSchema,
        Type.Any({
          description:
            ' The Amazon EC2 key pair to set for the instance. This parameter is optional; if desired, you may specify this parameter to connect to your instances by using SSH. ',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({
          description:
            '<p> The start time for a one-hour period each week during which AWS OpsWorks CM performs maintenance on the instance. Valid values must be specified in the following format: <code>DDD:HH:MM</code>. <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random one-hour period on Tuesday, Wednesday, or Friday. See <code>TimeWindowDefinition</code> for more information. </p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.) </p>',
        }),
      ]),
    ),
    PreferredBackupWindow: Type.Optional(
      Type.Intersect([
        TimeWindowDefinitionSchema,
        Type.Any({
          description:
            '<p> The start time for a one-hour period during which AWS OpsWorks CM backs up application-level data on your server if automated backups are enabled. Valid values must be specified in one of the following formats: </p> <ul> <li> <p> <code>HH:MM</code> for daily backups</p> </li> <li> <p> <code>DDD:HH:MM</code> for weekly backups</p> </li> </ul> <p> <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random, daily start time.</p> <p> <b>Example:</b> <code>08:00</code>, which represents a daily start time of 08:00 UTC.</p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.)</p>',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            '<p> A list of security group IDs to attach to the Amazon EC2 instance. If you add this parameter, the specified security groups must be within the VPC that is specified by <code>SubnetIds</code>. </p> <p> If you do not specify this parameter, AWS OpsWorks CM creates one new security group that uses TCP ports 22 and 443, open to 0.0.0.0/0 (everyone). </p>',
        }),
      ]),
    ),
    ServiceRoleArn: Type.Intersect([
      ServiceRoleArnSchema,
      Type.Any({
        description:
          ' The service role that the AWS OpsWorks CM service backend uses to work with your account. Although the AWS OpsWorks management console typically creates the service role for you, if you are using the AWS CLI or API commands, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the service role and instance profile that you need. ',
      }),
    ]),
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description:
            '<p> The IDs of subnets in which to launch the server EC2 instance. </p> <p> Amazon EC2-Classic customers: This field is required. All servers must run within a VPC. The VPC must have "Auto Assign Public IP" enabled. </p> <p> EC2-VPC customers: This field is optional. If you do not specify subnet IDs, your EC2 instances are created in a default subnet that is selected by Amazon EC2. If you specify subnet IDs, the VPC must have "Auto Assign Public IP" enabled. </p> <p>For more information about supported Amazon EC2 platforms, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server.</p> </li> </ul>',
        }),
      ]),
    ),
    BackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({
          description:
            ' If you specify this field, AWS OpsWorks CM creates the server by using the backup represented by BackupId. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateServerRequest' },
)

export type CreateServerRequest = Static<typeof CreateServerRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const DeleteBackupResponseSchema = Type.Object({}, { ref: 'DeleteBackupResponse' })

export type DeleteBackupResponse = Static<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({
        description:
          'The ID of the backup to delete. Run the DescribeBackups command to get a list of backup IDs. Backup IDs are in the format <code>ServerName-yyyyMMddHHmmssSSS</code>. ',
      }),
    ]),
  },
  { ref: 'DeleteBackupRequest' },
)

export type DeleteBackupRequest = Static<typeof DeleteBackupRequestSchema>

export const DeleteServerResponseSchema = Type.Object({}, { ref: 'DeleteServerResponse' })

export type DeleteServerResponse = Static<typeof DeleteServerResponseSchema>

export const DeleteServerRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The ID of the server to delete.' }),
    ]),
  },
  { ref: 'DeleteServerRequest' },
)

export type DeleteServerRequest = Static<typeof DeleteServerRequestSchema>

export const AccountAttributeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The attribute name. The following are supported attribute names. </p> <ul> <li> <p> <i>ServerLimit:</i> The number of current servers/maximum number of servers allowed. By default, you can have a maximum of 10 servers. </p> </li> <li> <p> <i>ManualBackupLimit:</i> The number of current manual backups/maximum number of backups allowed. By default, you can have a maximum of 50 manual backups saved. </p> </li> </ul>',
        }),
      ]),
    ),
    Maximum: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: ' The maximum allowed value. ' })]),
    ),
    Used: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            ' The current usage, such as the current number of servers that are associated with the account. ',
        }),
      ]),
    ),
  },
  { ref: 'AccountAttribute', description: 'Stores account attributes. ' },
)

export type AccountAttribute = Static<typeof AccountAttributeSchema>

export const AccountAttributesSchema = Type.Array(AccountAttributeSchema, {
  ref: 'AccountAttributes',
  description: ' A list of individual account attributes. ',
})

export type AccountAttributes = Static<typeof AccountAttributesSchema>

export const DescribeAccountAttributesResponseSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AccountAttributesSchema,
        Type.Any({ description: ' The attributes that are currently set for the account. ' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountAttributesResponse' },
)

export type DescribeAccountAttributesResponse = Static<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountAttributesRequest' },
)

export type DescribeAccountAttributesRequest = Static<typeof DescribeAccountAttributesRequestSchema>

export const BackupsSchema = Type.Array(BackupSchema, { ref: 'Backups' })

export type Backups = Static<typeof BackupsSchema>

export const DescribeBackupsResponseSchema = Type.Object(
  {
    Backups: Type.Optional(
      Type.Intersect([
        BackupsSchema,
        Type.Any({
          description: 'Contains the response to a <code>DescribeBackups</code> request. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupsResponse' },
)

export type DescribeBackupsResponse = Static<typeof DescribeBackupsResponseSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = Type.Object(
  {
    BackupId: Type.Optional(
      Type.Intersect([BackupIdSchema, Type.Any({ description: 'Describes a single backup. ' })]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        ServerNameSchema,
        Type.Any({ description: 'Returns backups for the server with the specified ServerName. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeBackups</code> requests.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBackupsRequest' },
)

export type DescribeBackupsRequest = Static<typeof DescribeBackupsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ServerEventSchema = Type.Object(
  {
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the event occurred. ' }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the server on or for which the event occurred. ' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A human-readable informational or status message.' }),
      ]),
    ),
    LogUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The Amazon S3 URL of the event's log file." }),
      ]),
    ),
  },
  {
    ref: 'ServerEvent',
    description:
      'An event that is related to the server, such as the start of maintenance or backup. ',
  },
)

export type ServerEvent = Static<typeof ServerEventSchema>

export const ServerEventsSchema = Type.Array(ServerEventSchema, { ref: 'ServerEvents' })

export type ServerEvents = Static<typeof ServerEventsSchema>

export const DescribeEventsResponseSchema = Type.Object(
  {
    ServerEvents: Type.Optional(
      Type.Intersect([
        ServerEventsSchema,
        Type.Any({
          description: 'Contains the response to a <code>DescribeEvents</code> request. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsResponse' },
)

export type DescribeEventsResponse = Static<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server for which you want to view events.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsRequest' },
)

export type DescribeEventsRequest = Static<typeof DescribeEventsRequestSchema>

export const NodeAssociationStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('FAILED'), Type.Literal('IN_PROGRESS')],
  {
    ref: 'NodeAssociationStatus',
    description:
      '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
  },
)

export type NodeAssociationStatus = Static<typeof NodeAssociationStatusSchema>

export const DescribeNodeAssociationStatusResponseSchema = Type.Object(
  {
    NodeAssociationStatus: Type.Optional(
      Type.Intersect([
        NodeAssociationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
        }),
      ]),
    ),
    EngineAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            'Attributes specific to the node association. In Puppet, the attibute PUPPET_NODE_CERT contains the signed certificate (the result of the CSR). ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNodeAssociationStatusResponse' },
)

export type DescribeNodeAssociationStatusResponse = Static<
  typeof DescribeNodeAssociationStatusResponseSchema
>

export const DescribeNodeAssociationStatusRequestSchema = Type.Object(
  {
    NodeAssociationStatusToken: Type.Intersect([
      NodeAssociationStatusTokenSchema,
      Type.Any({
        description:
          'The token returned in either the AssociateNodeResponse or the DisassociateNodeResponse. ',
      }),
    ]),
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server from which to disassociate the node. ' }),
    ]),
  },
  { ref: 'DescribeNodeAssociationStatusRequest' },
)

export type DescribeNodeAssociationStatusRequest = Static<
  typeof DescribeNodeAssociationStatusRequestSchema
>

export const ServersSchema = Type.Array(ServerSchema, { ref: 'Servers' })

export type Servers = Static<typeof ServersSchema>

export const DescribeServersResponseSchema = Type.Object(
  {
    Servers: Type.Optional(
      Type.Intersect([
        ServersSchema,
        Type.Any({
          description:
            '<p>Contains the response to a <code>DescribeServers</code> request.</p> <p> <i>For Chef Automate servers:</i> If <code>DescribeServersResponse$Servers$EngineAttributes</code> includes CHEF_MAJOR_UPGRADE_AVAILABLE, you can upgrade the Chef Automate server to Chef Automate 2. To be eligible for upgrade, a server running Chef Automate 1 must have had at least one successful maintenance run after November 1, 2019.</p> <p> <i>For Puppet servers:</i> <code>DescribeServersResponse$Servers$EngineAttributes</code> contains the following two responses:</p> <ul> <li> <p> <code>PUPPET_API_CA_CERT</code>, the PEM-encoded CA certificate that is used by the Puppet API over TCP port number 8140. The CA certificate is also used to sign node certificates.</p> </li> <li> <p> <code>PUPPET_API_CRL</code>, a certificate revocation list. The certificate revocation list is for internal maintenance purposes only. For more information about the Puppet certificate revocation list, see <a href="https://puppet.com/docs/puppet/5.5/man/certificate_revocation_list.html">Man Page: puppet certificate_revocation_list</a> in the Puppet documentation.</p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServersResponse' },
)

export type DescribeServersResponse = Static<typeof DescribeServersResponseSchema>

export const DescribeServersRequestSchema = Type.Object(
  {
    ServerName: Type.Optional(
      Type.Intersect([
        ServerNameSchema,
        Type.Any({ description: 'Describes the server with the specified ServerName.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'This is not currently implemented for <code>DescribeServers</code> requests. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeServersRequest' },
)

export type DescribeServersRequest = Static<typeof DescribeServersRequestSchema>

export const DisassociateNodeResponseSchema = Type.Object(
  {
    NodeAssociationStatusToken: Type.Optional(
      Type.Intersect([
        NodeAssociationStatusTokenSchema,
        Type.Any({
          description:
            'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the disassociation request. ',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateNodeResponse' },
)

export type DisassociateNodeResponse = Static<typeof DisassociateNodeResponseSchema>

export const DisassociateNodeRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server from which to disassociate the node. ' }),
    ]),
    NodeName: Type.Intersect([
      NodeNameSchema,
      Type.Any({ description: 'The name of the client node. ' }),
    ]),
    EngineAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            '<p>Engine attributes that are used for disassociating the node. No attributes are required for Puppet. </p> <p class="title"> <b>Attributes required in a DisassociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node was associated. By default only one organization named <code>default</code> can exist. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateNodeRequest' },
)

export type DisassociateNodeRequest = Static<typeof DisassociateNodeRequestSchema>

export const ExportServerEngineAttributeResponseSchema = Type.Object(
  {
    EngineAttribute: Type.Optional(
      Type.Intersect([
        EngineAttributeSchema,
        Type.Any({
          description: 'The requested engine attribute pair with attribute name and value.',
        }),
      ]),
    ),
    ServerName: Type.Optional(
      Type.Intersect([
        ServerNameSchema,
        Type.Any({ description: 'The server name used in the request.' }),
      ]),
    ),
  },
  { ref: 'ExportServerEngineAttributeResponse' },
)

export type ExportServerEngineAttributeResponse = Static<
  typeof ExportServerEngineAttributeResponseSchema
>

export const ExportServerEngineAttributeRequestSchema = Type.Object(
  {
    ExportAttributeName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the export attribute. Currently, the supported export attribute is <code>Userdata</code>. This exports a user data script that includes parameters and values provided in the <code>InputAttributes</code> list.',
      }),
    ]),
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({
        description: 'The name of the server from which you are exporting the attribute.',
      }),
    ]),
    InputAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            '<p>The list of engine attributes. The list type is <code>EngineAttribute</code>. An <code>EngineAttribute</code> list item is a pair that includes an attribute name and its value. For the <code>Userdata</code> ExportAttributeName, the following are supported engine attribute names.</p> <ul> <li> <p> <b>RunList</b> In Chef, a list of roles or recipes that are run in the specified order. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>OrganizationName</b> In Chef, an organization name. AWS OpsWorks for Chef Automate always creates the organization <code>default</code>. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeEnvironment</b> In Chef, a node environment (for example, development, staging, or one-box). In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeClientVersion</b> In Chef, the version of the Chef engine (three numbers separated by dots, such as 13.8.5). If this attribute is empty, OpsWorks for Chef Automate uses the most current version. In Puppet, this parameter is ignored.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ExportServerEngineAttributeRequest' },
)

export type ExportServerEngineAttributeRequest = Static<
  typeof ExportServerEngineAttributeRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags that have been applied to the resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use as the value of <code>NextToken</code> in subsequent calls to the API to show more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AWSOpsWorksCMResourceArnSchema = Type.String({
  ref: 'AWSOpsWorksCMResourceArn',
  pattern: 'arn:aws.*:opsworks-cm:.*:[0-9]{12}:.*',
})

export type AWSOpsWorksCMResourceArn = Static<typeof AWSOpsWorksCMResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AWSOpsWorksCMResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>ListTagsForResource</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RestoreServerResponseSchema = Type.Object(
  { Server: Type.Optional(ServerSchema) },
  { ref: 'RestoreServerResponse' },
)

export type RestoreServerResponse = Static<typeof RestoreServerResponseSchema>

export const RestoreServerRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({ description: ' The ID of the backup that you want to use to restore a server. ' }),
    ]),
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: ' The name of the server that you want to restore. ' }),
    ]),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' The type of instance to restore. Valid values must be specified in the following format: <code>^([cm][34]|t2).*</code> For example, <code>m5.large</code>. Valid values are <code>m5.large</code>, <code>r5.xlarge</code>, and <code>r5.2xlarge</code>. If you do not specify this parameter, RestoreServer uses the instance type from the specified backup. ',
        }),
      ]),
    ),
    KeyPair: Type.Optional(
      Type.Intersect([
        KeyPairSchema,
        Type.Any({
          description:
            ' The name of the key pair to set on the new EC2 instance. This can be helpful if the administrator no longer has the SSH key. ',
        }),
      ]),
    ),
  },
  { ref: 'RestoreServerRequest' },
)

export type RestoreServerRequest = Static<typeof RestoreServerRequestSchema>

export const StartMaintenanceResponseSchema = Type.Object(
  {
    Server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({
          description: 'Contains the response to a <code>StartMaintenance</code> request. ',
        }),
      ]),
    ),
  },
  { ref: 'StartMaintenanceResponse' },
)

export type StartMaintenanceResponse = Static<typeof StartMaintenanceResponseSchema>

export const StartMaintenanceRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server on which to run maintenance. ' }),
    ]),
    EngineAttributes: Type.Optional(
      Type.Intersect([
        EngineAttributesSchema,
        Type.Any({
          description:
            '<p>Engine attributes that are specific to the server on which you want to run maintenance.</p> <p class="title"> <b>Attributes accepted in a StartMaintenance request for Chef</b> </p> <ul> <li> <p> <code>CHEF_MAJOR_UPGRADE</code>: If a Chef Automate server is eligible for upgrade to Chef Automate 2, add this engine attribute to a <code>StartMaintenance</code> request and set the value to <code>true</code> to upgrade the server to Chef Automate 2. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opscm-a2upgrade.html">Upgrade an AWS OpsWorks for Chef Automate Server to Chef Automate 2</a>. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'StartMaintenanceRequest' },
)

export type StartMaintenanceRequest = Static<typeof StartMaintenanceRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AWSOpsWorksCMResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of a resource to which you want to apply tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          '<p>A map that contains tag keys and tag values to attach to AWS OpsWorks-CM servers or backups.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server or backup.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AWSOpsWorksCMResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Number (ARN) of a resource from which you want to remove tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of tags that you want to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateServerResponseSchema = Type.Object(
  {
    Server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({ description: 'Contains the response to a <code>UpdateServer</code> request. ' }),
      ]),
    ),
  },
  { ref: 'UpdateServerResponse' },
)

export type UpdateServerResponse = Static<typeof UpdateServerResponseSchema>

export const UpdateServerRequestSchema = Type.Object(
  {
    DisableAutomatedBackup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Setting DisableAutomatedBackup to <code>true</code> disables automated or scheduled backups. Automated backups are enabled by default. ',
        }),
      ]),
    ),
    BackupRetentionCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Sets the number of automated backups that you want to keep. ' }),
      ]),
    ),
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server to update. ' }),
    ]),
    PreferredMaintenanceWindow: Type.Optional(TimeWindowDefinitionSchema),
    PreferredBackupWindow: Type.Optional(TimeWindowDefinitionSchema),
  },
  { ref: 'UpdateServerRequest' },
)

export type UpdateServerRequest = Static<typeof UpdateServerRequestSchema>

export const UpdateServerEngineAttributesResponseSchema = Type.Object(
  {
    Server: Type.Optional(
      Type.Intersect([
        ServerSchema,
        Type.Any({
          description:
            'Contains the response to an <code>UpdateServerEngineAttributes</code> request. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateServerEngineAttributesResponse' },
)

export type UpdateServerEngineAttributesResponse = Static<
  typeof UpdateServerEngineAttributesResponseSchema
>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  pattern: '[A-Z][A-Z0-9_]*',
  minLength: 1,
  maxLength: 64,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const UpdateServerEngineAttributesRequestSchema = Type.Object(
  {
    ServerName: Type.Intersect([
      ServerNameSchema,
      Type.Any({ description: 'The name of the server to update. ' }),
    ]),
    AttributeName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The name of the engine attribute to update. ' }),
    ]),
    AttributeValue: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value to set for the attribute. ' }),
      ]),
    ),
  },
  { ref: 'UpdateServerEngineAttributesRequest' },
)

export type UpdateServerEngineAttributesRequest = Static<
  typeof UpdateServerEngineAttributesRequestSchema
>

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
