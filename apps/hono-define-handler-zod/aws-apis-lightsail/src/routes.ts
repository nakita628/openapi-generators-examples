import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ResourceNameSchema = z.string().regex(/\w[\w\-]*\w/)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ResourceTypeSchema = z.enum([
  'ContainerService',
  'Instance',
  'StaticIp',
  'KeyPair',
  'InstanceSnapshot',
  'Domain',
  'PeeredVpc',
  'LoadBalancer',
  'LoadBalancerTlsCertificate',
  'Disk',
  'DiskSnapshot',
  'RelationalDatabase',
  'RelationalDatabaseSnapshot',
  'ExportSnapshotRecord',
  'CloudFormationStackRecord',
  'Alarm',
  'ContactMethod',
  'Distribution',
  'Certificate',
  'Bucket',
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const IsoDateSchema = z.iso.datetime({ offset: true })

export type IsoDate = z.infer<typeof IsoDateSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const RegionNameSchema = z.enum([
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-central-1',
  'ca-central-1',
  'ap-south-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'ap-northeast-2',
  'eu-north-1',
])

export type RegionName = z.infer<typeof RegionNameSchema>

export const ResourceLocationSchema = z
  .object({
    availabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zone. Follows the format <code>us-east-2a</code> (case-sensitive).',
          }),
      )
      .exactOptional(),
    regionName: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The Amazon Web Services Region name.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the resource location.' })

export type ResourceLocation = z.infer<typeof ResourceLocationSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const OperationTypeSchema = z.enum([
  'DeleteKnownHostKeys',
  'DeleteInstance',
  'CreateInstance',
  'StopInstance',
  'StartInstance',
  'RebootInstance',
  'OpenInstancePublicPorts',
  'PutInstancePublicPorts',
  'CloseInstancePublicPorts',
  'AllocateStaticIp',
  'ReleaseStaticIp',
  'AttachStaticIp',
  'DetachStaticIp',
  'UpdateDomainEntry',
  'DeleteDomainEntry',
  'CreateDomain',
  'DeleteDomain',
  'CreateInstanceSnapshot',
  'DeleteInstanceSnapshot',
  'CreateInstancesFromSnapshot',
  'CreateLoadBalancer',
  'DeleteLoadBalancer',
  'AttachInstancesToLoadBalancer',
  'DetachInstancesFromLoadBalancer',
  'UpdateLoadBalancerAttribute',
  'CreateLoadBalancerTlsCertificate',
  'DeleteLoadBalancerTlsCertificate',
  'AttachLoadBalancerTlsCertificate',
  'CreateDisk',
  'DeleteDisk',
  'AttachDisk',
  'DetachDisk',
  'CreateDiskSnapshot',
  'DeleteDiskSnapshot',
  'CreateDiskFromSnapshot',
  'CreateRelationalDatabase',
  'UpdateRelationalDatabase',
  'DeleteRelationalDatabase',
  'CreateRelationalDatabaseFromSnapshot',
  'CreateRelationalDatabaseSnapshot',
  'DeleteRelationalDatabaseSnapshot',
  'UpdateRelationalDatabaseParameters',
  'StartRelationalDatabase',
  'RebootRelationalDatabase',
  'StopRelationalDatabase',
  'EnableAddOn',
  'DisableAddOn',
  'PutAlarm',
  'GetAlarms',
  'DeleteAlarm',
  'TestAlarm',
  'CreateContactMethod',
  'GetContactMethods',
  'SendContactMethodVerification',
  'DeleteContactMethod',
  'CreateDistribution',
  'UpdateDistribution',
  'DeleteDistribution',
  'ResetDistributionCache',
  'AttachCertificateToDistribution',
  'DetachCertificateFromDistribution',
  'UpdateDistributionBundle',
  'SetIpAddressType',
  'CreateCertificate',
  'DeleteCertificate',
  'CreateContainerService',
  'UpdateContainerService',
  'DeleteContainerService',
  'CreateContainerServiceDeployment',
  'CreateContainerServiceRegistryLogin',
  'RegisterContainerImage',
  'DeleteContainerImage',
  'CreateBucket',
  'DeleteBucket',
  'CreateBucketAccessKey',
  'DeleteBucketAccessKey',
  'UpdateBucketBundle',
  'UpdateBucket',
  'SetResourceAccessForBucket',
  'UpdateInstanceMetadataOptions',
  'StartGUISession',
  'StopGUISession',
])

export type OperationType = z.infer<typeof OperationTypeSchema>

export const OperationStatusSchema = z.enum([
  'NotStarted',
  'Started',
  'Failed',
  'Completed',
  'Succeeded',
])

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const OperationSchema = z
  .object({
    id: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the operation.' }))
      .exactOptional(),
    resourceName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The resource name.' }))
      .exactOptional(),
    resourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The resource type. ' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the operation was initialized (e.g., <code>1479816991.349</code>).',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z.any().meta({ description: 'The Amazon Web Services Region and Availability Zone.' }),
      )
      .exactOptional(),
    isTerminal: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the operation is terminal.' }),
      )
      .exactOptional(),
    operationDetails: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Details about the operation (e.g., <code>Debian-1GB-Ohio-1</code>).',
          }),
      )
      .exactOptional(),
    operationType: z
      .intersection(OperationTypeSchema, z.any().meta({ description: 'The type of operation. ' }))
      .exactOptional(),
    status: z
      .intersection(
        OperationStatusSchema,
        z.any().meta({ description: 'The status of the operation. ' }),
      )
      .exactOptional(),
    statusChangedAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the status was changed (e.g., <code>1479816991.349</code>).',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    errorDetails: z
      .intersection(StringSchema, z.any().meta({ description: 'The error details.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the API operation.' })

export type Operation = z.infer<typeof OperationSchema>

export const OperationListSchema = z.array(OperationSchema)

export type OperationList = z.infer<typeof OperationListSchema>

export const AllocateStaticIpResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type AllocateStaticIpResult = z.infer<typeof AllocateStaticIpResultSchema>

export const AllocateStaticIpRequestSchema = z.object({
  staticIpName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the static IP address.' }),
  ),
})

export type AllocateStaticIpRequest = z.infer<typeof AllocateStaticIpRequestSchema>

export const ServiceExceptionSchema = z.any()

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const OperationFailureExceptionSchema = z.any()

export type OperationFailureException = z.infer<typeof OperationFailureExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AccountSetupInProgressExceptionSchema = z.any()

export type AccountSetupInProgressException = z.infer<typeof AccountSetupInProgressExceptionSchema>

export const UnauthenticatedExceptionSchema = z.any()

export type UnauthenticatedException = z.infer<typeof UnauthenticatedExceptionSchema>

export const AttachCertificateToDistributionResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type AttachCertificateToDistributionResult = z.infer<
  typeof AttachCertificateToDistributionResultSchema
>

export const AttachCertificateToDistributionRequestSchema = z.object({
  distributionName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the distribution that the certificate will be attached to.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
  ),
  certificateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the certificate to attach to a distribution.</p> <p>Only certificates with a status of <code>ISSUED</code> can be attached to a distribution.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p> <note> <p>This is the name of the certificate resource type and is used only to reference the certificate in other API actions. It can be different than the domain name of the certificate. For example, your certificate name might be <code>WordPress-Blog-Certificate</code> and the domain name of the certificate might be <code>example.com</code>.</p> </note>',
      }),
  ),
})

export type AttachCertificateToDistributionRequest = z.infer<
  typeof AttachCertificateToDistributionRequestSchema
>

export const AttachDiskResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type AttachDiskResult = z.infer<typeof AttachDiskResultSchema>

export const AttachDiskRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Lightsail instance where you want to utilize the storage disk.',
      }),
  ),
  diskPath: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description: 'The disk path to expose to the instance (e.g., <code>/dev/xvdf</code>).',
      }),
  ),
  autoMounting: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value used to determine the automatic mounting of a storage volume to a virtual computer. The default value is <code>False</code>.</p> <important> <p>This value only applies to Lightsail for Research resources.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type AttachDiskRequest = z.infer<typeof AttachDiskRequestSchema>

export const AttachInstancesToLoadBalancerResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type AttachInstancesToLoadBalancerResult = z.infer<
  typeof AttachInstancesToLoadBalancerResultSchema
>

export const ResourceNameListSchema = z.array(ResourceNameSchema)

export type ResourceNameList = z.infer<typeof ResourceNameListSchema>

export const AttachInstancesToLoadBalancerRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the load balancer.' }),
  ),
  instanceNames: z.intersection(
    ResourceNameListSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of strings representing the instance name(s) you want to attach to your load balancer.</p> <p>An instance must be <code>running</code> before you can attach it to your load balancer.</p> <p>There are no additional limits on the number of instances you can attach to your load balancer, aside from the limit of Lightsail instances you can create in your account (20).</p>',
      }),
  ),
})

export type AttachInstancesToLoadBalancerRequest = z.infer<
  typeof AttachInstancesToLoadBalancerRequestSchema
>

export const AttachLoadBalancerTlsCertificateResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            "<p>An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.</p> <p>These SSL/TLS certificates are only usable by Lightsail load balancers. You can't get the certificate and use it for another purpose.</p>",
        }),
    )
    .exactOptional(),
})

export type AttachLoadBalancerTlsCertificateResult = z.infer<
  typeof AttachLoadBalancerTlsCertificateResultSchema
>

export const AttachLoadBalancerTlsCertificateRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the load balancer to which you want to associate the SSL/TLS certificate.',
      }),
  ),
  certificateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your SSL/TLS certificate.' }),
  ),
})

export type AttachLoadBalancerTlsCertificateRequest = z.infer<
  typeof AttachLoadBalancerTlsCertificateRequestSchema
>

export const AttachStaticIpResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type AttachStaticIpResult = z.infer<typeof AttachStaticIpResultSchema>

export const AttachStaticIpRequestSchema = z.object({
  staticIpName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the static IP.' }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The instance name to which you want to attach the static IP address.',
      }),
  ),
})

export type AttachStaticIpRequest = z.infer<typeof AttachStaticIpRequestSchema>

export const CloseInstancePublicPortsResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CloseInstancePublicPortsResult = z.infer<typeof CloseInstancePublicPortsResultSchema>

export const PortSchema = z.int().min(-1).max(65535)

export type Port = z.infer<typeof PortSchema>

export const NetworkProtocolSchema = z.enum(['tcp', 'all', 'udp', 'icmp'])

export type NetworkProtocol = z.infer<typeof NetworkProtocolSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const PortInfoSchema = z
  .object({
    fromPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    toPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        NetworkProtocolSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>Examples:</p> <ul> <li> <p>To allow the IP address <code>192.0.2.44</code>, specify <code>192.0.2.44</code> or <code>192.0.2.44/32</code>. </p> </li> <li> <p>To allow the IP addresses <code>192.0.2.0</code> to <code>192.0.2.255</code>, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    ipv6Cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    cidrListAliases: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes ports to open on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  })

export type PortInfo = z.infer<typeof PortInfoSchema>

export const CloseInstancePublicPortsRequestSchema = z.object({
  portInfo: z.intersection(
    PortInfoSchema,
    z
      .any()
      .meta({
        description: 'An object to describe the ports to close for the specified instance.',
      }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance for which to close ports.' }),
  ),
})

export type CloseInstancePublicPortsRequest = z.infer<typeof CloseInstancePublicPortsRequestSchema>

export const CopySnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CopySnapshotResult = z.infer<typeof CopySnapshotResultSchema>

export const CopySnapshotRequestSchema = z.object({
  sourceSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the source manual snapshot to copy.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying a manual snapshot as another manual snapshot.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  sourceResourceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the source instance or disk from which the source automatic snapshot was created.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  restoreDate: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date of the source automatic snapshot to copy. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  useLatestRestorableAutoSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot of the specified source instance or disk.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  targetSnapshotName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the new manual snapshot to be created as a copy.' }),
  ),
  sourceRegion: z.intersection(
    RegionNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services Region where the source manual or automatic snapshot is located.',
      }),
  ),
})

export type CopySnapshotRequest = z.infer<typeof CopySnapshotRequestSchema>

export const AccessTypeSchema = z.enum(['public', 'private'])

export type AccessType = z.infer<typeof AccessTypeSchema>

export const AccessRulesSchema = z
  .object({
    getObject: z
      .intersection(
        AccessTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the anonymous access to all objects in a bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>public</code> - Sets all objects in the bucket to public (read-only), making them readable by anyone in the world.</p> <p>If the <code>getObject</code> value is set to <code>public</code>, then all objects in the bucket default to public regardless of the <code>allowPublicOverrides</code> value.</p> </li> <li> <p> <code>private</code> - Sets all objects in the bucket to private, making them readable only by you or anyone you give access to.</p> <p>If the <code>getObject</code> value is set to <code>private</code>, and the <code>allowPublicOverrides</code> value is set to <code>true</code>, then all objects in the bucket default to private unless they are configured with a <code>public-read</code> ACL. Individual objects with a <code>public-read</code> ACL are readable by anyone in the world.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    allowPublicOverrides: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the <code>getObject</code> option that is currently specified.</p> <p>When this is true, you can use the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html">PutObjectAcl</a> Amazon S3 API action to set individual objects to public (read-only) using the <code>public-read</code> ACL, or to private using the <code>private</code> ACL.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the anonymous access permissions for an Amazon Lightsail bucket and its objects.</p> <p>For more information about bucket access permissions, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-understanding-bucket-permissions">Understanding bucket permissions in Amazon Lightsail</a> in the </p> <p> <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type AccessRules = z.infer<typeof AccessRulesSchema>

export const BucketNameSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$/)
  .min(3)
  .max(54)

export type BucketName = z.infer<typeof BucketNameSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The key of the tag.</p> <p>Constraints: Tag keys accept a maximum of 128 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of the tag.</p> <p>Constraints: Tag values accept a maximum of 256 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a tag key and optional value assigned to an Amazon Lightsail resource.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const PartnerIdListSchema = z.array(NonEmptyStringSchema).max(10)

export type PartnerIdList = z.infer<typeof PartnerIdListSchema>

export const ResourceReceivingAccessSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the Lightsail instance.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The Lightsail resource type (for example, <code>Instance</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Lightsail instance that has access to a Lightsail bucket.',
  })

export type ResourceReceivingAccess = z.infer<typeof ResourceReceivingAccessSchema>

export const AccessReceiverListSchema = z.array(ResourceReceivingAccessSchema)

export type AccessReceiverList = z.infer<typeof AccessReceiverListSchema>

export const BucketStateSchema = z
  .object({
    code: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state code of the bucket.</p> <p>The following codes are possible:</p> <ul> <li> <p> <code>OK</code> - The bucket is in a running state.</p> </li> <li> <p> <code>Unknown</code> - Creation of the bucket might have timed-out. You might want to delete the bucket and create a new one.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message that describes the state of the bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the state of an Amazon Lightsail bucket.' })

export type BucketState = z.infer<typeof BucketStateSchema>

export const BucketAccessLogPrefixSchema = z
  .string()
  .regex(/^[\w\/!.*')(-]+$/)
  .min(1)
  .max(100)

export type BucketAccessLogPrefix = z.infer<typeof BucketAccessLogPrefixSchema>

export const BucketAccessLogConfigSchema = z
  .object({
    enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether bucket access logging is enabled for the bucket.',
        }),
    ),
    destination: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the bucket where the access logs are saved. The destination can be a Lightsail bucket in the same account, and in the same Amazon Web Services Region as the source bucket.</p> <note> <p>This parameter is required when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
          }),
      )
      .exactOptional(),
    prefix: z
      .intersection(
        BucketAccessLogPrefixSchema,
        z
          .any()
          .meta({
            description:
              '<p>The optional object prefix for the bucket access log.</p> <p>The prefix is an optional addition to the object key that organizes your access log files in the destination bucket. For example, if you specify a <code>logs/</code> prefix, then each log object will begin with the <code>logs/</code> prefix in its key (for example, <code>logs/2021-11-01-21-32-16-E568B2907131C0C0</code>).</p> <note> <p>This parameter can be optionally specified when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the access log configuration for a bucket in the Amazon Lightsail object storage service.</p> <p>For more information about bucket access logs, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-bucket-access-logs">Logging bucket requests using access logging in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type BucketAccessLogConfig = z.infer<typeof BucketAccessLogConfigSchema>

export const BucketSchema = z
  .object({
    resourceType: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Lightsail resource type of the bucket (for example, <code>Bucket</code>).',
          }),
      )
      .exactOptional(),
    accessRules: z
      .intersection(
        AccessRulesSchema,
        z.any().meta({ description: 'An object that describes the access rules of the bucket.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      )
      .exactOptional(),
    bundleId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the bundle currently applied to the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle of a bucket.</p>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the distribution was created.' }),
      )
      .exactOptional(),
    url: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The URL of the bucket.' }))
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the location of the bucket, such as the Amazon Web Services Region and Availability Zone.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(BucketNameSchema, z.any().meta({ description: 'The name of the bucket.' }))
      .exactOptional(),
    supportCode: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The support code for a bucket. Include this code in your email to support when you have questions about a Lightsail bucket. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the bucket. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en/articles/amazon-lightsail-tags">Tags in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    objectVersioning: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether object versioning is enabled for the bucket.</p> <p>The following options can be configured:</p> <ul> <li> <p> <code>Enabled</code> - Object versioning is enabled.</p> </li> <li> <p> <code>Suspended</code> - Object versioning was previously enabled but is currently suspended. Existing object versions are retained.</p> </li> <li> <p> <code>NeverEnabled</code> - Object versioning has never been enabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ableToUpdateBundle: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle.</p> <p>You can update a bucket\'s bundle only one time within a monthly Amazon Web Services billing cycle.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change a bucket\'s bundle.</p>',
          }),
      )
      .exactOptional(),
    readonlyAccessAccounts: z
      .intersection(
        PartnerIdListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that specify the Amazon Web Services account IDs that have read-only access to the bucket.',
          }),
      )
      .exactOptional(),
    resourcesReceivingAccess: z
      .intersection(
        AccessReceiverListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of objects that describe Lightsail instances that have access to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action to update the instances that have access to a bucket.</p>',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        BucketStateSchema,
        z.any().meta({ description: 'An object that describes the state of the bucket.' }),
      )
      .exactOptional(),
    accessLogConfig: z
      .intersection(
        BucketAccessLogConfigSchema,
        z
          .any()
          .meta({
            description: 'An object that describes the access log configuration for the bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Lightsail bucket.' })

export type Bucket = z.infer<typeof BucketSchema>

export const CreateBucketResultSchema = z.object({
  bucket: z
    .intersection(
      BucketSchema,
      z.any().meta({ description: 'An object that describes the bucket that is created.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateBucketResult = z.infer<typeof CreateBucketResultSchema>

export const CreateBucketRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the bucket.</p> <p>For more information about bucket names, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/bucket-naming-rules-in-amazon-lightsail">Bucket naming rules in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      }),
  ),
  bundleId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the bundle to use for the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle after the bucket is created.</p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The tag keys and optional values to add to the bucket during creation.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_TagResource.html">TagResource</a> action to tag the bucket after it\'s created.</p>',
        }),
    )
    .exactOptional(),
  enableObjectVersioning: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value that indicates whether to enable versioning of objects in the bucket.</p> <p>For more information about versioning, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-managing-bucket-object-versioning">Enabling and suspending object versioning in a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateBucketRequest = z.infer<typeof CreateBucketRequestSchema>

export const IAMAccessKeyIdSchema = z
  .string()
  .regex(/^[A-Z0-9]{20}$/)
  .length(20)

export type IAMAccessKeyId = z.infer<typeof IAMAccessKeyIdSchema>

export const StatusTypeSchema = z.enum(['Active', 'Inactive'])

export type StatusType = z.infer<typeof StatusTypeSchema>

export const AccessKeyLastUsedSchema = z
  .object({
    lastUsedDate: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date and time when the access key was most recently used.</p> <p>This value is null if the access key has not been used.</p>',
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services Region where this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
          }),
      )
      .exactOptional(),
    serviceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the Amazon Web Services service with which this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the last time an access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action.</p> </note>',
  })

export type AccessKeyLastUsed = z.infer<typeof AccessKeyLastUsedSchema>

export const AccessKeySchema = z
  .object({
    accessKeyId: z
      .intersection(
        IAMAccessKeyIdSchema,
        z.any().meta({ description: 'The ID of the access key.' }),
      )
      .exactOptional(),
    secretAccessKey: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The secret access key used to sign requests.</p> <p>You should store the secret access key in a safe location. We recommend that you delete the access key if the secret access key is compromised.</p>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the access key.</p> <p>A status of <code>Active</code> means that the key is valid, while <code>Inactive</code> means it is not.</p>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the access key was created.' }),
      )
      .exactOptional(),
    lastUsed: z
      .intersection(
        AccessKeyLastUsedSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the last time the access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If the access key has not been used, the <code>region</code> and <code>serviceName</code> values are <code>N/A</code>, and the <code>lastUsedDate</code> value is null.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an access key for an Amazon Lightsail bucket.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action to create an access key for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
  })

export type AccessKey = z.infer<typeof AccessKeySchema>

export const CreateBucketAccessKeyResultSchema = z.object({
  accessKey: z
    .intersection(
      AccessKeySchema,
      z.any().meta({ description: 'An object that describes the access key that is created.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateBucketAccessKeyResult = z.infer<typeof CreateBucketAccessKeyResultSchema>

export const CreateBucketAccessKeyRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the bucket that the new access key will belong to, and grant access to.',
      }),
  ),
})

export type CreateBucketAccessKeyRequest = z.infer<typeof CreateBucketAccessKeyRequestSchema>

export const CertificateNameSchema = z.string()

export type CertificateName = z.infer<typeof CertificateNameSchema>

export const DomainNameSchema = z.string()

export type DomainName = z.infer<typeof DomainNameSchema>

export const CertificateStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
])

export type CertificateStatus = z.infer<typeof CertificateStatusSchema>

export const SerialNumberSchema = z.string()

export type SerialNumber = z.infer<typeof SerialNumberSchema>

export const SubjectAlternativeNameListSchema = z.array(DomainNameSchema)

export type SubjectAlternativeNameList = z.infer<typeof SubjectAlternativeNameListSchema>

export const ResourceRecordSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the record.' }))
      .exactOptional(),
    type: z
      .intersection(StringSchema, z.any().meta({ description: 'The DNS record type.' }))
      .exactOptional(),
    value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value for the DNS record.' }))
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the domain name system (DNS) records to add to your domain's DNS to validate it for an Amazon Lightsail certificate.",
  })

export type ResourceRecord = z.infer<typeof ResourceRecordSchema>

export const DnsRecordCreationStateCodeSchema = z.enum(['SUCCEEDED', 'STARTED', 'FAILED'])

export type DnsRecordCreationStateCode = z.infer<typeof DnsRecordCreationStateCodeSchema>

export const DnsRecordCreationStateSchema = z
  .object({
    code: z
      .intersection(
        DnsRecordCreationStateCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added to the domain.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation records failed to be added to the domain.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message that describes the reason for the status code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the creation state of the canonical name (CNAME) records that are automatically added by Amazon Lightsail to the DNS of a domain to validate domain ownership for an SSL/TLS certificate.</p> <p>When you create an SSL/TLS certificate for a Lightsail resource, you must add a set of CNAME records to the DNS of the domains for the certificate to validate that you own the domains. Lightsail can automatically add the CNAME records to the DNS of the domain if the DNS zone for the domain exists within your Lightsail account. If automatic record addition fails, or if you manage the DNS of your domain using a third-party service, then you must manually add the CNAME records to the DNS of your domain. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/verify-tls-ssl-certificate-using-dns-cname-https">Verify an SSL/TLS certificate in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type DnsRecordCreationState = z.infer<typeof DnsRecordCreationStateSchema>

export const CertificateDomainValidationStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'FAILED',
  'SUCCESS',
])

export type CertificateDomainValidationStatus = z.infer<
  typeof CertificateDomainValidationStatusSchema
>

export const DomainValidationRecordSchema = z
  .object({
    domainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the certificate validation record. For example, <code>example.com</code> or <code>www.example.com</code>.',
          }),
      )
      .exactOptional(),
    resourceRecord: z
      .intersection(
        ResourceRecordSchema,
        z
          .any()
          .meta({
            description:
              "An object that describes the DNS records to add to your domain's DNS to validate it for the certificate.",
          }),
      )
      .exactOptional(),
    dnsRecordCreationState: z
      .intersection(
        DnsRecordCreationStateSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
          }),
      )
      .exactOptional(),
    validationStatus: z
      .intersection(
        CertificateDomainValidationStatusSchema,
        z.any().meta({ description: 'The validation status of the record.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the domain name system (DNS) records that you must add to the DNS of your registered domain to validate ownership for an Amazon Lightsail SSL/TLS certificate.',
  })

export type DomainValidationRecord = z.infer<typeof DomainValidationRecordSchema>

export const DomainValidationRecordListSchema = z.array(DomainValidationRecordSchema)

export type DomainValidationRecordList = z.infer<typeof DomainValidationRecordListSchema>

export const RequestFailureReasonSchema = z.string()

export type RequestFailureReason = z.infer<typeof RequestFailureReasonSchema>

export const InUseResourceCountSchema = z.int()

export type InUseResourceCount = z.infer<typeof InUseResourceCountSchema>

export const KeyAlgorithmSchema = z.string()

export type KeyAlgorithm = z.infer<typeof KeyAlgorithmSchema>

export const IssuerCASchema = z.string()

export type IssuerCA = z.infer<typeof IssuerCASchema>

export const EligibleToRenewSchema = z.string()

export type EligibleToRenew = z.infer<typeof EligibleToRenewSchema>

export const RenewalStatusSchema = z.enum([
  'PendingAutoRenewal',
  'PendingValidation',
  'Success',
  'Failed',
])

export type RenewalStatus = z.infer<typeof RenewalStatusSchema>

export const RenewalStatusReasonSchema = z.string()

export type RenewalStatusReason = z.infer<typeof RenewalStatusReasonSchema>

export const RenewalSummarySchema = z
  .object({
    domainValidationRecords: z
      .intersection(
        DomainValidationRecordListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the domain validation records of the certificate.',
          }),
      )
      .exactOptional(),
    renewalStatus: z
      .intersection(
        RenewalStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    renewalStatusReason: z
      .intersection(
        RenewalStatusReasonSchema,
        z.any().meta({ description: 'The reason for the renewal status of the certificate.' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the certificate was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the status of a SSL/TLS certificate renewal managed by Amazon Lightsail.',
  })

export type RenewalSummary = z.infer<typeof RenewalSummarySchema>

export const RevocationReasonSchema = z.string()

export type RevocationReason = z.infer<typeof RevocationReasonSchema>

export const CertificateSchema = z
  .object({
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        CertificateNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the certificate (e.g., <code>my-certificate</code>).',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The domain name of the certificate.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CertificateStatusSchema,
        z.any().meta({ description: 'The validation status of the certificate.' }),
      )
      .exactOptional(),
    serialNumber: z
      .intersection(
        SerialNumberSchema,
        z.any().meta({ description: 'The serial number of the certificate.' }),
      )
      .exactOptional(),
    subjectAlternativeNames: z
      .intersection(
        SubjectAlternativeNameListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) of the certificate.',
          }),
      )
      .exactOptional(),
    domainValidationRecords: z
      .intersection(
        DomainValidationRecordListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the domain validation records of the certificate.',
          }),
      )
      .exactOptional(),
    requestFailureReason: z
      .intersection(
        RequestFailureReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> to contact Amazon Web Services Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    inUseResourceCount: z
      .intersection(
        InUseResourceCountSchema,
        z
          .any()
          .meta({
            description: 'The number of Lightsail resources that the certificate is attached to.',
          }),
      )
      .exactOptional(),
    keyAlgorithm: z
      .intersection(
        KeyAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'The algorithm used to generate the key pair (the public and private key) of the certificate.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the certificate was created.' }),
      )
      .exactOptional(),
    issuedAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the certificate was issued.' }),
      )
      .exactOptional(),
    issuerCA: z
      .intersection(
        IssuerCASchema,
        z.any().meta({ description: 'The certificate authority that issued the certificate.' }),
      )
      .exactOptional(),
    notBefore: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the certificate is first valid.' }),
      )
      .exactOptional(),
    notAfter: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the certificate expires.' }),
      )
      .exactOptional(),
    eligibleToRenew: z
      .intersection(
        EligibleToRenewSchema,
        z.any().meta({ description: 'The renewal eligibility of the certificate.' }),
      )
      .exactOptional(),
    renewalSummary: z
      .intersection(
        RenewalSummarySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the status of the certificate renewal managed by Lightsail.',
          }),
      )
      .exactOptional(),
    revokedAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          }),
      )
      .exactOptional(),
    revocationReason: z
      .intersection(
        RevocationReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail certificate. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the full details of an Amazon Lightsail SSL/TLS certificate.</p> <note> <p>To get a summary of a certificate, use the <code>GetCertificates</code> action and ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
  })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateSummarySchema = z
  .object({
    certificateArn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      )
      .exactOptional(),
    certificateName: z
      .intersection(
        CertificateNameSchema,
        z.any().meta({ description: 'The name of the certificate.' }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The domain name of the certificate.' }),
      )
      .exactOptional(),
    certificateDetail: z
      .intersection(
        CertificateSchema,
        z.any().meta({ description: 'An object that describes a certificate in detail.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Lightsail SSL/TLS certificate.' })

export type CertificateSummary = z.infer<typeof CertificateSummarySchema>

export const CreateCertificateResultSchema = z.object({
  certificate: z
    .intersection(
      CertificateSummarySchema,
      z.any().meta({ description: 'An object that describes the certificate created.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateCertificateResult = z.infer<typeof CreateCertificateResultSchema>

export const CreateCertificateRequestSchema = z.object({
  certificateName: z.intersection(
    CertificateNameSchema,
    z.any().meta({ description: 'The name for the certificate.' }),
  ),
  domainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The domain name (e.g., <code>example.com</code>) for the certificate.',
      }),
  ),
  subjectAlternativeNames: z
    .intersection(
      SubjectAlternativeNameListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.</p> <p>You can specify a maximum of nine alternate domains (in addition to the primary domain name).</p> <p>Wildcard domain entries (e.g., <code>*.example.com</code>) are not supported.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the certificate during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateCertificateRequest = z.infer<typeof CreateCertificateRequestSchema>

export const CreateCloudFormationStackResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateCloudFormationStackResult = z.infer<typeof CreateCloudFormationStackResultSchema>

export const PortInfoSourceTypeSchema = z.enum(['DEFAULT', 'INSTANCE', 'NONE', 'CLOSED'])

export type PortInfoSourceType = z.infer<typeof PortInfoSourceTypeSchema>

export const InstanceEntrySchema = z
  .object({
    sourceName: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the export snapshot record, which contains the exported Lightsail instance snapshot that will be used as the source of the new Amazon EC2 instance.</p> <p>Use the <code>get export snapshot records</code> operation to get a list of export snapshot records that you can use to create a CloudFormation stack.</p>',
        }),
    ),
    instanceType: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The instance type (e.g., <code>t2.micro</code>) to use for the new Amazon EC2 instance.',
        }),
    ),
    portInfoSource: z.intersection(
      PortInfoSourceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The port configuration to use for the new Amazon EC2 instance.</p> <p>The following configuration options are available:</p> <ul> <li> <p> <code>DEFAULT</code> - Use the default firewall settings from the Lightsail instance blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>INSTANCE</code> - Use the configured firewall settings from the source Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will be configured to match the configuration of the source Lightsail instance. For example, if the source instance is configured for dual-stack (IPv4 and IPv6), then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2. If the source instance is configured for IPv4 only, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>NONE</code> - Use the default Amazon EC2 security group. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>CLOSED</code> - All ports closed. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> </ul> <note> <p>If you configured <code>lightsail-connect</code> as a <code>cidrListAliases</code> on your instance, or if you chose to allow the Lightsail browser-based SSH or RDP clients to connect to your instance, that configuration is not carried over to your new Amazon EC2 instance.</p> </note>',
        }),
    ),
    userData: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    availabilityZone: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Availability Zone for the new Amazon EC2 instance.' }),
    ),
  })
  .meta({
    description:
      'Describes the Amazon Elastic Compute Cloud instance and related resources to be created using the <code>create cloud formation stack</code> operation.',
  })

export type InstanceEntry = z.infer<typeof InstanceEntrySchema>

export const InstanceEntryListSchema = z.array(InstanceEntrySchema)

export type InstanceEntryList = z.infer<typeof InstanceEntryListSchema>

export const CreateCloudFormationStackRequestSchema = z.object({
  instances: z.intersection(
    InstanceEntryListSchema,
    z
      .any()
      .meta({
        description:
          'An array of parameters that will be used to create the new Amazon EC2 instance. You can only pass one instance entry at a time in this array. You will get an invalid parameter error if you pass more than one instance entry in this array.',
      }),
  ),
})

export type CreateCloudFormationStackRequest = z.infer<
  typeof CreateCloudFormationStackRequestSchema
>

export const CreateContactMethodResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateContactMethodResult = z.infer<typeof CreateContactMethodResultSchema>

export const ContactProtocolSchema = z.enum(['Email', 'SMS'])

export type ContactProtocol = z.infer<typeof ContactProtocolSchema>

export const StringMax256Schema = z.string().min(1).max(256)

export type StringMax256 = z.infer<typeof StringMax256Schema>

export const CreateContactMethodRequestSchema = z.object({
  protocol: z.intersection(
    ContactProtocolSchema,
    z
      .any()
      .meta({
        description:
          '<p>The protocol of the contact method, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <p>The <code>SMS</code> protocol is supported only in the following Amazon Web Services Regions.</p> <ul> <li> <p>US East (N. Virginia) (<code>us-east-1</code>)</p> </li> <li> <p>US West (Oregon) (<code>us-west-2</code>)</p> </li> <li> <p>Europe (Ireland) (<code>eu-west-1</code>)</p> </li> <li> <p>Asia Pacific (Tokyo) (<code>ap-northeast-1</code>)</p> </li> <li> <p>Asia Pacific (Singapore) (<code>ap-southeast-1</code>)</p> </li> <li> <p>Asia Pacific (Sydney) (<code>ap-southeast-2</code>)</p> </li> </ul> <p>For a list of countries/regions where SMS text messages can be sent, and the latest Amazon Web Services Regions where SMS text messaging is supported, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-supported-regions-countries.html">Supported Regions and Countries</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>For more information about notifications in Amazon Lightsail, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      }),
  ),
  contactEndpoint: z.intersection(
    StringMax256Schema,
    z
      .any()
      .meta({
        description:
          '<p>The destination of the contact method, such as an email address or a mobile phone number.</p> <p>Use the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone number structure used for international telecommunication. Phone numbers that follow this format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and the country code. For example, a U.S. phone number in E.164 format would be specified as +1XXX5550100. For more information, see <a href="https://en.wikipedia.org/wiki/E.164">E.164</a> on <i>Wikipedia</i>.</p>',
      }),
  ),
})

export type CreateContactMethodRequest = z.infer<typeof CreateContactMethodRequestSchema>

export const ContainerServiceNameSchema = z
  .string()
  .regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .min(1)
  .max(63)

export type ContainerServiceName = z.infer<typeof ContainerServiceNameSchema>

export const ContainerServicePowerNameSchema = z.enum([
  'nano',
  'micro',
  'small',
  'medium',
  'large',
  'xlarge',
])

export type ContainerServicePowerName = z.infer<typeof ContainerServicePowerNameSchema>

export const ContainerServiceStateSchema = z.enum([
  'PENDING',
  'READY',
  'RUNNING',
  'UPDATING',
  'DELETING',
  'DISABLED',
  'DEPLOYING',
])

export type ContainerServiceState = z.infer<typeof ContainerServiceStateSchema>

export const ContainerServiceStateDetailCodeSchema = z.enum([
  'CREATING_SYSTEM_RESOURCES',
  'CREATING_NETWORK_INFRASTRUCTURE',
  'PROVISIONING_CERTIFICATE',
  'PROVISIONING_SERVICE',
  'CREATING_DEPLOYMENT',
  'EVALUATING_HEALTH_CHECK',
  'ACTIVATING_DEPLOYMENT',
  'CERTIFICATE_LIMIT_EXCEEDED',
  'UNKNOWN_ERROR',
])

export type ContainerServiceStateDetailCode = z.infer<typeof ContainerServiceStateDetailCodeSchema>

export const ContainerServiceStateDetailSchema = z
  .object({
    code: z
      .intersection(
        ContainerServiceStateDetailCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state code of the container service.</p> <p>The following state codes are possible:</p> <ul> <li> <p>The following state codes are possible if your container service is in a <code>DEPLOYING</code> or <code>UPDATING</code> state:</p> <ul> <li> <p> <code>CREATING_SYSTEM_RESOURCES</code> - The system resources for your container service are being created.</p> </li> <li> <p> <code>CREATING_NETWORK_INFRASTRUCTURE</code> - The network infrastructure for your container service are being created.</p> </li> <li> <p> <code>PROVISIONING_CERTIFICATE</code> - The SSL/TLS certificate for your container service is being created.</p> </li> <li> <p> <code>PROVISIONING_SERVICE</code> - Your container service is being provisioned.</p> </li> <li> <p> <code>CREATING_DEPLOYMENT</code> - Your deployment is being created on your container service.</p> </li> <li> <p> <code>EVALUATING_HEALTH_CHECK</code> - The health of your deployment is being evaluated.</p> </li> <li> <p> <code>ACTIVATING_DEPLOYMENT</code> - Your deployment is being activated.</p> </li> </ul> </li> <li> <p>The following state codes are possible if your container service is in a <code>PENDING</code> state:</p> <ul> <li> <p> <code>CERTIFICATE_LIMIT_EXCEEDED</code> - The SSL/TLS certificate required for your container service exceeds the maximum number of certificates allowed for your account.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code> - An error was experienced when your container service was being created.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A message that provides more information for the state code.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the current state of a container service.' })

export type ContainerServiceStateDetail = z.infer<typeof ContainerServiceStateDetailSchema>

export const ContainerServiceScaleSchema = z.int().min(1).max(20)

export type ContainerServiceScale = z.infer<typeof ContainerServiceScaleSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ContainerServiceDeploymentStateSchema = z.enum([
  'ACTIVATING',
  'ACTIVE',
  'INACTIVE',
  'FAILED',
])

export type ContainerServiceDeploymentState = z.infer<typeof ContainerServiceDeploymentStateSchema>

export const EnvironmentSchema = z.record(z.string(), StringSchema)

export type Environment = z.infer<typeof EnvironmentSchema>

export const ContainerServiceProtocolSchema = z.enum(['HTTP', 'HTTPS', 'TCP', 'UDP'])

export type ContainerServiceProtocol = z.infer<typeof ContainerServiceProtocolSchema>

export const PortMapSchema = z.record(z.string(), ContainerServiceProtocolSchema)

export type PortMap = z.infer<typeof PortMapSchema>

export const ContainerSchema = z
  .object({
    image: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the image used for the container.</p> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, if your container service name is <code>container-service-1</code>, the container image label is <code>mystaticsite</code>, and you want to use the third (<code>3</code>) version of the registered container image, then you should specify <code>:container-service-1.mystaticsite.3</code>. To use the latest version of a container image, specify <code>latest</code> instead of a version number (for example, <code>:container-service-1.mystaticsite.latest</code>). Lightsail will automatically use the highest numbered version of the registered container image.</p> <p>Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p>",
          }),
      )
      .exactOptional(),
    command: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The launch command for the container.' }),
      )
      .exactOptional(),
    environment: z
      .intersection(
        EnvironmentSchema,
        z.any().meta({ description: 'The environment variables of the container.' }),
      )
      .exactOptional(),
    ports: z
      .intersection(
        PortMapSchema,
        z.any().meta({ description: 'The open firewall ports of the container.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.',
  })

export type Container = z.infer<typeof ContainerSchema>

export const ContainerMapSchema = z.record(z.string(), ContainerSchema)

export type ContainerMap = z.infer<typeof ContainerMapSchema>

export const ContainerServiceHealthCheckConfigSchema = z
  .object({
    healthyThreshold: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health checks successes required before moving the container to the <code>Healthy</code> state. The default value is <code>2</code>.',
          }),
      )
      .exactOptional(),
    unhealthyThreshold: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health check failures required before moving the container to the <code>Unhealthy</code> state. The default value is <code>2</code>.',
          }),
      )
      .exactOptional(),
    timeoutSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is <code>2</code>.',
          }),
      )
      .exactOptional(),
    intervalSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is <code>5</code>.',
          }),
      )
      .exactOptional(),
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The path on the container on which to perform the health check. The default value is <code>/</code>.',
          }),
      )
      .exactOptional(),
    successCodes: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP codes to use when checking for a successful response from a container. You can specify values between <code>200</code> and <code>499</code>. You can specify multiple values (for example, <code>200,202</code>) or a range of values (for example, <code>200-299</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the health check configuration of an Amazon Lightsail container service.',
  })

export type ContainerServiceHealthCheckConfig = z.infer<
  typeof ContainerServiceHealthCheckConfigSchema
>

export const ContainerServiceEndpointSchema = z
  .object({
    containerName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the container entry of the deployment that the endpoint configuration applies to.',
          }),
      )
      .exactOptional(),
    containerPort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The port of the specified container to which traffic is forwarded to.',
          }),
      )
      .exactOptional(),
    healthCheck: z
      .intersection(
        ContainerServiceHealthCheckConfigSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the health check configuration of the container.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the public endpoint configuration of a deployment of an Amazon Lightsail container service.',
  })

export type ContainerServiceEndpoint = z.infer<typeof ContainerServiceEndpointSchema>

export const ContainerServiceDeploymentSchema = z
  .object({
    version: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The version number of the deployment.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ContainerServiceDeploymentStateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The state of the deployment.</p> <p>A deployment can be in one of the following states:</p> <ul> <li> <p> <code>Activating</code> - The deployment is being created.</p> </li> <li> <p> <code>Active</code> - The deployment was successfully created, and it's currently running on the container service. The container service can have only one deployment in an active state at a time.</p> </li> <li> <p> <code>Inactive</code> - The deployment was previously successfully created, but it is not currently running on the container service.</p> </li> <li> <p> <code>Failed</code> - The deployment failed. Use the <code>GetContainerLog</code> action to view the log events for the containers in the deployment to try to determine the reason for the failure.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    containers: z
      .intersection(
        ContainerMapSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the configuration for the containers of the deployment.',
          }),
      )
      .exactOptional(),
    publicEndpoint: z
      .intersection(
        ContainerServiceEndpointSchema,
        z.any().meta({ description: 'An object that describes the endpoint of the deployment.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the deployment was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  })

export type ContainerServiceDeployment = z.infer<typeof ContainerServiceDeploymentSchema>

export const ContainerServicePublicDomainsListSchema = z.array(StringSchema)

export type ContainerServicePublicDomainsList = z.infer<
  typeof ContainerServicePublicDomainsListSchema
>

export const ContainerServicePublicDomainsSchema = z.record(
  z.string(),
  ContainerServicePublicDomainsListSchema,
)

export type ContainerServicePublicDomains = z.infer<typeof ContainerServicePublicDomainsSchema>

export const ContainerServiceECRImagePullerRoleSchema = z
  .object({
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A Boolean value that indicates whether the role is activated.' }),
      )
      .exactOptional(),
    principalArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the role, if it is activated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the activation status of the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type ContainerServiceECRImagePullerRole = z.infer<
  typeof ContainerServiceECRImagePullerRoleSchema
>

export const PrivateRegistryAccessSchema = z
  .object({
    ecrImagePullerRole: z
      .intersection(
        ContainerServiceECRImagePullerRoleSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the activation status of the role that you can use to grant a Lightsail container service access to Amazon ECR private repositories. If the role is activated, the Amazon Resource Name (ARN) of the role is also listed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the configuration for an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type PrivateRegistryAccess = z.infer<typeof PrivateRegistryAccessSchema>

export const ContainerServiceSchema = z
  .object({
    containerServiceName: z
      .intersection(
        ContainerServiceNameSchema,
        z.any().meta({ description: 'The name of the container service.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the container service.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the container service was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the location of the container service, such as the Amazon Web Services Region and Availability Zone.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Lightsail resource type of the container service (i.e., <code>ContainerService</code>).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    power: z
      .intersection(
        ContainerServicePowerNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The power specification of the container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
          }),
      )
      .exactOptional(),
    powerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the power of the container service.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        ContainerServiceStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the container service.</p> <p>The following container service states are possible:</p> <ul> <li> <p> <code>PENDING</code> - The container service is being created.</p> </li> <li> <p> <code>READY</code> - The container service is running but it does not have an active container deployment.</p> </li> <li> <p> <code>DEPLOYING</code> - The container service is launching a container deployment.</p> </li> <li> <p> <code>RUNNING</code> - The container service is running and it has an active container deployment.</p> </li> <li> <p> <code>UPDATING</code> - The container service capacity or its custom domains are being updated.</p> </li> <li> <p> <code>DELETING</code> - The container service is being deleted.</p> </li> <li> <p> <code>DISABLED</code> - The container service is disabled, and its active deployment and containers, if any, are shut down.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    stateDetail: z
      .intersection(
        ContainerServiceStateDetailSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the current state of the container service.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
          }),
      )
      .exactOptional(),
    scale: z
      .intersection(
        ContainerServiceScaleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The scale specification of the container service.</p> <p>The scale specifies the allocated compute nodes of the container service.</p>',
          }),
      )
      .exactOptional(),
    currentDeployment: z
      .intersection(
        ContainerServiceDeploymentSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the current container deployment of the container service.',
          }),
      )
      .exactOptional(),
    nextDeployment: z
      .intersection(
        ContainerServiceDeploymentSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the next deployment of the container service.</p> <p>This value is <code>null</code> when there is no deployment in a <code>pending</code> state.</p>',
          }),
      )
      .exactOptional(),
    isDisabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the container service is disabled.',
          }),
      )
      .exactOptional(),
    principalArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The principal ARN of the container service.</p> <p>The principal ARN can be used to create a trust relationship between your standard Amazon Web Services account and your Lightsail container service. This allows you to give your service permission to access resources in your standard Amazon Web Services account.</p>',
          }),
      )
      .exactOptional(),
    privateDomainName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The private domain name of the container service.</p> <p>The private domain name is accessible only by other resources within the default virtual private cloud (VPC) of your Lightsail account.</p>',
          }),
      )
      .exactOptional(),
    publicDomainNames: z
      .intersection(
        ContainerServicePublicDomainsSchema,
        z
          .any()
          .meta({
            description:
              "<p>The public domain name of the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>See <code>CreateContainerService</code> or <code>UpdateContainerService</code> for information about how to specify public domain names for your Lightsail container service.</p>",
          }),
      )
      .exactOptional(),
    url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The publicly accessible URL of the container service.</p> <p>If no public endpoint is specified in the <code>currentDeployment</code>, this URL returns a 404 response.</p>',
          }),
      )
      .exactOptional(),
    privateRegistryAccess: z
      .intersection(
        PrivateRegistryAccessSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an Amazon Lightsail container service.' })

export type ContainerService = z.infer<typeof ContainerServiceSchema>

export const CreateContainerServiceResultSchema = z.object({
  containerService: z
    .intersection(
      ContainerServiceSchema,
      z.any().meta({ description: 'An object that describes a container service.' }),
    )
    .exactOptional(),
})

export type CreateContainerServiceResult = z.infer<typeof CreateContainerServiceResultSchema>

export const EndpointRequestSchema = z
  .object({
    containerName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the container for the endpoint.' }),
    ),
    containerPort: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The port of the container to which traffic is forwarded to.' }),
    ),
    healthCheck: z
      .intersection(
        ContainerServiceHealthCheckConfigSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the health check configuration of the container.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the settings of a public endpoint for an Amazon Lightsail container service.',
  })

export type EndpointRequest = z.infer<typeof EndpointRequestSchema>

export const ContainerServiceDeploymentRequestSchema = z
  .object({
    containers: z
      .intersection(
        ContainerMapSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the configuration for the containers of the deployment.',
          }),
      )
      .exactOptional(),
    publicEndpoint: z
      .intersection(
        EndpointRequestSchema,
        z.any().meta({ description: 'An object that describes the endpoint of the deployment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  })

export type ContainerServiceDeploymentRequest = z.infer<
  typeof ContainerServiceDeploymentRequestSchema
>

export const ContainerServiceECRImagePullerRoleRequestSchema = z
  .object({
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A Boolean value that indicates whether to activate the role.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type ContainerServiceECRImagePullerRoleRequest = z.infer<
  typeof ContainerServiceECRImagePullerRoleRequestSchema
>

export const PrivateRegistryAccessRequestSchema = z
  .object({
    ecrImagePullerRole: z
      .intersection(
        ContainerServiceECRImagePullerRoleRequestSchema,
        z
          .any()
          .meta({
            description:
              'An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a request to configure an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type PrivateRegistryAccessRequest = z.infer<typeof PrivateRegistryAccessRequestSchema>

export const CreateContainerServiceRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name for the container service.</p> <p>The name that you specify for your container service will make up part of its default domain. The default domain of a container service is typically <code>https://&lt;ServiceName&gt;.&lt;RandomGUID&gt;.&lt;AWSRegion&gt;.cs.amazonlightsail.com</code>. If the name of your container service is <code>container-service-1</code>, and it's located in the US East (Ohio) Amazon Web Services Region (<code>us-east-2</code>), then the domain for your container service will be like the following example: <code>https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com</code> </p> <p>The following are the requirements for container service names:</p> <ul> <li> <p>Must be unique within each Amazon Web Services Region in your Lightsail account.</p> </li> <li> <p>Must contain 1 to 63 characters.</p> </li> <li> <p>Must contain only alphanumeric characters and hyphens.</p> </li> <li> <p>A hyphen (-) can separate words but cannot be at the start or end of the name.</p> </li> </ul>",
      }),
  ),
  power: z.intersection(
    ContainerServicePowerNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The power specification for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to get a list of power options that you can specify using this parameter, and their base monthly cost.</p>',
      }),
  ),
  scale: z.intersection(
    ContainerServiceScaleSchema,
    z
      .any()
      .meta({
        description:
          '<p>The scale specification for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The tag keys and optional values to add to the container service during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it\'s created.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
        }),
    )
    .exactOptional(),
  publicDomainNames: z
    .intersection(
      ContainerServicePublicDomainsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        }),
    )
    .exactOptional(),
  deployment: z
    .intersection(
      ContainerServiceDeploymentRequestSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes a deployment for the container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p>',
        }),
    )
    .exactOptional(),
  privateRegistryAccess: z
    .intersection(
      PrivateRegistryAccessRequestSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateContainerServiceRequest = z.infer<typeof CreateContainerServiceRequestSchema>

export const CreateContainerServiceDeploymentResultSchema = z.object({
  containerService: z
    .intersection(
      ContainerServiceSchema,
      z.any().meta({ description: 'An object that describes a container service.' }),
    )
    .exactOptional(),
})

export type CreateContainerServiceDeploymentResult = z.infer<
  typeof CreateContainerServiceDeploymentResultSchema
>

export const CreateContainerServiceDeploymentRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container service for which to create the deployment.',
      }),
  ),
  containers: z
    .intersection(
      ContainerMapSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the settings of the containers that will be launched on the container service.',
        }),
    )
    .exactOptional(),
  publicEndpoint: z
    .intersection(
      EndpointRequestSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the settings of the public endpoint for the container service.',
        }),
    )
    .exactOptional(),
})

export type CreateContainerServiceDeploymentRequest = z.infer<
  typeof CreateContainerServiceDeploymentRequestSchema
>

export const ContainerServiceRegistryLoginSchema = z
  .object({
    username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The container service registry username to use to push container images to the container image registry of a Lightsail account.',
          }),
      )
      .exactOptional(),
    password: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The container service registry password to use to push container images to the container image registry of a Lightsail account',
          }),
      )
      .exactOptional(),
    expiresAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The timestamp of when the container image registry sign-in credentials expire.</p> <p>The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials using the <code>CreateContainerServiceRegistryLogin</code> action.</p>',
          }),
      )
      .exactOptional(),
    registry: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The address to use to push container images to the container image registry of a Lightsail account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the sign-in credentials for the container image registry of an Amazon Lightsail account.',
  })

export type ContainerServiceRegistryLogin = z.infer<typeof ContainerServiceRegistryLoginSchema>

export const CreateContainerServiceRegistryLoginResultSchema = z.object({
  registryLogin: z
    .intersection(
      ContainerServiceRegistryLoginSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the log in information for the container service registry of your Lightsail account.',
        }),
    )
    .exactOptional(),
})

export type CreateContainerServiceRegistryLoginResult = z.infer<
  typeof CreateContainerServiceRegistryLoginResultSchema
>

export const CreateContainerServiceRegistryLoginRequestSchema = z.object({})

export type CreateContainerServiceRegistryLoginRequest = z.infer<
  typeof CreateContainerServiceRegistryLoginRequestSchema
>

export const CreateDiskResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDiskResult = z.infer<typeof CreateDiskResultSchema>

export const AddOnTypeSchema = z.enum(['AutoSnapshot', 'StopInstanceOnIdle'])

export type AddOnType = z.infer<typeof AddOnTypeSchema>

export const TimeOfDaySchema = z.string().regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const AutoSnapshotAddOnRequestSchema = z
  .object({
    snapshotTimeOfDay: z
      .intersection(
        TimeOfDaySchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time when an automatic snapshot will be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be in <code>HH:00</code> format, and in an hourly increment.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>The snapshot will be automatically created between the time specified and up to 45 minutes after.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a request to enable or modify the automatic snapshot add-on for an Amazon Lightsail instance or disk.</p> <p>When you modify the automatic snapshot time for a resource, it is typically effective immediately except under the following conditions:</p> <ul> <li> <p>If an automatic snapshot has been created for the current day, and you change the snapshot time to a later time of day, then the new snapshot time will be effective the following day. This ensures that two snapshots are not created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to an earlier time of day, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to a time that is within 30 minutes from your current time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> <li> <p>If an automatic snapshot is scheduled to be created within 30 minutes from your current time and you change the snapshot time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> </ul>',
  })

export type AutoSnapshotAddOnRequest = z.infer<typeof AutoSnapshotAddOnRequestSchema>

export const StopInstanceOnIdleRequestSchema = z
  .object({
    threshold: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value to compare with the duration.' }),
      )
      .exactOptional(),
    duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of idle time in minutes after which your virtual computer will automatically stop.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a request to create or edit the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
  })

export type StopInstanceOnIdleRequest = z.infer<typeof StopInstanceOnIdleRequestSchema>

export const AddOnRequestSchema = z
  .object({
    addOnType: z.intersection(AddOnTypeSchema, z.any().meta({ description: 'The add-on type.' })),
    autoSnapshotAddOnRequest: z
      .intersection(
        AutoSnapshotAddOnRequestSchema,
        z
          .any()
          .meta({
            description:
              'An object that represents additional parameters when enabling or modifying the automatic snapshot add-on.',
          }),
      )
      .exactOptional(),
    stopInstanceOnIdleRequest: z
      .intersection(
        StopInstanceOnIdleRequestSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that represents additional parameters when enabling or modifying the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This object only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a request to enable, modify, or disable an add-on for an Amazon Lightsail resource.</p> <note> <p>An additional cost may be associated with enabling add-ons. For more information, see the <a href="https://aws.amazon.com/lightsail/pricing/">Lightsail pricing page</a>.</p> </note>',
  })

export type AddOnRequest = z.infer<typeof AddOnRequestSchema>

export const AddOnRequestListSchema = z.array(AddOnRequestSchema)

export type AddOnRequestList = z.infer<typeof AddOnRequestListSchema>

export const CreateDiskRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
  ),
  availabilityZone: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Use the same Availability Zone as the Lightsail instance to which you want to attach the disk.</p> <p>Use the <code>get regions</code> operation to list the Availability Zones where Lightsail is currently available.</p>',
      }),
  ),
  sizeInGb: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
  addOns: z
    .intersection(
      AddOnRequestListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that represent the add-ons to enable for the new disk.',
        }),
    )
    .exactOptional(),
})

export type CreateDiskRequest = z.infer<typeof CreateDiskRequestSchema>

export const CreateDiskFromSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDiskFromSnapshotResult = z.infer<typeof CreateDiskFromSnapshotResultSchema>

export const CreateDiskFromSnapshotRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
  ),
  diskSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the disk snapshot (e.g., <code>my-snapshot</code>) from which to create the new storage disk.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source disk name</code> parameter. The <code>disk snapshot name</code> and <code>source disk name</code> parameters are mutually exclusive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  availabilityZone: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Choose the same Availability Zone as the Lightsail instance where you want to create the disk.</p> <p>Use the GetRegions operation to list the Availability Zones where Lightsail is currently available.</p>',
      }),
  ),
  sizeInGb: z.intersection(
    IntegerSchema,
    z.any().meta({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
  addOns: z
    .intersection(
      AddOnRequestListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that represent the add-ons to enable for the new disk.',
        }),
    )
    .exactOptional(),
  sourceDiskName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the source disk from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>disk snapshot name</code> parameter. The <code>source disk name</code> and <code>disk snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  restoreDate: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date of the automatic snapshot to use for the new disk. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  useLatestRestorableAutoSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateDiskFromSnapshotRequest = z.infer<typeof CreateDiskFromSnapshotRequestSchema>

export const CreateDiskSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDiskSnapshotResult = z.infer<typeof CreateDiskSnapshotResultSchema>

export const CreateDiskSnapshotRequestSchema = z.object({
  diskName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique name of the source disk (e.g., <code>Disk-Virginia-1</code>).</p> <note> <p>This parameter cannot be defined together with the <code>instance name</code> parameter. The <code>disk name</code> and <code>instance name</code> parameters are mutually exclusive.</p> </note>',
        }),
    )
    .exactOptional(),
  diskSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the destination disk snapshot (e.g., <code>my-disk-snapshot</code>) based on the source disk.',
      }),
  ),
  instanceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The unique name of the source instance (e.g., <code>Amazon_Linux-512MB-Virginia-1</code>). When this is defined, a snapshot of the instance's system volume is created.</p> <note> <p>This parameter cannot be defined together with the <code>disk name</code> parameter. The <code>instance name</code> and <code>disk name</code> parameters are mutually exclusive.</p> </note>",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateDiskSnapshotRequest = z.infer<typeof CreateDiskSnapshotRequestSchema>

export const OriginProtocolPolicyEnumSchema = z.enum(['http-only', 'https-only'])

export type OriginProtocolPolicyEnum = z.infer<typeof OriginProtocolPolicyEnumSchema>

export const OriginSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the origin resource.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The resource type of the origin resource (e.g., <i>Instance</i>).',
          }),
      )
      .exactOptional(),
    regionName: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The AWS Region name of the origin resource.' }),
      )
      .exactOptional(),
    protocolPolicy: z
      .intersection(
        OriginProtocolPolicyEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  })

export type Origin = z.infer<typeof OriginSchema>

export const BehaviorEnumSchema = z.enum(['dont-cache', 'cache'])

export type BehaviorEnum = z.infer<typeof BehaviorEnumSchema>

export const CacheBehaviorSchema = z
  .object({
    behavior: z
      .intersection(
        BehaviorEnumSchema,
        z
          .any()
          .meta({
            description:
              "<p>The cache behavior of the distribution.</p> <p>The following cache behaviors can be specified:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This option is best for static sites. When specified, your distribution caches and serves your entire website as static content. This behavior is ideal for websites with static content that doesn't change depending on who views it, or for websites that don't use cookies, headers, or query strings to personalize content.</p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This option is best for sites that serve a mix of static and dynamic content. When specified, your distribution caches and serve only the content that is specified in the distribution's <code>CacheBehaviorPerPath</code> parameter. This behavior is ideal for websites or web applications that use cookies, headers, and query strings to personalize content for individual users.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.',
  })

export type CacheBehavior = z.infer<typeof CacheBehaviorSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ForwardValuesSchema = z.enum(['none', 'allow-list', 'all'])

export type ForwardValues = z.infer<typeof ForwardValuesSchema>

export const CookieObjectSchema = z
  .object({
    option: z
      .intersection(
        ForwardValuesSchema,
        z
          .any()
          .meta({
            description:
              "Specifies which cookies to forward to the distribution's origin for a cache behavior: <code>all</code>, <code>none</code>, or <code>allow-list</code> to forward only the cookies specified in the <code>cookiesAllowList</code> parameter.",
          }),
      )
      .exactOptional(),
    cookiesAllowList: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({ description: "The specific cookies to forward to your distribution's origin." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.</p> <p>For the cookies that you specify, your distribution caches separate versions of the specified content based on the cookie values in viewer requests.</p>',
  })

export type CookieObject = z.infer<typeof CookieObjectSchema>

export const HeaderEnumSchema = z.enum([
  'Accept',
  'Accept-Charset',
  'Accept-Datetime',
  'Accept-Encoding',
  'Accept-Language',
  'Authorization',
  'CloudFront-Forwarded-Proto',
  'CloudFront-Is-Desktop-Viewer',
  'CloudFront-Is-Mobile-Viewer',
  'CloudFront-Is-SmartTV-Viewer',
  'CloudFront-Is-Tablet-Viewer',
  'CloudFront-Viewer-Country',
  'Host',
  'Origin',
  'Referer',
])

export type HeaderEnum = z.infer<typeof HeaderEnumSchema>

export const HeaderForwardListSchema = z.array(HeaderEnumSchema)

export type HeaderForwardList = z.infer<typeof HeaderForwardListSchema>

export const HeaderObjectSchema = z
  .object({
    option: z
      .intersection(
        ForwardValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The headers that you want your distribution to forward to your origin and base caching on.</p> <p>You can configure your distribution to do one of the following:</p> <ul> <li> <p> <b> <code>all</code> </b> - Forward all headers to your origin.</p> </li> <li> <p> <b> <code>none</code> </b> - Forward only the default headers.</p> </li> <li> <p> <b> <code>allow-list</code> </b> - Forward only the headers you specify using the <code>headersAllowList</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    headersAllowList: z
      .intersection(
        HeaderForwardListSchema,
        z
          .any()
          .meta({ description: "The specific headers to forward to your distribution's origin." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the request headers that a Lightsail distribution bases caching on.</p> <p>For the headers that you specify, your distribution caches separate versions of the specified content based on the header values in viewer requests. For example, suppose viewer requests for <code>logo.jpg</code> contain a custom <code>product</code> header that has a value of either <code>acme</code> or <code>apex</code>, and you configure your distribution to cache your content based on values in the <code>product</code> header. Your distribution forwards the <code>product</code> header to the origin and caches the response from the origin once for each header value. </p>',
  })

export type HeaderObject = z.infer<typeof HeaderObjectSchema>

export const QueryStringObjectSchema = z
  .object({
    option: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the distribution forwards and caches based on query strings.',
          }),
      )
      .exactOptional(),
    queryStringsAllowList: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The specific query strings that the distribution forwards to the origin.</p> <p>Your distribution will cache content based on the specified query strings.</p> <p>If the <code>option</code> parameter is true, then your distribution forwards all query strings, regardless of what you specify using the <code>queryStringsAllowList</code> parameter.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.</p> <p>For the query strings that you specify, your distribution caches separate versions of the specified content based on the query string values in viewer requests.</p>',
  })

export type QueryStringObject = z.infer<typeof QueryStringObjectSchema>

export const CacheSettingsSchema = z
  .object({
    defaultTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the content has been updated.</p> <note> <p>The value specified applies only when the origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p> </note>",
          }),
      )
      .exactOptional(),
    minimumTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The minimum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>A value of <code>0</code> must be specified for <code>minimumTTL</code> if the distribution is configured to forward all headers to the origin.</p>",
          }),
      )
      .exactOptional(),
    maximumTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The maximum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>The value specified applies only when the origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p>",
          }),
      )
      .exactOptional(),
    allowedHTTPMethods: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The HTTP methods that are processed and forwarded to the distribution's origin.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution forwards the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code>, <code>PATCH</code>, <code>POST</code>, and <code>DELETE</code> methods.</p> </li> </ul> <p>If you specify the third option, you might need to restrict access to your distribution's origin so users can't perform operations that you don't want them to. For example, you might not want users to have permission to delete objects from your origin.</p>",
          }),
      )
      .exactOptional(),
    cachedHTTPMethods: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The HTTP method responses that are cached by your distribution.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution caches responses to the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution caches responses to the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    forwardedCookies: z
      .intersection(
        CookieObjectSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the cookies that are forwarded to the origin. Your content is cached based on the cookies that are forwarded.',
          }),
      )
      .exactOptional(),
    forwardedHeaders: z
      .intersection(
        HeaderObjectSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the headers that are forwarded to the origin. Your content is cached based on the headers that are forwarded.',
          }),
      )
      .exactOptional(),
    forwardedQueryStrings: z
      .intersection(
        QueryStringObjectSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the query strings that are forwarded to the origin. Your content is cached based on the query strings that are forwarded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>These settings apply only to your distribution's <code>cacheBehaviors</code> (including the <code>defaultCacheBehavior</code>) that have a <code>behavior</code> of <code>cache</code>.</p>",
  })

export type CacheSettings = z.infer<typeof CacheSettingsSchema>

export const CacheBehaviorPerPathSchema = z
  .object({
    path: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify wildcard directories (<code>path/to/assets/*</code>), and file types (<code>*.html, *jpg, *js</code>). Directories and file paths are case-sensitive.</p> <p>Examples:</p> <ul> <li> <p>Specify the following to cache all files in the document root of an Apache web server running on a Lightsail instance.</p> <p> <code>var/www/html/</code> </p> </li> <li> <p>Specify the following file to cache only the index page in the document root of an Apache web server.</p> <p> <code>var/www/html/index.html</code> </p> </li> <li> <p>Specify the following to cache only the .html files in the document root of an Apache web server.</p> <p> <code>var/www/html/*.html</code> </p> </li> <li> <p>Specify the following to cache only the .jpg, .png, and .gif files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/*.jpg</code> </p> <p> <code>var/www/html/images/*.png</code> </p> <p> <code>var/www/html/images/*.gif</code> </p> <p>Specify the following to cache all files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    behavior: z
      .intersection(
        BehaviorEnumSchema,
        z
          .any()
          .meta({
            description:
              "<p>The cache behavior for the specified path.</p> <p>You can specify one of the following per-path cache behaviors:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This behavior caches the specified path. </p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This behavior doesn't cache the specified path. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A per-path cache behavior is used to override, or add an exception to, the default cache behavior of a distribution. For example, if the <code>cacheBehavior</code> is set to <code>cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will cache. Alternately, if the distribution's <code>cacheBehavior</code> is <code>dont-cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will not cache.</p>",
  })

export type CacheBehaviorPerPath = z.infer<typeof CacheBehaviorPerPathSchema>

export const CacheBehaviorListSchema = z.array(CacheBehaviorPerPathSchema)

export type CacheBehaviorList = z.infer<typeof CacheBehaviorListSchema>

export const IpAddressTypeSchema = z.enum(['dualstack', 'ipv4'])

export type IpAddressType = z.infer<typeof IpAddressTypeSchema>

export const LightsailDistributionSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the distribution.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the distribution.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail distribution. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the distribution was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the location of the distribution, such as the Amazon Web Services Region and Availability Zone.</p> <note> <p>Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </note>',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({ description: 'The Lightsail resource type (e.g., <code>Distribution</code>).' }),
      )
      .exactOptional(),
    alternativeDomainNames: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The alternate domain names of the distribution.' }),
      )
      .exactOptional(),
    status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the distribution.' }))
      .exactOptional(),
    isEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the distribution is enabled.' }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The domain name of the distribution.' }),
      )
      .exactOptional(),
    bundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The ID of the bundle currently applied to the distribution.' }),
      )
      .exactOptional(),
    certificateName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SSL/TLS certificate attached to the distribution, if any.',
          }),
      )
      .exactOptional(),
    origin: z
      .intersection(
        OriginSchema,
        z
          .any()
          .meta({
            description:
              '<p>An object that describes the origin resource of the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
          }),
      )
      .exactOptional(),
    originPublicDNS: z
      .intersection(StringSchema, z.any().meta({ description: 'The public DNS of the origin.' }))
      .exactOptional(),
    defaultCacheBehavior: z
      .intersection(
        CacheBehaviorSchema,
        z
          .any()
          .meta({
            description: 'An object that describes the default cache behavior of the distribution.',
          }),
      )
      .exactOptional(),
    cacheBehaviorSettings: z
      .intersection(
        CacheSettingsSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the cache behavior settings of the distribution.',
          }),
      )
      .exactOptional(),
    cacheBehaviors: z
      .intersection(
        CacheBehaviorListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the per-path cache behavior of the distribution.',
          }),
      )
      .exactOptional(),
    ableToUpdateBundle: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether the bundle that is currently applied to your distribution, specified using the <code>distributionName</code> parameter, can be changed to another bundle.</p> <p>Use the <code>UpdateDistributionBundle</code> action to change your distribution's bundle.</p>",
          }),
      )
      .exactOptional(),
    ipAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP address type of the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon Lightsail content delivery network (CDN) distribution.',
  })

export type LightsailDistribution = z.infer<typeof LightsailDistributionSchema>

export const CreateDistributionResultSchema = z.object({
  distribution: z
    .intersection(
      LightsailDistributionSchema,
      z.any().meta({ description: 'An object that describes the distribution created.' }),
    )
    .exactOptional(),
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDistributionResult = z.infer<typeof CreateDistributionResultSchema>

export const InputOriginSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the origin resource.' }),
      )
      .exactOptional(),
    regionName: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The AWS Region name of the origin resource.' }),
      )
      .exactOptional(),
    protocolPolicy: z
      .intersection(
        OriginProtocolPolicyEnumSchema,
        z
          .any()
          .meta({
            description:
              'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  })

export type InputOrigin = z.infer<typeof InputOriginSchema>

export const CreateDistributionRequestSchema = z.object({
  distributionName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name for the distribution.' }),
  ),
  origin: z.intersection(
    InputOriginSchema,
    z
      .any()
      .meta({
        description:
          '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
      }),
  ),
  defaultCacheBehavior: z.intersection(
    CacheBehaviorSchema,
    z
      .any()
      .meta({
        description: 'An object that describes the default cache behavior for the distribution.',
      }),
  ),
  cacheBehaviorSettings: z
    .intersection(
      CacheSettingsSchema,
      z
        .any()
        .meta({
          description: 'An object that describes the cache behavior settings for the distribution.',
        }),
    )
    .exactOptional(),
  cacheBehaviors: z
    .intersection(
      CacheBehaviorListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the per-path cache behavior for the distribution.',
        }),
    )
    .exactOptional(),
  bundleId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The bundle ID to use for the distribution.</p> <p>A distribution bundle describes the specifications of your distribution, such as the monthly cost and monthly network transfer quota.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
      }),
  ),
  ipAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address type for the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the distribution during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateDistributionRequest = z.infer<typeof CreateDistributionRequestSchema>

export const CreateDomainResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDomainResult = z.infer<typeof CreateDomainResultSchema>

export const CreateDomainRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The domain name to manage (e.g., <code>example.com</code>).' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateDomainRequest = z.infer<typeof CreateDomainRequestSchema>

export const CreateDomainEntryResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateDomainEntryResult = z.infer<typeof CreateDomainEntryResultSchema>

export const DomainEntryTypeSchema = z.string()

export type DomainEntryType = z.infer<typeof DomainEntryTypeSchema>

export const DomainEntryOptionsSchema = z.record(z.string(), StringSchema)

export type DomainEntryOptions = z.infer<typeof DomainEntryOptionsSchema>

export const DomainEntrySchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ID of the domain recordset entry.' }),
      )
      .exactOptional(),
    name: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The name of the domain.' }))
      .exactOptional(),
    target: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The target IP address (e.g., <code>192.0.2.0</code>), or AWS name server (e.g., <code>ns-111.awsdns-22.com.</code>).</p> <p>For Lightsail load balancers, the value looks like <code>ab1234c56789c6b86aba6fb203d443bc-123456789.us-east-2.elb.amazonaws.com</code>. For Lightsail distributions, the value looks like <code>exampled1182ne.cloudfront.net</code>. For Lightsail container services, the value looks like <code>container-service-1.example23scljs.us-west-2.cs.amazonlightsail.com</code>. Be sure to also set <code>isAlias</code> to <code>true</code> when setting up an A record for a Lightsail load balancer, distribution, or container service.</p>',
          }),
      )
      .exactOptional(),
    isAlias: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When <code>true</code>, specifies whether the domain entry is an alias used by the Lightsail load balancer, Lightsail container service, Lightsail content delivery network (CDN) distribution, or another Amazon Web Services resource. You can include an alias (A type) record in your request, which points to the DNS name of a load balancer, container service, CDN distribution, or other Amazon Web Services resource and routes traffic to that resource.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        DomainEntryTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of domain entry, such as address for IPv4 (A), address for IPv6 (AAAA), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The following domain entry types can be used:</p> <ul> <li> <p> <code>A</code> </p> </li> <li> <p> <code>AAAA</code> </p> </li> <li> <p> <code>CNAME</code> </p> </li> <li> <p> <code>MX</code> </p> </li> <li> <p> <code>NS</code> </p> </li> <li> <p> <code>SOA</code> </p> </li> <li> <p> <code>SRV</code> </p> </li> <li> <p> <code>TXT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    options: z
      .intersection(
        DomainEntryOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Deprecated) The options for the domain entry.</p> <note> <p>In releases prior to November 29, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a domain recordset entry.' })

export type DomainEntry = z.infer<typeof DomainEntrySchema>

export const CreateDomainEntryRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'The domain name (e.g., <code>example.com</code>) for which you want to create the domain entry.',
      }),
  ),
  domainEntry: z.intersection(
    DomainEntrySchema,
    z
      .any()
      .meta({
        description:
          'An array of key-value pairs containing information about the domain entry request.',
      }),
  ),
})

export type CreateDomainEntryRequest = z.infer<typeof CreateDomainEntryRequestSchema>

export const StatusSchema = z.enum([
  'startExpired',
  'notStarted',
  'started',
  'starting',
  'stopped',
  'stopping',
  'settingUpInstance',
  'failedInstanceCreation',
  'failedStartingGUISession',
  'failedStoppingGUISession',
])

export type Status = z.infer<typeof StatusSchema>

export const SensitiveNonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type SensitiveNonEmptyString = z.infer<typeof SensitiveNonEmptyStringSchema>

export const SessionSchema = z
  .object({
    name: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The session name.' }))
      .exactOptional(),
    url: z
      .intersection(
        SensitiveNonEmptyStringSchema,
        z.any().meta({ description: 'The session URL.' }),
      )
      .exactOptional(),
    isPrimary: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When true, this Boolean value indicates the primary session for the specified resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a web-based, remote graphical user interface (GUI), NICE DCV session. The session is used to access a virtual computer’s operating system or application.',
  })

export type Session = z.infer<typeof SessionSchema>

export const SessionsSchema = z.array(SessionSchema)

export type Sessions = z.infer<typeof SessionsSchema>

export const CreateGUISessionAccessDetailsResultSchema = z.object({
  resourceName: z
    .intersection(ResourceNameSchema, z.any().meta({ description: 'The resource name.' }))
    .exactOptional(),
  status: z
    .intersection(StatusSchema, z.any().meta({ description: 'The status of the operation.' }))
    .exactOptional(),
  percentageComplete: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The percentage of completion for the operation.' }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(StringSchema, z.any().meta({ description: 'The reason the operation failed.' }))
    .exactOptional(),
  sessions: z
    .intersection(
      SessionsSchema,
      z
        .any()
        .meta({ description: 'Returns information about the specified NICE DCV GUI session.' }),
    )
    .exactOptional(),
})

export type CreateGUISessionAccessDetailsResult = z.infer<
  typeof CreateGUISessionAccessDetailsResultSchema
>

export const CreateGUISessionAccessDetailsRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The resource name.' }),
  ),
})

export type CreateGUISessionAccessDetailsRequest = z.infer<
  typeof CreateGUISessionAccessDetailsRequestSchema
>

export const CreateInstanceSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateInstanceSnapshotResult = z.infer<typeof CreateInstanceSnapshotResultSchema>

export const CreateInstanceSnapshotRequestSchema = z.object({
  instanceSnapshotName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name for your new snapshot.' }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The Lightsail instance on which to base your snapshot.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateInstanceSnapshotRequest = z.infer<typeof CreateInstanceSnapshotRequestSchema>

export const CreateInstancesResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateInstancesResult = z.infer<typeof CreateInstancesResultSchema>

export const CreateInstancesRequestSchema = z.object({
  instanceNames: z.intersection(
    StringListSchema,
    z
      .any()
      .meta({
        description:
          'The names to use for your new Lightsail instances. Separate multiple values using quotation marks and commas, for example: <code>["MyFirstInstance","MySecondInstance"]</code> ',
      }),
  ),
  availabilityZone: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Availability Zone in which to create your instance. Use the following format: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      }),
  ),
  customImageName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Deprecated) The name for your custom image.</p> <note> <p>In releases prior to June 12, 2017, this parameter was ignored by the API. It is now deprecated.</p> </note>',
          deprecated: true,
        }),
    )
    .exactOptional(),
  blueprintId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID for a virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>). Use the <code>get blueprints</code> operation to return a list of available images (or <i>blueprints</i>).</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
      }),
  ),
  bundleId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      }),
  ),
  userData: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  keyPairName: z
    .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of your key pair.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
  addOns: z
    .intersection(
      AddOnRequestListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects representing the add-ons to enable for the new instance.',
        }),
    )
    .exactOptional(),
  ipAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateInstancesRequest = z.infer<typeof CreateInstancesRequestSchema>

export const CreateInstancesFromSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateInstancesFromSnapshotResult = z.infer<
  typeof CreateInstancesFromSnapshotResultSchema
>

export const DiskMapSchema = z
  .object({
    originalDiskPath: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The original disk path exposed to the instance (for example, <code>/dev/sdh</code>).',
          }),
      )
      .exactOptional(),
    newDiskName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The new disk name (e.g., <code>my-new-disk</code>).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a block storage disk mapping.' })

export type DiskMap = z.infer<typeof DiskMapSchema>

export const DiskMapListSchema = z.array(DiskMapSchema)

export type DiskMapList = z.infer<typeof DiskMapListSchema>

export const AttachedDiskMapSchema = z.record(z.string(), DiskMapListSchema)

export type AttachedDiskMap = z.infer<typeof AttachedDiskMapSchema>

export const CreateInstancesFromSnapshotRequestSchema = z.object({
  instanceNames: z.intersection(
    StringListSchema,
    z.any().meta({ description: 'The names for your new instances.' }),
  ),
  attachedDiskMapping: z
    .intersection(
      AttachedDiskMapSchema,
      z
        .any()
        .meta({ description: 'An object containing information about one or more disk mappings.' }),
    )
    .exactOptional(),
  availabilityZone: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Availability Zone where you want to create your instances. Use the following formatting: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      }),
  ),
  instanceSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the instance snapshot on which you are basing your new instances. Use the get instance snapshots operation to return information about your existing snapshots.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source instance name</code> parameter. The <code>instance snapshot name</code> and <code>source instance name</code> parameters are mutually exclusive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  bundleId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      }),
  ),
  userData: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>You can create a launch script that configures a server with additional user data. For example, <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  keyPairName: z
    .intersection(ResourceNameSchema, z.any().meta({ description: 'The name for your key pair.' }))
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
  addOns: z
    .intersection(
      AddOnRequestListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects representing the add-ons to enable for the new instance.',
        }),
    )
    .exactOptional(),
  ipAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
    )
    .exactOptional(),
  sourceInstanceName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the source instance from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>instance snapshot name</code> parameter. The <code>source instance name</code> and <code>instance snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  restoreDate: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date of the automatic snapshot to use for the new instance. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  useLatestRestorableAutoSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateInstancesFromSnapshotRequest = z.infer<
  typeof CreateInstancesFromSnapshotRequestSchema
>

export const Base64Schema = z.string()

export type Base64 = z.infer<typeof Base64Schema>

export const KeyPairSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The friendly name of the SSH key pair.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the key pair (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:KeyPair/05859e3d-331d-48ba-9034-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the key pair was created (e.g., <code>1479816991.349</code>).',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'The region name and Availability Zone where the key pair was created.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type (usually <code>KeyPair</code>).' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    fingerprint: z
      .intersection(
        Base64Schema,
        z.any().meta({ description: 'The RSA fingerprint of the key pair.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an SSH key pair.' })

export type KeyPair = z.infer<typeof KeyPairSchema>

export const CreateKeyPairResultSchema = z.object({
  keyPair: z
    .intersection(
      KeyPairSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about the new key pair you just created.',
        }),
    )
    .exactOptional(),
  publicKeyBase64: z
    .intersection(
      Base64Schema,
      z
        .any()
        .meta({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
    )
    .exactOptional(),
  privateKeyBase64: z
    .intersection(Base64Schema, z.any().meta({ description: 'A base64-encoded RSA private key.' }))
    .exactOptional(),
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateKeyPairResult = z.infer<typeof CreateKeyPairResultSchema>

export const CreateKeyPairRequestSchema = z.object({
  keyPairName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name for your new key pair.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateKeyPairRequest = z.infer<typeof CreateKeyPairRequestSchema>

export const CreateLoadBalancerResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateLoadBalancerResult = z.infer<typeof CreateLoadBalancerResultSchema>

export const DomainNameListSchema = z.array(DomainNameSchema)

export type DomainNameList = z.infer<typeof DomainNameListSchema>

export const CreateLoadBalancerRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your load balancer.' }),
  ),
  instancePort: z.intersection(
    PortSchema,
    z.any().meta({ description: "The instance port where you're creating your load balancer." }),
  ),
  healthCheckPath: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path you provided to perform the load balancer health check. If you didn\'t specify a health check path, Lightsail uses the root path of your website (e.g., <code>"/"</code>).</p> <p>You may want to specify a custom health check path other than the root of your application if your home page loads slowly or has a lot of media or scripting on it.</p>',
        }),
    )
    .exactOptional(),
  certificateName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the SSL/TLS certificate.</p> <p>If you specify <code>certificateName</code>, then <code>certificateDomainName</code> is required (and vice-versa).</p>',
        }),
    )
    .exactOptional(),
  certificateDomainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domain name with which your certificate is associated (e.g., <code>example.com</code>).</p> <p>If you specify <code>certificateDomainName</code>, then <code>certificateName</code> is required (and vice-versa).</p>',
        }),
    )
    .exactOptional(),
  certificateAlternativeNames: z
    .intersection(
      DomainNameListSchema,
      z
        .any()
        .meta({
          description:
            'The optional alternative domains and subdomains to use with your SSL/TLS certificate (e.g., <code>www.example.com</code>, <code>example.com</code>, <code>m.example.com</code>, <code>blog.example.com</code>).',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
  ipAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IP address type for the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
    )
    .exactOptional(),
  tlsPolicyName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the TLS policy to apply to the load balancer.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> <p>For more information about load balancer TLS policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateLoadBalancerRequest = z.infer<typeof CreateLoadBalancerRequestSchema>

export const CreateLoadBalancerTlsCertificateResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateLoadBalancerTlsCertificateResult = z.infer<
  typeof CreateLoadBalancerTlsCertificateResultSchema
>

export const CreateLoadBalancerTlsCertificateRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The load balancer name where you want to create the SSL/TLS certificate.',
      }),
  ),
  certificateName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The SSL/TLS certificate name.</p> <p>You can have up to 10 certificates in your account at one time. Each Lightsail load balancer can have up to 2 certificates associated with it at one time. There is also an overall limit to the number of certificates that can be issue in a 365-day period. For more information, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Limits</a>.</p>',
      }),
  ),
  certificateDomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'The domain name (e.g., <code>example.com</code>) for your SSL/TLS certificate.',
      }),
  ),
  certificateAlternativeNames: z
    .intersection(
      DomainNameListSchema,
      z
        .any()
        .meta({
          description:
            'An array of strings listing alternative domains and subdomains for your SSL/TLS certificate. Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in addition to the 1 primary domain). We do not support wildcards (e.g., <code>*.example.com</code>).',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateLoadBalancerTlsCertificateRequest = z.infer<
  typeof CreateLoadBalancerTlsCertificateRequestSchema
>

export const CreateRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseResult = z.infer<typeof CreateRelationalDatabaseResultSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveString = z.infer<typeof SensitiveStringSchema>

export const CreateRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
  ),
  availabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        }),
    )
    .exactOptional(),
  relationalDatabaseBlueprintId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The blueprint ID for your new database. A blueprint describes the major engine version of a database.</p> <p>You can get a list of database blueprints IDs by using the <code>get relational database blueprints</code> operation.</p>',
      }),
  ),
  relationalDatabaseBundleId: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p>',
      }),
  ),
  masterDatabaseName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, no database is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in MySQL, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, and <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, a database named <code>postgres</code> is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in PostgreSQL, see the SQL Key Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      }),
  ),
  masterUsername: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the master user.</p> <p> <b>MySQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for MySQL.</p> </li> <li> <p>Must be 1 to 16 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, or <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for PostgreSQL.</p> </li> <li> <p>Must be 1 to 63 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      }),
  ),
  masterUserPassword: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        }),
    )
    .exactOptional(),
  preferredBackupWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The daily time range during which automated backups are created for your new database if automated backups are enabled.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. For more information about the preferred backup window time blocks for each region, see the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Working With Backups</a> guide in the Amazon Relational Database Service documentation.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  preferredMaintenanceWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The weekly time range during which system maintenance can occur on your new database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  publiclyAccessible: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseRequest = z.infer<typeof CreateRelationalDatabaseRequestSchema>

export const CreateRelationalDatabaseFromSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseFromSnapshotResult = z.infer<
  typeof CreateRelationalDatabaseFromSnapshotResultSchema
>

export const CreateRelationalDatabaseFromSnapshotRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
  ),
  availabilityZone: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        }),
    )
    .exactOptional(),
  publiclyAccessible: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
    )
    .exactOptional(),
  relationalDatabaseSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the database snapshot from which to create your new database.',
        }),
    )
    .exactOptional(),
  relationalDatabaseBundleId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p> <p>When creating a new database from a snapshot, you cannot choose a bundle that is smaller than the bundle of the source database.</p>',
        }),
    )
    .exactOptional(),
  sourceRelationalDatabaseName: z
    .intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the source database.' }),
    )
    .exactOptional(),
  restoreTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The date and time to restore your database from.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the database.</p> </li> <li> <p>Cannot be specified if the <code>use latest restorable time</code> parameter is <code>true</code>.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the restore time.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  useLatestRestorableTime: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether your database is restored from the latest backup time. A value of <code>true</code> restores from the latest backup time. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>restore time</code> parameter is provided.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseFromSnapshotRequest = z.infer<
  typeof CreateRelationalDatabaseFromSnapshotRequestSchema
>

export const CreateRelationalDatabaseSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseSnapshotResult = z.infer<
  typeof CreateRelationalDatabaseSnapshotResultSchema
>

export const CreateRelationalDatabaseSnapshotRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the database on which to base your new snapshot.' }),
  ),
  relationalDatabaseSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for your new database snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateRelationalDatabaseSnapshotRequest = z.infer<
  typeof CreateRelationalDatabaseSnapshotRequestSchema
>

export const DeleteAlarmResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteAlarmResult = z.infer<typeof DeleteAlarmResultSchema>

export const DeleteAlarmRequestSchema = z.object({
  alarmName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the alarm to delete.' }),
  ),
})

export type DeleteAlarmRequest = z.infer<typeof DeleteAlarmRequestSchema>

export const DeleteAutoSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteAutoSnapshotResult = z.infer<typeof DeleteAutoSnapshotResultSchema>

export const AutoSnapshotDateSchema = z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)

export type AutoSnapshotDate = z.infer<typeof AutoSnapshotDateSchema>

export const DeleteAutoSnapshotRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the source instance or disk from which to delete the automatic snapshot.',
      }),
  ),
  date: z.intersection(
    AutoSnapshotDateSchema,
    z
      .any()
      .meta({
        description:
          'The date of the automatic snapshot to delete in <code>YYYY-MM-DD</code> format. Use the <code>get auto snapshots</code> operation to get the available automatic snapshots for a resource.',
      }),
  ),
})

export type DeleteAutoSnapshotRequest = z.infer<typeof DeleteAutoSnapshotRequestSchema>

export const DeleteBucketResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteBucketResult = z.infer<typeof DeleteBucketResultSchema>

export const DeleteBucketRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the bucket to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html">GetBuckets</a> action to get a list of bucket names that you can specify.</p>',
      }),
  ),
  forceDelete: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean value that indicates whether to force delete the bucket.</p> <p>You must force delete the bucket if it has one of the following conditions:</p> <ul> <li> <p>The bucket is the origin of a distribution.</p> </li> <li> <p>The bucket has instances that were granted access to it using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.</p> </li> <li> <p>The bucket has objects.</p> </li> <li> <p>The bucket has access keys.</p> </li> </ul> <important> <p>Force deleting a bucket might impact other resources that rely on the bucket, such as instances, distributions, or software that use the issued access keys.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type DeleteBucketRequest = z.infer<typeof DeleteBucketRequestSchema>

export const DeleteBucketAccessKeyResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteBucketAccessKeyResult = z.infer<typeof DeleteBucketAccessKeyResultSchema>

export const DeleteBucketAccessKeyRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z.any().meta({ description: 'The name of the bucket that the access key belongs to.' }),
  ),
  accessKeyId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the access key to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html">GetBucketAccessKeys</a> action to get a list of access key IDs that you can specify.</p>',
      }),
  ),
})

export type DeleteBucketAccessKeyRequest = z.infer<typeof DeleteBucketAccessKeyRequestSchema>

export const DeleteCertificateResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteCertificateResult = z.infer<typeof DeleteCertificateResultSchema>

export const DeleteCertificateRequestSchema = z.object({
  certificateName: z.intersection(
    CertificateNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the certificate to delete.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p>',
      }),
  ),
})

export type DeleteCertificateRequest = z.infer<typeof DeleteCertificateRequestSchema>

export const DeleteContactMethodResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteContactMethodResult = z.infer<typeof DeleteContactMethodResultSchema>

export const DeleteContactMethodRequestSchema = z.object({
  protocol: z.intersection(
    ContactProtocolSchema,
    z
      .any()
      .meta({
        description:
          '<p>The protocol that will be deleted, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <note> <p>To delete an <code>Email</code> and an <code>SMS</code> contact method if you added both, you must run separate <code>DeleteContactMethod</code> actions to delete each protocol.</p> </note>',
      }),
  ),
})

export type DeleteContactMethodRequest = z.infer<typeof DeleteContactMethodRequestSchema>

export const DeleteContainerImageResultSchema = z.object({})

export type DeleteContainerImageResult = z.infer<typeof DeleteContainerImageResultSchema>

export const DeleteContainerImageRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the container service for which to delete a registered container image.',
      }),
  ),
  image: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the container image to delete from the container service.</p> <p>Use the <code>GetContainerImages</code> action to get the name of the container images that are registered to a container service.</p> <note> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, <code>:container-service-1.mystaticwebsite.1</code>. Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p> </note>",
      }),
  ),
})

export type DeleteContainerImageRequest = z.infer<typeof DeleteContainerImageRequestSchema>

export const DeleteContainerServiceResultSchema = z.object({})

export type DeleteContainerServiceResult = z.infer<typeof DeleteContainerServiceResultSchema>

export const DeleteContainerServiceRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z.any().meta({ description: 'The name of the container service to delete.' }),
  ),
})

export type DeleteContainerServiceRequest = z.infer<typeof DeleteContainerServiceRequestSchema>

export const DeleteDiskResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteDiskResult = z.infer<typeof DeleteDiskResultSchema>

export const DeleteDiskRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The unique name of the disk you want to delete (e.g., <code>my-disk</code>).',
      }),
  ),
  forceDeleteAddOns: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'A Boolean value to indicate whether to delete all add-ons for the disk.',
        }),
    )
    .exactOptional(),
})

export type DeleteDiskRequest = z.infer<typeof DeleteDiskRequestSchema>

export const DeleteDiskSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteDiskSnapshotResult = z.infer<typeof DeleteDiskSnapshotResultSchema>

export const DeleteDiskSnapshotRequestSchema = z.object({
  diskSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the disk snapshot you want to delete (e.g., <code>my-disk-snapshot</code>).',
      }),
  ),
})

export type DeleteDiskSnapshotRequest = z.infer<typeof DeleteDiskSnapshotRequestSchema>

export const DeleteDistributionResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteDistributionResult = z.infer<typeof DeleteDistributionResultSchema>

export const DeleteDistributionRequestSchema = z.object({
  distributionName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the distribution to delete.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
    )
    .exactOptional(),
})

export type DeleteDistributionRequest = z.infer<typeof DeleteDistributionRequestSchema>

export const DeleteDomainResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteDomainResult = z.infer<typeof DeleteDomainResultSchema>

export const DeleteDomainRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The specific domain name to delete.' }),
  ),
})

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DeleteDomainEntryResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteDomainEntryResult = z.infer<typeof DeleteDomainEntryResultSchema>

export const DeleteDomainEntryRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain entry to delete.' }),
  ),
  domainEntry: z.intersection(
    DomainEntrySchema,
    z
      .any()
      .meta({
        description:
          'An array of key-value pairs containing information about your domain entries.',
      }),
  ),
})

export type DeleteDomainEntryRequest = z.infer<typeof DeleteDomainEntryRequestSchema>

export const DeleteInstanceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteInstanceResult = z.infer<typeof DeleteInstanceResultSchema>

export const DeleteInstanceRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance to delete.' }),
  ),
  forceDeleteAddOns: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value to indicate whether to delete all add-ons for the instance.',
        }),
    )
    .exactOptional(),
})

export type DeleteInstanceRequest = z.infer<typeof DeleteInstanceRequestSchema>

export const DeleteInstanceSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteInstanceSnapshotResult = z.infer<typeof DeleteInstanceSnapshotResultSchema>

export const DeleteInstanceSnapshotRequestSchema = z.object({
  instanceSnapshotName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the snapshot to delete.' }),
  ),
})

export type DeleteInstanceSnapshotRequest = z.infer<typeof DeleteInstanceSnapshotRequestSchema>

export const DeleteKeyPairResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteKeyPairResult = z.infer<typeof DeleteKeyPairResultSchema>

export const DeleteKeyPairRequestSchema = z.object({
  keyPairName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the key pair to delete.' }),
  ),
  expectedFingerprint: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The RSA fingerprint of the Lightsail default key pair to delete.</p> <note> <p>The <code>expectedFingerprint</code> parameter is required only when specifying to delete a Lightsail default key pair.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type DeleteKeyPairRequest = z.infer<typeof DeleteKeyPairRequestSchema>

export const DeleteKnownHostKeysResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteKnownHostKeysResult = z.infer<typeof DeleteKnownHostKeysResultSchema>

export const DeleteKnownHostKeysRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the instance for which you want to reset the host key or certificate.',
      }),
  ),
})

export type DeleteKnownHostKeysRequest = z.infer<typeof DeleteKnownHostKeysRequestSchema>

export const DeleteLoadBalancerResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteLoadBalancerResult = z.infer<typeof DeleteLoadBalancerResultSchema>

export const DeleteLoadBalancerRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the load balancer you want to delete.' }),
  ),
})

export type DeleteLoadBalancerRequest = z.infer<typeof DeleteLoadBalancerRequestSchema>

export const DeleteLoadBalancerTlsCertificateResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteLoadBalancerTlsCertificateResult = z.infer<
  typeof DeleteLoadBalancerTlsCertificateResultSchema
>

export const DeleteLoadBalancerTlsCertificateRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The load balancer name.' }),
  ),
  certificateName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The SSL/TLS certificate name.' }),
  ),
  force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, forces the deletion of an SSL/TLS certificate.</p> <p>There can be two certificates associated with a Lightsail load balancer: the primary and the backup. The <code>force</code> parameter is required when the primary SSL/TLS certificate is in use by an instance attached to the load balancer.</p>',
        }),
    )
    .exactOptional(),
})

export type DeleteLoadBalancerTlsCertificateRequest = z.infer<
  typeof DeleteLoadBalancerTlsCertificateRequestSchema
>

export const DeleteRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteRelationalDatabaseResult = z.infer<typeof DeleteRelationalDatabaseResultSchema>

export const DeleteRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the database that you are deleting.' }),
  ),
  skipFinalSnapshot: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether a final database snapshot is created before your database is deleted. If <code>true</code> is specified, no database snapshot is created. If <code>false</code> is specified, a database snapshot is created before your database is deleted.</p> <p>You must specify the <code>final relational database snapshot name</code> parameter if the <code>skip final snapshot</code> parameter is <code>false</code>.</p> <p>Default: <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  finalRelationalDatabaseSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the database snapshot created if <code>skip final snapshot</code> is <code>false</code>, which is the default value for that parameter.</p> <note> <p>Specifying this parameter and also specifying the <code>skip final snapshot</code> parameter to <code>true</code> results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteRelationalDatabaseRequest = z.infer<typeof DeleteRelationalDatabaseRequestSchema>

export const DeleteRelationalDatabaseSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DeleteRelationalDatabaseSnapshotResult = z.infer<
  typeof DeleteRelationalDatabaseSnapshotResultSchema
>

export const DeleteRelationalDatabaseSnapshotRequestSchema = z.object({
  relationalDatabaseSnapshotName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the database snapshot that you are deleting.' }),
  ),
})

export type DeleteRelationalDatabaseSnapshotRequest = z.infer<
  typeof DeleteRelationalDatabaseSnapshotRequestSchema
>

export const DetachCertificateFromDistributionResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DetachCertificateFromDistributionResult = z.infer<
  typeof DetachCertificateFromDistributionResultSchema
>

export const DetachCertificateFromDistributionRequestSchema = z.object({
  distributionName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the distribution from which to detach the certificate.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
  ),
})

export type DetachCertificateFromDistributionRequest = z.infer<
  typeof DetachCertificateFromDistributionRequestSchema
>

export const DetachDiskResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DetachDiskResult = z.infer<typeof DetachDiskResultSchema>

export const DetachDiskRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The unique name of the disk you want to detach from your instance (e.g., <code>my-disk</code>).',
      }),
  ),
})

export type DetachDiskRequest = z.infer<typeof DetachDiskRequestSchema>

export const DetachInstancesFromLoadBalancerResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DetachInstancesFromLoadBalancerResult = z.infer<
  typeof DetachInstancesFromLoadBalancerResultSchema
>

export const DetachInstancesFromLoadBalancerRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the Lightsail load balancer.' }),
  ),
  instanceNames: z.intersection(
    ResourceNameListSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings containing the names of the instances you want to detach from the load balancer.',
      }),
  ),
})

export type DetachInstancesFromLoadBalancerRequest = z.infer<
  typeof DetachInstancesFromLoadBalancerRequestSchema
>

export const DetachStaticIpResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DetachStaticIpResult = z.infer<typeof DetachStaticIpResultSchema>

export const DetachStaticIpRequestSchema = z.object({
  staticIpName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the static IP to detach from the instance.' }),
  ),
})

export type DetachStaticIpRequest = z.infer<typeof DetachStaticIpRequestSchema>

export const DisableAddOnResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type DisableAddOnResult = z.infer<typeof DisableAddOnResultSchema>

export const DisableAddOnRequestSchema = z.object({
  addOnType: z.intersection(
    AddOnTypeSchema,
    z.any().meta({ description: 'The add-on type to disable.' }),
  ),
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the source resource for which to disable the add-on.' }),
  ),
})

export type DisableAddOnRequest = z.infer<typeof DisableAddOnRequestSchema>

export const DownloadDefaultKeyPairResultSchema = z.object({
  publicKeyBase64: z
    .intersection(
      Base64Schema,
      z
        .any()
        .meta({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
    )
    .exactOptional(),
  privateKeyBase64: z
    .intersection(Base64Schema, z.any().meta({ description: 'A base64-encoded RSA private key.' }))
    .exactOptional(),
  createdAt: z
    .intersection(
      IsoDateSchema,
      z.any().meta({ description: 'The timestamp when the default key pair was created.' }),
    )
    .exactOptional(),
})

export type DownloadDefaultKeyPairResult = z.infer<typeof DownloadDefaultKeyPairResultSchema>

export const DownloadDefaultKeyPairRequestSchema = z.object({})

export type DownloadDefaultKeyPairRequest = z.infer<typeof DownloadDefaultKeyPairRequestSchema>

export const EnableAddOnResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type EnableAddOnResult = z.infer<typeof EnableAddOnResultSchema>

export const EnableAddOnRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the source resource for which to enable or modify the add-on.',
      }),
  ),
  addOnRequest: z.intersection(
    AddOnRequestSchema,
    z
      .any()
      .meta({ description: 'An array of strings representing the add-on to enable or modify.' }),
  ),
})

export type EnableAddOnRequest = z.infer<typeof EnableAddOnRequestSchema>

export const ExportSnapshotResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type ExportSnapshotResult = z.infer<typeof ExportSnapshotResultSchema>

export const ExportSnapshotRequestSchema = z.object({
  sourceSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the instance or disk snapshot to be exported to Amazon EC2.',
      }),
  ),
})

export type ExportSnapshotRequest = z.infer<typeof ExportSnapshotRequestSchema>

export const GetActiveNamesResultSchema = z.object({
  activeNames: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description: 'The list of active names returned by the get active names request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetActiveNames</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetActiveNamesResult = z.infer<typeof GetActiveNamesResultSchema>

export const GetActiveNamesRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetActiveNames</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetActiveNamesRequest = z.infer<typeof GetActiveNamesRequestSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)\/([a-zA-Z0-9-]+)$/)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const MonitoredResourceInfoSchema = z
  .object({
    arn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the resource being monitored.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the Lightsail resource being monitored.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Lightsail resource type of the resource being monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes resource being monitored by an alarm.</p> <p>An alarm is a way to monitor your Amazon Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  })

export type MonitoredResourceInfo = z.infer<typeof MonitoredResourceInfoSchema>

export const ComparisonOperatorSchema = z.enum([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const MetricPeriodSchema = z.int().min(60).max(86400)

export type MetricPeriod = z.infer<typeof MetricPeriodSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const TreatMissingDataSchema = z.enum(['breaching', 'notBreaching', 'ignore', 'missing'])

export type TreatMissingData = z.infer<typeof TreatMissingDataSchema>

export const MetricStatisticSchema = z.enum(['Minimum', 'Maximum', 'Sum', 'Average', 'SampleCount'])

export type MetricStatistic = z.infer<typeof MetricStatisticSchema>

export const MetricNameSchema = z.enum([
  'CPUUtilization',
  'NetworkIn',
  'NetworkOut',
  'StatusCheckFailed',
  'StatusCheckFailed_Instance',
  'StatusCheckFailed_System',
  'ClientTLSNegotiationErrorCount',
  'HealthyHostCount',
  'UnhealthyHostCount',
  'HTTPCode_LB_4XX_Count',
  'HTTPCode_LB_5XX_Count',
  'HTTPCode_Instance_2XX_Count',
  'HTTPCode_Instance_3XX_Count',
  'HTTPCode_Instance_4XX_Count',
  'HTTPCode_Instance_5XX_Count',
  'InstanceResponseTime',
  'RejectedConnectionCount',
  'RequestCount',
  'DatabaseConnections',
  'DiskQueueDepth',
  'FreeStorageSpace',
  'NetworkReceiveThroughput',
  'NetworkTransmitThroughput',
  'BurstCapacityTime',
  'BurstCapacityPercentage',
])

export type MetricName = z.infer<typeof MetricNameSchema>

export const AlarmStateSchema = z.enum(['OK', 'ALARM', 'INSUFFICIENT_DATA'])

export type AlarmState = z.infer<typeof AlarmStateSchema>

export const MetricUnitSchema = z.enum([
  'Seconds',
  'Microseconds',
  'Milliseconds',
  'Bytes',
  'Kilobytes',
  'Megabytes',
  'Gigabytes',
  'Terabytes',
  'Bits',
  'Kilobits',
  'Megabits',
  'Gigabits',
  'Terabits',
  'Percent',
  'Count',
  'Bytes/Second',
  'Kilobytes/Second',
  'Megabytes/Second',
  'Gigabytes/Second',
  'Terabytes/Second',
  'Bits/Second',
  'Kilobits/Second',
  'Megabits/Second',
  'Gigabits/Second',
  'Terabits/Second',
  'Count/Second',
  'None',
])

export type MetricUnit = z.infer<typeof MetricUnitSchema>

export const ContactProtocolsListSchema = z.array(ContactProtocolSchema)

export type ContactProtocolsList = z.infer<typeof ContactProtocolsListSchema>

export const NotificationTriggerListSchema = z.array(AlarmStateSchema)

export type NotificationTriggerList = z.infer<typeof NotificationTriggerListSchema>

export const AlarmSchema = z
  .object({
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the alarm.' }))
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the alarm was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'An object that lists information about the location of the alarm.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The Lightsail resource type (e.g., <code>Alarm</code>).' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail alarm. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    monitoredResourceInfo: z
      .intersection(
        MonitoredResourceInfoSchema,
        z
          .any()
          .meta({
            description:
              'An object that lists information about the resource monitored by the alarm.',
          }),
      )
      .exactOptional(),
    comparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              'The arithmetic operation used when comparing the specified statistic and threshold.',
          }),
      )
      .exactOptional(),
    evaluationPeriods: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of periods over which data is compared to the specified threshold.',
          }),
      )
      .exactOptional(),
    period: z
      .intersection(
        MetricPeriodSchema,
        z
          .any()
          .meta({ description: 'The period, in seconds, over which the statistic is applied.' }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({ description: 'The value against which the specified statistic is compared.' }),
      )
      .exactOptional(),
    datapointsToAlarm: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of data points that must not within the specified threshold to trigger the alarm.',
          }),
      )
      .exactOptional(),
    treatMissingData: z
      .intersection(
        TreatMissingDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how the alarm handles missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    statistic: z
      .intersection(
        MetricStatisticSchema,
        z
          .any()
          .meta({
            description:
              '<p>The statistic for the metric associated with the alarm.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    metricName: z
      .intersection(
        MetricNameSchema,
        z.any().meta({ description: 'The name of the metric associated with the alarm.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        AlarmStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the alarm.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        MetricUnitSchema,
        z.any().meta({ description: 'The unit of the metric associated with the alarm.' }),
      )
      .exactOptional(),
    contactProtocols: z
      .intersection(
        ContactProtocolsListSchema,
        z
          .any()
          .meta({
            description:
              'The contact protocols for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.',
          }),
      )
      .exactOptional(),
    notificationTriggers: z
      .intersection(
        NotificationTriggerListSchema,
        z.any().meta({ description: 'The alarm states that trigger a notification.' }),
      )
      .exactOptional(),
    notificationEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the alarm is enabled.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an alarm.</p> <p>An alarm is a way to monitor your Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  })

export type Alarm = z.infer<typeof AlarmSchema>

export const AlarmsListSchema = z.array(AlarmSchema)

export type AlarmsList = z.infer<typeof AlarmsListSchema>

export const GetAlarmsResultSchema = z.object({
  alarms: z
    .intersection(
      AlarmsListSchema,
      z.any().meta({ description: 'An array of objects that describe the alarms.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetAlarms</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetAlarmsResult = z.infer<typeof GetAlarmsResultSchema>

export const GetAlarmsRequestSchema = z.object({
  alarmName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the alarm.</p> <p>Specify an alarm name to return information about a specific alarm.</p>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetAlarms</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  monitoredResourceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the Lightsail resource being monitored by the alarm.</p> <p>Specify a monitored resource name to return information about all alarms for a specific resource.</p>',
        }),
    )
    .exactOptional(),
})

export type GetAlarmsRequest = z.infer<typeof GetAlarmsRequestSchema>

export const AutoSnapshotStatusSchema = z.enum(['Success', 'Failed', 'InProgress', 'NotFound'])

export type AutoSnapshotStatus = z.infer<typeof AutoSnapshotStatusSchema>

export const AttachedDiskSchema = z
  .object({
    path: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path of the disk (e.g., <code>/dev/xvdf</code>).' }),
      )
      .exactOptional(),
    sizeInGb: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The size of the disk in GB.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a block storage disk that is attached to an instance, and is included in an automatic snapshot.',
  })

export type AttachedDisk = z.infer<typeof AttachedDiskSchema>

export const AttachedDiskListSchema = z.array(AttachedDiskSchema)

export type AttachedDiskList = z.infer<typeof AttachedDiskListSchema>

export const AutoSnapshotDetailsSchema = z
  .object({
    date: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The date of the automatic snapshot in <code>YYYY-MM-DD</code> format.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the automatic snapshot was created.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AutoSnapshotStatusSchema,
        z.any().meta({ description: 'The status of the automatic snapshot.' }),
      )
      .exactOptional(),
    fromAttachedDisks: z
      .intersection(
        AttachedDiskListSchema,
        z
          .any()
          .meta({
            description:
              'An array of objects that describe the block storage disks attached to the instance when the automatic snapshot was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an automatic snapshot.' })

export type AutoSnapshotDetails = z.infer<typeof AutoSnapshotDetailsSchema>

export const AutoSnapshotDetailsListSchema = z.array(AutoSnapshotDetailsSchema)

export type AutoSnapshotDetailsList = z.infer<typeof AutoSnapshotDetailsListSchema>

export const GetAutoSnapshotsResultSchema = z.object({
  resourceName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the source instance or disk for the automatic snapshots.',
        }),
    )
    .exactOptional(),
  resourceType: z
    .intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description: 'The resource type (e.g., <code>Instance</code> or <code>Disk</code>).',
        }),
    )
    .exactOptional(),
  autoSnapshots: z
    .intersection(
      AutoSnapshotDetailsListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the automatic snapshots that are available for the specified source instance or disk.',
        }),
    )
    .exactOptional(),
})

export type GetAutoSnapshotsResult = z.infer<typeof GetAutoSnapshotsResultSchema>

export const GetAutoSnapshotsRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the source instance or disk from which to get automatic snapshot information.',
      }),
  ),
})

export type GetAutoSnapshotsRequest = z.infer<typeof GetAutoSnapshotsRequestSchema>

export const BlueprintTypeSchema = z.enum(['os', 'app'])

export type BlueprintType = z.infer<typeof BlueprintTypeSchema>

export const InstancePlatformSchema = z.enum(['LINUX_UNIX', 'WINDOWS'])

export type InstancePlatform = z.infer<typeof InstancePlatformSchema>

export const AppCategorySchema = z.literal('LfR')

export type AppCategory = z.infer<typeof AppCategorySchema>

export const BlueprintSchema = z
  .object({
    blueprintId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The ID for the virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>).',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
          }),
      )
      .exactOptional(),
    group: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The group name of the blueprint (e.g., <code>amazon-linux</code>).',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        BlueprintTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of the blueprint (e.g., <code>os</code> or <code>app</code>).',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the blueprint.' }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the blueprint is active. Inactive blueprints are listed to support customers with existing instances but are not necessarily available for launch of new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.',
          }),
      )
      .exactOptional(),
    minPower: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The minimum bundle power required to run this blueprint. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500. <code>0</code> indicates that the blueprint runs on all instance sizes. ',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The version number of the operating system, application, or stack (e.g., <code>2016.03.0</code>).',
          }),
      )
      .exactOptional(),
    versionCode: z
      .intersection(StringSchema, z.any().meta({ description: 'The version code.' }))
      .exactOptional(),
    productUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The product URL to learn more about the image or blueprint.' }),
      )
      .exactOptional(),
    licenseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The end-user license agreement URL for the image or blueprint.' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        InstancePlatformSchema,
        z
          .any()
          .meta({
            description:
              'The operating system platform (either Linux/Unix-based or Windows Server-based) of the blueprint.',
          }),
      )
      .exactOptional(),
    appCategory: z
      .intersection(
        AppCategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>Virtual computer blueprints that are supported by Lightsail for Research.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a blueprint (a virtual private server image).' })

export type Blueprint = z.infer<typeof BlueprintSchema>

export const BlueprintListSchema = z.array(BlueprintSchema)

export type BlueprintList = z.infer<typeof BlueprintListSchema>

export const GetBlueprintsResultSchema = z.object({
  blueprints: z
    .intersection(
      BlueprintListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs that contains information about the available blueprints.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetBlueprintsResult = z.infer<typeof GetBlueprintsResultSchema>

export const GetBlueprintsRequestSchema = z.object({
  includeInactive: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) blueprints in the response of your request.',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  appCategory: z
    .intersection(
      AppCategorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Returns a list of blueprints that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research blueprints.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type GetBlueprintsRequest = z.infer<typeof GetBlueprintsRequestSchema>

export const AccessKeyListSchema = z.array(AccessKeySchema)

export type AccessKeyList = z.infer<typeof AccessKeyListSchema>

export const GetBucketAccessKeysResultSchema = z.object({
  accessKeys: z
    .intersection(
      AccessKeyListSchema,
      z
        .any()
        .meta({
          description: 'An object that describes the access keys for the specified bucket.',
        }),
    )
    .exactOptional(),
})

export type GetBucketAccessKeysResult = z.infer<typeof GetBucketAccessKeysResultSchema>

export const GetBucketAccessKeysRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z.any().meta({ description: 'The name of the bucket for which to return access keys.' }),
  ),
})

export type GetBucketAccessKeysRequest = z.infer<typeof GetBucketAccessKeysRequestSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const BucketBundleSchema = z
  .object({
    bundleId: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the bundle.' }))
      .exactOptional(),
    name: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The name of the bundle.' }))
      .exactOptional(),
    price: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The monthly price of the bundle, in US dollars.' }),
      )
      .exactOptional(),
    storagePerMonthInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The storage size of the bundle, in GB.' }),
      )
      .exactOptional(),
    transferPerMonthInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The monthly network transfer quota of the bundle.' }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the bundle is active. Use for a new or existing bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the specifications of a bundle that can be applied to an Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p>',
  })

export type BucketBundle = z.infer<typeof BucketBundleSchema>

export const BucketBundleListSchema = z.array(BucketBundleSchema)

export type BucketBundleList = z.infer<typeof BucketBundleListSchema>

export const GetBucketBundlesResultSchema = z.object({
  bundles: z
    .intersection(
      BucketBundleListSchema,
      z.any().meta({ description: 'An object that describes bucket bundles.' }),
    )
    .exactOptional(),
})

export type GetBucketBundlesResult = z.infer<typeof GetBucketBundlesResultSchema>

export const GetBucketBundlesRequestSchema = z.object({
  includeInactive: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
    )
    .exactOptional(),
})

export type GetBucketBundlesRequest = z.infer<typeof GetBucketBundlesRequestSchema>

export const BucketMetricNameSchema = z.enum(['BucketSizeBytes', 'NumberOfObjects'])

export type BucketMetricName = z.infer<typeof BucketMetricNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const MetricDatapointSchema = z
  .object({
    average: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The average.' }))
      .exactOptional(),
    maximum: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The maximum.' }))
      .exactOptional(),
    minimum: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The minimum.' }))
      .exactOptional(),
    sampleCount: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The sample count.' }))
      .exactOptional(),
    sum: z.intersection(DoubleSchema, z.any().meta({ description: 'The sum.' })).exactOptional(),
    timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp (e.g., <code>1479816991.349</code>).' }),
      )
      .exactOptional(),
    unit: z
      .intersection(MetricUnitSchema, z.any().meta({ description: 'The unit. ' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the metric data point.' })

export type MetricDatapoint = z.infer<typeof MetricDatapointSchema>

export const MetricDatapointListSchema = z.array(MetricDatapointSchema)

export type MetricDatapointList = z.infer<typeof MetricDatapointListSchema>

export const GetBucketMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      BucketMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned.' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetBucketMetricDataResult = z.infer<typeof GetBucketMetricDataResultSchema>

export const MetricStatisticListSchema = z.array(MetricStatisticSchema)

export type MetricStatisticList = z.infer<typeof MetricStatisticListSchema>

export const GetBucketMetricDataRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z.any().meta({ description: 'The name of the bucket for which to get metric data.' }),
  ),
  metricName: z.intersection(
    BucketMetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid bucket metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <note> <p>These bucket metrics are reported once per day.</p> </note> <ul> <li> <p> <b> <code>BucketSizeBytes</code> </b> - The amount of data in bytes stored in a bucket. This value is calculated by summing the size of all objects in the bucket (including object versions), including the size of all parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Maximum</code>.</p> <p>Unit: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NumberOfObjects</code> </b> - The total number of objects stored in a bucket. This value is calculated by counting all objects in the bucket (including object versions) and the total number of parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Average</code>.</p> <p>Unit: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
  ),
  startTime: z.intersection(
    IsoDateSchema,
    z.any().meta({ description: 'The timestamp indicating the earliest data to be returned.' }),
  ),
  endTime: z.intersection(
    IsoDateSchema,
    z.any().meta({ description: 'The timestamp indicating the latest data to be returned.' }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <note> <p>Bucket storage metrics are reported once per day. Therefore, you should specify a period of 86400 seconds, which is the number of seconds in a day.</p> </note>',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - The sum of all values submitted for the matching metric. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
  unit: z.intersection(
    MetricUnitSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      }),
  ),
})

export type GetBucketMetricDataRequest = z.infer<typeof GetBucketMetricDataRequestSchema>

export const BucketListSchema = z.array(BucketSchema)

export type BucketList = z.infer<typeof BucketListSchema>

export const AccountLevelBpaSyncStatusSchema = z.enum([
  'InSync',
  'Failed',
  'NeverSynced',
  'Defaulted',
])

export type AccountLevelBpaSyncStatus = z.infer<typeof AccountLevelBpaSyncStatusSchema>

export const BPAStatusMessageSchema = z.enum([
  'DEFAULTED_FOR_SLR_MISSING',
  'SYNC_ON_HOLD',
  'DEFAULTED_FOR_SLR_MISSING_ON_HOLD',
  'Unknown',
])

export type BPAStatusMessage = z.infer<typeof BPAStatusMessageSchema>

export const AccountLevelBpaSyncSchema = z
  .object({
    status: z
      .intersection(
        AccountLevelBpaSyncStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the account-level BPA synchronization.</p> <p>The following statuses are possible:</p> <ul> <li> <p> <code>InSync</code> - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration applies to your Lightsail buckets.</p> </li> <li> <p> <code>NeverSynced</code> - Synchronization has not yet happened. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Failed</code> - Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Defaulted</code> - Synchronization failed and account-level BPA for your Lightsail buckets is defaulted to <i>active</i>.</p> </li> </ul> <note> <p>You might need to complete further actions if the status is <code>Failed</code> or <code>Defaulted</code>. The <code>message</code> parameter provides more information for those statuses.</p> </note>',
          }),
      )
      .exactOptional(),
    lastSyncedAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp of when the account-level BPA configuration was last synchronized. This value is null when the account-level BPA configuration has not been synchronized.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        BPAStatusMessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>A message that provides a reason for a <code>Failed</code> or <code>Defaulted</code> synchronization status.</p> <p>The following messages are possible:</p> <ul> <li> <p> <code>SYNC_ON_HOLD</code> - The synchronization has not yet happened. This status message occurs immediately after you create your first Lightsail bucket. This status message should change after the first synchronization happens, approximately 1 hour after the first bucket is created.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. The account-level BPA configuration for your Lightsail buckets is defaulted to <i>active</i> until the synchronization can occur. This means that all your buckets are private and not publicly accessible. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING_ON_HOLD</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. Account-level BPA is not yet configured for your Lightsail buckets. Therefore, only the bucket access permissions and individual object access permissions apply to your Lightsail buckets. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>Unknown</code> - The reason that synchronization failed is unknown. Contact Amazon Web Services Support for more information.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    bpaImpactsLightsail: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether account-level block public access is affecting your Lightsail buckets.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access (BPA) feature for your Lightsail buckets.</p> <p>The account-level BPA feature of Amazon S3 provides centralized controls to limit public access to all Amazon S3 buckets in an account. BPA can make all Amazon S3 buckets in an Amazon Web Services account private regardless of the individual bucket and object permissions that are configured. Lightsail buckets take into account the Amazon S3 account-level BPA configuration when allowing or denying public access. To do this, Lightsail periodically fetches the account-level BPA configuration from Amazon S3. When the account-level BPA status is <code>InSync</code>, the Amazon S3 account-level BPA configuration is synchronized and it applies to your Lightsail buckets. For more information about Amazon Simple Storage Service account-level BPA and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type AccountLevelBpaSync = z.infer<typeof AccountLevelBpaSyncSchema>

export const GetBucketsResultSchema = z.object({
  buckets: z
    .intersection(
      BucketListSchema,
      z.any().meta({ description: 'An array of objects that describe buckets.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBuckets</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
  accountLevelBpaSync: z
    .intersection(
      AccountLevelBpaSyncSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes the synchronization status of the Amazon S3 account-level block public access feature for your Lightsail buckets.</p> <p>For more information about this feature and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetBucketsResult = z.infer<typeof GetBucketsResultSchema>

export const GetBucketsRequestSchema = z.object({
  bucketName: z
    .intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the bucket for which to return information.</p> <p>When omitted, the response includes all of your buckets in the Amazon Web Services Region where the request is made.</p>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBuckets</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  includeConnectedResources: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include Lightsail instances that were given access to the bucket using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.',
        }),
    )
    .exactOptional(),
})

export type GetBucketsRequest = z.infer<typeof GetBucketsRequestSchema>

export const InstancePlatformListSchema = z.array(InstancePlatformSchema)

export type InstancePlatformList = z.infer<typeof InstancePlatformListSchema>

export const AppCategoryListSchema = z.array(AppCategorySchema)

export type AppCategoryList = z.infer<typeof AppCategoryListSchema>

export const BundleSchema = z
  .object({
    price: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({ description: 'The price in US dollars (e.g., <code>5.0</code>) of the bundle.' }),
      )
      .exactOptional(),
    cpuCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of vCPUs included in the bundle (e.g., <code>2</code>).',
          }),
      )
      .exactOptional(),
    diskSizeInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The size of the SSD (e.g., <code>30</code>).' }),
      )
      .exactOptional(),
    bundleId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The bundle ID (e.g., <code>micro_1_0</code>).' }),
      )
      .exactOptional(),
    instanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon EC2 instance type (e.g., <code>t2.micro</code>).' }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'A Boolean value indicating whether the bundle is active.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A friendly name for the bundle (e.g., <code>Micro</code>).' }),
      )
      .exactOptional(),
    power: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "A numeric value that represents the power of the bundle (e.g., <code>500</code>). You can use the bundle's power value in conjunction with a blueprint's minimum power value to determine whether the blueprint will run on the bundle. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500.",
          }),
      )
      .exactOptional(),
    ramSizeInGb: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The amount of RAM in GB (e.g., <code>2.0</code>).' }),
      )
      .exactOptional(),
    transferPerMonthInGb: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The data transfer rate per month in GB (e.g., <code>2000</code>).',
          }),
      )
      .exactOptional(),
    supportedPlatforms: z
      .intersection(
        InstancePlatformListSchema,
        z
          .any()
          .meta({
            description:
              'The operating system platform (Linux/Unix-based or Windows Server-based) that the bundle supports. You can only launch a <code>WINDOWS</code> bundle on a blueprint that supports the <code>WINDOWS</code> platform. <code>LINUX_UNIX</code> blueprints require a <code>LINUX_UNIX</code> bundle.',
          }),
      )
      .exactOptional(),
    supportedAppCategories: z
      .intersection(
        AppCategoryListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Virtual computer blueprints that are supported by a Lightsail for Research bundle.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a bundle, which is a set of specs describing your virtual private server (or <i>instance</i>).',
  })

export type Bundle = z.infer<typeof BundleSchema>

export const BundleListSchema = z.array(BundleSchema)

export type BundleList = z.infer<typeof BundleListSchema>

export const GetBundlesResultSchema = z.object({
  bundles: z
    .intersection(
      BundleListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs that contains information about the available bundles.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetBundlesResult = z.infer<typeof GetBundlesResultSchema>

export const GetBundlesRequestSchema = z.object({
  includeInactive: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  appCategory: z
    .intersection(
      AppCategorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Returns a list of bundles that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research bundles.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type GetBundlesRequest = z.infer<typeof GetBundlesRequestSchema>

export const CertificateSummaryListSchema = z.array(CertificateSummarySchema)

export type CertificateSummaryList = z.infer<typeof CertificateSummaryListSchema>

export const GetCertificatesResultSchema = z.object({
  certificates: z
    .intersection(
      CertificateSummaryListSchema,
      z.any().meta({ description: 'An object that describes certificates.' }),
    )
    .exactOptional(),
})

export type GetCertificatesResult = z.infer<typeof GetCertificatesResultSchema>

export const CertificateStatusListSchema = z.array(CertificateStatusSchema)

export type CertificateStatusList = z.infer<typeof CertificateStatusListSchema>

export const IncludeCertificateDetailsSchema = z.boolean()

export type IncludeCertificateDetails = z.infer<typeof IncludeCertificateDetailsSchema>

export const GetCertificatesRequestSchema = z.object({
  certificateStatuses: z
    .intersection(
      CertificateStatusListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the certificates for which to return information.</p> <p>For example, specify <code>ISSUED</code> to return only certificates with an <code>ISSUED</code> status.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made, regardless of their current status.</p>',
        }),
    )
    .exactOptional(),
  includeCertificateDetails: z
    .intersection(
      IncludeCertificateDetailsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether to include detailed information about the certificates in the response.</p> <p>When omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain names, and tags.</p>',
        }),
    )
    .exactOptional(),
  certificateName: z
    .intersection(
      CertificateNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name for the certificate for which to return information.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made.</p>',
        }),
    )
    .exactOptional(),
})

export type GetCertificatesRequest = z.infer<typeof GetCertificatesRequestSchema>

export const RecordStateSchema = z.enum(['Started', 'Succeeded', 'Failed'])

export type RecordState = z.infer<typeof RecordStateSchema>

export const CloudFormationStackRecordSourceTypeSchema = z.literal('ExportSnapshotRecord')

export type CloudFormationStackRecordSourceType = z.infer<
  typeof CloudFormationStackRecordSourceTypeSchema
>

export const CloudFormationStackRecordSourceInfoSchema = z
  .object({
    resourceType: z
      .intersection(
        CloudFormationStackRecordSourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The name of the record.' }))
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the export snapshot record.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the source of a CloudFormation stack record (i.e., the export snapshot record).',
  })

export type CloudFormationStackRecordSourceInfo = z.infer<
  typeof CloudFormationStackRecordSourceInfoSchema
>

export const CloudFormationStackRecordSourceInfoListSchema = z.array(
  CloudFormationStackRecordSourceInfoSchema,
)

export type CloudFormationStackRecordSourceInfoList = z.infer<
  typeof CloudFormationStackRecordSourceInfoListSchema
>

export const DestinationInfoSchema = z
  .object({
    id: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ID of the resource created at the destination.' }),
      )
      .exactOptional(),
    service: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The destination service of the record.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the destination of a record.' })

export type DestinationInfo = z.infer<typeof DestinationInfoSchema>

export const CloudFormationStackRecordSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the CloudFormation stack record. It starts with <code>CloudFormationStackRecord</code> followed by a GUID.',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the CloudFormation stack record.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when the CloudFormation stack record was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects describing the Availability Zone and Amazon Web Services Region of the CloudFormation stack record.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Lightsail resource type (e.g., <code>CloudFormationStackRecord</code>).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        RecordStateSchema,
        z.any().meta({ description: 'The current state of the CloudFormation stack record.' }),
      )
      .exactOptional(),
    sourceInfo: z
      .intersection(
        CloudFormationStackRecordSourceInfoListSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects describing the source of the CloudFormation stack record.',
          }),
      )
      .exactOptional(),
    destinationInfo: z
      .intersection(
        DestinationInfoSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects describing the destination service, which is AWS CloudFormation, and the Amazon Resource Name (ARN) of the AWS CloudFormation stack.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a CloudFormation stack record created as a result of the <code>create cloud formation stack</code> action.</p> <p>A CloudFormation stack record provides information about the AWS CloudFormation stack used to create a new Amazon Elastic Compute Cloud instance from an exported Lightsail instance snapshot.</p>',
  })

export type CloudFormationStackRecord = z.infer<typeof CloudFormationStackRecordSchema>

export const CloudFormationStackRecordListSchema = z.array(CloudFormationStackRecordSchema)

export type CloudFormationStackRecordList = z.infer<typeof CloudFormationStackRecordListSchema>

export const GetCloudFormationStackRecordsResultSchema = z.object({
  cloudFormationStackRecords: z
    .intersection(
      CloudFormationStackRecordListSchema,
      z
        .any()
        .meta({ description: 'A list of objects describing the CloudFormation stack records.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetCloudFormationStackRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetCloudFormationStackRecordsResult = z.infer<
  typeof GetCloudFormationStackRecordsResultSchema
>

export const GetCloudFormationStackRecordsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetClouFormationStackRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetCloudFormationStackRecordsRequest = z.infer<
  typeof GetCloudFormationStackRecordsRequestSchema
>

export const ContactMethodStatusSchema = z.enum(['PendingVerification', 'Valid', 'Invalid'])

export type ContactMethodStatus = z.infer<typeof ContactMethodStatusSchema>

export const ContactMethodSchema = z
  .object({
    contactEndpoint: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The destination of the contact method, such as an email address or a mobile phone number.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ContactMethodStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the contact method.</p> <p>A contact method has the following possible status:</p> <ul> <li> <p> <code>PendingVerification</code> - The contact method has not yet been verified, and the verification has not yet expired.</p> </li> <li> <p> <code>Valid</code> - The contact method has been verified.</p> </li> <li> <p> <code>InValid</code> - An attempt was made to verify the contact method, but the verification has expired.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        ContactProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The protocol of the contact method, such as email or SMS (text messaging).',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the contact method.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the contact method.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the contact method was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the location of the contact method, such as the Amazon Web Services Region and Availability Zone.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({ description: 'The Lightsail resource type (e.g., <code>ContactMethod</code>).' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail contact method. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a contact method.</p> <p>A contact method is a way to send you notifications. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
  })

export type ContactMethod = z.infer<typeof ContactMethodSchema>

export const ContactMethodsListSchema = z.array(ContactMethodSchema)

export type ContactMethodsList = z.infer<typeof ContactMethodsListSchema>

export const GetContactMethodsResultSchema = z.object({
  contactMethods: z
    .intersection(
      ContactMethodsListSchema,
      z.any().meta({ description: 'An array of objects that describe the contact methods.' }),
    )
    .exactOptional(),
})

export type GetContactMethodsResult = z.infer<typeof GetContactMethodsResultSchema>

export const GetContactMethodsRequestSchema = z.object({
  protocols: z
    .intersection(
      ContactProtocolsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocols used to send notifications, such as <code>Email</code>, or <code>SMS</code> (text messaging).</p> <p>Specify a protocol in your request to return information about a specific contact method protocol.</p>',
        }),
    )
    .exactOptional(),
})

export type GetContactMethodsRequest = z.infer<typeof GetContactMethodsRequestSchema>

export const ContainerServiceMetadataEntrySchema = z.record(z.string(), StringSchema)

export type ContainerServiceMetadataEntry = z.infer<typeof ContainerServiceMetadataEntrySchema>

export const ContainerServiceMetadataEntryListSchema = z.array(ContainerServiceMetadataEntrySchema)

export type ContainerServiceMetadataEntryList = z.infer<
  typeof ContainerServiceMetadataEntryListSchema
>

export const GetContainerAPIMetadataResultSchema = z.object({
  metadata: z
    .intersection(
      ContainerServiceMetadataEntryListSchema,
      z
        .any()
        .meta({
          description:
            'Metadata about Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
        }),
    )
    .exactOptional(),
})

export type GetContainerAPIMetadataResult = z.infer<typeof GetContainerAPIMetadataResultSchema>

export const GetContainerAPIMetadataRequestSchema = z.object({})

export type GetContainerAPIMetadataRequest = z.infer<typeof GetContainerAPIMetadataRequestSchema>

export const ContainerImageSchema = z
  .object({
    image: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the container image.' }))
      .exactOptional(),
    digest: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The digest of the container image.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the container image was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a container image that is registered to an Amazon Lightsail container service.',
  })

export type ContainerImage = z.infer<typeof ContainerImageSchema>

export const ContainerImageListSchema = z.array(ContainerImageSchema)

export type ContainerImageList = z.infer<typeof ContainerImageListSchema>

export const GetContainerImagesResultSchema = z.object({
  containerImages: z
    .intersection(
      ContainerImageListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe container images that are registered to the container service.',
        }),
    )
    .exactOptional(),
})

export type GetContainerImagesResult = z.infer<typeof GetContainerImagesResultSchema>

export const GetContainerImagesRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the container service for which to return registered container images.',
      }),
  ),
})

export type GetContainerImagesRequest = z.infer<typeof GetContainerImagesRequestSchema>

export const ContainerServiceLogEventSchema = z
  .object({
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({ description: 'The timestamp when the container service log event was created.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message of the container service log event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the log events of a container of an Amazon Lightsail container service.',
  })

export type ContainerServiceLogEvent = z.infer<typeof ContainerServiceLogEventSchema>

export const ContainerServiceLogEventListSchema = z.array(ContainerServiceLogEventSchema)

export type ContainerServiceLogEventList = z.infer<typeof ContainerServiceLogEventListSchema>

export const GetContainerLogResultSchema = z.object({
  logEvents: z
    .intersection(
      ContainerServiceLogEventListSchema,
      z
        .any()
        .meta({ description: 'An array of objects that describe the log events of a container.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetContainerLog</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetContainerLogResult = z.infer<typeof GetContainerLogResultSchema>

export const GetContainerLogRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container service for which to get a container log.' }),
  ),
  containerName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the container that is either running or previously ran on the container service for which to return a log.',
      }),
  ),
  startTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The start of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The end of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        }),
    )
    .exactOptional(),
  filterPattern: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pattern to use to filter the returned log events to a specific term.</p> <p>The following are a few examples of filter patterns that you can specify:</p> <ul> <li> <p>To return all log events, specify a filter pattern of <code>""</code>.</p> </li> <li> <p>To exclude log events that contain the <code>ERROR</code> term, and return all other log events, specify a filter pattern of <code>"-ERROR"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> term, specify a filter pattern of <code>"ERROR"</code>.</p> </li> <li> <p>To return log events that contain both the <code>ERROR</code> and <code>Exception</code> terms, specify a filter pattern of <code>"ERROR Exception"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> <i>or</i> the <code>Exception</code> term, specify a filter pattern of <code>"?ERROR ?Exception"</code>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetContainerLog</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetContainerLogRequest = z.infer<typeof GetContainerLogRequestSchema>

export const ContainerServiceDeploymentListSchema = z.array(ContainerServiceDeploymentSchema)

export type ContainerServiceDeploymentList = z.infer<typeof ContainerServiceDeploymentListSchema>

export const GetContainerServiceDeploymentsResultSchema = z.object({
  deployments: z
    .intersection(
      ContainerServiceDeploymentListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects that describe deployments for a container service.',
        }),
    )
    .exactOptional(),
})

export type GetContainerServiceDeploymentsResult = z.infer<
  typeof GetContainerServiceDeploymentsResultSchema
>

export const GetContainerServiceDeploymentsRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container service for which to return deployments.' }),
  ),
})

export type GetContainerServiceDeploymentsRequest = z.infer<
  typeof GetContainerServiceDeploymentsRequestSchema
>

export const ContainerServiceMetricNameSchema = z.enum(['CPUUtilization', 'MemoryUtilization'])

export type ContainerServiceMetricName = z.infer<typeof ContainerServiceMetricNameSchema>

export const GetContainerServiceMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      ContainerServiceMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned. ' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetContainerServiceMetricDataResult = z.infer<
  typeof GetContainerServiceMetricDataResultSchema
>

export const GetContainerServiceMetricDataRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container service for which to get metric data.' }),
  ),
  metricName: z.intersection(
    ContainerServiceMetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid container service metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <ul> <li> <p> <code>CPUUtilization</code> - The average percentage of compute units that are currently in use across all nodes of the container service. This metric identifies the processing power required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> <li> <p> <code>MemoryUtilization</code> - The average percentage of available memory that is currently in use across all nodes of the container service. This metric identifies the memory required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> </ul>',
      }),
  ),
  startTime: z.intersection(
    IsoDateSchema,
    z.any().meta({ description: 'The start time of the time period.' }),
  ),
  endTime: z.intersection(
    IsoDateSchema,
    z.any().meta({ description: 'The end time of the time period.' }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>All container service metric data is available in 5-minute (300 seconds) granularity.</p>',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
})

export type GetContainerServiceMetricDataRequest = z.infer<
  typeof GetContainerServiceMetricDataRequestSchema
>

export const ContainerServicePowerSchema = z
  .object({
    powerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the power (e.g., <code>nano-1</code>).' }),
      )
      .exactOptional(),
    price: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The monthly price of the power in USD.' }),
      )
      .exactOptional(),
    cpuCount: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The number of vCPUs included in the power.' }),
      )
      .exactOptional(),
    ramSizeInGb: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The amount of RAM (in GB) of the power.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The friendly name of the power (e.g., <code>nano</code>).' }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the power is active and can be specified for container services.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the powers that can be specified for an Amazon Lightsail container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
  })

export type ContainerServicePower = z.infer<typeof ContainerServicePowerSchema>

export const ContainerServicePowerListSchema = z.array(ContainerServicePowerSchema)

export type ContainerServicePowerList = z.infer<typeof ContainerServicePowerListSchema>

export const GetContainerServicePowersResultSchema = z.object({
  powers: z
    .intersection(
      ContainerServicePowerListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the powers that can be specified for a container service.',
        }),
    )
    .exactOptional(),
})

export type GetContainerServicePowersResult = z.infer<typeof GetContainerServicePowersResultSchema>

export const GetContainerServicePowersRequestSchema = z.object({})

export type GetContainerServicePowersRequest = z.infer<
  typeof GetContainerServicePowersRequestSchema
>

export const ContainerServiceListSchema = z.array(ContainerServiceSchema)

export type ContainerServiceList = z.infer<typeof ContainerServiceListSchema>

export const ContainerServicesListResultSchema = z.object({
  containerServices: z
    .intersection(
      ContainerServiceListSchema,
      z
        .any()
        .meta({ description: 'An array of objects that describe one or more container services.' }),
    )
    .exactOptional(),
})

export type ContainerServicesListResult = z.infer<typeof ContainerServicesListResultSchema>

export const GetContainerServicesRequestSchema = z.object({
  serviceName: z
    .intersection(
      ContainerServiceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the container service for which to return information.</p> <p>When omitted, the response includes all of your container services in the Amazon Web Services Region where the request is made.</p>',
        }),
    )
    .exactOptional(),
})

export type GetContainerServicesRequest = z.infer<typeof GetContainerServicesRequestSchema>

export const PricingUnitSchema = z.enum(['GB', 'Hrs', 'GB-Mo', 'Bundles', 'Queries'])

export type PricingUnit = z.infer<typeof PricingUnitSchema>

export const CurrencySchema = z.literal('USD')

export type Currency = z.infer<typeof CurrencySchema>

export const TimePeriodSchema = z
  .object({
    start: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Lightsail for Research retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
          }),
      )
      .exactOptional(),
    end: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Lightsail for Research retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sets the start date and end date for retrieving a cost estimate. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
  })

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const EstimateByTimeSchema = z
  .object({
    usageCost: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description: "The amount of cost or usage that's measured for the cost estimate.",
          }),
      )
      .exactOptional(),
    pricingUnit: z
      .intersection(
        PricingUnitSchema,
        z.any().meta({ description: "The unit of measurement that's used for the cost estimate." }),
      )
      .exactOptional(),
    unit: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The number of pricing units used to calculate the total number of hours. For example, 1 unit equals 1 hour.',
          }),
      )
      .exactOptional(),
    currency: z
      .intersection(
        CurrencySchema,
        z.any().meta({ description: 'The currency of the estimate in USD.' }),
      )
      .exactOptional(),
    timePeriod: z
      .intersection(
        TimePeriodSchema,
        z
          .any()
          .meta({
            description:
              'The period of time, in days, that an estimate covers. The period has a start date and an end date. The start date must come before the end date.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "An estimate that's associated with a time period. " })

export type EstimateByTime = z.infer<typeof EstimateByTimeSchema>

export const EstimatesByTimeSchema = z.array(EstimateByTimeSchema)

export type EstimatesByTime = z.infer<typeof EstimatesByTimeSchema>

export const CostEstimateSchema = z
  .object({
    usageType: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The types of usage that are included in the estimate, such as costs, usage, or data transfer.',
          }),
      )
      .exactOptional(),
    resultsByTime: z
      .intersection(
        EstimatesByTimeSchema,
        z
          .any()
          .meta({ description: "The cost estimate result that's associated with a time period." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the estimated cost for resources in your Lightsail for Research account.',
  })

export type CostEstimate = z.infer<typeof CostEstimateSchema>

export const CostEstimatesSchema = z.array(CostEstimateSchema)

export type CostEstimates = z.infer<typeof CostEstimatesSchema>

export const ResourceBudgetEstimateSchema = z
  .object({
    resourceName: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The resource name.' }))
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of resource the budget will track.' }),
      )
      .exactOptional(),
    costEstimates: z
      .intersection(
        CostEstimatesSchema,
        z.any().meta({ description: 'The cost estimate for the specified budget.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(IsoDateSchema, z.any().meta({ description: 'The estimate start time.' }))
      .exactOptional(),
    endTime: z
      .intersection(IsoDateSchema, z.any().meta({ description: 'The estimate end time.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the estimated cost or usage that a budget tracks.' })

export type ResourceBudgetEstimate = z.infer<typeof ResourceBudgetEstimateSchema>

export const ResourcesBudgetEstimateSchema = z.array(ResourceBudgetEstimateSchema)

export type ResourcesBudgetEstimate = z.infer<typeof ResourcesBudgetEstimateSchema>

export const GetCostEstimateResultSchema = z.object({
  resourcesBudgetEstimate: z
    .intersection(
      ResourcesBudgetEstimateSchema,
      z.any().meta({ description: "Returns the estimate's forecasted cost or usage." }),
    )
    .exactOptional(),
})

export type GetCostEstimateResult = z.infer<typeof GetCostEstimateResultSchema>

export const GetCostEstimateRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The resource name.' }),
  ),
  startTime: z.intersection(
    IsoDateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The cost estimate start time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
  ),
  endTime: z.intersection(
    IsoDateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The cost estimate end time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
  ),
})

export type GetCostEstimateRequest = z.infer<typeof GetCostEstimateRequestSchema>

export const AddOnSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the add-on.' }))
      .exactOptional(),
    status: z
      .intersection(StringSchema, z.any().meta({ description: 'The status of the add-on.' }))
      .exactOptional(),
    snapshotTimeOfDay: z
      .intersection(
        TimeOfDaySchema,
        z
          .any()
          .meta({
            description:
              '<p>The daily time when an automatic snapshot is created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
          }),
      )
      .exactOptional(),
    nextSnapshotTimeOfDay: z
      .intersection(
        TimeOfDaySchema,
        z
          .any()
          .meta({
            description:
              '<p>The next daily time an automatic snapshot will be created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
          }),
      )
      .exactOptional(),
    threshold: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The trigger threshold of the action.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
    duration: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of idle time in minutes after which your virtual computer will automatically stop.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an add-on that is enabled for an Amazon Lightsail resource.' })

export type AddOn = z.infer<typeof AddOnSchema>

export const AddOnListSchema = z.array(AddOnSchema)

export type AddOnList = z.infer<typeof AddOnListSchema>

export const DiskStateSchema = z.enum(['pending', 'error', 'available', 'in-use', 'unknown'])

export type DiskState = z.infer<typeof DiskStateSchema>

export const AutoMountStatusSchema = z.enum(['Failed', 'Pending', 'Mounted', 'NotMounted'])

export type AutoMountStatus = z.infer<typeof AutoMountStatusSchema>

export const DiskSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The unique name of the disk.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the disk.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when the disk was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({ description: 'The AWS Region and Availability Zone where the disk is located.' }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The Lightsail resource type (e.g., <code>Disk</code>).' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    addOns: z
      .intersection(
        AddOnListSchema,
        z
          .any()
          .meta({
            description: 'An array of objects representing the add-ons enabled on the disk.',
          }),
      )
      .exactOptional(),
    sizeInGb: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The size of the disk in GB.' }))
      .exactOptional(),
    isSystemDisk: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
          }),
      )
      .exactOptional(),
    iops: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The input/output operations per second (IOPS) of the disk.' }),
      )
      .exactOptional(),
    path: z
      .intersection(StringSchema, z.any().meta({ description: 'The disk path.' }))
      .exactOptional(),
    state: z
      .intersection(
        DiskStateSchema,
        z.any().meta({ description: 'Describes the status of the disk.' }),
      )
      .exactOptional(),
    attachedTo: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The resources to which the disk is attached.' }),
      )
      .exactOptional(),
    isAttached: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'A Boolean value indicating whether the disk is attached.' }),
      )
      .exactOptional(),
    attachmentState: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Deprecated) The attachment state of the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter returned <code>attached</code> for system disks in the API response. It is now deprecated, but still included in the response. Use <code>isAttached</code> instead.</p> </note>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    gbInUse: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Deprecated) The number of GB in use by the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    autoMountStatus: z
      .intersection(
        AutoMountStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of automatically mounting a storage disk to a virtual computer.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a block storage disk.' })

export type Disk = z.infer<typeof DiskSchema>

export const GetDiskResultSchema = z.object({
  disk: z
    .intersection(
      DiskSchema,
      z.any().meta({ description: 'An object containing information about the disk.' }),
    )
    .exactOptional(),
})

export type GetDiskResult = z.infer<typeof GetDiskResultSchema>

export const GetDiskRequestSchema = z.object({
  diskName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the disk (e.g., <code>my-disk</code>).' }),
  ),
})

export type GetDiskRequest = z.infer<typeof GetDiskRequestSchema>

export const DiskSnapshotStateSchema = z.enum(['pending', 'completed', 'error', 'unknown'])

export type DiskSnapshotState = z.infer<typeof DiskSnapshotStateSchema>

export const DiskSnapshotSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the disk snapshot.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when the disk snapshot was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region and Availability Zone where the disk snapshot was created.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({ description: 'The Lightsail resource type (e.g., <code>DiskSnapshot</code>).' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    sizeInGb: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The size of the disk in GB.' }))
      .exactOptional(),
    state: z
      .intersection(
        DiskSnapshotStateSchema,
        z.any().meta({ description: 'The status of the disk snapshot operation.' }),
      )
      .exactOptional(),
    progress: z
      .intersection(StringSchema, z.any().meta({ description: 'The progress of the snapshot.' }))
      .exactOptional(),
    fromDiskName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The unique name of the source disk from which the disk snapshot was created.',
          }),
      )
      .exactOptional(),
    fromDiskArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source disk from which the disk snapshot was created.',
          }),
      )
      .exactOptional(),
    fromInstanceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The unique name of the source instance from which the disk (system volume) snapshot was created.',
          }),
      )
      .exactOptional(),
    fromInstanceArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source instance from which the disk (system volume) snapshot was created.',
          }),
      )
      .exactOptional(),
    isFromAutoSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a block storage disk snapshot.' })

export type DiskSnapshot = z.infer<typeof DiskSnapshotSchema>

export const GetDiskSnapshotResultSchema = z.object({
  diskSnapshot: z
    .intersection(
      DiskSnapshotSchema,
      z.any().meta({ description: 'An object containing information about the disk snapshot.' }),
    )
    .exactOptional(),
})

export type GetDiskSnapshotResult = z.infer<typeof GetDiskSnapshotResultSchema>

export const GetDiskSnapshotRequestSchema = z.object({
  diskSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
      }),
  ),
})

export type GetDiskSnapshotRequest = z.infer<typeof GetDiskSnapshotRequestSchema>

export const DiskSnapshotListSchema = z.array(DiskSnapshotSchema)

export type DiskSnapshotList = z.infer<typeof DiskSnapshotListSchema>

export const GetDiskSnapshotsResultSchema = z.object({
  diskSnapshots: z
    .intersection(
      DiskSnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects containing information about all block storage disk snapshots.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDiskSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDiskSnapshotsResult = z.infer<typeof GetDiskSnapshotsResultSchema>

export const GetDiskSnapshotsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDiskSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDiskSnapshotsRequest = z.infer<typeof GetDiskSnapshotsRequestSchema>

export const DiskListSchema = z.array(DiskSchema)

export type DiskList = z.infer<typeof DiskListSchema>

export const GetDisksResultSchema = z.object({
  disks: z
    .intersection(
      DiskListSchema,
      z
        .any()
        .meta({
          description: 'An array of objects containing information about all block storage disks.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDisks</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDisksResult = z.infer<typeof GetDisksResultSchema>

export const GetDisksRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDisks</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDisksRequest = z.infer<typeof GetDisksRequestSchema>

export const DistributionBundleSchema = z
  .object({
    bundleId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID of the bundle.' }))
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the distribution bundle.' }),
      )
      .exactOptional(),
    price: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The monthly price, in US dollars, of the bundle.' }),
      )
      .exactOptional(),
    transferPerMonthInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The monthly network transfer quota of the bundle.' }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the bundle is active, and can be specified for a new or existing distribution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the specifications of a distribution bundle.' })

export type DistributionBundle = z.infer<typeof DistributionBundleSchema>

export const DistributionBundleListSchema = z.array(DistributionBundleSchema)

export type DistributionBundleList = z.infer<typeof DistributionBundleListSchema>

export const GetDistributionBundlesResultSchema = z.object({
  bundles: z
    .intersection(
      DistributionBundleListSchema,
      z.any().meta({ description: 'An object that describes a distribution bundle.' }),
    )
    .exactOptional(),
})

export type GetDistributionBundlesResult = z.infer<typeof GetDistributionBundlesResultSchema>

export const GetDistributionBundlesRequestSchema = z.object({})

export type GetDistributionBundlesRequest = z.infer<typeof GetDistributionBundlesRequestSchema>

export const GetDistributionLatestCacheResetResultSchema = z.object({
  status: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The status of the last cache reset.' }),
    )
    .exactOptional(),
  createTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of the last cache reset (e.g., <code>1479734909.17</code>) in Unix time format.',
        }),
    )
    .exactOptional(),
})

export type GetDistributionLatestCacheResetResult = z.infer<
  typeof GetDistributionLatestCacheResetResultSchema
>

export const GetDistributionLatestCacheResetRequestSchema = z.object({
  distributionName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the distribution for which to return the timestamp of the last cache reset.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p> <p>When omitted, the response includes the latest cache reset timestamp of all your distributions.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDistributionLatestCacheResetRequest = z.infer<
  typeof GetDistributionLatestCacheResetRequestSchema
>

export const DistributionMetricNameSchema = z.enum([
  'Requests',
  'BytesDownloaded',
  'BytesUploaded',
  'TotalErrorRate',
  'Http4xxErrorRate',
  'Http5xxErrorRate',
])

export type DistributionMetricName = z.infer<typeof DistributionMetricNameSchema>

export const GetDistributionMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      DistributionMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned.' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetDistributionMetricDataResult = z.infer<typeof GetDistributionMetricDataResultSchema>

export const GetDistributionMetricDataRequestSchema = z.object({
  distributionName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the distribution for which to get metric data.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
  ),
  metricName: z.intersection(
    DistributionMetricNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The metric for which you want to return information.</p> <p>Valid distribution metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>Requests</code> </b> - The total number of viewer requests received by your Lightsail distribution, for all HTTP methods, and for both HTTP and HTTPS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesDownloaded</code> </b> - The number of bytes downloaded by viewers for GET, HEAD, and OPTIONS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesUploaded </code> </b> - The number of bytes uploaded to your origin by your Lightsail distribution, using POST and PUT requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>TotalErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 4xx or 5xx.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>4xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status cod was 4xx. In these cases, the client or client viewer may have made an error. For example, a status code of 404 (Not Found) means that the client requested an object that could not be found.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>5xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 5xx. In these cases, the origin server did not satisfy the requests. For example, a status code of 503 (Service Unavailable) means that the origin server is currently unavailable.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> </ul>",
      }),
  ),
  startTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The start of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          '<p>The end of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          'The granularity, in seconds, for the metric data points that will be returned.',
      }),
  ),
  unit: z.intersection(
    MetricUnitSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
})

export type GetDistributionMetricDataRequest = z.infer<
  typeof GetDistributionMetricDataRequestSchema
>

export const DistributionListSchema = z.array(LightsailDistributionSchema)

export type DistributionList = z.infer<typeof DistributionListSchema>

export const GetDistributionsResultSchema = z.object({
  distributions: z
    .intersection(
      DistributionListSchema,
      z.any().meta({ description: 'An array of objects that describe your distributions.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDistributions</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDistributionsResult = z.infer<typeof GetDistributionsResultSchema>

export const GetDistributionsRequestSchema = z.object({
  distributionName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the distribution for which to return information.</p> <p>When omitted, the response includes all of your distributions in the Amazon Web Services Region where the request is made.</p>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDistributions</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDistributionsRequest = z.infer<typeof GetDistributionsRequestSchema>

export const DomainEntryListSchema = z.array(DomainEntrySchema)

export type DomainEntryList = z.infer<typeof DomainEntryListSchema>

export const NameServersUpdateStateCodeSchema = z.enum([
  'SUCCEEDED',
  'PENDING',
  'FAILED',
  'STARTED',
])

export type NameServersUpdateStateCode = z.infer<typeof NameServersUpdateStateCodeSchema>

export const NameServersUpdateStateSchema = z
  .object({
    code: z
      .intersection(
        NameServersUpdateStateCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status code for the name servers update.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The name server records were successfully updated.</p> </li> <li> <p> <code>PENDING</code> - The name server record update is in progress.</p> </li> <li> <p> <code>FAILED</code> - The name server record update failed.</p> </li> <li> <p> <code>STARTED</code> - The automatic name server record update started.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message that describes the reason for the status code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the state of the name server records update made by Amazon Lightsail to an Amazon Route 53 registered domain.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/understanding-dns-in-amazon-lightsail">DNS in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type NameServersUpdateState = z.infer<typeof NameServersUpdateStateSchema>

export const R53HostedZoneDeletionStateCodeSchema = z.enum([
  'SUCCEEDED',
  'PENDING',
  'FAILED',
  'STARTED',
])

export type R53HostedZoneDeletionStateCode = z.infer<typeof R53HostedZoneDeletionStateCodeSchema>

export const R53HostedZoneDeletionStateSchema = z
  .object({
    code: z
      .intersection(
        R53HostedZoneDeletionStateCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status code for the deletion state.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The hosted zone was successfully deleted.</p> </li> <li> <p> <code>PENDING</code> - The hosted zone deletion is in progress.</p> </li> <li> <p> <code>FAILED</code> - The hosted zone deletion failed.</p> </li> <li> <p> <code>STARTED</code> - The hosted zone deletion started.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message that describes the reason for the status code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
  })

export type R53HostedZoneDeletionState = z.infer<typeof R53HostedZoneDeletionStateSchema>

export const RegisteredDomainDelegationInfoSchema = z
  .object({
    nameServersUpdateState: z
      .intersection(
        NameServersUpdateStateSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the state of the name server records that are automatically added to the Route 53 domain by Lightsail.',
          }),
      )
      .exactOptional(),
    r53HostedZoneDeletionState: z
      .intersection(
        R53HostedZoneDeletionStateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the delegation state of an Amazon Route 53 registered domain to Amazon Lightsail.</p> <p>When you delegate an Amazon Route 53 registered domain to Lightsail, you can manage the DNS of the domain using a Lightsail DNS zone. You no longer use the Route 53 hosted zone to manage the DNS of the domain. To delegate the domain, Lightsail automatically updates the domain\'s name servers in Route 53 to the name servers of the Lightsail DNS zone. Then, Lightsail automatically deletes the Route 53 hosted zone for the domain.</p> <p>All of the following conditions must be true for automatic domain delegation to be successful:</p> <ul> <li> <p>The registered domain must be in the same Amazon Web Services account as the Lightsail account making the request.</p> </li> <li> <p>The user or entity making the request must have permission to manage domains in Route 53.</p> </li> <li> <p>The Route 53 hosted zone for the domain must be empty. It cannot contain DNS records other than start of authority (SOA) and name server records.</p> </li> </ul> <p>If automatic domain delegation fails, or if you manage the DNS of your domain using a service other than Route 53, then you must manually add the Lightsail DNS zone name servers to your domain in order to delegate management of its DNS to Lightsail. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-how-to-create-dns-entry">Creating a DNS zone to manage your domain’s records in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type RegisteredDomainDelegationInfo = z.infer<typeof RegisteredDomainDelegationInfoSchema>

export const DomainSchema = z
  .object({
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the domain.' }))
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the domain recordset (e.g., <code>arn:aws:lightsail:global:123456789101:Domain/824cede0-abc7-4f84-8dbc-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when the domain recordset was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region and Availability Zones where the domain recordset was created.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The resource type. ' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    domainEntries: z
      .intersection(
        DomainEntryListSchema,
        z
          .any()
          .meta({
            description:
              'An array of key-value pairs containing information about the domain entries.',
          }),
      )
      .exactOptional(),
    registeredDomainDelegationInfo: z
      .intersection(
        RegisteredDomainDelegationInfoSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the state of the Route 53 domain delegation to a Lightsail DNS zone.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a domain where you are storing recordsets.' })

export type Domain = z.infer<typeof DomainSchema>

export const GetDomainResultSchema = z.object({
  domain: z
    .intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about your get domain request.',
        }),
    )
    .exactOptional(),
})

export type GetDomainResult = z.infer<typeof GetDomainResultSchema>

export const GetDomainRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({ description: 'The domain name for which your want to return information about.' }),
  ),
})

export type GetDomainRequest = z.infer<typeof GetDomainRequestSchema>

export const DomainListSchema = z.array(DomainSchema)

export type DomainList = z.infer<typeof DomainListSchema>

export const GetDomainsResultSchema = z.object({
  domains: z
    .intersection(
      DomainListSchema,
      z
        .any()
        .meta({
          description:
            "An array of key-value pairs containing information about each of the domain entries in the user's account.",
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDomains</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDomainsResult = z.infer<typeof GetDomainsResultSchema>

export const GetDomainsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDomains</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetDomainsRequest = z.infer<typeof GetDomainsRequestSchema>

export const ExportSnapshotRecordSourceTypeSchema = z.enum(['InstanceSnapshot', 'DiskSnapshot'])

export type ExportSnapshotRecordSourceType = z.infer<typeof ExportSnapshotRecordSourceTypeSchema>

export const DiskInfoSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The disk name.' }))
      .exactOptional(),
    path: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The disk path.' }))
      .exactOptional(),
    sizeInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
      )
      .exactOptional(),
    isSystemDisk: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a disk.' })

export type DiskInfo = z.infer<typeof DiskInfoSchema>

export const DiskInfoListSchema = z.array(DiskInfoSchema)

export type DiskInfoList = z.infer<typeof DiskInfoListSchema>

export const InstanceSnapshotInfoSchema = z
  .object({
    fromBundleId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The bundle ID from which the source instance was created (e.g., <code>micro_1_0</code>).',
          }),
      )
      .exactOptional(),
    fromBlueprintId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The blueprint ID from which the source instance (e.g., <code>os_debian_8_3</code>).',
          }),
      )
      .exactOptional(),
    fromDiskInfo: z
      .intersection(
        DiskInfoListSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects describing the disks that were attached to the source instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an instance snapshot.' })

export type InstanceSnapshotInfo = z.infer<typeof InstanceSnapshotInfoSchema>

export const DiskSnapshotInfoSchema = z
  .object({
    sizeInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a disk snapshot.' })

export type DiskSnapshotInfo = z.infer<typeof DiskSnapshotInfoSchema>

export const ExportSnapshotRecordSourceInfoSchema = z
  .object({
    resourceType: z
      .intersection(
        ExportSnapshotRecordSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Lightsail resource type (e.g., <code>InstanceSnapshot</code> or <code>DiskSnapshot</code>).',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({ description: 'The date when the source instance or disk snapshot was created.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the source instance or disk snapshot.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the source instance or disk snapshot.',
          }),
      )
      .exactOptional(),
    fromResourceName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: "The name of the snapshot's source instance or disk." }),
      )
      .exactOptional(),
    fromResourceArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the snapshot's source instance or disk.",
          }),
      )
      .exactOptional(),
    instanceSnapshotInfo: z
      .intersection(
        InstanceSnapshotInfoSchema,
        z.any().meta({ description: 'A list of objects describing an instance snapshot.' }),
      )
      .exactOptional(),
    diskSnapshotInfo: z
      .intersection(
        DiskSnapshotInfoSchema,
        z.any().meta({ description: 'A list of objects describing a disk snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the source of an export snapshot record.' })

export type ExportSnapshotRecordSourceInfo = z.infer<typeof ExportSnapshotRecordSourceInfoSchema>

export const ExportSnapshotRecordSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The export snapshot record name.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the export snapshot record.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when the export snapshot record was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region and Availability Zone where the export snapshot record is located.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description: 'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        RecordStateSchema,
        z.any().meta({ description: 'The state of the export snapshot record.' }),
      )
      .exactOptional(),
    sourceInfo: z
      .intersection(
        ExportSnapshotRecordSourceInfoSchema,
        z
          .any()
          .meta({
            description: 'A list of objects describing the source of the export snapshot record.',
          }),
      )
      .exactOptional(),
    destinationInfo: z
      .intersection(
        DestinationInfoSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects describing the destination of the export snapshot record.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an export snapshot record.' })

export type ExportSnapshotRecord = z.infer<typeof ExportSnapshotRecordSchema>

export const ExportSnapshotRecordListSchema = z.array(ExportSnapshotRecordSchema)

export type ExportSnapshotRecordList = z.infer<typeof ExportSnapshotRecordListSchema>

export const GetExportSnapshotRecordsResultSchema = z.object({
  exportSnapshotRecords: z
    .intersection(
      ExportSnapshotRecordListSchema,
      z.any().meta({ description: 'A list of objects describing the export snapshot records.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetExportSnapshotRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetExportSnapshotRecordsResult = z.infer<typeof GetExportSnapshotRecordsResultSchema>

export const GetExportSnapshotRecordsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetExportSnapshotRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetExportSnapshotRecordsRequest = z.infer<typeof GetExportSnapshotRecordsRequestSchema>

export const IpAddressSchema = z.string().regex(/([0-9]{1,3}\.){3}[0-9]{1,3}/)

export type IpAddress = z.infer<typeof IpAddressSchema>

export const Ipv6AddressSchema = z.string().regex(/([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}/)

export type Ipv6Address = z.infer<typeof Ipv6AddressSchema>

export const Ipv6AddressListSchema = z.array(Ipv6AddressSchema)

export type Ipv6AddressList = z.infer<typeof Ipv6AddressListSchema>

export const InstanceHardwareSchema = z
  .object({
    cpuCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of vCPUs the instance has.' }),
      )
      .exactOptional(),
    disks: z
      .intersection(
        DiskListSchema,
        z.any().meta({ description: 'The disks attached to the instance.' }),
      )
      .exactOptional(),
    ramSizeInGb: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description: 'The amount of RAM in GB on the instance (e.g., <code>1.0</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the hardware for the instance.' })

export type InstanceHardware = z.infer<typeof InstanceHardwareSchema>

export const MonthlyTransferSchema = z
  .object({
    gbPerMonthAllocated: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The amount allocated per month (in GB).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the monthly data transfer in and out of your virtual private server (or <i>instance</i>).',
  })

export type MonthlyTransfer = z.infer<typeof MonthlyTransferSchema>

export const PortAccessTypeSchema = z.enum(['Public', 'Private'])

export type PortAccessType = z.infer<typeof PortAccessTypeSchema>

export const AccessDirectionSchema = z.enum(['inbound', 'outbound'])

export type AccessDirection = z.infer<typeof AccessDirectionSchema>

export const InstancePortInfoSchema = z
  .object({
    fromPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    toPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        NetworkProtocolSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    accessFrom: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location from which access is allowed. For example, <code>Anywhere (0.0.0.0/0)</code>, or <code>Custom</code> if a specific IP address or range of IP addresses is allowed.',
          }),
      )
      .exactOptional(),
    accessType: z
      .intersection(
        PortAccessTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of access (<code>Public</code> or <code>Private</code>).',
          }),
      )
      .exactOptional(),
    commonName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The common name of the port information.' }),
      )
      .exactOptional(),
    accessDirection: z
      .intersection(
        AccessDirectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The access direction (<code>inbound</code> or <code>outbound</code>).</p> <note> <p>Lightsail currently supports only <code>inbound</code> access direction.</p> </note>',
          }),
      )
      .exactOptional(),
    cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    ipv6Cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    cidrListAliases: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes information about ports for an Amazon Lightsail instance.' })

export type InstancePortInfo = z.infer<typeof InstancePortInfoSchema>

export const InstancePortInfoListSchema = z.array(InstancePortInfoSchema)

export type InstancePortInfoList = z.infer<typeof InstancePortInfoListSchema>

export const InstanceNetworkingSchema = z
  .object({
    monthlyTransfer: z
      .intersection(
        MonthlyTransferSchema,
        z
          .any()
          .meta({ description: 'The amount of data in GB allocated for monthly data transfers.' }),
      )
      .exactOptional(),
    ports: z
      .intersection(
        InstancePortInfoListSchema,
        z
          .any()
          .meta({
            description:
              'An array of key-value pairs containing information about the ports on the instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes monthly data transfer rates and port information for an instance.',
  })

export type InstanceNetworking = z.infer<typeof InstanceNetworkingSchema>

export const InstanceStateSchema = z
  .object({
    code: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The status code for the instance.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The state of the instance (e.g., <code>running</code> or <code>pending</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the virtual private server (or <i>instance</i>) status.' })

export type InstanceState = z.infer<typeof InstanceStateSchema>

export const InstanceMetadataStateSchema = z.enum(['pending', 'applied'])

export type InstanceMetadataState = z.infer<typeof InstanceMetadataStateSchema>

export const HttpTokensSchema = z.enum(['optional', 'required'])

export type HttpTokens = z.infer<typeof HttpTokensSchema>

export const HttpEndpointSchema = z.enum(['disabled', 'enabled'])

export type HttpEndpoint = z.infer<typeof HttpEndpointSchema>

export const HttpProtocolIpv6Schema = z.enum(['disabled', 'enabled'])

export type HttpProtocolIpv6 = z.infer<typeof HttpProtocolIpv6Schema>

export const InstanceMetadataOptionsSchema = z
  .object({
    state: z
      .intersection(
        InstanceMetadataStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the metadata option changes.</p> <p>The following states are possible:</p> <ul> <li> <p> <code>pending</code> - The metadata options are being updated. The instance is not yet ready to process metadata traffic with the new selection.</p> </li> <li> <p> <code>applied</code> - The metadata options have been successfully applied to the instance.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    httpTokens: z
      .intersection(
        HttpTokensSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of token usage for your instance metadata requests.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p> <important> <p>Not all instance blueprints in Lightsail support version 2.0 credentials. Use the <code>MetadataNoToken</code> instance metric to track the number of calls to the instance metadata service that are using version 1.0 credentials. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-health-metrics">Viewing instance metrics in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </important>',
          }),
      )
      .exactOptional(),
    httpEndpoint: z
      .intersection(
        HttpEndpointSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>',
          }),
      )
      .exactOptional(),
    httpPutResponseHopLimit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther.',
          }),
      )
      .exactOptional(),
    httpProtocolIpv6: z
      .intersection(
        HttpProtocolIpv6Schema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The metadata options for the instance.' })

export type InstanceMetadataOptions = z.infer<typeof InstanceMetadataOptionsSchema>

export const InstanceSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name the user gave the instance (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the instance (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/244ad76f-8aad-4741-809f-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the instance was created (e.g., <code>1479734909.17</code>) in Unix time format.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'The region name and Availability Zone where the instance is located.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of resource (usually <code>Instance</code>).' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    blueprintId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The blueprint ID (e.g., <code>os_amlinux_2016_03</code>).' }),
      )
      .exactOptional(),
    blueprintName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
          }),
      )
      .exactOptional(),
    bundleId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The bundle for the instance (e.g., <code>micro_1_0</code>).' }),
      )
      .exactOptional(),
    addOns: z
      .intersection(
        AddOnListSchema,
        z
          .any()
          .meta({
            description: 'An array of objects representing the add-ons enabled on the instance.',
          }),
      )
      .exactOptional(),
    isStaticIp: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether this instance has a static IP assigned to it.',
          }),
      )
      .exactOptional(),
    privateIpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The private IP address of the instance.' }),
      )
      .exactOptional(),
    publicIpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The public IP address of the instance.' }),
      )
      .exactOptional(),
    ipv6Addresses: z
      .intersection(
        Ipv6AddressListSchema,
        z.any().meta({ description: 'The IPv6 addresses of the instance.' }),
      )
      .exactOptional(),
    ipAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP address type of the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          }),
      )
      .exactOptional(),
    hardware: z
      .intersection(
        InstanceHardwareSchema,
        z
          .any()
          .meta({ description: 'The size of the vCPU and the amount of RAM for the instance.' }),
      )
      .exactOptional(),
    networking: z
      .intersection(
        InstanceNetworkingSchema,
        z
          .any()
          .meta({
            description:
              'Information about the public ports and monthly data transfer rates for the instance.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        InstanceStateSchema,
        z
          .any()
          .meta({
            description:
              'The status code and the state (e.g., <code>running</code>) for the instance.',
          }),
      )
      .exactOptional(),
    username: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The user name for connecting to the instance (e.g., <code>ec2-user</code>).',
          }),
      )
      .exactOptional(),
    sshKeyName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SSH key being used to connect to the instance (e.g., <code>LightsailDefaultKeyPair</code>).',
          }),
      )
      .exactOptional(),
    metadataOptions: z
      .intersection(
        InstanceMetadataOptionsSchema,
        z.any().meta({ description: 'The metadata options for the Amazon Lightsail instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an instance (a virtual private server).' })

export type Instance = z.infer<typeof InstanceSchema>

export const GetInstanceResultSchema = z.object({
  instance: z
    .intersection(
      InstanceSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about the specified instance.',
        }),
    )
    .exactOptional(),
})

export type GetInstanceResult = z.infer<typeof GetInstanceResultSchema>

export const GetInstanceRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance.' }),
  ),
})

export type GetInstanceRequest = z.infer<typeof GetInstanceRequestSchema>

export const PasswordDataSchema = z
  .object({
    ciphertext: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encrypted password. Ciphertext will be an empty string if access to your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you use the default key pair (<code>LightsailDefaultKeyPair</code>), the decrypted password will be available in the password field.</p> <p>If you are using a custom key pair, you need to use your own means of decryption.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original ciphertext value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
          }),
      )
      .exactOptional(),
    keyPairName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the key pair that you used when creating your instance. If no key pair name was specified when creating the instance, Lightsail uses the default key pair (<code>LightsailDefaultKeyPair</code>).</p> <p>If you are using a custom key pair, you need to use your own means of decrypting your password using the <code>ciphertext</code>. Lightsail creates the ciphertext by encrypting your password with the public key part of this key pair.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The password data for the Windows Server-based instance, including the ciphertext and the key pair name.',
  })

export type PasswordData = z.infer<typeof PasswordDataSchema>

export const InstanceAccessProtocolSchema = z.enum(['ssh', 'rdp'])

export type InstanceAccessProtocol = z.infer<typeof InstanceAccessProtocolSchema>

export const HostKeyAttributesSchema = z
  .object({
    algorithm: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The SSH host key algorithm or the RDP certificate format.</p> <p>For SSH host keys, the algorithm may be <code>ssh-rsa</code>, <code>ecdsa-sha2-nistp256</code>, <code>ssh-ed25519</code>, etc. For RDP certificates, the algorithm is always <code>x509-cert</code>.</p>',
          }),
      )
      .exactOptional(),
    publicKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The public SSH host key or the RDP certificate.' }),
      )
      .exactOptional(),
    witnessedAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The time that the SSH host key or RDP certificate was recorded by Lightsail.',
          }),
      )
      .exactOptional(),
    fingerprintSHA1: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The SHA-1 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-1 SSH fingerprint:</p> <p> <code>SHA1:1CHH6FaAaXjtFOsR/t83vf91SR0</code> </p> </li> <li> <p>Example of an SHA-1 RDP fingerprint:</p> <p> <code>af:34:51:fe:09:f0:e0:da:b8:4e:56:ca:60:c2:10:ff:38:06:db:45</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    fingerprintSHA256: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The SHA-256 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-256 SSH fingerprint:</p> <p> <code>SHA256:KTsMnRBh1IhD17HpdfsbzeGA4jOijm5tyXsMjKVbB8o</code> </p> </li> <li> <p>Example of an SHA-256 RDP fingerprint:</p> <p> <code>03:9b:36:9f:4b:de:4e:61:70:fc:7c:c9:78:e7:d2:1a:1c:25:a8:0c:91:f6:7c:e4:d6:a0:85:c8:b4:53:99:68</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    notValidBefore: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The returned RDP certificate is valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
          }),
      )
      .exactOptional(),
    notValidAfter: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The returned RDP certificate is not valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the public SSH host keys or the RDP certificate.' })

export type HostKeyAttributes = z.infer<typeof HostKeyAttributesSchema>

export const HostKeysListSchema = z.array(HostKeyAttributesSchema)

export type HostKeysList = z.infer<typeof HostKeysListSchema>

export const InstanceAccessDetailsSchema = z
  .object({
    certKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For SSH access, the public key to use when accessing your instance For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey-cert.pub</code>.',
          }),
      )
      .exactOptional(),
    expiresAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({ description: 'For SSH access, the date on which the temporary keys expire.' }),
      )
      .exactOptional(),
    ipAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'The public IP address of the Amazon Lightsail instance.' }),
      )
      .exactOptional(),
    password: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>For RDP access, the password for your Amazon Lightsail instance. Password will be an empty string if the password for your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you create an instance using any key pair other than the default (<code>LightsailDefaultKeyPair</code>), <code>password</code> will always be an empty string.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original password value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
          }),
      )
      .exactOptional(),
    passwordData: z
      .intersection(
        PasswordDataSchema,
        z
          .any()
          .meta({
            description:
              'For a Windows Server-based instance, an object with the data you can use to retrieve your password. This is only needed if <code>password</code> is empty and the instance is not new (and therefore the password is not ready yet). When you create an instance, it can take up to 15 minutes for the instance to be ready.',
          }),
      )
      .exactOptional(),
    privateKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For SSH access, the temporary private key. For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey</code>).',
          }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        InstanceAccessProtocolSchema,
        z
          .any()
          .meta({
            description: 'The protocol for these Amazon Lightsail instance access details.',
          }),
      )
      .exactOptional(),
    instanceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of this Amazon Lightsail instance.' }),
      )
      .exactOptional(),
    username: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The user name to use when logging in to the Amazon Lightsail instance.',
          }),
      )
      .exactOptional(),
    hostKeys: z
      .intersection(
        HostKeysListSchema,
        z.any().meta({ description: 'Describes the public SSH host keys or the RDP certificate.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The parameters for gaining temporary access to one of your Amazon Lightsail instances.',
  })

export type InstanceAccessDetails = z.infer<typeof InstanceAccessDetailsSchema>

export const GetInstanceAccessDetailsResultSchema = z.object({
  accessDetails: z
    .intersection(
      InstanceAccessDetailsSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about a get instance access request.',
        }),
    )
    .exactOptional(),
})

export type GetInstanceAccessDetailsResult = z.infer<typeof GetInstanceAccessDetailsResultSchema>

export const GetInstanceAccessDetailsRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance to access.' }),
  ),
  protocol: z
    .intersection(
      InstanceAccessProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol to use to connect to your instance. Defaults to <code>ssh</code>.',
        }),
    )
    .exactOptional(),
})

export type GetInstanceAccessDetailsRequest = z.infer<typeof GetInstanceAccessDetailsRequestSchema>

export const InstanceMetricNameSchema = z.enum([
  'CPUUtilization',
  'NetworkIn',
  'NetworkOut',
  'StatusCheckFailed',
  'StatusCheckFailed_Instance',
  'StatusCheckFailed_System',
  'BurstCapacityTime',
  'BurstCapacityPercentage',
  'MetadataNoToken',
])

export type InstanceMetricName = z.infer<typeof InstanceMetricNameSchema>

export const GetInstanceMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      InstanceMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned.' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetInstanceMetricDataResult = z.infer<typeof GetInstanceMetricDataResultSchema>

export const GetInstanceMetricDataRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the instance for which you want to get metrics data.' }),
  ),
  metricName: z.intersection(
    InstanceMetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid instance metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>BurstCapacityPercentage</code> </b> - The percentage of CPU performance available for your instance to burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst capacity stops accruing when your instance\'s <code>BurstCapacityPercentage</code> reaches 100%. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>BurstCapacityTime</code> </b> - The available amount of time for your instance to burst at 100% CPU utilization. Your instance continuously accrues and consumes burst capacity. Burst capacity time stops accruing when your instance\'s <code>BurstCapacityPercentage</code> metric reaches 100%.</p> <p>Burst capacity time is consumed at the full rate only when your instance operates at 100% CPU utilization. For example, if your instance operates at 50% CPU utilization in the burstable zone for a 5-minute period, then it consumes CPU burst capacity minutes at a 50% rate in that period. Your instance consumed 2 minutes and 30 seconds of CPU burst capacity minutes in the 5-minute period. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of allocated compute units that are currently in use on the instance. This metric identifies the processing power to run the applications on the instance. Tools in your operating system can show a lower percentage than Lightsail when the instance is not allocated a full processor core.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>NetworkIn</code> </b> - The number of bytes received on all network interfaces by the instance. This metric identifies the volume of incoming network traffic to the instance. The number reported is the number of bytes received during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkOut</code> </b> - The number of bytes sent out on all network interfaces by the instance. This metric identifies the volume of outgoing network traffic from the instance. The number reported is the number of bytes sent during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed</code> </b> - Reports whether the instance passed or failed both the instance status check and the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_Instance</code> </b> - Reports whether the instance passed or failed the instance status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_System</code> </b> - Reports whether the instance passed or failed the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>MetadataNoToken</code> </b> - Reports the number of times that the instance metadata service was successfully accessed without a token. This metric determines if there are any processes accessing instance metadata by using Instance Metadata Service Version 1, which doesn\'t use a token. If all requests use token-backed sessions, such as Instance Metadata Service Version 2, then the value is 0.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>The <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code> instance metric data is available in 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300 seconds) granularity.</p>',
      }),
  ),
  startTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The start time of the time period.' }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end time of the time period.' }),
  ),
  unit: z.intersection(
    MetricUnitSchema,
    z
      .any()
      .meta({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units to specify with each available metric, see the <code>metricName</code> parameter.',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
})

export type GetInstanceMetricDataRequest = z.infer<typeof GetInstanceMetricDataRequestSchema>

export const PortStateSchema = z.enum(['open', 'closed'])

export type PortState = z.infer<typeof PortStateSchema>

export const InstancePortStateSchema = z
  .object({
    fromPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    toPort: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        NetworkProtocolSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        PortStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the instance port is <code>open</code> or <code>closed</code>.</p> <note> <p>The port state for Lightsail instances is always <code>open</code>.</p> </note>',
          }),
      )
      .exactOptional(),
    cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    ipv6Cidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          }),
      )
      .exactOptional(),
    cidrListAliases: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes open ports on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  })

export type InstancePortState = z.infer<typeof InstancePortStateSchema>

export const InstancePortStateListSchema = z.array(InstancePortStateSchema)

export type InstancePortStateList = z.infer<typeof InstancePortStateListSchema>

export const GetInstancePortStatesResultSchema = z.object({
  portStates: z
    .intersection(
      InstancePortStateListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the firewall port states for the specified instance.',
        }),
    )
    .exactOptional(),
})

export type GetInstancePortStatesResult = z.infer<typeof GetInstancePortStatesResultSchema>

export const GetInstancePortStatesRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the instance for which to return firewall port states.' }),
  ),
})

export type GetInstancePortStatesRequest = z.infer<typeof GetInstancePortStatesRequestSchema>

export const InstanceSnapshotStateSchema = z.enum(['pending', 'error', 'available'])

export type InstanceSnapshotState = z.infer<typeof InstanceSnapshotStateSchema>

export const InstanceSnapshotSchema = z
  .object({
    name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the snapshot.' }))
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the snapshot (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:InstanceSnapshot/d23b5706-3322-4d83-81e5-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the snapshot was created (e.g., <code>1479907467.024</code>).',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'The region name and Availability Zone where you created the snapshot.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({ description: 'The type of resource (usually <code>InstanceSnapshot</code>).' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        InstanceSnapshotStateSchema,
        z.any().meta({ description: 'The state the snapshot is in.' }),
      )
      .exactOptional(),
    progress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The progress of the snapshot.</p> <note> <p>This is populated only for disk snapshots, and is <code>null</code> for instance snapshots.</p> </note>',
          }),
      )
      .exactOptional(),
    fromAttachedDisks: z
      .intersection(
        DiskListSchema,
        z
          .any()
          .meta({
            description:
              'An array of disk objects containing information about all block storage disks.',
          }),
      )
      .exactOptional(),
    fromInstanceName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The instance from which the snapshot was created.' }),
      )
      .exactOptional(),
    fromInstanceArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the instance from which the snapshot was created (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/64b8404c-ccb1-430b-8daf-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    fromBlueprintId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The blueprint ID from which you created the snapshot (e.g., <code>os_debian_8_3</code>). A blueprint is a virtual private server (or <i>instance</i>) image used to create instances quickly.',
          }),
      )
      .exactOptional(),
    fromBundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The bundle ID from which you created the snapshot (e.g., <code>micro_1_0</code>).',
          }),
      )
      .exactOptional(),
    isFromAutoSnapshot: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
          }),
      )
      .exactOptional(),
    sizeInGb: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The size in GB of the SSD.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an instance snapshot.' })

export type InstanceSnapshot = z.infer<typeof InstanceSnapshotSchema>

export const GetInstanceSnapshotResultSchema = z.object({
  instanceSnapshot: z
    .intersection(
      InstanceSnapshotSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about the results of your get instance snapshot request.',
        }),
    )
    .exactOptional(),
})

export type GetInstanceSnapshotResult = z.infer<typeof GetInstanceSnapshotResultSchema>

export const GetInstanceSnapshotRequestSchema = z.object({
  instanceSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the snapshot for which you are requesting information.' }),
  ),
})

export type GetInstanceSnapshotRequest = z.infer<typeof GetInstanceSnapshotRequestSchema>

export const InstanceSnapshotListSchema = z.array(InstanceSnapshotSchema)

export type InstanceSnapshotList = z.infer<typeof InstanceSnapshotListSchema>

export const GetInstanceSnapshotsResultSchema = z.object({
  instanceSnapshots: z
    .intersection(
      InstanceSnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about the results of your get instance snapshots request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstanceSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetInstanceSnapshotsResult = z.infer<typeof GetInstanceSnapshotsResultSchema>

export const GetInstanceSnapshotsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstanceSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetInstanceSnapshotsRequest = z.infer<typeof GetInstanceSnapshotsRequestSchema>

export const GetInstanceStateResultSchema = z.object({
  state: z
    .intersection(InstanceStateSchema, z.any().meta({ description: 'The state of the instance.' }))
    .exactOptional(),
})

export type GetInstanceStateResult = z.infer<typeof GetInstanceStateResultSchema>

export const GetInstanceStateRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance to get state information about.' }),
  ),
})

export type GetInstanceStateRequest = z.infer<typeof GetInstanceStateRequestSchema>

export const InstanceListSchema = z.array(InstanceSchema)

export type InstanceList = z.infer<typeof InstanceListSchema>

export const GetInstancesResultSchema = z.object({
  instances: z
    .intersection(
      InstanceListSchema,
      z
        .any()
        .meta({
          description: 'An array of key-value pairs containing information about your instances.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstances</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetInstancesResult = z.infer<typeof GetInstancesResultSchema>

export const GetInstancesRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstances</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetInstancesRequest = z.infer<typeof GetInstancesRequestSchema>

export const GetKeyPairResultSchema = z.object({
  keyPair: z
    .intersection(
      KeyPairSchema,
      z
        .any()
        .meta({
          description: 'An array of key-value pairs containing information about the key pair.',
        }),
    )
    .exactOptional(),
})

export type GetKeyPairResult = z.infer<typeof GetKeyPairResultSchema>

export const GetKeyPairRequestSchema = z.object({
  keyPairName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the key pair for which you are requesting information.' }),
  ),
})

export type GetKeyPairRequest = z.infer<typeof GetKeyPairRequestSchema>

export const KeyPairListSchema = z.array(KeyPairSchema)

export type KeyPairList = z.infer<typeof KeyPairListSchema>

export const GetKeyPairsResultSchema = z.object({
  keyPairs: z
    .intersection(
      KeyPairListSchema,
      z
        .any()
        .meta({
          description: 'An array of key-value pairs containing information about the key pairs.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetKeyPairs</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetKeyPairsResult = z.infer<typeof GetKeyPairsResultSchema>

export const GetKeyPairsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetKeyPairs</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  includeDefaultKeyPair: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include the default key pair in the response of your request.',
        }),
    )
    .exactOptional(),
})

export type GetKeyPairsRequest = z.infer<typeof GetKeyPairsRequestSchema>

export const LoadBalancerStateSchema = z.enum([
  'active',
  'provisioning',
  'active_impaired',
  'failed',
  'unknown',
])

export type LoadBalancerState = z.infer<typeof LoadBalancerStateSchema>

export const LoadBalancerProtocolSchema = z.enum(['HTTP_HTTPS', 'HTTP'])

export type LoadBalancerProtocol = z.infer<typeof LoadBalancerProtocolSchema>

export const PortListSchema = z.array(PortSchema)

export type PortList = z.infer<typeof PortListSchema>

export const InstanceHealthStateSchema = z.enum([
  'initial',
  'healthy',
  'unhealthy',
  'unused',
  'draining',
  'unavailable',
])

export type InstanceHealthState = z.infer<typeof InstanceHealthStateSchema>

export const InstanceHealthReasonSchema = z.enum([
  'Lb.RegistrationInProgress',
  'Lb.InitialHealthChecking',
  'Lb.InternalError',
  'Instance.ResponseCodeMismatch',
  'Instance.Timeout',
  'Instance.FailedHealthChecks',
  'Instance.NotRegistered',
  'Instance.NotInUse',
  'Instance.DeregistrationInProgress',
  'Instance.InvalidState',
  'Instance.IpUnusable',
])

export type InstanceHealthReason = z.infer<typeof InstanceHealthReasonSchema>

export const InstanceHealthSummarySchema = z
  .object({
    instanceName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Lightsail instance for which you are requesting health check data.',
          }),
      )
      .exactOptional(),
    instanceHealth: z
      .intersection(
        InstanceHealthStateSchema,
        z
          .any()
          .meta({ description: 'Describes the overall instance health. Valid values are below.' }),
      )
      .exactOptional(),
    instanceHealthReason: z
      .intersection(
        InstanceHealthReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>More information about the instance health. If the <code>instanceHealth</code> is <code>healthy</code>, then an <code>instanceHealthReason</code> value is not provided.</p> <p>If <b> <code>instanceHealth</code> </b> is <code>initial</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Lb.RegistrationInProgress</code> </b> - The target instance is in the process of being registered with the load balancer.</p> </li> <li> <p> <b> <code>Lb.InitialHealthChecking</code> </b> - The Lightsail load balancer is still sending the target instance the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unhealthy</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.ResponseCodeMismatch</code> </b> - The health checks did not return an expected HTTP code.</p> </li> <li> <p> <b> <code>Instance.Timeout</code> </b> - The health check requests timed out.</p> </li> <li> <p> <b> <code>Instance.FailedHealthChecks</code> </b> - The health checks failed because the connection to the target instance timed out, the target instance response was malformed, or the target instance failed the health check for an unknown reason.</p> </li> <li> <p> <b> <code>Lb.InternalError</code> </b> - The health checks failed due to an internal error.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unused</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.NotRegistered</code> </b> - The target instance is not registered with the target group.</p> </li> <li> <p> <b> <code>Instance.NotInUse</code> </b> - The target group is not used by any load balancer, or the target instance is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <b> <code>Instance.IpUnusable</code> </b> - The target IP address is reserved for use by a Lightsail load balancer.</p> </li> <li> <p> <b> <code>Instance.InvalidState</code> </b> - The target is in the stopped or terminated state.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>draining</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.DeregistrationInProgress</code> </b> - The target instance is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes information about the health of the instance.' })

export type InstanceHealthSummary = z.infer<typeof InstanceHealthSummarySchema>

export const InstanceHealthSummaryListSchema = z.array(InstanceHealthSummarySchema)

export type InstanceHealthSummaryList = z.infer<typeof InstanceHealthSummaryListSchema>

export const LoadBalancerTlsCertificateSummarySchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the SSL/TLS certificate.' }),
      )
      .exactOptional(),
    isAttached: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a summary of SSL/TLS certificate metadata.' })

export type LoadBalancerTlsCertificateSummary = z.infer<
  typeof LoadBalancerTlsCertificateSummarySchema
>

export const LoadBalancerTlsCertificateSummaryListSchema = z.array(
  LoadBalancerTlsCertificateSummarySchema,
)

export type LoadBalancerTlsCertificateSummaryList = z.infer<
  typeof LoadBalancerTlsCertificateSummaryListSchema
>

export const LoadBalancerConfigurationOptionsSchema = z.record(z.string(), StringSchema)

export type LoadBalancerConfigurationOptions = z.infer<
  typeof LoadBalancerConfigurationOptionsSchema
>

export const LoadBalancerSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the load balancer (e.g., <code>my-load-balancer</code>).',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The date when your load balancer was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The AWS Region where your load balancer was created (e.g., <code>us-east-2a</code>). Lightsail automatically creates your load balancer across Availability Zones.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type (e.g., <code>LoadBalancer</code>.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    dnsName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The DNS name of your Lightsail load balancer.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        LoadBalancerStateSchema,
        z.any().meta({ description: 'The status of your load balancer. Valid values are below.' }),
      )
      .exactOptional(),
    protocol: z
      .intersection(
        LoadBalancerProtocolSchema,
        z
          .any()
          .meta({
            description:
              "<p>The protocol you have enabled for your load balancer. Valid values are below.</p> <p>You can't just have <code>HTTP_HTTPS</code>, but you can have just <code>HTTP</code>.</p>",
          }),
      )
      .exactOptional(),
    publicPorts: z
      .intersection(
        PortListSchema,
        z
          .any()
          .meta({
            description:
              'An array of public port settings for your load balancer. For HTTP, use port 80. For HTTPS, use port 443.',
          }),
      )
      .exactOptional(),
    healthCheckPath: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The path you specified to perform your health checks. If no path is specified, the load balancer tries to make a request to the default (root) page.',
          }),
      )
      .exactOptional(),
    instancePort: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "The port where the load balancer will direct traffic to your Lightsail instances. For HTTP traffic, it's port 80. For HTTPS traffic, it's port 443.",
          }),
      )
      .exactOptional(),
    instanceHealthSummary: z
      .intersection(
        InstanceHealthSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'An array of InstanceHealthSummary objects describing the health of the load balancer.',
          }),
      )
      .exactOptional(),
    tlsCertificateSummaries: z
      .intersection(
        LoadBalancerTlsCertificateSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'An array of LoadBalancerTlsCertificateSummary objects that provide additional information about the SSL/TLS certificates. For example, if <code>true</code>, the certificate is attached to the load balancer.',
          }),
      )
      .exactOptional(),
    configurationOptions: z
      .intersection(
        LoadBalancerConfigurationOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A string to string map of the configuration options for your load balancer. Valid values are listed below.',
          }),
      )
      .exactOptional(),
    ipAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IP address type of the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          }),
      )
      .exactOptional(),
    httpsRedirectionEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.',
          }),
      )
      .exactOptional(),
    tlsPolicyName: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the TLS security policy for the load balancer.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a load balancer.' })

export type LoadBalancer = z.infer<typeof LoadBalancerSchema>

export const GetLoadBalancerResultSchema = z.object({
  loadBalancer: z
    .intersection(
      LoadBalancerSchema,
      z.any().meta({ description: 'An object containing information about your load balancer.' }),
    )
    .exactOptional(),
})

export type GetLoadBalancerResult = z.infer<typeof GetLoadBalancerResultSchema>

export const GetLoadBalancerRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the load balancer.' }),
  ),
})

export type GetLoadBalancerRequest = z.infer<typeof GetLoadBalancerRequestSchema>

export const LoadBalancerMetricNameSchema = z.enum([
  'ClientTLSNegotiationErrorCount',
  'HealthyHostCount',
  'UnhealthyHostCount',
  'HTTPCode_LB_4XX_Count',
  'HTTPCode_LB_5XX_Count',
  'HTTPCode_Instance_2XX_Count',
  'HTTPCode_Instance_3XX_Count',
  'HTTPCode_Instance_4XX_Count',
  'HTTPCode_Instance_5XX_Count',
  'InstanceResponseTime',
  'RejectedConnectionCount',
  'RequestCount',
])

export type LoadBalancerMetricName = z.infer<typeof LoadBalancerMetricNameSchema>

export const GetLoadBalancerMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      LoadBalancerMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned.' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetLoadBalancerMetricDataResult = z.infer<typeof GetLoadBalancerMetricDataResultSchema>

export const GetLoadBalancerMetricDataRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the load balancer.' }),
  ),
  metricName: z.intersection(
    LoadBalancerMetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid load balancer metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>ClientTLSNegotiationErrorCount</code> </b> - The number of TLS connections initiated by the client that did not establish a session with the load balancer due to a TLS error generated by the load balancer. Possible causes include a mismatch of ciphers or protocols.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HealthyHostCount</code> </b> - The number of target instances that are considered healthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_2XX_Count</code> </b> - The number of HTTP 2XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_3XX_Count</code> </b> - The number of HTTP 3XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_4XX_Count</code> </b> - The number of HTTP 4XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_5XX_Count</code> </b> - The number of HTTP 5XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_4XX_Count</code> </b> - The number of HTTP 4XX client error codes that originated from the load balancer. Client errors are generated when requests are malformed or incomplete. These requests were not received by the target instance. This count does not include response codes generated by the target instances.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_5XX_Count</code> </b> - The number of HTTP 5XX server error codes that originated from the load balancer. This does not include any response codes generated by the target instance. This metric is reported if there are no healthy instances attached to the load balancer, or if the request rate exceeds the capacity of the instances (spillover) or the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>InstanceResponseTime</code> </b> - The time elapsed, in seconds, after the request leaves the load balancer until a response from the target instance is received.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>RejectedConnectionCount</code> </b> - The number of connections that were rejected because the load balancer had reached its maximum number of connections.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>RequestCount</code> </b> - The number of requests processed over IPv4. This count includes only the requests with a response generated by a target instance of the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>UnhealthyHostCount</code> </b> - The number of target instances that are considered unhealthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z.any().meta({ description: 'The granularity, in seconds, of the returned data points.' }),
  ),
  startTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The start time of the period.' }),
  ),
  endTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The end time of the period.' }),
  ),
  unit: z.intersection(
    MetricUnitSchema,
    z
      .any()
      .meta({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
})

export type GetLoadBalancerMetricDataRequest = z.infer<
  typeof GetLoadBalancerMetricDataRequestSchema
>

export const LoadBalancerTlsCertificateStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
  'UNKNOWN',
])

export type LoadBalancerTlsCertificateStatus = z.infer<
  typeof LoadBalancerTlsCertificateStatusSchema
>

export const LoadBalancerTlsCertificateDomainStatusSchema = z.enum([
  'PENDING_VALIDATION',
  'FAILED',
  'SUCCESS',
])

export type LoadBalancerTlsCertificateDomainStatus = z.infer<
  typeof LoadBalancerTlsCertificateDomainStatusSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema = z.enum([
  'SUCCEEDED',
  'STARTED',
  'FAILED',
])

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode = z.infer<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateSchema = z
  .object({
    code: z
      .intersection(
        LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation record addition failed.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message that describes the reason for the status code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
  })

export type LoadBalancerTlsCertificateDnsRecordCreationState = z.infer<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A fully qualified domain name in the certificate. For example, <code>example.com</code>.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of validation record. For example, <code>CNAME</code> for domain validation.',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The value for that type.' }))
      .exactOptional(),
    validationStatus: z
      .intersection(
        LoadBalancerTlsCertificateDomainStatusSchema,
        z.any().meta({ description: 'The validation status. Valid values are listed below.' }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description: 'The domain name against which your SSL/TLS certificate was validated.',
          }),
      )
      .exactOptional(),
    dnsRecordCreationState: z
      .intersection(
        LoadBalancerTlsCertificateDnsRecordCreationStateSchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of a domain to validate domain ownership.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the validation record of each domain name in the SSL/TLS certificate.',
  })

export type LoadBalancerTlsCertificateDomainValidationRecord = z.infer<
  typeof LoadBalancerTlsCertificateDomainValidationRecordSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordListSchema = z.array(
  LoadBalancerTlsCertificateDomainValidationRecordSchema,
)

export type LoadBalancerTlsCertificateDomainValidationRecordList = z.infer<
  typeof LoadBalancerTlsCertificateDomainValidationRecordListSchema
>

export const LoadBalancerTlsCertificateFailureReasonSchema = z.enum([
  'NO_AVAILABLE_CONTACTS',
  'ADDITIONAL_VERIFICATION_REQUIRED',
  'DOMAIN_NOT_ALLOWED',
  'INVALID_PUBLIC_DOMAIN',
  'OTHER',
])

export type LoadBalancerTlsCertificateFailureReason = z.infer<
  typeof LoadBalancerTlsCertificateFailureReasonSchema
>

export const LoadBalancerTlsCertificateRenewalStatusSchema = z.enum([
  'PENDING_AUTO_RENEWAL',
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type LoadBalancerTlsCertificateRenewalStatus = z.infer<
  typeof LoadBalancerTlsCertificateRenewalStatusSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionSchema = z
  .object({
    domainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({ description: 'The fully qualified domain name in the certificate request.' }),
      )
      .exactOptional(),
    validationStatus: z
      .intersection(
        LoadBalancerTlsCertificateDomainStatusSchema,
        z
          .any()
          .meta({
            description: 'The status of the domain validation. Valid values are listed below.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the domain names on an SSL/TLS certificate that you will use to validate domain ownership.',
  })

export type LoadBalancerTlsCertificateDomainValidationOption = z.infer<
  typeof LoadBalancerTlsCertificateDomainValidationOptionSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionListSchema = z.array(
  LoadBalancerTlsCertificateDomainValidationOptionSchema,
)

export type LoadBalancerTlsCertificateDomainValidationOptionList = z.infer<
  typeof LoadBalancerTlsCertificateDomainValidationOptionListSchema
>

export const LoadBalancerTlsCertificateRenewalSummarySchema = z
  .object({
    renewalStatus: z
      .intersection(
        LoadBalancerTlsCertificateRenewalStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    domainValidationOptions: z
      .intersection(
        LoadBalancerTlsCertificateDomainValidationOptionListSchema,
        z
          .any()
          .meta({
            description:
              "Contains information about the validation of each domain name in the certificate, as it pertains to Lightsail's managed renewal. This is different from the initial validation that occurs as a result of the RequestCertificate request.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains information about the status of Lightsail's managed renewal for the certificate.</p> <p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names in the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names in the certificate. You must take action to validate these domain names or the certificate won't be renewed. If you used DNS validation, check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
  })

export type LoadBalancerTlsCertificateRenewalSummary = z.infer<
  typeof LoadBalancerTlsCertificateRenewalSummarySchema
>

export const LoadBalancerTlsCertificateRevocationReasonSchema = z.enum([
  'UNSPECIFIED',
  'KEY_COMPROMISE',
  'CA_COMPROMISE',
  'AFFILIATION_CHANGED',
  'SUPERCEDED',
  'CESSATION_OF_OPERATION',
  'CERTIFICATE_HOLD',
  'REMOVE_FROM_CRL',
  'PRIVILEGE_WITHDRAWN',
  'A_A_COMPROMISE',
])

export type LoadBalancerTlsCertificateRevocationReason = z.infer<
  typeof LoadBalancerTlsCertificateRevocationReasonSchema
>

export const LoadBalancerTlsCertificateSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the SSL/TLS certificate (e.g., <code>my-certificate</code>).',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SSL/TLS certificate.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer or SSL/TLS certificate. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The time when you created your SSL/TLS certificate.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Region and Availability Zone where you created your certificate.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The resource type (e.g., <code>LoadBalancerTlsCertificate</code>).</p> <ul> <li> <p> <b> <code>Instance</code> </b> - A Lightsail instance (a virtual private server)</p> </li> <li> <p> <b> <code>StaticIp</code> </b> - A static IP address</p> </li> <li> <p> <b> <code>KeyPair</code> </b> - The key pair used to connect to a Lightsail instance</p> </li> <li> <p> <b> <code>InstanceSnapshot</code> </b> - A Lightsail instance snapshot</p> </li> <li> <p> <b> <code>Domain</code> </b> - A DNS zone</p> </li> <li> <p> <b> <code>PeeredVpc</code> </b> - A peered VPC</p> </li> <li> <p> <b> <code>LoadBalancer</code> </b> - A Lightsail load balancer</p> </li> <li> <p> <b> <code>LoadBalancerTlsCertificate</code> </b> - An SSL/TLS certificate associated with a Lightsail load balancer</p> </li> <li> <p> <b> <code>Disk</code> </b> - A Lightsail block storage disk</p> </li> <li> <p> <b> <code>DiskSnapshot</code> </b> - A block storage disk snapshot</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    loadBalancerName: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The load balancer name where your SSL/TLS certificate is attached.',
          }),
      )
      .exactOptional(),
    isAttached: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        LoadBalancerTlsCertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              'The validation status of the SSL/TLS certificate. Valid values are below.',
          }),
      )
      .exactOptional(),
    domainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The domain name for your SSL/TLS certificate.' }),
      )
      .exactOptional(),
    domainValidationRecords: z
      .intersection(
        LoadBalancerTlsCertificateDomainValidationRecordListSchema,
        z
          .any()
          .meta({
            description:
              'An array of LoadBalancerTlsCertificateDomainValidationRecord objects describing the records.',
          }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        LoadBalancerTlsCertificateFailureReasonSchema,
        z
          .any()
          .meta({
            description:
              '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> to contact AWS Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    issuedAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The time when the SSL/TLS certificate was issued.' }),
      )
      .exactOptional(),
    issuer: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The issuer of the certificate.' }),
      )
      .exactOptional(),
    keyAlgorithm: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The algorithm used to generate the key pair (the public and private key).',
          }),
      )
      .exactOptional(),
    notAfter: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the SSL/TLS certificate expires.' }),
      )
      .exactOptional(),
    notBefore: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the SSL/TLS certificate is first valid.' }),
      )
      .exactOptional(),
    renewalSummary: z
      .intersection(
        LoadBalancerTlsCertificateRenewalSummarySchema,
        z
          .any()
          .meta({
            description:
              'An object that describes the status of the certificate renewal managed by Lightsail.',
          }),
      )
      .exactOptional(),
    revocationReason: z
      .intersection(
        LoadBalancerTlsCertificateRevocationReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          }),
      )
      .exactOptional(),
    revokedAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          }),
      )
      .exactOptional(),
    serial: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The serial number of the certificate.' }),
      )
      .exactOptional(),
    signatureAlgorithm: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The algorithm that was used to sign the certificate.' }),
      )
      .exactOptional(),
    subject: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the entity that is associated with the public key contained in the certificate.',
          }),
      )
      .exactOptional(),
    subjectAlternativeNames: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a load balancer SSL/TLS certificate.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p>',
  })

export type LoadBalancerTlsCertificate = z.infer<typeof LoadBalancerTlsCertificateSchema>

export const LoadBalancerTlsCertificateListSchema = z.array(LoadBalancerTlsCertificateSchema)

export type LoadBalancerTlsCertificateList = z.infer<typeof LoadBalancerTlsCertificateListSchema>

export const GetLoadBalancerTlsCertificatesResultSchema = z.object({
  tlsCertificates: z
    .intersection(
      LoadBalancerTlsCertificateListSchema,
      z
        .any()
        .meta({
          description:
            'An array of LoadBalancerTlsCertificate objects describing your SSL/TLS certificates.',
        }),
    )
    .exactOptional(),
})

export type GetLoadBalancerTlsCertificatesResult = z.infer<
  typeof GetLoadBalancerTlsCertificatesResultSchema
>

export const GetLoadBalancerTlsCertificatesRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the load balancer you associated with your SSL/TLS certificate.',
      }),
  ),
})

export type GetLoadBalancerTlsCertificatesRequest = z.infer<
  typeof GetLoadBalancerTlsCertificatesRequestSchema
>

export const LoadBalancerTlsPolicySchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the TLS security policy.' }),
      )
      .exactOptional(),
    isDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether the TLS security policy is the default.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the TLS security policy.' }),
      )
      .exactOptional(),
    protocols: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The protocols used in a given TLS security policy.' }),
      )
      .exactOptional(),
    ciphers: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ciphers used by the TLS security policy.</p> <p>The ciphers are listed in order of preference.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes the TLS security policies that are available for Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  })

export type LoadBalancerTlsPolicy = z.infer<typeof LoadBalancerTlsPolicySchema>

export const LoadBalancerTlsPolicyListSchema = z.array(LoadBalancerTlsPolicySchema)

export type LoadBalancerTlsPolicyList = z.infer<typeof LoadBalancerTlsPolicyListSchema>

export const GetLoadBalancerTlsPoliciesResultSchema = z.object({
  tlsPolicies: z
    .intersection(
      LoadBalancerTlsPolicyListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the TLS security policies that are available.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancerTlsPolicies</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLoadBalancerTlsPoliciesResult = z.infer<
  typeof GetLoadBalancerTlsPoliciesResultSchema
>

export const GetLoadBalancerTlsPoliciesRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancerTlsPolicies</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLoadBalancerTlsPoliciesRequest = z.infer<
  typeof GetLoadBalancerTlsPoliciesRequestSchema
>

export const LoadBalancerListSchema = z.array(LoadBalancerSchema)

export type LoadBalancerList = z.infer<typeof LoadBalancerListSchema>

export const GetLoadBalancersResultSchema = z.object({
  loadBalancers: z
    .intersection(
      LoadBalancerListSchema,
      z
        .any()
        .meta({ description: 'An array of LoadBalancer objects describing your load balancers.' }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancers</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLoadBalancersResult = z.infer<typeof GetLoadBalancersResultSchema>

export const GetLoadBalancersRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancers</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetLoadBalancersRequest = z.infer<typeof GetLoadBalancersRequestSchema>

export const GetOperationResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type GetOperationResult = z.infer<typeof GetOperationResultSchema>

export const GetOperationRequestSchema = z.object({
  operationId: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'A GUID used to identify the operation.' }),
  ),
})

export type GetOperationRequest = z.infer<typeof GetOperationRequestSchema>

export const GetOperationsResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperations</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetOperationsResult = z.infer<typeof GetOperationsResultSchema>

export const GetOperationsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperations</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetOperationsRequest = z.infer<typeof GetOperationsRequestSchema>

export const GetOperationsForResourceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
  nextPageCount: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Deprecated) Returns the number of pages of results that remain.</p> <note> <p>In releases prior to June 12, 2017, this parameter returned <code>null</code> by the API. It is now deprecated, and the API returns the <code>next page token</code> parameter instead.</p> </note>',
          deprecated: true,
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperationsForResource</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetOperationsForResourceResult = z.infer<typeof GetOperationsForResourceResultSchema>

export const GetOperationsForResourceRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the resource for which you are requesting information.' }),
  ),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperationsForResource</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetOperationsForResourceRequest = z.infer<typeof GetOperationsForResourceRequestSchema>

export const AvailabilityZoneSchema = z
  .object({
    zoneName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Availability Zone. The format is <code>us-east-2a</code> (case-sensitive).',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The state of the Availability Zone.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an Availability Zone. This is returned only as part of a <code>GetRegions</code> request.',
  })

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = z.array(AvailabilityZoneSchema)

export type AvailabilityZoneList = z.infer<typeof AvailabilityZoneListSchema>

export const RegionSchema = z
  .object({
    continentCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The continent code (e.g., <code>NA</code>, meaning North America).',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the Amazon Web Services Region (e.g., <code>This region is recommended to serve users in the eastern United States and eastern Canada</code>).',
          }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The display name (e.g., <code>Ohio</code>).' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        RegionNameSchema,
        z.any().meta({ description: 'The region name (e.g., <code>us-east-2</code>).' }),
      )
      .exactOptional(),
    availabilityZones: z
      .intersection(
        AvailabilityZoneListSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zones. Follows the format <code>us-east-2a</code> (case-sensitive).',
          }),
      )
      .exactOptional(),
    relationalDatabaseAvailabilityZones: z
      .intersection(
        AvailabilityZoneListSchema,
        z
          .any()
          .meta({
            description:
              'The Availability Zones for databases. Follows the format <code>us-east-2a</code> (case-sensitive).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the Amazon Web Services Region.' })

export type Region = z.infer<typeof RegionSchema>

export const RegionListSchema = z.array(RegionSchema)

export type RegionList = z.infer<typeof RegionListSchema>

export const GetRegionsResultSchema = z.object({
  regions: z
    .intersection(
      RegionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about your get regions request.',
        }),
    )
    .exactOptional(),
})

export type GetRegionsResult = z.infer<typeof GetRegionsResultSchema>

export const GetRegionsRequestSchema = z.object({
  includeAvailabilityZones: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value indicating whether to also include Availability Zones in your get regions request. Availability Zones are indicated with a letter: e.g., <code>us-east-2a</code>.',
        }),
    )
    .exactOptional(),
  includeRelationalDatabaseAvailabilityZones: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value indicating whether to also include Availability Zones for databases in your get regions request. Availability Zones are indicated with a letter (e.g., <code>us-east-2a</code>).',
        }),
    )
    .exactOptional(),
})

export type GetRegionsRequest = z.infer<typeof GetRegionsRequestSchema>

export const RelationalDatabaseHardwareSchema = z
  .object({
    cpuCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of vCPUs for the database.' }),
      )
      .exactOptional(),
    diskSizeInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The size of the disk for the database.' }),
      )
      .exactOptional(),
    ramSizeInGb: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The amount of RAM in GB for the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the hardware of a database.' })

export type RelationalDatabaseHardware = z.infer<typeof RelationalDatabaseHardwareSchema>

export const PendingModifiedRelationalDatabaseValuesSchema = z
  .object({
    masterUserPassword: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The password for the master user of the database.' }),
      )
      .exactOptional(),
    engineVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The database engine version.' }))
      .exactOptional(),
    backupRetentionEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether automated backup retention is enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a pending database value modification.' })

export type PendingModifiedRelationalDatabaseValues = z.infer<
  typeof PendingModifiedRelationalDatabaseValuesSchema
>

export const RelationalDatabaseEndpointSchema = z
  .object({
    port: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'Specifies the port that the database is listening on.' }),
      )
      .exactOptional(),
    address: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Specifies the DNS address of the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an endpoint for a database.' })

export type RelationalDatabaseEndpoint = z.infer<typeof RelationalDatabaseEndpointSchema>

export const PendingMaintenanceActionSchema = z
  .object({
    action: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The type of pending database maintenance action.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'Additional detail about the pending database maintenance action.',
          }),
      )
      .exactOptional(),
    currentApplyDate: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({ description: 'The effective date of the pending database maintenance action.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a pending database maintenance action.' })

export type PendingMaintenanceAction = z.infer<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionListSchema = z.array(PendingMaintenanceActionSchema)

export type PendingMaintenanceActionList = z.infer<typeof PendingMaintenanceActionListSchema>

export const RelationalDatabaseSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The unique name of the database resource in Lightsail.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the database.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code for the database. Include this code in your email to support when you have questions about a database in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when the database was created. Formatted in Unix time.',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'The Region name and Availability Zone where the database is located.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Lightsail resource type for the database (for example, <code>RelationalDatabase</code>).',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    relationalDatabaseBlueprintId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The blueprint ID for the database. A blueprint describes the major engine version of a database.',
          }),
      )
      .exactOptional(),
    relationalDatabaseBundleId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The bundle ID for the database. A bundle describes the performance specifications for your database.',
          }),
      )
      .exactOptional(),
    masterDatabaseName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the master database created when the Lightsail database resource is created.',
          }),
      )
      .exactOptional(),
    hardware: z
      .intersection(
        RelationalDatabaseHardwareSchema,
        z.any().meta({ description: 'Describes the hardware of the database.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Describes the current state of the database.' }),
      )
      .exactOptional(),
    secondaryAvailabilityZone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the secondary Availability Zone of a high availability database.</p> <p>The secondary database is used for failover support of a high availability database.</p>',
          }),
      )
      .exactOptional(),
    backupRetentionEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether automated backup retention is enabled for the database.',
          }),
      )
      .exactOptional(),
    pendingModifiedValues: z
      .intersection(
        PendingModifiedRelationalDatabaseValuesSchema,
        z.any().meta({ description: 'Describes pending database value modifications.' }),
      )
      .exactOptional(),
    engine: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The database software (for example, <code>MySQL</code>).' }),
      )
      .exactOptional(),
    engineVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'The database engine version (for example, <code>5.7.23</code>).' }),
      )
      .exactOptional(),
    latestRestorableTime: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The latest point in time to which the database can be restored. Formatted in Unix time.',
          }),
      )
      .exactOptional(),
    masterUsername: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The master user name of the database.' }),
      )
      .exactOptional(),
    parameterApplyStatus: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The status of parameter updates for the database.' }),
      )
      .exactOptional(),
    preferredBackupWindow: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The daily time range during which automated backups are created for the database (for example, <code>16:00-16:30</code>).',
          }),
      )
      .exactOptional(),
    preferredMaintenanceWindow: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The weekly time range during which system maintenance can occur on the database.</p> <p>In the format <code>ddd:hh24:mi-ddd:hh24:mi</code>. For example, <code>Tue:17:00-Tue:17:30</code>.</p>',
          }),
      )
      .exactOptional(),
    publiclyAccessible: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the database is publicly accessible.',
          }),
      )
      .exactOptional(),
    masterEndpoint: z
      .intersection(
        RelationalDatabaseEndpointSchema,
        z.any().meta({ description: 'The master endpoint for the database.' }),
      )
      .exactOptional(),
    pendingMaintenanceActions: z
      .intersection(
        PendingMaintenanceActionListSchema,
        z
          .any()
          .meta({ description: 'Describes the pending maintenance actions for the database.' }),
      )
      .exactOptional(),
    caCertificateIdentifier: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The certificate associated with the database.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a database.' })

export type RelationalDatabase = z.infer<typeof RelationalDatabaseSchema>

export const GetRelationalDatabaseResultSchema = z.object({
  relationalDatabase: z
    .intersection(
      RelationalDatabaseSchema,
      z.any().meta({ description: 'An object describing the specified database.' }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseResult = z.infer<typeof GetRelationalDatabaseResultSchema>

export const GetRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the database that you are looking up.' }),
  ),
})

export type GetRelationalDatabaseRequest = z.infer<typeof GetRelationalDatabaseRequestSchema>

export const RelationalDatabaseEngineSchema = z.literal('mysql')

export type RelationalDatabaseEngine = z.infer<typeof RelationalDatabaseEngineSchema>

export const RelationalDatabaseBlueprintSchema = z
  .object({
    blueprintId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID for the database blueprint.' }),
      )
      .exactOptional(),
    engine: z
      .intersection(
        RelationalDatabaseEngineSchema,
        z
          .any()
          .meta({
            description:
              'The database software of the database blueprint (for example, <code>MySQL</code>).',
          }),
      )
      .exactOptional(),
    engineVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine version for the database blueprint (for example, <code>5.7.23</code>).',
          }),
      )
      .exactOptional(),
    engineDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The description of the database engine for the database blueprint.',
          }),
      )
      .exactOptional(),
    engineVersionDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the database engine version for the database blueprint.',
          }),
      )
      .exactOptional(),
    isEngineDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the engine version is the default for the database blueprint.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a database image, or blueprint. A blueprint describes the major engine version of a database.',
  })

export type RelationalDatabaseBlueprint = z.infer<typeof RelationalDatabaseBlueprintSchema>

export const RelationalDatabaseBlueprintListSchema = z.array(RelationalDatabaseBlueprintSchema)

export type RelationalDatabaseBlueprintList = z.infer<typeof RelationalDatabaseBlueprintListSchema>

export const GetRelationalDatabaseBlueprintsResultSchema = z.object({
  blueprints: z
    .intersection(
      RelationalDatabaseBlueprintListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database blueprints request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseBlueprintsResult = z.infer<
  typeof GetRelationalDatabaseBlueprintsResultSchema
>

export const GetRelationalDatabaseBlueprintsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseBlueprintsRequest = z.infer<
  typeof GetRelationalDatabaseBlueprintsRequestSchema
>

export const RelationalDatabaseBundleSchema = z
  .object({
    bundleId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the database bundle.' }))
      .exactOptional(),
    name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name for the database bundle.' }),
      )
      .exactOptional(),
    price: z
      .intersection(
        FloatSchema,
        z.any().meta({ description: 'The cost of the database bundle in US currency.' }),
      )
      .exactOptional(),
    ramSizeInGb: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'The amount of RAM in GB (for example, <code>2.0</code>) for the database bundle.',
          }),
      )
      .exactOptional(),
    diskSizeInGb: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The size of the disk for the database bundle.' }),
      )
      .exactOptional(),
    transferPerMonthInGb: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The data transfer rate per month in GB for the database bundle.' }),
      )
      .exactOptional(),
    cpuCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of virtual CPUs (vCPUs) for the database bundle.' }),
      )
      .exactOptional(),
    isEncrypted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the database bundle is encrypted.',
          }),
      )
      .exactOptional(),
    isActive: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the database bundle is active.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a database bundle. A bundle describes the performance specifications of the database.',
  })

export type RelationalDatabaseBundle = z.infer<typeof RelationalDatabaseBundleSchema>

export const RelationalDatabaseBundleListSchema = z.array(RelationalDatabaseBundleSchema)

export type RelationalDatabaseBundleList = z.infer<typeof RelationalDatabaseBundleListSchema>

export const GetRelationalDatabaseBundlesResultSchema = z.object({
  bundles: z
    .intersection(
      RelationalDatabaseBundleListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database bundles request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseBundlesResult = z.infer<
  typeof GetRelationalDatabaseBundlesResultSchema
>

export const GetRelationalDatabaseBundlesRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
  includeInactive: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseBundlesRequest = z.infer<
  typeof GetRelationalDatabaseBundlesRequestSchema
>

export const RelationalDatabaseEventSchema = z
  .object({
    resource: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The database that the database event relates to.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the database event was created.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message of the database event.' }),
      )
      .exactOptional(),
    eventCategories: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The category that the database event belongs to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an event for a database.' })

export type RelationalDatabaseEvent = z.infer<typeof RelationalDatabaseEventSchema>

export const RelationalDatabaseEventListSchema = z.array(RelationalDatabaseEventSchema)

export type RelationalDatabaseEventList = z.infer<typeof RelationalDatabaseEventListSchema>

export const GetRelationalDatabaseEventsResultSchema = z.object({
  relationalDatabaseEvents: z
    .intersection(
      RelationalDatabaseEventListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database events request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseEvents</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseEventsResult = z.infer<
  typeof GetRelationalDatabaseEventsResultSchema
>

export const GetRelationalDatabaseEventsRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the database from which to get events.' }),
  ),
  durationInMinutes: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of minutes in the past from which to retrieve events. For example, to get all events from the past 2 hours, enter 120.</p> <p>Default: <code>60</code> </p> <p>The minimum is 1 and the maximum is 14 days (20160 minutes).</p>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseEvents</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseEventsRequest = z.infer<
  typeof GetRelationalDatabaseEventsRequestSchema
>

export const LogEventSchema = z
  .object({
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the database log event was created.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The message of the database log event.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a database log event.' })

export type LogEvent = z.infer<typeof LogEventSchema>

export const LogEventListSchema = z.array(LogEventSchema)

export type LogEventList = z.infer<typeof LogEventListSchema>

export const GetRelationalDatabaseLogEventsResultSchema = z.object({
  resourceLogEvents: z
    .intersection(
      LogEventListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database log events request.',
        }),
    )
    .exactOptional(),
  nextBackwardToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for advancing to the previous page of results from your get relational database log events request.',
        }),
    )
    .exactOptional(),
  nextForwardToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for advancing to the next page of results from your get relational database log events request.',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseLogEventsResult = z.infer<
  typeof GetRelationalDatabaseLogEventsResultSchema
>

export const GetRelationalDatabaseLogEventsRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database for which to get log events.' }),
  ),
  logStreamName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the log stream.</p> <p>Use the <code>get relational database log streams</code> operation to get a list of available log streams.</p>',
      }),
  ),
  startTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The start of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The end of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  startFromHead: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Parameter to specify if the log should start from head or tail. If <code>true</code> is specified, the log event starts from the head of the log. If <code>false</code> is specified, the log event starts from the tail of the log.</p> <note> <p>For PostgreSQL, the default value of <code>false</code> is the only option available.</p> </note>',
        }),
    )
    .exactOptional(),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next or previous page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseLogEvents</code> request. If your results are paginated, the response will return a next forward token and/or next backward token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseLogEventsRequest = z.infer<
  typeof GetRelationalDatabaseLogEventsRequestSchema
>

export const GetRelationalDatabaseLogStreamsResultSchema = z.object({
  logStreams: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database log streams request.',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseLogStreamsResult = z.infer<
  typeof GetRelationalDatabaseLogStreamsResultSchema
>

export const GetRelationalDatabaseLogStreamsRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database for which to get log streams.' }),
  ),
})

export type GetRelationalDatabaseLogStreamsRequest = z.infer<
  typeof GetRelationalDatabaseLogStreamsRequestSchema
>

export const GetRelationalDatabaseMasterUserPasswordResultSchema = z.object({
  masterUserPassword: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description: 'The master user password for the <code>password version</code> specified.',
        }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp when the specified version of the master user password was created.',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseMasterUserPasswordResult = z.infer<
  typeof GetRelationalDatabaseMasterUserPasswordResultSchema
>

export const RelationalDatabasePasswordVersionSchema = z.enum(['CURRENT', 'PREVIOUS', 'PENDING'])

export type RelationalDatabasePasswordVersion = z.infer<
  typeof RelationalDatabasePasswordVersionSchema
>

export const GetRelationalDatabaseMasterUserPasswordRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of your database for which to get the master user password.',
      }),
  ),
  passwordVersion: z
    .intersection(
      RelationalDatabasePasswordVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password version to return.</p> <p>Specifying <code>CURRENT</code> or <code>PREVIOUS</code> returns the current or previous passwords respectively. Specifying <code>PENDING</code> returns the newest version of the password that will rotate to <code>CURRENT</code>. After the <code>PENDING</code> password rotates to <code>CURRENT</code>, the <code>PENDING</code> password is no longer available.</p> <p>Default: <code>CURRENT</code> </p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseMasterUserPasswordRequest = z.infer<
  typeof GetRelationalDatabaseMasterUserPasswordRequestSchema
>

export const RelationalDatabaseMetricNameSchema = z.enum([
  'CPUUtilization',
  'DatabaseConnections',
  'DiskQueueDepth',
  'FreeStorageSpace',
  'NetworkReceiveThroughput',
  'NetworkTransmitThroughput',
])

export type RelationalDatabaseMetricName = z.infer<typeof RelationalDatabaseMetricNameSchema>

export const GetRelationalDatabaseMetricDataResultSchema = z.object({
  metricName: z
    .intersection(
      RelationalDatabaseMetricNameSchema,
      z.any().meta({ description: 'The name of the metric returned.' }),
    )
    .exactOptional(),
  metricData: z
    .intersection(
      MetricDatapointListSchema,
      z.any().meta({ description: 'An array of objects that describe the metric data returned.' }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseMetricDataResult = z.infer<
  typeof GetRelationalDatabaseMetricDataResultSchema
>

export const GetRelationalDatabaseMetricDataRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database from which to get metric data.' }),
  ),
  metricName: z.intersection(
    RelationalDatabaseMetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid relational database metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value. All relational database metric data is available in 1-minute (60 seconds) granularity.</p> <ul> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of CPU utilization currently in use on the database.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>DatabaseConnections</code> </b> - The number of database connections in use.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>DiskQueueDepth</code> </b> - The number of outstanding IOs (read/write requests) that are waiting to access the disk.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>FreeStorageSpace</code> </b> - The amount of available storage space.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkReceiveThroughput</code> </b> - The incoming (Receive) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> <li> <p> <b> <code>NetworkTransmitThroughput</code> </b> - The outgoing (Transmit) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> </ul>',
      }),
  ),
  period: z.intersection(
    MetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>All relational database metric data is available in 1-minute (60 seconds) granularity.</p>',
      }),
  ),
  startTime: z.intersection(
    IsoDateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The start of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
      }),
  ),
  endTime: z.intersection(
    IsoDateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The end of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
      }),
  ),
  unit: z.intersection(
    MetricUnitSchema,
    z
      .any()
      .meta({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      }),
  ),
  statistics: z.intersection(
    MetricStatisticListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
  ),
})

export type GetRelationalDatabaseMetricDataRequest = z.infer<
  typeof GetRelationalDatabaseMetricDataRequestSchema
>

export const RelationalDatabaseParameterSchema = z
  .object({
    allowedValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the valid range of values for the parameter.' }),
      )
      .exactOptional(),
    applyMethod: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates when parameter updates are applied.</p> <p>Can be <code>immediate</code> or <code>pending-reboot</code>.</p>',
          }),
      )
      .exactOptional(),
    applyType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the engine-specific parameter type.' }),
      )
      .exactOptional(),
    dataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the valid data type for the parameter.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Provides a description of the parameter.' }),
      )
      .exactOptional(),
    isModifiable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether the parameter can be modified.',
          }),
      )
      .exactOptional(),
    parameterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the name of the parameter.' }),
      )
      .exactOptional(),
    parameterValue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the value of the parameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the parameters of a database.' })

export type RelationalDatabaseParameter = z.infer<typeof RelationalDatabaseParameterSchema>

export const RelationalDatabaseParameterListSchema = z.array(RelationalDatabaseParameterSchema)

export type RelationalDatabaseParameterList = z.infer<typeof RelationalDatabaseParameterListSchema>

export const GetRelationalDatabaseParametersResultSchema = z.object({
  parameters: z
    .intersection(
      RelationalDatabaseParameterListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database parameters request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseParameters</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseParametersResult = z.infer<
  typeof GetRelationalDatabaseParametersResultSchema
>

export const GetRelationalDatabaseParametersRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database for which to get parameters.' }),
  ),
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseParameters</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseParametersRequest = z.infer<
  typeof GetRelationalDatabaseParametersRequestSchema
>

export const RelationalDatabaseSnapshotSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the database snapshot.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the database snapshot.' }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z.any().meta({ description: 'The timestamp when the database snapshot was created.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Region name and Availability Zone where the database snapshot is located.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The Lightsail resource type.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          }),
      )
      .exactOptional(),
    engine: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The software of the database snapshot (for example, <code>MySQL</code>)',
          }),
      )
      .exactOptional(),
    engineVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The database engine version for the database snapshot (for example, <code>5.7.23</code>).',
          }),
      )
      .exactOptional(),
    sizeInGb: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of the disk in GB (for example, <code>32</code>) for the database snapshot.',
          }),
      )
      .exactOptional(),
    state: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The state of the database snapshot.' }),
      )
      .exactOptional(),
    fromRelationalDatabaseName: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the source database from which the database snapshot was created.',
          }),
      )
      .exactOptional(),
    fromRelationalDatabaseArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the database from which the database snapshot was created.',
          }),
      )
      .exactOptional(),
    fromRelationalDatabaseBundleId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The bundle ID of the database from which the database snapshot was created.',
          }),
      )
      .exactOptional(),
    fromRelationalDatabaseBlueprintId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a database snapshot.' })

export type RelationalDatabaseSnapshot = z.infer<typeof RelationalDatabaseSnapshotSchema>

export const GetRelationalDatabaseSnapshotResultSchema = z.object({
  relationalDatabaseSnapshot: z
    .intersection(
      RelationalDatabaseSnapshotSchema,
      z.any().meta({ description: 'An object describing the specified database snapshot.' }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseSnapshotResult = z.infer<
  typeof GetRelationalDatabaseSnapshotResultSchema
>

export const GetRelationalDatabaseSnapshotRequestSchema = z.object({
  relationalDatabaseSnapshotName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the database snapshot for which to get information.' }),
  ),
})

export type GetRelationalDatabaseSnapshotRequest = z.infer<
  typeof GetRelationalDatabaseSnapshotRequestSchema
>

export const RelationalDatabaseSnapshotListSchema = z.array(RelationalDatabaseSnapshotSchema)

export type RelationalDatabaseSnapshotList = z.infer<typeof RelationalDatabaseSnapshotListSchema>

export const GetRelationalDatabaseSnapshotsResultSchema = z.object({
  relationalDatabaseSnapshots: z
    .intersection(
      RelationalDatabaseSnapshotListSchema,
      z
        .any()
        .meta({
          description:
            'An object describing the result of your get relational database snapshots request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseSnapshotsResult = z.infer<
  typeof GetRelationalDatabaseSnapshotsResultSchema
>

export const GetRelationalDatabaseSnapshotsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabaseSnapshotsRequest = z.infer<
  typeof GetRelationalDatabaseSnapshotsRequestSchema
>

export const RelationalDatabaseListSchema = z.array(RelationalDatabaseSchema)

export type RelationalDatabaseList = z.infer<typeof RelationalDatabaseListSchema>

export const GetRelationalDatabasesResultSchema = z.object({
  relationalDatabases: z
    .intersection(
      RelationalDatabaseListSchema,
      z
        .any()
        .meta({
          description: 'An object describing the result of your get relational databases request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabases</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabasesResult = z.infer<typeof GetRelationalDatabasesResultSchema>

export const GetRelationalDatabasesRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabases</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetRelationalDatabasesRequest = z.infer<typeof GetRelationalDatabasesRequestSchema>

export const StaticIpSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the static IP (e.g., <code>StaticIP-Ohio-EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the static IP (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:StaticIp/9cbb4a9e-f8e3-4dfe-b57e-12345EXAMPLE</code>).',
          }),
      )
      .exactOptional(),
    supportCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        IsoDateSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp when the static IP was created (e.g., <code>1479735304.222</code>).',
          }),
      )
      .exactOptional(),
    location: z
      .intersection(
        ResourceLocationSchema,
        z
          .any()
          .meta({
            description: 'The region and Availability Zone where the static IP was created.',
          }),
      )
      .exactOptional(),
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The resource type (usually <code>StaticIp</code>).' }),
      )
      .exactOptional(),
    ipAddress: z
      .intersection(IpAddressSchema, z.any().meta({ description: 'The static IP address.' }))
      .exactOptional(),
    attachedTo: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The instance where the static IP is attached (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
          }),
      )
      .exactOptional(),
    isAttached: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the static IP is attached.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a static IP.' })

export type StaticIp = z.infer<typeof StaticIpSchema>

export const GetStaticIpResultSchema = z.object({
  staticIp: z
    .intersection(
      StaticIpSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about the requested static IP.',
        }),
    )
    .exactOptional(),
})

export type GetStaticIpResult = z.infer<typeof GetStaticIpResultSchema>

export const GetStaticIpRequestSchema = z.object({
  staticIpName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the static IP in Lightsail.' }),
  ),
})

export type GetStaticIpRequest = z.infer<typeof GetStaticIpRequestSchema>

export const StaticIpListSchema = z.array(StaticIpSchema)

export type StaticIpList = z.infer<typeof StaticIpListSchema>

export const GetStaticIpsResultSchema = z.object({
  staticIps: z
    .intersection(
      StaticIpListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key-value pairs containing information about your get static IPs request.',
        }),
    )
    .exactOptional(),
  nextPageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetStaticIps</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
    )
    .exactOptional(),
})

export type GetStaticIpsResult = z.infer<typeof GetStaticIpsResultSchema>

export const GetStaticIpsRequestSchema = z.object({
  pageToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetStaticIps</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
    )
    .exactOptional(),
})

export type GetStaticIpsRequest = z.infer<typeof GetStaticIpsRequestSchema>

export const ImportKeyPairResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type ImportKeyPairResult = z.infer<typeof ImportKeyPairResultSchema>

export const ImportKeyPairRequestSchema = z.object({
  keyPairName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the key pair for which you want to import the public key.',
      }),
  ),
  publicKeyBase64: z.intersection(
    Base64Schema,
    z.any().meta({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
  ),
})

export type ImportKeyPairRequest = z.infer<typeof ImportKeyPairRequestSchema>

export const IsVpcPeeredResultSchema = z.object({
  isPeered: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Returns <code>true</code> if the Lightsail VPC is peered; otherwise, <code>false</code>.',
        }),
    )
    .exactOptional(),
})

export type IsVpcPeeredResult = z.infer<typeof IsVpcPeeredResultSchema>

export const IsVpcPeeredRequestSchema = z.object({})

export type IsVpcPeeredRequest = z.infer<typeof IsVpcPeeredRequestSchema>

export const OpenInstancePublicPortsResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type OpenInstancePublicPortsResult = z.infer<typeof OpenInstancePublicPortsResultSchema>

export const OpenInstancePublicPortsRequestSchema = z.object({
  portInfo: z.intersection(
    PortInfoSchema,
    z
      .any()
      .meta({ description: 'An object to describe the ports to open for the specified instance.' }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance for which to open ports.' }),
  ),
})

export type OpenInstancePublicPortsRequest = z.infer<typeof OpenInstancePublicPortsRequestSchema>

export const PeerVpcResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type PeerVpcResult = z.infer<typeof PeerVpcResultSchema>

export const PeerVpcRequestSchema = z.object({})

export type PeerVpcRequest = z.infer<typeof PeerVpcRequestSchema>

export const PutAlarmResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type PutAlarmResult = z.infer<typeof PutAlarmResultSchema>

export const PutAlarmRequestSchema = z.object({
  alarmName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.',
      }),
  ),
  metricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the metric to associate with the alarm.</p> <p>You can configure up to two alarms per metric.</p> <p>The following metrics are available for each resource type:</p> <ul> <li> <p> <b>Instances</b>: <code>BurstCapacityPercentage</code>, <code>BurstCapacityTime</code>, <code>CPUUtilization</code>, <code>NetworkIn</code>, <code>NetworkOut</code>, <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code>.</p> </li> <li> <p> <b>Load balancers</b>: <code>ClientTLSNegotiationErrorCount</code>, <code>HealthyHostCount</code>, <code>UnhealthyHostCount</code>, <code>HTTPCode_LB_4XX_Count</code>, <code>HTTPCode_LB_5XX_Count</code>, <code>HTTPCode_Instance_2XX_Count</code>, <code>HTTPCode_Instance_3XX_Count</code>, <code>HTTPCode_Instance_4XX_Count</code>, <code>HTTPCode_Instance_5XX_Count</code>, <code>InstanceResponseTime</code>, <code>RejectedConnectionCount</code>, and <code>RequestCount</code>.</p> </li> <li> <p> <b>Relational databases</b>: <code>CPUUtilization</code>, <code>DatabaseConnections</code>, <code>DiskQueueDepth</code>, <code>FreeStorageSpace</code>, <code>NetworkReceiveThroughput</code>, and <code>NetworkTransmitThroughput</code>.</p> </li> </ul> <p>For more information about these metrics, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-resource-health-metrics#available-metrics">Metrics available in Lightsail</a>.</p>',
      }),
  ),
  monitoredResourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the Lightsail resource that will be monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
      }),
  ),
  comparisonOperator: z.intersection(
    ComparisonOperatorSchema,
    z
      .any()
      .meta({
        description:
          'The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.',
      }),
  ),
  threshold: z.intersection(
    DoubleSchema,
    z.any().meta({ description: 'The value against which the specified statistic is compared.' }),
  ),
  evaluationPeriods: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          '<p>The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (<code>evaluationPeriods</code>) is the N.</p> <p>If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies the rolling period of time in which data points are evaluated.</p> <p>Each evaluation period is five minutes long. For example, specify an evaluation period of 24 to evaluate a metric over a rolling period of two hours.</p> <p>You can specify a minimum valuation period of 1 (5 minutes), and a maximum evaluation period of 288 (24 hours).</p>',
      }),
  ),
  datapointsToAlarm: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (<code>datapointsToAlarm</code>) is the M.',
        }),
    )
    .exactOptional(),
  treatMissingData: z
    .intersection(
      TreatMissingDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets how this alarm will handle missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul> <p>If <code>treatMissingData</code> is not specified, the default behavior of <code>missing</code> is used.</p>',
        }),
    )
    .exactOptional(),
  contactProtocols: z
    .intersection(
      ContactProtocolsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The contact protocols to use for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.</p> <p>A notification is sent via the specified contact protocol if notifications are enabled for the alarm, and when the alarm is triggered.</p> <p>A notification is not sent if a contact protocol is not specified, if the specified contact protocol is not configured in the Amazon Web Services Region, or if notifications are not enabled for the alarm using the <code>notificationEnabled</code> paramater.</p> <p>Use the <code>CreateContactMethod</code> action to configure a contact protocol in an Amazon Web Services Region.</p>',
        }),
    )
    .exactOptional(),
  notificationTriggers: z
    .intersection(
      NotificationTriggerListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The alarm states that trigger a notification.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul> <p>When you specify a notification trigger, the <code>ALARM</code> state must be specified. The <code>INSUFFICIENT_DATA</code> and <code>OK</code> states can be specified in addition to the <code>ALARM</code> state.</p> <ul> <li> <p>If you specify <code>OK</code> as an alarm trigger, a notification is sent when the alarm switches from an <code>ALARM</code> or <code>INSUFFICIENT_DATA</code> alarm state to an <code>OK</code> state. This can be thought of as an <i>all clear</i> alarm notification.</p> </li> <li> <p>If you specify <code>INSUFFICIENT_DATA</code> as the alarm trigger, a notification is sent when the alarm switches from an <code>OK</code> or <code>ALARM</code> alarm state to an <code>INSUFFICIENT_DATA</code> state.</p> </li> </ul> <p>The notification trigger defaults to <code>ALARM</code> if you don't specify this parameter.</p>",
        }),
    )
    .exactOptional(),
  notificationEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether the alarm is enabled.</p> <p>Notifications are enabled by default if you don't specify this parameter.</p>",
        }),
    )
    .exactOptional(),
})

export type PutAlarmRequest = z.infer<typeof PutAlarmRequestSchema>

export const PutInstancePublicPortsResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type PutInstancePublicPortsResult = z.infer<typeof PutInstancePublicPortsResultSchema>

export const PortInfoListSchema = z.array(PortInfoSchema)

export type PortInfoList = z.infer<typeof PortInfoListSchema>

export const PutInstancePublicPortsRequestSchema = z.object({
  portInfos: z.intersection(
    PortInfoListSchema,
    z
      .any()
      .meta({
        description:
          'An array of objects to describe the ports to open for the specified instance.',
      }),
  ),
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance for which to open ports.' }),
  ),
})

export type PutInstancePublicPortsRequest = z.infer<typeof PutInstancePublicPortsRequestSchema>

export const RebootInstanceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type RebootInstanceResult = z.infer<typeof RebootInstanceResultSchema>

export const RebootInstanceRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance to reboot.' }),
  ),
})

export type RebootInstanceRequest = z.infer<typeof RebootInstanceRequestSchema>

export const RebootRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type RebootRelationalDatabaseResult = z.infer<typeof RebootRelationalDatabaseResultSchema>

export const RebootRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database to reboot.' }),
  ),
})

export type RebootRelationalDatabaseRequest = z.infer<typeof RebootRelationalDatabaseRequestSchema>

export const RegisterContainerImageResultSchema = z.object({
  containerImage: z
    .intersection(
      ContainerImageSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes a container image that is registered to a Lightsail container service',
        }),
    )
    .exactOptional(),
})

export type RegisterContainerImageResult = z.infer<typeof RegisterContainerImageResultSchema>

export const ContainerLabelSchema = z
  .string()
  .regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .min(1)
  .max(53)

export type ContainerLabel = z.infer<typeof ContainerLabelSchema>

export const RegisterContainerImageRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container service for which to register a container image.',
      }),
  ),
  label: z.intersection(
    ContainerLabelSchema,
    z
      .any()
      .meta({
        description:
          "<p>The label for the container image when it's registered to the container service.</p> <p>Use a descriptive label that you can use to track the different versions of your registered container images.</p> <p>Use the <code>GetContainerImages</code> action to return the container images registered to a Lightsail container service. The label is the <code>&lt;imagelabel&gt;</code> portion of the following image name example:</p> <ul> <li> <p> <code>:container-service-1.&lt;imagelabel&gt;.1</code> </p> </li> </ul> <p>If the name of your container service is <code>mycontainerservice</code>, and the label that you specify is <code>mystaticwebsite</code>, then the name of the registered container image will be <code>:mycontainerservice.mystaticwebsite.1</code>.</p> <p>The number at the end of these image name examples represents the version of the registered container image. If you push and register another container image to the same Lightsail container service, with the same label, then the version number for the new registered container image will be <code>2</code>. If you push and register another container image, the version number will be <code>3</code>, and so on.</p>",
      }),
  ),
  digest: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The digest of the container image to be registered.' }),
  ),
})

export type RegisterContainerImageRequest = z.infer<typeof RegisterContainerImageRequestSchema>

export const ReleaseStaticIpResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type ReleaseStaticIpResult = z.infer<typeof ReleaseStaticIpResultSchema>

export const ReleaseStaticIpRequestSchema = z.object({
  staticIpName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the static IP to delete.' }),
  ),
})

export type ReleaseStaticIpRequest = z.infer<typeof ReleaseStaticIpRequestSchema>

export const ResetDistributionCacheResultSchema = z.object({
  status: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The status of the reset cache request.' }),
    )
    .exactOptional(),
  createTime: z
    .intersection(
      IsoDateSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of the reset cache request (e.g., <code>1479734909.17</code>) in Unix time format.',
        }),
    )
    .exactOptional(),
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type ResetDistributionCacheResult = z.infer<typeof ResetDistributionCacheResultSchema>

export const ResetDistributionCacheRequestSchema = z.object({
  distributionName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the distribution for which to reset cache.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
    )
    .exactOptional(),
})

export type ResetDistributionCacheRequest = z.infer<typeof ResetDistributionCacheRequestSchema>

export const SendContactMethodVerificationResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type SendContactMethodVerificationResult = z.infer<
  typeof SendContactMethodVerificationResultSchema
>

export const ContactMethodVerificationProtocolSchema = z.literal('Email')

export type ContactMethodVerificationProtocol = z.infer<
  typeof ContactMethodVerificationProtocolSchema
>

export const SendContactMethodVerificationRequestSchema = z.object({
  protocol: z.intersection(
    ContactMethodVerificationProtocolSchema,
    z
      .any()
      .meta({
        description:
          'The protocol to verify, such as <code>Email</code> or <code>SMS</code> (text messaging).',
      }),
  ),
})

export type SendContactMethodVerificationRequest = z.infer<
  typeof SendContactMethodVerificationRequestSchema
>

export const SetIpAddressTypeResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type SetIpAddressTypeResult = z.infer<typeof SetIpAddressTypeResultSchema>

export const SetIpAddressTypeRequestSchema = z.object({
  resourceType: z.intersection(
    ResourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The resource type.</p> <p>The possible values are <code>Distribution</code>, <code>Instance</code>, and <code>LoadBalancer</code>.</p> <note> <p>Distribution-related APIs are available only in the N. Virginia (<code>us-east-1</code>) Amazon Web Services Region. Set your Amazon Web Services Region configuration to <code>us-east-1</code> to create, view, or edit distributions.</p> </note>',
      }),
  ),
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the resource for which to set the IP address type.' }),
  ),
  ipAddressType: z.intersection(
    IpAddressTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The IP address type to set for the specified resource.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
      }),
  ),
})

export type SetIpAddressTypeRequest = z.infer<typeof SetIpAddressTypeRequestSchema>

export const SetResourceAccessForBucketResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type SetResourceAccessForBucketResult = z.infer<
  typeof SetResourceAccessForBucketResultSchema
>

export const ResourceBucketAccessSchema = z.enum(['allow', 'deny'])

export type ResourceBucketAccess = z.infer<typeof ResourceBucketAccessSchema>

export const SetResourceAccessForBucketRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Lightsail instance for which to set bucket access. The instance must be in a running or stopped state.',
      }),
  ),
  bucketName: z.intersection(
    BucketNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the bucket for which to set access to another Lightsail resource.',
      }),
  ),
  access: z.intersection(
    ResourceBucketAccessSchema,
    z
      .any()
      .meta({
        description:
          '<p>The access setting.</p> <p>The following access settings are available:</p> <ul> <li> <p> <code>allow</code> - Allows access to the bucket and its objects.</p> </li> <li> <p> <code>deny</code> - Denies access to the bucket and its objects. Use this setting to remove access for a resource previously set to <code>allow</code>.</p> </li> </ul>',
      }),
  ),
})

export type SetResourceAccessForBucketRequest = z.infer<
  typeof SetResourceAccessForBucketRequestSchema
>

export const StartGUISessionResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z.any().meta({ description: 'The available API operations.' }),
    )
    .exactOptional(),
})

export type StartGUISessionResult = z.infer<typeof StartGUISessionResultSchema>

export const StartGUISessionRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The resource name.' }),
  ),
})

export type StartGUISessionRequest = z.infer<typeof StartGUISessionRequestSchema>

export const StartInstanceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type StartInstanceResult = z.infer<typeof StartInstanceResultSchema>

export const StartInstanceRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance (a virtual private server) to start.' }),
  ),
})

export type StartInstanceRequest = z.infer<typeof StartInstanceRequestSchema>

export const StartRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type StartRelationalDatabaseResult = z.infer<typeof StartRelationalDatabaseResultSchema>

export const StartRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database to start.' }),
  ),
})

export type StartRelationalDatabaseRequest = z.infer<typeof StartRelationalDatabaseRequestSchema>

export const StopGUISessionResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z.any().meta({ description: 'The available API operations.' }),
    )
    .exactOptional(),
})

export type StopGUISessionResult = z.infer<typeof StopGUISessionResultSchema>

export const StopGUISessionRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The resource name.' }),
  ),
})

export type StopGUISessionRequest = z.infer<typeof StopGUISessionRequestSchema>

export const StopInstanceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type StopInstanceResult = z.infer<typeof StopInstanceResultSchema>

export const StopInstanceRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the instance (a virtual private server) to stop.' }),
  ),
  force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When set to <code>True</code>, forces a Lightsail instance that is stuck in a <code>stopping</code> state to stop.</p> <important> <p>Only use the <code>force</code> parameter if your instance is stuck in the <code>stopping</code> state. In any other state, your instance should stop normally without adding this parameter to your API request.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type StopInstanceRequest = z.infer<typeof StopInstanceRequestSchema>

export const StopRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type StopRelationalDatabaseResult = z.infer<typeof StopRelationalDatabaseResultSchema>

export const StopRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database to stop.' }),
  ),
  relationalDatabaseSnapshotName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of your new database snapshot to be created before stopping your database.',
        }),
    )
    .exactOptional(),
})

export type StopRelationalDatabaseRequest = z.infer<typeof StopRelationalDatabaseRequestSchema>

export const TagResourceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type TagResourceResult = z.infer<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the resource to which you are adding tags.' }),
  ),
  resourceArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to which you want to add a tag.',
        }),
    )
    .exactOptional(),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tag key and optional value.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestAlarmResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type TestAlarmResult = z.infer<typeof TestAlarmResultSchema>

export const TestAlarmRequestSchema = z.object({
  alarmName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the alarm to test.' }),
  ),
  state: z.intersection(
    AlarmStateSchema,
    z
      .any()
      .meta({
        description:
          '<p>The alarm state to test.</p> <p>An alarm has the following possible states that can be tested:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
      }),
  ),
})

export type TestAlarmRequest = z.infer<typeof TestAlarmRequestSchema>

export const UnpeerVpcResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UnpeerVpcResult = z.infer<typeof UnpeerVpcResultSchema>

export const UnpeerVpcRequestSchema = z.object({})

export type UnpeerVpcRequest = z.infer<typeof UnpeerVpcRequestSchema>

export const UntagResourceResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UntagResourceResult = z.infer<typeof UntagResourceResultSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  resourceName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of the resource from which you are removing a tag.' }),
  ),
  resourceArn: z
    .intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource from which you want to remove a tag.',
        }),
    )
    .exactOptional(),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The tag keys to delete from the specified resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateBucketResultSchema = z.object({
  bucket: z
    .intersection(
      BucketSchema,
      z.any().meta({ description: 'An object that describes the bucket that is updated.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateBucketResult = z.infer<typeof UpdateBucketResultSchema>

export const UpdateBucketRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z.any().meta({ description: 'The name of the bucket to update.' }),
  ),
  accessRules: z
    .intersection(
      AccessRulesSchema,
      z
        .any()
        .meta({
          description:
            'An object that sets the public accessibility of objects in the specified bucket.',
        }),
    )
    .exactOptional(),
  versioning: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether to enable or suspend versioning of objects in the bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>Enabled</code> - Enables versioning of objects in the specified bucket.</p> </li> <li> <p> <code>Suspended</code> - Suspends versioning of objects in the specified bucket. Existing object versions are retained.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  readonlyAccessAccounts: z
    .intersection(
      PartnerIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of strings to specify the Amazon Web Services account IDs that can access the bucket.</p> <p>You can give a maximum of 10 Amazon Web Services accounts access to a bucket.</p>',
        }),
    )
    .exactOptional(),
  accessLogConfig: z
    .intersection(
      BucketAccessLogConfigSchema,
      z
        .any()
        .meta({
          description: 'An object that describes the access log configuration for the bucket.',
        }),
    )
    .exactOptional(),
})

export type UpdateBucketRequest = z.infer<typeof UpdateBucketRequestSchema>

export const UpdateBucketBundleResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateBucketBundleResult = z.infer<typeof UpdateBucketBundleResultSchema>

export const UpdateBucketBundleRequestSchema = z.object({
  bucketName: z.intersection(
    BucketNameSchema,
    z.any().meta({ description: 'The name of the bucket for which to update the bundle.' }),
  ),
  bundleId: z.intersection(
    NonEmptyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the new bundle to apply to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p>',
      }),
  ),
})

export type UpdateBucketBundleRequest = z.infer<typeof UpdateBucketBundleRequestSchema>

export const UpdateContainerServiceResultSchema = z.object({
  containerService: z
    .intersection(
      ContainerServiceSchema,
      z.any().meta({ description: 'An object that describes a container service.' }),
    )
    .exactOptional(),
})

export type UpdateContainerServiceResult = z.infer<typeof UpdateContainerServiceResultSchema>

export const UpdateContainerServiceRequestSchema = z.object({
  serviceName: z.intersection(
    ContainerServiceNameSchema,
    z.any().meta({ description: 'The name of the container service to update.' }),
  ),
  power: z
    .intersection(
      ContainerServicePowerNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The power for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to view the specifications of each power option.</p>',
        }),
    )
    .exactOptional(),
  scale: z
    .intersection(
      ContainerServiceScaleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scale for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
        }),
    )
    .exactOptional(),
  isDisabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'A Boolean value to indicate whether the container service is disabled.',
        }),
    )
    .exactOptional(),
  publicDomainNames: z
    .intersection(
      ContainerServicePublicDomainsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        }),
    )
    .exactOptional(),
  privateRegistryAccess: z
    .intersection(
      PrivateRegistryAccessRequestSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateContainerServiceRequest = z.infer<typeof UpdateContainerServiceRequestSchema>

export const UpdateDistributionResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateDistributionResult = z.infer<typeof UpdateDistributionResultSchema>

export const UpdateDistributionRequestSchema = z.object({
  distributionName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name of the distribution to update.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
  ),
  origin: z
    .intersection(
      InputOriginSchema,
      z
        .any()
        .meta({
          description:
            '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
        }),
    )
    .exactOptional(),
  defaultCacheBehavior: z
    .intersection(
      CacheBehaviorSchema,
      z
        .any()
        .meta({
          description: 'An object that describes the default cache behavior for the distribution.',
        }),
    )
    .exactOptional(),
  cacheBehaviorSettings: z
    .intersection(
      CacheSettingsSchema,
      z
        .any()
        .meta({
          description:
            "<p>An object that describes the cache behavior settings for the distribution.</p> <note> <p>The <code>cacheBehaviorSettings</code> specified in your <code>UpdateDistributionRequest</code> will replace your distribution's existing settings.</p> </note>",
        }),
    )
    .exactOptional(),
  cacheBehaviors: z
    .intersection(
      CacheBehaviorListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the per-path cache behavior for the distribution.',
        }),
    )
    .exactOptional(),
  isEnabled: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Indicates whether to enable the distribution.' }),
    )
    .exactOptional(),
})

export type UpdateDistributionRequest = z.infer<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionBundleResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateDistributionBundleResult = z.infer<typeof UpdateDistributionBundleResultSchema>

export const UpdateDistributionBundleRequestSchema = z.object({
  distributionName: z
    .intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the distribution for which to update the bundle.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
    )
    .exactOptional(),
  bundleId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The bundle ID of the new bundle to apply to your distribution.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDistributionBundleRequest = z.infer<typeof UpdateDistributionBundleRequestSchema>

export const UpdateDomainEntryResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateDomainEntryResult = z.infer<typeof UpdateDomainEntryResultSchema>

export const UpdateDomainEntryRequestSchema = z.object({
  domainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain recordset to update.' }),
  ),
  domainEntry: z.intersection(
    DomainEntrySchema,
    z
      .any()
      .meta({
        description: 'An array of key-value pairs containing information about the domain entry.',
      }),
  ),
})

export type UpdateDomainEntryRequest = z.infer<typeof UpdateDomainEntryRequestSchema>

export const UpdateInstanceMetadataOptionsResultSchema = z.object({
  operation: z
    .intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateInstanceMetadataOptionsResult = z.infer<
  typeof UpdateInstanceMetadataOptionsResultSchema
>

export const UpdateInstanceMetadataOptionsRequestSchema = z.object({
  instanceName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the instance for which to update metadata parameters.' }),
  ),
  httpTokens: z
    .intersection(
      HttpTokensSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p>',
        }),
    )
    .exactOptional(),
  httpEndpoint: z
    .intersection(
      HttpEndpointSchema,
      z
        .any()
        .meta({
          description:
            '<p>Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not specified, the existing state is maintained.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p>',
        }),
    )
    .exactOptional(),
  httpPutResponseHopLimit: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther. If no parameter is specified, the existing state is maintained.',
        }),
    )
    .exactOptional(),
  httpProtocolIpv6: z
    .intersection(
      HttpProtocolIpv6Schema,
      z
        .any()
        .meta({
          description:
            '<p>Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies only when the HTTP metadata endpoint is enabled.</p> <note> <p>This parameter is available only for instances in the Europe (Stockholm) Amazon Web Services Region (<code>eu-north-1</code>).</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateInstanceMetadataOptionsRequest = z.infer<
  typeof UpdateInstanceMetadataOptionsRequestSchema
>

export const UpdateLoadBalancerAttributeResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateLoadBalancerAttributeResult = z.infer<
  typeof UpdateLoadBalancerAttributeResultSchema
>

export const LoadBalancerAttributeNameSchema = z.enum([
  'HealthCheckPath',
  'SessionStickinessEnabled',
  'SessionStickiness_LB_CookieDurationSeconds',
  'HttpsRedirectionEnabled',
  'TlsPolicyName',
])

export type LoadBalancerAttributeName = z.infer<typeof LoadBalancerAttributeNameSchema>

export const UpdateLoadBalancerAttributeRequestSchema = z.object({
  loadBalancerName: z.intersection(
    ResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the load balancer that you want to modify (e.g., <code>my-load-balancer</code>.',
      }),
  ),
  attributeName: z.intersection(
    LoadBalancerAttributeNameSchema,
    z.any().meta({ description: 'The name of the attribute you want to update.' }),
  ),
  attributeValue: z.intersection(
    StringMax256Schema,
    z
      .any()
      .meta({
        description:
          '<p>The value that you want to specify for the attribute name.</p> <p>The following values are supported depending on what you specify for the <code>attributeName</code> request parameter:</p> <ul> <li> <p>If you specify <code>HealthCheckPath</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the path to ping on the target (for example, <code>/weather/us/wa/seattle</code>).</p> </li> <li> <p>If you specify <code>SessionStickinessEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate session stickiness or <code>false</code> to deactivate session stickiness.</p> </li> <li> <p>If you specify <code>SessionStickiness_LB_CookieDurationSeconds</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be an interger that represents the cookie duration in seconds.</p> </li> <li> <p>If you specify <code>HttpsRedirectionEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate HTTP to HTTPS redirection or <code>false</code> to deactivate HTTP to HTTPS redirection.</p> </li> <li> <p>If you specify <code>TlsPolicyName</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the name of the TLS policy.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> </li> </ul>',
      }),
  ),
})

export type UpdateLoadBalancerAttributeRequest = z.infer<
  typeof UpdateLoadBalancerAttributeRequestSchema
>

export const UpdateRelationalDatabaseResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateRelationalDatabaseResult = z.infer<typeof UpdateRelationalDatabaseResultSchema>

export const UpdateRelationalDatabaseRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your Lightsail database resource to update.' }),
  ),
  masterUserPassword: z
    .intersection(
      SensitiveStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>My<b>SQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        }),
    )
    .exactOptional(),
  rotateMasterUserPassword: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, the master user password is changed to a new strong password generated by Lightsail.</p> <p>Use the <code>get relational database master user password</code> operation to get the new password.</p>',
        }),
    )
    .exactOptional(),
  preferredBackupWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The daily time range during which automated backups are created for your database if automated backups are enabled.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  preferredMaintenanceWindow: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The weekly time range during which system maintenance can occur on your database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  enableBackupRetention: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, enables automated backup retention for your database.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        }),
    )
    .exactOptional(),
  disableBackupRetention: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, disables automated backup retention for your database.</p> <p>Disabling backup retention deletes all automated database backups. Before disabling this, you may want to create a snapshot of your database using the <code>create relational database snapshot</code> operation.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        }),
    )
    .exactOptional(),
  publiclyAccessible: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the accessibility options for your database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
    )
    .exactOptional(),
  applyImmediately: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, applies changes immediately. When <code>false</code>, applies changes during the preferred maintenance window. Some changes may cause an outage.</p> <p>Default: <code>false</code> </p>',
        }),
    )
    .exactOptional(),
  caCertificateIdentifier: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Indicates the certificate that needs to be associated with the database.',
        }),
    )
    .exactOptional(),
})

export type UpdateRelationalDatabaseRequest = z.infer<typeof UpdateRelationalDatabaseRequestSchema>

export const UpdateRelationalDatabaseParametersResultSchema = z.object({
  operations: z
    .intersection(
      OperationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateRelationalDatabaseParametersResult = z.infer<
  typeof UpdateRelationalDatabaseParametersResultSchema
>

export const UpdateRelationalDatabaseParametersRequestSchema = z.object({
  relationalDatabaseName: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The name of your database for which to update parameters.' }),
  ),
  parameters: z.intersection(
    RelationalDatabaseParameterListSchema,
    z.any().meta({ description: 'The database parameters to update.' }),
  ),
})

export type UpdateRelationalDatabaseParametersRequest = z.infer<
  typeof UpdateRelationalDatabaseParametersRequestSchema
>

export const ContainerNameSchema = z
  .string()
  .regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .min(1)
  .max(53)

export type ContainerName = z.infer<typeof ContainerNameSchema>

export const DomainEntryOptionsKeysSchema = z.string()

export type DomainEntryOptionsKeys = z.infer<typeof DomainEntryOptionsKeysSchema>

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

export const postXAmzTargetLightsail20161128AllocateStaticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.AllocateStaticIp'),
  }),
  json: AllocateStaticIpRequestSchema,
  response: AllocateStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128AttachCertificateToDistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.AttachCertificateToDistribution'),
  }),
  json: AttachCertificateToDistributionRequestSchema,
  response: AttachCertificateToDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128AttachDiskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.AttachDisk'),
  }),
  json: AttachDiskRequestSchema,
  response: AttachDiskResultSchema,
})

export const postXAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.AttachInstancesToLoadBalancer'),
  }),
  json: AttachInstancesToLoadBalancerRequestSchema,
  response: AttachInstancesToLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.AttachLoadBalancerTlsCertificate'),
    }),
    json: AttachLoadBalancerTlsCertificateRequestSchema,
    response: AttachLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128AttachStaticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.AttachStaticIp'),
  }),
  json: AttachStaticIpRequestSchema,
  response: AttachStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128CloseInstancePublicPortsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CloseInstancePublicPorts'),
  }),
  json: CloseInstancePublicPortsRequestSchema,
  response: CloseInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128CopySnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CopySnapshot'),
  }),
  json: CopySnapshotRequestSchema,
  response: CopySnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateBucket'),
  }),
  json: CreateBucketRequestSchema,
  response: CreateBucketResultSchema,
})

export const postXAmzTargetLightsail20161128CreateBucketAccessKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateBucketAccessKey'),
  }),
  json: CreateBucketAccessKeyRequestSchema,
  response: CreateBucketAccessKeyResultSchema,
})

export const postXAmzTargetLightsail20161128CreateCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateCertificate'),
  }),
  json: CreateCertificateRequestSchema,
  response: CreateCertificateResultSchema,
})

export const postXAmzTargetLightsail20161128CreateCloudFormationStackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateCloudFormationStack'),
  }),
  json: CreateCloudFormationStackRequestSchema,
  response: CreateCloudFormationStackResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContactMethodHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateContactMethod'),
  }),
  json: CreateContactMethodRequestSchema,
  response: CreateContactMethodResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContainerServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateContainerService'),
  }),
  json: CreateContainerServiceRequestSchema,
  response: CreateContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.CreateContainerServiceDeployment'),
    }),
    json: CreateContainerServiceDeploymentRequestSchema,
    response: CreateContainerServiceDeploymentResultSchema,
  },
)

export const postXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.CreateContainerServiceRegistryLogin'),
    }),
    json: CreateContainerServiceRegistryLoginRequestSchema,
    response: CreateContainerServiceRegistryLoginResultSchema,
  })

export const postXAmzTargetLightsail20161128CreateDiskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDisk'),
  }),
  json: CreateDiskRequestSchema,
  response: CreateDiskResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDiskFromSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDiskFromSnapshot'),
  }),
  json: CreateDiskFromSnapshotRequestSchema,
  response: CreateDiskFromSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDiskSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDiskSnapshot'),
  }),
  json: CreateDiskSnapshotRequestSchema,
  response: CreateDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDistribution'),
  }),
  json: CreateDistributionRequestSchema,
  response: CreateDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDomain'),
  }),
  json: CreateDomainRequestSchema,
  response: CreateDomainResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDomainEntryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateDomainEntry'),
  }),
  json: CreateDomainEntryRequestSchema,
  response: CreateDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128CreateGUISessionAccessDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateGUISessionAccessDetails'),
  }),
  json: CreateGUISessionAccessDetailsRequestSchema,
  response: CreateGUISessionAccessDetailsResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstanceSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateInstanceSnapshot'),
  }),
  json: CreateInstanceSnapshotRequestSchema,
  response: CreateInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateInstances'),
  }),
  json: CreateInstancesRequestSchema,
  response: CreateInstancesResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateInstancesFromSnapshot'),
  }),
  json: CreateInstancesFromSnapshotRequestSchema,
  response: CreateInstancesFromSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateKeyPairHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateKeyPair'),
  }),
  json: CreateKeyPairRequestSchema,
  response: CreateKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateLoadBalancer'),
  }),
  json: CreateLoadBalancerRequestSchema,
  response: CreateLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.CreateLoadBalancerTlsCertificate'),
    }),
    json: CreateLoadBalancerTlsCertificateRequestSchema,
    response: CreateLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.CreateRelationalDatabase'),
  }),
  json: CreateRelationalDatabaseRequestSchema,
  response: CreateRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'),
    }),
    json: CreateRelationalDatabaseFromSnapshotRequestSchema,
    response: CreateRelationalDatabaseFromSnapshotResultSchema,
  })

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.CreateRelationalDatabaseSnapshot'),
    }),
    json: CreateRelationalDatabaseSnapshotRequestSchema,
    response: CreateRelationalDatabaseSnapshotResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DeleteAlarmHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteAlarm'),
  }),
  json: DeleteAlarmRequestSchema,
  response: DeleteAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteAutoSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteAutoSnapshot'),
  }),
  json: DeleteAutoSnapshotRequestSchema,
  response: DeleteAutoSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteBucket'),
  }),
  json: DeleteBucketRequestSchema,
  response: DeleteBucketResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteBucketAccessKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteBucketAccessKey'),
  }),
  json: DeleteBucketAccessKeyRequestSchema,
  response: DeleteBucketAccessKeyResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
  response: DeleteCertificateResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContactMethodHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteContactMethod'),
  }),
  json: DeleteContactMethodRequestSchema,
  response: DeleteContactMethodResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContainerImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteContainerImage'),
  }),
  json: DeleteContainerImageRequestSchema,
  response: DeleteContainerImageResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContainerServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteContainerService'),
  }),
  json: DeleteContainerServiceRequestSchema,
  response: DeleteContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDiskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteDisk'),
  }),
  json: DeleteDiskRequestSchema,
  response: DeleteDiskResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDiskSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteDiskSnapshot'),
  }),
  json: DeleteDiskSnapshotRequestSchema,
  response: DeleteDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteDistribution'),
  }),
  json: DeleteDistributionRequestSchema,
  response: DeleteDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteDomain'),
  }),
  json: DeleteDomainRequestSchema,
  response: DeleteDomainResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDomainEntryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteDomainEntry'),
  }),
  json: DeleteDomainEntryRequestSchema,
  response: DeleteDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteInstance'),
  }),
  json: DeleteInstanceRequestSchema,
  response: DeleteInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteInstanceSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteInstanceSnapshot'),
  }),
  json: DeleteInstanceSnapshotRequestSchema,
  response: DeleteInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteKeyPairHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteKeyPair'),
  }),
  json: DeleteKeyPairRequestSchema,
  response: DeleteKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteKnownHostKeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteKnownHostKeys'),
  }),
  json: DeleteKnownHostKeysRequestSchema,
  response: DeleteKnownHostKeysResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteLoadBalancer'),
  }),
  json: DeleteLoadBalancerRequestSchema,
  response: DeleteLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.DeleteLoadBalancerTlsCertificate'),
    }),
    json: DeleteLoadBalancerTlsCertificateRequestSchema,
    response: DeleteLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DeleteRelationalDatabase'),
  }),
  json: DeleteRelationalDatabaseRequestSchema,
  response: DeleteRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.DeleteRelationalDatabaseSnapshot'),
    }),
    json: DeleteRelationalDatabaseSnapshotRequestSchema,
    response: DeleteRelationalDatabaseSnapshotResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DetachCertificateFromDistributionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.DetachCertificateFromDistribution'),
    }),
    json: DetachCertificateFromDistributionRequestSchema,
    response: DetachCertificateFromDistributionResultSchema,
  })

export const postXAmzTargetLightsail20161128DetachDiskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DetachDisk'),
  }),
  json: DetachDiskRequestSchema,
  response: DetachDiskResultSchema,
})

export const postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DetachInstancesFromLoadBalancer'),
  }),
  json: DetachInstancesFromLoadBalancerRequestSchema,
  response: DetachInstancesFromLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128DetachStaticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DetachStaticIp'),
  }),
  json: DetachStaticIpRequestSchema,
  response: DetachStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128DisableAddOnHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DisableAddOn'),
  }),
  json: DisableAddOnRequestSchema,
  response: DisableAddOnResultSchema,
})

export const postXAmzTargetLightsail20161128DownloadDefaultKeyPairHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.DownloadDefaultKeyPair'),
  }),
  json: DownloadDefaultKeyPairRequestSchema,
  response: DownloadDefaultKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128EnableAddOnHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.EnableAddOn'),
  }),
  json: EnableAddOnRequestSchema,
  response: EnableAddOnResultSchema,
})

export const postXAmzTargetLightsail20161128ExportSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.ExportSnapshot'),
  }),
  json: ExportSnapshotRequestSchema,
  response: ExportSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetActiveNamesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetActiveNames'),
  }),
  json: GetActiveNamesRequestSchema,
  response: GetActiveNamesResultSchema,
})

export const postXAmzTargetLightsail20161128GetAlarmsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetAlarms'),
  }),
  json: GetAlarmsRequestSchema,
  response: GetAlarmsResultSchema,
})

export const postXAmzTargetLightsail20161128GetAutoSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetAutoSnapshots'),
  }),
  json: GetAutoSnapshotsRequestSchema,
  response: GetAutoSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBlueprintsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBlueprints'),
  }),
  json: GetBlueprintsRequestSchema,
  response: GetBlueprintsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketAccessKeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBucketAccessKeys'),
  }),
  json: GetBucketAccessKeysRequestSchema,
  response: GetBucketAccessKeysResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketBundlesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBucketBundles'),
  }),
  json: GetBucketBundlesRequestSchema,
  response: GetBucketBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBucketMetricData'),
  }),
  json: GetBucketMetricDataRequestSchema,
  response: GetBucketMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBuckets'),
  }),
  json: GetBucketsRequestSchema,
  response: GetBucketsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBundlesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetBundles'),
  }),
  json: GetBundlesRequestSchema,
  response: GetBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetCertificatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetCertificates'),
  }),
  json: GetCertificatesRequestSchema,
  response: GetCertificatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetCloudFormationStackRecords'),
  }),
  json: GetCloudFormationStackRecordsRequestSchema,
  response: GetCloudFormationStackRecordsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContactMethodsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContactMethods'),
  }),
  json: GetContactMethodsRequestSchema,
  response: GetContactMethodsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerAPIMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerAPIMetadata'),
  }),
  json: GetContainerAPIMetadataRequestSchema,
  response: GetContainerAPIMetadataResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerImagesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerImages'),
  }),
  json: GetContainerImagesRequestSchema,
  response: GetContainerImagesResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerLogHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerLog'),
  }),
  json: GetContainerLogRequestSchema,
  response: GetContainerLogResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServiceDeploymentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerServiceDeployments'),
  }),
  json: GetContainerServiceDeploymentsRequestSchema,
  response: GetContainerServiceDeploymentsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServiceMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerServiceMetricData'),
  }),
  json: GetContainerServiceMetricDataRequestSchema,
  response: GetContainerServiceMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServicePowersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerServicePowers'),
  }),
  json: GetContainerServicePowersRequestSchema,
  response: GetContainerServicePowersResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServicesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetContainerServices'),
  }),
  json: GetContainerServicesRequestSchema,
  response: ContainerServicesListResultSchema,
})

export const postXAmzTargetLightsail20161128GetCostEstimateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetCostEstimate'),
  }),
  json: GetCostEstimateRequestSchema,
  response: GetCostEstimateResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDisk'),
  }),
  json: GetDiskRequestSchema,
  response: GetDiskResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDiskSnapshot'),
  }),
  json: GetDiskSnapshotRequestSchema,
  response: GetDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDiskSnapshots'),
  }),
  json: GetDiskSnapshotsRequestSchema,
  response: GetDiskSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetDisksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDisks'),
  }),
  json: GetDisksRequestSchema,
  response: GetDisksResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionBundlesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDistributionBundles'),
  }),
  json: GetDistributionBundlesRequestSchema,
  response: GetDistributionBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDistributionLatestCacheReset'),
  }),
  json: GetDistributionLatestCacheResetRequestSchema,
  response: GetDistributionLatestCacheResetResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDistributionMetricData'),
  }),
  json: GetDistributionMetricDataRequestSchema,
  response: GetDistributionMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDistributions'),
  }),
  json: GetDistributionsRequestSchema,
  response: GetDistributionsResultSchema,
})

export const postXAmzTargetLightsail20161128GetDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDomain'),
  }),
  json: GetDomainRequestSchema,
  response: GetDomainResultSchema,
})

export const postXAmzTargetLightsail20161128GetDomainsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetDomains'),
  }),
  json: GetDomainsRequestSchema,
  response: GetDomainsResultSchema,
})

export const postXAmzTargetLightsail20161128GetExportSnapshotRecordsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetExportSnapshotRecords'),
  }),
  json: GetExportSnapshotRecordsRequestSchema,
  response: GetExportSnapshotRecordsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstance'),
  }),
  json: GetInstanceRequestSchema,
  response: GetInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceAccessDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstanceAccessDetails'),
  }),
  json: GetInstanceAccessDetailsRequestSchema,
  response: GetInstanceAccessDetailsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstanceMetricData'),
  }),
  json: GetInstanceMetricDataRequestSchema,
  response: GetInstanceMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstancePortStatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstancePortStates'),
  }),
  json: GetInstancePortStatesRequestSchema,
  response: GetInstancePortStatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstanceSnapshot'),
  }),
  json: GetInstanceSnapshotRequestSchema,
  response: GetInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstanceSnapshots'),
  }),
  json: GetInstanceSnapshotsRequestSchema,
  response: GetInstanceSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstanceState'),
  }),
  json: GetInstanceStateRequestSchema,
  response: GetInstanceStateResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstancesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetInstances'),
  }),
  json: GetInstancesRequestSchema,
  response: GetInstancesResultSchema,
})

export const postXAmzTargetLightsail20161128GetKeyPairHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetKeyPair'),
  }),
  json: GetKeyPairRequestSchema,
  response: GetKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128GetKeyPairsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetKeyPairs'),
  }),
  json: GetKeyPairsRequestSchema,
  response: GetKeyPairsResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetLoadBalancer'),
  }),
  json: GetLoadBalancerRequestSchema,
  response: GetLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetLoadBalancerMetricData'),
  }),
  json: GetLoadBalancerMetricDataRequestSchema,
  response: GetLoadBalancerMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetLoadBalancerTlsCertificates'),
  }),
  json: GetLoadBalancerTlsCertificatesRequestSchema,
  response: GetLoadBalancerTlsCertificatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetLoadBalancerTlsPolicies'),
  }),
  json: GetLoadBalancerTlsPoliciesRequestSchema,
  response: GetLoadBalancerTlsPoliciesResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetLoadBalancers'),
  }),
  json: GetLoadBalancersRequestSchema,
  response: GetLoadBalancersResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetOperation'),
  }),
  json: GetOperationRequestSchema,
  response: GetOperationResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetOperations'),
  }),
  json: GetOperationsRequestSchema,
  response: GetOperationsResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetOperationsForResource'),
  }),
  json: GetOperationsForResourceRequestSchema,
  response: GetOperationsForResourceResultSchema,
})

export const postXAmzTargetLightsail20161128GetRegionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRegions'),
  }),
  json: GetRegionsRequestSchema,
  response: GetRegionsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabase'),
  }),
  json: GetRelationalDatabaseRequestSchema,
  response: GetRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseBlueprints'),
  }),
  json: GetRelationalDatabaseBlueprintsRequestSchema,
  response: GetRelationalDatabaseBlueprintsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBundlesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseBundles'),
  }),
  json: GetRelationalDatabaseBundlesRequestSchema,
  response: GetRelationalDatabaseBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseEvents'),
  }),
  json: GetRelationalDatabaseEventsRequestSchema,
  response: GetRelationalDatabaseEventsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseLogEvents'),
  }),
  json: GetRelationalDatabaseLogEventsRequestSchema,
  response: GetRelationalDatabaseLogEventsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseLogStreams'),
  }),
  json: GetRelationalDatabaseLogStreamsRequestSchema,
  response: GetRelationalDatabaseLogStreamsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'),
    }),
    json: GetRelationalDatabaseMasterUserPasswordRequestSchema,
    response: GetRelationalDatabaseMasterUserPasswordResultSchema,
  })

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseMetricData'),
  }),
  json: GetRelationalDatabaseMetricDataRequestSchema,
  response: GetRelationalDatabaseMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseParameters'),
  }),
  json: GetRelationalDatabaseParametersRequestSchema,
  response: GetRelationalDatabaseParametersResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseSnapshot'),
  }),
  json: GetRelationalDatabaseSnapshotRequestSchema,
  response: GetRelationalDatabaseSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabaseSnapshots'),
  }),
  json: GetRelationalDatabaseSnapshotsRequestSchema,
  response: GetRelationalDatabaseSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabasesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetRelationalDatabases'),
  }),
  json: GetRelationalDatabasesRequestSchema,
  response: GetRelationalDatabasesResultSchema,
})

export const postXAmzTargetLightsail20161128GetStaticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetStaticIp'),
  }),
  json: GetStaticIpRequestSchema,
  response: GetStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128GetStaticIpsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.GetStaticIps'),
  }),
  json: GetStaticIpsRequestSchema,
  response: GetStaticIpsResultSchema,
})

export const postXAmzTargetLightsail20161128ImportKeyPairHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.ImportKeyPair'),
  }),
  json: ImportKeyPairRequestSchema,
  response: ImportKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128IsVpcPeeredHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.IsVpcPeered'),
  }),
  json: IsVpcPeeredRequestSchema,
  response: IsVpcPeeredResultSchema,
})

export const postXAmzTargetLightsail20161128OpenInstancePublicPortsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.OpenInstancePublicPorts'),
  }),
  json: OpenInstancePublicPortsRequestSchema,
  response: OpenInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128PeerVpcHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.PeerVpc'),
  }),
  json: PeerVpcRequestSchema,
  response: PeerVpcResultSchema,
})

export const postXAmzTargetLightsail20161128PutAlarmHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.PutAlarm'),
  }),
  json: PutAlarmRequestSchema,
  response: PutAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128PutInstancePublicPortsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.PutInstancePublicPorts'),
  }),
  json: PutInstancePublicPortsRequestSchema,
  response: PutInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128RebootInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.RebootInstance'),
  }),
  json: RebootInstanceRequestSchema,
  response: RebootInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128RebootRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.RebootRelationalDatabase'),
  }),
  json: RebootRelationalDatabaseRequestSchema,
  response: RebootRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128RegisterContainerImageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.RegisterContainerImage'),
  }),
  json: RegisterContainerImageRequestSchema,
  response: RegisterContainerImageResultSchema,
})

export const postXAmzTargetLightsail20161128ReleaseStaticIpHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.ReleaseStaticIp'),
  }),
  json: ReleaseStaticIpRequestSchema,
  response: ReleaseStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128ResetDistributionCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.ResetDistributionCache'),
  }),
  json: ResetDistributionCacheRequestSchema,
  response: ResetDistributionCacheResultSchema,
})

export const postXAmzTargetLightsail20161128SendContactMethodVerificationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.SendContactMethodVerification'),
  }),
  json: SendContactMethodVerificationRequestSchema,
  response: SendContactMethodVerificationResultSchema,
})

export const postXAmzTargetLightsail20161128SetIpAddressTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.SetIpAddressType'),
  }),
  json: SetIpAddressTypeRequestSchema,
  response: SetIpAddressTypeResultSchema,
})

export const postXAmzTargetLightsail20161128SetResourceAccessForBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.SetResourceAccessForBucket'),
  }),
  json: SetResourceAccessForBucketRequestSchema,
  response: SetResourceAccessForBucketResultSchema,
})

export const postXAmzTargetLightsail20161128StartGUISessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StartGUISession'),
  }),
  json: StartGUISessionRequestSchema,
  response: StartGUISessionResultSchema,
})

export const postXAmzTargetLightsail20161128StartInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StartInstance'),
  }),
  json: StartInstanceRequestSchema,
  response: StartInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128StartRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StartRelationalDatabase'),
  }),
  json: StartRelationalDatabaseRequestSchema,
  response: StartRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128StopGUISessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StopGUISession'),
  }),
  json: StopGUISessionRequestSchema,
  response: StopGUISessionResultSchema,
})

export const postXAmzTargetLightsail20161128StopInstanceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StopInstance'),
  }),
  json: StopInstanceRequestSchema,
  response: StopInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128StopRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.StopRelationalDatabase'),
  }),
  json: StopRelationalDatabaseRequestSchema,
  response: StopRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResultSchema,
})

export const postXAmzTargetLightsail20161128TestAlarmHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.TestAlarm'),
  }),
  json: TestAlarmRequestSchema,
  response: TestAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128UnpeerVpcHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UnpeerVpc'),
  }),
  json: UnpeerVpcRequestSchema,
  response: UnpeerVpcResultSchema,
})

export const postXAmzTargetLightsail20161128UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateBucketHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateBucket'),
  }),
  json: UpdateBucketRequestSchema,
  response: UpdateBucketResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateBucketBundleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateBucketBundle'),
  }),
  json: UpdateBucketBundleRequestSchema,
  response: UpdateBucketBundleResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateContainerServiceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateContainerService'),
  }),
  json: UpdateContainerServiceRequestSchema,
  response: UpdateContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateDistribution'),
  }),
  json: UpdateDistributionRequestSchema,
  response: UpdateDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDistributionBundleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateDistributionBundle'),
  }),
  json: UpdateDistributionBundleRequestSchema,
  response: UpdateDistributionBundleResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDomainEntryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateDomainEntry'),
  }),
  json: UpdateDomainEntryRequestSchema,
  response: UpdateDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateInstanceMetadataOptions'),
  }),
  json: UpdateInstanceMetadataOptionsRequestSchema,
  response: UpdateInstanceMetadataOptionsResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateLoadBalancerAttribute'),
  }),
  json: UpdateLoadBalancerAttributeRequestSchema,
  response: UpdateLoadBalancerAttributeResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Lightsail_20161128.UpdateRelationalDatabase'),
  }),
  json: UpdateRelationalDatabaseRequestSchema,
  response: UpdateRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Lightsail_20161128.UpdateRelationalDatabaseParameters'),
    }),
    json: UpdateRelationalDatabaseParametersRequestSchema,
    response: UpdateRelationalDatabaseParametersResultSchema,
  })
