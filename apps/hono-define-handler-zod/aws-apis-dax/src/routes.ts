import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const IntegerOptionalSchema = z.int()

export type IntegerOptional = z.infer<typeof IntegerOptionalSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const EndpointSchema = z
  .object({
    Address: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The DNS hostname of the endpoint.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port number that applications should use to connect to the endpoint.',
          }),
      )
      .exactOptional(),
    URL: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL that applications should use to connect to the endpoint. The default ports are 8111 for the "dax" protocol and 9111 for the "daxs" protocol.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the information required for client programs to connect to the endpoint for a DAX cluster.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const NodeIdentifierListSchema = z.array(StringSchema)

export type NodeIdentifierList = z.infer<typeof NodeIdentifierListSchema>

export const TStampSchema = z.iso.datetime({ offset: true })

export type TStamp = z.infer<typeof TStampSchema>

export const NodeSchema = z
  .object({
    NodeId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A system-generated identifier for the node.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.',
          }),
      )
      .exactOptional(),
    NodeCreateTime: z
      .intersection(
        TStampSchema,
        z
          .any()
          .meta({
            description: 'The date and time (in UNIX epoch format) when the node was launched.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Availability Zone (AZ) in which the node has been deployed.' }),
      )
      .exactOptional(),
    NodeStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The current status of the node. For example: <code>available</code>.',
          }),
      )
      .exactOptional(),
    ParameterGroupStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parameter group associated with this node. For example, <code>in-sync</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an individual node within a DAX cluster.' })

export type Node = z.infer<typeof NodeSchema>

export const NodeListSchema = z.array(NodeSchema)

export type NodeList = z.infer<typeof NodeListSchema>

export const NotificationConfigurationSchema = z
  .object({
    TopicArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the topic. ' }),
      )
      .exactOptional(),
    TopicStatus: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const SecurityGroupMembershipSchema = z
  .object({
    SecurityGroupIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique ID for this security group.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of this security group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An individual VPC security group and its status.' })

export type SecurityGroupMembership = z.infer<typeof SecurityGroupMembershipSchema>

export const SecurityGroupMembershipListSchema = z.array(SecurityGroupMembershipSchema)

export type SecurityGroupMembershipList = z.infer<typeof SecurityGroupMembershipListSchema>

export const ParameterGroupStatusSchema = z
  .object({
    ParameterGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter group.' }))
      .exactOptional(),
    ParameterApplyStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of parameter updates. ' }),
      )
      .exactOptional(),
    NodeIdsToReboot: z
      .intersection(
        NodeIdentifierListSchema,
        z.any().meta({ description: 'The node IDs of one or more nodes to be rebooted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status of a parameter group.' })

export type ParameterGroupStatus = z.infer<typeof ParameterGroupStatusSchema>

export const SSEStatusSchema = z.enum(['ENABLING', 'ENABLED', 'DISABLING', 'DISABLED'])

export type SSEStatus = z.infer<typeof SSEStatusSchema>

export const SSEDescriptionSchema = z
  .object({
    Status: z
      .intersection(
        SSEStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The description of the server-side encryption status on the specified DAX cluster.',
  })

export type SSEDescription = z.infer<typeof SSEDescriptionSchema>

export const ClusterEndpointEncryptionTypeSchema = z.enum(['NONE', 'TLS'])

export type ClusterEndpointEncryptionType = z.infer<typeof ClusterEndpointEncryptionTypeSchema>

export const ClusterSchema = z
  .object({
    ClusterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the DAX cluster.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description of the cluster.' }))
      .exactOptional(),
    ClusterArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) that uniquely identifies the cluster. ',
          }),
      )
      .exactOptional(),
    TotalNodes: z
      .intersection(
        IntegerOptionalSchema,
        z.any().meta({ description: 'The total number of nodes in the cluster.' }),
      )
      .exactOptional(),
    ActiveNodes: z
      .intersection(
        IntegerOptionalSchema,
        z
          .any()
          .meta({
            description:
              'The number of nodes in the cluster that are active (i.e., capable of serving requests).',
          }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the cluster.' }),
      )
      .exactOptional(),
    ClusterDiscoveryEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.',
          }),
      )
      .exactOptional(),
    NodeIdsToRemove: z
      .intersection(
        NodeIdentifierListSchema,
        z.any().meta({ description: 'A list of nodes to be removed from the cluster.' }),
      )
      .exactOptional(),
    Nodes: z
      .intersection(
        NodeListSchema,
        z.any().meta({ description: 'A list of nodes that are currently in the cluster.' }),
      )
      .exactOptional(),
    PreferredMaintenanceWindow: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
          }),
      )
      .exactOptional(),
    NotificationConfiguration: z
      .intersection(
        NotificationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).',
          }),
      )
      .exactOptional(),
    SubnetGroup: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The subnet group where the DAX cluster is running.' }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupMembershipListSchema,
        z
          .any()
          .meta({
            description:
              'A list of security groups, and the status of each, for the nodes in the cluster.',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
          }),
      )
      .exactOptional(),
    ParameterGroup: z
      .intersection(
        ParameterGroupStatusSchema,
        z.any().meta({ description: 'The parameter group being used by nodes in the cluster.' }),
      )
      .exactOptional(),
    SSEDescription: z
      .intersection(
        SSEDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description of the server-side encryption status on the specified DAX cluster.',
          }),
      )
      .exactOptional(),
    ClusterEndpointEncryptionType: z
      .intersection(
        ClusterEndpointEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains all of the attributes of a specific DAX cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const CreateClusterResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z.any().meta({ description: 'A description of the DAX cluster that you have created.' }),
    )
    .exactOptional(),
})

export type CreateClusterResponse = z.infer<typeof CreateClusterResponseSchema>

export const AvailabilityZoneListSchema = z.array(StringSchema)

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const SecurityGroupIdentifierListSchema = z.array(StringSchema)

export type SecurityGroupIdentifierList = z.infer<typeof SecurityGroupIdentifierListSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The key for the tag. Tag keys are case sensitive. Every DAX cluster can only have one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The value of the tag. Tag values are case-sensitive and can be null. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A description of a tag. Every tag is a key-value pair. You can add up to 50 tags to a single DAX cluster.</p> <p>AWS-assigned tag names and values are automatically assigned the <code>aws:</code> prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix <code>user:</code>.</p> <p>You cannot backdate the application of a tag.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const SSEEnabledSchema = z.boolean()

export type SSEEnabled = z.infer<typeof SSEEnabledSchema>

export const SSESpecificationSchema = z
  .object({
    Enabled: z.intersection(
      SSEEnabledSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether server-side encryption is enabled (true) or disabled (false) on the cluster.',
        }),
    ),
  })
  .meta({ description: 'Represents the settings used to enable server-side encryption.' })

export type SSESpecification = z.infer<typeof SSESpecificationSchema>

export const CreateClusterRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The cluster identifier. This parameter is stored as a lowercase string.</p> <p> <b>Constraints:</b> </p> <ul> <li> <p>A name must contain from 1 to 20 alphanumeric characters or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>A name cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
      }),
  ),
  NodeType: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The compute and memory capacity of the nodes in the cluster.' }),
  ),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'A description of the cluster.' }))
    .exactOptional(),
  ReplicationFactor: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          '<p>The number of nodes in the DAX cluster. A replication factor of 1 will create a single-node cluster, without any read replicas. For additional fault tolerance, you can create a multiple node cluster with one or more read replicas. To do this, set <code>ReplicationFactor</code> to a number between 3 (one primary and two read replicas) and 10 (one primary and nine read replicas). <code>If the AvailabilityZones</code> parameter is provided, its length must equal the <code>ReplicationFactor</code>.</p> <note> <p>AWS recommends that you have at least two read replicas per cluster.</p> </note>',
      }),
  ),
  AvailabilityZones: z
    .intersection(
      AvailabilityZoneListSchema,
      z
        .any()
        .meta({
          description:
            'The Availability Zones (AZs) in which the cluster nodes will reside after the cluster has been created or updated. If provided, the length of this list must equal the <code>ReplicationFactor</code> parameter. If you omit this parameter, DAX will spread the nodes across Availability Zones for the highest availability.',
        }),
    )
    .exactOptional(),
  SubnetGroupName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the subnet group to be used for the replication group.</p> <important> <p>DAX clusters can only run in an Amazon VPC environment. All of the subnets that you specify in a subnet group must exist in the same VPC.</p> </important>',
        }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of security group IDs to be assigned to each node in the DAX cluster. (Each of the security group ID is system-generated.)</p> <p>If this parameter is not specified, DAX assigns the default VPC security group to each node.</p>',
        }),
    )
    .exactOptional(),
  PreferredMaintenanceWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the weekly time range during which maintenance on the DAX cluster is performed. It is specified as a range in the format ddd:hh24:mi-ddd:hh24:mi (24H Clock UTC). The minimum maintenance window is a 60 minute period. Valid values for <code>ddd</code> are:</p> <ul> <li> <p> <code>sun</code> </p> </li> <li> <p> <code>mon</code> </p> </li> <li> <p> <code>tue</code> </p> </li> <li> <p> <code>wed</code> </p> </li> <li> <p> <code>thu</code> </p> </li> <li> <p> <code>fri</code> </p> </li> <li> <p> <code>sat</code> </p> </li> </ul> <p>Example: <code>sun:05:00-sun:09:00</code> </p> <note> <p>If you don't specify a preferred maintenance window when you create or modify a cache cluster, DAX assigns a 60-minute maintenance window on a randomly selected day of the week.</p> </note>",
        }),
    )
    .exactOptional(),
  NotificationTopicArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon SNS topic to which notifications will be sent.</p> <note> <p>The Amazon SNS topic owner must be same as the DAX cluster owner.</p> </note>',
        }),
    )
    .exactOptional(),
  IamRoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.",
      }),
  ),
  ParameterGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The parameter group to be associated with the DAX cluster.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A set of tags to associate with the DAX cluster. ' }),
    )
    .exactOptional(),
  SSESpecification: z
    .intersection(
      SSESpecificationSchema,
      z
        .any()
        .meta({
          description:
            'Represents the settings used to enable server-side encryption on the cluster.',
        }),
    )
    .exactOptional(),
  ClusterEndpointEncryptionType: z
    .intersection(
      ClusterEndpointEncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of encryption the cluster's endpoint should support. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> </li> <li> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const ClusterAlreadyExistsFaultSchema = z.any()

export type ClusterAlreadyExistsFault = z.infer<typeof ClusterAlreadyExistsFaultSchema>

export const InvalidClusterStateFaultSchema = z.any()

export type InvalidClusterStateFault = z.infer<typeof InvalidClusterStateFaultSchema>

export const InsufficientClusterCapacityFaultSchema = z.any()

export type InsufficientClusterCapacityFault = z.infer<
  typeof InsufficientClusterCapacityFaultSchema
>

export const SubnetGroupNotFoundFaultSchema = z.any()

export type SubnetGroupNotFoundFault = z.infer<typeof SubnetGroupNotFoundFaultSchema>

export const InvalidParameterGroupStateFaultSchema = z.any()

export type InvalidParameterGroupStateFault = z.infer<typeof InvalidParameterGroupStateFaultSchema>

export const ParameterGroupNotFoundFaultSchema = z.any()

export type ParameterGroupNotFoundFault = z.infer<typeof ParameterGroupNotFoundFaultSchema>

export const ClusterQuotaForCustomerExceededFaultSchema = z.any()

export type ClusterQuotaForCustomerExceededFault = z.infer<
  typeof ClusterQuotaForCustomerExceededFaultSchema
>

export const NodeQuotaForClusterExceededFaultSchema = z.any()

export type NodeQuotaForClusterExceededFault = z.infer<
  typeof NodeQuotaForClusterExceededFaultSchema
>

export const NodeQuotaForCustomerExceededFaultSchema = z.any()

export type NodeQuotaForCustomerExceededFault = z.infer<
  typeof NodeQuotaForCustomerExceededFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = z.any()

export type InvalidVPCNetworkStateFault = z.infer<typeof InvalidVPCNetworkStateFaultSchema>

export const TagQuotaPerResourceExceededSchema = z.any()

export type TagQuotaPerResourceExceeded = z.infer<typeof TagQuotaPerResourceExceededSchema>

export const ServiceLinkedRoleNotFoundFaultSchema = z.any()

export type ServiceLinkedRoleNotFoundFault = z.infer<typeof ServiceLinkedRoleNotFoundFaultSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = z.any()

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ParameterGroupSchema = z
  .object({
    ParameterGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter group.' }))
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the parameter group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A named set of parameters that are applied to all of the nodes in a DAX cluster.',
  })

export type ParameterGroup = z.infer<typeof ParameterGroupSchema>

export const CreateParameterGroupResponseSchema = z.object({
  ParameterGroup: z
    .intersection(
      ParameterGroupSchema,
      z
        .any()
        .meta({ description: 'Represents the output of a <i>CreateParameterGroup</i> action.' }),
    )
    .exactOptional(),
})

export type CreateParameterGroupResponse = z.infer<typeof CreateParameterGroupResponseSchema>

export const CreateParameterGroupRequestSchema = z.object({
  ParameterGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the parameter group to apply to all of the clusters in this replication group.',
      }),
  ),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the parameter group.' }),
    )
    .exactOptional(),
})

export type CreateParameterGroupRequest = z.infer<typeof CreateParameterGroupRequestSchema>

export const ParameterGroupQuotaExceededFaultSchema = z.any()

export type ParameterGroupQuotaExceededFault = z.infer<
  typeof ParameterGroupQuotaExceededFaultSchema
>

export const ParameterGroupAlreadyExistsFaultSchema = z.any()

export type ParameterGroupAlreadyExistsFault = z.infer<
  typeof ParameterGroupAlreadyExistsFaultSchema
>

export const SubnetSchema = z
  .object({
    SubnetIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The system-assigned identifier for the subnet.' }),
      )
      .exactOptional(),
    SubnetAvailabilityZone: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Availability Zone (AZ) for the subnet.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the subnet associated with a DAX cluster. This parameter refers to subnets defined in Amazon Virtual Private Cloud (Amazon VPC) and used with DAX.',
  })

export type Subnet = z.infer<typeof SubnetSchema>

export const SubnetListSchema = z.array(SubnetSchema)

export type SubnetList = z.infer<typeof SubnetListSchema>

export const SubnetGroupSchema = z
  .object({
    SubnetGroupName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the subnet group.' }))
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the subnet group.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Virtual Private Cloud identifier (VPC ID) of the subnet group.',
          }),
      )
      .exactOptional(),
    Subnets: z
      .intersection(
        SubnetListSchema,
        z.any().meta({ description: 'A list of subnets associated with the subnet group. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of one of the following actions:</p> <ul> <li> <p> <i>CreateSubnetGroup</i> </p> </li> <li> <p> <i>ModifySubnetGroup</i> </p> </li> </ul>',
  })

export type SubnetGroup = z.infer<typeof SubnetGroupSchema>

export const CreateSubnetGroupResponseSchema = z.object({
  SubnetGroup: z
    .intersection(
      SubnetGroupSchema,
      z
        .any()
        .meta({ description: 'Represents the output of a <i>CreateSubnetGroup</i> operation.' }),
    )
    .exactOptional(),
})

export type CreateSubnetGroupResponse = z.infer<typeof CreateSubnetGroupResponseSchema>

export const SubnetIdentifierListSchema = z.array(StringSchema)

export type SubnetIdentifierList = z.infer<typeof SubnetIdentifierListSchema>

export const CreateSubnetGroupRequestSchema = z.object({
  SubnetGroupName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description: 'A name for the subnet group. This value is stored as a lowercase string. ',
      }),
  ),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'A description for the subnet group' }))
    .exactOptional(),
  SubnetIds: z.intersection(
    SubnetIdentifierListSchema,
    z.any().meta({ description: 'A list of VPC subnet IDs for the subnet group.' }),
  ),
})

export type CreateSubnetGroupRequest = z.infer<typeof CreateSubnetGroupRequestSchema>

export const SubnetGroupAlreadyExistsFaultSchema = z.any()

export type SubnetGroupAlreadyExistsFault = z.infer<typeof SubnetGroupAlreadyExistsFaultSchema>

export const SubnetGroupQuotaExceededFaultSchema = z.any()

export type SubnetGroupQuotaExceededFault = z.infer<typeof SubnetGroupQuotaExceededFaultSchema>

export const SubnetQuotaExceededFaultSchema = z.any()

export type SubnetQuotaExceededFault = z.infer<typeof SubnetQuotaExceededFaultSchema>

export const InvalidSubnetSchema = z.any()

export type InvalidSubnet = z.infer<typeof InvalidSubnetSchema>

export const DecreaseReplicationFactorResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z
        .any()
        .meta({
          description:
            'A description of the DAX cluster, after you have decreased its replication factor.',
        }),
    )
    .exactOptional(),
})

export type DecreaseReplicationFactorResponse = z.infer<
  typeof DecreaseReplicationFactorResponseSchema
>

export const DecreaseReplicationFactorRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the DAX cluster from which you want to remove nodes.' }),
  ),
  NewReplicationFactor: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The new number of nodes for the DAX cluster.' }),
  ),
  AvailabilityZones: z
    .intersection(
      AvailabilityZoneListSchema,
      z.any().meta({ description: 'The Availability Zone(s) from which to remove nodes.' }),
    )
    .exactOptional(),
  NodeIdsToRemove: z
    .intersection(
      NodeIdentifierListSchema,
      z
        .any()
        .meta({
          description: 'The unique identifiers of the nodes to be removed from the cluster.',
        }),
    )
    .exactOptional(),
})

export type DecreaseReplicationFactorRequest = z.infer<
  typeof DecreaseReplicationFactorRequestSchema
>

export const ClusterNotFoundFaultSchema = z.any()

export type ClusterNotFoundFault = z.infer<typeof ClusterNotFoundFaultSchema>

export const NodeNotFoundFaultSchema = z.any()

export type NodeNotFoundFault = z.infer<typeof NodeNotFoundFaultSchema>

export const DeleteClusterResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z.any().meta({ description: 'A description of the DAX cluster that is being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteClusterResponse = z.infer<typeof DeleteClusterResponseSchema>

export const DeleteClusterRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the cluster to be deleted.' }),
  ),
})

export type DeleteClusterRequest = z.infer<typeof DeleteClusterRequestSchema>

export const DeleteParameterGroupResponseSchema = z.object({
  DeletionMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A user-specified message for this action (i.e., a reason for deleting the parameter group).',
        }),
    )
    .exactOptional(),
})

export type DeleteParameterGroupResponse = z.infer<typeof DeleteParameterGroupResponseSchema>

export const DeleteParameterGroupRequestSchema = z.object({
  ParameterGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the parameter group to delete.' }),
  ),
})

export type DeleteParameterGroupRequest = z.infer<typeof DeleteParameterGroupRequestSchema>

export const DeleteSubnetGroupResponseSchema = z.object({
  DeletionMessage: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A user-specified message for this action (i.e., a reason for deleting the subnet group).',
        }),
    )
    .exactOptional(),
})

export type DeleteSubnetGroupResponse = z.infer<typeof DeleteSubnetGroupResponseSchema>

export const DeleteSubnetGroupRequestSchema = z.object({
  SubnetGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the subnet group to delete.' }),
  ),
})

export type DeleteSubnetGroupRequest = z.infer<typeof DeleteSubnetGroupRequestSchema>

export const SubnetGroupInUseFaultSchema = z.any()

export type SubnetGroupInUseFault = z.infer<typeof SubnetGroupInUseFaultSchema>

export const ClusterListSchema = z.array(ClusterSchema)

export type ClusterList = z.infer<typeof ClusterListSchema>

export const DescribeClustersResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  Clusters: z
    .intersection(
      ClusterListSchema,
      z
        .any()
        .meta({
          description:
            'The descriptions of your DAX clusters, in response to a <i>DescribeClusters</i> request.',
        }),
    )
    .exactOptional(),
})

export type DescribeClustersResponse = z.infer<typeof DescribeClustersResponseSchema>

export const ClusterNameListSchema = z.array(StringSchema)

export type ClusterNameList = z.infer<typeof ClusterNameListSchema>

export const DescribeClustersRequestSchema = z.object({
  ClusterNames: z
    .intersection(
      ClusterNameListSchema,
      z.any().meta({ description: 'The names of the DAX clusters being described.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeClustersRequest = z.infer<typeof DescribeClustersRequestSchema>

export const ParameterTypeSchema = z.enum(['DEFAULT', 'NODE_TYPE_SPECIFIC'])

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const NodeTypeSpecificValueSchema = z
  .object({
    NodeType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A node type to which the parameter value applies.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The parameter value for this node type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a parameter value that is applicable to a particular node type.',
  })

export type NodeTypeSpecificValue = z.infer<typeof NodeTypeSpecificValueSchema>

export const NodeTypeSpecificValueListSchema = z.array(NodeTypeSpecificValueSchema)

export type NodeTypeSpecificValueList = z.infer<typeof NodeTypeSpecificValueListSchema>

export const IsModifiableSchema = z.enum(['TRUE', 'FALSE', 'CONDITIONAL'])

export type IsModifiable = z.infer<typeof IsModifiableSchema>

export const ChangeTypeSchema = z.enum(['IMMEDIATE', 'REQUIRES_REBOOT'])

export type ChangeType = z.infer<typeof ChangeTypeSchema>

export const ParameterSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterType: z
      .intersection(
        ParameterTypeSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the parameter can be applied to any nodes, or only nodes of a particular type.',
          }),
      )
      .exactOptional(),
    ParameterValue: z
      .intersection(StringSchema, z.any().meta({ description: 'The value for the parameter.' }))
      .exactOptional(),
    NodeTypeSpecificValues: z
      .intersection(
        NodeTypeSpecificValueListSchema,
        z
          .any()
          .meta({
            description: 'A list of node types, and specific parameter values for each node.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the parameter' }))
      .exactOptional(),
    Source: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
          }),
      )
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The data type of the parameter. For example, <code>integer</code>:',
          }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A range of values within which the parameter can be set.' }),
      )
      .exactOptional(),
    IsModifiable: z
      .intersection(
        IsModifiableSchema,
        z.any().meta({ description: 'Whether the customer is allowed to modify the parameter.' }),
      )
      .exactOptional(),
    ChangeType: z
      .intersection(
        ChangeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The conditions under which changes to this parameter can be applied. For example, <code>requires-reboot</code> indicates that a new value for this parameter will only take effect if a node is rebooted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an individual setting that controls some aspect of DAX behavior.',
  })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParameterListSchema = z.array(ParameterSchema)

export type ParameterList = z.infer<typeof ParameterListSchema>

export const DescribeDefaultParametersResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterListSchema,
      z
        .any()
        .meta({
          description: 'A list of parameters. Each element in the list represents one parameter.',
        }),
    )
    .exactOptional(),
})

export type DescribeDefaultParametersResponse = z.infer<
  typeof DescribeDefaultParametersResponseSchema
>

export const DescribeDefaultParametersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDefaultParametersRequest = z.infer<
  typeof DescribeDefaultParametersRequestSchema
>

export const SourceTypeSchema = z.enum(['CLUSTER', 'PARAMETER_GROUP', 'SUBNET_GROUP'])

export type SourceType = z.infer<typeof SourceTypeSchema>

export const EventSchema = z
  .object({
    SourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The source of the event. For example, if the event occurred at the node level, the source would be the node ID.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the origin of this event - a cluster, a parameter group, a node ID, etc.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A user-defined message associated with the event.' }),
      )
      .exactOptional(),
    Date: z
      .intersection(
        TStampSchema,
        z.any().meta({ description: 'The date and time when the event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single occurrence of something interesting within the system. Some examples of events are creating a DAX cluster, adding or removing a node, or rebooting a node.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const DescribeEventsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  Events: z
    .intersection(
      EventListSchema,
      z
        .any()
        .meta({
          description: 'An array of events. Each element in the array represents one event.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsResponse = z.infer<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = z.object({
  SourceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the event source for which events will be returned. If not specified, then all sources are included in the response.',
        }),
    )
    .exactOptional(),
  SourceType: z
    .intersection(
      SourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The event source to retrieve events for. If no value is specified, all events are returned.',
        }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'The beginning of the time interval to retrieve events for, specified in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TStampSchema,
      z
        .any()
        .meta({
          description:
            'The end of the time interval for which to retrieve events, specified in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  Duration: z
    .intersection(
      IntegerOptionalSchema,
      z.any().meta({ description: "The number of minutes' worth of events to retrieve." }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsRequest = z.infer<typeof DescribeEventsRequestSchema>

export const ParameterGroupListSchema = z.array(ParameterGroupSchema)

export type ParameterGroupList = z.infer<typeof ParameterGroupListSchema>

export const DescribeParameterGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  ParameterGroups: z
    .intersection(
      ParameterGroupListSchema,
      z
        .any()
        .meta({
          description:
            'An array of parameter groups. Each element in the array represents one parameter group.',
        }),
    )
    .exactOptional(),
})

export type DescribeParameterGroupsResponse = z.infer<typeof DescribeParameterGroupsResponseSchema>

export const ParameterGroupNameListSchema = z.array(StringSchema)

export type ParameterGroupNameList = z.infer<typeof ParameterGroupNameListSchema>

export const DescribeParameterGroupsRequestSchema = z.object({
  ParameterGroupNames: z
    .intersection(
      ParameterGroupNameListSchema,
      z.any().meta({ description: 'The names of the parameter groups.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeParameterGroupsRequest = z.infer<typeof DescribeParameterGroupsRequestSchema>

export const DescribeParametersResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterListSchema,
      z
        .any()
        .meta({
          description:
            'A list of parameters within a parameter group. Each element in the list represents one parameter.',
        }),
    )
    .exactOptional(),
})

export type DescribeParametersResponse = z.infer<typeof DescribeParametersResponseSchema>

export const DescribeParametersRequestSchema = z.object({
  ParameterGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the parameter group.' }),
  ),
  Source: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'How the parameter is defined. For example, <code>system</code> denotes a system-defined parameter.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeParametersRequest = z.infer<typeof DescribeParametersRequestSchema>

export const SubnetGroupListSchema = z.array(SubnetGroupSchema)

export type SubnetGroupList = z.infer<typeof SubnetGroupListSchema>

export const DescribeSubnetGroupsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    )
    .exactOptional(),
  SubnetGroups: z
    .intersection(
      SubnetGroupListSchema,
      z
        .any()
        .meta({
          description:
            'An array of subnet groups. Each element in the array represents a single subnet group.',
        }),
    )
    .exactOptional(),
})

export type DescribeSubnetGroupsResponse = z.infer<typeof DescribeSubnetGroupsResponseSchema>

export const SubnetGroupNameListSchema = z.array(StringSchema)

export type SubnetGroupNameList = z.infer<typeof SubnetGroupNameListSchema>

export const DescribeSubnetGroupsRequestSchema = z.object({
  SubnetGroupNames: z
    .intersection(
      SubnetGroupNameListSchema,
      z.any().meta({ description: 'The name of the subnet group.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      IntegerOptionalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum number of results to include in the response. If more results exist than the specified <code>MaxResults</code> value, a token is included in the response so that the remaining results can be retrieved.</p> <p>The value for <code>MaxResults</code> must be between 20 and 100.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token, up to the value specified by <code>MaxResults</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeSubnetGroupsRequest = z.infer<typeof DescribeSubnetGroupsRequestSchema>

export const IncreaseReplicationFactorResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z
        .any()
        .meta({
          description: 'A description of the DAX cluster. with its new replication factor.',
        }),
    )
    .exactOptional(),
})

export type IncreaseReplicationFactorResponse = z.infer<
  typeof IncreaseReplicationFactorResponseSchema
>

export const IncreaseReplicationFactorRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the DAX cluster that will receive additional nodes.' }),
  ),
  NewReplicationFactor: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The new number of nodes for the DAX cluster.' }),
  ),
  AvailabilityZones: z
    .intersection(
      AvailabilityZoneListSchema,
      z
        .any()
        .meta({
          description:
            'The Availability Zones (AZs) in which the cluster nodes will be created. All nodes belonging to the cluster are placed in these Availability Zones. Use this parameter if you want to distribute the nodes across multiple AZs.',
        }),
    )
    .exactOptional(),
})

export type IncreaseReplicationFactorRequest = z.infer<
  typeof IncreaseReplicationFactorRequestSchema
>

export const ListTagsResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of tags currently associated with the DAX cluster.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'If this value is present, there are additional results to be displayed. To retrieve them, call <code>ListTags</code> again, with <code>NextToken</code> set to this value.',
        }),
    )
    .exactOptional(),
})

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const ListTagsRequestSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DAX resource to which the tags belong.' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'An optional token returned from a prior request. Use this token for pagination of results from this action. If this parameter is specified, the response includes only results beyond the token.',
        }),
    )
    .exactOptional(),
})

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const InvalidARNFaultSchema = z.any()

export type InvalidARNFault = z.infer<typeof InvalidARNFaultSchema>

export const RebootNodeResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z
        .any()
        .meta({ description: 'A description of the DAX cluster after a node has been rebooted.' }),
    )
    .exactOptional(),
})

export type RebootNodeResponse = z.infer<typeof RebootNodeResponseSchema>

export const RebootNodeRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the DAX cluster containing the node to be rebooted.' }),
  ),
  NodeId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The system-assigned ID of the node to be rebooted.' }),
  ),
})

export type RebootNodeRequest = z.infer<typeof RebootNodeRequestSchema>

export const TagResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of tags that are associated with the DAX resource.' }),
    )
    .exactOptional(),
})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DAX resource to which tags should be added.' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags to be assigned to the DAX resource. ' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tag keys that have been removed from the cluster.' }),
    )
    .exactOptional(),
})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const KeyListSchema = z.array(StringSchema)

export type KeyList = z.infer<typeof KeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The name of the DAX resource from which the tags should be removed.' }),
  ),
  TagKeys: z.intersection(
    KeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tag keys. If the DAX cluster has any tags with these keys, then the tags are removed from the cluster.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const TagNotFoundFaultSchema = z.any()

export type TagNotFoundFault = z.infer<typeof TagNotFoundFaultSchema>

export const UpdateClusterResponseSchema = z.object({
  Cluster: z
    .intersection(
      ClusterSchema,
      z
        .any()
        .meta({ description: 'A description of the DAX cluster, after it has been modified.' }),
    )
    .exactOptional(),
})

export type UpdateClusterResponse = z.infer<typeof UpdateClusterResponseSchema>

export const UpdateClusterRequestSchema = z.object({
  ClusterName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the DAX cluster to be modified.' }),
  ),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the changes being made to the cluster.' }),
    )
    .exactOptional(),
  PreferredMaintenanceWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.',
        }),
    )
    .exactOptional(),
  NotificationTopicArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) that identifies the topic.' }),
    )
    .exactOptional(),
  NotificationTopicStatus: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.',
        }),
    )
    .exactOptional(),
  ParameterGroupName: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of a parameter group for this cluster.' }),
    )
    .exactOptional(),
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdentifierListSchema,
      z
        .any()
        .meta({
          description:
            'A list of user-specified security group IDs to be assigned to each node in the DAX cluster. If this parameter is not specified, DAX assigns the default VPC security group to each node.',
        }),
    )
    .exactOptional(),
})

export type UpdateClusterRequest = z.infer<typeof UpdateClusterRequestSchema>

export const UpdateParameterGroupResponseSchema = z.object({
  ParameterGroup: z
    .intersection(
      ParameterGroupSchema,
      z.any().meta({ description: 'The parameter group that has been modified.' }),
    )
    .exactOptional(),
})

export type UpdateParameterGroupResponse = z.infer<typeof UpdateParameterGroupResponseSchema>

export const ParameterNameValueSchema = z
  .object({
    ParameterName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the parameter.' }))
      .exactOptional(),
    ParameterValue: z
      .intersection(StringSchema, z.any().meta({ description: 'The value of the parameter.' }))
      .exactOptional(),
  })
  .meta({ description: 'An individual DAX parameter.' })

export type ParameterNameValue = z.infer<typeof ParameterNameValueSchema>

export const ParameterNameValueListSchema = z.array(ParameterNameValueSchema)

export type ParameterNameValueList = z.infer<typeof ParameterNameValueListSchema>

export const UpdateParameterGroupRequestSchema = z.object({
  ParameterGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the parameter group.' }),
  ),
  ParameterNameValues: z.intersection(
    ParameterNameValueListSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of name-value pairs for the parameters in the group. Each element in the array represents a single parameter.</p> <note> <p> <code>record-ttl-millis</code> and <code>query-ttl-millis</code> are the only supported parameter names. For more details, see <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.cluster-management.html#DAX.cluster-management.custom-settings.ttl">Configuring TTL Settings</a>.</p> </note>',
      }),
  ),
})

export type UpdateParameterGroupRequest = z.infer<typeof UpdateParameterGroupRequestSchema>

export const UpdateSubnetGroupResponseSchema = z.object({
  SubnetGroup: z
    .intersection(
      SubnetGroupSchema,
      z.any().meta({ description: 'The subnet group that has been modified.' }),
    )
    .exactOptional(),
})

export type UpdateSubnetGroupResponse = z.infer<typeof UpdateSubnetGroupResponseSchema>

export const UpdateSubnetGroupRequestSchema = z.object({
  SubnetGroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the subnet group.' }),
  ),
  Description: z
    .intersection(StringSchema, z.any().meta({ description: 'A description of the subnet group.' }))
    .exactOptional(),
  SubnetIds: z
    .intersection(
      SubnetIdentifierListSchema,
      z.any().meta({ description: 'A list of subnet IDs in the subnet group.' }),
    )
    .exactOptional(),
})

export type UpdateSubnetGroupRequest = z.infer<typeof UpdateSubnetGroupRequestSchema>

export const SubnetInUseSchema = z.any()

export type SubnetInUse = z.infer<typeof SubnetInUseSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonDAXV3CreateClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.CreateCluster'),
  }),
  json: CreateClusterRequestSchema,
  response: CreateClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3CreateParameterGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.CreateParameterGroup'),
  }),
  json: CreateParameterGroupRequestSchema,
  response: CreateParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3CreateSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.CreateSubnetGroup'),
  }),
  json: CreateSubnetGroupRequestSchema,
  response: CreateSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DecreaseReplicationFactorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DecreaseReplicationFactor'),
  }),
  json: DecreaseReplicationFactorRequestSchema,
  response: DecreaseReplicationFactorResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DeleteCluster'),
  }),
  json: DeleteClusterRequestSchema,
  response: DeleteClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteParameterGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DeleteParameterGroup'),
  }),
  json: DeleteParameterGroupRequestSchema,
  response: DeleteParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DeleteSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DeleteSubnetGroup'),
  }),
  json: DeleteSubnetGroupRequestSchema,
  response: DeleteSubnetGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeClustersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeClusters'),
  }),
  json: DescribeClustersRequestSchema,
  response: DescribeClustersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeDefaultParametersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeDefaultParameters'),
  }),
  json: DescribeDefaultParametersRequestSchema,
  response: DescribeDefaultParametersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeEvents'),
  }),
  json: DescribeEventsRequestSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeParameterGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeParameterGroups'),
  }),
  json: DescribeParameterGroupsRequestSchema,
  response: DescribeParameterGroupsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeParametersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeParameters'),
  }),
  json: DescribeParametersRequestSchema,
  response: DescribeParametersResponseSchema,
})

export const postXAmzTargetAmazonDAXV3DescribeSubnetGroupsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.DescribeSubnetGroups'),
  }),
  json: DescribeSubnetGroupsRequestSchema,
  response: DescribeSubnetGroupsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3IncreaseReplicationFactorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.IncreaseReplicationFactor'),
  }),
  json: IncreaseReplicationFactorRequestSchema,
  response: IncreaseReplicationFactorResponseSchema,
})

export const postXAmzTargetAmazonDAXV3ListTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.ListTags'),
  }),
  json: ListTagsRequestSchema,
  response: ListTagsResponseSchema,
})

export const postXAmzTargetAmazonDAXV3RebootNodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.RebootNode'),
  }),
  json: RebootNodeRequestSchema,
  response: RebootNodeResponseSchema,
})

export const postXAmzTargetAmazonDAXV3TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateClusterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.UpdateCluster'),
  }),
  json: UpdateClusterRequestSchema,
  response: UpdateClusterResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateParameterGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.UpdateParameterGroup'),
  }),
  json: UpdateParameterGroupRequestSchema,
  response: UpdateParameterGroupResponseSchema,
})

export const postXAmzTargetAmazonDAXV3UpdateSubnetGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonDAXV3.UpdateSubnetGroup'),
  }),
  json: UpdateSubnetGroupRequestSchema,
  response: UpdateSubnetGroupResponseSchema,
})
