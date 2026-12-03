import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConnectionArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectionArn = typeof ConnectionArnSchema.infer

export const TagKeySchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  Value: type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
}).describe(
  '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateConnectionOutputSchema = type({
  ConnectionArn: type(ConnectionArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the connection to be created. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Specifies the tags applied to the resource.'),
  ),
})

export type CreateConnectionOutput = typeof CreateConnectionOutputSchema.infer

export const ProviderTypeSchema = type("'Bitbucket' | 'GitHub' | 'GitHubEnterpriseServer'")

export type ProviderType = typeof ProviderTypeSchema.infer

export const ConnectionNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ConnectionName = typeof ConnectionNameSchema.infer

export const HostArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:codestar-connections:.+:[0-9]{12}:host\/.+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HostArn = typeof HostArnSchema.infer

export const CreateConnectionInputSchema = type({
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The name of the external provider where your third-party code repository is configured.',
    ),
  ),
  ConnectionName: type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection to be created. The name must be unique in the calling AWS account.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The key-value pair to use when tagging the resource.'),
  ),
  'HostArn?': type(HostArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the host associated with the connection to be created.',
    ),
  ),
})

export type CreateConnectionInput = typeof CreateConnectionInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableException = typeof ResourceUnavailableExceptionSchema.infer

export const CreateHostOutputSchema = type({
  'HostArn?': type(HostArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the host to be created.'),
  ),
  'Tags?': TagListSchema,
})

export type CreateHostOutput = typeof CreateHostOutputSchema.infer

export const HostNameSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type HostName = typeof HostNameSchema.infer

export const UrlSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type Url = typeof UrlSchema.infer

export const VpcIdSchema = type('string')
  .and(/vpc-\w{8}(\w{9})?/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string')
  .and(/subnet-\w{8}(\w{9})?/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('1 <= unknown[] <= 10'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/sg-\w{8}(\w{9})?/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const TlsCertificateSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type TlsCertificate = typeof TlsCertificateSchema.infer

export const VpcConfigurationSchema = type({
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon VPC connected to the infrastructure where your provider type is installed.',
    ),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The ID of the subnet or subnets associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The ID of the security group or security groups associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
    ),
  ),
  'TlsCertificate?': type(TlsCertificateSchema).and(
    type('unknown').describe(
      'The value of the Transport Layer Security (TLS) certificate associated with the infrastructure where your provider type is installed.',
    ),
  ),
}).describe('The VPC configuration provisioned for the host.')

export type VpcConfiguration = typeof VpcConfigurationSchema.infer

export const CreateHostInputSchema = type({
  Name: type(HostNameSchema).and(
    type('unknown').describe(
      'The name of the host to be created. The name must be unique in the calling AWS account.',
    ),
  ),
  ProviderType: type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
    ),
  ),
  ProviderEndpoint: type(UrlSchema).and(
    type('unknown').describe(
      'The endpoint of the infrastructure to be represented by the host after it is created.',
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      'The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
    ),
  ),
  'Tags?': TagListSchema,
})

export type CreateHostInput = typeof CreateHostInputSchema.infer

export const DeleteConnectionOutputSchema = type({})

export type DeleteConnectionOutput = typeof DeleteConnectionOutputSchema.infer

export const DeleteConnectionInputSchema = type({
  ConnectionArn: type(ConnectionArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    ),
  ),
})

export type DeleteConnectionInput = typeof DeleteConnectionInputSchema.infer

export const DeleteHostOutputSchema = type({})

export type DeleteHostOutput = typeof DeleteHostOutputSchema.infer

export const DeleteHostInputSchema = type({
  HostArn: type(HostArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the host to be deleted.'),
  ),
})

export type DeleteHostInput = typeof DeleteHostInputSchema.infer

export const AccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const ConnectionStatusSchema = type("'PENDING' | 'AVAILABLE' | 'ERROR'")

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ConnectionSchema = type({
  'ConnectionName?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'The name of the connection. Connection names must be unique in an AWS user account.',
    ),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the connection. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    ),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The name of the external provider where your third-party code repository is configured.',
    ),
  ),
  'OwnerAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The identifier of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.',
    ),
  ),
  'ConnectionStatus?': type(ConnectionStatusSchema).and(
    type('unknown').describe('The current status of the connection. '),
  ),
  'HostArn?': type(HostArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the host associated with the connection.',
    ),
  ),
}).describe(
  '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
)

export type Connection = typeof ConnectionSchema.infer

export const GetConnectionOutputSchema = type({
  'Connection?': type(ConnectionSchema).and(
    type('unknown').describe('The connection details, such as status, owner, and provider type.'),
  ),
})

export type GetConnectionOutput = typeof GetConnectionOutputSchema.infer

export const GetConnectionInputSchema = type({
  ConnectionArn: type(ConnectionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a connection.'),
  ),
})

export type GetConnectionInput = typeof GetConnectionInputSchema.infer

export const HostStatusSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type HostStatus = typeof HostStatusSchema.infer

export const GetHostOutputSchema = type({
  'Name?': type(HostNameSchema).and(type('unknown').describe('The name of the requested host.')),
  'Status?': type(HostStatusSchema).and(
    type('unknown').describe('The status of the requested host.'),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The provider type of the requested host, such as GitHub Enterprise Server.',
    ),
  ),
  'ProviderEndpoint?': type(UrlSchema).and(
    type('unknown').describe(
      'The endpoint of the infrastructure represented by the requested host.',
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe('The VPC configuration of the requested host.'),
  ),
})

export type GetHostOutput = typeof GetHostOutputSchema.infer

export const GetHostInputSchema = type({
  HostArn: type(HostArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the requested host.'),
  ),
})

export type GetHostInput = typeof GetHostInputSchema.infer

export const ConnectionListSchema = type(ConnectionSchema).array()

export type ConnectionList = typeof ConnectionListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListConnectionsOutputSchema = type({
  'Connections?': type(ConnectionListSchema).and(
    type('unknown').describe(
      'A list of connections and the details for each connection, such as status, owner, and provider type.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used in the next <code>ListConnections</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
    ),
  ),
})

export type ListConnectionsOutput = typeof ListConnectionsOutputSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListConnectionsInputSchema = type({
  'ProviderTypeFilter?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
    ),
  ),
  'HostArnFilter?': type(HostArnSchema).and(
    type('unknown').describe(
      'Filters the list of connections to those associated with a specified host.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.',
    ),
  ),
})

export type ListConnectionsInput = typeof ListConnectionsInputSchema.infer

export const HostStatusMessageSchema = type('string')

export type HostStatusMessage = typeof HostStatusMessageSchema.infer

export const HostSchema = type({
  'Name?': type(HostNameSchema).and(type('unknown').describe('The name of the host.')),
  'HostArn?': type(HostArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the host.'),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
    ),
  ),
  'ProviderEndpoint?': type(UrlSchema).and(
    type('unknown').describe(
      'The endpoint of the infrastructure where your provider type is installed.',
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe('The VPC configuration provisioned for the host.'),
  ),
  'Status?': type(HostStatusSchema).and(
    type('unknown').describe(
      'The status of the host, such as PENDING, AVAILABLE, VPC_CONFIG_DELETING, VPC_CONFIG_INITIALIZING, and VPC_CONFIG_FAILED_INITIALIZATION.',
    ),
  ),
  'StatusMessage?': type(HostStatusMessageSchema).and(
    type('unknown').describe('The status description for the host.'),
  ),
}).describe(
  '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
)

export type Host = typeof HostSchema.infer

export const HostListSchema = type(HostSchema).array()

export type HostList = typeof HostListSchema.infer

export const ListHostsOutputSchema = type({
  'Hosts?': type(HostListSchema).and(
    type('unknown').describe(
      'A list of hosts and the details for each host, such as status, endpoint, and provider type.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used in the next <code>ListHosts</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
    ),
  ),
})

export type ListHostsOutput = typeof ListHostsOutputSchema.infer

export const ListHostsInputSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.',
    ),
  ),
})

export type ListHostsInput = typeof ListHostsInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key and value pairs associated with the specified resource.',
    ),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const AmazonResourceNameSchema = type('string')
  .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceInputSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
    ),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags you want to modify or add to the resource.'),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  ResourceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource to remove tags from.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of keys for the tags to be removed from the resource.'),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateHostOutputSchema = type({})

export type UpdateHostOutput = typeof UpdateHostOutputSchema.infer

export const UpdateHostInputSchema = type({
  HostArn: type(HostArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the host to be updated.'),
  ),
  'ProviderEndpoint?': type(UrlSchema).and(
    type('unknown').describe('The URL or endpoint of the host to be updated.'),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      'The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
    ),
  ),
})

export type UpdateHostInput = typeof UpdateHostInputSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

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

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection'",
      })['~standard'],
    },
    json: { '~standard': CreateConnectionInputSchema['~standard'] },
    response: { '~standard': CreateConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost'",
      })['~standard'],
    },
    json: { '~standard': CreateHostInputSchema['~standard'] },
    response: { '~standard': CreateHostOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection'",
      })['~standard'],
    },
    json: { '~standard': DeleteConnectionInputSchema['~standard'] },
    response: { '~standard': DeleteConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost'",
      })['~standard'],
    },
    json: { '~standard': DeleteHostInputSchema['~standard'] },
    response: { '~standard': DeleteHostOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection'",
      })['~standard'],
    },
    json: { '~standard': GetConnectionInputSchema['~standard'] },
    response: { '~standard': GetConnectionOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost'",
      })['~standard'],
    },
    json: { '~standard': GetHostInputSchema['~standard'] },
    response: { '~standard': GetHostOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler =
  defineHandler({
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
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections'",
      })['~standard'],
    },
    json: { '~standard': ListConnectionsInputSchema['~standard'] },
    response: { '~standard': ListConnectionsOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler =
  defineHandler({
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
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts'",
      })['~standard'],
    },
    json: { '~standard': ListHostsInputSchema['~standard'] },
    response: { '~standard': ListHostsOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
    response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource'",
      })['~standard'],
    },
    json: { '~standard': TagResourceInputSchema['~standard'] },
    response: { '~standard': TagResourceOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource'",
      })['~standard'],
    },
    json: { '~standard': UntagResourceInputSchema['~standard'] },
    response: { '~standard': UntagResourceOutputSchema['~standard'] },
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost'",
      })['~standard'],
    },
    json: { '~standard': UpdateHostInputSchema['~standard'] },
    response: { '~standard': UpdateHostOutputSchema['~standard'] },
  })
