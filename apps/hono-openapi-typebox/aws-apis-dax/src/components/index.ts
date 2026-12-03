import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const IntegerOptionalSchema = Type.Integer({ ref: 'IntegerOptional' })

export type IntegerOptional = Static<typeof IntegerOptionalSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const EndpointSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The DNS hostname of the endpoint.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port number that applications should use to connect to the endpoint.',
        }),
      ]),
    ),
    URL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL that applications should use to connect to the endpoint. The default ports are 8111 for the "dax" protocol and 9111 for the "daxs" protocol.',
        }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'Represents the information required for client programs to connect to the endpoint for a DAX cluster.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const NodeIdentifierListSchema = Type.Array(StringSchema, { ref: 'NodeIdentifierList' })

export type NodeIdentifierList = Static<typeof NodeIdentifierListSchema>

export const TStampSchema = Type.String({ ref: 'TStamp', format: 'date-time' })

export type TStamp = Static<typeof TStampSchema>

export const NodeSchema = Type.Object(
  {
    NodeId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A system-generated identifier for the node.' }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.',
        }),
      ]),
    ),
    NodeCreateTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description: 'The date and time (in UNIX epoch format) when the node was launched.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Availability Zone (AZ) in which the node has been deployed.',
        }),
      ]),
    ),
    NodeStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The current status of the node. For example: <code>available</code>.',
        }),
      ]),
    ),
    ParameterGroupStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The status of the parameter group associated with this node. For example, <code>in-sync</code>.',
        }),
      ]),
    ),
  },
  { ref: 'Node', description: 'Represents an individual node within a DAX cluster.' },
)

export type Node = Static<typeof NodeSchema>

export const NodeListSchema = Type.Array(NodeSchema, { ref: 'NodeList' })

export type NodeList = Static<typeof NodeListSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    TopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the topic. ' }),
      ]),
    ),
    TopicStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const SecurityGroupMembershipSchema = Type.Object(
  {
    SecurityGroupIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique ID for this security group.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of this security group.' }),
      ]),
    ),
  },
  {
    ref: 'SecurityGroupMembership',
    description: 'An individual VPC security group and its status.',
  },
)

export type SecurityGroupMembership = Static<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = Type.Array(SecurityGroupMembershipSchema, {
  ref: 'SecurityGroupMembershipList',
})

export type SecurityGroupMembershipList = Static<typeof SecurityGroupMembershipListSchema>

export const ParameterGroupStatusSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter group.' })]),
    ),
    ParameterApplyStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of parameter updates. ' }),
      ]),
    ),
    NodeIdsToReboot: Type.Optional(
      Type.Intersect([
        NodeIdentifierListSchema,
        Type.Any({ description: 'The node IDs of one or more nodes to be rebooted.' }),
      ]),
    ),
  },
  { ref: 'ParameterGroupStatus', description: 'The status of a parameter group.' },
)

export type ParameterGroupStatus = Static<typeof ParameterGroupStatusSchema>

export const SSEStatusSchema = Type.Union(
  [
    Type.Literal('ENABLING'),
    Type.Literal('ENABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'SSEStatus' },
)

export type SSEStatus = Static<typeof SSEStatusSchema>

export const SSEDescriptionSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        SSEStatusSchema,
        Type.Any({
          description:
            '<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SSEDescription',
    description:
      'The description of the server-side encryption status on the specified DAX cluster.',
  },
)

export type SSEDescription = Static<typeof SSEDescriptionSchema>

export const ClusterEndpointEncryptionTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('TLS')],
  { ref: 'ClusterEndpointEncryptionType' },
)

export type ClusterEndpointEncryptionType = Static<typeof ClusterEndpointEncryptionTypeSchema>

export const ClusterSchema = Type.Object(
  {
    ClusterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the DAX cluster.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description of the cluster.' })]),
    ),
    ClusterArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) that uniquely identifies the cluster. ',
        }),
      ]),
    ),
    TotalNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: 'The total number of nodes in the cluster.' }),
      ]),
    ),
    ActiveNodes: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            'The number of nodes in the cluster that are active (i.e., capable of serving requests).',
        }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the cluster.' }),
      ]),
    ),
    ClusterDiscoveryEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.',
        }),
      ]),
    ),
    NodeIdsToRemove: Type.Optional(
      Type.Intersect([
        NodeIdentifierListSchema,
        Type.Any({ description: 'A list of nodes to be removed from the cluster.' }),
      ]),
    ),
    Nodes: Type.Optional(
      Type.Intersect([
        NodeListSchema,
        Type.Any({ description: 'A list of nodes that are currently in the cluster.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
        }),
      ]),
    ),
    NotificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({
          description:
            'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
        }),
      ]),
    ),
    SubnetGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The subnet group where the DAX cluster is running.' }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupMembershipListSchema,
        Type.Any({
          description:
            'A list of security groups, and the status of each, for the nodes in the cluster.',
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
        }),
      ]),
    ),
    ParameterGroup: Type.Optional(
      Type.Intersect([
        ParameterGroupStatusSchema,
        Type.Any({ description: 'The parameter group being used by nodes in the cluster.' }),
      ]),
    ),
    SSEDescription: Type.Optional(
      Type.Intersect([
        SSEDescriptionSchema,
        Type.Any({
          description:
            'The description of the server-side encryption status on the specified DAX cluster.',
        }),
      ]),
    ),
    ClusterEndpointEncryptionType: Type.Optional(
      Type.Intersect([
        ClusterEndpointEncryptionTypeSchema,
        Type.Any({
          description:
            "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'Cluster', description: 'Contains all of the attributes of a specific DAX cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const CreateClusterResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'A description of the DAX cluster that you have created.' }),
      ]),
    ),
  },
  { ref: 'CreateClusterResponse' },
)

export type CreateClusterResponse = Static<typeof CreateClusterResponseSchema>

export const AvailabilityZoneListSchema = Type.Array(StringSchema, { ref: 'AvailabilityZoneList' })

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const SecurityGroupIdentifierListSchema = Type.Array(StringSchema, {
  ref: 'SecurityGroupIdentifierList',
})

export type SecurityGroupIdentifierList = Static<typeof SecurityGroupIdentifierListSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The key for the tag. Tag keys are case sensitive. Every DAX cluster can only have one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The value of the tag. Tag values are case-sensitive and can be null. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>A description of a tag. Every tag is a key-value pair. You can add up to 50 tags to a single DAX cluster.</p> <p>AWS-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code>.</p> <p>You cannot backdate the application of a tag.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const SSEEnabledSchema = Type.Boolean({ ref: 'SSEEnabled' })

export type SSEEnabled = Static<typeof SSEEnabledSchema>

export const SSESpecificationSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      SSEEnabledSchema,
      Type.Any({
        description:
          'Indicates whether server-side encryption is enabled (true) or disabled (false) on the cluster.',
      }),
    ]),
  },
  {
    ref: 'SSESpecification',
    description: 'Represents the settings used to enable server-side encryption.',
  },
)

export type SSESpecification = Static<typeof SSESpecificationSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 20 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
    ]),
    NodeType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The compute and memory capacity of the nodes in the cluster.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the cluster.' })]),
    ),
    ReplicationFactor: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node cluster, without any read replicas. For additional fault tolerance, you can create a multiple node cluster with one or more read replicas. To do this, set <code>ReplicationFactor</code> to a number between 3 (one primary and two read replicas) and 10 (one primary and nine read replicas). <code>If the AvailabilityZones</code> parameter is provided, its length must equal the <code>ReplicationFactor</code>.</p> <note> <p>AWS recommends that you have at least two read replicas per cluster.</p> </note>',
      }),
    ]),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({
          description:
            'The Availability Zones (AZs) in which the cluster nodes will reside after the cluster has been created or updated. If provided, the length of this list must equal the <code>ReplicationFactor</code> parameter. If you omit this parameter, DAX will spread the nodes across Availability Zones for the highest availability.',
        }),
      ]),
    ),
    SubnetGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the subnet group to be used for the replication group.</p> <important> <p>DAX clusters can only run in an Amazon VPC environment. All of the subnets that you specify in a subnet group must exist in the same VPC.</p> </important>',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdentifierListSchema,
        Type.Any({
          description:
            '<p>A list of security group IDs to be assigned to each node in the DAX cluster. (Each of the security group ID is system-generated.)</p> <p>If this parameter is not specified, DAX assigns the default VPC security group to each node.</p>',
        }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Specifies the weekly time range during which maintenance on the DAX cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:05:00-sun:09:00</code> </p> <note> <p>If you don't specify a preferred maintenance window when you create or modify a cache cluster, DAX assigns a 60-minute maintenance window on a randomly selected day of the week.</p> </note>",
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications will be sent.</p> <note> <p>The Amazon SNS topic owner must be same as the DAX cluster owner.</p> </note>',
        }),
      ]),
    ),
    IamRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
      }),
    ]),
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The parameter group to be associated with the DAX cluster.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A set of tags to associate with the DAX cluster. ' }),
      ]),
    ),
    SSESpecification: Type.Optional(
      Type.Intersect([
        SSESpecificationSchema,
        Type.Any({
          description:
            'Represents the settings used to enable server-side encryption on the cluster.',
        }),
      ]),
    ),
    ClusterEndpointEncryptionType: Type.Optional(
      Type.Intersect([
        ClusterEndpointEncryptionTypeSchema,
        Type.Any({
          description:
            "<p>The type of encryption the cluster's endpoint should support. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> </li> <li> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const ClusterAlreadyExistsFaultSchema = Type.Any({ ref: 'ClusterAlreadyExistsFault' })

export type ClusterAlreadyExistsFault = Static<typeof ClusterAlreadyExistsFaultSchema>

export const InvalidClusterStateFaultSchema = Type.Any({ ref: 'InvalidClusterStateFault' })

export type InvalidClusterStateFault = Static<typeof InvalidClusterStateFaultSchema>

export const InsufficientClusterCapacityFaultSchema = Type.Any({
  ref: 'InsufficientClusterCapacityFault',
})

export type InsufficientClusterCapacityFault = Static<typeof InsufficientClusterCapacityFaultSchema>

export const SubnetGroupNotFoundFaultSchema = Type.Any({ ref: 'SubnetGroupNotFoundFault' })

export type SubnetGroupNotFoundFault = Static<typeof SubnetGroupNotFoundFaultSchema>

export const InvalidParameterGroupStateFaultSchema = Type.Any({
  ref: 'InvalidParameterGroupStateFault',
})

export type InvalidParameterGroupStateFault = Static<typeof InvalidParameterGroupStateFaultSchema>

export const ParameterGroupNotFoundFaultSchema = Type.Any({ ref: 'ParameterGroupNotFoundFault' })

export type ParameterGroupNotFoundFault = Static<typeof ParameterGroupNotFoundFaultSchema>

export const ClusterQuotaForCustomerExceededFaultSchema = Type.Any({
  ref: 'ClusterQuotaForCustomerExceededFault',
})

export type ClusterQuotaForCustomerExceededFault = Static<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = Type.Any({
  ref: 'NodeQuotaForClusterExceededFault',
})

export type NodeQuotaForClusterExceededFault = Static<typeof NodeQuotaForClusterExceededFaultSchema>

export const NodeQuotaForCustomerExceededFaultSchema = Type.Any({
  ref: 'NodeQuotaForCustomerExceededFault',
})

export type NodeQuotaForCustomerExceededFault = Static<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = Type.Any({ ref: 'InvalidVPCNetworkStateFault' })

export type InvalidVPCNetworkStateFault = Static<typeof InvalidVPCNetworkStateFaultSchema>

export const TagQuotaPerResourceExceededSchema = Type.Any({ ref: 'TagQuotaPerResourceExceeded' })

export type TagQuotaPerResourceExceeded = Static<typeof TagQuotaPerResourceExceededSchema>

export const ServiceLinkedRoleNotFoundFaultSchema = Type.Any({
  ref: 'ServiceLinkedRoleNotFoundFault',
})

export type ServiceLinkedRoleNotFoundFault = Static<typeof ServiceLinkedRoleNotFoundFaultSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = Type.Any({
  ref: 'InvalidParameterCombinationException',
})

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ParameterGroupSchema = Type.Object(
  {
    ParameterGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter group.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the parameter group.' }),
      ]),
    ),
  },
  {
    ref: 'ParameterGroup',
    description: 'A named set of parameters that are applied to all of the nodes in a DAX cluster.',
  },
)

export type ParameterGroup = Static<typeof ParameterGroupSchema>

export const CreateParameterGroupResponseSchema = Type.Object(
  {
    ParameterGroup: Type.Optional(
      Type.Intersect([
        ParameterGroupSchema,
        Type.Any({ description: 'Represents the output of a <i>CreateParameterGroup</i> action.' }),
      ]),
    ),
  },
  { ref: 'CreateParameterGroupResponse' },
)

export type CreateParameterGroupResponse = Static<typeof CreateParameterGroupResponseSchema>

export const CreateParameterGroupRequestSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the parameter group to apply to all of the clusters in this replication group.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the parameter group.' }),
      ]),
    ),
  },
  { ref: 'CreateParameterGroupRequest' },
)

export type CreateParameterGroupRequest = Static<typeof CreateParameterGroupRequestSchema>

export const ParameterGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'ParameterGroupQuotaExceededFault',
})

export type ParameterGroupQuotaExceededFault = Static<typeof ParameterGroupQuotaExceededFaultSchema>

export const ParameterGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'ParameterGroupAlreadyExistsFault',
})

export type ParameterGroupAlreadyExistsFault = Static<typeof ParameterGroupAlreadyExistsFaultSchema>

export const SubnetSchema = Type.Object(
  {
    SubnetIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The system-assigned identifier for the subnet.' }),
      ]),
    ),
    SubnetAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Availability Zone (AZ) for the subnet.' }),
      ]),
    ),
  },
  {
    ref: 'Subnet',
    description:
      'Represents the subnet associated with a DAX cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with DAX.',
  },
)

export type Subnet = Static<typeof SubnetSchema>

export const SubnetListSchema = Type.Array(SubnetSchema, { ref: 'SubnetList' })

export type SubnetList = Static<typeof SubnetListSchema>

export const SubnetGroupSchema = Type.Object(
  {
    SubnetGroupName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the subnet group.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the subnet group.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Virtual Private Cloud identifier (VPC ID) of the subnet group.',
        }),
      ]),
    ),
    Subnets: Type.Optional(
      Type.Intersect([
        SubnetListSchema,
        Type.Any({ description: 'A list of subnets associated with the subnet group. ' }),
      ]),
    ),
  },
  {
    ref: 'SubnetGroup',
    description:
      '<p>Represents the output of one of the following actions:</p> <ul> <li> <p> <i>CreateSubnetGroup</i> </p> </li> <li> <p> <i>ModifySubnetGroup</i> </p> </li> </ul>',
  },
)

export type SubnetGroup = Static<typeof SubnetGroupSchema>

export const CreateSubnetGroupResponseSchema = Type.Object(
  {
    SubnetGroup: Type.Optional(
      Type.Intersect([
        SubnetGroupSchema,
        Type.Any({ description: 'Represents the output of a <i>CreateSubnetGroup</i> operation.' }),
      ]),
    ),
  },
  { ref: 'CreateSubnetGroupResponse' },
)

export type CreateSubnetGroupResponse = Static<typeof CreateSubnetGroupResponseSchema>

export const SubnetIdentifierListSchema = Type.Array(StringSchema, { ref: 'SubnetIdentifierList' })

export type SubnetIdentifierList = Static<typeof SubnetIdentifierListSchema>

export const CreateSubnetGroupRequestSchema = Type.Object(
  {
    SubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'A name for the subnet group. This value is stored as a lowercase string. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description for the subnet group' }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdentifierListSchema,
      Type.Any({ description: 'A list of VPC subnet IDs for the subnet group.' }),
    ]),
  },
  { ref: 'CreateSubnetGroupRequest' },
)

export type CreateSubnetGroupRequest = Static<typeof CreateSubnetGroupRequestSchema>

export const SubnetGroupAlreadyExistsFaultSchema = Type.Any({
  ref: 'SubnetGroupAlreadyExistsFault',
})

export type SubnetGroupAlreadyExistsFault = Static<typeof SubnetGroupAlreadyExistsFaultSchema>

export const SubnetGroupQuotaExceededFaultSchema = Type.Any({
  ref: 'SubnetGroupQuotaExceededFault',
})

export type SubnetGroupQuotaExceededFault = Static<typeof SubnetGroupQuotaExceededFaultSchema>

export const SubnetQuotaExceededFaultSchema = Type.Any({ ref: 'SubnetQuotaExceededFault' })

export type SubnetQuotaExceededFault = Static<typeof SubnetQuotaExceededFaultSchema>

export const InvalidSubnetSchema = Type.Any({ ref: 'InvalidSubnet' })

export type InvalidSubnet = Static<typeof InvalidSubnetSchema>

export const DecreaseReplicationFactorResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({
          description:
            'A description of the DAX cluster, after you have decreased its replication factor.',
        }),
      ]),
    ),
  },
  { ref: 'DecreaseReplicationFactorResponse' },
)

export type DecreaseReplicationFactorResponse = Static<
  typeof DecreaseReplicationFactorResponseSchema
>

export const DecreaseReplicationFactorRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX cluster from which you want to remove nodes.' }),
    ]),
    NewReplicationFactor: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The new number of nodes for the DAX cluster.' }),
    ]),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({ description: 'The Availability Zone(s) from which to remove nodes.' }),
      ]),
    ),
    NodeIdsToRemove: Type.Optional(
      Type.Intersect([
        NodeIdentifierListSchema,
        Type.Any({
          description: 'The unique identifiers of the nodes to be removed from the cluster.',
        }),
      ]),
    ),
  },
  { ref: 'DecreaseReplicationFactorRequest' },
)

export type DecreaseReplicationFactorRequest = Static<typeof DecreaseReplicationFactorRequestSchema>

export const ClusterNotFoundFaultSchema = Type.Any({ ref: 'ClusterNotFoundFault' })

export type ClusterNotFoundFault = Static<typeof ClusterNotFoundFaultSchema>

export const NodeNotFoundFaultSchema = Type.Any({ ref: 'NodeNotFoundFault' })

export type NodeNotFoundFault = Static<typeof NodeNotFoundFaultSchema>

export const DeleteClusterResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'A description of the DAX cluster that is being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteClusterResponse' },
)

export type DeleteClusterResponse = Static<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the cluster to be deleted.' }),
    ]),
  },
  { ref: 'DeleteClusterRequest' },
)

export type DeleteClusterRequest = Static<typeof DeleteClusterRequestSchema>

export const DeleteParameterGroupResponseSchema = Type.Object(
  {
    DeletionMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-specified message for this action (i.e., a reason for deleting the parameter group).',
        }),
      ]),
    ),
  },
  { ref: 'DeleteParameterGroupResponse' },
)

export type DeleteParameterGroupResponse = Static<typeof DeleteParameterGroupResponseSchema>

export const DeleteParameterGroupRequestSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the parameter group to delete.' }),
    ]),
  },
  { ref: 'DeleteParameterGroupRequest' },
)

export type DeleteParameterGroupRequest = Static<typeof DeleteParameterGroupRequestSchema>

export const DeleteSubnetGroupResponseSchema = Type.Object(
  {
    DeletionMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A user-specified message for this action (i.e., a reason for deleting the subnet group).',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSubnetGroupResponse' },
)

export type DeleteSubnetGroupResponse = Static<typeof DeleteSubnetGroupResponseSchema>

export const DeleteSubnetGroupRequestSchema = Type.Object(
  {
    SubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the subnet group to delete.' }),
    ]),
  },
  { ref: 'DeleteSubnetGroupRequest' },
)

export type DeleteSubnetGroupRequest = Static<typeof DeleteSubnetGroupRequestSchema>

export const SubnetGroupInUseFaultSchema = Type.Any({ ref: 'SubnetGroupInUseFault' })

export type SubnetGroupInUseFault = Static<typeof SubnetGroupInUseFaultSchema>

export const ClusterListSchema = Type.Array(ClusterSchema, { ref: 'ClusterList' })

export type ClusterList = Static<typeof ClusterListSchema>

export const DescribeClustersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Clusters: Type.Optional(
      Type.Intersect([
        ClusterListSchema,
        Type.Any({
          description:
            'The descriptions of your DAX clusters, in response to a <i>DescribeClusters</i> request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersResponse' },
)

export type DescribeClustersResponse = Static<typeof DescribeClustersResponseSchema>

export const ClusterNameListSchema = Type.Array(StringSchema, { ref: 'ClusterNameList' })

export type ClusterNameList = Static<typeof ClusterNameListSchema>

export const DescribeClustersRequestSchema = Type.Object(
  {
    ClusterNames: Type.Optional(
      Type.Intersect([
        ClusterNameListSchema,
        Type.Any({ description: 'The names of the DAX clusters being described.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClustersRequest' },
)

export type DescribeClustersRequest = Static<typeof DescribeClustersRequestSchema>

export const ParameterTypeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('NODE_TYPE_SPECIFIC')],
  { ref: 'ParameterType' },
)

export type ParameterType = Static<typeof ParameterTypeSchema>

export const NodeTypeSpecificValueSchema = Type.Object(
  {
    NodeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A node type to which the parameter value applies.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The parameter value for this node type.' }),
      ]),
    ),
  },
  {
    ref: 'NodeTypeSpecificValue',
    description: 'Represents a parameter value that is applicable to a particular node type.',
  },
)

export type NodeTypeSpecificValue = Static<typeof NodeTypeSpecificValueSchema>

export const NodeTypeSpecificValueListSchema = Type.Array(NodeTypeSpecificValueSchema, {
  ref: 'NodeTypeSpecificValueList',
})

export type NodeTypeSpecificValueList = Static<typeof NodeTypeSpecificValueListSchema>

export const IsModifiableSchema = Type.Union(
  [Type.Literal('TRUE'), Type.Literal('FALSE'), Type.Literal('CONDITIONAL')],
  { ref: 'IsModifiable' },
)

export type IsModifiable = Static<typeof IsModifiableSchema>

export const ChangeTypeSchema = Type.Union(
  [Type.Literal('IMMEDIATE'), Type.Literal('REQUIRES_REBOOT')],
  { ref: 'ChangeType' },
)

export type ChangeType = Static<typeof ChangeTypeSchema>

export const ParameterSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterType: Type.Optional(
      Type.Intersect([
        ParameterTypeSchema,
        Type.Any({
          description:
            'Determines whether the parameter can be applied to any nodes, or only nodes of a particular type.',
        }),
      ]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value for the parameter.' })]),
    ),
    NodeTypeSpecificValues: Type.Optional(
      Type.Intersect([
        NodeTypeSpecificValueListSchema,
        Type.Any({
          description: 'A list of node types, and specific parameter values for each node.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the parameter' })]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
        }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The data type of the parameter. For example, <code>integer</code>:',
        }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A range of values within which the parameter can be set.' }),
      ]),
    ),
    IsModifiable: Type.Optional(
      Type.Intersect([
        IsModifiableSchema,
        Type.Any({ description: 'Whether the customer is allowed to modify the parameter.' }),
      ]),
    ),
    ChangeType: Type.Optional(
      Type.Intersect([
        ChangeTypeSchema,
        Type.Any({
          description:
            'The conditions under which changes to this parameter can be applied. For example, <code>requires-reboot</code> indicates that a new value for this parameter will only take effect if a node is rebooted.',
        }),
      ]),
    ),
  },
  {
    ref: 'Parameter',
    description: 'Describes an individual setting that controls some aspect of DAX behavior.',
  },
)

export type Parameter = Static<typeof ParameterSchema>

export const ParameterListSchema = Type.Array(ParameterSchema, { ref: 'ParameterList' })

export type ParameterList = Static<typeof ParameterListSchema>

export const DescribeDefaultParametersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterListSchema,
        Type.Any({
          description: 'A list of parameters. Each element in the list represents one parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDefaultParametersResponse' },
)

export type DescribeDefaultParametersResponse = Static<
  typeof DescribeDefaultParametersResponseSchema
>

export const DescribeDefaultParametersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDefaultParametersRequest' },
)

export type DescribeDefaultParametersRequest = Static<typeof DescribeDefaultParametersRequestSchema>

export const SourceTypeSchema = Type.Union(
  [Type.Literal('CLUSTER'), Type.Literal('PARAMETER_GROUP'), Type.Literal('SUBNET_GROUP')],
  { ref: 'SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const EventSchema = Type.Object(
  {
    SourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The source of the event. For example, if the event occurred at the node level, the source would be the node ID.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'Specifies the origin of this event - a cluster, a parameter group, a node ID, etc.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A user-defined message associated with the event.' }),
      ]),
    ),
    Date: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({ description: 'The date and time when the event occurred.' }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a DAX cluster, adding or removing a node, or rebooting a node.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const DescribeEventsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({
          description: 'An array of events. Each element in the array represents one event.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsResponse' },
)

export type DescribeEventsResponse = Static<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = Type.Object(
  {
    SourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of the event source for which events will be returned. If not specified, then all sources are included in the response.',
        }),
      ]),
    ),
    SourceType: Type.Optional(
      Type.Intersect([
        SourceTypeSchema,
        Type.Any({
          description:
            'The event source to retrieve events for. If no value is specified, all events are returned.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The beginning of the time interval to retrieve events for, specified in ISO 8601 format.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TStampSchema,
        Type.Any({
          description:
            'The end of the time interval for which to retrieve events, specified in ISO 8601 format.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({ description: "The number of minutes' worth of events to retrieve." }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsRequest' },
)

export type DescribeEventsRequest = Static<typeof DescribeEventsRequestSchema>

export const ParameterGroupListSchema = Type.Array(ParameterGroupSchema, {
  ref: 'ParameterGroupList',
})

export type ParameterGroupList = Static<typeof ParameterGroupListSchema>

export const DescribeParameterGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ParameterGroups: Type.Optional(
      Type.Intersect([
        ParameterGroupListSchema,
        Type.Any({
          description:
            'An array of parameter groups. Each element in the array represents one parameter group.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeParameterGroupsResponse' },
)

export type DescribeParameterGroupsResponse = Static<typeof DescribeParameterGroupsResponseSchema>

export const ParameterGroupNameListSchema = Type.Array(StringSchema, {
  ref: 'ParameterGroupNameList',
})

export type ParameterGroupNameList = Static<typeof ParameterGroupNameListSchema>

export const DescribeParameterGroupsRequestSchema = Type.Object(
  {
    ParameterGroupNames: Type.Optional(
      Type.Intersect([
        ParameterGroupNameListSchema,
        Type.Any({ description: 'The names of the parameter groups.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeParameterGroupsRequest' },
)

export type DescribeParameterGroupsRequest = Static<typeof DescribeParameterGroupsRequestSchema>

export const DescribeParametersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterListSchema,
        Type.Any({
          description:
            'A list of parameters within a parameter group. Each element in the list represents one parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeParametersResponse' },
)

export type DescribeParametersResponse = Static<typeof DescribeParametersResponseSchema>

export const DescribeParametersRequestSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the parameter group.' }),
    ]),
    Source: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeParametersRequest' },
)

export type DescribeParametersRequest = Static<typeof DescribeParametersRequestSchema>

export const SubnetGroupListSchema = Type.Array(SubnetGroupSchema, { ref: 'SubnetGroupList' })

export type SubnetGroupList = Static<typeof SubnetGroupListSchema>

export const DescribeSubnetGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    SubnetGroups: Type.Optional(
      Type.Intersect([
        SubnetGroupListSchema,
        Type.Any({
          description:
            'An array of subnet groups. Each element in the array represents a single subnet group.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSubnetGroupsResponse' },
)

export type DescribeSubnetGroupsResponse = Static<typeof DescribeSubnetGroupsResponseSchema>

export const SubnetGroupNameListSchema = Type.Array(StringSchema, { ref: 'SubnetGroupNameList' })

export type SubnetGroupNameList = Static<typeof SubnetGroupNameListSchema>

export const DescribeSubnetGroupsRequestSchema = Type.Object(
  {
    SubnetGroupNames: Type.Optional(
      Type.Intersect([
        SubnetGroupNameListSchema,
        Type.Any({ description: 'The name of the subnet group.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSubnetGroupsRequest' },
)

export type DescribeSubnetGroupsRequest = Static<typeof DescribeSubnetGroupsRequestSchema>

export const IncreaseReplicationFactorResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({
          description: 'A description of the DAX cluster. with its new replication factor.',
        }),
      ]),
    ),
  },
  { ref: 'IncreaseReplicationFactorResponse' },
)

export type IncreaseReplicationFactorResponse = Static<
  typeof IncreaseReplicationFactorResponseSchema
>

export const IncreaseReplicationFactorRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX cluster that will receive additional nodes.' }),
    ]),
    NewReplicationFactor: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The new number of nodes for the DAX cluster.' }),
    ]),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({
          description:
            'The Availability Zones (AZs) in which the cluster nodes will be created. All nodes belonging to the cluster are placed in these Availability Zones. Use this parameter if you want to distribute the nodes across multiple AZs.',
        }),
      ]),
    ),
  },
  { ref: 'IncreaseReplicationFactorRequest' },
)

export type IncreaseReplicationFactorRequest = Static<typeof IncreaseReplicationFactorRequestSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of tags currently associated with the DAX cluster.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If this value is present, there are additional results to be displayed. To retrieve them, call <code>ListTags</code> again, with <code>NextToken</code> set to this value.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsResponse' },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX resource to which the tags belong.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsRequest' },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const InvalidARNFaultSchema = Type.Any({ ref: 'InvalidARNFault' })

export type InvalidARNFault = Static<typeof InvalidARNFaultSchema>

export const RebootNodeResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({
          description: 'A description of the DAX cluster after a node has been rebooted.',
        }),
      ]),
    ),
  },
  { ref: 'RebootNodeResponse' },
)

export type RebootNodeResponse = Static<typeof RebootNodeResponseSchema>

export const RebootNodeRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX cluster containing the node to be rebooted.' }),
    ]),
    NodeId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The system-assigned ID of the node to be rebooted.' }),
    ]),
  },
  { ref: 'RebootNodeRequest' },
)

export type RebootNodeRequest = Static<typeof RebootNodeRequestSchema>

export const TagResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags that are associated with the DAX resource.' }),
      ]),
    ),
  },
  { ref: 'TagResourceResponse' },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX resource to which tags should be added.' }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags to be assigned to the DAX resource. ' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tag keys that have been removed from the cluster.' }),
      ]),
    ),
  },
  { ref: 'UntagResourceResponse' },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const KeyListSchema = Type.Array(StringSchema, { ref: 'KeyList' })

export type KeyList = Static<typeof KeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The name of the DAX resource from which the tags should be removed.',
      }),
    ]),
    TagKeys: Type.Intersect([
      KeyListSchema,
      Type.Any({
        description:
          'A list of tag keys. If the DAX cluster has any tags with these keys, then the tags are removed from the cluster.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const TagNotFoundFaultSchema = Type.Any({ ref: 'TagNotFoundFault' })

export type TagNotFoundFault = Static<typeof TagNotFoundFaultSchema>

export const UpdateClusterResponseSchema = Type.Object(
  {
    Cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'A description of the DAX cluster, after it has been modified.' }),
      ]),
    ),
  },
  { ref: 'UpdateClusterResponse' },
)

export type UpdateClusterResponse = Static<typeof UpdateClusterResponseSchema>

export const UpdateClusterRequestSchema = Type.Object(
  {
    ClusterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the DAX cluster to be modified.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the changes being made to the cluster.' }),
      ]),
    ),
    PreferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
        }),
      ]),
    ),
    NotificationTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) that identifies the topic.' }),
      ]),
    ),
    NotificationTopicStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
        }),
      ]),
    ),
    ParameterGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a parameter group for this cluster.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdentifierListSchema,
        Type.Any({
          description:
            'A list of user-specified security group IDs to be assigned to each node in the DAX cluster. If this parameter is not specified, DAX assigns the default VPC security group to each node.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterRequest' },
)

export type UpdateClusterRequest = Static<typeof UpdateClusterRequestSchema>

export const UpdateParameterGroupResponseSchema = Type.Object(
  {
    ParameterGroup: Type.Optional(
      Type.Intersect([
        ParameterGroupSchema,
        Type.Any({ description: 'The parameter group that has been modified.' }),
      ]),
    ),
  },
  { ref: 'UpdateParameterGroupResponse' },
)

export type UpdateParameterGroupResponse = Static<typeof UpdateParameterGroupResponseSchema>

export const ParameterNameValueSchema = Type.Object(
  {
    ParameterName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the parameter.' })]),
    ),
    ParameterValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value of the parameter.' })]),
    ),
  },
  { ref: 'ParameterNameValue', description: 'An individual DAX parameter.' },
)

export type ParameterNameValue = Static<typeof ParameterNameValueSchema>

export const ParameterNameValueListSchema = Type.Array(ParameterNameValueSchema, {
  ref: 'ParameterNameValueList',
})

export type ParameterNameValueList = Static<typeof ParameterNameValueListSchema>

export const UpdateParameterGroupRequestSchema = Type.Object(
  {
    ParameterGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the parameter group.' }),
    ]),
    ParameterNameValues: Type.Intersect([
      ParameterNameValueListSchema,
      Type.Any({
        description:
          '<p>An array of name-value pairs for the parameters in the group. Each element in the array represents a single parameter.</p> <note> <p> <code>record-ttl-millis</code> and <code>query-ttl-millis</code> are the only supported parameter names. For more details, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html#DAX.cluster-management.custom-settings.ttl">Configuring TTL Settings</a>.</p> </note>',
      }),
    ]),
  },
  { ref: 'UpdateParameterGroupRequest' },
)

export type UpdateParameterGroupRequest = Static<typeof UpdateParameterGroupRequestSchema>

export const UpdateSubnetGroupResponseSchema = Type.Object(
  {
    SubnetGroup: Type.Optional(
      Type.Intersect([
        SubnetGroupSchema,
        Type.Any({ description: 'The subnet group that has been modified.' }),
      ]),
    ),
  },
  { ref: 'UpdateSubnetGroupResponse' },
)

export type UpdateSubnetGroupResponse = Static<typeof UpdateSubnetGroupResponseSchema>

export const UpdateSubnetGroupRequestSchema = Type.Object(
  {
    SubnetGroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the subnet group.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the subnet group.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdentifierListSchema,
        Type.Any({ description: 'A list of subnet IDs in the subnet group.' }),
      ]),
    ),
  },
  { ref: 'UpdateSubnetGroupRequest' },
)

export type UpdateSubnetGroupRequest = Static<typeof UpdateSubnetGroupRequestSchema>

export const SubnetInUseSchema = Type.Any({ ref: 'SubnetInUse' })

export type SubnetInUse = Static<typeof SubnetInUseSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
