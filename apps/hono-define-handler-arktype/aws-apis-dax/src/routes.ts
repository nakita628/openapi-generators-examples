import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const IntegerOptionalSchema = type('number.integer')

export type IntegerOptional = typeof IntegerOptionalSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const EndpointSchema = type({
  'Address?': type(StringSchema).and(type('unknown').describe('The DNS hostname of the endpoint.')),
  'Port?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port number that applications should use to connect to the endpoint.',
    ),
  ),
  'URL?': type(StringSchema).and(
    type('unknown').describe(
      'The URL that applications should use to connect to the endpoint. The default ports are 8111 for the "dax" protocol and 9111 for the "daxs" protocol.',
    ),
  ),
}).describe(
  'Represents the information required for client programs to connect to the endpoint for a DAX cluster.',
)

export type Endpoint = typeof EndpointSchema.infer

export const NodeIdentifierListSchema = type(StringSchema).array()

export type NodeIdentifierList = typeof NodeIdentifierListSchema.infer

export const TStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TStamp = typeof TStampSchema.infer

export const NodeSchema = type({
  'NodeId?': type(StringSchema).and(
    type('unknown').describe('A system-generated identifier for the node.'),
  ),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.',
    ),
  ),
  'NodeCreateTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The date and time (in UNIX epoch format) when the node was launched.',
    ),
  ),
  'AvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone (AZ) in which the node has been deployed.'),
  ),
  'NodeStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The current status of the node. For example: <code>available</code>.',
    ),
  ),
  'ParameterGroupStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The status of the parameter group associated with this node. For example, <code>in-sync</code>.',
    ),
  ),
}).describe('Represents an individual node within a DAX cluster.')

export type Node = typeof NodeSchema.infer

export const NodeListSchema = type(NodeSchema).array()

export type NodeList = typeof NodeListSchema.infer

export const NotificationConfigurationSchema = type({
  'TopicArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the topic. '),
  ),
  'TopicStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
    ),
  ),
}).describe(
  'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
)

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const SecurityGroupMembershipSchema = type({
  'SecurityGroupIdentifier?': type(StringSchema).and(
    type('unknown').describe('The unique ID for this security group.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The status of this security group.')),
}).describe('An individual VPC security group and its status.')

export type SecurityGroupMembership = typeof SecurityGroupMembershipSchema.infer

export const SecurityGroupMembershipListSchema = type(SecurityGroupMembershipSchema).array()

export type SecurityGroupMembershipList = typeof SecurityGroupMembershipListSchema.infer

export const ParameterGroupStatusSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
  'ParameterApplyStatus?': type(StringSchema).and(
    type('unknown').describe('The status of parameter updates. '),
  ),
  'NodeIdsToReboot?': type(NodeIdentifierListSchema).and(
    type('unknown').describe('The node IDs of one or more nodes to be rebooted.'),
  ),
}).describe('The status of a parameter group.')

export type ParameterGroupStatus = typeof ParameterGroupStatusSchema.infer

export const SSEStatusSchema = type("'ENABLING' | 'ENABLED' | 'DISABLING' | 'DISABLED'")

export type SSEStatus = typeof SSEStatusSchema.infer

export const SSEDescriptionSchema = type({
  'Status?': type(SSEStatusSchema).and(
    type('unknown').describe(
      '<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>',
    ),
  ),
}).describe('The description of the server-side encryption status on the specified DAX cluster.')

export type SSEDescription = typeof SSEDescriptionSchema.infer

export const ClusterEndpointEncryptionTypeSchema = type("'NONE' | 'TLS'")

export type ClusterEndpointEncryptionType = typeof ClusterEndpointEncryptionTypeSchema.infer

export const ClusterSchema = type({
  'ClusterName?': type(StringSchema).and(type('unknown').describe('The name of the DAX cluster.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the cluster.'),
  ),
  'ClusterArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that uniquely identifies the cluster. ',
    ),
  ),
  'TotalNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe('The total number of nodes in the cluster.'),
  ),
  'ActiveNodes?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      'The number of nodes in the cluster that are active (i.e., capable of serving requests).',
    ),
  ),
  'NodeType?': type(StringSchema).and(
    type('unknown').describe(
      'The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)',
    ),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the cluster.')),
  'ClusterDiscoveryEndpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.',
    ),
  ),
  'NodeIdsToRemove?': type(NodeIdentifierListSchema).and(
    type('unknown').describe('A list of nodes to be removed from the cluster.'),
  ),
  'Nodes?': type(NodeListSchema).and(
    type('unknown').describe('A list of nodes that are currently in the cluster.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
    ),
  ),
  'NotificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe(
      'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
    ),
  ),
  'SubnetGroup?': type(StringSchema).and(
    type('unknown').describe('The subnet group where the DAX cluster is running.'),
  ),
  'SecurityGroups?': type(SecurityGroupMembershipListSchema).and(
    type('unknown').describe(
      'A list of security groups, and the status of each, for the nodes in the cluster.',
    ),
  ),
  'IamRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
    ),
  ),
  'ParameterGroup?': type(ParameterGroupStatusSchema).and(
    type('unknown').describe('The parameter group being used by nodes in the cluster.'),
  ),
  'SSEDescription?': type(SSEDescriptionSchema).and(
    type('unknown').describe(
      'The description of the server-side encryption status on the specified DAX cluster.',
    ),
  ),
  'ClusterEndpointEncryptionType?': type(ClusterEndpointEncryptionTypeSchema).and(
    type('unknown').describe(
      "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
    ),
  ),
}).describe('Contains all of the attributes of a specific DAX cluster.')

export type Cluster = typeof ClusterSchema.infer

export const CreateClusterResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('A description of the DAX cluster that you have created.'),
  ),
})

export type CreateClusterResponse = typeof CreateClusterResponseSchema.infer

export const AvailabilityZoneListSchema = type(StringSchema).array()

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const SecurityGroupIdentifierListSchema = type(StringSchema).array()

export type SecurityGroupIdentifierList = typeof SecurityGroupIdentifierListSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(
    type('unknown').describe(
      'The key for the tag. Tag keys are case sensitive. Every DAX cluster can only have one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the tag. Tag values are case-sensitive and can be null. ',
    ),
  ),
}).describe(
  '<p>A description of a tag. Every tag is a key-value pair. You can add up to 50 tags to a single DAX cluster.</p> <p>AWS-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code>.</p> <p>You cannot backdate the application of a tag.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const SSEEnabledSchema = type('boolean')

export type SSEEnabled = typeof SSEEnabledSchema.infer

export const SSESpecificationSchema = type({
  Enabled: type(SSEEnabledSchema).and(
    type('unknown').describe(
      'Indicates whether server-side encryption is enabled (true) or disabled (false) on the cluster.',
    ),
  ),
}).describe('Represents the settings used to enable server-side encryption.')

export type SSESpecification = typeof SSESpecificationSchema.infer

export const CreateClusterRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 20 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
    ),
  ),
  NodeType: type(StringSchema).and(
    type('unknown').describe('The compute and memory capacity of the nodes in the cluster.'),
  ),
  'Description?': type(StringSchema).and(type('unknown').describe('A description of the cluster.')),
  ReplicationFactor: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node cluster, without any read replicas. For additional fault tolerance, you can create a multiple node cluster with one or more read replicas. To do this, set <code>ReplicationFactor</code> to a number between 3 (one primary and two read replicas) and 10 (one primary and nine read replicas). <code>If the AvailabilityZones</code> parameter is provided, its length must equal the <code>ReplicationFactor</code>.</p> <note> <p>AWS recommends that you have at least two read replicas per cluster.</p> </note>',
    ),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe(
      'The Availability Zones (AZs) in which the cluster nodes will reside after the cluster has been created or updated. If provided, the length of this list must equal the <code>ReplicationFactor</code> parameter. If you omit this parameter, DAX will spread the nodes across Availability Zones for the highest availability.',
    ),
  ),
  'SubnetGroupName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the subnet group to be used for the replication group.</p> <important> <p>DAX clusters can only run in an Amazon VPC environment. All of the subnets that you specify in a subnet group must exist in the same VPC.</p> </important>',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdentifierListSchema).and(
    type('unknown').describe(
      '<p>A list of security group IDs to be assigned to each node in the DAX cluster. (Each of the security group ID is system-generated.)</p> <p>If this parameter is not specified, DAX assigns the default VPC security group to each node.</p>',
    ),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Specifies the weekly time range during which maintenance on the DAX cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:05:00-sun:09:00</code> </p> <note> <p>If you don't specify a preferred maintenance window when you create or modify a cache cluster, DAX assigns a 60-minute maintenance window on a randomly selected day of the week.</p> </note>",
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications will be sent.</p> <note> <p>The Amazon SNS topic owner must be same as the DAX cluster owner.</p> </note>',
    ),
  ),
  IamRoleArn: type(StringSchema).and(
    type('unknown').describe(
      "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
    ),
  ),
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The parameter group to be associated with the DAX cluster.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A set of tags to associate with the DAX cluster. '),
  ),
  'SSESpecification?': type(SSESpecificationSchema).and(
    type('unknown').describe(
      'Represents the settings used to enable server-side encryption on the cluster.',
    ),
  ),
  'ClusterEndpointEncryptionType?': type(ClusterEndpointEncryptionTypeSchema).and(
    type('unknown').describe(
      "<p>The type of encryption the cluster's endpoint should support. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> </li> <li> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
    ),
  ),
})

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const ClusterAlreadyExistsFaultSchema = type('unknown')

export type ClusterAlreadyExistsFault = typeof ClusterAlreadyExistsFaultSchema.infer

export const InvalidClusterStateFaultSchema = type('unknown')

export type InvalidClusterStateFault = typeof InvalidClusterStateFaultSchema.infer

export const InsufficientClusterCapacityFaultSchema = type('unknown')

export type InsufficientClusterCapacityFault = typeof InsufficientClusterCapacityFaultSchema.infer

export const SubnetGroupNotFoundFaultSchema = type('unknown')

export type SubnetGroupNotFoundFault = typeof SubnetGroupNotFoundFaultSchema.infer

export const InvalidParameterGroupStateFaultSchema = type('unknown')

export type InvalidParameterGroupStateFault = typeof InvalidParameterGroupStateFaultSchema.infer

export const ParameterGroupNotFoundFaultSchema = type('unknown')

export type ParameterGroupNotFoundFault = typeof ParameterGroupNotFoundFaultSchema.infer

export const ClusterQuotaForCustomerExceededFaultSchema = type('unknown')

export type ClusterQuotaForCustomerExceededFault =
  typeof ClusterQuotaForCustomerExceededFaultSchema.infer

export const NodeQuotaForClusterExceededFaultSchema = type('unknown')

export type NodeQuotaForClusterExceededFault = typeof NodeQuotaForClusterExceededFaultSchema.infer

export const NodeQuotaForCustomerExceededFaultSchema = type('unknown')

export type NodeQuotaForCustomerExceededFault = typeof NodeQuotaForCustomerExceededFaultSchema.infer

export const InvalidVPCNetworkStateFaultSchema = type('unknown')

export type InvalidVPCNetworkStateFault = typeof InvalidVPCNetworkStateFaultSchema.infer

export const TagQuotaPerResourceExceededSchema = type('unknown')

export type TagQuotaPerResourceExceeded = typeof TagQuotaPerResourceExceededSchema.infer

export const ServiceLinkedRoleNotFoundFaultSchema = type('unknown')

export type ServiceLinkedRoleNotFoundFault = typeof ServiceLinkedRoleNotFoundFaultSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const InvalidParameterCombinationExceptionSchema = type('unknown')

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ParameterGroupSchema = type({
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter group.'),
  ),
}).describe('A named set of parameters that are applied to all of the nodes in a DAX cluster.')

export type ParameterGroup = typeof ParameterGroupSchema.infer

export const CreateParameterGroupResponseSchema = type({
  'ParameterGroup?': type(ParameterGroupSchema).and(
    type('unknown').describe('Represents the output of a <i>CreateParameterGroup</i> action.'),
  ),
})

export type CreateParameterGroupResponse = typeof CreateParameterGroupResponseSchema.infer

export const CreateParameterGroupRequestSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the parameter group to apply to all of the clusters in this replication group.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter group.'),
  ),
})

export type CreateParameterGroupRequest = typeof CreateParameterGroupRequestSchema.infer

export const ParameterGroupQuotaExceededFaultSchema = type('unknown')

export type ParameterGroupQuotaExceededFault = typeof ParameterGroupQuotaExceededFaultSchema.infer

export const ParameterGroupAlreadyExistsFaultSchema = type('unknown')

export type ParameterGroupAlreadyExistsFault = typeof ParameterGroupAlreadyExistsFaultSchema.infer

export const SubnetSchema = type({
  'SubnetIdentifier?': type(StringSchema).and(
    type('unknown').describe('The system-assigned identifier for the subnet.'),
  ),
  'SubnetAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe('The Availability Zone (AZ) for the subnet.'),
  ),
}).describe(
  'Represents the subnet associated with a DAX cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with DAX.',
)

export type Subnet = typeof SubnetSchema.infer

export const SubnetListSchema = type(SubnetSchema).array()

export type SubnetList = typeof SubnetListSchema.infer

export const SubnetGroupSchema = type({
  'SubnetGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of the subnet group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the subnet group.'),
  ),
  'VpcId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Virtual Private Cloud identifier (VPC ID) of the subnet group.',
    ),
  ),
  'Subnets?': type(SubnetListSchema).and(
    type('unknown').describe('A list of subnets associated with the subnet group. '),
  ),
}).describe(
  '<p>Represents the output of one of the following actions:</p> <ul> <li> <p> <i>CreateSubnetGroup</i> </p> </li> <li> <p> <i>ModifySubnetGroup</i> </p> </li> </ul>',
)

export type SubnetGroup = typeof SubnetGroupSchema.infer

export const CreateSubnetGroupResponseSchema = type({
  'SubnetGroup?': type(SubnetGroupSchema).and(
    type('unknown').describe('Represents the output of a <i>CreateSubnetGroup</i> operation.'),
  ),
})

export type CreateSubnetGroupResponse = typeof CreateSubnetGroupResponseSchema.infer

export const SubnetIdentifierListSchema = type(StringSchema).array()

export type SubnetIdentifierList = typeof SubnetIdentifierListSchema.infer

export const CreateSubnetGroupRequestSchema = type({
  SubnetGroupName: type(StringSchema).and(
    type('unknown').describe(
      'A name for the subnet group. This value is stored as a lowercase string. ',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description for the subnet group'),
  ),
  SubnetIds: type(SubnetIdentifierListSchema).and(
    type('unknown').describe('A list of VPC subnet IDs for the subnet group.'),
  ),
})

export type CreateSubnetGroupRequest = typeof CreateSubnetGroupRequestSchema.infer

export const SubnetGroupAlreadyExistsFaultSchema = type('unknown')

export type SubnetGroupAlreadyExistsFault = typeof SubnetGroupAlreadyExistsFaultSchema.infer

export const SubnetGroupQuotaExceededFaultSchema = type('unknown')

export type SubnetGroupQuotaExceededFault = typeof SubnetGroupQuotaExceededFaultSchema.infer

export const SubnetQuotaExceededFaultSchema = type('unknown')

export type SubnetQuotaExceededFault = typeof SubnetQuotaExceededFaultSchema.infer

export const InvalidSubnetSchema = type('unknown')

export type InvalidSubnet = typeof InvalidSubnetSchema.infer

export const DecreaseReplicationFactorResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe(
      'A description of the DAX cluster, after you have decreased its replication factor.',
    ),
  ),
})

export type DecreaseReplicationFactorResponse = typeof DecreaseReplicationFactorResponseSchema.infer

export const DecreaseReplicationFactorRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX cluster from which you want to remove nodes.'),
  ),
  NewReplicationFactor: type(IntegerSchema).and(
    type('unknown').describe('The new number of nodes for the DAX cluster.'),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe('The Availability Zone(s) from which to remove nodes.'),
  ),
  'NodeIdsToRemove?': type(NodeIdentifierListSchema).and(
    type('unknown').describe('The unique identifiers of the nodes to be removed from the cluster.'),
  ),
})

export type DecreaseReplicationFactorRequest = typeof DecreaseReplicationFactorRequestSchema.infer

export const ClusterNotFoundFaultSchema = type('unknown')

export type ClusterNotFoundFault = typeof ClusterNotFoundFaultSchema.infer

export const NodeNotFoundFaultSchema = type('unknown')

export type NodeNotFoundFault = typeof NodeNotFoundFaultSchema.infer

export const DeleteClusterResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('A description of the DAX cluster that is being deleted.'),
  ),
})

export type DeleteClusterResponse = typeof DeleteClusterResponseSchema.infer

export const DeleteClusterRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe('The name of the cluster to be deleted.'),
  ),
})

export type DeleteClusterRequest = typeof DeleteClusterRequestSchema.infer

export const DeleteParameterGroupResponseSchema = type({
  'DeletionMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A user-specified message for this action (i.e., a reason for deleting the parameter group).',
    ),
  ),
})

export type DeleteParameterGroupResponse = typeof DeleteParameterGroupResponseSchema.infer

export const DeleteParameterGroupRequestSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the parameter group to delete.'),
  ),
})

export type DeleteParameterGroupRequest = typeof DeleteParameterGroupRequestSchema.infer

export const DeleteSubnetGroupResponseSchema = type({
  'DeletionMessage?': type(StringSchema).and(
    type('unknown').describe(
      'A user-specified message for this action (i.e., a reason for deleting the subnet group).',
    ),
  ),
})

export type DeleteSubnetGroupResponse = typeof DeleteSubnetGroupResponseSchema.infer

export const DeleteSubnetGroupRequestSchema = type({
  SubnetGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the subnet group to delete.'),
  ),
})

export type DeleteSubnetGroupRequest = typeof DeleteSubnetGroupRequestSchema.infer

export const SubnetGroupInUseFaultSchema = type('unknown')

export type SubnetGroupInUseFault = typeof SubnetGroupInUseFaultSchema.infer

export const ClusterListSchema = type(ClusterSchema).array()

export type ClusterList = typeof ClusterListSchema.infer

export const DescribeClustersResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Clusters?': type(ClusterListSchema).and(
    type('unknown').describe(
      'The descriptions of your DAX clusters, in response to a <i>DescribeClusters</i> request.',
    ),
  ),
})

export type DescribeClustersResponse = typeof DescribeClustersResponseSchema.infer

export const ClusterNameListSchema = type(StringSchema).array()

export type ClusterNameList = typeof ClusterNameListSchema.infer

export const DescribeClustersRequestSchema = type({
  'ClusterNames?': type(ClusterNameListSchema).and(
    type('unknown').describe('The names of the DAX clusters being described.'),
  ),
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeClustersRequest = typeof DescribeClustersRequestSchema.infer

export const ParameterTypeSchema = type("'DEFAULT' | 'NODE_TYPE_SPECIFIC'")

export type ParameterType = typeof ParameterTypeSchema.infer

export const NodeTypeSpecificValueSchema = type({
  'NodeType?': type(StringSchema).and(
    type('unknown').describe('A node type to which the parameter value applies.'),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe('The parameter value for this node type.'),
  ),
}).describe('Represents a parameter value that is applicable to a particular node type.')

export type NodeTypeSpecificValue = typeof NodeTypeSpecificValueSchema.infer

export const NodeTypeSpecificValueListSchema = type(NodeTypeSpecificValueSchema).array()

export type NodeTypeSpecificValueList = typeof NodeTypeSpecificValueListSchema.infer

export const IsModifiableSchema = type("'TRUE' | 'FALSE' | 'CONDITIONAL'")

export type IsModifiable = typeof IsModifiableSchema.infer

export const ChangeTypeSchema = type("'IMMEDIATE' | 'REQUIRES_REBOOT'")

export type ChangeType = typeof ChangeTypeSchema.infer

export const ParameterSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterType?': type(ParameterTypeSchema).and(
    type('unknown').describe(
      'Determines whether the parameter can be applied to any nodes, or only nodes of a particular type.',
    ),
  ),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe('The value for the parameter.'),
  ),
  'NodeTypeSpecificValues?': type(NodeTypeSpecificValueListSchema).and(
    type('unknown').describe('A list of node types, and specific parameter values for each node.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the parameter'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
    ),
  ),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('The data type of the parameter. For example, <code>integer</code>:'),
  ),
  'AllowedValues?': type(StringSchema).and(
    type('unknown').describe('A range of values within which the parameter can be set.'),
  ),
  'IsModifiable?': type(IsModifiableSchema).and(
    type('unknown').describe('Whether the customer is allowed to modify the parameter.'),
  ),
  'ChangeType?': type(ChangeTypeSchema).and(
    type('unknown').describe(
      'The conditions under which changes to this parameter can be applied. For example, <code>requires-reboot</code> indicates that a new value for this parameter will only take effect if a node is rebooted.',
    ),
  ),
}).describe('Describes an individual setting that controls some aspect of DAX behavior.')

export type Parameter = typeof ParameterSchema.infer

export const ParameterListSchema = type(ParameterSchema).array()

export type ParameterList = typeof ParameterListSchema.infer

export const DescribeDefaultParametersResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Parameters?': type(ParameterListSchema).and(
    type('unknown').describe(
      'A list of parameters. Each element in the list represents one parameter.',
    ),
  ),
})

export type DescribeDefaultParametersResponse = typeof DescribeDefaultParametersResponseSchema.infer

export const DescribeDefaultParametersRequestSchema = type({
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeDefaultParametersRequest = typeof DescribeDefaultParametersRequestSchema.infer

export const SourceTypeSchema = type("'CLUSTER' | 'PARAMETER_GROUP' | 'SUBNET_GROUP'")

export type SourceType = typeof SourceTypeSchema.infer

export const EventSchema = type({
  'SourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The source of the event. For example, if the event occurred at the node level, the source would be the node ID.',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'Specifies the origin of this event - a cluster, a parameter group, a node ID, etc.',
    ),
  ),
  'Message?': type(StringSchema).and(
    type('unknown').describe('A user-defined message associated with the event.'),
  ),
  'Date?': type(TStampSchema).and(
    type('unknown').describe('The date and time when the event occurred.'),
  ),
}).describe(
  'Represents a single occurrence of something interesting within the system. Some examples of events are creating a DAX cluster, adding or removing a node, or rebooting a node.',
)

export type Event = typeof EventSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventList = typeof EventListSchema.infer

export const DescribeEventsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Events?': type(EventListSchema).and(
    type('unknown').describe('An array of events. Each element in the array represents one event.'),
  ),
})

export type DescribeEventsResponse = typeof DescribeEventsResponseSchema.infer

export const DescribeEventsRequestSchema = type({
  'SourceName?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of the event source for which events will be returned. If not specified, then all sources are included in the response.',
    ),
  ),
  'SourceType?': type(SourceTypeSchema).and(
    type('unknown').describe(
      'The event source to retrieve events for. If no value is specified, all events are returned.',
    ),
  ),
  'StartTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The beginning of the time interval to retrieve events for, specified in ISO 8601 format.',
    ),
  ),
  'EndTime?': type(TStampSchema).and(
    type('unknown').describe(
      'The end of the time interval for which to retrieve events, specified in ISO 8601 format.',
    ),
  ),
  'Duration?': type(IntegerOptionalSchema).and(
    type('unknown').describe("The number of minutes' worth of events to retrieve."),
  ),
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeEventsRequest = typeof DescribeEventsRequestSchema.infer

export const ParameterGroupListSchema = type(ParameterGroupSchema).array()

export type ParameterGroupList = typeof ParameterGroupListSchema.infer

export const DescribeParameterGroupsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ParameterGroups?': type(ParameterGroupListSchema).and(
    type('unknown').describe(
      'An array of parameter groups. Each element in the array represents one parameter group.',
    ),
  ),
})

export type DescribeParameterGroupsResponse = typeof DescribeParameterGroupsResponseSchema.infer

export const ParameterGroupNameListSchema = type(StringSchema).array()

export type ParameterGroupNameList = typeof ParameterGroupNameListSchema.infer

export const DescribeParameterGroupsRequestSchema = type({
  'ParameterGroupNames?': type(ParameterGroupNameListSchema).and(
    type('unknown').describe('The names of the parameter groups.'),
  ),
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeParameterGroupsRequest = typeof DescribeParameterGroupsRequestSchema.infer

export const DescribeParametersResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'Parameters?': type(ParameterListSchema).and(
    type('unknown').describe(
      'A list of parameters within a parameter group. Each element in the list represents one parameter.',
    ),
  ),
})

export type DescribeParametersResponse = typeof DescribeParametersResponseSchema.infer

export const DescribeParametersRequestSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
  'Source?': type(StringSchema).and(
    type('unknown').describe(
      'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
    ),
  ),
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeParametersRequest = typeof DescribeParametersRequestSchema.infer

export const SubnetGroupListSchema = type(SubnetGroupSchema).array()

export type SubnetGroupList = typeof SubnetGroupListSchema.infer

export const DescribeSubnetGroupsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'SubnetGroups?': type(SubnetGroupListSchema).and(
    type('unknown').describe(
      'An array of subnet groups. Each element in the array represents a single subnet group.',
    ),
  ),
})

export type DescribeSubnetGroupsResponse = typeof DescribeSubnetGroupsResponseSchema.infer

export const SubnetGroupNameListSchema = type(StringSchema).array()

export type SubnetGroupNameList = typeof SubnetGroupNameListSchema.infer

export const DescribeSubnetGroupsRequestSchema = type({
  'SubnetGroupNames?': type(SubnetGroupNameListSchema).and(
    type('unknown').describe('The name of the subnet group.'),
  ),
  'MaxResults?': type(IntegerOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
    ),
  ),
})

export type DescribeSubnetGroupsRequest = typeof DescribeSubnetGroupsRequestSchema.infer

export const IncreaseReplicationFactorResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('A description of the DAX cluster. with its new replication factor.'),
  ),
})

export type IncreaseReplicationFactorResponse = typeof IncreaseReplicationFactorResponseSchema.infer

export const IncreaseReplicationFactorRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX cluster that will receive additional nodes.'),
  ),
  NewReplicationFactor: type(IntegerSchema).and(
    type('unknown').describe('The new number of nodes for the DAX cluster.'),
  ),
  'AvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe(
      'The Availability Zones (AZs) in which the cluster nodes will be created. All nodes belonging to the cluster are placed in these Availability Zones. Use this parameter if you want to distribute the nodes across multiple AZs.',
    ),
  ),
})

export type IncreaseReplicationFactorRequest = typeof IncreaseReplicationFactorRequestSchema.infer

export const ListTagsResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of tags currently associated with the DAX cluster.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If this value is present, there are additional results to be displayed. To retrieve them, call <code>ListTags</code> again, with <code>NextToken</code> set to this value.',
    ),
  ),
})

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const ListTagsRequestSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX resource to which the tags belong.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token.',
    ),
  ),
})

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const InvalidARNFaultSchema = type('unknown')

export type InvalidARNFault = typeof InvalidARNFaultSchema.infer

export const RebootNodeResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('A description of the DAX cluster after a node has been rebooted.'),
  ),
})

export type RebootNodeResponse = typeof RebootNodeResponseSchema.infer

export const RebootNodeRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX cluster containing the node to be rebooted.'),
  ),
  NodeId: type(StringSchema).and(
    type('unknown').describe('The system-assigned ID of the node to be rebooted.'),
  ),
})

export type RebootNodeRequest = typeof RebootNodeRequestSchema.infer

export const TagResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags that are associated with the DAX resource.'),
  ),
})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX resource to which tags should be added.'),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The tags to be assigned to the DAX resource. '),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tag keys that have been removed from the cluster.'),
  ),
})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const KeyListSchema = type(StringSchema).array()

export type KeyList = typeof KeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX resource from which the tags should be removed.'),
  ),
  TagKeys: type(KeyListSchema).and(
    type('unknown').describe(
      'A list of tag keys. If the DAX cluster has any tags with these keys, then the tags are removed from the cluster.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const TagNotFoundFaultSchema = type('unknown')

export type TagNotFoundFault = typeof TagNotFoundFaultSchema.infer

export const UpdateClusterResponseSchema = type({
  'Cluster?': type(ClusterSchema).and(
    type('unknown').describe('A description of the DAX cluster, after it has been modified.'),
  ),
})

export type UpdateClusterResponse = typeof UpdateClusterResponseSchema.infer

export const UpdateClusterRequestSchema = type({
  ClusterName: type(StringSchema).and(
    type('unknown').describe('The name of the DAX cluster to be modified.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the changes being made to the cluster.'),
  ),
  'PreferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
    ),
  ),
  'NotificationTopicArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) that identifies the topic.'),
  ),
  'NotificationTopicStatus?': type(StringSchema).and(
    type('unknown').describe(
      'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
    ),
  ),
  'ParameterGroupName?': type(StringSchema).and(
    type('unknown').describe('The name of a parameter group for this cluster.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdentifierListSchema).and(
    type('unknown').describe(
      'A list of user-specified security group IDs to be assigned to each node in the DAX cluster. If this parameter is not specified, DAX assigns the default VPC security group to each node.',
    ),
  ),
})

export type UpdateClusterRequest = typeof UpdateClusterRequestSchema.infer

export const UpdateParameterGroupResponseSchema = type({
  'ParameterGroup?': type(ParameterGroupSchema).and(
    type('unknown').describe('The parameter group that has been modified.'),
  ),
})

export type UpdateParameterGroupResponse = typeof UpdateParameterGroupResponseSchema.infer

export const ParameterNameValueSchema = type({
  'ParameterName?': type(StringSchema).and(type('unknown').describe('The name of the parameter.')),
  'ParameterValue?': type(StringSchema).and(
    type('unknown').describe('The value of the parameter.'),
  ),
}).describe('An individual DAX parameter.')

export type ParameterNameValue = typeof ParameterNameValueSchema.infer

export const ParameterNameValueListSchema = type(ParameterNameValueSchema).array()

export type ParameterNameValueList = typeof ParameterNameValueListSchema.infer

export const UpdateParameterGroupRequestSchema = type({
  ParameterGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the parameter group.'),
  ),
  ParameterNameValues: type(ParameterNameValueListSchema).and(
    type('unknown').describe(
      '<p>An array of name-value pairs for the parameters in the group. Each element in the array represents a single parameter.</p> <note> <p> <code>record-ttl-millis</code> and <code>query-ttl-millis</code> are the only supported parameter names. For more details, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html#DAX.cluster-management.custom-settings.ttl">Configuring TTL Settings</a>.</p> </note>',
    ),
  ),
})

export type UpdateParameterGroupRequest = typeof UpdateParameterGroupRequestSchema.infer

export const UpdateSubnetGroupResponseSchema = type({
  'SubnetGroup?': type(SubnetGroupSchema).and(
    type('unknown').describe('The subnet group that has been modified.'),
  ),
})

export type UpdateSubnetGroupResponse = typeof UpdateSubnetGroupResponseSchema.infer

export const UpdateSubnetGroupRequestSchema = type({
  SubnetGroupName: type(StringSchema).and(
    type('unknown').describe('The name of the subnet group.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the subnet group.'),
  ),
  'SubnetIds?': type(SubnetIdentifierListSchema).and(
    type('unknown').describe('A list of subnet IDs in the subnet group.'),
  ),
})

export type UpdateSubnetGroupRequest = typeof UpdateSubnetGroupRequestSchema.infer

export const SubnetInUseSchema = type('unknown')

export type SubnetInUse = typeof SubnetInUseSchema.infer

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

export const postXAmzTargetAmazonDAXV3CreateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.CreateCluster'",
    })['~standard'],
  },
  json: { '~standard': CreateClusterRequestSchema['~standard'] },
  response: { '~standard': CreateClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3CreateParameterGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.CreateParameterGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateParameterGroupRequestSchema['~standard'] },
  response: { '~standard': CreateParameterGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3CreateSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.CreateSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateSubnetGroupRequestSchema['~standard'] },
  response: { '~standard': CreateSubnetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DecreaseReplicationFactorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DecreaseReplicationFactor'",
    })['~standard'],
  },
  json: { '~standard': DecreaseReplicationFactorRequestSchema['~standard'] },
  response: { '~standard': DecreaseReplicationFactorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DeleteClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DeleteCluster'",
    })['~standard'],
  },
  json: { '~standard': DeleteClusterRequestSchema['~standard'] },
  response: { '~standard': DeleteClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DeleteParameterGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DeleteParameterGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteParameterGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteParameterGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DeleteSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DeleteSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteSubnetGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteSubnetGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeClustersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeClusters'",
    })['~standard'],
  },
  json: { '~standard': DescribeClustersRequestSchema['~standard'] },
  response: { '~standard': DescribeClustersResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeDefaultParametersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeDefaultParameters'",
    })['~standard'],
  },
  json: { '~standard': DescribeDefaultParametersRequestSchema['~standard'] },
  response: { '~standard': DescribeDefaultParametersResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeEventsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeEvents'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventsRequestSchema['~standard'] },
  response: { '~standard': DescribeEventsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeParameterGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeParameterGroups'",
    })['~standard'],
  },
  json: { '~standard': DescribeParameterGroupsRequestSchema['~standard'] },
  response: { '~standard': DescribeParameterGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeParametersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeParameters'",
    })['~standard'],
  },
  json: { '~standard': DescribeParametersRequestSchema['~standard'] },
  response: { '~standard': DescribeParametersResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3DescribeSubnetGroupsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.DescribeSubnetGroups'",
    })['~standard'],
  },
  json: { '~standard': DescribeSubnetGroupsRequestSchema['~standard'] },
  response: { '~standard': DescribeSubnetGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3IncreaseReplicationFactorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.IncreaseReplicationFactor'",
    })['~standard'],
  },
  json: { '~standard': IncreaseReplicationFactorRequestSchema['~standard'] },
  response: { '~standard': IncreaseReplicationFactorResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3ListTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.ListTags'",
    })['~standard'],
  },
  json: { '~standard': ListTagsRequestSchema['~standard'] },
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3RebootNodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.RebootNode'",
    })['~standard'],
  },
  json: { '~standard': RebootNodeRequestSchema['~standard'] },
  response: { '~standard': RebootNodeResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3UpdateClusterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.UpdateCluster'",
    })['~standard'],
  },
  json: { '~standard': UpdateClusterRequestSchema['~standard'] },
  response: { '~standard': UpdateClusterResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3UpdateParameterGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.UpdateParameterGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateParameterGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateParameterGroupResponseSchema['~standard'] },
})

export const postXAmzTargetAmazonDAXV3UpdateSubnetGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonDAXV3.UpdateSubnetGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateSubnetGroupRequestSchema['~standard'] },
  response: { '~standard': UpdateSubnetGroupResponseSchema['~standard'] },
})
