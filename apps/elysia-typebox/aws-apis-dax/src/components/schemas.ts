import { t } from 'elysia'

export const StringSchema = t.String()

export const IntegerOptionalSchema = t.Integer({ maximum: 9007199254740991 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const EndpointSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    URL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the information required for client programs to connect to the endpoint for a DAX cluster.',
  },
)

export const NodeIdentifierListSchema = t.Array(StringSchema)

export const TStampSchema = t.Date()

export const NodeSchema = t.Object(
  {
    NodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    NodeCreateTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroupStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents an individual node within a DAX cluster.' },
)

export const NodeListSchema = t.Array(NodeSchema)

export const NotificationConfigurationSchema = t.Object(
  {
    TopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TopicStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
  },
)

export const SecurityGroupMembershipSchema = t.Object(
  {
    SecurityGroupIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An individual VPC security group and its status.' },
)

export const SecurityGroupMembershipListSchema = t.Array(SecurityGroupMembershipSchema)

export const ParameterGroupStatusSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterApplyStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeIdsToReboot: t.Optional(t.Intersect([NodeIdentifierListSchema, t.Unknown()])),
  },
  { description: 'The status of a parameter group.' },
)

export const SSEStatusSchema = t.UnionEnum(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED'], {
  default: undefined,
})

export const SSEDescriptionSchema = t.Object(
  { Status: t.Optional(t.Intersect([SSEStatusSchema, t.Unknown()])) },
  {
    description:
      'The description of the server-side encryption status on the specified DAX cluster.',
  },
)

export const ClusterEndpointEncryptionTypeSchema = t.UnionEnum(['NONE', 'TLS'], {
  default: undefined,
})

export const ClusterSchema = t.Object(
  {
    ClusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    ActiveNodes: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClusterDiscoveryEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    NodeIdsToRemove: t.Optional(t.Intersect([NodeIdentifierListSchema, t.Unknown()])),
    Nodes: t.Optional(t.Intersect([NodeListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
    SubnetGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupMembershipListSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroup: t.Optional(t.Intersect([ParameterGroupStatusSchema, t.Unknown()])),
    SSEDescription: t.Optional(t.Intersect([SSEDescriptionSchema, t.Unknown()])),
    ClusterEndpointEncryptionType: t.Optional(
      t.Intersect([ClusterEndpointEncryptionTypeSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains all of the attributes of a specific DAX cluster.' },
)

export const CreateClusterResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const AvailabilityZoneListSchema = t.Array(StringSchema)

export const SecurityGroupIdentifierListSchema = t.Array(StringSchema)

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A description of a tag. Every tag is a key-value pair. You can add up to 50 tags to a single DAX cluster.</p> <p>AWS-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code>.</p> <p>You cannot backdate the application of a tag.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const SSEEnabledSchema = t.Boolean()

export const SSESpecificationSchema = t.Object(
  { Enabled: t.Intersect([SSEEnabledSchema, t.Unknown()]) },
  { description: 'Represents the settings used to enable server-side encryption.' },
)

export const CreateClusterRequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringSchema, t.Unknown()]),
    NodeType: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReplicationFactor: t.Intersect([IntegerSchema, t.Unknown()]),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
    SubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdentifierListSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IamRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    SSESpecification: t.Optional(t.Intersect([SSESpecificationSchema, t.Unknown()])),
    ClusterEndpointEncryptionType: t.Optional(
      t.Intersect([ClusterEndpointEncryptionTypeSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateClusterRequest' },
)

export const ClusterAlreadyExistsFaultSchema = t.Unknown()

export const InvalidClusterStateFaultSchema = t.Unknown()

export const InsufficientClusterCapacityFaultSchema = t.Unknown()

export const SubnetGroupNotFoundFaultSchema = t.Unknown()

export const InvalidParameterGroupStateFaultSchema = t.Unknown()

export const ParameterGroupNotFoundFaultSchema = t.Unknown()

export const ClusterQuotaForCustomerExceededFaultSchema = t.Unknown()

export const NodeQuotaForClusterExceededFaultSchema = t.Unknown()

export const NodeQuotaForCustomerExceededFaultSchema = t.Unknown()

export const InvalidVPCNetworkStateFaultSchema = t.Unknown()

export const TagQuotaPerResourceExceededSchema = t.Unknown()

export const ServiceLinkedRoleNotFoundFaultSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ParameterGroupSchema = t.Object(
  {
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'A named set of parameters that are applied to all of the nodes in a DAX cluster.',
  },
)

export const CreateParameterGroupResponseSchema = t.Object({
  ParameterGroup: t.Optional(t.Intersect([ParameterGroupSchema, t.Unknown()])),
})

export const CreateParameterGroupRequestSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateParameterGroupRequest' },
)

export const ParameterGroupQuotaExceededFaultSchema = t.Unknown()

export const ParameterGroupAlreadyExistsFaultSchema = t.Unknown()

export const SubnetSchema = t.Object(
  {
    SubnetIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the subnet associated with a DAX cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with DAX.',
  },
)

export const SubnetListSchema = t.Array(SubnetSchema)

export const SubnetGroupSchema = t.Object(
  {
    SubnetGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Subnets: t.Optional(t.Intersect([SubnetListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of one of the following actions:</p> <ul> <li> <p> <i>CreateSubnetGroup</i> </p> </li> <li> <p> <i>ModifySubnetGroup</i> </p> </li> </ul>',
  },
)

export const CreateSubnetGroupResponseSchema = t.Object({
  SubnetGroup: t.Optional(t.Intersect([SubnetGroupSchema, t.Unknown()])),
})

export const SubnetIdentifierListSchema = t.Array(StringSchema)

export const CreateSubnetGroupRequestSchema = t.Object(
  {
    SubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdentifierListSchema, t.Unknown()]),
  },
  { title: 'CreateSubnetGroupRequest' },
)

export const SubnetGroupAlreadyExistsFaultSchema = t.Unknown()

export const SubnetGroupQuotaExceededFaultSchema = t.Unknown()

export const SubnetQuotaExceededFaultSchema = t.Unknown()

export const InvalidSubnetSchema = t.Unknown()

export const DecreaseReplicationFactorResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const DecreaseReplicationFactorRequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringSchema, t.Unknown()]),
    NewReplicationFactor: t.Intersect([IntegerSchema, t.Unknown()]),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
    NodeIdsToRemove: t.Optional(t.Intersect([NodeIdentifierListSchema, t.Unknown()])),
  },
  { title: 'DecreaseReplicationFactorRequest' },
)

export const ClusterNotFoundFaultSchema = t.Unknown()

export const NodeNotFoundFaultSchema = t.Unknown()

export const DeleteClusterResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const DeleteClusterRequestSchema = t.Object(
  { ClusterName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteClusterRequest' },
)

export const DeleteParameterGroupResponseSchema = t.Object({
  DeletionMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteParameterGroupRequestSchema = t.Object(
  { ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteParameterGroupRequest' },
)

export const DeleteSubnetGroupResponseSchema = t.Object({
  DeletionMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteSubnetGroupRequestSchema = t.Object(
  { SubnetGroupName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteSubnetGroupRequest' },
)

export const SubnetGroupInUseFaultSchema = t.Unknown()

export const ClusterListSchema = t.Array(ClusterSchema)

export const DescribeClustersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Clusters: t.Optional(t.Intersect([ClusterListSchema, t.Unknown()])),
})

export const ClusterNameListSchema = t.Array(StringSchema)

export const DescribeClustersRequestSchema = t.Object(
  {
    ClusterNames: t.Optional(t.Intersect([ClusterNameListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeClustersRequest' },
)

export const ParameterTypeSchema = t.UnionEnum(['DEFAULT', 'NODE_TYPE_SPECIFIC'], {
  default: undefined,
})

export const NodeTypeSpecificValueSchema = t.Object(
  {
    NodeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents a parameter value that is applicable to a particular node type.' },
)

export const NodeTypeSpecificValueListSchema = t.Array(NodeTypeSpecificValueSchema)

export const IsModifiableSchema = t.UnionEnum(['TRUE', 'FALSE', 'CONDITIONAL'], {
  default: undefined,
})

export const ChangeTypeSchema = t.UnionEnum(['IMMEDIATE', 'REQUIRES_REBOOT'], {
  default: undefined,
})

export const ParameterSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterType: t.Optional(t.Intersect([ParameterTypeSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeTypeSpecificValues: t.Optional(t.Intersect([NodeTypeSpecificValueListSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsModifiable: t.Optional(t.Intersect([IsModifiableSchema, t.Unknown()])),
    ChangeType: t.Optional(t.Intersect([ChangeTypeSchema, t.Unknown()])),
  },
  { description: 'Describes an individual setting that controls some aspect of DAX behavior.' },
)

export const ParameterListSchema = t.Array(ParameterSchema)

export const DescribeDefaultParametersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
})

export const DescribeDefaultParametersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDefaultParametersRequest' },
)

export const SourceTypeSchema = t.UnionEnum(['CLUSTER', 'PARAMETER_GROUP', 'SUBNET_GROUP'], {
  default: undefined,
})

export const EventSchema = t.Object(
  {
    SourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Date: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a DAX cluster, adding or removing a node, or rebooting a node.',
  },
)

export const EventListSchema = t.Array(EventSchema)

export const DescribeEventsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
})

export const DescribeEventsRequestSchema = t.Object(
  {
    SourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TStampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsRequest' },
)

export const ParameterGroupListSchema = t.Array(ParameterGroupSchema)

export const DescribeParameterGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ParameterGroups: t.Optional(t.Intersect([ParameterGroupListSchema, t.Unknown()])),
})

export const ParameterGroupNameListSchema = t.Array(StringSchema)

export const DescribeParameterGroupsRequestSchema = t.Object(
  {
    ParameterGroupNames: t.Optional(t.Intersect([ParameterGroupNameListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeParameterGroupsRequest' },
)

export const DescribeParametersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([ParameterListSchema, t.Unknown()])),
})

export const DescribeParametersRequestSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeParametersRequest' },
)

export const SubnetGroupListSchema = t.Array(SubnetGroupSchema)

export const DescribeSubnetGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SubnetGroups: t.Optional(t.Intersect([SubnetGroupListSchema, t.Unknown()])),
})

export const SubnetGroupNameListSchema = t.Array(StringSchema)

export const DescribeSubnetGroupsRequestSchema = t.Object(
  {
    SubnetGroupNames: t.Optional(t.Intersect([SubnetGroupNameListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeSubnetGroupsRequest' },
)

export const IncreaseReplicationFactorResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const IncreaseReplicationFactorRequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringSchema, t.Unknown()]),
    NewReplicationFactor: t.Intersect([IntegerSchema, t.Unknown()]),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
  },
  { title: 'IncreaseReplicationFactorRequest' },
)

export const ListTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsRequestSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListTagsRequest' },
)

export const InvalidARNFaultSchema = t.Unknown()

export const RebootNodeResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const RebootNodeRequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringSchema, t.Unknown()]),
    NodeId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RebootNodeRequest' },
)

export const TagResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const KeyListSchema = t.Array(StringSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([KeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const TagNotFoundFaultSchema = t.Unknown()

export const UpdateClusterResponseSchema = t.Object({
  Cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const UpdateClusterRequestSchema = t.Object(
  {
    ClusterName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PreferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NotificationTopicStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdentifierListSchema, t.Unknown()])),
  },
  { title: 'UpdateClusterRequest' },
)

export const UpdateParameterGroupResponseSchema = t.Object({
  ParameterGroup: t.Optional(t.Intersect([ParameterGroupSchema, t.Unknown()])),
})

export const ParameterNameValueSchema = t.Object(
  {
    ParameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ParameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An individual DAX parameter.' },
)

export const ParameterNameValueListSchema = t.Array(ParameterNameValueSchema)

export const UpdateParameterGroupRequestSchema = t.Object(
  {
    ParameterGroupName: t.Intersect([StringSchema, t.Unknown()]),
    ParameterNameValues: t.Intersect([ParameterNameValueListSchema, t.Unknown()]),
  },
  { title: 'UpdateParameterGroupRequest' },
)

export const UpdateSubnetGroupResponseSchema = t.Object({
  SubnetGroup: t.Optional(t.Intersect([SubnetGroupSchema, t.Unknown()])),
})

export const UpdateSubnetGroupRequestSchema = t.Object(
  {
    SubnetGroupName: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdentifierListSchema, t.Unknown()])),
  },
  { title: 'UpdateSubnetGroupRequest' },
)

export const SubnetInUseSchema = t.Unknown()
