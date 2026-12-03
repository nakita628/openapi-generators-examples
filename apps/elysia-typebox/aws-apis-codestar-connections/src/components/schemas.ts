import { t } from 'elysia'

export const ConnectionArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 0,
  maxLength: 256,
})

export const TagKeySchema = t.String({ pattern: '.*', minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateConnectionOutputSchema = t.Object({
  ConnectionArn: t.Intersect([ConnectionArnSchema, t.Unknown()]),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ProviderTypeSchema = t.UnionEnum(['Bitbucket', 'GitHub', 'GitHubEnterpriseServer'], {
  default: undefined,
})

export const ConnectionNameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 32 })

export const HostArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:codestar-connections:.+:[0-9]{12}:host\\/.+',
  minLength: 0,
  maxLength: 256,
})

export const CreateConnectionInputSchema = t.Object(
  {
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    ConnectionName: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    HostArn: t.Optional(t.Intersect([HostArnSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionInput' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceUnavailableExceptionSchema = t.Unknown()

export const CreateHostOutputSchema = t.Object({
  HostArn: t.Optional(t.Intersect([HostArnSchema, t.Unknown()])),
  Tags: t.Optional(TagListSchema),
})

export const HostNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export const UrlSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const VpcIdSchema = t.String({
  pattern: 'vpc-\\w{8}(\\w{9})?',
  minLength: 12,
  maxLength: 21,
})

export const SubnetIdSchema = t.String({
  pattern: 'subnet-\\w{8}(\\w{9})?',
  minLength: 15,
  maxLength: 24,
})

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 10 })

export const SecurityGroupIdSchema = t.String({
  pattern: 'sg-\\w{8}(\\w{9})?',
  minLength: 11,
  maxLength: 20,
})

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { minItems: 1, maxItems: 10 })

export const TlsCertificateSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 16384,
})

export const VpcConfigurationSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
    TlsCertificate: t.Optional(t.Intersect([TlsCertificateSchema, t.Unknown()])),
  },
  { description: 'The VPC configuration provisioned for the host.' },
)

export const CreateHostInputSchema = t.Object(
  {
    Name: t.Intersect([HostNameSchema, t.Unknown()]),
    ProviderType: t.Intersect([ProviderTypeSchema, t.Unknown()]),
    ProviderEndpoint: t.Intersect([UrlSchema, t.Unknown()]),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(TagListSchema),
  },
  { title: 'CreateHostInput' },
)

export const DeleteConnectionOutputSchema = t.Object({})

export const DeleteConnectionInputSchema = t.Object(
  { ConnectionArn: t.Intersect([ConnectionArnSchema, t.Unknown()]) },
  { title: 'DeleteConnectionInput' },
)

export const DeleteHostOutputSchema = t.Object({})

export const DeleteHostInputSchema = t.Object(
  { HostArn: t.Intersect([HostArnSchema, t.Unknown()]) },
  { title: 'DeleteHostInput' },
)

export const AccountIdSchema = t.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })

export const ConnectionStatusSchema = t.UnionEnum(['PENDING', 'AVAILABLE', 'ERROR'], {
  default: undefined,
})

export const ConnectionSchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(t.Intersect([ConnectionStatusSchema, t.Unknown()])),
    HostArn: t.Optional(t.Intersect([HostArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
  },
)

export const GetConnectionOutputSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const GetConnectionInputSchema = t.Object(
  { ConnectionArn: t.Intersect([ConnectionArnSchema, t.Unknown()]) },
  { title: 'GetConnectionInput' },
)

export const HostStatusSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export const GetHostOutputSchema = t.Object({
  Name: t.Optional(t.Intersect([HostNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([HostStatusSchema, t.Unknown()])),
  ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
  ProviderEndpoint: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
})

export const GetHostInputSchema = t.Object(
  { HostArn: t.Intersect([HostArnSchema, t.Unknown()]) },
  { title: 'GetHostInput' },
)

export const ConnectionListSchema = t.Array(ConnectionSchema)

export const NextTokenSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export const ListConnectionsOutputSchema = t.Object({
  Connections: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListConnectionsInputSchema = t.Object(
  {
    ProviderTypeFilter: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    HostArnFilter: t.Optional(t.Intersect([HostArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConnectionsInput' },
)

export const HostStatusMessageSchema = t.String()

export const HostSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([HostNameSchema, t.Unknown()])),
    HostArn: t.Optional(t.Intersect([HostArnSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    ProviderEndpoint: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([HostStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([HostStatusMessageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
  },
)

export const HostListSchema = t.Array(HostSchema)

export const ListHostsOutputSchema = t.Object({
  Hosts: t.Optional(t.Intersect([HostListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListHostsInputSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListHostsInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceInputSchema = t.Object(
  { ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateHostOutputSchema = t.Object({})

export const UpdateHostInputSchema = t.Object(
  {
    HostArn: t.Intersect([HostArnSchema, t.Unknown()]),
    ProviderEndpoint: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateHostInput' },
)

export const ConflictExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()
