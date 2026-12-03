import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ConnectionArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .min(0)
  .max(256)
  .meta({ ref: 'ConnectionArn' })

export type ConnectionArn = z.infer<typeof ConnectionArnSchema>

export const TagKeySchema = z.string().regex(/.*/).min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().regex(/.*/).min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({
    description:
      '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreateConnectionOutputSchema = z
  .object({
    ConnectionArn: z.intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the connection to be created. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Specifies the tags applied to the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectionOutput' })

export type CreateConnectionOutput = z.infer<typeof CreateConnectionOutputSchema>

export const ProviderTypeSchema = z
  .enum(['Bitbucket', 'GitHub', 'GitHubEnterpriseServer'])
  .meta({ ref: 'ProviderType' })

export type ProviderType = z.infer<typeof ProviderTypeSchema>

export const ConnectionNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(32)
  .meta({ ref: 'ConnectionName' })

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const HostArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:codestar-connections:.+:[0-9]{12}:host\/.+/)
  .min(0)
  .max(256)
  .meta({ ref: 'HostArn' })

export type HostArn = z.infer<typeof HostArnSchema>

export const CreateConnectionInputSchema = z
  .object({
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the external provider where your third-party code repository is configured.',
          }),
      )
      .exactOptional(),
    ConnectionName: z.intersection(
      ConnectionNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the connection to be created. The name must be unique in the calling AWS account.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The key-value pair to use when tagging the resource.' }),
      )
      .exactOptional(),
    HostArn: z
      .intersection(
        HostArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the host associated with the connection to be created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateConnectionInput' })

export type CreateConnectionInput = z.infer<typeof CreateConnectionInputSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceUnavailableException' })

export type ResourceUnavailableException = z.infer<typeof ResourceUnavailableExceptionSchema>

export const CreateHostOutputSchema = z
  .object({
    HostArn: z
      .intersection(
        HostArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the host to be created.' }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ ref: 'CreateHostOutput' })

export type CreateHostOutput = z.infer<typeof CreateHostOutputSchema>

export const HostNameSchema = z.string().regex(/.*/).min(1).max(64).meta({ ref: 'HostName' })

export type HostName = z.infer<typeof HostNameSchema>

export const UrlSchema = z.string().regex(/.*/).min(1).max(512).meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const VpcIdSchema = z
  .string()
  .regex(/vpc-\w{8}(\w{9})?/)
  .min(12)
  .max(21)
  .meta({ ref: 'VpcId' })

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/subnet-\w{8}(\w{9})?/)
  .min(15)
  .max(24)
  .meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).min(1).max(10).meta({ ref: 'SubnetIds' })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/sg-\w{8}(\w{9})?/)
  .min(11)
  .max(20)
  .meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z
  .array(SecurityGroupIdSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'SecurityGroupIds' })

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const TlsCertificateSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(16384)
  .meta({ ref: 'TlsCertificate' })

export type TlsCertificate = z.infer<typeof TlsCertificateSchema>

export const VpcConfigurationSchema = z
  .object({
    VpcId: z.intersection(
      VpcIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Amazon VPC connected to the infrastructure where your provider type is installed.',
        }),
    ),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the subnet or subnets associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the security group or security groups associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
        }),
    ),
    TlsCertificate: z
      .intersection(
        TlsCertificateSchema,
        z
          .any()
          .meta({
            description:
              'The value of the Transport Layer Security (TLS) certificate associated with the infrastructure where your provider type is installed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The VPC configuration provisioned for the host.' })
  .meta({ ref: 'VpcConfiguration' })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const CreateHostInputSchema = z
  .object({
    Name: z.intersection(
      HostNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the host to be created. The name must be unique in the calling AWS account.',
        }),
    ),
    ProviderType: z.intersection(
      ProviderTypeSchema,
      z
        .any()
        .meta({
          description:
            'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
        }),
    ),
    ProviderEndpoint: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The endpoint of the infrastructure to be represented by the host after it is created.',
        }),
    ),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
          }),
      )
      .exactOptional(),
    Tags: TagListSchema.exactOptional(),
  })
  .meta({ ref: 'CreateHostInput' })

export type CreateHostInput = z.infer<typeof CreateHostInputSchema>

export const DeleteConnectionOutputSchema = z.object({}).meta({ ref: 'DeleteConnectionOutput' })

export type DeleteConnectionOutput = z.infer<typeof DeleteConnectionOutputSchema>

export const DeleteConnectionInputSchema = z
  .object({
    ConnectionArn: z.intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
        }),
    ),
  })
  .meta({ ref: 'DeleteConnectionInput' })

export type DeleteConnectionInput = z.infer<typeof DeleteConnectionInputSchema>

export const DeleteHostOutputSchema = z.object({}).meta({ ref: 'DeleteHostOutput' })

export type DeleteHostOutput = z.infer<typeof DeleteHostOutputSchema>

export const DeleteHostInputSchema = z
  .object({
    HostArn: z.intersection(
      HostArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the host to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteHostInput' })

export type DeleteHostInput = z.infer<typeof DeleteHostInputSchema>

export const AccountIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .length(12)
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const ConnectionStatusSchema = z
  .enum(['PENDING', 'AVAILABLE', 'ERROR'])
  .meta({ ref: 'ConnectionStatus' })

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ConnectionSchema = z
  .object({
    ConnectionName: z
      .intersection(
        ConnectionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the connection. Connection names must be unique in an AWS user account.',
          }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the connection. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
          }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the external provider where your third-party code repository is configured.',
          }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.',
          }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        ConnectionStatusSchema,
        z.any().meta({ description: 'The current status of the connection. ' }),
      )
      .exactOptional(),
    HostArn: z
      .intersection(
        HostArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the host associated with the connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
  })
  .meta({ ref: 'Connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const GetConnectionOutputSchema = z
  .object({
    Connection: z
      .intersection(
        ConnectionSchema,
        z
          .any()
          .meta({
            description: 'The connection details, such as status, owner, and provider type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetConnectionOutput' })

export type GetConnectionOutput = z.infer<typeof GetConnectionOutputSchema>

export const GetConnectionInputSchema = z
  .object({
    ConnectionArn: z.intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of a connection.' }),
    ),
  })
  .meta({ ref: 'GetConnectionInput' })

export type GetConnectionInput = z.infer<typeof GetConnectionInputSchema>

export const HostStatusSchema = z.string().regex(/.*/).min(1).max(64).meta({ ref: 'HostStatus' })

export type HostStatus = z.infer<typeof HostStatusSchema>

export const GetHostOutputSchema = z
  .object({
    Name: z
      .intersection(
        HostNameSchema,
        z.any().meta({ description: 'The name of the requested host.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        HostStatusSchema,
        z.any().meta({ description: 'The status of the requested host.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'The provider type of the requested host, such as GitHub Enterprise Server.',
          }),
      )
      .exactOptional(),
    ProviderEndpoint: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The endpoint of the infrastructure represented by the requested host.',
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z.any().meta({ description: 'The VPC configuration of the requested host.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetHostOutput' })

export type GetHostOutput = z.infer<typeof GetHostOutputSchema>

export const GetHostInputSchema = z
  .object({
    HostArn: z.intersection(
      HostArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the requested host.' }),
    ),
  })
  .meta({ ref: 'GetHostInput' })

export type GetHostInput = z.infer<typeof GetHostInputSchema>

export const ConnectionListSchema = z.array(ConnectionSchema).meta({ ref: 'ConnectionList' })

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const NextTokenSchema = z.string().regex(/.*/).min(1).max(1024).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListConnectionsOutputSchema = z
  .object({
    Connections: z
      .intersection(
        ConnectionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of connections and the details for each connection, such as status, owner, and provider type.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that can be used in the next <code>ListConnections</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConnectionsOutput' })

export type ListConnectionsOutput = z.infer<typeof ListConnectionsOutputSchema>

export const MaxResultsSchema = z.int().min(0).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListConnectionsInputSchema = z
  .object({
    ProviderTypeFilter: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
          }),
      )
      .exactOptional(),
    HostArnFilter: z
      .intersection(
        HostArnSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of connections to those associated with a specified host.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListConnectionsInput' })

export type ListConnectionsInput = z.infer<typeof ListConnectionsInputSchema>

export const HostStatusMessageSchema = z.string().meta({ ref: 'HostStatusMessage' })

export type HostStatusMessage = z.infer<typeof HostStatusMessageSchema>

export const HostSchema = z
  .object({
    Name: z
      .intersection(HostNameSchema, z.any().meta({ description: 'The name of the host.' }))
      .exactOptional(),
    HostArn: z
      .intersection(
        HostArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the host.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
          }),
      )
      .exactOptional(),
    ProviderEndpoint: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint of the infrastructure where your provider type is installed.',
          }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z.any().meta({ description: 'The VPC configuration provisioned for the host.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        HostStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the host, such as PENDING, AVAILABLE, VPC_CONFIG_DELETING, VPC_CONFIG_INITIALIZING, and VPC_CONFIG_FAILED_INITIALIZATION.',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        HostStatusMessageSchema,
        z.any().meta({ description: 'The status description for the host.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
  })
  .meta({ ref: 'Host' })

export type Host = z.infer<typeof HostSchema>

export const HostListSchema = z.array(HostSchema).meta({ ref: 'HostList' })

export type HostList = z.infer<typeof HostListSchema>

export const ListHostsOutputSchema = z
  .object({
    Hosts: z
      .intersection(
        HostListSchema,
        z
          .any()
          .meta({
            description:
              'A list of hosts and the details for each host, such as status, endpoint, and provider type.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that can be used in the next <code>ListHosts</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListHostsOutput' })

export type ListHostsOutput = z.infer<typeof ListHostsOutputSchema>

export const ListHostsInputSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListHostsInput' })

export type ListHostsInput = z.infer<typeof ListHostsInputSchema>

export const ListTagsForResourceOutputSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tag key and value pairs associated with the specified resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceInputSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const TagResourceOutputSchema = z.object({}).meta({ ref: 'TagResourceOutput' })

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags you want to modify or add to the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceInput' })

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({}).meta({ ref: 'UntagResourceOutput' })

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the resource to remove tags from.',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({ description: 'The list of keys for the tags to be removed from the resource.' }),
    ),
  })
  .meta({ ref: 'UntagResourceInput' })

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateHostOutputSchema = z.object({}).meta({ ref: 'UpdateHostOutput' })

export type UpdateHostOutput = z.infer<typeof UpdateHostOutputSchema>

export const UpdateHostInputSchema = z
  .object({
    HostArn: z.intersection(
      HostArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the host to be updated.' }),
    ),
    ProviderEndpoint: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The URL or endpoint of the host to be updated.' }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateHostInput' })

export type UpdateHostInput = z.infer<typeof UpdateHostInputSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const UnsupportedOperationExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedOperationException' })

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
