import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ConnectionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ConnectionArn' }),
)

export type ConnectionArn = v.InferOutput<typeof ConnectionArnSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
      Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
    }),
    v.description(
      '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateConnectionOutputSchema = v.pipe(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the connection to be created. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Specifies the tags applied to the resource.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectionOutput' }),
)

export type CreateConnectionOutput = v.InferOutput<typeof CreateConnectionOutputSchema>

export const ProviderTypeSchema = v.pipe(
  v.picklist(['Bitbucket', 'GitHub', 'GitHubEnterpriseServer']),
  v.metadata({ ref: 'ProviderType' }),
)

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const ConnectionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'ConnectionName' }),
)

export type ConnectionName = v.InferOutput<typeof ConnectionNameSchema>

export const HostArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[\w]+)*:codestar-connections:.+:[0-9]{12}:host\/.+/),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'HostArn' }),
)

export type HostArn = v.InferOutput<typeof HostArnSchema>

export const CreateConnectionInputSchema = v.pipe(
  v.object({
    ProviderType: v.optional(
      v.intersect([
        ProviderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the external provider where your third-party code repository is configured.',
          ),
        ),
      ]),
    ),
    ConnectionName: v.intersect([
      ConnectionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the connection to be created. The name must be unique in the calling AWS account.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The key-value pair to use when tagging the resource.')),
      ]),
    ),
    HostArn: v.optional(
      v.intersect([
        HostArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the host associated with the connection to be created.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateConnectionInput' }),
)

export type CreateConnectionInput = v.InferOutput<typeof CreateConnectionInputSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceUnavailableException' }),
)

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const CreateHostOutputSchema = v.pipe(
  v.partial(
    v.object({
      HostArn: v.intersect([
        HostArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host to be created.')),
      ]),
      Tags: TagListSchema,
    }),
  ),
  v.metadata({ ref: 'CreateHostOutput' }),
)

export type CreateHostOutput = v.InferOutput<typeof CreateHostOutputSchema>

export const HostNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'HostName' }),
)

export type HostName = v.InferOutput<typeof HostNameSchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'Url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const VpcIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/vpc-\w{8}(\w{9})?/), v.minCodePoints(12), v.maxCodePoints(21)),
  v.metadata({ ref: 'VpcId' }),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/subnet-\w{8}(\w{9})?/), v.minCodePoints(15), v.maxCodePoints(24)),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(
  v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SubnetIds' }),
)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/sg-\w{8}(\w{9})?/), v.minCodePoints(11), v.maxCodePoints(20)),
  v.metadata({ ref: 'SecurityGroupId' }),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.pipe(v.array(SecurityGroupIdSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SecurityGroupIds' }),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const TlsCertificateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(16384)),
  v.metadata({ ref: 'TlsCertificate' }),
)

export type TlsCertificate = v.InferOutput<typeof TlsCertificateSchema>

export const VpcConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Amazon VPC connected to the infrastructure where your provider type is installed.',
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the subnet or subnets associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the security group or security groups associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
          ),
        ),
      ]),
      TlsCertificate: v.optional(
        v.intersect([
          TlsCertificateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of the Transport Layer Security (TLS) certificate associated with the infrastructure where your provider type is installed.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The VPC configuration provisioned for the host.'),
  ),
  v.metadata({ ref: 'VpcConfiguration' }),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const CreateHostInputSchema = v.pipe(
  v.object({
    Name: v.intersect([
      HostNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the host to be created. The name must be unique in the calling AWS account.',
        ),
      ),
    ]),
    ProviderType: v.intersect([
      ProviderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
        ),
      ),
    ]),
    ProviderEndpoint: v.intersect([
      UrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'The endpoint of the infrastructure to be represented by the host after it is created.',
        ),
      ),
    ]),
    VpcConfiguration: v.optional(
      v.intersect([
        VpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
  }),
  v.metadata({ ref: 'CreateHostInput' }),
)

export type CreateHostInput = v.InferOutput<typeof CreateHostInputSchema>

export const DeleteConnectionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectionOutput' }),
)

export type DeleteConnectionOutput = v.InferOutput<typeof DeleteConnectionOutputSchema>

export const DeleteConnectionInputSchema = v.pipe(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteConnectionInput' }),
)

export type DeleteConnectionInput = v.InferOutput<typeof DeleteConnectionInputSchema>

export const DeleteHostOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteHostOutput' }),
)

export type DeleteHostOutput = v.InferOutput<typeof DeleteHostOutputSchema>

export const DeleteHostInputSchema = v.pipe(
  v.object({
    HostArn: v.intersect([
      HostArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteHostInput' }),
)

export type DeleteHostInput = v.InferOutput<typeof DeleteHostInputSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ConnectionStatusSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'ERROR']),
  v.metadata({ ref: 'ConnectionStatus' }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConnectionName: v.intersect([
          ConnectionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the connection. Connection names must be unique in an AWS user account.',
            ),
          ),
        ]),
        ConnectionArn: v.intersect([
          ConnectionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the connection. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
            ),
          ),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the external provider where your third-party code repository is configured.',
            ),
          ),
        ]),
        OwnerAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.',
            ),
          ),
        ]),
        ConnectionStatus: v.intersect([
          ConnectionStatusSchema,
          v.pipe(v.any(), v.description('The current status of the connection. ')),
        ]),
        HostArn: v.intersect([
          HostArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the host associated with the connection.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
    ),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const GetConnectionOutputSchema = v.pipe(
  v.partial(
    v.object({
      Connection: v.intersect([
        ConnectionSchema,
        v.pipe(
          v.any(),
          v.description('The connection details, such as status, owner, and provider type.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetConnectionOutput' }),
)

export type GetConnectionOutput = v.InferOutput<typeof GetConnectionOutputSchema>

export const GetConnectionInputSchema = v.pipe(
  v.object({
    ConnectionArn: v.intersect([
      ConnectionArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a connection.')),
    ]),
  }),
  v.metadata({ ref: 'GetConnectionInput' }),
)

export type GetConnectionInput = v.InferOutput<typeof GetConnectionInputSchema>

export const HostStatusSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'HostStatus' }),
)

export type HostStatus = v.InferOutput<typeof HostStatusSchema>

export const GetHostOutputSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        HostNameSchema,
        v.pipe(v.any(), v.description('The name of the requested host.')),
      ]),
      Status: v.intersect([
        HostStatusSchema,
        v.pipe(v.any(), v.description('The status of the requested host.')),
      ]),
      ProviderType: v.intersect([
        ProviderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The provider type of the requested host, such as GitHub Enterprise Server.',
          ),
        ),
      ]),
      ProviderEndpoint: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description('The endpoint of the infrastructure represented by the requested host.'),
        ),
      ]),
      VpcConfiguration: v.intersect([
        VpcConfigurationSchema,
        v.pipe(v.any(), v.description('The VPC configuration of the requested host.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetHostOutput' }),
)

export type GetHostOutput = v.InferOutput<typeof GetHostOutputSchema>

export const GetHostInputSchema = v.pipe(
  v.object({
    HostArn: v.intersect([
      HostArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the requested host.')),
    ]),
  }),
  v.metadata({ ref: 'GetHostInput' }),
)

export type GetHostInput = v.InferOutput<typeof GetHostInputSchema>

export const ConnectionListSchema = v.pipe(
  v.array(ConnectionSchema),
  v.metadata({ ref: 'ConnectionList' }),
)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListConnectionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Connections: v.intersect([
        ConnectionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of connections and the details for each connection, such as status, owner, and provider type.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used in the next <code>ListConnections</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConnectionsOutput' }),
)

export type ListConnectionsOutput = v.InferOutput<typeof ListConnectionsOutputSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListConnectionsInputSchema = v.pipe(
  v.partial(
    v.object({
      ProviderTypeFilter: v.intersect([
        ProviderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
          ),
        ),
      ]),
      HostArnFilter: v.intersect([
        HostArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of connections to those associated with a specified host.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConnectionsInput' }),
)

export type ListConnectionsInput = v.InferOutput<typeof ListConnectionsInputSchema>

export const HostStatusMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'HostStatusMessage' }))

export type HostStatusMessage = v.InferOutput<typeof HostStatusMessageSchema>

export const HostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          HostNameSchema,
          v.pipe(v.any(), v.description('The name of the host.')),
        ]),
        HostArn: v.intersect([
          HostArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host.')),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
            ),
          ),
        ]),
        ProviderEndpoint: v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint of the infrastructure where your provider type is installed.',
            ),
          ),
        ]),
        VpcConfiguration: v.intersect([
          VpcConfigurationSchema,
          v.pipe(v.any(), v.description('The VPC configuration provisioned for the host.')),
        ]),
        Status: v.intersect([
          HostStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the host, such as PENDING, AVAILABLE, VPC_CONFIG_DELETING, VPC_CONFIG_INITIALIZING, and VPC_CONFIG_FAILED_INITIALIZATION.',
            ),
          ),
        ]),
        StatusMessage: v.intersect([
          HostStatusMessageSchema,
          v.pipe(v.any(), v.description('The status description for the host.')),
        ]),
      }),
    ),
    v.description(
      '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'Host' }),
)

export type Host = v.InferOutput<typeof HostSchema>

export const HostListSchema = v.pipe(v.array(HostSchema), v.metadata({ ref: 'HostList' }))

export type HostList = v.InferOutput<typeof HostListSchema>

export const ListHostsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Hosts: v.intersect([
        HostListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of hosts and the details for each host, such as status, endpoint, and provider type.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token that can be used in the next <code>ListHosts</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListHostsOutput' }),
)

export type ListHostsOutput = v.InferOutput<typeof ListHostsOutputSchema>

export const ListHostsInputSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListHostsInput' }),
)

export type ListHostsInput = v.InferOutput<typeof ListHostsInputSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tag key and value pairs associated with the specified resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
    v.minCodePoints(1),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'AmazonResourceName' }),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceOutput' }),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags you want to modify or add to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceOutput' }),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource to remove tags from.'),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description('The list of keys for the tags to be removed from the resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateHostOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateHostOutput' }),
)

export type UpdateHostOutput = v.InferOutput<typeof UpdateHostOutputSchema>

export const UpdateHostInputSchema = v.pipe(
  v.object({
    HostArn: v.intersect([
      HostArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host to be updated.')),
    ]),
    ProviderEndpoint: v.optional(
      v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('The URL or endpoint of the host to be updated.')),
      ]),
    ),
    VpcConfiguration: v.optional(
      v.intersect([
        VpcConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateHostInput' }),
)

export type UpdateHostInput = v.InferOutput<typeof UpdateHostInputSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const UnsupportedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperationException' }),
)

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
