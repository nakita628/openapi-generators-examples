import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NodeAssociationStatusTokenSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type NodeAssociationStatusToken = typeof NodeAssociationStatusTokenSchema.infer

export const AssociateNodeResponseSchema = type({
  'NodeAssociationStatusToken?': type(NodeAssociationStatusTokenSchema).and(
    type('unknown').describe(
      'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the association request. ',
    ),
  ),
})

export type AssociateNodeResponse = typeof AssociateNodeResponseSchema.infer

export const ServerNameSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type ServerName = typeof ServerNameSchema.infer

export const NodeNameSchema = type('string')
  .and(/^[\-\p{Alnum}_:.]+$/u)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe(
    'The node name that is used by <code>chef-client</code> or <code>puppet-agent</code>for a new node. We recommend to use a unique FQDN as hostname. For more information, see the <a href="https://docs.aws.amazon.com/https:/docs.chef.io/nodes.html#about-node-names">Chef</a> or <a href="https://docs.aws.amazon.com/https:/docs.puppet.com/puppet/4.10/man/agent.html">Puppet</a> documentation. ',
  )

export type NodeName = typeof NodeNameSchema.infer

export const EngineAttributeNameSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type EngineAttributeName = typeof EngineAttributeNameSchema.infer

export const EngineAttributeValueSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type EngineAttributeValue = typeof EngineAttributeValueSchema.infer

export const EngineAttributeSchema = type({
  'Name?': type(EngineAttributeNameSchema).and(
    type('unknown').describe('The name of the engine attribute. '),
  ),
  'Value?': type(EngineAttributeValueSchema).and(
    type('unknown').describe('The value of the engine attribute. '),
  ),
}).describe('A name and value pair that is specific to the engine of the server. ')

export type EngineAttribute = typeof EngineAttributeSchema.infer

export const EngineAttributesSchema = type(EngineAttributeSchema).array()

export type EngineAttributes = typeof EngineAttributesSchema.infer

export const AssociateNodeRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server with which to associate the node. '),
  ),
  NodeName: type(NodeNameSchema).and(type('unknown').describe('The name of the node. ')),
  EngineAttributes: type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>Engine attributes used for associating the node. </p> <p class="title"> <b>Attributes accepted in a AssociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node is associated. By default only one organization named <code>default</code> can exist. </p> </li> <li> <p> <code>CHEF_NODE_PUBLIC_KEY</code>: A PEM-formatted public key. This key is required for the <code>chef-client</code> agent to access the Chef API. </p> </li> </ul> <p class="title"> <b>Attributes accepted in a AssociateNode request for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_NODE_CSR</code>: A PEM-formatted certificate-signing request (CSR) that is created by the node. </p> </li> </ul>',
    ),
  ),
})

export type AssociateNodeRequest = typeof AssociateNodeRequestSchema.infer

export const InvalidStateExceptionSchema = type('unknown')

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const StringSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type String = typeof StringSchema.infer

export const BackupIdSchema = type('string')
  .and(/[a-zA-Z][a-zA-Z0-9\-\.\:]*/)
  .narrow((data, ctx) => [...data].length <= 79 || ctx.mustBe('at most 79 characters'))

export type BackupId = typeof BackupIdSchema.infer

export const BackupTypeSchema = type("'AUTOMATED' | 'MANUAL'")

export type BackupType = typeof BackupTypeSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimeWindowDefinitionSchema = type('string')
  .and(/^((Mon|Tue|Wed|Thu|Fri|Sat|Sun):)?([0-1][0-9]|2[0-3]):[0-5][0-9]$/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe(
    '<p> <code>DDD:HH:MM</code> (weekly start time) or <code>HH:MM</code> (daily start time). </p> <p> Time windows always use coordinated universal time (UTC). Valid strings for day of week (<code>DDD</code>) are: <code>Mon</code>, <code>Tue</code>, <code>Wed</code>, <code>Thr</code>, <code>Fri</code>, <code>Sat</code>, or <code>Sun</code>.</p>',
  )

export type TimeWindowDefinition = typeof TimeWindowDefinitionSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const StringsSchema = type(StringSchema).array()

export type Strings = typeof StringsSchema.infer

export const BackupStatusSchema = type("'IN_PROGRESS' | 'OK' | 'FAILED' | 'DELETING'")

export type BackupStatus = typeof BackupStatusSchema.infer

export const BackupSchema = type({
  'BackupArn?': type(StringSchema).and(type('unknown').describe('The ARN of the backup. ')),
  'BackupId?': type(BackupIdSchema).and(
    type('unknown').describe(
      ' The generated ID of the backup. Example: <code>myServerName-yyyyMMddHHmmssSSS</code> ',
    ),
  ),
  'BackupType?': type(BackupTypeSchema).and(
    type('unknown').describe(
      ' The backup type. Valid values are <code>automated</code> or <code>manual</code>. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time stamp when the backup was created in the database. Example: <code>2016-07-29T13:38:47.520Z</code> ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      ' A user-provided description for a manual backup. This field is empty for automated backups. ',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      ' The engine type that is obtained from the server when the backup is created. ',
    ),
  ),
  'EngineModel?': type(StringSchema).and(
    type('unknown').describe(
      ' The engine model that is obtained from the server when the backup is created. ',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      ' The engine version that is obtained from the server when the backup is created. ',
    ),
  ),
  'InstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The EC2 instance profile ARN that is obtained from the server when the backup is created. Because this value is stored, you are not required to provide the InstanceProfileArn again if you restore a backup. ',
    ),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      ' The instance type that is obtained from the server when the backup is created. ',
    ),
  ),
  'KeyPair?': type(StringSchema).and(
    type('unknown').describe(
      ' The key pair that is obtained from the server when the backup is created. ',
    ),
  ),
  'PreferredBackupWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe(
      ' The preferred backup period that is obtained from the server when the backup is created. ',
    ),
  ),
  'PreferredMaintenanceWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe(
      ' The preferred maintenance period that is obtained from the server when the backup is created. ',
    ),
  ),
  'S3DataSize?': type(IntegerSchema).and(
    type('unknown').describe(' This field is deprecated and is no longer used. '),
  ),
  'S3DataUrl?': type(StringSchema).and(
    type('unknown').describe(' This field is deprecated and is no longer used. '),
  ),
  'S3LogUrl?': type(StringSchema).and(
    type('unknown').describe(" The Amazon S3 URL of the backup's log file. "),
  ),
  'SecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe(
      ' The security group IDs that are obtained from the server when the backup is created. ',
    ),
  ),
  'ServerName?': type(ServerNameSchema).and(
    type('unknown').describe(' The name of the server from which the backup was made. '),
  ),
  'ServiceRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The service role ARN that is obtained from the server when the backup is created. ',
    ),
  ),
  'Status?': type(BackupStatusSchema).and(
    type('unknown').describe('The status of a backup while in progress. '),
  ),
  'StatusDescription?': type(StringSchema).and(
    type('unknown').describe(' An informational message about backup status. '),
  ),
  'SubnetIds?': type(StringsSchema).and(
    type('unknown').describe(
      ' The subnet IDs that are obtained from the server when the backup is created. ',
    ),
  ),
  'ToolsVersion?': type(StringSchema).and(
    type('unknown').describe(
      ' The version of AWS OpsWorks CM-specific tools that is obtained from the server when the backup is created. ',
    ),
  ),
  'UserArn?': type(StringSchema).and(
    type('unknown').describe(
      ' The IAM user ARN of the requester for manual backups. This field is empty for automated backups. ',
    ),
  ),
}).describe('Describes a single backup. ')

export type Backup = typeof BackupSchema.infer

export const CreateBackupResponseSchema = type({
  'Backup?': type(BackupSchema).and(type('unknown').describe('Backup created by request.')),
})

export type CreateBackupResponse = typeof CreateBackupResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'An optional tag value, such as <code>Production</code> or <code>test-owcm-server</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
    ),
  ),
}).describe(
  'A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server. Leading and trailing white spaces are trimmed from both the key and value. A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateBackupRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server that you want to back up. '),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(' A user-defined description of the backup. '),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks-CM server backup.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.</p> </li> </ul>',
    ),
  ),
})

export type CreateBackupRequest = typeof CreateBackupRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CustomDomainSchema = type('string')
  .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type CustomDomain = typeof CustomDomainSchema.infer

export const MaintenanceStatusSchema = type("'SUCCESS' | 'FAILED'")

export type MaintenanceStatus = typeof MaintenanceStatusSchema.infer

export const ServerStatusSchema = type(
  "'BACKING_UP' | 'CONNECTION_LOST' | 'CREATING' | 'DELETING' | 'MODIFYING' | 'FAILED' | 'HEALTHY' | 'RUNNING' | 'RESTORING' | 'SETUP' | 'UNDER_MAINTENANCE' | 'UNHEALTHY' | 'TERMINATED'",
)

export type ServerStatus = typeof ServerStatusSchema.infer

export const ServerSchema = type({
  'AssociatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe(
      'Associate a public IP address with a server that you are launching. ',
    ),
  ),
  'BackupRetentionCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of automated backups to keep. '),
  ),
  'ServerName?': type(StringSchema).and(type('unknown').describe('The name of the server. ')),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp of server creation. Example <code>2016-07-29T13:38:47.520Z</code> ',
    ),
  ),
  'CloudFormationStackArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the CloudFormation stack that was used to create the server. ',
    ),
  ),
  'CustomDomain?': type(CustomDomainSchema).and(
    type('unknown').describe(
      'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified.',
    ),
  ),
  'DisableAutomatedBackup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Disables automated backups. The number of stored backups is dependent on the value of PreferredBackupCount. ',
    ),
  ),
  'Endpoint?': type(StringSchema).and(
    type('unknown').describe(
      ' A DNS name that can be used to access the engine. Example: <code>myserver-asdfghjkl.us-east-1.opsworks.io</code>. You cannot access the server by using the <code>Endpoint</code> value if the server has a <code>CustomDomain</code> specified. ',
    ),
  ),
  'Engine?': type(StringSchema).and(
    type('unknown').describe(
      'The engine type of the server. Valid values in this release include <code>ChefAutomate</code> and <code>Puppet</code>. ',
    ),
  ),
  'EngineModel?': type(StringSchema).and(
    type('unknown').describe(
      'The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
    ),
  ),
  'EngineAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>The response of a createServer() request returns the master credential to access the server in EngineAttributes. These credentials are not stored by AWS OpsWorks CM; they are returned only as part of the result of createServer(). </p> <p class="title"> <b>Attributes returned in a createServer response for Chef</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA private key that is generated by AWS OpsWorks for Chef Automate. This private key is required to access the Chef API.</p> </li> <li> <p> <code>CHEF_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Chef starter kit, which includes a README, a configuration file, and the required RSA private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents. From this directory, you can run Knife commands.</p> </li> </ul> <p class="title"> <b>Attributes returned in a createServer response for Puppet</b> </p> <ul> <li> <p> <code>PUPPET_STARTER_KIT</code>: A base64-encoded ZIP file. The ZIP file contains a Puppet starter kit, including a README and a required private key. Save this file, unzip it, and then change to the directory where you\'ve unzipped the file contents.</p> </li> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: An administrator password that you can use to sign in to the Puppet Enterprise console after the server is online.</p> </li> </ul>',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The engine version of the server. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, specify either <code>2019</code> or <code>2017</code>. ',
    ),
  ),
  'InstanceProfileArn?': type(StringSchema).and(
    type('unknown').describe('The instance profile ARN of the server. '),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      ' The instance type for the server, as specified in the CloudFormation stack. This might not be the same instance type that is shown in the EC2 console. ',
    ),
  ),
  'KeyPair?': type(StringSchema).and(
    type('unknown').describe('The key pair associated with the server. '),
  ),
  'MaintenanceStatus?': type(MaintenanceStatusSchema).and(
    type('unknown').describe(
      'The status of the most recent server maintenance run. Shows <code>SUCCESS</code> or <code>FAILED</code>. ',
    ),
  ),
  'PreferredMaintenanceWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe('The preferred maintenance period specified for the server. '),
  ),
  'PreferredBackupWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe('The preferred backup period specified for the server. '),
  ),
  'SecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe(
      ' The security group IDs for the server, as specified in the CloudFormation stack. These might not be the same security groups that are shown in the EC2 console. ',
    ),
  ),
  'ServiceRoleArn?': type(StringSchema).and(
    type('unknown').describe('The service role ARN used to create the server. '),
  ),
  'Status?': type(ServerStatusSchema).and(
    type('unknown').describe(
      " The server's status. This field displays the states of actions in progress, such as creating, running, or backing up the server, as well as the server's health state. ",
    ),
  ),
  'StatusReason?': type(StringSchema).and(
    type('unknown').describe(
      ' Depending on the server status, this field has either a human-readable message (such as a create or backup error), or an escaped block of JSON (used for health check results). ',
    ),
  ),
  'SubnetIds?': type(StringsSchema).and(
    type('unknown').describe(' The subnet IDs specified in a CreateServer request. '),
  ),
  'ServerArn?': type(StringSchema).and(type('unknown').describe('The ARN of the server. ')),
}).describe('Describes a configuration management server. ')

export type Server = typeof ServerSchema.infer

export const CreateServerResponseSchema = type({
  'Server?': type(ServerSchema).and(
    type('unknown').describe('The server that is created by the request. '),
  ),
})

export type CreateServerResponse = typeof CreateServerResponseSchema.infer

export const CustomCertificateSchema = type('string')
  .and(/\(\?s\)\s*-----BEGIN CERTIFICATE-----.\+-----END CERTIFICATE-----\s*/)
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CustomCertificate = typeof CustomCertificateSchema.infer

export const CustomPrivateKeySchema = type('string')
  .and(
    /\(\?ms\)\s*^-----BEGIN \(\?-s:.*\)PRIVATE KEY-----$.*\?^-----END \(\?-s:.*\)PRIVATE KEY-----$\s*/,
  )
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type CustomPrivateKey = typeof CustomPrivateKeySchema.infer

export const BackupRetentionCountDefinitionSchema = type('number.integer >= 1')

export type BackupRetentionCountDefinition = typeof BackupRetentionCountDefinitionSchema.infer

export const InstanceProfileArnSchema = type('string')
  .and(/arn:aws:iam::[0-9]{12}:instance-profile\/.*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type InstanceProfileArn = typeof InstanceProfileArnSchema.infer

export const KeyPairSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type KeyPair = typeof KeyPairSchema.infer

export const ServiceRoleArnSchema = type('string')
  .and(/arn:aws:iam::[0-9]{12}:role\/.*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type ServiceRoleArn = typeof ServiceRoleArnSchema.infer

export const CreateServerRequestSchema = type({
  'AssociatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Associate a public IP address with a server that you are launching. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
    ),
  ),
  'CustomDomain?': type(CustomDomainSchema).and(
    type('unknown').describe(
      'An optional public endpoint of a server, such as <code>https://aws.my-company.com</code>. To access the server, create a CNAME DNS record in your preferred DNS service that points the custom domain to the endpoint that is generated when the server is created (the value of the CreateServer Endpoint attribute). You cannot access the server by using the generated <code>Endpoint</code> value if the server is using a custom domain. If you specify a custom domain, you must also specify values for <code>CustomCertificate</code> and <code>CustomPrivateKey</code>.',
    ),
  ),
  'CustomCertificate?': type(CustomCertificateSchema).and(
    type('unknown').describe(
      "<p>A PEM-formatted HTTPS certificate. The value can be be a single, self-signed certificate, or a certificate chain. If you specify a custom certificate, you must also specify values for <code>CustomDomain</code> and <code>CustomPrivateKey</code>. The following are requirements for the <code>CustomCertificate</code> value:</p> <ul> <li> <p>You can provide either a self-signed, custom certificate, or the full certificate chain.</p> </li> <li> <p>The certificate must be a valid X509 certificate, or a certificate chain in PEM format.</p> </li> <li> <p>The certificate must be valid at the time of upload. A certificate can't be used before its validity period begins (the certificate's <code>NotBefore</code> date), or after it expires (the certificate's <code>NotAfter</code> date).</p> </li> <li> <p>The certificate’s common name or subject alternative names (SANs), if present, must match the value of <code>CustomDomain</code>.</p> </li> <li> <p>The certificate must match the value of <code>CustomPrivateKey</code>.</p> </li> </ul>",
    ),
  ),
  'CustomPrivateKey?': type(CustomPrivateKeySchema).and(
    type('unknown').describe(
      'A private key in PEM format for connecting to the server by using HTTPS. The private key must not be encrypted; it cannot be protected by a password or passphrase. If you specify a custom private key, you must also specify values for <code>CustomDomain</code> and <code>CustomCertificate</code>.',
    ),
  ),
  'DisableAutomatedBackup?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Enable or disable scheduled backups. Valid values are <code>true</code> or <code>false</code>. The default value is <code>true</code>. ',
    ),
  ),
  Engine: type(StringSchema).and(
    type('unknown').describe(
      ' The configuration management engine to use. Valid values include <code>ChefAutomate</code> and <code>Puppet</code>. ',
    ),
  ),
  'EngineModel?': type(StringSchema).and(
    type('unknown').describe(
      ' The engine model of the server. Valid values in this release include <code>Monolithic</code> for Puppet and <code>Single</code> for Chef. ',
    ),
  ),
  'EngineVersion?': type(StringSchema).and(
    type('unknown').describe(
      ' The major release version of the engine that you want to use. For a Chef server, the valid value for EngineVersion is currently <code>2</code>. For a Puppet server, valid values are <code>2019</code> or <code>2017</code>. ',
    ),
  ),
  'EngineAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>Optional engine attributes on a specified server. </p> <p class="title"> <b>Attributes accepted in a Chef createServer request:</b> </p> <ul> <li> <p> <code>CHEF_AUTOMATE_PIVOTAL_KEY</code>: A base64-encoded RSA public key. The corresponding private key is required to access the Chef API. When no CHEF_AUTOMATE_PIVOTAL_KEY is set, a private key is generated and returned in the response. </p> </li> <li> <p> <code>CHEF_AUTOMATE_ADMIN_PASSWORD</code>: The password for the administrative user in the Chef Automate web-based dashboard. The password length is a minimum of eight characters, and a maximum of 32. The password can contain letters, numbers, and special characters (!/@#$%^&amp;+=_). The password must contain at least one lower case letter, one upper case letter, one number, and one special character. When no CHEF_AUTOMATE_ADMIN_PASSWORD is set, one is generated and returned in the response.</p> </li> </ul> <p class="title"> <b>Attributes accepted in a Puppet createServer request:</b> </p> <ul> <li> <p> <code>PUPPET_ADMIN_PASSWORD</code>: To work with the Puppet Enterprise console, a password must use ASCII characters.</p> </li> <li> <p> <code>PUPPET_R10K_REMOTE</code>: The r10k remote is the URL of your control repository (for example, ssh://git@your.git-repo.com:user/control-repo.git). Specifying an r10k remote opens TCP port 8170.</p> </li> <li> <p> <code>PUPPET_R10K_PRIVATE_KEY</code>: If you are using a private Git repository, add PUPPET_R10K_PRIVATE_KEY to specify a PEM-encoded private SSH key.</p> </li> </ul>',
    ),
  ),
  'BackupRetentionCount?': type(BackupRetentionCountDefinitionSchema).and(
    type('unknown').describe(
      ' The number of automated backups that you want to keep. Whenever a new backup is created, AWS OpsWorks CM deletes the oldest backups if this number is exceeded. The default value is <code>1</code>. ',
    ),
  ),
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe(
      ' The name of the server. The server name must be unique within your AWS account, within each region. Server names must start with a letter; then letters, numbers, or hyphens (-) are allowed, up to a maximum of 40 characters. ',
    ),
  ),
  InstanceProfileArn: type(InstanceProfileArnSchema).and(
    type('unknown').describe(
      ' The ARN of the instance profile that your Amazon EC2 instances use. Although the AWS OpsWorks console typically creates the instance profile for you, if you are using API commands instead, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the instance profile you need. ',
    ),
  ),
  InstanceType: type(StringSchema).and(
    type('unknown').describe(
      ' The Amazon EC2 instance type to use. For example, <code>m5.large</code>. ',
    ),
  ),
  'KeyPair?': type(KeyPairSchema).and(
    type('unknown').describe(
      ' The Amazon EC2 key pair to set for the instance. This parameter is optional; if desired, you may specify this parameter to connect to your instances by using SSH. ',
    ),
  ),
  'PreferredMaintenanceWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe(
      '<p> The start time for a one-hour period each week during which AWS OpsWorks CM performs maintenance on the instance. Valid values must be specified in the following format: <code>DDD:HH:MM</code>. <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random one-hour period on Tuesday, Wednesday, or Friday. See <code>TimeWindowDefinition</code> for more information. </p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.) </p>',
    ),
  ),
  'PreferredBackupWindow?': type(TimeWindowDefinitionSchema).and(
    type('unknown').describe(
      '<p> The start time for a one-hour period during which AWS OpsWorks CM backs up application-level data on your server if automated backups are enabled. Valid values must be specified in one of the following formats: </p> <ul> <li> <p> <code>HH:MM</code> for daily backups</p> </li> <li> <p> <code>DDD:HH:MM</code> for weekly backups</p> </li> </ul> <p> <code>MM</code> must be specified as <code>00</code>. The specified time is in coordinated universal time (UTC). The default value is a random, daily start time.</p> <p> <b>Example:</b> <code>08:00</code>, which represents a daily start time of 08:00 UTC.</p> <p> <b>Example:</b> <code>Mon:08:00</code>, which represents a start time of every Monday at 08:00 UTC. (8:00 a.m.)</p>',
    ),
  ),
  'SecurityGroupIds?': type(StringsSchema).and(
    type('unknown').describe(
      '<p> A list of security group IDs to attach to the Amazon EC2 instance. If you add this parameter, the specified security groups must be within the VPC that is specified by <code>SubnetIds</code>. </p> <p> If you do not specify this parameter, AWS OpsWorks CM creates one new security group that uses TCP ports 22 and 443, open to 0.0.0.0/0 (everyone). </p>',
    ),
  ),
  ServiceRoleArn: type(ServiceRoleArnSchema).and(
    type('unknown').describe(
      ' The service role that the AWS OpsWorks CM service backend uses to work with your account. Although the AWS OpsWorks management console typically creates the service role for you, if you are using the AWS CLI or API commands, run the service-role-creation.yaml AWS CloudFormation template, located at https://s3.amazonaws.com/opsworks-cm-us-east-1-prod-default-assets/misc/opsworks-cm-roles.yaml. This template creates a CloudFormation stack that includes the service role and instance profile that you need. ',
    ),
  ),
  'SubnetIds?': type(StringsSchema).and(
    type('unknown').describe(
      '<p> The IDs of subnets in which to launch the server EC2 instance. </p> <p> Amazon EC2-Classic customers: This field is required. All servers must run within a VPC. The VPC must have "Auto Assign Public IP" enabled. </p> <p> EC2-VPC customers: This field is optional. If you do not specify subnet IDs, your EC2 instances are created in a default subnet that is selected by Amazon EC2. If you specify subnet IDs, the VPC must have "Auto Assign Public IP" enabled. </p> <p>For more information about supported Amazon EC2 platforms, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported Platforms</a>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : / @</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server.</p> </li> </ul>',
    ),
  ),
  'BackupId?': type(BackupIdSchema).and(
    type('unknown').describe(
      ' If you specify this field, AWS OpsWorks CM creates the server by using the backup represented by BackupId. ',
    ),
  ),
})

export type CreateServerRequest = typeof CreateServerRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const DeleteBackupResponseSchema = type({})

export type DeleteBackupResponse = typeof DeleteBackupResponseSchema.infer

export const DeleteBackupRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(
      'The ID of the backup to delete. Run the DescribeBackups command to get a list of backup IDs. Backup IDs are in the format <code>ServerName-yyyyMMddHHmmssSSS</code>. ',
    ),
  ),
})

export type DeleteBackupRequest = typeof DeleteBackupRequestSchema.infer

export const DeleteServerResponseSchema = type({})

export type DeleteServerResponse = typeof DeleteServerResponseSchema.infer

export const DeleteServerRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The ID of the server to delete.'),
  ),
})

export type DeleteServerRequest = typeof DeleteServerRequestSchema.infer

export const AccountAttributeSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The attribute name. The following are supported attribute names. </p> <ul> <li> <p> <i>ServerLimit:</i> The number of current servers/maximum number of servers allowed. By default, you can have a maximum of 10 servers. </p> </li> <li> <p> <i>ManualBackupLimit:</i> The number of current manual backups/maximum number of backups allowed. By default, you can have a maximum of 50 manual backups saved. </p> </li> </ul>',
    ),
  ),
  'Maximum?': type(IntegerSchema).and(type('unknown').describe(' The maximum allowed value. ')),
  'Used?': type(IntegerSchema).and(
    type('unknown').describe(
      ' The current usage, such as the current number of servers that are associated with the account. ',
    ),
  ),
}).describe('Stores account attributes. ')

export type AccountAttribute = typeof AccountAttributeSchema.infer

export const AccountAttributesSchema = type(AccountAttributeSchema)
  .array()
  .describe(' A list of individual account attributes. ')

export type AccountAttributes = typeof AccountAttributesSchema.infer

export const DescribeAccountAttributesResponseSchema = type({
  'Attributes?': type(AccountAttributesSchema).and(
    type('unknown').describe(' The attributes that are currently set for the account. '),
  ),
})

export type DescribeAccountAttributesResponse = typeof DescribeAccountAttributesResponseSchema.infer

export const DescribeAccountAttributesRequestSchema = type({})

export type DescribeAccountAttributesRequest = typeof DescribeAccountAttributesRequestSchema.infer

export const BackupsSchema = type(BackupSchema).array()

export type Backups = typeof BackupsSchema.infer

export const DescribeBackupsResponseSchema = type({
  'Backups?': type(BackupsSchema).and(
    type('unknown').describe('Contains the response to a <code>DescribeBackups</code> request. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeBackups</code> requests.',
    ),
  ),
})

export type DescribeBackupsResponse = typeof DescribeBackupsResponseSchema.infer

export const NextTokenSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeBackupsRequestSchema = type({
  'BackupId?': type(BackupIdSchema).and(type('unknown').describe('Describes a single backup. ')),
  'ServerName?': type(ServerNameSchema).and(
    type('unknown').describe('Returns backups for the server with the specified ServerName. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeBackups</code> requests.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeBackups</code> requests.',
    ),
  ),
})

export type DescribeBackupsRequest = typeof DescribeBackupsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ServerEventSchema = type({
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time when the event occurred. '),
  ),
  'ServerName?': type(StringSchema).and(
    type('unknown').describe('The name of the server on or for which the event occurred. '),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A human-readable informational or status message.'),
  ),
  'LogUrl?': type(StringSchema).and(
    type('unknown').describe("The Amazon S3 URL of the event's log file."),
  ),
}).describe('An event that is related to the server, such as the start of maintenance or backup. ')

export type ServerEvent = typeof ServerEventSchema.infer

export const ServerEventsSchema = type(ServerEventSchema).array()

export type ServerEvents = typeof ServerEventsSchema.infer

export const DescribeEventsResponseSchema = type({
  'ServerEvents?': type(ServerEventsSchema).and(
    type('unknown').describe('Contains the response to a <code>DescribeEvents</code> request. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
    ),
  ),
})

export type DescribeEventsResponse = typeof DescribeEventsResponseSchema.infer

export const DescribeEventsRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server for which you want to view events.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>DescribeEvents</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur. ",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results. ',
    ),
  ),
})

export type DescribeEventsRequest = typeof DescribeEventsRequestSchema.infer

export const NodeAssociationStatusSchema = type("'SUCCESS' | 'FAILED' | 'IN_PROGRESS'").describe(
  '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
)

export type NodeAssociationStatus = typeof NodeAssociationStatusSchema.infer

export const DescribeNodeAssociationStatusResponseSchema = type({
  'NodeAssociationStatus?': type(NodeAssociationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
    ),
  ),
  'EngineAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      'Attributes specific to the node association. In Puppet, the attibute PUPPET_NODE_CERT contains the signed certificate (the result of the CSR). ',
    ),
  ),
})

export type DescribeNodeAssociationStatusResponse =
  typeof DescribeNodeAssociationStatusResponseSchema.infer

export const DescribeNodeAssociationStatusRequestSchema = type({
  NodeAssociationStatusToken: type(NodeAssociationStatusTokenSchema).and(
    type('unknown').describe(
      'The token returned in either the AssociateNodeResponse or the DisassociateNodeResponse. ',
    ),
  ),
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server from which to disassociate the node. '),
  ),
})

export type DescribeNodeAssociationStatusRequest =
  typeof DescribeNodeAssociationStatusRequestSchema.infer

export const ServersSchema = type(ServerSchema).array()

export type Servers = typeof ServersSchema.infer

export const DescribeServersResponseSchema = type({
  'Servers?': type(ServersSchema).and(
    type('unknown').describe(
      '<p>Contains the response to a <code>DescribeServers</code> request.</p> <p> <i>For Chef Automate servers:</i> If <code>DescribeServersResponse$Servers$EngineAttributes</code> includes CHEF_MAJOR_UPGRADE_AVAILABLE, you can upgrade the Chef Automate server to Chef Automate 2. To be eligible for upgrade, a server running Chef Automate 1 must have had at least one successful maintenance run after November 1, 2019.</p> <p> <i>For Puppet servers:</i> <code>DescribeServersResponse$Servers$EngineAttributes</code> contains the following two responses:</p> <ul> <li> <p> <code>PUPPET_API_CA_CERT</code>, the PEM-encoded CA certificate that is used by the Puppet API over TCP port number 8140. The CA certificate is also used to sign node certificates.</p> </li> <li> <p> <code>PUPPET_API_CRL</code>, a certificate revocation list. The certificate revocation list is for internal maintenance purposes only. For more information about the Puppet certificate revocation list, see <a href="https://puppet.com/docs/puppet/5.5/man/certificate_revocation_list.html">Man Page: puppet certificate_revocation_list</a> in the Puppet documentation.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeServers</code> requests. ',
    ),
  ),
})

export type DescribeServersResponse = typeof DescribeServersResponseSchema.infer

export const DescribeServersRequestSchema = type({
  'ServerName?': type(ServerNameSchema).and(
    type('unknown').describe('Describes the server with the specified ServerName.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeServers</code> requests. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'This is not currently implemented for <code>DescribeServers</code> requests. ',
    ),
  ),
})

export type DescribeServersRequest = typeof DescribeServersRequestSchema.infer

export const DisassociateNodeResponseSchema = type({
  'NodeAssociationStatusToken?': type(NodeAssociationStatusTokenSchema).and(
    type('unknown').describe(
      'Contains a token which can be passed to the <code>DescribeNodeAssociationStatus</code> API call to get the status of the disassociation request. ',
    ),
  ),
})

export type DisassociateNodeResponse = typeof DisassociateNodeResponseSchema.infer

export const DisassociateNodeRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server from which to disassociate the node. '),
  ),
  NodeName: type(NodeNameSchema).and(type('unknown').describe('The name of the client node. ')),
  'EngineAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>Engine attributes that are used for disassociating the node. No attributes are required for Puppet. </p> <p class="title"> <b>Attributes required in a DisassociateNode request for Chef</b> </p> <ul> <li> <p> <code>CHEF_ORGANIZATION</code>: The Chef organization with which the node was associated. By default only one organization named <code>default</code> can exist. </p> </li> </ul>',
    ),
  ),
})

export type DisassociateNodeRequest = typeof DisassociateNodeRequestSchema.infer

export const ExportServerEngineAttributeResponseSchema = type({
  'EngineAttribute?': type(EngineAttributeSchema).and(
    type('unknown').describe('The requested engine attribute pair with attribute name and value.'),
  ),
  'ServerName?': type(ServerNameSchema).and(
    type('unknown').describe('The server name used in the request.'),
  ),
})

export type ExportServerEngineAttributeResponse =
  typeof ExportServerEngineAttributeResponseSchema.infer

export const ExportServerEngineAttributeRequestSchema = type({
  ExportAttributeName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the export attribute. Currently, the supported export attribute is <code>Userdata</code>. This exports a user data script that includes parameters and values provided in the <code>InputAttributes</code> list.',
    ),
  ),
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server from which you are exporting the attribute.'),
  ),
  'InputAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>The list of engine attributes. The list type is <code>EngineAttribute</code>. An <code>EngineAttribute</code> list item is a pair that includes an attribute name and its value. For the <code>Userdata</code> ExportAttributeName, the following are supported engine attribute names.</p> <ul> <li> <p> <b>RunList</b> In Chef, a list of roles or recipes that are run in the specified order. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>OrganizationName</b> In Chef, an organization name. AWS OpsWorks for Chef Automate always creates the organization <code>default</code>. In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeEnvironment</b> In Chef, a node environment (for example, development, staging, or one-box). In Puppet, this parameter is ignored.</p> </li> <li> <p> <b>NodeClientVersion</b> In Chef, the version of the Chef engine (three numbers separated by dots, such as 13.8.5). If this attribute is empty, OpsWorks for Chef Automate uses the most current version. In Puppet, this parameter is ignored.</p> </li> </ul>',
    ),
  ),
})

export type ExportServerEngineAttributeRequest =
  typeof ExportServerEngineAttributeRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags that have been applied to the resource.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use as the value of <code>NextToken</code> in subsequent calls to the API to show more results.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AWSOpsWorksCMResourceArnSchema = type('string').and(
  /arn:aws.*:opsworks-cm:.*:[0-9]{12}:.*/,
)

export type AWSOpsWorksCMResourceArn = typeof AWSOpsWorksCMResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(AWSOpsWorksCMResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "NextToken is a string that is returned in some command responses. It indicates that not all entries have been returned, and that you must run at least one more request to get remaining items. To get remaining results, call <code>ListTagsForResource</code> again, and assign the token from the previous results as the value of the <code>nextToken</code> parameter. If there are no more results, the response object's <code>nextToken</code> parameter value is <code>null</code>. Setting a <code>nextToken</code> value that was not returned in your previous results causes an <code>InvalidNextTokenException</code> to occur.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'To receive a paginated response, use this parameter to specify the maximum number of results to be returned with a single call. If the number of available results exceeds this maximum, the response includes a <code>NextToken</code> value that you can assign to the <code>NextToken</code> request parameter to get the next set of results.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RestoreServerResponseSchema = type({ 'Server?': ServerSchema })

export type RestoreServerResponse = typeof RestoreServerResponseSchema.infer

export const RestoreServerRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe(' The ID of the backup that you want to use to restore a server. '),
  ),
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe(' The name of the server that you want to restore. '),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      ' The type of instance to restore. Valid values must be specified in the following format: <code>^([cm][34]|t2).*</code> For example, <code>m5.large</code>. Valid values are <code>m5.large</code>, <code>r5.xlarge</code>, and <code>r5.2xlarge</code>. If you do not specify this parameter, RestoreServer uses the instance type from the specified backup. ',
    ),
  ),
  'KeyPair?': type(KeyPairSchema).and(
    type('unknown').describe(
      ' The name of the key pair to set on the new EC2 instance. This can be helpful if the administrator no longer has the SSH key. ',
    ),
  ),
})

export type RestoreServerRequest = typeof RestoreServerRequestSchema.infer

export const StartMaintenanceResponseSchema = type({
  'Server?': type(ServerSchema).and(
    type('unknown').describe('Contains the response to a <code>StartMaintenance</code> request. '),
  ),
})

export type StartMaintenanceResponse = typeof StartMaintenanceResponseSchema.infer

export const StartMaintenanceRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server on which to run maintenance. '),
  ),
  'EngineAttributes?': type(EngineAttributesSchema).and(
    type('unknown').describe(
      '<p>Engine attributes that are specific to the server on which you want to run maintenance.</p> <p class="title"> <b>Attributes accepted in a StartMaintenance request for Chef</b> </p> <ul> <li> <p> <code>CHEF_MAJOR_UPGRADE</code>: If a Chef Automate server is eligible for upgrade to Chef Automate 2, add this engine attribute to a <code>StartMaintenance</code> request and set the value to <code>true</code> to upgrade the server to Chef Automate 2. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opscm-a2upgrade.html">Upgrade an AWS OpsWorks for Chef Automate Server to Chef Automate 2</a>. </p> </li> </ul>',
    ),
  ),
})

export type StartMaintenanceRequest = typeof StartMaintenanceRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AWSOpsWorksCMResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of a resource to which you want to apply tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains tag keys and tag values to attach to AWS OpsWorks-CM servers or backups.</p> <ul> <li> <p>The key cannot be empty.</p> </li> <li> <p>The key can be a maximum of 127 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>The value can be a maximum 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> </p> </li> <li> <p>Leading and trailing white spaces are trimmed from both the key and value.</p> </li> <li> <p>A maximum of 50 user-applied tags is allowed for any AWS OpsWorks-CM server or backup.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(AWSOpsWorksCMResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of a resource from which you want to remove tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of tags that you want to remove.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateServerResponseSchema = type({
  'Server?': type(ServerSchema).and(
    type('unknown').describe('Contains the response to a <code>UpdateServer</code> request. '),
  ),
})

export type UpdateServerResponse = typeof UpdateServerResponseSchema.infer

export const UpdateServerRequestSchema = type({
  'DisableAutomatedBackup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Setting DisableAutomatedBackup to <code>true</code> disables automated or scheduled backups. Automated backups are enabled by default. ',
    ),
  ),
  'BackupRetentionCount?': type(IntegerSchema).and(
    type('unknown').describe('Sets the number of automated backups that you want to keep. '),
  ),
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server to update. '),
  ),
  'PreferredMaintenanceWindow?': TimeWindowDefinitionSchema,
  'PreferredBackupWindow?': TimeWindowDefinitionSchema,
})

export type UpdateServerRequest = typeof UpdateServerRequestSchema.infer

export const UpdateServerEngineAttributesResponseSchema = type({
  'Server?': type(ServerSchema).and(
    type('unknown').describe(
      'Contains the response to an <code>UpdateServerEngineAttributes</code> request. ',
    ),
  ),
})

export type UpdateServerEngineAttributesResponse =
  typeof UpdateServerEngineAttributesResponseSchema.infer

export const AttributeNameSchema = type('string')
  .and(/[A-Z][A-Z0-9_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AttributeName = typeof AttributeNameSchema.infer

export const AttributeValueSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const UpdateServerEngineAttributesRequestSchema = type({
  ServerName: type(ServerNameSchema).and(
    type('unknown').describe('The name of the server to update. '),
  ),
  AttributeName: type(AttributeNameSchema).and(
    type('unknown').describe('The name of the engine attribute to update. '),
  ),
  'AttributeValue?': type(AttributeValueSchema).and(
    type('unknown').describe('The value to set for the attribute. '),
  ),
})

export type UpdateServerEngineAttributesRequest =
  typeof UpdateServerEngineAttributesRequestSchema.infer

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

export const postXAmzTargetOpsWorksCMV20161101AssociateNodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.AssociateNode'",
    })['~standard'],
  },
  json: { '~standard': AssociateNodeRequestSchema['~standard'] },
  response: { '~standard': AssociateNodeResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101CreateBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.CreateBackup'",
    })['~standard'],
  },
  json: { '~standard': CreateBackupRequestSchema['~standard'] },
  response: { '~standard': CreateBackupResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101CreateServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.CreateServer'",
    })['~standard'],
  },
  json: { '~standard': CreateServerRequestSchema['~standard'] },
  response: { '~standard': CreateServerResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DeleteBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DeleteBackup'",
    })['~standard'],
  },
  json: { '~standard': DeleteBackupRequestSchema['~standard'] },
  response: { '~standard': DeleteBackupResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DeleteServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DeleteServer'",
    })['~standard'],
  },
  json: { '~standard': DeleteServerRequestSchema['~standard'] },
  response: { '~standard': DeleteServerResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeAccountAttributes'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountAttributesRequestSchema['~standard'] },
  response: { '~standard': DescribeAccountAttributesResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DescribeBackupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeBackups'",
    })['~standard'],
  },
  json: { '~standard': DescribeBackupsRequestSchema['~standard'] },
  response: { '~standard': DescribeBackupsResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DescribeEventsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeEvents'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventsRequestSchema['~standard'] },
  response: { '~standard': DescribeEventsResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatusHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus'",
    })['~standard'],
  },
  json: { '~standard': DescribeNodeAssociationStatusRequestSchema['~standard'] },
  response: { '~standard': DescribeNodeAssociationStatusResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DescribeServersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DescribeServers'",
    })['~standard'],
  },
  json: { '~standard': DescribeServersRequestSchema['~standard'] },
  response: { '~standard': DescribeServersResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101DisassociateNodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.DisassociateNode'",
    })['~standard'],
  },
  json: { '~standard': DisassociateNodeRequestSchema['~standard'] },
  response: { '~standard': DisassociateNodeResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttributeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.ExportServerEngineAttribute'",
    })['~standard'],
  },
  json: { '~standard': ExportServerEngineAttributeRequestSchema['~standard'] },
  response: { '~standard': ExportServerEngineAttributeResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101RestoreServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.RestoreServer'",
    })['~standard'],
  },
  json: { '~standard': RestoreServerRequestSchema['~standard'] },
  response: { '~standard': RestoreServerResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101StartMaintenanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.StartMaintenance'",
    })['~standard'],
  },
  json: { '~standard': StartMaintenanceRequestSchema['~standard'] },
  response: { '~standard': StartMaintenanceResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.UpdateServer'",
    })['~standard'],
  },
  json: { '~standard': UpdateServerRequestSchema['~standard'] },
  response: { '~standard': UpdateServerResponseSchema['~standard'] },
})

export const postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes'",
    })['~standard'],
  },
  json: { '~standard': UpdateServerEngineAttributesRequestSchema['~standard'] },
  response: { '~standard': UpdateServerEngineAttributesResponseSchema['~standard'] },
})
