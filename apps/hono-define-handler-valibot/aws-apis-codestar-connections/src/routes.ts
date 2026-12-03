import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConnectionArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ConnectionArn = v.InferOutput<typeof ConnectionArnSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
  }),
  v.description(
    '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateConnectionOutputSchema = v.object({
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
})

export type CreateConnectionOutput = v.InferOutput<typeof CreateConnectionOutputSchema>

export const ProviderTypeSchema = v.picklist(['Bitbucket', 'GitHub', 'GitHubEnterpriseServer'])

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const ConnectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type ConnectionName = v.InferOutput<typeof ConnectionNameSchema>

export const HostArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:codestar-connections:.+:[0-9]{12}:host\/.+/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type HostArn = v.InferOutput<typeof HostArnSchema>

export const CreateConnectionInputSchema = v.object({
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
})

export type CreateConnectionInput = v.InferOutput<typeof CreateConnectionInputSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceUnavailableExceptionSchema = v.any()

export type ResourceUnavailableException = v.InferOutput<typeof ResourceUnavailableExceptionSchema>

export const CreateHostOutputSchema = v.partial(
  v.object({
    HostArn: v.intersect([
      HostArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host to be created.')),
    ]),
    Tags: TagListSchema,
  }),
)

export type CreateHostOutput = v.InferOutput<typeof CreateHostOutputSchema>

export const HostNameSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type HostName = v.InferOutput<typeof HostNameSchema>

export const UrlSchema = v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(512))

export type Url = v.InferOutput<typeof UrlSchema>

export const VpcIdSchema = v.pipe(
  v.string(),
  v.regex(/vpc-\w{8}(\w{9})?/),
  v.minCodePoints(12),
  v.maxCodePoints(21),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.string(),
  v.regex(/subnet-\w{8}(\w{9})?/),
  v.minCodePoints(15),
  v.maxCodePoints(24),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(10))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/sg-\w{8}(\w{9})?/),
  v.minCodePoints(11),
  v.maxCodePoints(20),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const TlsCertificateSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type TlsCertificate = v.InferOutput<typeof TlsCertificateSchema>

export const VpcConfigurationSchema = v.pipe(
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
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const CreateHostInputSchema = v.object({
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
})

export type CreateHostInput = v.InferOutput<typeof CreateHostInputSchema>

export const DeleteConnectionOutputSchema = v.partial(v.object({}))

export type DeleteConnectionOutput = v.InferOutput<typeof DeleteConnectionOutputSchema>

export const DeleteConnectionInputSchema = v.object({
  ConnectionArn: v.intersect([
    ConnectionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
      ),
    ),
  ]),
})

export type DeleteConnectionInput = v.InferOutput<typeof DeleteConnectionInputSchema>

export const DeleteHostOutputSchema = v.partial(v.object({}))

export type DeleteHostOutput = v.InferOutput<typeof DeleteHostOutputSchema>

export const DeleteHostInputSchema = v.object({
  HostArn: v.intersect([
    HostArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the host to be deleted.')),
  ]),
})

export type DeleteHostInput = v.InferOutput<typeof DeleteHostInputSchema>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/[0-9]{12}/), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ConnectionStatusSchema = v.picklist(['PENDING', 'AVAILABLE', 'ERROR'])

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const ConnectionSchema = v.pipe(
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
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const GetConnectionOutputSchema = v.partial(
  v.object({
    Connection: v.intersect([
      ConnectionSchema,
      v.pipe(
        v.any(),
        v.description('The connection details, such as status, owner, and provider type.'),
      ),
    ]),
  }),
)

export type GetConnectionOutput = v.InferOutput<typeof GetConnectionOutputSchema>

export const GetConnectionInputSchema = v.object({
  ConnectionArn: v.intersect([
    ConnectionArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a connection.')),
  ]),
})

export type GetConnectionInput = v.InferOutput<typeof GetConnectionInputSchema>

export const HostStatusSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type HostStatus = v.InferOutput<typeof HostStatusSchema>

export const GetHostOutputSchema = v.partial(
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
        v.description('The provider type of the requested host, such as GitHub Enterprise Server.'),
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
)

export type GetHostOutput = v.InferOutput<typeof GetHostOutputSchema>

export const GetHostInputSchema = v.object({
  HostArn: v.intersect([
    HostArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the requested host.')),
  ]),
})

export type GetHostInput = v.InferOutput<typeof GetHostInputSchema>

export const ConnectionListSchema = v.array(ConnectionSchema)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListConnectionsOutputSchema = v.partial(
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
)

export type ListConnectionsOutput = v.InferOutput<typeof ListConnectionsOutputSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListConnectionsInputSchema = v.partial(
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
        v.description('Filters the list of connections to those associated with a specified host.'),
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
)

export type ListConnectionsInput = v.InferOutput<typeof ListConnectionsInputSchema>

export const HostStatusMessageSchema = v.string()

export type HostStatusMessage = v.InferOutput<typeof HostStatusMessageSchema>

export const HostSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([HostNameSchema, v.pipe(v.any(), v.description('The name of the host.'))]),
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
)

export type Host = v.InferOutput<typeof HostSchema>

export const HostListSchema = v.array(HostSchema)

export type HostList = v.InferOutput<typeof HostListSchema>

export const ListHostsOutputSchema = v.partial(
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
)

export type ListHostsOutput = v.InferOutput<typeof ListHostsOutputSchema>

export const ListHostsInputSchema = v.partial(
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
)

export type ListHostsInput = v.InferOutput<typeof ListHostsInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag key and value pairs associated with the specified resource.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceInputSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
      ),
    ),
  ]),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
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
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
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
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateHostOutputSchema = v.partial(v.object({}))

export type UpdateHostOutput = v.InferOutput<typeof UpdateHostOutputSchema>

export const UpdateHostInputSchema = v.object({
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
})

export type UpdateHostInput = v.InferOutput<typeof UpdateHostInputSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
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

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
      ),
    }),
    json: CreateConnectionInputSchema,
    response: CreateConnectionOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
      ),
    }),
    json: CreateHostInputSchema,
    response: CreateHostOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
      ),
    }),
    json: DeleteConnectionInputSchema,
    response: DeleteConnectionOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
      ),
    }),
    json: DeleteHostInputSchema,
    response: DeleteHostOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
      ),
    }),
    json: GetConnectionInputSchema,
    response: GetConnectionOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
      ),
    }),
    json: GetHostInputSchema,
    response: GetHostOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
      ),
    }),
    json: ListConnectionsInputSchema,
    response: ListConnectionsOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
      ),
    }),
    json: ListHostsInputSchema,
    response: ListHostsOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
      ),
    }),
    json: ListTagsForResourceInputSchema,
    response: ListTagsForResourceOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
      ),
    }),
    json: TagResourceInputSchema,
    response: TagResourceOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
      ),
    }),
    json: UntagResourceInputSchema,
    response: UntagResourceOutputSchema,
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
      ),
    }),
    json: UpdateHostInputSchema,
    response: UpdateHostOutputSchema,
  })
