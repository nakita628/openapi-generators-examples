import { Type, type Static } from 'typebox'

export const ConnectionArnSchema = Type.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 0,
  maxLength: 256,
})

export type ConnectionArn = Static<typeof ConnectionArnSchema>

export const TagKeySchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ pattern: '.*', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key." })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
  },
  {
    description:
      '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateConnectionOutputSchema = Type.Object({
  ConnectionArn: Type.Intersect([
    ConnectionArnSchema,
    Type.Any({
      description:
        '<p>The Amazon Resource Name (ARN) of the connection to be created. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'Specifies the tags applied to the resource.' }),
    ]),
  ),
})

export type CreateConnectionOutput = Static<typeof CreateConnectionOutputSchema>

export const ProviderTypeSchema = Type.Union([
  Type.Literal('Bitbucket'),
  Type.Literal('GitHub'),
  Type.Literal('GitHubEnterpriseServer'),
])

export type ProviderType = Static<typeof ProviderTypeSchema>

export const ConnectionNameSchema = Type.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 32,
})

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const HostArnSchema = Type.String({
  pattern: 'arn:aws(-[\\w]+)*:codestar-connections:.+:[0-9]{12}:host\\/.+',
  minLength: 0,
  maxLength: 256,
})

export type HostArn = Static<typeof HostArnSchema>

export const CreateConnectionInputSchema = Type.Object({
  ProviderType: Type.Optional(
    Type.Intersect([
      ProviderTypeSchema,
      Type.Any({
        description:
          'The name of the external provider where your third-party code repository is configured.',
      }),
    ]),
  ),
  ConnectionName: Type.Intersect([
    ConnectionNameSchema,
    Type.Any({
      description:
        'The name of the connection to be created. The name must be unique in the calling AWS account.',
    }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The key-value pair to use when tagging the resource.' }),
    ]),
  ),
  HostArn: Type.Optional(
    Type.Intersect([
      HostArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the host associated with the connection to be created.',
      }),
    ]),
  ),
})

export type CreateConnectionInput = Static<typeof CreateConnectionInputSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceUnavailableExceptionSchema = Type.Any()

export type ResourceUnavailableException = Static<typeof ResourceUnavailableExceptionSchema>

export const CreateHostOutputSchema = Type.Object({
  HostArn: Type.Optional(
    Type.Intersect([
      HostArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the host to be created.' }),
    ]),
  ),
  Tags: Type.Optional(TagListSchema),
})

export type CreateHostOutput = Static<typeof CreateHostOutputSchema>

export const HostNameSchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export type HostName = Static<typeof HostNameSchema>

export const UrlSchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export type Url = Static<typeof UrlSchema>

export const VpcIdSchema = Type.String({
  pattern: 'vpc-\\w{8}(\\w{9})?',
  minLength: 12,
  maxLength: 21,
})

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({
  pattern: 'subnet-\\w{8}(\\w{9})?',
  minLength: 15,
  maxLength: 24,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { minItems: 1, maxItems: 10 })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({
  pattern: 'sg-\\w{8}(\\w{9})?',
  minLength: 11,
  maxLength: 20,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 10,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const TlsCertificateSchema = Type.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 16384,
})

export type TlsCertificate = Static<typeof TlsCertificateSchema>

export const VpcConfigurationSchema = Type.Object(
  {
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({
        description:
          'The ID of the Amazon VPC connected to the infrastructure where your provider type is installed.',
      }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'The ID of the subnet or subnets associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description:
          'The ID of the security group or security groups associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
      }),
    ]),
    TlsCertificate: Type.Optional(
      Type.Intersect([
        TlsCertificateSchema,
        Type.Any({
          description:
            'The value of the Transport Layer Security (TLS) certificate associated with the infrastructure where your provider type is installed.',
        }),
      ]),
    ),
  },
  { description: 'The VPC configuration provisioned for the host.' },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const CreateHostInputSchema = Type.Object({
  Name: Type.Intersect([
    HostNameSchema,
    Type.Any({
      description:
        'The name of the host to be created. The name must be unique in the calling AWS account.',
    }),
  ]),
  ProviderType: Type.Intersect([
    ProviderTypeSchema,
    Type.Any({
      description:
        'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
    }),
  ]),
  ProviderEndpoint: Type.Intersect([
    UrlSchema,
    Type.Any({
      description:
        'The endpoint of the infrastructure to be represented by the host after it is created.',
    }),
  ]),
  VpcConfiguration: Type.Optional(
    Type.Intersect([
      VpcConfigurationSchema,
      Type.Any({
        description:
          'The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
      }),
    ]),
  ),
  Tags: Type.Optional(TagListSchema),
})

export type CreateHostInput = Static<typeof CreateHostInputSchema>

export const DeleteConnectionOutputSchema = Type.Object({})

export type DeleteConnectionOutput = Static<typeof DeleteConnectionOutputSchema>

export const DeleteConnectionInputSchema = Type.Object({
  ConnectionArn: Type.Intersect([
    ConnectionArnSchema,
    Type.Any({
      description:
        '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    }),
  ]),
})

export type DeleteConnectionInput = Static<typeof DeleteConnectionInputSchema>

export const DeleteHostOutputSchema = Type.Object({})

export type DeleteHostOutput = Static<typeof DeleteHostOutputSchema>

export const DeleteHostInputSchema = Type.Object({
  HostArn: Type.Intersect([
    HostArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the host to be deleted.' }),
  ]),
})

export type DeleteHostInput = Static<typeof DeleteHostInputSchema>

export const AccountIdSchema = Type.String({ pattern: '[0-9]{12}', minLength: 12, maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const ConnectionStatusSchema = Type.Union([
  Type.Literal('PENDING'),
  Type.Literal('AVAILABLE'),
  Type.Literal('ERROR'),
])

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ConnectionSchema = Type.Object(
  {
    ConnectionName: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'The name of the connection. Connection names must be unique in an AWS user account.',
        }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the connection. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
        }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({
          description:
            'The name of the external provider where your third-party code repository is configured.',
        }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The identifier of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.',
        }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        ConnectionStatusSchema,
        Type.Any({ description: 'The current status of the connection. ' }),
      ]),
    ),
    HostArn: Type.Optional(
      Type.Intersect([
        HostArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the host associated with the connection.',
        }),
      ]),
    ),
  },
  {
    description:
      '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const GetConnectionOutputSchema = Type.Object({
  Connection: Type.Optional(
    Type.Intersect([
      ConnectionSchema,
      Type.Any({
        description: 'The connection details, such as status, owner, and provider type.',
      }),
    ]),
  ),
})

export type GetConnectionOutput = Static<typeof GetConnectionOutputSchema>

export const GetConnectionInputSchema = Type.Object({
  ConnectionArn: Type.Intersect([
    ConnectionArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of a connection.' }),
  ]),
})

export type GetConnectionInput = Static<typeof GetConnectionInputSchema>

export const HostStatusSchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 64 })

export type HostStatus = Static<typeof HostStatusSchema>

export const GetHostOutputSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([HostNameSchema, Type.Any({ description: 'The name of the requested host.' })]),
  ),
  Status: Type.Optional(
    Type.Intersect([
      HostStatusSchema,
      Type.Any({ description: 'The status of the requested host.' }),
    ]),
  ),
  ProviderType: Type.Optional(
    Type.Intersect([
      ProviderTypeSchema,
      Type.Any({
        description: 'The provider type of the requested host, such as GitHub Enterprise Server.',
      }),
    ]),
  ),
  ProviderEndpoint: Type.Optional(
    Type.Intersect([
      UrlSchema,
      Type.Any({
        description: 'The endpoint of the infrastructure represented by the requested host.',
      }),
    ]),
  ),
  VpcConfiguration: Type.Optional(
    Type.Intersect([
      VpcConfigurationSchema,
      Type.Any({ description: 'The VPC configuration of the requested host.' }),
    ]),
  ),
})

export type GetHostOutput = Static<typeof GetHostOutputSchema>

export const GetHostInputSchema = Type.Object({
  HostArn: Type.Intersect([
    HostArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the requested host.' }),
  ]),
})

export type GetHostInput = Static<typeof GetHostInputSchema>

export const ConnectionListSchema = Type.Array(ConnectionSchema)

export type ConnectionList = Static<typeof ConnectionListSchema>

export const NextTokenSchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 1024 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListConnectionsOutputSchema = Type.Object({
  Connections: Type.Optional(
    Type.Intersect([
      ConnectionListSchema,
      Type.Any({
        description:
          'A list of connections and the details for each connection, such as status, owner, and provider type.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'A token that can be used in the next <code>ListConnections</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
      }),
    ]),
  ),
})

export type ListConnectionsOutput = Static<typeof ListConnectionsOutputSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListConnectionsInputSchema = Type.Object({
  ProviderTypeFilter: Type.Optional(
    Type.Intersect([
      ProviderTypeSchema,
      Type.Any({
        description:
          'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
      }),
    ]),
  ),
  HostArnFilter: Type.Optional(
    Type.Intersect([
      HostArnSchema,
      Type.Any({
        description: 'Filters the list of connections to those associated with a specified host.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.',
      }),
    ]),
  ),
})

export type ListConnectionsInput = Static<typeof ListConnectionsInputSchema>

export const HostStatusMessageSchema = Type.String()

export type HostStatusMessage = Static<typeof HostStatusMessageSchema>

export const HostSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([HostNameSchema, Type.Any({ description: 'The name of the host.' })]),
    ),
    HostArn: Type.Optional(
      Type.Intersect([
        HostArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the host.' }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({
          description:
            'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
        }),
      ]),
    ),
    ProviderEndpoint: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The endpoint of the infrastructure where your provider type is installed.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({ description: 'The VPC configuration provisioned for the host.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        HostStatusSchema,
        Type.Any({
          description:
            'The status of the host, such as PENDING, AVAILABLE, VPC_CONFIG_DELETING, VPC_CONFIG_INITIALIZING, and VPC_CONFIG_FAILED_INITIALIZATION.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        HostStatusMessageSchema,
        Type.Any({ description: 'The status description for the host.' }),
      ]),
    ),
  },
  {
    description:
      '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
  },
)

export type Host = Static<typeof HostSchema>

export const HostListSchema = Type.Array(HostSchema)

export type HostList = Static<typeof HostListSchema>

export const ListHostsOutputSchema = Type.Object({
  Hosts: Type.Optional(
    Type.Intersect([
      HostListSchema,
      Type.Any({
        description:
          'A list of hosts and the details for each host, such as status, endpoint, and provider type.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'A token that can be used in the next <code>ListHosts</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
      }),
    ]),
  ),
})

export type ListHostsOutput = Static<typeof ListHostsOutputSchema>

export const ListHostsInputSchema = Type.Object({
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.',
      }),
    ]),
  ),
})

export type ListHostsInput = Static<typeof ListHostsInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({
        description: 'A list of tag key and value pairs associated with the specified resource.',
      }),
    ]),
  ),
})

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = Type.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceInputSchema = Type.Object({
  ResourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
    }),
  ]),
})

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const TagResourceOutputSchema = Type.Object({})

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object({
  ResourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
    }),
  ]),
  Tags: Type.Intersect([
    TagListSchema,
    Type.Any({ description: 'The tags you want to modify or add to the resource.' }),
  ]),
})

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({})

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object({
  ResourceArn: Type.Intersect([
    AmazonResourceNameSchema,
    Type.Any({
      description: 'The Amazon Resource Name (ARN) of the resource to remove tags from.',
    }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({ description: 'The list of keys for the tags to be removed from the resource.' }),
  ]),
})

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateHostOutputSchema = Type.Object({})

export type UpdateHostOutput = Static<typeof UpdateHostOutputSchema>

export const UpdateHostInputSchema = Type.Object({
  HostArn: Type.Intersect([
    HostArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the host to be updated.' }),
  ]),
  ProviderEndpoint: Type.Optional(
    Type.Intersect([
      UrlSchema,
      Type.Any({ description: 'The URL or endpoint of the host to be updated.' }),
    ]),
  ),
  VpcConfiguration: Type.Optional(
    Type.Intersect([
      VpcConfigurationSchema,
      Type.Any({
        description:
          'The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
      }),
    ]),
  ),
})

export type UpdateHostInput = Static<typeof UpdateHostInputSchema>

export const ConflictExceptionSchema = Type.Any()

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const UnsupportedOperationExceptionSchema = Type.Any()

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
