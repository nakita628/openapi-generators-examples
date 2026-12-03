import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptional = v.InferOutput<typeof IntegerOptionalSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS hostname of the endpoint.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The port number that applications should use to connect to the endpoint.'),
        ),
      ]),
      URL: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that applications should use to connect to the endpoint. The default ports are 8111 for the "dax" protocol and 9111 for the "daxs" protocol.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the information required for client programs to connect to the endpoint for a DAX cluster.',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const NodeIdentifierListSchema = v.array(StringSchema)

export type NodeIdentifierList = v.InferOutput<typeof NodeIdentifierListSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStamp = v.InferOutput<typeof TStampSchema>

export const NodeSchema = v.pipe(
  v.partial(
    v.object({
      NodeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A system-generated identifier for the node.')),
      ]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.',
          ),
        ),
      ]),
      NodeCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time (in UNIX epoch format) when the node was launched.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Availability Zone (AZ) in which the node has been deployed.'),
        ),
      ]),
      NodeStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the node. For example: <code>available</code>.'),
        ),
      ]),
      ParameterGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the parameter group associated with this node. For example, <code>in-sync</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents an individual node within a DAX cluster.'),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeListSchema = v.array(NodeSchema)

export type NodeList = v.InferOutput<typeof NodeListSchema>

export const NotificationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TopicArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the topic. '),
        ),
      ]),
      TopicStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
  ),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const SecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      SecurityGroupIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID for this security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of this security group.')),
      ]),
    }),
  ),
  v.description('An individual VPC security group and its status.'),
)

export type SecurityGroupMembership = v.InferOutput<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = v.array(SecurityGroupMembershipSchema)

export type SecurityGroupMembershipList = v.InferOutput<typeof SecurityGroupMembershipListSchema>

export const ParameterGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter group.')),
      ]),
      ParameterApplyStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of parameter updates. ')),
      ]),
      NodeIdsToReboot: v.intersect([
        NodeIdentifierListSchema,
        v.pipe(v.any(), v.description('The node IDs of one or more nodes to be rebooted.')),
      ]),
    }),
  ),
  v.description('The status of a parameter group.'),
)

export type ParameterGroupStatus = v.InferOutput<typeof ParameterGroupStatusSchema>

export const SSEStatusSchema = v.picklist(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED'])

export type SSEStatus = v.InferOutput<typeof SSEStatusSchema>

export const SSEDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        SSEStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The description of the server-side encryption status on the specified DAX cluster.',
  ),
)

export type SSEDescription = v.InferOutput<typeof SSEDescriptionSchema>

export const ClusterEndpointEncryptionTypeSchema = v.picklist(['NONE', 'TLS'])

export type ClusterEndpointEncryptionType = v.InferOutput<
  typeof ClusterEndpointEncryptionTypeSchema
>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      ClusterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DAX cluster.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the cluster.')),
      ]),
      ClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that uniquely identifies the cluster. '),
        ),
      ]),
      TotalNodes: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The total number of nodes in the cluster.')),
      ]),
      ActiveNodes: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of nodes in the cluster that are active (i.e., capable of serving requests).',
          ),
        ),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the cluster.')),
      ]),
      ClusterDiscoveryEndpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.',
          ),
        ),
      ]),
      NodeIdsToRemove: v.intersect([
        NodeIdentifierListSchema,
        v.pipe(v.any(), v.description('A list of nodes to be removed from the cluster.')),
      ]),
      Nodes: v.intersect([
        NodeListSchema,
        v.pipe(v.any(), v.description('A list of nodes that are currently in the cluster.')),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
          ),
        ),
      ]),
      NotificationConfiguration: v.intersect([
        NotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
          ),
        ),
      ]),
      SubnetGroup: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subnet group where the DAX cluster is running.')),
      ]),
      SecurityGroups: v.intersect([
        SecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of security groups, and the status of each, for the nodes in the cluster.',
          ),
        ),
      ]),
      IamRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
          ),
        ),
      ]),
      ParameterGroup: v.intersect([
        ParameterGroupStatusSchema,
        v.pipe(v.any(), v.description('The parameter group being used by nodes in the cluster.')),
      ]),
      SSEDescription: v.intersect([
        SSEDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the server-side encryption status on the specified DAX cluster.',
          ),
        ),
      ]),
      ClusterEndpointEncryptionType: v.intersect([
        ClusterEndpointEncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains all of the attributes of a specific DAX cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const CreateClusterResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(v.any(), v.description('A description of the DAX cluster that you have created.')),
    ]),
  }),
)

export type CreateClusterResponse = v.InferOutput<typeof CreateClusterResponseSchema>

export const AvailabilityZoneListSchema = v.array(StringSchema)

export type AvailabilityZoneList = v.InferOutput<typeof AvailabilityZoneListSchema>

export const SecurityGroupIdentifierListSchema = v.array(StringSchema)

export type SecurityGroupIdentifierList = v.InferOutput<typeof SecurityGroupIdentifierListSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key for the tag. Tag keys are case sensitive. Every DAX cluster can only have one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The value of the tag. Tag values are case-sensitive and can be null. '),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A description of a tag. Every tag is a key-value pair. You can add up to 50 tags to a single DAX cluster.</p> <p>AWS-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code>.</p> <p>You cannot backdate the application of a tag.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const SSEEnabledSchema = v.boolean()

export type SSEEnabled = v.InferOutput<typeof SSEEnabledSchema>

export const SSESpecificationSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      SSEEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether server-side encryption is enabled (true) or disabled (false) on the cluster.',
        ),
      ),
    ]),
  }),
  v.description('Represents the settings used to enable server-side encryption.'),
)

export type SSESpecification = v.InferOutput<typeof SSESpecificationSchema>

export const CreateClusterRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 20 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      ),
    ),
  ]),
  NodeType: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The compute and memory capacity of the nodes in the cluster.')),
  ]),
  Description: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('A description of the cluster.'))]),
  ),
  ReplicationFactor: v.intersect([
    IntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node cluster, without any read replicas. For additional fault tolerance, you can create a multiple node cluster with one or more read replicas. To do this, set <code>ReplicationFactor</code> to a number between 3 (one primary and two read replicas) and 10 (one primary and nine read replicas). <code>If the AvailabilityZones</code> parameter is provided, its length must equal the <code>ReplicationFactor</code>.</p> <note> <p>AWS recommends that you have at least two read replicas per cluster.</p> </note>',
      ),
    ),
  ]),
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZoneListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Availability Zones (AZs) in which the cluster nodes will reside after the cluster has been created or updated. If provided, the length of this list must equal the <code>ReplicationFactor</code> parameter. If you omit this parameter, DAX will spread the nodes across Availability Zones for the highest availability.',
        ),
      ),
    ]),
  ),
  SubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the subnet group to be used for the replication group.</p> <important> <p>DAX clusters can only run in an Amazon VPC environment. All of the subnets that you specify in a subnet group must exist in the same VPC.</p> </important>',
        ),
      ),
    ]),
  ),
  SecurityGroupIds: v.optional(
    v.intersect([
      SecurityGroupIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of security group IDs to be assigned to each node in the DAX cluster. (Each of the security group ID is system-generated.)</p> <p>If this parameter is not specified, DAX assigns the default VPC security group to each node.</p>',
        ),
      ),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the weekly time range during which maintenance on the DAX cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:05:00-sun:09:00</code> </p> <note> <p>If you don't specify a preferred maintenance window when you create or modify a cache cluster, DAX assigns a 60-minute maintenance window on a randomly selected day of the week.</p> </note>",
        ),
      ),
    ]),
  ),
  NotificationTopicArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications will be sent.</p> <note> <p>The Amazon SNS topic owner must be same as the DAX cluster owner.</p> </note>',
        ),
      ),
    ]),
  ),
  IamRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
      ),
    ),
  ]),
  ParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The parameter group to be associated with the DAX cluster.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A set of tags to associate with the DAX cluster. ')),
    ]),
  ),
  SSESpecification: v.optional(
    v.intersect([
      SSESpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the settings used to enable server-side encryption on the cluster.',
        ),
      ),
    ]),
  ),
  ClusterEndpointEncryptionType: v.optional(
    v.intersect([
      ClusterEndpointEncryptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of encryption the cluster's endpoint should support. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> </li> <li> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
        ),
      ),
    ]),
  ),
})

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const ClusterAlreadyExistsFaultSchema = v.any()

export type ClusterAlreadyExistsFault = v.InferOutput<typeof ClusterAlreadyExistsFaultSchema>

export const InvalidClusterStateFaultSchema = v.any()

export type InvalidClusterStateFault = v.InferOutput<typeof InvalidClusterStateFaultSchema>

export const InsufficientClusterCapacityFaultSchema = v.any()

export type InsufficientClusterCapacityFault = v.InferOutput<
  typeof InsufficientClusterCapacityFaultSchema
>

export const SubnetGroupNotFoundFaultSchema = v.any()

export type SubnetGroupNotFoundFault = v.InferOutput<typeof SubnetGroupNotFoundFaultSchema>

export const InvalidParameterGroupStateFaultSchema = v.any()

export type InvalidParameterGroupStateFault = v.InferOutput<
  typeof InvalidParameterGroupStateFaultSchema
>

export const ParameterGroupNotFoundFaultSchema = v.any()

export type ParameterGroupNotFoundFault = v.InferOutput<typeof ParameterGroupNotFoundFaultSchema>

export const ClusterQuotaForCustomerExceededFaultSchema = v.any()

export type ClusterQuotaForCustomerExceededFault = v.InferOutput<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = v.any()

export type NodeQuotaForClusterExceededFault = v.InferOutput<
  typeof NodeQuotaForClusterExceededFaultSchema
>

export const NodeQuotaForCustomerExceededFaultSchema = v.any()

export type NodeQuotaForCustomerExceededFault = v.InferOutput<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = v.any()

export type InvalidVPCNetworkStateFault = v.InferOutput<typeof InvalidVPCNetworkStateFaultSchema>

export const TagQuotaPerResourceExceededSchema = v.any()

export type TagQuotaPerResourceExceeded = v.InferOutput<typeof TagQuotaPerResourceExceededSchema>

export const ServiceLinkedRoleNotFoundFaultSchema = v.any()

export type ServiceLinkedRoleNotFoundFault = v.InferOutput<
  typeof ServiceLinkedRoleNotFoundFaultSchema
>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const InvalidParameterCombinationExceptionSchema = v.any()

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter group.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the parameter group.')),
      ]),
    }),
  ),
  v.description('A named set of parameters that are applied to all of the nodes in a DAX cluster.'),
)

export type ParameterGroup = v.InferOutput<typeof ParameterGroupSchema>

export const CreateParameterGroupResponseSchema = v.partial(
  v.object({
    ParameterGroup: v.intersect([
      ParameterGroupSchema,
      v.pipe(
        v.any(),
        v.description('Represents the output of a <i>CreateParameterGroup</i> action.'),
      ),
    ]),
  }),
)

export type CreateParameterGroupResponse = v.InferOutput<typeof CreateParameterGroupResponseSchema>

export const CreateParameterGroupRequestSchema = v.object({
  ParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the parameter group to apply to all of the clusters in this replication group.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description of the parameter group.')),
    ]),
  ),
})

export type CreateParameterGroupRequest = v.InferOutput<typeof CreateParameterGroupRequestSchema>

export const ParameterGroupQuotaExceededFaultSchema = v.any()

export type ParameterGroupQuotaExceededFault = v.InferOutput<
  typeof ParameterGroupQuotaExceededFaultSchema
>

export const ParameterGroupAlreadyExistsFaultSchema = v.any()

export type ParameterGroupAlreadyExistsFault = v.InferOutput<
  typeof ParameterGroupAlreadyExistsFaultSchema
>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The system-assigned identifier for the subnet.')),
      ]),
      SubnetAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone (AZ) for the subnet.')),
      ]),
    }),
  ),
  v.description(
    'Represents the subnet associated with a DAX cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with DAX.',
  ),
)

export type Subnet = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(SubnetSchema)

export type SubnetList = v.InferOutput<typeof SubnetListSchema>

export const SubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      SubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the subnet group.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the subnet group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Virtual Private Cloud identifier (VPC ID) of the subnet group.',
          ),
        ),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(v.any(), v.description('A list of subnets associated with the subnet group. ')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents the output of one of the following actions:</p> <ul> <li> <p> <i>CreateSubnetGroup</i> </p> </li> <li> <p> <i>ModifySubnetGroup</i> </p> </li> </ul>',
  ),
)

export type SubnetGroup = v.InferOutput<typeof SubnetGroupSchema>

export const CreateSubnetGroupResponseSchema = v.partial(
  v.object({
    SubnetGroup: v.intersect([
      SubnetGroupSchema,
      v.pipe(
        v.any(),
        v.description('Represents the output of a <i>CreateSubnetGroup</i> operation.'),
      ),
    ]),
  }),
)

export type CreateSubnetGroupResponse = v.InferOutput<typeof CreateSubnetGroupResponseSchema>

export const SubnetIdentifierListSchema = v.array(StringSchema)

export type SubnetIdentifierList = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateSubnetGroupRequestSchema = v.object({
  SubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('A name for the subnet group. This value is stored as a lowercase string. '),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description for the subnet group')),
    ]),
  ),
  SubnetIds: v.intersect([
    SubnetIdentifierListSchema,
    v.pipe(v.any(), v.description('A list of VPC subnet IDs for the subnet group.')),
  ]),
})

export type CreateSubnetGroupRequest = v.InferOutput<typeof CreateSubnetGroupRequestSchema>

export const SubnetGroupAlreadyExistsFaultSchema = v.any()

export type SubnetGroupAlreadyExistsFault = v.InferOutput<
  typeof SubnetGroupAlreadyExistsFaultSchema
>

export const SubnetGroupQuotaExceededFaultSchema = v.any()

export type SubnetGroupQuotaExceededFault = v.InferOutput<
  typeof SubnetGroupQuotaExceededFaultSchema
>

export const SubnetQuotaExceededFaultSchema = v.any()

export type SubnetQuotaExceededFault = v.InferOutput<typeof SubnetQuotaExceededFaultSchema>

export const InvalidSubnetSchema = v.any()

export type InvalidSubnet = v.InferOutput<typeof InvalidSubnetSchema>

export const DecreaseReplicationFactorResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the DAX cluster, after you have decreased its replication factor.',
        ),
      ),
    ]),
  }),
)

export type DecreaseReplicationFactorResponse = v.InferOutput<
  typeof DecreaseReplicationFactorResponseSchema
>

export const DecreaseReplicationFactorRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the DAX cluster from which you want to remove nodes.'),
    ),
  ]),
  NewReplicationFactor: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The new number of nodes for the DAX cluster.')),
  ]),
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZoneListSchema,
      v.pipe(v.any(), v.description('The Availability Zone(s) from which to remove nodes.')),
    ]),
  ),
  NodeIdsToRemove: v.optional(
    v.intersect([
      NodeIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifiers of the nodes to be removed from the cluster.'),
      ),
    ]),
  ),
})

export type DecreaseReplicationFactorRequest = v.InferOutput<
  typeof DecreaseReplicationFactorRequestSchema
>

export const ClusterNotFoundFaultSchema = v.any()

export type ClusterNotFoundFault = v.InferOutput<typeof ClusterNotFoundFaultSchema>

export const NodeNotFoundFaultSchema = v.any()

export type NodeNotFoundFault = v.InferOutput<typeof NodeNotFoundFaultSchema>

export const DeleteClusterResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(v.any(), v.description('A description of the DAX cluster that is being deleted.')),
    ]),
  }),
)

export type DeleteClusterResponse = v.InferOutput<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the cluster to be deleted.')),
  ]),
})

export type DeleteClusterRequest = v.InferOutput<typeof DeleteClusterRequestSchema>

export const DeleteParameterGroupResponseSchema = v.partial(
  v.object({
    DeletionMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-specified message for this action (i.e., a reason for deleting the parameter group).',
        ),
      ),
    ]),
  }),
)

export type DeleteParameterGroupResponse = v.InferOutput<typeof DeleteParameterGroupResponseSchema>

export const DeleteParameterGroupRequestSchema = v.object({
  ParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the parameter group to delete.')),
  ]),
})

export type DeleteParameterGroupRequest = v.InferOutput<typeof DeleteParameterGroupRequestSchema>

export const DeleteSubnetGroupResponseSchema = v.partial(
  v.object({
    DeletionMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-specified message for this action (i.e., a reason for deleting the subnet group).',
        ),
      ),
    ]),
  }),
)

export type DeleteSubnetGroupResponse = v.InferOutput<typeof DeleteSubnetGroupResponseSchema>

export const DeleteSubnetGroupRequestSchema = v.object({
  SubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the subnet group to delete.')),
  ]),
})

export type DeleteSubnetGroupRequest = v.InferOutput<typeof DeleteSubnetGroupRequestSchema>

export const SubnetGroupInUseFaultSchema = v.any()

export type SubnetGroupInUseFault = v.InferOutput<typeof SubnetGroupInUseFaultSchema>

export const ClusterListSchema = v.array(ClusterSchema)

export type ClusterList = v.InferOutput<typeof ClusterListSchema>

export const DescribeClustersResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    Clusters: v.intersect([
      ClusterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The descriptions of your DAX clusters, in response to a <i>DescribeClusters</i> request.',
        ),
      ),
    ]),
  }),
)

export type DescribeClustersResponse = v.InferOutput<typeof DescribeClustersResponseSchema>

export const ClusterNameListSchema = v.array(StringSchema)

export type ClusterNameList = v.InferOutput<typeof ClusterNameListSchema>

export const DescribeClustersRequestSchema = v.partial(
  v.object({
    ClusterNames: v.intersect([
      ClusterNameListSchema,
      v.pipe(v.any(), v.description('The names of the DAX clusters being described.')),
    ]),
    MaxResults: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeClustersRequest = v.InferOutput<typeof DescribeClustersRequestSchema>

export const ParameterTypeSchema = v.picklist(['DEFAULT', 'NODE_TYPE_SPECIFIC'])

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const NodeTypeSpecificValueSchema = v.pipe(
  v.partial(
    v.object({
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A node type to which the parameter value applies.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The parameter value for this node type.')),
      ]),
    }),
  ),
  v.description('Represents a parameter value that is applicable to a particular node type.'),
)

export type NodeTypeSpecificValue = v.InferOutput<typeof NodeTypeSpecificValueSchema>

export const NodeTypeSpecificValueListSchema = v.array(NodeTypeSpecificValueSchema)

export type NodeTypeSpecificValueList = v.InferOutput<typeof NodeTypeSpecificValueListSchema>

export const IsModifiableSchema = v.picklist(['TRUE', 'FALSE', 'CONDITIONAL'])

export type IsModifiable = v.InferOutput<typeof IsModifiableSchema>

export const ChangeTypeSchema = v.picklist(['IMMEDIATE', 'REQUIRES_REBOOT'])

export type ChangeType = v.InferOutput<typeof ChangeTypeSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      ParameterType: v.intersect([
        ParameterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the parameter can be applied to any nodes, or only nodes of a particular type.',
          ),
        ),
      ]),
      ParameterValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the parameter.')),
      ]),
      NodeTypeSpecificValues: v.intersect([
        NodeTypeSpecificValueListSchema,
        v.pipe(
          v.any(),
          v.description('A list of node types, and specific parameter values for each node.'),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the parameter')),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
          ),
        ),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The data type of the parameter. For example, <code>integer</code>:'),
        ),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A range of values within which the parameter can be set.')),
      ]),
      IsModifiable: v.intersect([
        IsModifiableSchema,
        v.pipe(v.any(), v.description('Whether the customer is allowed to modify the parameter.')),
      ]),
      ChangeType: v.intersect([
        ChangeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditions under which changes to this parameter can be applied. For example, <code>requires-reboot</code> indicates that a new value for this parameter will only take effect if a node is rebooted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an individual setting that controls some aspect of DAX behavior.'),
)

export type Parameter = v.InferOutput<typeof ParameterSchema>

export const ParameterListSchema = v.array(ParameterSchema)

export type ParameterList = v.InferOutput<typeof ParameterListSchema>

export const DescribeDefaultParametersResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    Parameters: v.intersect([
      ParameterListSchema,
      v.pipe(
        v.any(),
        v.description('A list of parameters. Each element in the list represents one parameter.'),
      ),
    ]),
  }),
)

export type DescribeDefaultParametersResponse = v.InferOutput<
  typeof DescribeDefaultParametersResponseSchema
>

export const DescribeDefaultParametersRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDefaultParametersRequest = v.InferOutput<
  typeof DescribeDefaultParametersRequestSchema
>

export const SourceTypeSchema = v.picklist(['CLUSTER', 'PARAMETER_GROUP', 'SUBNET_GROUP'])

export type SourceType = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      SourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source of the event. For example, if the event occurred at the node level, the source would be the node ID.',
          ),
        ),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the origin of this event - a cluster, a parameter group, a node ID, etc.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A user-defined message associated with the event.')),
      ]),
      Date: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time when the event occurred.')),
      ]),
    }),
  ),
  v.description(
    'Represents a single occurrence of something interesting within the system. Some examples of events are creating a DAX cluster, adding or removing a node, or rebooting a node.',
  ),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventList = v.InferOutput<typeof EventListSchema>

export const DescribeEventsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    Events: v.intersect([
      EventListSchema,
      v.pipe(
        v.any(),
        v.description('An array of events. Each element in the array represents one event.'),
      ),
    ]),
  }),
)

export type DescribeEventsResponse = v.InferOutput<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = v.partial(
  v.object({
    SourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the event source for which events will be returned. If not specified, then all sources are included in the response.',
        ),
      ),
    ]),
    SourceType: v.intersect([
      SourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event source to retrieve events for. If no value is specified, all events are returned.',
        ),
      ),
    ]),
    StartTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The beginning of the time interval to retrieve events for, specified in ISO 8601 format.',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end of the time interval for which to retrieve events, specified in ISO 8601 format.',
        ),
      ),
    ]),
    Duration: v.intersect([
      IntegerOptionalSchema,
      v.pipe(v.any(), v.description("The number of minutes' worth of events to retrieve.")),
    ]),
    MaxResults: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsRequest = v.InferOutput<typeof DescribeEventsRequestSchema>

export const ParameterGroupListSchema = v.array(ParameterGroupSchema)

export type ParameterGroupList = v.InferOutput<typeof ParameterGroupListSchema>

export const DescribeParameterGroupsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    ParameterGroups: v.intersect([
      ParameterGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of parameter groups. Each element in the array represents one parameter group.',
        ),
      ),
    ]),
  }),
)

export type DescribeParameterGroupsResponse = v.InferOutput<
  typeof DescribeParameterGroupsResponseSchema
>

export const ParameterGroupNameListSchema = v.array(StringSchema)

export type ParameterGroupNameList = v.InferOutput<typeof ParameterGroupNameListSchema>

export const DescribeParameterGroupsRequestSchema = v.partial(
  v.object({
    ParameterGroupNames: v.intersect([
      ParameterGroupNameListSchema,
      v.pipe(v.any(), v.description('The names of the parameter groups.')),
    ]),
    MaxResults: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeParameterGroupsRequest = v.InferOutput<
  typeof DescribeParameterGroupsRequestSchema
>

export const DescribeParametersResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    Parameters: v.intersect([
      ParameterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of parameters within a parameter group. Each element in the list represents one parameter.',
        ),
      ),
    ]),
  }),
)

export type DescribeParametersResponse = v.InferOutput<typeof DescribeParametersResponseSchema>

export const DescribeParametersRequestSchema = v.object({
  ParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the parameter group.')),
  ]),
  Source: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeParametersRequest = v.InferOutput<typeof DescribeParametersRequestSchema>

export const SubnetGroupListSchema = v.array(SubnetGroupSchema)

export type SubnetGroupList = v.InferOutput<typeof SubnetGroupListSchema>

export const DescribeSubnetGroupsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
    SubnetGroups: v.intersect([
      SubnetGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of subnet groups. Each element in the array represents a single subnet group.',
        ),
      ),
    ]),
  }),
)

export type DescribeSubnetGroupsResponse = v.InferOutput<typeof DescribeSubnetGroupsResponseSchema>

export const SubnetGroupNameListSchema = v.array(StringSchema)

export type SubnetGroupNameList = v.InferOutput<typeof SubnetGroupNameListSchema>

export const DescribeSubnetGroupsRequestSchema = v.partial(
  v.object({
    SubnetGroupNames: v.intersect([
      SubnetGroupNameListSchema,
      v.pipe(v.any(), v.description('The name of the subnet group.')),
    ]),
    MaxResults: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeSubnetGroupsRequest = v.InferOutput<typeof DescribeSubnetGroupsRequestSchema>

export const IncreaseReplicationFactorResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(
        v.any(),
        v.description('A description of the DAX cluster. with its new replication factor.'),
      ),
    ]),
  }),
)

export type IncreaseReplicationFactorResponse = v.InferOutput<
  typeof IncreaseReplicationFactorResponseSchema
>

export const IncreaseReplicationFactorRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the DAX cluster that will receive additional nodes.'),
    ),
  ]),
  NewReplicationFactor: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The new number of nodes for the DAX cluster.')),
  ]),
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZoneListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Availability Zones (AZs) in which the cluster nodes will be created. All nodes belonging to the cluster are placed in these Availability Zones. Use this parameter if you want to distribute the nodes across multiple AZs.',
        ),
      ),
    ]),
  ),
})

export type IncreaseReplicationFactorRequest = v.InferOutput<
  typeof IncreaseReplicationFactorRequestSchema
>

export const ListTagsResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tags currently associated with the DAX cluster.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this value is present, there are additional results to be displayed. To retrieve them, call <code>ListTags</code> again, with <code>NextToken</code> set to this value.',
        ),
      ),
    ]),
  }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DAX resource to which the tags belong.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token.',
        ),
      ),
    ]),
  ),
})

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const InvalidARNFaultSchema = v.any()

export type InvalidARNFault = v.InferOutput<typeof InvalidARNFaultSchema>

export const RebootNodeResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(
        v.any(),
        v.description('A description of the DAX cluster after a node has been rebooted.'),
      ),
    ]),
  }),
)

export type RebootNodeResponse = v.InferOutput<typeof RebootNodeResponseSchema>

export const RebootNodeRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the DAX cluster containing the node to be rebooted.'),
    ),
  ]),
  NodeId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The system-assigned ID of the node to be rebooted.')),
  ]),
})

export type RebootNodeRequest = v.InferOutput<typeof RebootNodeRequestSchema>

export const TagResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of tags that are associated with the DAX resource.')),
    ]),
  }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DAX resource to which tags should be added.')),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tags to be assigned to the DAX resource. ')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tag keys that have been removed from the cluster.')),
    ]),
  }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const KeyListSchema = v.array(StringSchema)

export type KeyList = v.InferOutput<typeof KeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the DAX resource from which the tags should be removed.'),
    ),
  ]),
  TagKeys: v.intersect([
    KeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of tag keys. If the DAX cluster has any tags with these keys, then the tags are removed from the cluster.',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const TagNotFoundFaultSchema = v.any()

export type TagNotFoundFault = v.InferOutput<typeof TagNotFoundFaultSchema>

export const UpdateClusterResponseSchema = v.partial(
  v.object({
    Cluster: v.intersect([
      ClusterSchema,
      v.pipe(
        v.any(),
        v.description('A description of the DAX cluster, after it has been modified.'),
      ),
    ]),
  }),
)

export type UpdateClusterResponse = v.InferOutput<typeof UpdateClusterResponseSchema>

export const UpdateClusterRequestSchema = v.object({
  ClusterName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DAX cluster to be modified.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description of the changes being made to the cluster.')),
    ]),
  ),
  PreferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
        ),
      ),
    ]),
  ),
  NotificationTopicArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) that identifies the topic.')),
    ]),
  ),
  NotificationTopicStatus: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
        ),
      ),
    ]),
  ),
  ParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of a parameter group for this cluster.')),
    ]),
  ),
  SecurityGroupIds: v.optional(
    v.intersect([
      SecurityGroupIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of user-specified security group IDs to be assigned to each node in the DAX cluster. If this parameter is not specified, DAX assigns the default VPC security group to each node.',
        ),
      ),
    ]),
  ),
})

export type UpdateClusterRequest = v.InferOutput<typeof UpdateClusterRequestSchema>

export const UpdateParameterGroupResponseSchema = v.partial(
  v.object({
    ParameterGroup: v.intersect([
      ParameterGroupSchema,
      v.pipe(v.any(), v.description('The parameter group that has been modified.')),
    ]),
  }),
)

export type UpdateParameterGroupResponse = v.InferOutput<typeof UpdateParameterGroupResponseSchema>

export const ParameterNameValueSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      ParameterValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the parameter.')),
      ]),
    }),
  ),
  v.description('An individual DAX parameter.'),
)

export type ParameterNameValue = v.InferOutput<typeof ParameterNameValueSchema>

export const ParameterNameValueListSchema = v.array(ParameterNameValueSchema)

export type ParameterNameValueList = v.InferOutput<typeof ParameterNameValueListSchema>

export const UpdateParameterGroupRequestSchema = v.object({
  ParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the parameter group.')),
  ]),
  ParameterNameValues: v.intersect([
    ParameterNameValueListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An array of name-value pairs for the parameters in the group. Each element in the array represents a single parameter.</p> <note> <p> <code>record-ttl-millis</code> and <code>query-ttl-millis</code> are the only supported parameter names. For more details, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html#DAX.cluster-management.custom-settings.ttl">Configuring TTL Settings</a>.</p> </note>',
      ),
    ),
  ]),
})

export type UpdateParameterGroupRequest = v.InferOutput<typeof UpdateParameterGroupRequestSchema>

export const UpdateSubnetGroupResponseSchema = v.partial(
  v.object({
    SubnetGroup: v.intersect([
      SubnetGroupSchema,
      v.pipe(v.any(), v.description('The subnet group that has been modified.')),
    ]),
  }),
)

export type UpdateSubnetGroupResponse = v.InferOutput<typeof UpdateSubnetGroupResponseSchema>

export const UpdateSubnetGroupRequestSchema = v.object({
  SubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the subnet group.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description of the subnet group.')),
    ]),
  ),
  SubnetIds: v.optional(
    v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('A list of subnet IDs in the subnet group.')),
    ]),
  ),
})

export type UpdateSubnetGroupRequest = v.InferOutput<typeof UpdateSubnetGroupRequestSchema>

export const SubnetInUseSchema = v.any()

export type SubnetInUse = v.InferOutput<typeof SubnetInUseSchema>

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

export const postXAmzTargetAmazonDAXV3CreateClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.CreateCluster'),
  }),
  json: CreateClusterRequestSchema,
  response: CreateClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3CreateParameterGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.CreateParameterGroup'),
  }),
  json: CreateParameterGroupRequestSchema,
  response: CreateParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3CreateSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.CreateSubnetGroup'),
  }),
  json: CreateSubnetGroupRequestSchema,
  response: CreateSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DecreaseReplicationFactorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DecreaseReplicationFactor'),
  }),
  json: DecreaseReplicationFactorRequestSchema,
  response: DecreaseReplicationFactorResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DeleteCluster'),
  }),
  json: DeleteClusterRequestSchema,
  response: DeleteClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteParameterGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DeleteParameterGroup'),
  }),
  json: DeleteParameterGroupRequestSchema,
  response: DeleteParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DeleteSubnetGroup'),
  }),
  json: DeleteSubnetGroupRequestSchema,
  response: DeleteSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeClustersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeClusters'),
  }),
  json: DescribeClustersRequestSchema,
  response: DescribeClustersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeDefaultParametersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeDefaultParameters'),
  }),
  json: DescribeDefaultParametersRequestSchema,
  response: DescribeDefaultParametersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeEventsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeEvents'),
  }),
  json: DescribeEventsRequestSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeParameterGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeParameterGroups'),
  }),
  json: DescribeParameterGroupsRequestSchema,
  response: DescribeParameterGroupsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeParametersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeParameters'),
  }),
  json: DescribeParametersRequestSchema,
  response: DescribeParametersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeSubnetGroupsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.DescribeSubnetGroups'),
  }),
  json: DescribeSubnetGroupsRequestSchema,
  response: DescribeSubnetGroupsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3IncreaseReplicationFactorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.IncreaseReplicationFactor'),
  }),
  json: IncreaseReplicationFactorRequestSchema,
  response: IncreaseReplicationFactorResponseSchema,
})

export const postXAmzTargetAmazonDAXV3ListTagsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3RebootNodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.RebootNode'),
  }),
  json: RebootNodeRequestSchema,
  response: RebootNodeResponseSchema,
})

export const postXAmzTargetAmazonDAXV3TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateClusterHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.UpdateCluster'),
  }),
  json: UpdateClusterRequestSchema,
  response: UpdateClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateParameterGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.UpdateParameterGroup'),
  }),
  json: UpdateParameterGroupRequestSchema,
  response: UpdateParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateSubnetGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonDAXV3.UpdateSubnetGroup'),
  }),
  json: UpdateSubnetGroupRequestSchema,
  response: UpdateSubnetGroupResponseSchema,
})
