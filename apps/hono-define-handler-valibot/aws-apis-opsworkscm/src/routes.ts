import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NodeAssociationStatusTokenSchema = v.pipe(
  v.string(),
  v.regex(/\(\?s\).*/),
  v.maxCodePoints(10000),
)

export type NodeAssociationStatusToken = v.InferOutput<typeof NodeAssociationStatusTokenSchema>

export const AssociateNodeResponseSchema = v.partial(
  v.object({
    NodeAssociationStatusToken: v.intersect([
      NodeAssociationStatusTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the association request. ',
        ),
      ),
    ]),
  }),
)

export type AssociateNodeResponse = v.InferOutput<typeof AssociateNodeResponseSchema>

export const ServerNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(40),
)

export type ServerName = v.InferOutput<typeof ServerNameSchema>

export const NodeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\-\p{Alnum}_:.]+$/u), v.maxCodePoints(10000)),
  v.description(
    'The node name that is used by <code>chef-client</code> or <code>puppet-agent</code>for a new node. We recommend to use a unique FQDN as hostname. For more information, see the <a href="https://docs.aws.amazon.com/https:/docs.chef.io/nodes.html#about-node-names">Chef</a> or <a href="https://docs.aws.amazon.com/https:/docs.puppet.com/puppet/4.10/man/agent.html">Puppet</a> documentation. ',
  ),
)

export type NodeName = v.InferOutput<typeof NodeNameSchema>

export const EngineAttributeNameSchema = v.pipe(
  v.string(),
  v.regex(/\(\?s\).*/),
  v.maxCodePoints(10000),
)

export type EngineAttributeName = v.InferOutput<typeof EngineAttributeNameSchema>

export const EngineAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/\(\?s\).*/),
  v.maxCodePoints(10000),
)

export type EngineAttributeValue = v.InferOutput<typeof EngineAttributeValueSchema>

export const EngineAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        EngineAttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the engine attribute. ')),
      ]),
      Value: v.intersect([
        EngineAttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the engine attribute. ')),
      ]),
    }),
  ),
  v.description('A name and value pair that is specific to the engine of the server. '),
)

export type EngineAttribute = v.InferOutput<typeof EngineAttributeSchema>

export const EngineAttributesSchema = v.array(EngineAttributeSchema)

export type EngineAttributes = v.InferOutput<typeof EngineAttributesSchema>

export const AssociateNodeRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server with which to associate the node. ')),
  ]),
  NodeName: v.intersect([NodeNameSchema, v.pipe(v.any(), v.description('The name of the node. '))]),
  EngineAttributes: v.intersect([
    EngineAttributesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Engine attributes used for associating the node. </p> <p class="title"> <b>Attributes accepted in a AssociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node is associated. By default only one organization named <code>default</code> can exist. </p> </li> <li> <p> <code>CHEF_NODE_PUBLIC_KEY</code>: A PEM-formatted public key. This key is required for the <code>chef-client</code> agent to access the Chef API. </p> </li> </ul> <p class="title"> <b>Attributes accepted in a AssociateNode request for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_NODE_CSR</code>: A PEM-formatted certificate-signing request (CSR) that is created by the node. </p> </li> </ul>',
      ),
    ),
  ]),
})

export type AssociateNodeRequest = v.InferOutput<typeof AssociateNodeRequestSchema>

export const InvalidStateExceptionSchema = v.any()

export type InvalidStateException = v.InferOutput<typeof InvalidStateExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const StringSchema = v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(10000))

export type String = v.InferOutput<typeof StringSchema>

export const BackupIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9\-\.\:]*/),
  v.maxCodePoints(79),
)

export type BackupId = v.InferOutput<typeof BackupIdSchema>

export const BackupTypeSchema = v.picklist(['AUTOMATED', 'MANUAL'])

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimeWindowDefinitionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^((Mon|Tue|Wed|Thu|Fri|Sat|Sun):)?([0-1][0-9]|2[0-3]):[0-5][0-9]$/),
    v.maxCodePoints(10000),
  ),
  v.description(
    '<p> <code>DDD:HH:MM</code> (weekly start time) or <code>HH:MM</code> (daily start time). </p> <p> Time windows always use coordinated universal time (UTC). Valid strings for day of week (<code>DDD</code>) are: <code>Mon</code>, <code>Tue</code>, <code>Wed</code>, <code>Thr</code>, <code>Fri</code>, <code>Sat</code>, or <code>Sun</code>.</p>',
  ),
)

export type TimeWindowDefinition = v.InferOutput<typeof TimeWindowDefinitionSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const StringsSchema = v.array(StringSchema)

export type Strings = v.InferOutput<typeof StringsSchema>

export const BackupStatusSchema = v.picklist(['IN_PROGRESS', 'OK', 'FAILED', 'DELETING'])

export type BackupStatus = v.InferOutput<typeof BackupStatusSchema>

export const BackupSchema = v.pipe(
  v.partial(
    v.object({
      BackupArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the backup. ')),
      ]),
      BackupId: v.intersect([
        BackupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The generated ID of the backup. Example: <code>myServerName-yyyyMMddHHmmssSSS</code> ',
          ),
        ),
      ]),
      BackupType: v.intersect([
        BackupTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The backup type. Valid values are <code>automated</code> or <code>manual</code>. ',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The time stamp when the backup was created in the database. Example: <code>2016-07-29T13:38:47.520Z</code> ',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A user-provided description for a manual backup. This field is empty for automated backups. ',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The engine type that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      EngineModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The engine model that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The engine version that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      InstanceProfileArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The EC2 instance profile ARN that is obtained from the server when the backup is created. Because this value is stored, you are not required to provide the InstanceProfileArn again if you restore a backup. ',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The instance type that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      KeyPair: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The key pair that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      PreferredBackupWindow: v.intersect([
        TimeWindowDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The preferred backup period that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        TimeWindowDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The preferred maintenance period that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      S3DataSize: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(' This field is deprecated and is no longer used. '),
          v.metadata({ deprecated: true }),
        ),
      ]),
      S3DataUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(' This field is deprecated and is no longer used. '),
          v.metadata({ deprecated: true }),
        ),
      ]),
      S3LogUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(" The Amazon S3 URL of the backup's log file. ")),
      ]),
      SecurityGroupIds: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The security group IDs that are obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      ServerName: v.intersect([
        ServerNameSchema,
        v.pipe(v.any(), v.description(' The name of the server from which the backup was made. ')),
      ]),
      ServiceRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The service role ARN that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      Status: v.intersect([
        BackupStatusSchema,
        v.pipe(v.any(), v.description('The status of a backup while in progress. ')),
      ]),
      StatusDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description(' An informational message about backup status. ')),
      ]),
      SubnetIds: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The subnet IDs that are obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      ToolsVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The version of AWS OpsWorks CM-specific tools that is obtained from the server when the backup is created. ',
          ),
        ),
      ]),
      UserArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The IAM user ARN of the requester for manual backups. This field is empty for automated backups. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a single backup. '),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const CreateBackupResponseSchema = v.partial(
  v.object({
    Backup: v.intersect([
      BackupSchema,
      v.pipe(v.any(), v.description('Backup created by request.')),
    ]),
  }),
)

export type CreateBackupResponse = v.InferOutput<typeof CreateBackupResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional tag value, such as <code>Production</code> or <code>test-owcm-server</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        ),
      ),
    ]),
  }),
  v.description(
    'A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server. Leading and trailing white spaces are trimmed from both the key and value. A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateBackupRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server that you want to back up. ')),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description(' A user-defined description of the backup. ')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks-CM server backup.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateBackupRequest = v.InferOutput<typeof CreateBackupRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CustomDomainSchema = v.pipe(
  v.string(),
  v.regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/),
  v.maxCodePoints(253),
)

export type CustomDomain = v.InferOutput<typeof CustomDomainSchema>

export const MaintenanceStatusSchema = v.picklist(['SUCCESS', 'FAILED'])

export type MaintenanceStatus = v.InferOutput<typeof MaintenanceStatusSchema>

export const ServerStatusSchema = v.picklist([
  'BACKING_UP',
  'CONNECTION_LOST',
  'CREATING',
  'DELETING',
  'MODIFYING',
  'FAILED',
  'HEALTHY',
  'RUNNING',
  'RESTORING',
  'SETUP',
  'UNDER_MAINTENANCE',
  'UNHEALTHY',
  'TERMINATED',
])

export type ServerStatus = v.InferOutput<typeof ServerStatusSchema>

export const ServerSchema = v.pipe(
  v.partial(
    v.object({
      AssociatePublicIpAddress: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Associate a public IP address with a server that you are launching. '),
        ),
      ]),
      BackupRetentionCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of automated backups to keep. ')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the server. ')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp of server creation. Example <code>2016-07-29T13:38:47.520Z</code> ',
          ),
        ),
      ]),
      CloudFormationStackArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the CloudFormation stack that was used to create the server. '),
        ),
      ]),
      CustomDomain: v.intersect([
        CustomDomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified.',
          ),
        ),
      ]),
      DisableAutomatedBackup: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Disables automated backups. The number of stored backups is dependent on the value of PreferredBackupCount. ',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A DNS name that can be used to access the engine. Example: <code>myserver-asdfghjkl.us-east-1.opsworks.io</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified. ',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine type of the server. Valid values in this release include <code>ChefAutomate</code> and <code>Puppet</code>. ',
          ),
        ),
      ]),
      EngineModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
          ),
        ),
      ]),
      EngineAttributes: v.intersect([
        EngineAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The response of a createServer() request returns the master credential to access the server in EngineAttributes. These credentials are not stored by AWS OpsWorks CM; they are returned only as part of the result of createServer(). </p> <p class="title"> <b>Attributes returned in a createServer response for Chef</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA private key that is generated by AWS OpsWorks for Chef Automate. This private key is required to access the Chef API.</p> </li> <li> <p> <code>CHEF_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Chef starter kit, which includes a README, a configuration file, and the required RSA private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents. From this directory, you can run Knife commands.</p> </li> </ul> <p class="title"> <b>Attributes returned in a createServer response for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Puppet starter kit, including a README and a required private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents.</p> </li> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: An administrator password that you can use to sign in to the Puppet Enterprise console after the server is online.</p> </li> </ul>',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version of the server. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, specify either <code>2019</code> or <code>2017</code>. ',
          ),
        ),
      ]),
      InstanceProfileArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The instance profile ARN of the server. ')),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The instance type for the server, as specified in the CloudFormation stack. This might not be the same instance type that is shown in the EC2 console. ',
          ),
        ),
      ]),
      KeyPair: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key pair associated with the server. ')),
      ]),
      MaintenanceStatus: v.intersect([
        MaintenanceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the most recent server maintenance run. Shows <code>SUCCESS</code> or <code>FAILED</code>. ',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        TimeWindowDefinitionSchema,
        v.pipe(
          v.any(),
          v.description('The preferred maintenance period specified for the server. '),
        ),
      ]),
      PreferredBackupWindow: v.intersect([
        TimeWindowDefinitionSchema,
        v.pipe(v.any(), v.description('The preferred backup period specified for the server. ')),
      ]),
      SecurityGroupIds: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The security group IDs for the server, as specified in the CloudFormation stack. These might not be the same security groups that are shown in the EC2 console. ',
          ),
        ),
      ]),
      ServiceRoleArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The service role ARN used to create the server. ')),
      ]),
      Status: v.intersect([
        ServerStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            " The server's status. This field displays the states of actions in progress, such as creating, running, or backing up the server, as well as the server's health state. ",
          ),
        ),
      ]),
      StatusReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Depending on the server status, this field has either a human-readable message (such as a create or backup error), or an escaped block of JSON (used for health check results). ',
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        StringsSchema,
        v.pipe(v.any(), v.description(' The subnet IDs specified in a CreateServer request. ')),
      ]),
      ServerArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the server. ')),
      ]),
    }),
  ),
  v.description('Describes a configuration management server. '),
)

export type Server = v.InferOutput<typeof ServerSchema>

export const CreateServerResponseSchema = v.partial(
  v.object({
    Server: v.intersect([
      ServerSchema,
      v.pipe(v.any(), v.description('The server that is created by the request. ')),
    ]),
  }),
)

export type CreateServerResponse = v.InferOutput<typeof CreateServerResponseSchema>

export const CustomCertificateSchema = v.pipe(
  v.string(),
  v.regex(/\(\?s\)\s*-----BEGIN CERTIFICATE-----.\+-----END CERTIFICATE-----\s*/),
  v.maxCodePoints(2097152),
)

export type CustomCertificate = v.InferOutput<typeof CustomCertificateSchema>

export const CustomPrivateKeySchema = v.pipe(
  v.string(),
  v.regex(
    /\(\?ms\)\s*^-----BEGIN \(\?-s:.*\)PRIVATE KEY-----$.*\?^-----END \(\?-s:.*\)PRIVATE KEY-----$\s*/,
  ),
  v.maxCodePoints(4096),
)

export type CustomPrivateKey = v.InferOutput<typeof CustomPrivateKeySchema>

export const BackupRetentionCountDefinitionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type BackupRetentionCountDefinition = v.InferOutput<
  typeof BackupRetentionCountDefinitionSchema
>

export const InstanceProfileArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::[0-9]{12}:instance-profile\/.*/),
  v.maxCodePoints(10000),
)

export type InstanceProfileArn = v.InferOutput<typeof InstanceProfileArnSchema>

export const KeyPairSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(10000))

export type KeyPair = v.InferOutput<typeof KeyPairSchema>

export const ServiceRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:iam::[0-9]{12}:role\/.*/),
  v.maxCodePoints(10000),
)

export type ServiceRoleArn = v.InferOutput<typeof ServiceRoleArnSchema>

export const CreateServerRequestSchema = v.object({
  AssociatePublicIpAddress: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Associate a public IP address with a server that you are launching. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        ),
      ),
    ]),
  ),
  CustomDomain: v.optional(
    v.intersect([
      CustomDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. To access the server, create a CNAME DNS record in your preferred DNS service that points the custom domain to the endpoint that is generated when the server is created (the value of the CreateServer Endpoint attribute). You cannot access the server by using the generated <code>Endpoint</code> value if the server is using a custom domain. If you specify a custom domain, you must also specify values for <code>CustomCertificate</code> and <code>CustomPrivateKey</code>.',
        ),
      ),
    ]),
  ),
  CustomCertificate: v.optional(
    v.intersect([
      CustomCertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A PEM-formatted HTTPS certificate. The value can be be a single, self-signed certificate, or a certificate chain. If you specify a custom certificate, you must also specify values for <code>CustomDomain</code> and <code>CustomPrivateKey</code>. The following are requirements for the <code>CustomCertificate</code> value:</p> <ul> <li> <p>You can provide either a self-signed, custom certificate, or the full certificate chain.</p> </li> <li> <p>The certificate must be a valid X509 certificate, or a certificate chain in PEM format.</p> </li> <li> <p>The certificate must be valid at the time of upload. A certificate can't be used before its validity period begins (the certificate's <code>NotBefore</code> date), or after it expires (the certificate's <code>NotAfter</code> date).</p> </li> <li> <p>The certificate’s common name or subject alternative names (SANs), if present, must match the value of <code>CustomDomain</code>.</p> </li> <li> <p>The certificate must match the value of <code>CustomPrivateKey</code>.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  CustomPrivateKey: v.optional(
    v.intersect([
      CustomPrivateKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A private key in PEM format for connecting to the server by using HTTPS. The private key must not be encrypted; it cannot be protected by a password or passphrase. If you specify a custom private key, you must also specify values for <code>CustomDomain</code> and <code>CustomCertificate</code>.',
        ),
      ),
    ]),
  ),
  DisableAutomatedBackup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Enable or disable scheduled backups. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
        ),
      ),
    ]),
  ),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The configuration management engine to use. Valid values include <code>ChefAutomate</code> and <code>Puppet</code>. ',
      ),
    ),
  ]),
  EngineModel: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The major release version of the engine that you want to use. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, valid values are <code>2019</code> or <code>2017</code>. ',
        ),
      ),
    ]),
  ),
  EngineAttributes: v.optional(
    v.intersect([
      EngineAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional engine attributes on a specified server. </p> <p class="title"> <b>Attributes accepted in a Chef createServer request:</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA public key. The corresponding private key is required to access the Chef API. When no CHEF_AUTOMATE_PIVOTAL_KEY is set, a private key is generated and returned in the response. </p> </li> <li> <p> <code>CHEF_AUTOMATE_ADMIN_PASSWORD</code>: The password for the administrative user in the Chef Automate web-based dashboard. The password length is a minimum of eight characters, and a maximum of 32. The password can contain letters, numbers, and special characters (!/@#$%^&amp;+=_). The password must contain at least one lower case letter, one upper case letter, one number, and one special character. When no CHEF_AUTOMATE_ADMIN_PASSWORD is set, one is generated and returned in the response.</p> </li> </ul> <p class="title"> <b>Attributes accepted in a Puppet createServer request:</b> </p> <ul> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: To work with the Puppet Enterprise console, a password must use ASCII characters.</p> </li> <li> <p> <code>PUPPET_R10K_REMOTE</code>: The r10k remote is the URL of your control repository (for example, ssh://git@your.git-repo.com:user/control-repo.git). Specifying an r10k remote opens TCP port 8170.</p> </li> <li> <p> <code>PUPPET_R10K_PRIVATE_KEY</code>: If you are using a private Git repository, add PUPPET_R10K_PRIVATE_KEY to specify a PEM-encoded private SSH key.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  BackupRetentionCount: v.optional(
    v.intersect([
      BackupRetentionCountDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The number of automated backups that you want to keep. Whenever a new backup is created, AWS OpsWorks CM deletes the oldest backups if this number is exceeded. The default value is <code>1</code>. ',
        ),
      ),
    ]),
  ),
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the server. The server name must be unique within your AWS account, within each region. Server names must start with a letter; then letters, numbers, or hyphens (-) are allowed, up to a maximum of 40 characters. ',
      ),
    ),
  ]),
  InstanceProfileArn: v.intersect([
    InstanceProfileArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The ARN of the instance profile that your Amazon EC2 instances use. Although the AWS OpsWorks console typically creates the instance profile for you, if you are using API commands instead, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the instance profile you need. ',
      ),
    ),
  ]),
  InstanceType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(' The Amazon EC2 instance type to use. For example, <code>m5.large</code>. '),
    ),
  ]),
  KeyPair: v.optional(
    v.intersect([
      KeyPairSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon EC2 key pair to set for the instance. This parameter is optional; if desired, you may specify this parameter to connect to your instances by using SSH. ',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      TimeWindowDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The start time for a one-hour period each week during which AWS OpsWorks CM performs maintenance on the instance. Valid values must be specified in the following format: <code>DDD:HH:MM</code>. <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random one-hour period on Tuesday, Wednesday, or Friday. See <code>TimeWindowDefinition</code> for more information. </p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.) </p>',
        ),
      ),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      TimeWindowDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The start time for a one-hour period during which AWS OpsWorks CM backs up application-level data on your server if automated backups are enabled. Valid values must be specified in one of the following formats: </p> <ul> <li> <p> <code>HH:MM</code> for daily backups</p> </li> <li> <p> <code>DDD:HH:MM</code> for weekly backups</p> </li> </ul> <p> <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random, daily start time.</p> <p> <b>Example:</b> <code>08:00</code>, which represents a daily start time of 08:00 UTC.</p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.)</p>',
        ),
      ),
    ]),
  ),
  SecurityGroupIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A list of security group IDs to attach to the Amazon EC2 instance. If you add this parameter, the specified security groups must be within the VPC that is specified by <code>SubnetIds</code>. </p> <p> If you do not specify this parameter, AWS OpsWorks CM creates one new security group that uses TCP ports 22 and 443, open to 0.0.0.0/0 (everyone). </p>',
        ),
      ),
    ]),
  ),
  ServiceRoleArn: v.intersect([
    ServiceRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The service role that the AWS OpsWorks CM service backend uses to work with your account. Although the AWS OpsWorks management console typically creates the service role for you, if you are using the AWS CLI or API commands, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the service role and instance profile that you need. ',
      ),
    ),
  ]),
  SubnetIds: v.optional(
    v.intersect([
      StringsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The IDs of subnets in which to launch the server EC2 instance. </p> <p> Amazon EC2-Classic customers: This field is required. All servers must run within a VPC. The VPC must have "Auto Assign Public IP" enabled. </p> <p> EC2-VPC customers: This field is optional. If you do not specify subnet IDs, your EC2 instances are created in a default subnet that is selected by Amazon EC2. If you specify subnet IDs, the VPC must have "Auto Assign Public IP" enabled. </p> <p>For more information about supported Amazon EC2 platforms, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  BackupId: v.optional(
    v.intersect([
      BackupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If you specify this field, AWS OpsWorks CM creates the server by using the backup represented by BackupId. ',
        ),
      ),
    ]),
  ),
})

export type CreateServerRequest = v.InferOutput<typeof CreateServerRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const DeleteBackupResponseSchema = v.partial(v.object({}))

export type DeleteBackupResponse = v.InferOutput<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = v.object({
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the backup to delete. Run the DescribeBackups command to get a list of backup IDs. Backup IDs are in the format <code>ServerName-yyyyMMddHHmmssSSS</code>. ',
      ),
    ),
  ]),
})

export type DeleteBackupRequest = v.InferOutput<typeof DeleteBackupRequestSchema>

export const DeleteServerResponseSchema = v.partial(v.object({}))

export type DeleteServerResponse = v.InferOutput<typeof DeleteServerResponseSchema>

export const DeleteServerRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The ID of the server to delete.')),
  ]),
})

export type DeleteServerRequest = v.InferOutput<typeof DeleteServerRequestSchema>

export const AccountAttributeSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The attribute name. The following are supported attribute names. </p> <ul> <li> <p> <i>ServerLimit:</i> The number of current servers/maximum number of servers allowed. By default, you can have a maximum of 10 servers. </p> </li> <li> <p> <i>ManualBackupLimit:</i> The number of current manual backups/maximum number of backups allowed. By default, you can have a maximum of 50 manual backups saved. </p> </li> </ul>',
          ),
        ),
      ]),
      Maximum: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description(' The maximum allowed value. ')),
      ]),
      Used: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The current usage, such as the current number of servers that are associated with the account. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Stores account attributes. '),
)

export type AccountAttribute = v.InferOutput<typeof AccountAttributeSchema>

export const AccountAttributesSchema = v.pipe(
  v.array(AccountAttributeSchema),
  v.description(' A list of individual account attributes. '),
)

export type AccountAttributes = v.InferOutput<typeof AccountAttributesSchema>

export const DescribeAccountAttributesResponseSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AccountAttributesSchema,
      v.pipe(v.any(), v.description(' The attributes that are currently set for the account. ')),
    ]),
  }),
)

export type DescribeAccountAttributesResponse = v.InferOutput<
  typeof DescribeAccountAttributesResponseSchema
>

export const DescribeAccountAttributesRequestSchema = v.partial(v.object({}))

export type DescribeAccountAttributesRequest = v.InferOutput<
  typeof DescribeAccountAttributesRequestSchema
>

export const BackupsSchema = v.array(BackupSchema)

export type Backups = v.InferOutput<typeof BackupsSchema>

export const DescribeBackupsResponseSchema = v.partial(
  v.object({
    Backups: v.intersect([
      BackupsSchema,
      v.pipe(
        v.any(),
        v.description('Contains the response to a <code>DescribeBackups</code> request. '),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeBackups</code> requests.',
        ),
      ),
    ]),
  }),
)

export type DescribeBackupsResponse = v.InferOutput<typeof DescribeBackupsResponseSchema>

export const NextTokenSchema = v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(10000))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = v.partial(
  v.object({
    BackupId: v.intersect([
      BackupIdSchema,
      v.pipe(v.any(), v.description('Describes a single backup. ')),
    ]),
    ServerName: v.intersect([
      ServerNameSchema,
      v.pipe(
        v.any(),
        v.description('Returns backups for the server with the specified ServerName. '),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeBackups</code> requests.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeBackups</code> requests.',
        ),
      ),
    ]),
  }),
)

export type DescribeBackupsRequest = v.InferOutput<typeof DescribeBackupsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ServerEventSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the event occurred. ')),
      ]),
      ServerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the server on or for which the event occurred. '),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A human-readable informational or status message.')),
      ]),
      LogUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The Amazon S3 URL of the event's log file.")),
      ]),
    }),
  ),
  v.description(
    'An event that is related to the server, such as the start of maintenance or backup. ',
  ),
)

export type ServerEvent = v.InferOutput<typeof ServerEventSchema>

export const ServerEventsSchema = v.array(ServerEventSchema)

export type ServerEvents = v.InferOutput<typeof ServerEventsSchema>

export const DescribeEventsResponseSchema = v.partial(
  v.object({
    ServerEvents: v.intersect([
      ServerEventsSchema,
      v.pipe(
        v.any(),
        v.description('Contains the response to a <code>DescribeEvents</code> request. '),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        ),
      ),
    ]),
  }),
)

export type DescribeEventsResponse = v.InferOutput<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server for which you want to view events.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results. ',
        ),
      ),
    ]),
  ),
})

export type DescribeEventsRequest = v.InferOutput<typeof DescribeEventsRequestSchema>

export const NodeAssociationStatusSchema = v.pipe(
  v.picklist(['SUCCESS', 'FAILED', 'IN_PROGRESS']),
  v.description(
    '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
  ),
)

export type NodeAssociationStatus = v.InferOutput<typeof NodeAssociationStatusSchema>

export const DescribeNodeAssociationStatusResponseSchema = v.partial(
  v.object({
    NodeAssociationStatus: v.intersect([
      NodeAssociationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
        ),
      ),
    ]),
    EngineAttributes: v.intersect([
      EngineAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Attributes specific to the node association. In Puppet, the attibute PUPPET_NODE_CERT contains the signed certificate (the result of the CSR). ',
        ),
      ),
    ]),
  }),
)

export type DescribeNodeAssociationStatusResponse = v.InferOutput<
  typeof DescribeNodeAssociationStatusResponseSchema
>

export const DescribeNodeAssociationStatusRequestSchema = v.object({
  NodeAssociationStatusToken: v.intersect([
    NodeAssociationStatusTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'The token returned in either the AssociateNodeResponse or the DisassociateNodeResponse. ',
      ),
    ),
  ]),
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server from which to disassociate the node. ')),
  ]),
})

export type DescribeNodeAssociationStatusRequest = v.InferOutput<
  typeof DescribeNodeAssociationStatusRequestSchema
>

export const ServersSchema = v.array(ServerSchema)

export type Servers = v.InferOutput<typeof ServersSchema>

export const DescribeServersResponseSchema = v.partial(
  v.object({
    Servers: v.intersect([
      ServersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the response to a <code>DescribeServers</code> request.</p> <p> <i>For Chef Automate servers:</i> If <code>DescribeServersResponse$Servers$EngineAttributes</code> includes CHEF_MAJOR_UPGRADE_AVAILABLE, you can upgrade the Chef Automate server to Chef Automate 2. To be eligible for upgrade, a server running Chef Automate 1 must have had at least one successful maintenance run after November 1, 2019.</p> <p> <i>For Puppet servers:</i> <code>DescribeServersResponse$Servers$EngineAttributes</code> contains the following two responses:</p> <ul> <li> <p> <code>PUPPET_API_CA_CERT</code>, the PEM-encoded CA certificate that is used by the Puppet API over TCP port number 8140. The CA certificate is also used to sign node certificates.</p> </li> <li> <p> <code>PUPPET_API_CRL</code>, a certificate revocation list. The certificate revocation list is for internal maintenance purposes only. For more information about the Puppet certificate revocation list, see <a href="https://puppet.com/docs/puppet/5.5/man/certificate_revocation_list.html">Man Page: puppet certificate_revocation_list</a> in the Puppet documentation.</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeServers</code> requests. ',
        ),
      ),
    ]),
  }),
)

export type DescribeServersResponse = v.InferOutput<typeof DescribeServersResponseSchema>

export const DescribeServersRequestSchema = v.partial(
  v.object({
    ServerName: v.intersect([
      ServerNameSchema,
      v.pipe(v.any(), v.description('Describes the server with the specified ServerName.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeServers</code> requests. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is not currently implemented for <code>DescribeServers</code> requests. ',
        ),
      ),
    ]),
  }),
)

export type DescribeServersRequest = v.InferOutput<typeof DescribeServersRequestSchema>

export const DisassociateNodeResponseSchema = v.partial(
  v.object({
    NodeAssociationStatusToken: v.intersect([
      NodeAssociationStatusTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the disassociation request. ',
        ),
      ),
    ]),
  }),
)

export type DisassociateNodeResponse = v.InferOutput<typeof DisassociateNodeResponseSchema>

export const DisassociateNodeRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server from which to disassociate the node. ')),
  ]),
  NodeName: v.intersect([
    NodeNameSchema,
    v.pipe(v.any(), v.description('The name of the client node. ')),
  ]),
  EngineAttributes: v.optional(
    v.intersect([
      EngineAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Engine attributes that are used for disassociating the node. No attributes are required for Puppet. </p> <p class="title"> <b>Attributes required in a DisassociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node was associated. By default only one organization named <code>default</code> can exist. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DisassociateNodeRequest = v.InferOutput<typeof DisassociateNodeRequestSchema>

export const ExportServerEngineAttributeResponseSchema = v.partial(
  v.object({
    EngineAttribute: v.intersect([
      EngineAttributeSchema,
      v.pipe(
        v.any(),
        v.description('The requested engine attribute pair with attribute name and value.'),
      ),
    ]),
    ServerName: v.intersect([
      ServerNameSchema,
      v.pipe(v.any(), v.description('The server name used in the request.')),
    ]),
  }),
)

export type ExportServerEngineAttributeResponse = v.InferOutput<
  typeof ExportServerEngineAttributeResponseSchema
>

export const ExportServerEngineAttributeRequestSchema = v.object({
  ExportAttributeName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the export attribute. Currently, the supported export attribute is <code>Userdata</code>. This exports a user data script that includes parameters and values provided in the <code>InputAttributes</code> list.',
      ),
    ),
  ]),
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the server from which you are exporting the attribute.'),
    ),
  ]),
  InputAttributes: v.optional(
    v.intersect([
      EngineAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of engine attributes. The list type is <code>EngineAttribute</code>. An <code>EngineAttribute</code> list item is a pair that includes an attribute name and its value. For the <code>Userdata</code> ExportAttributeName, the following are supported engine attribute names.</p> <ul> <li> <p> <b>RunList</b> In Chef, a list of roles or recipes that are run in the specified order. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>OrganizationName</b> In Chef, an organization name. AWS OpsWorks for Chef Automate always creates the organization <code>default</code>. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeEnvironment</b> In Chef, a node environment (for example, development, staging, or one-box). In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeClientVersion</b> In Chef, the version of the Chef engine (three numbers separated by dots, such as 13.8.5). If this attribute is empty, OpsWorks for Chef Automate uses the most current version. In Puppet, this parameter is ignored.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ExportServerEngineAttributeRequest = v.InferOutput<
  typeof ExportServerEngineAttributeRequestSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags that have been applied to the resource.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use as the value of <code>NextToken</code> in subsequent calls to the API to show more results.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AWSOpsWorksCMResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws.*:opsworks-cm:.*:[0-9]{12}:.*/),
)

export type AWSOpsWorksCMResourceArn = v.InferOutput<typeof AWSOpsWorksCMResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AWSOpsWorksCMResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>ListTagsForResource</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RestoreServerResponseSchema = v.partial(v.object({ Server: ServerSchema }))

export type RestoreServerResponse = v.InferOutput<typeof RestoreServerResponseSchema>

export const RestoreServerRequestSchema = v.object({
  BackupId: v.intersect([
    BackupIdSchema,
    v.pipe(
      v.any(),
      v.description(' The ID of the backup that you want to use to restore a server. '),
    ),
  ]),
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description(' The name of the server that you want to restore. ')),
  ]),
  InstanceType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The type of instance to restore. Valid values must be specified in the following format: <code>^([cm][34]|t2).*</code> For example, <code>m5.large</code>. Valid values are <code>m5.large</code>, <code>r5.xlarge</code>, and <code>r5.2xlarge</code>. If you do not specify this parameter, RestoreServer uses the instance type from the specified backup. ',
        ),
      ),
    ]),
  ),
  KeyPair: v.optional(
    v.intersect([
      KeyPairSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the key pair to set on the new EC2 instance. This can be helpful if the administrator no longer has the SSH key. ',
        ),
      ),
    ]),
  ),
})

export type RestoreServerRequest = v.InferOutput<typeof RestoreServerRequestSchema>

export const StartMaintenanceResponseSchema = v.partial(
  v.object({
    Server: v.intersect([
      ServerSchema,
      v.pipe(
        v.any(),
        v.description('Contains the response to a <code>StartMaintenance</code> request. '),
      ),
    ]),
  }),
)

export type StartMaintenanceResponse = v.InferOutput<typeof StartMaintenanceResponseSchema>

export const StartMaintenanceRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server on which to run maintenance. ')),
  ]),
  EngineAttributes: v.optional(
    v.intersect([
      EngineAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Engine attributes that are specific to the server on which you want to run maintenance.</p> <p class="title"> <b>Attributes accepted in a StartMaintenance request for Chef</b> </p> <ul> <li> <p> <code>CHEF_MAJOR_UPGRADE</code>: If a Chef Automate server is eligible for upgrade to Chef Automate 2, add this engine attribute to a <code>StartMaintenance</code> request and set the value to <code>true</code> to upgrade the server to Chef Automate 2. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opscm-a2upgrade.html">Upgrade an AWS OpsWorks for Chef Automate Server to Chef Automate 2</a>. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type StartMaintenanceRequest = v.InferOutput<typeof StartMaintenanceRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AWSOpsWorksCMResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of a resource to which you want to apply tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A map that contains tag keys and tag values to attach to AWS OpsWorks-CM servers or backups.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server or backup.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AWSOpsWorksCMResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Number (ARN) of a resource from which you want to remove tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The keys of tags that you want to remove.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateServerResponseSchema = v.partial(
  v.object({
    Server: v.intersect([
      ServerSchema,
      v.pipe(
        v.any(),
        v.description('Contains the response to a <code>UpdateServer</code> request. '),
      ),
    ]),
  }),
)

export type UpdateServerResponse = v.InferOutput<typeof UpdateServerResponseSchema>

export const UpdateServerRequestSchema = v.object({
  DisableAutomatedBackup: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Setting DisableAutomatedBackup to <code>true</code> disables automated or scheduled backups. Automated backups are enabled by default. ',
        ),
      ),
    ]),
  ),
  BackupRetentionCount: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('Sets the number of automated backups that you want to keep. '),
      ),
    ]),
  ),
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server to update. ')),
  ]),
  PreferredMaintenanceWindow: v.optional(TimeWindowDefinitionSchema),
  PreferredBackupWindow: v.optional(TimeWindowDefinitionSchema),
})

export type UpdateServerRequest = v.InferOutput<typeof UpdateServerRequestSchema>

export const UpdateServerEngineAttributesResponseSchema = v.partial(
  v.object({
    Server: v.intersect([
      ServerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the response to an <code>UpdateServerEngineAttributes</code> request. ',
        ),
      ),
    ]),
  }),
)

export type UpdateServerEngineAttributesResponse = v.InferOutput<
  typeof UpdateServerEngineAttributesResponseSchema
>

export const AttributeNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Z][A-Z0-9_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(10000))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const UpdateServerEngineAttributesRequestSchema = v.object({
  ServerName: v.intersect([
    ServerNameSchema,
    v.pipe(v.any(), v.description('The name of the server to update. ')),
  ]),
  AttributeName: v.intersect([
    AttributeNameSchema,
    v.pipe(v.any(), v.description('The name of the engine attribute to update. ')),
  ]),
  AttributeValue: v.optional(
    v.intersect([
      AttributeValueSchema,
      v.pipe(v.any(), v.description('The value to set for the attribute. ')),
    ]),
  ),
})

export type UpdateServerEngineAttributesRequest = v.InferOutput<
  typeof UpdateServerEngineAttributesRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetOpsWorksCMV20161101AssociateNodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.AssociateNode'),
  }),
  json: AssociateNodeRequestSchema,
  response: AssociateNodeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101CreateBackupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.CreateBackup'),
  }),
  json: CreateBackupRequestSchema,
  response: CreateBackupResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101CreateServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.CreateServer'),
  }),
  json: CreateServerRequestSchema,
  response: CreateServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DeleteBackupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DeleteBackup'),
  }),
  json: DeleteBackupRequestSchema,
  response: DeleteBackupResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DeleteServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DeleteServer'),
  }),
  json: DeleteServerRequestSchema,
  response: DeleteServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DescribeAccountAttributes'),
  }),
  json: DescribeAccountAttributesRequestSchema,
  response: DescribeAccountAttributesResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeBackupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DescribeBackups'),
  }),
  json: DescribeBackupsRequestSchema,
  response: DescribeBackupsResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeEventsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DescribeEvents'),
  }),
  json: DescribeEventsRequestSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'),
  }),
  json: DescribeNodeAssociationStatusRequestSchema,
  response: DescribeNodeAssociationStatusResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DescribeServersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DescribeServers'),
  }),
  json: DescribeServersRequestSchema,
  response: DescribeServersResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101DisassociateNodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.DisassociateNode'),
  }),
  json: DisassociateNodeRequestSchema,
  response: DisassociateNodeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'),
  }),
  json: ExportServerEngineAttributeRequestSchema,
  response: ExportServerEngineAttributeResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101ListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101RestoreServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.RestoreServer'),
  }),
  json: RestoreServerRequestSchema,
  response: RestoreServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101StartMaintenanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.StartMaintenance'),
  }),
  json: StartMaintenanceRequestSchema,
  response: StartMaintenanceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.UpdateServer'),
  }),
  json: UpdateServerRequestSchema,
  response: UpdateServerResponseSchema,
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'),
  }),
  json: UpdateServerEngineAttributesRequestSchema,
  response: UpdateServerEngineAttributesResponseSchema,
})
