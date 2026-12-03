import { t } from 'elysia'

export const NodeAssociationStatusTokenSchema = t.String({
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export const AssociateNodeResponseSchema = t.Object({
  NodeAssociationStatusToken: t.Optional(
    t.Intersect([NodeAssociationStatusTokenSchema, t.Unknown()]),
  ),
})

export const ServerNameSchema = t.String({
  pattern: '[a-zA-Z][a-zA-Z0-9\\-]*',
  minLength: 1,
  maxLength: 40,
})

export const NodeNameSchema = t.String({
  pattern: '^[\\-\\p{Alnum}_:.]+$',
  maxLength: 10000,
  description:
    'The node name that is used by <code>chef-client</code> or <code>puppet-agent</code>for a new node. We recommend to use a unique FQDN as hostname. For more information, see the <a href="https://docs.aws.amazon.com/https:/docs.chef.io/nodes.html#about-node-names">Chef</a> or <a href="https://docs.aws.amazon.com/https:/docs.puppet.com/puppet/4.10/man/agent.html">Puppet</a> documentation. ',
})

export const EngineAttributeNameSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const EngineAttributeValueSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const EngineAttributeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EngineAttributeNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([EngineAttributeValueSchema, t.Unknown()])),
  },
  { description: 'A name and value pair that is specific to the engine of the server. ' },
)

export const EngineAttributesSchema = t.Array(EngineAttributeSchema)

export const AssociateNodeRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    NodeName: t.Intersect([NodeNameSchema, t.Unknown()]),
    EngineAttributes: t.Intersect([EngineAttributesSchema, t.Unknown()]),
  },
  { title: 'AssociateNodeRequest' },
)

export const InvalidStateExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const StringSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const BackupIdSchema = t.String({ pattern: '[a-zA-Z][a-zA-Z0-9\\-\\.\\:]*', maxLength: 79 })

export const BackupTypeSchema = t.UnionEnum(['AUTOMATED', 'MANUAL'], { default: undefined })

export const TimestampSchema = t.Date()

export const TimeWindowDefinitionSchema = t.String({
  pattern: '^((Mon|Tue|Wed|Thu|Fri|Sat|Sun):)?([0-1][0-9]|2[0-3]):[0-5][0-9]$',
  maxLength: 10000,
  description:
    '<p> <code>DDD:HH:MM</code> (weekly start time) or <code>HH:MM</code> (daily start time). </p> <p> Time windows always use coordinated universal time (UTC). Valid strings for day of week (<code>DDD</code>) are: <code>Mon</code>, <code>Tue</code>, <code>Wed</code>, <code>Thr</code>, <code>Fri</code>, <code>Sat</code>, or <code>Sun</code>.</p>',
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const StringsSchema = t.Array(StringSchema)

export const BackupStatusSchema = t.UnionEnum(['IN_PROGRESS', 'OK', 'FAILED', 'DELETING'], {
  default: undefined,
})

export const BackupSchema = t.Object(
  {
    BackupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    BackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    BackupType: t.Optional(t.Intersect([BackupTypeSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    S3DataSize: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    S3DataUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3LogUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BackupStatusSchema, t.Unknown()])),
    StatusDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    ToolsVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a single backup. ' },
)

export const CreateBackupResponseSchema = t.Object({
  Backup: t.Optional(t.Intersect([BackupSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A map that contains tag keys and tag values to attach to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server. Leading and trailing white spaces are trimmed from both the key and value. A maximum of 50 user-applied tags is allowed for tag-supported AWS OpsWorks-CM resources.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateBackupRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBackupRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const CustomDomainSchema = t.String({
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  maxLength: 253,
})

export const MaintenanceStatusSchema = t.UnionEnum(['SUCCESS', 'FAILED'], { default: undefined })

export const ServerStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ServerSchema = t.Object(
  {
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BackupRetentionCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CloudFormationStackArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomDomain: t.Optional(t.Intersect([CustomDomainSchema, t.Unknown()])),
    DisableAutomatedBackup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Engine: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaintenanceStatus: t.Optional(t.Intersect([MaintenanceStatusSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    ServiceRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ServerStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    ServerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a configuration management server. ' },
)

export const CreateServerResponseSchema = t.Object({
  Server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
})

export const CustomCertificateSchema = t.String({
  pattern: '\\(\\?s\\)\\s*-----BEGIN CERTIFICATE-----.\\+-----END CERTIFICATE-----\\s*',
  maxLength: 2097152,
})

export const CustomPrivateKeySchema = t.String({
  pattern:
    '\\(\\?ms\\)\\s*^-----BEGIN \\(\\?-s:.*\\)PRIVATE KEY-----$.*\\?^-----END \\(\\?-s:.*\\)PRIVATE KEY-----$\\s*',
  maxLength: 4096,
})

export const BackupRetentionCountDefinitionSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const InstanceProfileArnSchema = t.String({
  pattern: 'arn:aws:iam::[0-9]{12}:instance-profile/.*',
  maxLength: 10000,
})

export const KeyPairSchema = t.String({ pattern: '.*', maxLength: 10000 })

export const ServiceRoleArnSchema = t.String({
  pattern: 'arn:aws:iam::[0-9]{12}:role/.*',
  maxLength: 10000,
})

export const CreateServerRequestSchema = t.Object(
  {
    AssociatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomDomain: t.Optional(t.Intersect([CustomDomainSchema, t.Unknown()])),
    CustomCertificate: t.Optional(t.Intersect([CustomCertificateSchema, t.Unknown()])),
    CustomPrivateKey: t.Optional(t.Intersect([CustomPrivateKeySchema, t.Unknown()])),
    DisableAutomatedBackup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Engine: t.Intersect([StringSchema, t.Unknown()]),
    EngineModel: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
    BackupRetentionCount: t.Optional(
      t.Intersect([BackupRetentionCountDefinitionSchema, t.Unknown()]),
    ),
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    InstanceProfileArn: t.Intersect([InstanceProfileArnSchema, t.Unknown()]),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    KeyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    PreferredBackupWindow: t.Optional(t.Intersect([TimeWindowDefinitionSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    ServiceRoleArn: t.Intersect([ServiceRoleArnSchema, t.Unknown()]),
    SubnetIds: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    BackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
  },
  { title: 'CreateServerRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const DeleteBackupResponseSchema = t.Object({})

export const DeleteBackupRequestSchema = t.Object(
  { BackupId: t.Intersect([BackupIdSchema, t.Unknown()]) },
  { title: 'DeleteBackupRequest' },
)

export const DeleteServerResponseSchema = t.Object({})

export const DeleteServerRequestSchema = t.Object(
  { ServerName: t.Intersect([ServerNameSchema, t.Unknown()]) },
  { title: 'DeleteServerRequest' },
)

export const AccountAttributeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Maximum: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Used: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Stores account attributes. ' },
)

export const AccountAttributesSchema = t.Array(AccountAttributeSchema, {
  description: ' A list of individual account attributes. ',
})

export const DescribeAccountAttributesResponseSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AccountAttributesSchema, t.Unknown()])),
})

export const DescribeAccountAttributesRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountAttributesRequest' },
)

export const BackupsSchema = t.Array(BackupSchema)

export const DescribeBackupsResponseSchema = t.Object({
  Backups: t.Optional(t.Intersect([BackupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NextTokenSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DescribeBackupsRequestSchema = t.Object(
  {
    BackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeBackupsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ServerEventSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LogUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An event that is related to the server, such as the start of maintenance or backup. ',
  },
)

export const ServerEventsSchema = t.Array(ServerEventSchema)

export const DescribeEventsResponseSchema = t.Object({
  ServerEvents: t.Optional(t.Intersect([ServerEventsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeEventsRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsRequest' },
)

export const NodeAssociationStatusSchema = t.UnionEnum(['SUCCESS', 'FAILED', 'IN_PROGRESS'], {
  description:
    '<p>The status of the association or disassociation request. </p> <p class="title"> <b>Possible values:</b> </p> <ul> <li> <p> <code>SUCCESS</code>: The association or disassociation succeeded. </p> </li> <li> <p> <code>FAILED</code>: The association or disassociation failed. </p> </li> <li> <p> <code>IN_PROGRESS</code>: The association or disassociation is still in progress. </p> </li> </ul>',
  default: undefined,
})

export const DescribeNodeAssociationStatusResponseSchema = t.Object({
  NodeAssociationStatus: t.Optional(t.Intersect([NodeAssociationStatusSchema, t.Unknown()])),
  EngineAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
})

export const DescribeNodeAssociationStatusRequestSchema = t.Object(
  {
    NodeAssociationStatusToken: t.Intersect([NodeAssociationStatusTokenSchema, t.Unknown()]),
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
  },
  { title: 'DescribeNodeAssociationStatusRequest' },
)

export const ServersSchema = t.Array(ServerSchema)

export const DescribeServersResponseSchema = t.Object({
  Servers: t.Optional(t.Intersect([ServersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeServersRequestSchema = t.Object(
  {
    ServerName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeServersRequest' },
)

export const DisassociateNodeResponseSchema = t.Object({
  NodeAssociationStatusToken: t.Optional(
    t.Intersect([NodeAssociationStatusTokenSchema, t.Unknown()]),
  ),
})

export const DisassociateNodeRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    NodeName: t.Intersect([NodeNameSchema, t.Unknown()]),
    EngineAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
  },
  { title: 'DisassociateNodeRequest' },
)

export const ExportServerEngineAttributeResponseSchema = t.Object({
  EngineAttribute: t.Optional(t.Intersect([EngineAttributeSchema, t.Unknown()])),
  ServerName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])),
})

export const ExportServerEngineAttributeRequestSchema = t.Object(
  {
    ExportAttributeName: t.Intersect([StringSchema, t.Unknown()]),
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    InputAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
  },
  { title: 'ExportServerEngineAttributeRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AWSOpsWorksCMResourceArnSchema = t.String({
  pattern: 'arn:aws.*:opsworks-cm:.*:[0-9]{12}:.*',
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AWSOpsWorksCMResourceArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const RestoreServerResponseSchema = t.Object({ Server: t.Optional(ServerSchema) })

export const RestoreServerRequestSchema = t.Object(
  {
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
  },
  { title: 'RestoreServerRequest' },
)

export const StartMaintenanceResponseSchema = t.Object({
  Server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
})

export const StartMaintenanceRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    EngineAttributes: t.Optional(t.Intersect([EngineAttributesSchema, t.Unknown()])),
  },
  { title: 'StartMaintenanceRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AWSOpsWorksCMResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AWSOpsWorksCMResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateServerResponseSchema = t.Object({
  Server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
})

export const UpdateServerRequestSchema = t.Object(
  {
    DisableAutomatedBackup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    BackupRetentionCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    PreferredMaintenanceWindow: t.Optional(TimeWindowDefinitionSchema),
    PreferredBackupWindow: t.Optional(TimeWindowDefinitionSchema),
  },
  { title: 'UpdateServerRequest' },
)

export const UpdateServerEngineAttributesResponseSchema = t.Object({
  Server: t.Optional(t.Intersect([ServerSchema, t.Unknown()])),
})

export const AttributeNameSchema = t.String({
  pattern: '[A-Z][A-Z0-9_]*',
  minLength: 1,
  maxLength: 64,
})

export const AttributeValueSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const UpdateServerEngineAttributesRequestSchema = t.Object(
  {
    ServerName: t.Intersect([ServerNameSchema, t.Unknown()]),
    AttributeName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    AttributeValue: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { title: 'UpdateServerEngineAttributesRequest' },
)
