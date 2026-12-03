import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ResourceNameSchema = v.pipe(v.string(), v.regex(/\w[\w\-]*\w/))

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceTypeSchema = v.picklist([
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

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const IsoDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type IsoDate = v.InferOutput<typeof IsoDateSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const RegionNameSchema = v.picklist([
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

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const ResourceLocationSchema = v.pipe(
  v.partial(
    v.object({
      availabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone. Follows the format <code>us-east-2a</code> (case-sensitive).',
          ),
        ),
      ]),
      regionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region name.')),
      ]),
    }),
  ),
  v.description('Describes the resource location.'),
)

export type ResourceLocation = v.InferOutput<typeof ResourceLocationSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const OperationTypeSchema = v.picklist([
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

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const OperationStatusSchema = v.picklist([
  'NotStarted',
  'Started',
  'Failed',
  'Completed',
  'Succeeded',
])

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the operation.')),
      ]),
      resourceName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The resource name.')),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type. ')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the operation was initialized (e.g., <code>1479816991.349</code>).',
          ),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region and Availability Zone.')),
      ]),
      isTerminal: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the operation is terminal.'),
        ),
      ]),
      operationDetails: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Details about the operation (e.g., <code>Debian-1GB-Ohio-1</code>).'),
        ),
      ]),
      operationType: v.intersect([
        OperationTypeSchema,
        v.pipe(v.any(), v.description('The type of operation. ')),
      ]),
      status: v.intersect([
        OperationStatusSchema,
        v.pipe(v.any(), v.description('The status of the operation. ')),
      ]),
      statusChangedAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the status was changed (e.g., <code>1479816991.349</code>).',
          ),
        ),
      ]),
      errorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
      errorDetails: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error details.')),
      ]),
    }),
  ),
  v.description('Describes the API operation.'),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationListSchema = v.array(OperationSchema)

export type OperationList = v.InferOutput<typeof OperationListSchema>

export const AllocateStaticIpResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type AllocateStaticIpResult = v.InferOutput<typeof AllocateStaticIpResultSchema>

export const AllocateStaticIpRequestSchema = v.object({
  staticIpName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the static IP address.')),
  ]),
})

export type AllocateStaticIpRequest = v.InferOutput<typeof AllocateStaticIpRequestSchema>

export const ServiceExceptionSchema = v.any()

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const OperationFailureExceptionSchema = v.any()

export type OperationFailureException = v.InferOutput<typeof OperationFailureExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const AccountSetupInProgressExceptionSchema = v.any()

export type AccountSetupInProgressException = v.InferOutput<
  typeof AccountSetupInProgressExceptionSchema
>

export const UnauthenticatedExceptionSchema = v.any()

export type UnauthenticatedException = v.InferOutput<typeof UnauthenticatedExceptionSchema>

export const AttachCertificateToDistributionResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type AttachCertificateToDistributionResult = v.InferOutput<
  typeof AttachCertificateToDistributionResultSchema
>

export const AttachCertificateToDistributionRequestSchema = v.object({
  distributionName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the distribution that the certificate will be attached to.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      ),
    ),
  ]),
  certificateName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the certificate to attach to a distribution.</p> <p>Only certificates with a status of <code>ISSUED</code> can be attached to a distribution.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p> <note> <p>This is the name of the certificate resource type and is used only to reference the certificate in other API actions. It can be different than the domain name of the certificate. For example, your certificate name might be <code>WordPress-Blog-Certificate</code> and the domain name of the certificate might be <code>example.com</code>.</p> </note>',
      ),
    ),
  ]),
})

export type AttachCertificateToDistributionRequest = v.InferOutput<
  typeof AttachCertificateToDistributionRequestSchema
>

export const AttachDiskResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type AttachDiskResult = v.InferOutput<typeof AttachDiskResultSchema>

export const AttachDiskRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The unique Lightsail disk name (e.g., <code>my-disk</code>).')),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Lightsail instance where you want to utilize the storage disk.',
      ),
    ),
  ]),
  diskPath: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description('The disk path to expose to the instance (e.g., <code>/dev/xvdf</code>).'),
    ),
  ]),
  autoMounting: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value used to determine the automatic mounting of a storage volume to a virtual computer. The default value is <code>False</code>.</p> <important> <p>This value only applies to Lightsail for Research resources.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type AttachDiskRequest = v.InferOutput<typeof AttachDiskRequestSchema>

export const AttachInstancesToLoadBalancerResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type AttachInstancesToLoadBalancerResult = v.InferOutput<
  typeof AttachInstancesToLoadBalancerResultSchema
>

export const ResourceNameListSchema = v.array(ResourceNameSchema)

export type ResourceNameList = v.InferOutput<typeof ResourceNameListSchema>

export const AttachInstancesToLoadBalancerRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the load balancer.')),
  ]),
  instanceNames: v.intersect([
    ResourceNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An array of strings representing the instance name(s) you want to attach to your load balancer.</p> <p>An instance must be <code>running</code> before you can attach it to your load balancer.</p> <p>There are no additional limits on the number of instances you can attach to your load balancer, aside from the limit of Lightsail instances you can create in your account (20).</p>',
      ),
    ),
  ]),
})

export type AttachInstancesToLoadBalancerRequest = v.InferOutput<
  typeof AttachInstancesToLoadBalancerRequestSchema
>

export const AttachLoadBalancerTlsCertificateResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.</p> <p>These SSL/TLS certificates are only usable by Lightsail load balancers. You can't get the certificate and use it for another purpose.</p>",
        ),
      ),
    ]),
  }),
)

export type AttachLoadBalancerTlsCertificateResult = v.InferOutput<
  typeof AttachLoadBalancerTlsCertificateResultSchema
>

export const AttachLoadBalancerTlsCertificateRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the load balancer to which you want to associate the SSL/TLS certificate.',
      ),
    ),
  ]),
  certificateName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your SSL/TLS certificate.')),
  ]),
})

export type AttachLoadBalancerTlsCertificateRequest = v.InferOutput<
  typeof AttachLoadBalancerTlsCertificateRequestSchema
>

export const AttachStaticIpResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type AttachStaticIpResult = v.InferOutput<typeof AttachStaticIpResultSchema>

export const AttachStaticIpRequestSchema = v.object({
  staticIpName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the static IP.')),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The instance name to which you want to attach the static IP address.'),
    ),
  ]),
})

export type AttachStaticIpRequest = v.InferOutput<typeof AttachStaticIpRequestSchema>

export const CloseInstancePublicPortsResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CloseInstancePublicPortsResult = v.InferOutput<
  typeof CloseInstancePublicPortsResultSchema
>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const NetworkProtocolSchema = v.picklist(['tcp', 'all', 'udp', 'icmp'])

export type NetworkProtocol = v.InferOutput<typeof NetworkProtocolSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const PortInfoSchema = v.pipe(
  v.partial(
    v.object({
      fromPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      toPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      protocol: v.intersect([
        NetworkProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
      cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>Examples:</p> <ul> <li> <p>To allow the IP address <code>192.0.2.44</code>, specify <code>192.0.2.44</code> or <code>192.0.2.44/32</code>. </p> </li> <li> <p>To allow the IP addresses <code>192.0.2.0</code> to <code>192.0.2.255</code>, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      ipv6Cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      cidrListAliases: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes ports to open on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  ),
)

export type PortInfo = v.InferOutput<typeof PortInfoSchema>

export const CloseInstancePublicPortsRequestSchema = v.object({
  portInfo: v.intersect([
    PortInfoSchema,
    v.pipe(
      v.any(),
      v.description('An object to describe the ports to close for the specified instance.'),
    ),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance for which to close ports.')),
  ]),
})

export type CloseInstancePublicPortsRequest = v.InferOutput<
  typeof CloseInstancePublicPortsRequestSchema
>

export const CopySnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CopySnapshotResult = v.InferOutput<typeof CopySnapshotResultSchema>

export const CopySnapshotRequestSchema = v.object({
  sourceSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the source manual snapshot to copy.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying a manual snapshot as another manual snapshot.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  sourceResourceName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the source instance or disk from which the source automatic snapshot was created.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  restoreDate: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date of the source automatic snapshot to copy. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  useLatestRestorableAutoSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value to indicate whether to use the latest available automatic snapshot of the specified source instance or disk.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  targetSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the new manual snapshot to be created as a copy.')),
  ]),
  sourceRegion: v.intersect([
    RegionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services Region where the source manual or automatic snapshot is located.',
      ),
    ),
  ]),
})

export type CopySnapshotRequest = v.InferOutput<typeof CopySnapshotRequestSchema>

export const AccessTypeSchema = v.picklist(['public', 'private'])

export type AccessType = v.InferOutput<typeof AccessTypeSchema>

export const AccessRulesSchema = v.pipe(
  v.partial(
    v.object({
      getObject: v.intersect([
        AccessTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the anonymous access to all objects in a bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>public</code> - Sets all objects in the bucket to public (read-only), making them readable by anyone in the world.</p> <p>If the <code>getObject</code> value is set to <code>public</code>, then all objects in the bucket default to public regardless of the <code>allowPublicOverrides</code> value.</p> </li> <li> <p> <code>private</code> - Sets all objects in the bucket to private, making them readable only by you or anyone you give access to.</p> <p>If the <code>getObject</code> value is set to <code>private</code>, and the <code>allowPublicOverrides</code> value is set to <code>true</code>, then all objects in the bucket default to private unless they are configured with a <code>public-read</code> ACL. Individual objects with a <code>public-read</code> ACL are readable by anyone in the world.</p> </li> </ul>',
          ),
        ),
      ]),
      allowPublicOverrides: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the <code>getObject</code> option that is currently specified.</p> <p>When this is true, you can use the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html">PutObjectAcl</a> Amazon S3 API action to set individual objects to public (read-only) using the <code>public-read</code> ACL, or to private using the <code>private</code> ACL.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the anonymous access permissions for an Amazon Lightsail bucket and its objects.</p> <p>For more information about bucket access permissions, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-understanding-bucket-permissions">Understanding bucket permissions in Amazon Lightsail</a> in the </p> <p> <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type AccessRules = v.InferOutput<typeof AccessRulesSchema>

export const BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$/),
  v.minCodePoints(3),
  v.maxCodePoints(54),
)

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key of the tag.</p> <p>Constraints: Tag keys accept a maximum of 128 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
          ),
        ),
      ]),
      value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of the tag.</p> <p>Constraints: Tag values accept a maximum of 256 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a tag key and optional value assigned to an Amazon Lightsail resource.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const PartnerIdListSchema = v.pipe(v.array(NonEmptyStringSchema), v.maxLength(10))

export type PartnerIdList = v.InferOutput<typeof PartnerIdListSchema>

export const ResourceReceivingAccessSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the Lightsail instance.')),
      ]),
      resourceType: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (for example, <code>Instance</code>).'),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Lightsail instance that has access to a Lightsail bucket.'),
)

export type ResourceReceivingAccess = v.InferOutput<typeof ResourceReceivingAccessSchema>

export const AccessReceiverListSchema = v.array(ResourceReceivingAccessSchema)

export type AccessReceiverList = v.InferOutput<typeof AccessReceiverListSchema>

export const BucketStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state code of the bucket.</p> <p>The following codes are possible:</p> <ul> <li> <p> <code>OK</code> - The bucket is in a running state.</p> </li> <li> <p> <code>Unknown</code> - Creation of the bucket might have timed-out. You might want to delete the bucket and create a new one.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message that describes the state of the bucket.')),
      ]),
    }),
  ),
  v.description('Describes the state of an Amazon Lightsail bucket.'),
)

export type BucketState = v.InferOutput<typeof BucketStateSchema>

export const BucketAccessLogPrefixSchema = v.pipe(
  v.string(),
  v.regex(/^[\w\/!.*')(-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type BucketAccessLogPrefix = v.InferOutput<typeof BucketAccessLogPrefixSchema>

export const BucketAccessLogConfigSchema = v.pipe(
  v.object({
    enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether bucket access logging is enabled for the bucket.',
        ),
      ),
    ]),
    destination: v.optional(
      v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the bucket where the access logs are saved. The destination can be a Lightsail bucket in the same account, and in the same Amazon Web Services Region as the source bucket.</p> <note> <p>This parameter is required when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
          ),
        ),
      ]),
    ),
    prefix: v.optional(
      v.intersect([
        BucketAccessLogPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The optional object prefix for the bucket access log.</p> <p>The prefix is an optional addition to the object key that organizes your access log files in the destination bucket. For example, if you specify a <code>logs/</code> prefix, then each log object will begin with the <code>logs/</code> prefix in its key (for example, <code>logs/2021-11-01-21-32-16-E568B2907131C0C0</code>).</p> <note> <p>This parameter can be optionally specified when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes the access log configuration for a bucket in the Amazon Lightsail object storage service.</p> <p>For more information about bucket access logs, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-bucket-access-logs">Logging bucket requests using access logging in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type BucketAccessLogConfig = v.InferOutput<typeof BucketAccessLogConfigSchema>

export const BucketSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lightsail resource type of the bucket (for example, <code>Bucket</code>).',
          ),
        ),
      ]),
      accessRules: v.intersect([
        AccessRulesSchema,
        v.pipe(v.any(), v.description('An object that describes the access rules of the bucket.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the bucket.')),
      ]),
      bundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the bundle currently applied to the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle of a bucket.</p>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the distribution was created.')),
      ]),
      url: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The URL of the bucket.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the location of the bucket, such as the Amazon Web Services Region and Availability Zone.',
          ),
        ),
      ]),
      name: v.intersect([
        BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the bucket.')),
      ]),
      supportCode: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code for a bucket. Include this code in your email to support when you have questions about a Lightsail bucket. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the bucket. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en/articles/amazon-lightsail-tags">Tags in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.',
          ),
        ),
      ]),
      objectVersioning: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether object versioning is enabled for the bucket.</p> <p>The following options can be configured:</p> <ul> <li> <p> <code>Enabled</code> - Object versioning is enabled.</p> </li> <li> <p> <code>Suspended</code> - Object versioning was previously enabled but is currently suspended. Existing object versions are retained.</p> </li> <li> <p> <code>NeverEnabled</code> - Object versioning has never been enabled.</p> </li> </ul>',
          ),
        ),
      ]),
      ableToUpdateBundle: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle.</p> <p>You can update a bucket\'s bundle only one time within a monthly Amazon Web Services billing cycle.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change a bucket\'s bundle.</p>',
          ),
        ),
      ]),
      readonlyAccessAccounts: v.intersect([
        PartnerIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that specify the Amazon Web Services account IDs that have read-only access to the bucket.',
          ),
        ),
      ]),
      resourcesReceivingAccess: v.intersect([
        AccessReceiverListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of objects that describe Lightsail instances that have access to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action to update the instances that have access to a bucket.</p>',
          ),
        ),
      ]),
      state: v.intersect([
        BucketStateSchema,
        v.pipe(v.any(), v.description('An object that describes the state of the bucket.')),
      ]),
      accessLogConfig: v.intersect([
        BucketAccessLogConfigSchema,
        v.pipe(
          v.any(),
          v.description('An object that describes the access log configuration for the bucket.'),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Lightsail bucket.'),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const CreateBucketResultSchema = v.partial(
  v.object({
    bucket: v.intersect([
      BucketSchema,
      v.pipe(v.any(), v.description('An object that describes the bucket that is created.')),
    ]),
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateBucketResult = v.InferOutput<typeof CreateBucketResultSchema>

export const CreateBucketRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the bucket.</p> <p>For more information about bucket names, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/bucket-naming-rules-in-amazon-lightsail">Bucket naming rules in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      ),
    ),
  ]),
  bundleId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the bundle to use for the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle after the bucket is created.</p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tag keys and optional values to add to the bucket during creation.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_TagResource.html">TagResource</a> action to tag the bucket after it\'s created.</p>',
        ),
      ),
    ]),
  ),
  enableObjectVersioning: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value that indicates whether to enable versioning of objects in the bucket.</p> <p>For more information about versioning, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-managing-bucket-object-versioning">Enabling and suspending object versioning in a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateBucketRequest = v.InferOutput<typeof CreateBucketRequestSchema>

export const IAMAccessKeyIdSchema = v.pipe(v.string(), v.regex(/^[A-Z0-9]{20}$/), v.codePoints(20))

export type IAMAccessKeyId = v.InferOutput<typeof IAMAccessKeyIdSchema>

export const StatusTypeSchema = v.picklist(['Active', 'Inactive'])

export type StatusType = v.InferOutput<typeof StatusTypeSchema>

export const AccessKeyLastUsedSchema = v.pipe(
  v.partial(
    v.object({
      lastUsedDate: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date and time when the access key was most recently used.</p> <p>This value is null if the access key has not been used.</p>',
          ),
        ),
      ]),
      region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services Region where this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
          ),
        ),
      ]),
      serviceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the Amazon Web Services service with which this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the last time an access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action.</p> </note>',
  ),
)

export type AccessKeyLastUsed = v.InferOutput<typeof AccessKeyLastUsedSchema>

export const AccessKeySchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.intersect([
        IAMAccessKeyIdSchema,
        v.pipe(v.any(), v.description('The ID of the access key.')),
      ]),
      secretAccessKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret access key used to sign requests.</p> <p>You should store the secret access key in a safe location. We recommend that you delete the access key if the secret access key is compromised.</p>',
          ),
        ),
      ]),
      status: v.intersect([
        StatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the access key.</p> <p>A status of <code>Active</code> means that the key is valid, while <code>Inactive</code> means it is not.</p>',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the access key was created.')),
      ]),
      lastUsed: v.intersect([
        AccessKeyLastUsedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the last time the access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If the access key has not been used, the <code>region</code> and <code>serviceName</code> values are <code>N/A</code>, and the <code>lastUsedDate</code> value is null.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an access key for an Amazon Lightsail bucket.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action to create an access key for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
  ),
)

export type AccessKey = v.InferOutput<typeof AccessKeySchema>

export const CreateBucketAccessKeyResultSchema = v.partial(
  v.object({
    accessKey: v.intersect([
      AccessKeySchema,
      v.pipe(v.any(), v.description('An object that describes the access key that is created.')),
    ]),
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateBucketAccessKeyResult = v.InferOutput<typeof CreateBucketAccessKeyResultSchema>

export const CreateBucketAccessKeyRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the bucket that the new access key will belong to, and grant access to.',
      ),
    ),
  ]),
})

export type CreateBucketAccessKeyRequest = v.InferOutput<typeof CreateBucketAccessKeyRequestSchema>

export const CertificateNameSchema = v.string()

export type CertificateName = v.InferOutput<typeof CertificateNameSchema>

export const DomainNameSchema = v.string()

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const CertificateStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
])

export type CertificateStatus = v.InferOutput<typeof CertificateStatusSchema>

export const SerialNumberSchema = v.string()

export type SerialNumber = v.InferOutput<typeof SerialNumberSchema>

export const SubjectAlternativeNameListSchema = v.array(DomainNameSchema)

export type SubjectAlternativeNameList = v.InferOutput<typeof SubjectAlternativeNameListSchema>

export const ResourceRecordSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the record.'))]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The DNS record type.'))]),
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the DNS record.')),
      ]),
    }),
  ),
  v.description(
    "Describes the domain name system (DNS) records to add to your domain's DNS to validate it for an Amazon Lightsail certificate.",
  ),
)

export type ResourceRecord = v.InferOutput<typeof ResourceRecordSchema>

export const DnsRecordCreationStateCodeSchema = v.picklist(['SUCCEEDED', 'STARTED', 'FAILED'])

export type DnsRecordCreationStateCode = v.InferOutput<typeof DnsRecordCreationStateCodeSchema>

export const DnsRecordCreationStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        DnsRecordCreationStateCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added to the domain.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation records failed to be added to the domain.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The message that describes the reason for the status code.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the creation state of the canonical name (CNAME) records that are automatically added by Amazon Lightsail to the DNS of a domain to validate domain ownership for an SSL/TLS certificate.</p> <p>When you create an SSL/TLS certificate for a Lightsail resource, you must add a set of CNAME records to the DNS of the domains for the certificate to validate that you own the domains. Lightsail can automatically add the CNAME records to the DNS of the domain if the DNS zone for the domain exists within your Lightsail account. If automatic record addition fails, or if you manage the DNS of your domain using a third-party service, then you must manually add the CNAME records to the DNS of your domain. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/verify-tls-ssl-certificate-using-dns-cname-https">Verify an SSL/TLS certificate in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type DnsRecordCreationState = v.InferOutput<typeof DnsRecordCreationStateSchema>

export const CertificateDomainValidationStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'FAILED',
  'SUCCESS',
])

export type CertificateDomainValidationStatus = v.InferOutput<
  typeof CertificateDomainValidationStatusSchema
>

export const DomainValidationRecordSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of the certificate validation record. For example, <code>example.com</code> or <code>www.example.com</code>.',
          ),
        ),
      ]),
      resourceRecord: v.intersect([
        ResourceRecordSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object that describes the DNS records to add to your domain's DNS to validate it for the certificate.",
          ),
        ),
      ]),
      dnsRecordCreationState: v.intersect([
        DnsRecordCreationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
          ),
        ),
      ]),
      validationStatus: v.intersect([
        CertificateDomainValidationStatusSchema,
        v.pipe(v.any(), v.description('The validation status of the record.')),
      ]),
    }),
  ),
  v.description(
    'Describes the domain name system (DNS) records that you must add to the DNS of your registered domain to validate ownership for an Amazon Lightsail SSL/TLS certificate.',
  ),
)

export type DomainValidationRecord = v.InferOutput<typeof DomainValidationRecordSchema>

export const DomainValidationRecordListSchema = v.array(DomainValidationRecordSchema)

export type DomainValidationRecordList = v.InferOutput<typeof DomainValidationRecordListSchema>

export const RequestFailureReasonSchema = v.string()

export type RequestFailureReason = v.InferOutput<typeof RequestFailureReasonSchema>

export const InUseResourceCountSchema = v.pipe(v.number(), v.integer())

export type InUseResourceCount = v.InferOutput<typeof InUseResourceCountSchema>

export const KeyAlgorithmSchema = v.string()

export type KeyAlgorithm = v.InferOutput<typeof KeyAlgorithmSchema>

export const IssuerCASchema = v.string()

export type IssuerCA = v.InferOutput<typeof IssuerCASchema>

export const EligibleToRenewSchema = v.string()

export type EligibleToRenew = v.InferOutput<typeof EligibleToRenewSchema>

export const RenewalStatusSchema = v.picklist([
  'PendingAutoRenewal',
  'PendingValidation',
  'Success',
  'Failed',
])

export type RenewalStatus = v.InferOutput<typeof RenewalStatusSchema>

export const RenewalStatusReasonSchema = v.string()

export type RenewalStatusReason = v.InferOutput<typeof RenewalStatusReasonSchema>

export const RenewalSummarySchema = v.pipe(
  v.partial(
    v.object({
      domainValidationRecords: v.intersect([
        DomainValidationRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describe the domain validation records of the certificate.',
          ),
        ),
      ]),
      renewalStatus: v.intersect([
        RenewalStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
          ),
        ),
      ]),
      renewalStatusReason: v.intersect([
        RenewalStatusReasonSchema,
        v.pipe(v.any(), v.description('The reason for the renewal status of the certificate.')),
      ]),
      updatedAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the certificate was last updated.')),
      ]),
    }),
  ),
  v.description(
    'Describes the status of a SSL/TLS certificate renewal managed by Amazon Lightsail.',
  ),
)

export type RenewalSummary = v.InferOutput<typeof RenewalSummarySchema>

export const RevocationReasonSchema = v.string()

export type RevocationReason = v.InferOutput<typeof RevocationReasonSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the certificate.')),
      ]),
      name: v.intersect([
        CertificateNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the certificate (e.g., <code>my-certificate</code>).'),
        ),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The domain name of the certificate.')),
      ]),
      status: v.intersect([
        CertificateStatusSchema,
        v.pipe(v.any(), v.description('The validation status of the certificate.')),
      ]),
      serialNumber: v.intersect([
        SerialNumberSchema,
        v.pipe(v.any(), v.description('The serial number of the certificate.')),
      ]),
      subjectAlternativeNames: v.intersect([
        SubjectAlternativeNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) of the certificate.',
          ),
        ),
      ]),
      domainValidationRecords: v.intersect([
        DomainValidationRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describe the domain validation records of the certificate.',
          ),
        ),
      ]),
      requestFailureReason: v.intersect([
        RequestFailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> to contact Amazon Web Services Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
          ),
        ),
      ]),
      inUseResourceCount: v.intersect([
        InUseResourceCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of Lightsail resources that the certificate is attached to.'),
        ),
      ]),
      keyAlgorithm: v.intersect([
        KeyAlgorithmSchema,
        v.pipe(
          v.any(),
          v.description(
            'The algorithm used to generate the key pair (the public and private key) of the certificate.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the certificate was created.')),
      ]),
      issuedAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the certificate was issued.')),
      ]),
      issuerCA: v.intersect([
        IssuerCASchema,
        v.pipe(v.any(), v.description('The certificate authority that issued the certificate.')),
      ]),
      notBefore: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the certificate is first valid.')),
      ]),
      notAfter: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the certificate expires.')),
      ]),
      eligibleToRenew: v.intersect([
        EligibleToRenewSchema,
        v.pipe(v.any(), v.description('The renewal eligibility of the certificate.')),
      ]),
      renewalSummary: v.intersect([
        RenewalSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the status of the certificate renewal managed by Lightsail.',
          ),
        ),
      ]),
      revokedAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          ),
        ),
      ]),
      revocationReason: v.intersect([
        RevocationReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail certificate. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the full details of an Amazon Lightsail SSL/TLS certificate.</p> <note> <p>To get a summary of a certificate, use the <code>GetCertificates</code> action and ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
  ),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateSummarySchema = v.pipe(
  v.partial(
    v.object({
      certificateArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the certificate.')),
      ]),
      certificateName: v.intersect([
        CertificateNameSchema,
        v.pipe(v.any(), v.description('The name of the certificate.')),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The domain name of the certificate.')),
      ]),
      certificateDetail: v.intersect([
        CertificateSchema,
        v.pipe(v.any(), v.description('An object that describes a certificate in detail.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Lightsail SSL/TLS certificate.'),
)

export type CertificateSummary = v.InferOutput<typeof CertificateSummarySchema>

export const CreateCertificateResultSchema = v.partial(
  v.object({
    certificate: v.intersect([
      CertificateSummarySchema,
      v.pipe(v.any(), v.description('An object that describes the certificate created.')),
    ]),
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateCertificateResult = v.InferOutput<typeof CreateCertificateResultSchema>

export const CreateCertificateRequestSchema = v.object({
  certificateName: v.intersect([
    CertificateNameSchema,
    v.pipe(v.any(), v.description('The name for the certificate.')),
  ]),
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The domain name (e.g., <code>example.com</code>) for the certificate.'),
    ),
  ]),
  subjectAlternativeNames: v.optional(
    v.intersect([
      SubjectAlternativeNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.</p> <p>You can specify a maximum of nine alternate domains (in addition to the primary domain name).</p> <p>Wildcard domain entries (e.g., <code>*.example.com</code>) are not supported.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the certificate during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateCertificateRequest = v.InferOutput<typeof CreateCertificateRequestSchema>

export const CreateCloudFormationStackResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateCloudFormationStackResult = v.InferOutput<
  typeof CreateCloudFormationStackResultSchema
>

export const PortInfoSourceTypeSchema = v.picklist(['DEFAULT', 'INSTANCE', 'NONE', 'CLOSED'])

export type PortInfoSourceType = v.InferOutput<typeof PortInfoSourceTypeSchema>

export const InstanceEntrySchema = v.pipe(
  v.object({
    sourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the export snapshot record, which contains the exported Lightsail instance snapshot that will be used as the source of the new Amazon EC2 instance.</p> <p>Use the <code>get export snapshot records</code> operation to get a list of export snapshot records that you can use to create a CloudFormation stack.</p>',
        ),
      ),
    ]),
    instanceType: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance type (e.g., <code>t2.micro</code>) to use for the new Amazon EC2 instance.',
        ),
      ),
    ]),
    portInfoSource: v.intersect([
      PortInfoSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port configuration to use for the new Amazon EC2 instance.</p> <p>The following configuration options are available:</p> <ul> <li> <p> <code>DEFAULT</code> - Use the default firewall settings from the Lightsail instance blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>INSTANCE</code> - Use the configured firewall settings from the source Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will be configured to match the configuration of the source Lightsail instance. For example, if the source instance is configured for dual-stack (IPv4 and IPv6), then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2. If the source instance is configured for IPv4 only, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>NONE</code> - Use the default Amazon EC2 security group. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>CLOSED</code> - All ports closed. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> </ul> <note> <p>If you configured <code>lightsail-connect</code> as a <code>cidrListAliases</code> on your instance, or if you chose to allow the Lightsail browser-based SSH or RDP clients to connect to your instance, that configuration is not carried over to your new Amazon EC2 instance.</p> </note>',
        ),
      ),
    ]),
    userData: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>.</p> </note>',
          ),
        ),
      ]),
    ),
    availabilityZone: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Availability Zone for the new Amazon EC2 instance.')),
    ]),
  }),
  v.description(
    'Describes the Amazon Elastic Compute Cloud instance and related resources to be created using the <code>create cloud formation stack</code> operation.',
  ),
)

export type InstanceEntry = v.InferOutput<typeof InstanceEntrySchema>

export const InstanceEntryListSchema = v.array(InstanceEntrySchema)

export type InstanceEntryList = v.InferOutput<typeof InstanceEntryListSchema>

export const CreateCloudFormationStackRequestSchema = v.object({
  instances: v.intersect([
    InstanceEntryListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of parameters that will be used to create the new Amazon EC2 instance. You can only pass one instance entry at a time in this array. You will get an invalid parameter error if you pass more than one instance entry in this array.',
      ),
    ),
  ]),
})

export type CreateCloudFormationStackRequest = v.InferOutput<
  typeof CreateCloudFormationStackRequestSchema
>

export const CreateContactMethodResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateContactMethodResult = v.InferOutput<typeof CreateContactMethodResultSchema>

export const ContactProtocolSchema = v.picklist(['Email', 'SMS'])

export type ContactProtocol = v.InferOutput<typeof ContactProtocolSchema>

export const StringMax256Schema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type StringMax256 = v.InferOutput<typeof StringMax256Schema>

export const CreateContactMethodRequestSchema = v.object({
  protocol: v.intersect([
    ContactProtocolSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The protocol of the contact method, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <p>The <code>SMS</code> protocol is supported only in the following Amazon Web Services Regions.</p> <ul> <li> <p>US East (N. Virginia) (<code>us-east-1</code>)</p> </li> <li> <p>US West (Oregon) (<code>us-west-2</code>)</p> </li> <li> <p>Europe (Ireland) (<code>eu-west-1</code>)</p> </li> <li> <p>Asia Pacific (Tokyo) (<code>ap-northeast-1</code>)</p> </li> <li> <p>Asia Pacific (Singapore) (<code>ap-southeast-1</code>)</p> </li> <li> <p>Asia Pacific (Sydney) (<code>ap-southeast-2</code>)</p> </li> </ul> <p>For a list of countries/regions where SMS text messages can be sent, and the latest Amazon Web Services Regions where SMS text messaging is supported, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-supported-regions-countries.html">Supported Regions and Countries</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>For more information about notifications in Amazon Lightsail, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      ),
    ),
  ]),
  contactEndpoint: v.intersect([
    StringMax256Schema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The destination of the contact method, such as an email address or a mobile phone number.</p> <p>Use the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone number structure used for international telecommunication. Phone numbers that follow this format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and the country code. For example, a U.S. phone number in E.164 format would be specified as +1XXX5550100. For more information, see <a href="https://en.wikipedia.org/wiki/E.164">E.164</a> on <i>Wikipedia</i>.</p>',
      ),
    ),
  ]),
})

export type CreateContactMethodRequest = v.InferOutput<typeof CreateContactMethodRequestSchema>

export const ContainerServiceNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type ContainerServiceName = v.InferOutput<typeof ContainerServiceNameSchema>

export const ContainerServicePowerNameSchema = v.picklist([
  'nano',
  'micro',
  'small',
  'medium',
  'large',
  'xlarge',
])

export type ContainerServicePowerName = v.InferOutput<typeof ContainerServicePowerNameSchema>

export const ContainerServiceStateSchema = v.picklist([
  'PENDING',
  'READY',
  'RUNNING',
  'UPDATING',
  'DELETING',
  'DISABLED',
  'DEPLOYING',
])

export type ContainerServiceState = v.InferOutput<typeof ContainerServiceStateSchema>

export const ContainerServiceStateDetailCodeSchema = v.picklist([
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

export type ContainerServiceStateDetailCode = v.InferOutput<
  typeof ContainerServiceStateDetailCodeSchema
>

export const ContainerServiceStateDetailSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        ContainerServiceStateDetailCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state code of the container service.</p> <p>The following state codes are possible:</p> <ul> <li> <p>The following state codes are possible if your container service is in a <code>DEPLOYING</code> or <code>UPDATING</code> state:</p> <ul> <li> <p> <code>CREATING_SYSTEM_RESOURCES</code> - The system resources for your container service are being created.</p> </li> <li> <p> <code>CREATING_NETWORK_INFRASTRUCTURE</code> - The network infrastructure for your container service are being created.</p> </li> <li> <p> <code>PROVISIONING_CERTIFICATE</code> - The SSL/TLS certificate for your container service is being created.</p> </li> <li> <p> <code>PROVISIONING_SERVICE</code> - Your container service is being provisioned.</p> </li> <li> <p> <code>CREATING_DEPLOYMENT</code> - Your deployment is being created on your container service.</p> </li> <li> <p> <code>EVALUATING_HEALTH_CHECK</code> - The health of your deployment is being evaluated.</p> </li> <li> <p> <code>ACTIVATING_DEPLOYMENT</code> - Your deployment is being activated.</p> </li> </ul> </li> <li> <p>The following state codes are possible if your container service is in a <code>PENDING</code> state:</p> <ul> <li> <p> <code>CERTIFICATE_LIMIT_EXCEEDED</code> - The SSL/TLS certificate required for your container service exceeds the maximum number of certificates allowed for your account.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code> - An error was experienced when your container service was being created.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A message that provides more information for the state code.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the current state of a container service.'),
)

export type ContainerServiceStateDetail = v.InferOutput<typeof ContainerServiceStateDetailSchema>

export const ContainerServiceScaleSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type ContainerServiceScale = v.InferOutput<typeof ContainerServiceScaleSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ContainerServiceDeploymentStateSchema = v.picklist([
  'ACTIVATING',
  'ACTIVE',
  'INACTIVE',
  'FAILED',
])

export type ContainerServiceDeploymentState = v.InferOutput<
  typeof ContainerServiceDeploymentStateSchema
>

export const EnvironmentSchema = v.record(v.string(), StringSchema)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const ContainerServiceProtocolSchema = v.picklist(['HTTP', 'HTTPS', 'TCP', 'UDP'])

export type ContainerServiceProtocol = v.InferOutput<typeof ContainerServiceProtocolSchema>

export const PortMapSchema = v.record(v.string(), ContainerServiceProtocolSchema)

export type PortMap = v.InferOutput<typeof PortMapSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      image: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the image used for the container.</p> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, if your container service name is <code>container-service-1</code>, the container image label is <code>mystaticsite</code>, and you want to use the third (<code>3</code>) version of the registered container image, then you should specify <code>:container-service-1.mystaticsite.3</code>. To use the latest version of a container image, specify <code>latest</code> instead of a version number (for example, <code>:container-service-1.mystaticsite.latest</code>). Lightsail will automatically use the highest numbered version of the registered container image.</p> <p>Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p>",
          ),
        ),
      ]),
      command: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The launch command for the container.')),
      ]),
      environment: v.intersect([
        EnvironmentSchema,
        v.pipe(v.any(), v.description('The environment variables of the container.')),
      ]),
      ports: v.intersect([
        PortMapSchema,
        v.pipe(v.any(), v.description('The open firewall ports of the container.')),
      ]),
    }),
  ),
  v.description(
    'Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.',
  ),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainerMapSchema = v.record(v.string(), ContainerSchema)

export type ContainerMap = v.InferOutput<typeof ContainerMapSchema>

export const ContainerServiceHealthCheckConfigSchema = v.pipe(
  v.partial(
    v.object({
      healthyThreshold: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health checks successes required before moving the container to the <code>Healthy</code> state. The default value is <code>2</code>.',
          ),
        ),
      ]),
      unhealthyThreshold: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health check failures required before moving the container to the <code>Unhealthy</code> state. The default value is <code>2</code>.',
          ),
        ),
      ]),
      timeoutSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is <code>2</code>.',
          ),
        ),
      ]),
      intervalSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is <code>5</code>.',
          ),
        ),
      ]),
      path: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path on the container on which to perform the health check. The default value is <code>/</code>.',
          ),
        ),
      ]),
      successCodes: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP codes to use when checking for a successful response from a container. You can specify values between <code>200</code> and <code>499</code>. You can specify multiple values (for example, <code>200,202</code>) or a range of values (for example, <code>200-299</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the health check configuration of an Amazon Lightsail container service.',
  ),
)

export type ContainerServiceHealthCheckConfig = v.InferOutput<
  typeof ContainerServiceHealthCheckConfigSchema
>

export const ContainerServiceEndpointSchema = v.pipe(
  v.partial(
    v.object({
      containerName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the container entry of the deployment that the endpoint configuration applies to.',
          ),
        ),
      ]),
      containerPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The port of the specified container to which traffic is forwarded to.'),
        ),
      ]),
      healthCheck: v.intersect([
        ContainerServiceHealthCheckConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the health check configuration of the container.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the public endpoint configuration of a deployment of an Amazon Lightsail container service.',
  ),
)

export type ContainerServiceEndpoint = v.InferOutput<typeof ContainerServiceEndpointSchema>

export const ContainerServiceDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      version: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The version number of the deployment.')),
      ]),
      state: v.intersect([
        ContainerServiceDeploymentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The state of the deployment.</p> <p>A deployment can be in one of the following states:</p> <ul> <li> <p> <code>Activating</code> - The deployment is being created.</p> </li> <li> <p> <code>Active</code> - The deployment was successfully created, and it's currently running on the container service. The container service can have only one deployment in an active state at a time.</p> </li> <li> <p> <code>Inactive</code> - The deployment was previously successfully created, but it is not currently running on the container service.</p> </li> <li> <p> <code>Failed</code> - The deployment failed. Use the <code>GetContainerLog</code> action to view the log events for the containers in the deployment to try to determine the reason for the failure.</p> </li> </ul>",
          ),
        ),
      ]),
      containers: v.intersect([
        ContainerMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the configuration for the containers of the deployment.',
          ),
        ),
      ]),
      publicEndpoint: v.intersect([
        ContainerServiceEndpointSchema,
        v.pipe(v.any(), v.description('An object that describes the endpoint of the deployment.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the deployment was created.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  ),
)

export type ContainerServiceDeployment = v.InferOutput<typeof ContainerServiceDeploymentSchema>

export const ContainerServicePublicDomainsListSchema = v.array(StringSchema)

export type ContainerServicePublicDomainsList = v.InferOutput<
  typeof ContainerServicePublicDomainsListSchema
>

export const ContainerServicePublicDomainsSchema = v.record(
  v.string(),
  ContainerServicePublicDomainsListSchema,
)

export type ContainerServicePublicDomains = v.InferOutput<
  typeof ContainerServicePublicDomainsSchema
>

export const ContainerServiceECRImagePullerRoleSchema = v.pipe(
  v.partial(
    v.object({
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value that indicates whether the role is activated.'),
        ),
      ]),
      principalArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the role, if it is activated.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the activation status of the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type ContainerServiceECRImagePullerRole = v.InferOutput<
  typeof ContainerServiceECRImagePullerRoleSchema
>

export const PrivateRegistryAccessSchema = v.pipe(
  v.partial(
    v.object({
      ecrImagePullerRole: v.intersect([
        ContainerServiceECRImagePullerRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the activation status of the role that you can use to grant a Lightsail container service access to Amazon ECR private repositories. If the role is activated, the Amazon Resource Name (ARN) of the role is also listed.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the configuration for an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type PrivateRegistryAccess = v.InferOutput<typeof PrivateRegistryAccessSchema>

export const ContainerServiceSchema = v.pipe(
  v.partial(
    v.object({
      containerServiceName: v.intersect([
        ContainerServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the container service.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the container service.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the container service was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the location of the container service, such as the Amazon Web Services Region and Availability Zone.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lightsail resource type of the container service (i.e., <code>ContainerService</code>).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      power: v.intersect([
        ContainerServicePowerNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The power specification of the container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
          ),
        ),
      ]),
      powerId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the power of the container service.')),
      ]),
      state: v.intersect([
        ContainerServiceStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of the container service.</p> <p>The following container service states are possible:</p> <ul> <li> <p> <code>PENDING</code> - The container service is being created.</p> </li> <li> <p> <code>READY</code> - The container service is running but it does not have an active container deployment.</p> </li> <li> <p> <code>DEPLOYING</code> - The container service is launching a container deployment.</p> </li> <li> <p> <code>RUNNING</code> - The container service is running and it has an active container deployment.</p> </li> <li> <p> <code>UPDATING</code> - The container service capacity or its custom domains are being updated.</p> </li> <li> <p> <code>DELETING</code> - The container service is being deleted.</p> </li> <li> <p> <code>DISABLED</code> - The container service is disabled, and its active deployment and containers, if any, are shut down.</p> </li> </ul>',
          ),
        ),
      ]),
      stateDetail: v.intersect([
        ContainerServiceStateDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the current state of the container service.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
          ),
        ),
      ]),
      scale: v.intersect([
        ContainerServiceScaleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scale specification of the container service.</p> <p>The scale specifies the allocated compute nodes of the container service.</p>',
          ),
        ),
      ]),
      currentDeployment: v.intersect([
        ContainerServiceDeploymentSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the current container deployment of the container service.',
          ),
        ),
      ]),
      nextDeployment: v.intersect([
        ContainerServiceDeploymentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the next deployment of the container service.</p> <p>This value is <code>null</code> when there is no deployment in a <code>pending</code> state.</p>',
          ),
        ),
      ]),
      isDisabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the container service is disabled.'),
        ),
      ]),
      principalArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The principal ARN of the container service.</p> <p>The principal ARN can be used to create a trust relationship between your standard Amazon Web Services account and your Lightsail container service. This allows you to give your service permission to access resources in your standard Amazon Web Services account.</p>',
          ),
        ),
      ]),
      privateDomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The private domain name of the container service.</p> <p>The private domain name is accessible only by other resources within the default virtual private cloud (VPC) of your Lightsail account.</p>',
          ),
        ),
      ]),
      publicDomainNames: v.intersect([
        ContainerServicePublicDomainsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The public domain name of the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>See <code>CreateContainerService</code> or <code>UpdateContainerService</code> for information about how to specify public domain names for your Lightsail container service.</p>",
          ),
        ),
      ]),
      url: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The publicly accessible URL of the container service.</p> <p>If no public endpoint is specified in the <code>currentDeployment</code>, this URL returns a 404 response.</p>',
          ),
        ),
      ]),
      privateRegistryAccess: v.intersect([
        PrivateRegistryAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Lightsail container service.'),
)

export type ContainerService = v.InferOutput<typeof ContainerServiceSchema>

export const CreateContainerServiceResultSchema = v.partial(
  v.object({
    containerService: v.intersect([
      ContainerServiceSchema,
      v.pipe(v.any(), v.description('An object that describes a container service.')),
    ]),
  }),
)

export type CreateContainerServiceResult = v.InferOutput<typeof CreateContainerServiceResultSchema>

export const EndpointRequestSchema = v.pipe(
  v.object({
    containerName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the container for the endpoint.')),
    ]),
    containerPort: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The port of the container to which traffic is forwarded to.')),
    ]),
    healthCheck: v.optional(
      v.intersect([
        ContainerServiceHealthCheckConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the health check configuration of the container.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the settings of a public endpoint for an Amazon Lightsail container service.',
  ),
)

export type EndpointRequest = v.InferOutput<typeof EndpointRequestSchema>

export const ContainerServiceDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      containers: v.intersect([
        ContainerMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the configuration for the containers of the deployment.',
          ),
        ),
      ]),
      publicEndpoint: v.intersect([
        EndpointRequestSchema,
        v.pipe(v.any(), v.description('An object that describes the endpoint of the deployment.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  ),
)

export type ContainerServiceDeploymentRequest = v.InferOutput<
  typeof ContainerServiceDeploymentRequestSchema
>

export const ContainerServiceECRImagePullerRoleRequestSchema = v.pipe(
  v.partial(
    v.object({
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value that indicates whether to activate the role.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type ContainerServiceECRImagePullerRoleRequest = v.InferOutput<
  typeof ContainerServiceECRImagePullerRoleRequestSchema
>

export const PrivateRegistryAccessRequestSchema = v.pipe(
  v.partial(
    v.object({
      ecrImagePullerRole: v.intersect([
        ContainerServiceECRImagePullerRoleRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a request to configure an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type PrivateRegistryAccessRequest = v.InferOutput<typeof PrivateRegistryAccessRequestSchema>

export const CreateContainerServiceRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name for the container service.</p> <p>The name that you specify for your container service will make up part of its default domain. The default domain of a container service is typically <code>https://&lt;ServiceName&gt;.&lt;RandomGUID&gt;.&lt;AWSRegion&gt;.cs.amazonlightsail.com</code>. If the name of your container service is <code>container-service-1</code>, and it's located in the US East (Ohio) Amazon Web Services Region (<code>us-east-2</code>), then the domain for your container service will be like the following example: <code>https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com</code> </p> <p>The following are the requirements for container service names:</p> <ul> <li> <p>Must be unique within each Amazon Web Services Region in your Lightsail account.</p> </li> <li> <p>Must contain 1 to 63 characters.</p> </li> <li> <p>Must contain only alphanumeric characters and hyphens.</p> </li> <li> <p>A hyphen (-) can separate words but cannot be at the start or end of the name.</p> </li> </ul>",
      ),
    ),
  ]),
  power: v.intersect([
    ContainerServicePowerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The power specification for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to get a list of power options that you can specify using this parameter, and their base monthly cost.</p>',
      ),
    ),
  ]),
  scale: v.intersect([
    ContainerServiceScaleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The scale specification for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tag keys and optional values to add to the container service during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it\'s created.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
        ),
      ),
    ]),
  ),
  publicDomainNames: v.optional(
    v.intersect([
      ContainerServicePublicDomainsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        ),
      ),
    ]),
  ),
  deployment: v.optional(
    v.intersect([
      ContainerServiceDeploymentRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object that describes a deployment for the container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p>',
        ),
      ),
    ]),
  ),
  privateRegistryAccess: v.optional(
    v.intersect([
      PrivateRegistryAccessRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateContainerServiceRequest = v.InferOutput<
  typeof CreateContainerServiceRequestSchema
>

export const CreateContainerServiceDeploymentResultSchema = v.partial(
  v.object({
    containerService: v.intersect([
      ContainerServiceSchema,
      v.pipe(v.any(), v.description('An object that describes a container service.')),
    ]),
  }),
)

export type CreateContainerServiceDeploymentResult = v.InferOutput<
  typeof CreateContainerServiceDeploymentResultSchema
>

export const CreateContainerServiceDeploymentRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container service for which to create the deployment.'),
    ),
  ]),
  containers: v.optional(
    v.intersect([
      ContainerMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the settings of the containers that will be launched on the container service.',
        ),
      ),
    ]),
  ),
  publicEndpoint: v.optional(
    v.intersect([
      EndpointRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the settings of the public endpoint for the container service.',
        ),
      ),
    ]),
  ),
})

export type CreateContainerServiceDeploymentRequest = v.InferOutput<
  typeof CreateContainerServiceDeploymentRequestSchema
>

export const ContainerServiceRegistryLoginSchema = v.pipe(
  v.partial(
    v.object({
      username: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container service registry username to use to push container images to the container image registry of a Lightsail account.',
          ),
        ),
      ]),
      password: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container service registry password to use to push container images to the container image registry of a Lightsail account',
          ),
        ),
      ]),
      expiresAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The timestamp of when the container image registry sign-in credentials expire.</p> <p>The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials using the <code>CreateContainerServiceRegistryLogin</code> action.</p>',
          ),
        ),
      ]),
      registry: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The address to use to push container images to the container image registry of a Lightsail account.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the sign-in credentials for the container image registry of an Amazon Lightsail account.',
  ),
)

export type ContainerServiceRegistryLogin = v.InferOutput<
  typeof ContainerServiceRegistryLoginSchema
>

export const CreateContainerServiceRegistryLoginResultSchema = v.partial(
  v.object({
    registryLogin: v.intersect([
      ContainerServiceRegistryLoginSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the log in information for the container service registry of your Lightsail account.',
        ),
      ),
    ]),
  }),
)

export type CreateContainerServiceRegistryLoginResult = v.InferOutput<
  typeof CreateContainerServiceRegistryLoginResultSchema
>

export const CreateContainerServiceRegistryLoginRequestSchema = v.partial(v.object({}))

export type CreateContainerServiceRegistryLoginRequest = v.InferOutput<
  typeof CreateContainerServiceRegistryLoginRequestSchema
>

export const CreateDiskResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDiskResult = v.InferOutput<typeof CreateDiskResultSchema>

export const AddOnTypeSchema = v.picklist(['AutoSnapshot', 'StopInstanceOnIdle'])

export type AddOnType = v.InferOutput<typeof AddOnTypeSchema>

export const TimeOfDaySchema = v.pipe(v.string(), v.regex(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/))

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const AutoSnapshotAddOnRequestSchema = v.pipe(
  v.partial(
    v.object({
      snapshotTimeOfDay: v.intersect([
        TimeOfDaySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time when an automatic snapshot will be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be in <code>HH:00</code> format, and in an hourly increment.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>The snapshot will be automatically created between the time specified and up to 45 minutes after.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a request to enable or modify the automatic snapshot add-on for an Amazon Lightsail instance or disk.</p> <p>When you modify the automatic snapshot time for a resource, it is typically effective immediately except under the following conditions:</p> <ul> <li> <p>If an automatic snapshot has been created for the current day, and you change the snapshot time to a later time of day, then the new snapshot time will be effective the following day. This ensures that two snapshots are not created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to an earlier time of day, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to a time that is within 30 minutes from your current time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> <li> <p>If an automatic snapshot is scheduled to be created within 30 minutes from your current time and you change the snapshot time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> </ul>',
  ),
)

export type AutoSnapshotAddOnRequest = v.InferOutput<typeof AutoSnapshotAddOnRequestSchema>

export const StopInstanceOnIdleRequestSchema = v.pipe(
  v.partial(
    v.object({
      threshold: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value to compare with the duration.')),
      ]),
      duration: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of idle time in minutes after which your virtual computer will automatically stop.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a request to create or edit the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
  ),
)

export type StopInstanceOnIdleRequest = v.InferOutput<typeof StopInstanceOnIdleRequestSchema>

export const AddOnRequestSchema = v.pipe(
  v.object({
    addOnType: v.intersect([AddOnTypeSchema, v.pipe(v.any(), v.description('The add-on type.'))]),
    autoSnapshotAddOnRequest: v.optional(
      v.intersect([
        AutoSnapshotAddOnRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents additional parameters when enabling or modifying the automatic snapshot add-on.',
          ),
        ),
      ]),
    ),
    stopInstanceOnIdleRequest: v.optional(
      v.intersect([
        StopInstanceOnIdleRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that represents additional parameters when enabling or modifying the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This object only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Describes a request to enable, modify, or disable an add-on for an Amazon Lightsail resource.</p> <note> <p>An additional cost may be associated with enabling add-ons. For more information, see the <a href="https://aws.amazon.com/lightsail/pricing/">Lightsail pricing page</a>.</p> </note>',
  ),
)

export type AddOnRequest = v.InferOutput<typeof AddOnRequestSchema>

export const AddOnRequestListSchema = v.array(AddOnRequestSchema)

export type AddOnRequestList = v.InferOutput<typeof AddOnRequestListSchema>

export const CreateDiskRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The unique Lightsail disk name (e.g., <code>my-disk</code>).')),
  ]),
  availabilityZone: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Use the same Availability Zone as the Lightsail instance to which you want to attach the disk.</p> <p>Use the <code>get regions</code> operation to list the Availability Zones where Lightsail is currently available.</p>',
      ),
    ),
  ]),
  sizeInGb: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The size of the disk in GB (e.g., <code>32</code>).')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
  addOns: v.optional(
    v.intersect([
      AddOnRequestListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that represent the add-ons to enable for the new disk.'),
      ),
    ]),
  ),
})

export type CreateDiskRequest = v.InferOutput<typeof CreateDiskRequestSchema>

export const CreateDiskFromSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDiskFromSnapshotResult = v.InferOutput<typeof CreateDiskFromSnapshotResultSchema>

export const CreateDiskFromSnapshotRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The unique Lightsail disk name (e.g., <code>my-disk</code>).')),
  ]),
  diskSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the disk snapshot (e.g., <code>my-snapshot</code>) from which to create the new storage disk.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source disk name</code> parameter. The <code>disk snapshot name</code> and <code>source disk name</code> parameters are mutually exclusive.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  availabilityZone: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Choose the same Availability Zone as the Lightsail instance where you want to create the disk.</p> <p>Use the GetRegions operation to list the Availability Zones where Lightsail is currently available.</p>',
      ),
    ),
  ]),
  sizeInGb: v.intersect([
    IntegerSchema,
    v.pipe(v.any(), v.description('The size of the disk in GB (e.g., <code>32</code>).')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
  addOns: v.optional(
    v.intersect([
      AddOnRequestListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that represent the add-ons to enable for the new disk.'),
      ),
    ]),
  ),
  sourceDiskName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the source disk from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>disk snapshot name</code> parameter. The <code>source disk name</code> and <code>disk snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  restoreDate: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date of the automatic snapshot to use for the new disk. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  useLatestRestorableAutoSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateDiskFromSnapshotRequest = v.InferOutput<
  typeof CreateDiskFromSnapshotRequestSchema
>

export const CreateDiskSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDiskSnapshotResult = v.InferOutput<typeof CreateDiskSnapshotResultSchema>

export const CreateDiskSnapshotRequestSchema = v.object({
  diskName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique name of the source disk (e.g., <code>Disk-Virginia-1</code>).</p> <note> <p>This parameter cannot be defined together with the <code>instance name</code> parameter. The <code>disk name</code> and <code>instance name</code> parameters are mutually exclusive.</p> </note>',
        ),
      ),
    ]),
  ),
  diskSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the destination disk snapshot (e.g., <code>my-disk-snapshot</code>) based on the source disk.',
      ),
    ),
  ]),
  instanceName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The unique name of the source instance (e.g., <code>Amazon_Linux-512MB-Virginia-1</code>). When this is defined, a snapshot of the instance's system volume is created.</p> <note> <p>This parameter cannot be defined together with the <code>disk name</code> parameter. The <code>instance name</code> and <code>disk name</code> parameters are mutually exclusive.</p> </note>",
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateDiskSnapshotRequest = v.InferOutput<typeof CreateDiskSnapshotRequestSchema>

export const OriginProtocolPolicyEnumSchema = v.picklist(['http-only', 'https-only'])

export type OriginProtocolPolicyEnum = v.InferOutput<typeof OriginProtocolPolicyEnumSchema>

export const OriginSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the origin resource.')),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The resource type of the origin resource (e.g., <i>Instance</i>).'),
        ),
      ]),
      regionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The AWS Region name of the origin resource.')),
      ]),
      protocolPolicy: v.intersect([
        OriginProtocolPolicyEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  ),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const BehaviorEnumSchema = v.picklist(['dont-cache', 'cache'])

export type BehaviorEnum = v.InferOutput<typeof BehaviorEnumSchema>

export const CacheBehaviorSchema = v.pipe(
  v.partial(
    v.object({
      behavior: v.intersect([
        BehaviorEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The cache behavior of the distribution.</p> <p>The following cache behaviors can be specified:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This option is best for static sites. When specified, your distribution caches and serves your entire website as static content. This behavior is ideal for websites with static content that doesn't change depending on who views it, or for websites that don't use cookies, headers, or query strings to personalize content.</p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This option is best for sites that serve a mix of static and dynamic content. When specified, your distribution caches and serve only the content that is specified in the distribution's <code>CacheBehaviorPerPath</code> parameter. This behavior is ideal for websites or web applications that use cookies, headers, and query strings to personalize content for individual users.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.',
  ),
)

export type CacheBehavior = v.InferOutput<typeof CacheBehaviorSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ForwardValuesSchema = v.picklist(['none', 'allow-list', 'all'])

export type ForwardValues = v.InferOutput<typeof ForwardValuesSchema>

export const CookieObjectSchema = v.pipe(
  v.partial(
    v.object({
      option: v.intersect([
        ForwardValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies which cookies to forward to the distribution's origin for a cache behavior: <code>all</code>, <code>none</code>, or <code>allow-list</code> to forward only the cookies specified in the <code>cookiesAllowList</code> parameter.",
          ),
        ),
      ]),
      cookiesAllowList: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description("The specific cookies to forward to your distribution's origin."),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.</p> <p>For the cookies that you specify, your distribution caches separate versions of the specified content based on the cookie values in viewer requests.</p>',
  ),
)

export type CookieObject = v.InferOutput<typeof CookieObjectSchema>

export const HeaderEnumSchema = v.picklist([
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

export type HeaderEnum = v.InferOutput<typeof HeaderEnumSchema>

export const HeaderForwardListSchema = v.array(HeaderEnumSchema)

export type HeaderForwardList = v.InferOutput<typeof HeaderForwardListSchema>

export const HeaderObjectSchema = v.pipe(
  v.partial(
    v.object({
      option: v.intersect([
        ForwardValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The headers that you want your distribution to forward to your origin and base caching on.</p> <p>You can configure your distribution to do one of the following:</p> <ul> <li> <p> <b> <code>all</code> </b> - Forward all headers to your origin.</p> </li> <li> <p> <b> <code>none</code> </b> - Forward only the default headers.</p> </li> <li> <p> <b> <code>allow-list</code> </b> - Forward only the headers you specify using the <code>headersAllowList</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
      headersAllowList: v.intersect([
        HeaderForwardListSchema,
        v.pipe(
          v.any(),
          v.description("The specific headers to forward to your distribution's origin."),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the request headers that a Lightsail distribution bases caching on.</p> <p>For the headers that you specify, your distribution caches separate versions of the specified content based on the header values in viewer requests. For example, suppose viewer requests for <code>logo.jpg</code> contain a custom <code>product</code> header that has a value of either <code>acme</code> or <code>apex</code>, and you configure your distribution to cache your content based on values in the <code>product</code> header. Your distribution forwards the <code>product</code> header to the origin and caches the response from the origin once for each header value. </p>',
  ),
)

export type HeaderObject = v.InferOutput<typeof HeaderObjectSchema>

export const QueryStringObjectSchema = v.pipe(
  v.partial(
    v.object({
      option: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the distribution forwards and caches based on query strings.',
          ),
        ),
      ]),
      queryStringsAllowList: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The specific query strings that the distribution forwards to the origin.</p> <p>Your distribution will cache content based on the specified query strings.</p> <p>If the <code>option</code> parameter is true, then your distribution forwards all query strings, regardless of what you specify using the <code>queryStringsAllowList</code> parameter.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.</p> <p>For the query strings that you specify, your distribution caches separate versions of the specified content based on the query string values in viewer requests.</p>',
  ),
)

export type QueryStringObject = v.InferOutput<typeof QueryStringObjectSchema>

export const CacheSettingsSchema = v.pipe(
  v.partial(
    v.object({
      defaultTTL: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the content has been updated.</p> <note> <p>The value specified applies only when the origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p> </note>",
          ),
        ),
      ]),
      minimumTTL: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The minimum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>A value of <code>0</code> must be specified for <code>minimumTTL</code> if the distribution is configured to forward all headers to the origin.</p>",
          ),
        ),
      ]),
      maximumTTL: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The maximum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>The value specified applies only when the origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p>",
          ),
        ),
      ]),
      allowedHTTPMethods: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The HTTP methods that are processed and forwarded to the distribution's origin.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution forwards the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code>, <code>PATCH</code>, <code>POST</code>, and <code>DELETE</code> methods.</p> </li> </ul> <p>If you specify the third option, you might need to restrict access to your distribution's origin so users can't perform operations that you don't want them to. For example, you might not want users to have permission to delete objects from your origin.</p>",
          ),
        ),
      ]),
      cachedHTTPMethods: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The HTTP method responses that are cached by your distribution.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution caches responses to the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution caches responses to the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> </ul>',
          ),
        ),
      ]),
      forwardedCookies: v.intersect([
        CookieObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the cookies that are forwarded to the origin. Your content is cached based on the cookies that are forwarded.',
          ),
        ),
      ]),
      forwardedHeaders: v.intersect([
        HeaderObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the headers that are forwarded to the origin. Your content is cached based on the headers that are forwarded.',
          ),
        ),
      ]),
      forwardedQueryStrings: v.intersect([
        QueryStringObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the query strings that are forwarded to the origin. Your content is cached based on the query strings that are forwarded.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>These settings apply only to your distribution's <code>cacheBehaviors</code> (including the <code>defaultCacheBehavior</code>) that have a <code>behavior</code> of <code>cache</code>.</p>",
  ),
)

export type CacheSettings = v.InferOutput<typeof CacheSettingsSchema>

export const CacheBehaviorPerPathSchema = v.pipe(
  v.partial(
    v.object({
      path: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify wildcard directories (<code>path/to/assets/*</code>), and file types (<code>*.html, *jpg, *js</code>). Directories and file paths are case-sensitive.</p> <p>Examples:</p> <ul> <li> <p>Specify the following to cache all files in the document root of an Apache web server running on a Lightsail instance.</p> <p> <code>var/www/html/</code> </p> </li> <li> <p>Specify the following file to cache only the index page in the document root of an Apache web server.</p> <p> <code>var/www/html/index.html</code> </p> </li> <li> <p>Specify the following to cache only the .html files in the document root of an Apache web server.</p> <p> <code>var/www/html/*.html</code> </p> </li> <li> <p>Specify the following to cache only the .jpg, .png, and .gif files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/*.jpg</code> </p> <p> <code>var/www/html/images/*.png</code> </p> <p> <code>var/www/html/images/*.gif</code> </p> <p>Specify the following to cache all files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/</code> </p> </li> </ul>',
          ),
        ),
      ]),
      behavior: v.intersect([
        BehaviorEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The cache behavior for the specified path.</p> <p>You can specify one of the following per-path cache behaviors:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This behavior caches the specified path. </p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This behavior doesn't cache the specified path. </p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A per-path cache behavior is used to override, or add an exception to, the default cache behavior of a distribution. For example, if the <code>cacheBehavior</code> is set to <code>cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will cache. Alternately, if the distribution's <code>cacheBehavior</code> is <code>dont-cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will not cache.</p>",
  ),
)

export type CacheBehaviorPerPath = v.InferOutput<typeof CacheBehaviorPerPathSchema>

export const CacheBehaviorListSchema = v.array(CacheBehaviorPerPathSchema)

export type CacheBehaviorList = v.InferOutput<typeof CacheBehaviorListSchema>

export const IpAddressTypeSchema = v.picklist(['dualstack', 'ipv4'])

export type IpAddressType = v.InferOutput<typeof IpAddressTypeSchema>

export const LightsailDistributionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the distribution.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the distribution.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail distribution. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the distribution was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the location of the distribution, such as the Amazon Web Services Region and Availability Zone.</p> <note> <p>Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </note>',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (e.g., <code>Distribution</code>).'),
        ),
      ]),
      alternativeDomainNames: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The alternate domain names of the distribution.')),
      ]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the distribution.')),
      ]),
      isEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the distribution is enabled.')),
      ]),
      domainName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The domain name of the distribution.')),
      ]),
      bundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the bundle currently applied to the distribution.'),
        ),
      ]),
      certificateName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the SSL/TLS certificate attached to the distribution, if any.',
          ),
        ),
      ]),
      origin: v.intersect([
        OriginSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An object that describes the origin resource of the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
          ),
        ),
      ]),
      originPublicDNS: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public DNS of the origin.')),
      ]),
      defaultCacheBehavior: v.intersect([
        CacheBehaviorSchema,
        v.pipe(
          v.any(),
          v.description('An object that describes the default cache behavior of the distribution.'),
        ),
      ]),
      cacheBehaviorSettings: v.intersect([
        CacheSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the cache behavior settings of the distribution.',
          ),
        ),
      ]),
      cacheBehaviors: v.intersect([
        CacheBehaviorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describe the per-path cache behavior of the distribution.',
          ),
        ),
      ]),
      ableToUpdateBundle: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the bundle that is currently applied to your distribution, specified using the <code>distributionName</code> parameter, can be changed to another bundle.</p> <p>Use the <code>UpdateDistributionBundle</code> action to change your distribution's bundle.</p>",
          ),
        ),
      ]),
      ipAddressType: v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP address type of the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Lightsail content delivery network (CDN) distribution.'),
)

export type LightsailDistribution = v.InferOutput<typeof LightsailDistributionSchema>

export const CreateDistributionResultSchema = v.partial(
  v.object({
    distribution: v.intersect([
      LightsailDistributionSchema,
      v.pipe(v.any(), v.description('An object that describes the distribution created.')),
    ]),
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDistributionResult = v.InferOutput<typeof CreateDistributionResultSchema>

export const InputOriginSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the origin resource.')),
      ]),
      regionName: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The AWS Region name of the origin resource.')),
      ]),
      protocolPolicy: v.intersect([
        OriginProtocolPolicyEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  ),
)

export type InputOrigin = v.InferOutput<typeof InputOriginSchema>

export const CreateDistributionRequestSchema = v.object({
  distributionName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name for the distribution.')),
  ]),
  origin: v.intersect([
    InputOriginSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
      ),
    ),
  ]),
  defaultCacheBehavior: v.intersect([
    CacheBehaviorSchema,
    v.pipe(
      v.any(),
      v.description('An object that describes the default cache behavior for the distribution.'),
    ),
  ]),
  cacheBehaviorSettings: v.optional(
    v.intersect([
      CacheSettingsSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the cache behavior settings for the distribution.'),
      ),
    ]),
  ),
  cacheBehaviors: v.optional(
    v.intersect([
      CacheBehaviorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the per-path cache behavior for the distribution.',
        ),
      ),
    ]),
  ),
  bundleId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The bundle ID to use for the distribution.</p> <p>A distribution bundle describes the specifications of your distribution, such as the monthly cost and monthly network transfer quota.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
      ),
    ),
  ]),
  ipAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IP address type for the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the distribution during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateDistributionRequest = v.InferOutput<typeof CreateDistributionRequestSchema>

export const CreateDomainResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDomainResult = v.InferOutput<typeof CreateDomainResultSchema>

export const CreateDomainRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The domain name to manage (e.g., <code>example.com</code>).')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateDomainRequest = v.InferOutput<typeof CreateDomainRequestSchema>

export const CreateDomainEntryResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateDomainEntryResult = v.InferOutput<typeof CreateDomainEntryResultSchema>

export const DomainEntryTypeSchema = v.string()

export type DomainEntryType = v.InferOutput<typeof DomainEntryTypeSchema>

export const DomainEntryOptionsSchema = v.record(v.string(), StringSchema)

export type DomainEntryOptions = v.InferOutput<typeof DomainEntryOptionsSchema>

export const DomainEntrySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the domain recordset entry.')),
      ]),
      name: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The name of the domain.')),
      ]),
      target: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target IP address (e.g., <code>192.0.2.0</code>), or AWS name server (e.g., <code>ns-111.awsdns-22.com.</code>).</p> <p>For Lightsail load balancers, the value looks like <code>ab1234c56789c6b86aba6fb203d443bc-123456789.us-east-2.elb.amazonaws.com</code>. For Lightsail distributions, the value looks like <code>exampled1182ne.cloudfront.net</code>. For Lightsail container services, the value looks like <code>container-service-1.example23scljs.us-west-2.cs.amazonlightsail.com</code>. Be sure to also set <code>isAlias</code> to <code>true</code> when setting up an A record for a Lightsail load balancer, distribution, or container service.</p>',
          ),
        ),
      ]),
      isAlias: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>true</code>, specifies whether the domain entry is an alias used by the Lightsail load balancer, Lightsail container service, Lightsail content delivery network (CDN) distribution, or another Amazon Web Services resource. You can include an alias (A type) record in your request, which points to the DNS name of a load balancer, container service, CDN distribution, or other Amazon Web Services resource and routes traffic to that resource.',
          ),
        ),
      ]),
      type: v.intersect([
        DomainEntryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of domain entry, such as address for IPv4 (A), address for IPv6 (AAAA), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The following domain entry types can be used:</p> <ul> <li> <p> <code>A</code> </p> </li> <li> <p> <code>AAAA</code> </p> </li> <li> <p> <code>CNAME</code> </p> </li> <li> <p> <code>MX</code> </p> </li> <li> <p> <code>NS</code> </p> </li> <li> <p> <code>SOA</code> </p> </li> <li> <p> <code>SRV</code> </p> </li> <li> <p> <code>TXT</code> </p> </li> </ul>',
          ),
        ),
      ]),
      options: v.intersect([
        DomainEntryOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Deprecated) The options for the domain entry.</p> <note> <p>In releases prior to November 29, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    }),
  ),
  v.description('Describes a domain recordset entry.'),
)

export type DomainEntry = v.InferOutput<typeof DomainEntrySchema>

export const CreateDomainEntryRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain name (e.g., <code>example.com</code>) for which you want to create the domain entry.',
      ),
    ),
  ]),
  domainEntry: v.intersect([
    DomainEntrySchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of key-value pairs containing information about the domain entry request.',
      ),
    ),
  ]),
})

export type CreateDomainEntryRequest = v.InferOutput<typeof CreateDomainEntryRequestSchema>

export const StatusSchema = v.picklist([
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

export type Status = v.InferOutput<typeof StatusSchema>

export const SensitiveNonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type SensitiveNonEmptyString = v.InferOutput<typeof SensitiveNonEmptyStringSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The session name.')),
      ]),
      url: v.intersect([
        SensitiveNonEmptyStringSchema,
        v.pipe(v.any(), v.description('The session URL.')),
      ]),
      isPrimary: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When true, this Boolean value indicates the primary session for the specified resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a web-based, remote graphical user interface (GUI), NICE DCV session. The session is used to access a virtual computer’s operating system or application.',
  ),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionsSchema = v.array(SessionSchema)

export type Sessions = v.InferOutput<typeof SessionsSchema>

export const CreateGUISessionAccessDetailsResultSchema = v.partial(
  v.object({
    resourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The resource name.')),
    ]),
    status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('The status of the operation.')),
    ]),
    percentageComplete: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The percentage of completion for the operation.')),
    ]),
    failureReason: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The reason the operation failed.')),
    ]),
    sessions: v.intersect([
      SessionsSchema,
      v.pipe(
        v.any(),
        v.description('Returns information about the specified NICE DCV GUI session.'),
      ),
    ]),
  }),
)

export type CreateGUISessionAccessDetailsResult = v.InferOutput<
  typeof CreateGUISessionAccessDetailsResultSchema
>

export const CreateGUISessionAccessDetailsRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The resource name.')),
  ]),
})

export type CreateGUISessionAccessDetailsRequest = v.InferOutput<
  typeof CreateGUISessionAccessDetailsRequestSchema
>

export const CreateInstanceSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateInstanceSnapshotResult = v.InferOutput<typeof CreateInstanceSnapshotResultSchema>

export const CreateInstanceSnapshotRequestSchema = v.object({
  instanceSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name for your new snapshot.')),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The Lightsail instance on which to base your snapshot.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateInstanceSnapshotRequest = v.InferOutput<
  typeof CreateInstanceSnapshotRequestSchema
>

export const CreateInstancesResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateInstancesResult = v.InferOutput<typeof CreateInstancesResultSchema>

export const CreateInstancesRequestSchema = v.object({
  instanceNames: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The names to use for your new Lightsail instances. Separate multiple values using quotation marks and commas, for example: <code>["MyFirstInstance","MySecondInstance"]</code> ',
      ),
    ),
  ]),
  availabilityZone: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Availability Zone in which to create your instance. Use the following format: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      ),
    ),
  ]),
  customImageName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>(Deprecated) The name for your custom image.</p> <note> <p>In releases prior to June 12, 2017, this parameter was ignored by the API. It is now deprecated.</p> </note>',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  blueprintId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID for a virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>). Use the <code>get blueprints</code> operation to return a list of available images (or <i>blueprints</i>).</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
      ),
    ),
  ]),
  bundleId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      ),
    ),
  ]),
  userData: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  keyPairName: v.optional(
    v.intersect([ResourceNameSchema, v.pipe(v.any(), v.description('The name of your key pair.'))]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
  addOns: v.optional(
    v.intersect([
      AddOnRequestListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects representing the add-ons to enable for the new instance.',
        ),
      ),
    ]),
  ),
  ipAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateInstancesRequest = v.InferOutput<typeof CreateInstancesRequestSchema>

export const CreateInstancesFromSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateInstancesFromSnapshotResult = v.InferOutput<
  typeof CreateInstancesFromSnapshotResultSchema
>

export const DiskMapSchema = v.pipe(
  v.partial(
    v.object({
      originalDiskPath: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The original disk path exposed to the instance (for example, <code>/dev/sdh</code>).',
          ),
        ),
      ]),
      newDiskName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The new disk name (e.g., <code>my-new-disk</code>).')),
      ]),
    }),
  ),
  v.description('Describes a block storage disk mapping.'),
)

export type DiskMap = v.InferOutput<typeof DiskMapSchema>

export const DiskMapListSchema = v.array(DiskMapSchema)

export type DiskMapList = v.InferOutput<typeof DiskMapListSchema>

export const AttachedDiskMapSchema = v.record(v.string(), DiskMapListSchema)

export type AttachedDiskMap = v.InferOutput<typeof AttachedDiskMapSchema>

export const CreateInstancesFromSnapshotRequestSchema = v.object({
  instanceNames: v.intersect([
    StringListSchema,
    v.pipe(v.any(), v.description('The names for your new instances.')),
  ]),
  attachedDiskMapping: v.optional(
    v.intersect([
      AttachedDiskMapSchema,
      v.pipe(
        v.any(),
        v.description('An object containing information about one or more disk mappings.'),
      ),
    ]),
  ),
  availabilityZone: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Availability Zone where you want to create your instances. Use the following formatting: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      ),
    ),
  ]),
  instanceSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the instance snapshot on which you are basing your new instances. Use the get instance snapshots operation to return information about your existing snapshots.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source instance name</code> parameter. The <code>instance snapshot name</code> and <code>source instance name</code> parameters are mutually exclusive.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  bundleId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      ),
    ),
  ]),
  userData: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>You can create a launch script that configures a server with additional user data. For example, <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  keyPairName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name for your key pair.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
  addOns: v.optional(
    v.intersect([
      AddOnRequestListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects representing the add-ons to enable for the new instance.',
        ),
      ),
    ]),
  ),
  ipAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        ),
      ),
    ]),
  ),
  sourceInstanceName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the source instance from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>instance snapshot name</code> parameter. The <code>source instance name</code> and <code>instance snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  restoreDate: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date of the automatic snapshot to use for the new instance. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  useLatestRestorableAutoSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateInstancesFromSnapshotRequest = v.InferOutput<
  typeof CreateInstancesFromSnapshotRequestSchema
>

export const Base64Schema = v.string()

export type Base64 = v.InferOutput<typeof Base64Schema>

export const KeyPairSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The friendly name of the SSH key pair.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the key pair (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:KeyPair/05859e3d-331d-48ba-9034-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the key pair was created (e.g., <code>1479816991.349</code>).',
          ),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The region name and Availability Zone where the key pair was created.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type (usually <code>KeyPair</code>).')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      fingerprint: v.intersect([
        Base64Schema,
        v.pipe(v.any(), v.description('The RSA fingerprint of the key pair.')),
      ]),
    }),
  ),
  v.description('Describes an SSH key pair.'),
)

export type KeyPair = v.InferOutput<typeof KeyPairSchema>

export const CreateKeyPairResultSchema = v.partial(
  v.object({
    keyPair: v.intersect([
      KeyPairSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about the new key pair you just created.',
        ),
      ),
    ]),
    publicKeyBase64: v.intersect([
      Base64Schema,
      v.pipe(
        v.any(),
        v.description('A base64-encoded public key of the <code>ssh-rsa</code> type.'),
      ),
    ]),
    privateKeyBase64: v.intersect([
      Base64Schema,
      v.pipe(v.any(), v.description('A base64-encoded RSA private key.')),
    ]),
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateKeyPairResult = v.InferOutput<typeof CreateKeyPairResultSchema>

export const CreateKeyPairRequestSchema = v.object({
  keyPairName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name for your new key pair.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateKeyPairRequest = v.InferOutput<typeof CreateKeyPairRequestSchema>

export const CreateLoadBalancerResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateLoadBalancerResult = v.InferOutput<typeof CreateLoadBalancerResultSchema>

export const DomainNameListSchema = v.array(DomainNameSchema)

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const CreateLoadBalancerRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your load balancer.')),
  ]),
  instancePort: v.intersect([
    PortSchema,
    v.pipe(v.any(), v.description("The instance port where you're creating your load balancer.")),
  ]),
  healthCheckPath: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The path you provided to perform the load balancer health check. If you didn\'t specify a health check path, Lightsail uses the root path of your website (e.g., <code>"/"</code>).</p> <p>You may want to specify a custom health check path other than the root of your application if your home page loads slowly or has a lot of media or scripting on it.</p>',
        ),
      ),
    ]),
  ),
  certificateName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the SSL/TLS certificate.</p> <p>If you specify <code>certificateName</code>, then <code>certificateDomainName</code> is required (and vice-versa).</p>',
        ),
      ),
    ]),
  ),
  certificateDomainName: v.optional(
    v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain name with which your certificate is associated (e.g., <code>example.com</code>).</p> <p>If you specify <code>certificateDomainName</code>, then <code>certificateName</code> is required (and vice-versa).</p>',
        ),
      ),
    ]),
  ),
  certificateAlternativeNames: v.optional(
    v.intersect([
      DomainNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The optional alternative domains and subdomains to use with your SSL/TLS certificate (e.g., <code>www.example.com</code>, <code>example.com</code>, <code>m.example.com</code>, <code>blog.example.com</code>).',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
  ipAddressType: v.optional(
    v.intersect([
      IpAddressTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The IP address type for the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        ),
      ),
    ]),
  ),
  tlsPolicyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the TLS policy to apply to the load balancer.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> <p>For more information about load balancer TLS policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateLoadBalancerRequest = v.InferOutput<typeof CreateLoadBalancerRequestSchema>

export const CreateLoadBalancerTlsCertificateResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateLoadBalancerTlsCertificateResult = v.InferOutput<
  typeof CreateLoadBalancerTlsCertificateResultSchema
>

export const CreateLoadBalancerTlsCertificateRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The load balancer name where you want to create the SSL/TLS certificate.'),
    ),
  ]),
  certificateName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The SSL/TLS certificate name.</p> <p>You can have up to 10 certificates in your account at one time. Each Lightsail load balancer can have up to 2 certificates associated with it at one time. There is also an overall limit to the number of certificates that can be issue in a 365-day period. For more information, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Limits</a>.</p>',
      ),
    ),
  ]),
  certificateDomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain name (e.g., <code>example.com</code>) for your SSL/TLS certificate.',
      ),
    ),
  ]),
  certificateAlternativeNames: v.optional(
    v.intersect([
      DomainNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of strings listing alternative domains and subdomains for your SSL/TLS certificate. Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in addition to the 1 primary domain). We do not support wildcards (e.g., <code>*.example.com</code>).',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateLoadBalancerTlsCertificateRequest = v.InferOutput<
  typeof CreateLoadBalancerTlsCertificateRequestSchema
>

export const CreateRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateRelationalDatabaseResult = v.InferOutput<
  typeof CreateRelationalDatabaseResultSchema
>

export const SensitiveStringSchema = v.string()

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const CreateRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      ),
    ),
  ]),
  availabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        ),
      ),
    ]),
  ),
  relationalDatabaseBlueprintId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The blueprint ID for your new database. A blueprint describes the major engine version of a database.</p> <p>You can get a list of database blueprints IDs by using the <code>get relational database blueprints</code> operation.</p>',
      ),
    ),
  ]),
  relationalDatabaseBundleId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p>',
      ),
    ),
  ]),
  masterDatabaseName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, no database is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in MySQL, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, and <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, a database named <code>postgres</code> is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in PostgreSQL, see the SQL Key Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      ),
    ),
  ]),
  masterUsername: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the master user.</p> <p> <b>MySQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for MySQL.</p> </li> <li> <p>Must be 1 to 16 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, or <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for PostgreSQL.</p> </li> <li> <p>Must be 1 to 63 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      ),
    ),
  ]),
  masterUserPassword: v.optional(
    v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        ),
      ),
    ]),
  ),
  preferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The daily time range during which automated backups are created for your new database if automated backups are enabled.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. For more information about the preferred backup window time blocks for each region, see the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Working With Backups</a> guide in the Amazon Relational Database Service documentation.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  preferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The weekly time range during which system maintenance can occur on your new database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  publiclyAccessible: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateRelationalDatabaseRequest = v.InferOutput<
  typeof CreateRelationalDatabaseRequestSchema
>

export const CreateRelationalDatabaseFromSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateRelationalDatabaseFromSnapshotResult = v.InferOutput<
  typeof CreateRelationalDatabaseFromSnapshotResultSchema
>

export const CreateRelationalDatabaseFromSnapshotRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      ),
    ),
  ]),
  availabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        ),
      ),
    ]),
  ),
  publiclyAccessible: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        ),
      ),
    ]),
  ),
  relationalDatabaseSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the database snapshot from which to create your new database.'),
      ),
    ]),
  ),
  relationalDatabaseBundleId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p> <p>When creating a new database from a snapshot, you cannot choose a bundle that is smaller than the bundle of the source database.</p>',
        ),
      ),
    ]),
  ),
  sourceRelationalDatabaseName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the source database.')),
    ]),
  ),
  restoreTime: v.optional(
    v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The date and time to restore your database from.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the database.</p> </li> <li> <p>Cannot be specified if the <code>use latest restorable time</code> parameter is <code>true</code>.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the restore time.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  useLatestRestorableTime: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether your database is restored from the latest backup time. A value of <code>true</code> restores from the latest backup time. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>restore time</code> parameter is provided.</p>',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateRelationalDatabaseFromSnapshotRequest = v.InferOutput<
  typeof CreateRelationalDatabaseFromSnapshotRequestSchema
>

export const CreateRelationalDatabaseSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type CreateRelationalDatabaseSnapshotResult = v.InferOutput<
  typeof CreateRelationalDatabaseSnapshotResultSchema
>

export const CreateRelationalDatabaseSnapshotRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the database on which to base your new snapshot.')),
  ]),
  relationalDatabaseSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for your new database snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        ),
      ),
    ]),
  ),
})

export type CreateRelationalDatabaseSnapshotRequest = v.InferOutput<
  typeof CreateRelationalDatabaseSnapshotRequestSchema
>

export const DeleteAlarmResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteAlarmResult = v.InferOutput<typeof DeleteAlarmResultSchema>

export const DeleteAlarmRequestSchema = v.object({
  alarmName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the alarm to delete.')),
  ]),
})

export type DeleteAlarmRequest = v.InferOutput<typeof DeleteAlarmRequestSchema>

export const DeleteAutoSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteAutoSnapshotResult = v.InferOutput<typeof DeleteAutoSnapshotResultSchema>

export const AutoSnapshotDateSchema = v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/))

export type AutoSnapshotDate = v.InferOutput<typeof AutoSnapshotDateSchema>

export const DeleteAutoSnapshotRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the source instance or disk from which to delete the automatic snapshot.',
      ),
    ),
  ]),
  date: v.intersect([
    AutoSnapshotDateSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date of the automatic snapshot to delete in <code>YYYY-MM-DD</code> format. Use the <code>get auto snapshots</code> operation to get the available automatic snapshots for a resource.',
      ),
    ),
  ]),
})

export type DeleteAutoSnapshotRequest = v.InferOutput<typeof DeleteAutoSnapshotRequestSchema>

export const DeleteBucketResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteBucketResult = v.InferOutput<typeof DeleteBucketResultSchema>

export const DeleteBucketRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the bucket to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html">GetBuckets</a> action to get a list of bucket names that you can specify.</p>',
      ),
    ),
  ]),
  forceDelete: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Boolean value that indicates whether to force delete the bucket.</p> <p>You must force delete the bucket if it has one of the following conditions:</p> <ul> <li> <p>The bucket is the origin of a distribution.</p> </li> <li> <p>The bucket has instances that were granted access to it using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.</p> </li> <li> <p>The bucket has objects.</p> </li> <li> <p>The bucket has access keys.</p> </li> </ul> <important> <p>Force deleting a bucket might impact other resources that rely on the bucket, such as instances, distributions, or software that use the issued access keys.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type DeleteBucketRequest = v.InferOutput<typeof DeleteBucketRequestSchema>

export const DeleteBucketAccessKeyResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteBucketAccessKeyResult = v.InferOutput<typeof DeleteBucketAccessKeyResultSchema>

export const DeleteBucketAccessKeyRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the bucket that the access key belongs to.')),
  ]),
  accessKeyId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the access key to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html">GetBucketAccessKeys</a> action to get a list of access key IDs that you can specify.</p>',
      ),
    ),
  ]),
})

export type DeleteBucketAccessKeyRequest = v.InferOutput<typeof DeleteBucketAccessKeyRequestSchema>

export const DeleteCertificateResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteCertificateResult = v.InferOutput<typeof DeleteCertificateResultSchema>

export const DeleteCertificateRequestSchema = v.object({
  certificateName: v.intersect([
    CertificateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the certificate to delete.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p>',
      ),
    ),
  ]),
})

export type DeleteCertificateRequest = v.InferOutput<typeof DeleteCertificateRequestSchema>

export const DeleteContactMethodResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteContactMethodResult = v.InferOutput<typeof DeleteContactMethodResultSchema>

export const DeleteContactMethodRequestSchema = v.object({
  protocol: v.intersect([
    ContactProtocolSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The protocol that will be deleted, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <note> <p>To delete an <code>Email</code> and an <code>SMS</code> contact method if you added both, you must run separate <code>DeleteContactMethod</code> actions to delete each protocol.</p> </note>',
      ),
    ),
  ]),
})

export type DeleteContactMethodRequest = v.InferOutput<typeof DeleteContactMethodRequestSchema>

export const DeleteContainerImageResultSchema = v.partial(v.object({}))

export type DeleteContainerImageResult = v.InferOutput<typeof DeleteContainerImageResultSchema>

export const DeleteContainerImageRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container service for which to delete a registered container image.',
      ),
    ),
  ]),
  image: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the container image to delete from the container service.</p> <p>Use the <code>GetContainerImages</code> action to get the name of the container images that are registered to a container service.</p> <note> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, <code>:container-service-1.mystaticwebsite.1</code>. Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p> </note>",
      ),
    ),
  ]),
})

export type DeleteContainerImageRequest = v.InferOutput<typeof DeleteContainerImageRequestSchema>

export const DeleteContainerServiceResultSchema = v.partial(v.object({}))

export type DeleteContainerServiceResult = v.InferOutput<typeof DeleteContainerServiceResultSchema>

export const DeleteContainerServiceRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(v.any(), v.description('The name of the container service to delete.')),
  ]),
})

export type DeleteContainerServiceRequest = v.InferOutput<
  typeof DeleteContainerServiceRequestSchema
>

export const DeleteDiskResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteDiskResult = v.InferOutput<typeof DeleteDiskResultSchema>

export const DeleteDiskRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The unique name of the disk you want to delete (e.g., <code>my-disk</code>).'),
    ),
  ]),
  forceDeleteAddOns: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A Boolean value to indicate whether to delete all add-ons for the disk.'),
      ),
    ]),
  ),
})

export type DeleteDiskRequest = v.InferOutput<typeof DeleteDiskRequestSchema>

export const DeleteDiskSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteDiskSnapshotResult = v.InferOutput<typeof DeleteDiskSnapshotResultSchema>

export const DeleteDiskSnapshotRequestSchema = v.object({
  diskSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the disk snapshot you want to delete (e.g., <code>my-disk-snapshot</code>).',
      ),
    ),
  ]),
})

export type DeleteDiskSnapshotRequest = v.InferOutput<typeof DeleteDiskSnapshotRequestSchema>

export const DeleteDistributionResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteDistributionResult = v.InferOutput<typeof DeleteDistributionResultSchema>

export const DeleteDistributionRequestSchema = v.partial(
  v.object({
    distributionName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the distribution to delete.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        ),
      ),
    ]),
  }),
)

export type DeleteDistributionRequest = v.InferOutput<typeof DeleteDistributionRequestSchema>

export const DeleteDomainResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteDomainResult = v.InferOutput<typeof DeleteDomainResultSchema>

export const DeleteDomainRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The specific domain name to delete.')),
  ]),
})

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DeleteDomainEntryResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteDomainEntryResult = v.InferOutput<typeof DeleteDomainEntryResultSchema>

export const DeleteDomainEntryRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain entry to delete.')),
  ]),
  domainEntry: v.intersect([
    DomainEntrySchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of key-value pairs containing information about your domain entries.',
      ),
    ),
  ]),
})

export type DeleteDomainEntryRequest = v.InferOutput<typeof DeleteDomainEntryRequestSchema>

export const DeleteInstanceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteInstanceResult = v.InferOutput<typeof DeleteInstanceResultSchema>

export const DeleteInstanceRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance to delete.')),
  ]),
  forceDeleteAddOns: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value to indicate whether to delete all add-ons for the instance.',
        ),
      ),
    ]),
  ),
})

export type DeleteInstanceRequest = v.InferOutput<typeof DeleteInstanceRequestSchema>

export const DeleteInstanceSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteInstanceSnapshotResult = v.InferOutput<typeof DeleteInstanceSnapshotResultSchema>

export const DeleteInstanceSnapshotRequestSchema = v.object({
  instanceSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the snapshot to delete.')),
  ]),
})

export type DeleteInstanceSnapshotRequest = v.InferOutput<
  typeof DeleteInstanceSnapshotRequestSchema
>

export const DeleteKeyPairResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteKeyPairResult = v.InferOutput<typeof DeleteKeyPairResultSchema>

export const DeleteKeyPairRequestSchema = v.object({
  keyPairName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the key pair to delete.')),
  ]),
  expectedFingerprint: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The RSA fingerprint of the Lightsail default key pair to delete.</p> <note> <p>The <code>expectedFingerprint</code> parameter is required only when specifying to delete a Lightsail default key pair.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type DeleteKeyPairRequest = v.InferOutput<typeof DeleteKeyPairRequestSchema>

export const DeleteKnownHostKeysResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteKnownHostKeysResult = v.InferOutput<typeof DeleteKnownHostKeysResultSchema>

export const DeleteKnownHostKeysRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the instance for which you want to reset the host key or certificate.',
      ),
    ),
  ]),
})

export type DeleteKnownHostKeysRequest = v.InferOutput<typeof DeleteKnownHostKeysRequestSchema>

export const DeleteLoadBalancerResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteLoadBalancerResult = v.InferOutput<typeof DeleteLoadBalancerResultSchema>

export const DeleteLoadBalancerRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the load balancer you want to delete.')),
  ]),
})

export type DeleteLoadBalancerRequest = v.InferOutput<typeof DeleteLoadBalancerRequestSchema>

export const DeleteLoadBalancerTlsCertificateResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteLoadBalancerTlsCertificateResult = v.InferOutput<
  typeof DeleteLoadBalancerTlsCertificateResultSchema
>

export const DeleteLoadBalancerTlsCertificateRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The load balancer name.')),
  ]),
  certificateName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The SSL/TLS certificate name.')),
  ]),
  force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, forces the deletion of an SSL/TLS certificate.</p> <p>There can be two certificates associated with a Lightsail load balancer: the primary and the backup. The <code>force</code> parameter is required when the primary SSL/TLS certificate is in use by an instance attached to the load balancer.</p>',
        ),
      ),
    ]),
  ),
})

export type DeleteLoadBalancerTlsCertificateRequest = v.InferOutput<
  typeof DeleteLoadBalancerTlsCertificateRequestSchema
>

export const DeleteRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteRelationalDatabaseResult = v.InferOutput<
  typeof DeleteRelationalDatabaseResultSchema
>

export const DeleteRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the database that you are deleting.')),
  ]),
  skipFinalSnapshot: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Determines whether a final database snapshot is created before your database is deleted. If <code>true</code> is specified, no database snapshot is created. If <code>false</code> is specified, a database snapshot is created before your database is deleted.</p> <p>You must specify the <code>final relational database snapshot name</code> parameter if the <code>skip final snapshot</code> parameter is <code>false</code>.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  finalRelationalDatabaseSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the database snapshot created if <code>skip final snapshot</code> is <code>false</code>, which is the default value for that parameter.</p> <note> <p>Specifying this parameter and also specifying the <code>skip final snapshot</code> parameter to <code>true</code> results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteRelationalDatabaseRequest = v.InferOutput<
  typeof DeleteRelationalDatabaseRequestSchema
>

export const DeleteRelationalDatabaseSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DeleteRelationalDatabaseSnapshotResult = v.InferOutput<
  typeof DeleteRelationalDatabaseSnapshotResultSchema
>

export const DeleteRelationalDatabaseSnapshotRequestSchema = v.object({
  relationalDatabaseSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the database snapshot that you are deleting.')),
  ]),
})

export type DeleteRelationalDatabaseSnapshotRequest = v.InferOutput<
  typeof DeleteRelationalDatabaseSnapshotRequestSchema
>

export const DetachCertificateFromDistributionResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DetachCertificateFromDistributionResult = v.InferOutput<
  typeof DetachCertificateFromDistributionResultSchema
>

export const DetachCertificateFromDistributionRequestSchema = v.object({
  distributionName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the distribution from which to detach the certificate.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      ),
    ),
  ]),
})

export type DetachCertificateFromDistributionRequest = v.InferOutput<
  typeof DetachCertificateFromDistributionRequestSchema
>

export const DetachDiskResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DetachDiskResult = v.InferOutput<typeof DetachDiskResultSchema>

export const DetachDiskRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique name of the disk you want to detach from your instance (e.g., <code>my-disk</code>).',
      ),
    ),
  ]),
})

export type DetachDiskRequest = v.InferOutput<typeof DetachDiskRequestSchema>

export const DetachInstancesFromLoadBalancerResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DetachInstancesFromLoadBalancerResult = v.InferOutput<
  typeof DetachInstancesFromLoadBalancerResultSchema
>

export const DetachInstancesFromLoadBalancerRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the Lightsail load balancer.')),
  ]),
  instanceNames: v.intersect([
    ResourceNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings containing the names of the instances you want to detach from the load balancer.',
      ),
    ),
  ]),
})

export type DetachInstancesFromLoadBalancerRequest = v.InferOutput<
  typeof DetachInstancesFromLoadBalancerRequestSchema
>

export const DetachStaticIpResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DetachStaticIpResult = v.InferOutput<typeof DetachStaticIpResultSchema>

export const DetachStaticIpRequestSchema = v.object({
  staticIpName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the static IP to detach from the instance.')),
  ]),
})

export type DetachStaticIpRequest = v.InferOutput<typeof DetachStaticIpRequestSchema>

export const DisableAddOnResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type DisableAddOnResult = v.InferOutput<typeof DisableAddOnResultSchema>

export const DisableAddOnRequestSchema = v.object({
  addOnType: v.intersect([
    AddOnTypeSchema,
    v.pipe(v.any(), v.description('The add-on type to disable.')),
  ]),
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the source resource for which to disable the add-on.'),
    ),
  ]),
})

export type DisableAddOnRequest = v.InferOutput<typeof DisableAddOnRequestSchema>

export const DownloadDefaultKeyPairResultSchema = v.partial(
  v.object({
    publicKeyBase64: v.intersect([
      Base64Schema,
      v.pipe(
        v.any(),
        v.description('A base64-encoded public key of the <code>ssh-rsa</code> type.'),
      ),
    ]),
    privateKeyBase64: v.intersect([
      Base64Schema,
      v.pipe(v.any(), v.description('A base64-encoded RSA private key.')),
    ]),
    createdAt: v.intersect([
      IsoDateSchema,
      v.pipe(v.any(), v.description('The timestamp when the default key pair was created.')),
    ]),
  }),
)

export type DownloadDefaultKeyPairResult = v.InferOutput<typeof DownloadDefaultKeyPairResultSchema>

export const DownloadDefaultKeyPairRequestSchema = v.partial(v.object({}))

export type DownloadDefaultKeyPairRequest = v.InferOutput<
  typeof DownloadDefaultKeyPairRequestSchema
>

export const EnableAddOnResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type EnableAddOnResult = v.InferOutput<typeof EnableAddOnResultSchema>

export const EnableAddOnRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the source resource for which to enable or modify the add-on.'),
    ),
  ]),
  addOnRequest: v.intersect([
    AddOnRequestSchema,
    v.pipe(
      v.any(),
      v.description('An array of strings representing the add-on to enable or modify.'),
    ),
  ]),
})

export type EnableAddOnRequest = v.InferOutput<typeof EnableAddOnRequestSchema>

export const ExportSnapshotResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type ExportSnapshotResult = v.InferOutput<typeof ExportSnapshotResultSchema>

export const ExportSnapshotRequestSchema = v.object({
  sourceSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the instance or disk snapshot to be exported to Amazon EC2.'),
    ),
  ]),
})

export type ExportSnapshotRequest = v.InferOutput<typeof ExportSnapshotRequestSchema>

export const GetActiveNamesResultSchema = v.partial(
  v.object({
    activeNames: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('The list of active names returned by the get active names request.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetActiveNames</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetActiveNamesResult = v.InferOutput<typeof GetActiveNamesResultSchema>

export const GetActiveNamesRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetActiveNames</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetActiveNamesRequest = v.InferOutput<typeof GetActiveNamesRequestSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)\/([a-zA-Z0-9-]+)$/),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const MonitoredResourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the resource being monitored.'),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the Lightsail resource being monitored.')),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Lightsail resource type of the resource being monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes resource being monitored by an alarm.</p> <p>An alarm is a way to monitor your Amazon Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  ),
)

export type MonitoredResourceInfo = v.InferOutput<typeof MonitoredResourceInfoSchema>

export const ComparisonOperatorSchema = v.picklist([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const MetricPeriodSchema = v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400))

export type MetricPeriod = v.InferOutput<typeof MetricPeriodSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const TreatMissingDataSchema = v.picklist(['breaching', 'notBreaching', 'ignore', 'missing'])

export type TreatMissingData = v.InferOutput<typeof TreatMissingDataSchema>

export const MetricStatisticSchema = v.picklist([
  'Minimum',
  'Maximum',
  'Sum',
  'Average',
  'SampleCount',
])

export type MetricStatistic = v.InferOutput<typeof MetricStatisticSchema>

export const MetricNameSchema = v.picklist([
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

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const AlarmStateSchema = v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA'])

export type AlarmState = v.InferOutput<typeof AlarmStateSchema>

export const MetricUnitSchema = v.picklist([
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

export type MetricUnit = v.InferOutput<typeof MetricUnitSchema>

export const ContactProtocolsListSchema = v.array(ContactProtocolSchema)

export type ContactProtocolsList = v.InferOutput<typeof ContactProtocolsListSchema>

export const NotificationTriggerListSchema = v.array(AlarmStateSchema)

export type NotificationTriggerList = v.InferOutput<typeof NotificationTriggerListSchema>

export const AlarmSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the alarm.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the alarm.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the alarm was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('An object that lists information about the location of the alarm.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The Lightsail resource type (e.g., <code>Alarm</code>).')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail alarm. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      monitoredResourceInfo: v.intersect([
        MonitoredResourceInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that lists information about the resource monitored by the alarm.',
          ),
        ),
      ]),
      comparisonOperator: v.intersect([
        ComparisonOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The arithmetic operation used when comparing the specified statistic and threshold.',
          ),
        ),
      ]),
      evaluationPeriods: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of periods over which data is compared to the specified threshold.',
          ),
        ),
      ]),
      period: v.intersect([
        MetricPeriodSchema,
        v.pipe(
          v.any(),
          v.description('The period, in seconds, over which the statistic is applied.'),
        ),
      ]),
      threshold: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The value against which the specified statistic is compared.'),
        ),
      ]),
      datapointsToAlarm: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of data points that must not within the specified threshold to trigger the alarm.',
          ),
        ),
      ]),
      treatMissingData: v.intersect([
        TreatMissingDataSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how the alarm handles missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul>',
          ),
        ),
      ]),
      statistic: v.intersect([
        MetricStatisticSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The statistic for the metric associated with the alarm.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
          ),
        ),
      ]),
      metricName: v.intersect([
        MetricNameSchema,
        v.pipe(v.any(), v.description('The name of the metric associated with the alarm.')),
      ]),
      state: v.intersect([
        AlarmStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of the alarm.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
          ),
        ),
      ]),
      unit: v.intersect([
        MetricUnitSchema,
        v.pipe(v.any(), v.description('The unit of the metric associated with the alarm.')),
      ]),
      contactProtocols: v.intersect([
        ContactProtocolsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The contact protocols for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.',
          ),
        ),
      ]),
      notificationTriggers: v.intersect([
        NotificationTriggerListSchema,
        v.pipe(v.any(), v.description('The alarm states that trigger a notification.')),
      ]),
      notificationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the alarm is enabled.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes an alarm.</p> <p>An alarm is a way to monitor your Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  ),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmsListSchema = v.array(AlarmSchema)

export type AlarmsList = v.InferOutput<typeof AlarmsListSchema>

export const GetAlarmsResultSchema = v.partial(
  v.object({
    alarms: v.intersect([
      AlarmsListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the alarms.')),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetAlarms</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetAlarmsResult = v.InferOutput<typeof GetAlarmsResultSchema>

export const GetAlarmsRequestSchema = v.partial(
  v.object({
    alarmName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the alarm.</p> <p>Specify an alarm name to return information about a specific alarm.</p>',
        ),
      ),
    ]),
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetAlarms</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    monitoredResourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the Lightsail resource being monitored by the alarm.</p> <p>Specify a monitored resource name to return information about all alarms for a specific resource.</p>',
        ),
      ),
    ]),
  }),
)

export type GetAlarmsRequest = v.InferOutput<typeof GetAlarmsRequestSchema>

export const AutoSnapshotStatusSchema = v.picklist(['Success', 'Failed', 'InProgress', 'NotFound'])

export type AutoSnapshotStatus = v.InferOutput<typeof AutoSnapshotStatusSchema>

export const AttachedDiskSchema = v.pipe(
  v.partial(
    v.object({
      path: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path of the disk (e.g., <code>/dev/xvdf</code>).')),
      ]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk in GB.')),
      ]),
    }),
  ),
  v.description(
    'Describes a block storage disk that is attached to an instance, and is included in an automatic snapshot.',
  ),
)

export type AttachedDisk = v.InferOutput<typeof AttachedDiskSchema>

export const AttachedDiskListSchema = v.array(AttachedDiskSchema)

export type AttachedDiskList = v.InferOutput<typeof AttachedDiskListSchema>

export const AutoSnapshotDetailsSchema = v.pipe(
  v.partial(
    v.object({
      date: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The date of the automatic snapshot in <code>YYYY-MM-DD</code> format.'),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the automatic snapshot was created.')),
      ]),
      status: v.intersect([
        AutoSnapshotStatusSchema,
        v.pipe(v.any(), v.description('The status of the automatic snapshot.')),
      ]),
      fromAttachedDisks: v.intersect([
        AttachedDiskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects that describe the block storage disks attached to the instance when the automatic snapshot was created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an automatic snapshot.'),
)

export type AutoSnapshotDetails = v.InferOutput<typeof AutoSnapshotDetailsSchema>

export const AutoSnapshotDetailsListSchema = v.array(AutoSnapshotDetailsSchema)

export type AutoSnapshotDetailsList = v.InferOutput<typeof AutoSnapshotDetailsListSchema>

export const GetAutoSnapshotsResultSchema = v.partial(
  v.object({
    resourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source instance or disk for the automatic snapshots.'),
      ),
    ]),
    resourceType: v.intersect([
      ResourceTypeSchema,
      v.pipe(
        v.any(),
        v.description('The resource type (e.g., <code>Instance</code> or <code>Disk</code>).'),
      ),
    ]),
    autoSnapshots: v.intersect([
      AutoSnapshotDetailsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the automatic snapshots that are available for the specified source instance or disk.',
        ),
      ),
    ]),
  }),
)

export type GetAutoSnapshotsResult = v.InferOutput<typeof GetAutoSnapshotsResultSchema>

export const GetAutoSnapshotsRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the source instance or disk from which to get automatic snapshot information.',
      ),
    ),
  ]),
})

export type GetAutoSnapshotsRequest = v.InferOutput<typeof GetAutoSnapshotsRequestSchema>

export const BlueprintTypeSchema = v.picklist(['os', 'app'])

export type BlueprintType = v.InferOutput<typeof BlueprintTypeSchema>

export const InstancePlatformSchema = v.picklist(['LINUX_UNIX', 'WINDOWS'])

export type InstancePlatform = v.InferOutput<typeof InstancePlatformSchema>

export const AppCategorySchema = v.literal('LfR')

export type AppCategory = v.InferOutput<typeof AppCategorySchema>

export const BlueprintSchema = v.pipe(
  v.partial(
    v.object({
      blueprintId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for the virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>).',
          ),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).'),
        ),
      ]),
      group: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The group name of the blueprint (e.g., <code>amazon-linux</code>).'),
        ),
      ]),
      type: v.intersect([
        BlueprintTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of the blueprint (e.g., <code>os</code> or <code>app</code>).'),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the blueprint.')),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the blueprint is active. Inactive blueprints are listed to support customers with existing instances but are not necessarily available for launch of new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.',
          ),
        ),
      ]),
      minPower: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum bundle power required to run this blueprint. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500. <code>0</code> indicates that the blueprint runs on all instance sizes. ',
          ),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the operating system, application, or stack (e.g., <code>2016.03.0</code>).',
          ),
        ),
      ]),
      versionCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The version code.'))]),
      productUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The product URL to learn more about the image or blueprint.'),
        ),
      ]),
      licenseUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The end-user license agreement URL for the image or blueprint.'),
        ),
      ]),
      platform: v.intersect([
        InstancePlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system platform (either Linux/Unix-based or Windows Server-based) of the blueprint.',
          ),
        ),
      ]),
      appCategory: v.intersect([
        AppCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Virtual computer blueprints that are supported by Lightsail for Research.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a blueprint (a virtual private server image).'),
)

export type Blueprint = v.InferOutput<typeof BlueprintSchema>

export const BlueprintListSchema = v.array(BlueprintSchema)

export type BlueprintList = v.InferOutput<typeof BlueprintListSchema>

export const GetBlueprintsResultSchema = v.partial(
  v.object({
    blueprints: v.intersect([
      BlueprintListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs that contains information about the available blueprints.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetBlueprintsResult = v.InferOutput<typeof GetBlueprintsResultSchema>

export const GetBlueprintsRequestSchema = v.partial(
  v.object({
    includeInactive: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include inactive (unavailable) blueprints in the response of your request.',
        ),
      ),
    ]),
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    appCategory: v.intersect([
      AppCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Returns a list of blueprints that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research blueprints.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type GetBlueprintsRequest = v.InferOutput<typeof GetBlueprintsRequestSchema>

export const AccessKeyListSchema = v.array(AccessKeySchema)

export type AccessKeyList = v.InferOutput<typeof AccessKeyListSchema>

export const GetBucketAccessKeysResultSchema = v.partial(
  v.object({
    accessKeys: v.intersect([
      AccessKeyListSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the access keys for the specified bucket.'),
      ),
    ]),
  }),
)

export type GetBucketAccessKeysResult = v.InferOutput<typeof GetBucketAccessKeysResultSchema>

export const GetBucketAccessKeysRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the bucket for which to return access keys.')),
  ]),
})

export type GetBucketAccessKeysRequest = v.InferOutput<typeof GetBucketAccessKeysRequestSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const BucketBundleSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the bundle.')),
      ]),
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the bundle.')),
      ]),
      price: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The monthly price of the bundle, in US dollars.')),
      ]),
      storagePerMonthInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The storage size of the bundle, in GB.')),
      ]),
      transferPerMonthInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The monthly network transfer quota of the bundle.')),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the bundle is active. Use for a new or existing bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the specifications of a bundle that can be applied to an Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p>',
  ),
)

export type BucketBundle = v.InferOutput<typeof BucketBundleSchema>

export const BucketBundleListSchema = v.array(BucketBundleSchema)

export type BucketBundleList = v.InferOutput<typeof BucketBundleListSchema>

export const GetBucketBundlesResultSchema = v.partial(
  v.object({
    bundles: v.intersect([
      BucketBundleListSchema,
      v.pipe(v.any(), v.description('An object that describes bucket bundles.')),
    ]),
  }),
)

export type GetBucketBundlesResult = v.InferOutput<typeof GetBucketBundlesResultSchema>

export const GetBucketBundlesRequestSchema = v.partial(
  v.object({
    includeInactive: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        ),
      ),
    ]),
  }),
)

export type GetBucketBundlesRequest = v.InferOutput<typeof GetBucketBundlesRequestSchema>

export const BucketMetricNameSchema = v.picklist(['BucketSizeBytes', 'NumberOfObjects'])

export type BucketMetricName = v.InferOutput<typeof BucketMetricNameSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const MetricDatapointSchema = v.pipe(
  v.partial(
    v.object({
      average: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The average.'))]),
      maximum: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The maximum.'))]),
      minimum: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The minimum.'))]),
      sampleCount: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The sample count.'))]),
      sum: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The sum.'))]),
      timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp (e.g., <code>1479816991.349</code>).')),
      ]),
      unit: v.intersect([MetricUnitSchema, v.pipe(v.any(), v.description('The unit. '))]),
    }),
  ),
  v.description('Describes the metric data point.'),
)

export type MetricDatapoint = v.InferOutput<typeof MetricDatapointSchema>

export const MetricDatapointListSchema = v.array(MetricDatapointSchema)

export type MetricDatapointList = v.InferOutput<typeof MetricDatapointListSchema>

export const GetBucketMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      BucketMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned.')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetBucketMetricDataResult = v.InferOutput<typeof GetBucketMetricDataResultSchema>

export const MetricStatisticListSchema = v.array(MetricStatisticSchema)

export type MetricStatisticList = v.InferOutput<typeof MetricStatisticListSchema>

export const GetBucketMetricDataRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the bucket for which to get metric data.')),
  ]),
  metricName: v.intersect([
    BucketMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The metric for which you want to return information.</p> <p>Valid bucket metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <note> <p>These bucket metrics are reported once per day.</p> </note> <ul> <li> <p> <b> <code>BucketSizeBytes</code> </b> - The amount of data in bytes stored in a bucket. This value is calculated by summing the size of all objects in the bucket (including object versions), including the size of all parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Maximum</code>.</p> <p>Unit: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NumberOfObjects</code> </b> - The total number of objects stored in a bucket. This value is calculated by counting all objects in the bucket (including object versions) and the total number of parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Average</code>.</p> <p>Unit: The published unit is <code>Count</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  startTime: v.intersect([
    IsoDateSchema,
    v.pipe(v.any(), v.description('The timestamp indicating the earliest data to be returned.')),
  ]),
  endTime: v.intersect([
    IsoDateSchema,
    v.pipe(v.any(), v.description('The timestamp indicating the latest data to be returned.')),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The granularity, in seconds, of the returned data points.</p> <note> <p>Bucket storage metrics are reported once per day. Therefore, you should specify a period of 86400 seconds, which is the number of seconds in a day.</p> </note>',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - The sum of all values submitted for the matching metric. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
  unit: v.intersect([
    MetricUnitSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      ),
    ),
  ]),
})

export type GetBucketMetricDataRequest = v.InferOutput<typeof GetBucketMetricDataRequestSchema>

export const BucketListSchema = v.array(BucketSchema)

export type BucketList = v.InferOutput<typeof BucketListSchema>

export const AccountLevelBpaSyncStatusSchema = v.picklist([
  'InSync',
  'Failed',
  'NeverSynced',
  'Defaulted',
])

export type AccountLevelBpaSyncStatus = v.InferOutput<typeof AccountLevelBpaSyncStatusSchema>

export const BPAStatusMessageSchema = v.picklist([
  'DEFAULTED_FOR_SLR_MISSING',
  'SYNC_ON_HOLD',
  'DEFAULTED_FOR_SLR_MISSING_ON_HOLD',
  'Unknown',
])

export type BPAStatusMessage = v.InferOutput<typeof BPAStatusMessageSchema>

export const AccountLevelBpaSyncSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AccountLevelBpaSyncStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the account-level BPA synchronization.</p> <p>The following statuses are possible:</p> <ul> <li> <p> <code>InSync</code> - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration applies to your Lightsail buckets.</p> </li> <li> <p> <code>NeverSynced</code> - Synchronization has not yet happened. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Failed</code> - Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Defaulted</code> - Synchronization failed and account-level BPA for your Lightsail buckets is defaulted to <i>active</i>.</p> </li> </ul> <note> <p>You might need to complete further actions if the status is <code>Failed</code> or <code>Defaulted</code>. The <code>message</code> parameter provides more information for those statuses.</p> </note>',
          ),
        ),
      ]),
      lastSyncedAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp of when the account-level BPA configuration was last synchronized. This value is null when the account-level BPA configuration has not been synchronized.',
          ),
        ),
      ]),
      message: v.intersect([
        BPAStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A message that provides a reason for a <code>Failed</code> or <code>Defaulted</code> synchronization status.</p> <p>The following messages are possible:</p> <ul> <li> <p> <code>SYNC_ON_HOLD</code> - The synchronization has not yet happened. This status message occurs immediately after you create your first Lightsail bucket. This status message should change after the first synchronization happens, approximately 1 hour after the first bucket is created.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. The account-level BPA configuration for your Lightsail buckets is defaulted to <i>active</i> until the synchronization can occur. This means that all your buckets are private and not publicly accessible. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING_ON_HOLD</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. Account-level BPA is not yet configured for your Lightsail buckets. Therefore, only the bucket access permissions and individual object access permissions apply to your Lightsail buckets. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>Unknown</code> - The reason that synchronization failed is unknown. Contact Amazon Web Services Support for more information.</p> </li> </ul>',
          ),
        ),
      ]),
      bpaImpactsLightsail: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether account-level block public access is affecting your Lightsail buckets.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access (BPA) feature for your Lightsail buckets.</p> <p>The account-level BPA feature of Amazon S3 provides centralized controls to limit public access to all Amazon S3 buckets in an account. BPA can make all Amazon S3 buckets in an Amazon Web Services account private regardless of the individual bucket and object permissions that are configured. Lightsail buckets take into account the Amazon S3 account-level BPA configuration when allowing or denying public access. To do this, Lightsail periodically fetches the account-level BPA configuration from Amazon S3. When the account-level BPA status is <code>InSync</code>, the Amazon S3 account-level BPA configuration is synchronized and it applies to your Lightsail buckets. For more information about Amazon Simple Storage Service account-level BPA and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type AccountLevelBpaSync = v.InferOutput<typeof AccountLevelBpaSyncSchema>

export const GetBucketsResultSchema = v.partial(
  v.object({
    buckets: v.intersect([
      BucketListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe buckets.')),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBuckets</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
    accountLevelBpaSync: v.intersect([
      AccountLevelBpaSyncSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object that describes the synchronization status of the Amazon S3 account-level block public access feature for your Lightsail buckets.</p> <p>For more information about this feature and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a>.</p>',
        ),
      ),
    ]),
  }),
)

export type GetBucketsResult = v.InferOutput<typeof GetBucketsResultSchema>

export const GetBucketsRequestSchema = v.partial(
  v.object({
    bucketName: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the bucket for which to return information.</p> <p>When omitted, the response includes all of your buckets in the Amazon Web Services Region where the request is made.</p>',
        ),
      ),
    ]),
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBuckets</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    includeConnectedResources: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include Lightsail instances that were given access to the bucket using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.',
        ),
      ),
    ]),
  }),
)

export type GetBucketsRequest = v.InferOutput<typeof GetBucketsRequestSchema>

export const InstancePlatformListSchema = v.array(InstancePlatformSchema)

export type InstancePlatformList = v.InferOutput<typeof InstancePlatformListSchema>

export const AppCategoryListSchema = v.array(AppCategorySchema)

export type AppCategoryList = v.InferOutput<typeof AppCategoryListSchema>

export const BundleSchema = v.pipe(
  v.partial(
    v.object({
      price: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description('The price in US dollars (e.g., <code>5.0</code>) of the bundle.'),
        ),
      ]),
      cpuCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of vCPUs included in the bundle (e.g., <code>2</code>).'),
        ),
      ]),
      diskSizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the SSD (e.g., <code>30</code>).')),
      ]),
      bundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The bundle ID (e.g., <code>micro_1_0</code>).')),
      ]),
      instanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon EC2 instance type (e.g., <code>t2.micro</code>).'),
        ),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('A Boolean value indicating whether the bundle is active.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A friendly name for the bundle (e.g., <code>Micro</code>).'),
        ),
      ]),
      power: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "A numeric value that represents the power of the bundle (e.g., <code>500</code>). You can use the bundle's power value in conjunction with a blueprint's minimum power value to determine whether the blueprint will run on the bundle. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500.",
          ),
        ),
      ]),
      ramSizeInGb: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The amount of RAM in GB (e.g., <code>2.0</code>).')),
      ]),
      transferPerMonthInGb: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The data transfer rate per month in GB (e.g., <code>2000</code>).'),
        ),
      ]),
      supportedPlatforms: v.intersect([
        InstancePlatformListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operating system platform (Linux/Unix-based or Windows Server-based) that the bundle supports. You can only launch a <code>WINDOWS</code> bundle on a blueprint that supports the <code>WINDOWS</code> platform. <code>LINUX_UNIX</code> blueprints require a <code>LINUX_UNIX</code> bundle.',
          ),
        ),
      ]),
      supportedAppCategories: v.intersect([
        AppCategoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Virtual computer blueprints that are supported by a Lightsail for Research bundle.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a bundle, which is a set of specs describing your virtual private server (or <i>instance</i>).',
  ),
)

export type Bundle = v.InferOutput<typeof BundleSchema>

export const BundleListSchema = v.array(BundleSchema)

export type BundleList = v.InferOutput<typeof BundleListSchema>

export const GetBundlesResultSchema = v.partial(
  v.object({
    bundles: v.intersect([
      BundleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs that contains information about the available bundles.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetBundlesResult = v.InferOutput<typeof GetBundlesResultSchema>

export const GetBundlesRequestSchema = v.partial(
  v.object({
    includeInactive: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        ),
      ),
    ]),
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    appCategory: v.intersect([
      AppCategorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Returns a list of bundles that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research bundles.</p> </important>',
        ),
      ),
    ]),
  }),
)

export type GetBundlesRequest = v.InferOutput<typeof GetBundlesRequestSchema>

export const CertificateSummaryListSchema = v.array(CertificateSummarySchema)

export type CertificateSummaryList = v.InferOutput<typeof CertificateSummaryListSchema>

export const GetCertificatesResultSchema = v.partial(
  v.object({
    certificates: v.intersect([
      CertificateSummaryListSchema,
      v.pipe(v.any(), v.description('An object that describes certificates.')),
    ]),
  }),
)

export type GetCertificatesResult = v.InferOutput<typeof GetCertificatesResultSchema>

export const CertificateStatusListSchema = v.array(CertificateStatusSchema)

export type CertificateStatusList = v.InferOutput<typeof CertificateStatusListSchema>

export const IncludeCertificateDetailsSchema = v.boolean()

export type IncludeCertificateDetails = v.InferOutput<typeof IncludeCertificateDetailsSchema>

export const GetCertificatesRequestSchema = v.partial(
  v.object({
    certificateStatuses: v.intersect([
      CertificateStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the certificates for which to return information.</p> <p>For example, specify <code>ISSUED</code> to return only certificates with an <code>ISSUED</code> status.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made, regardless of their current status.</p>',
        ),
      ),
    ]),
    includeCertificateDetails: v.intersect([
      IncludeCertificateDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether to include detailed information about the certificates in the response.</p> <p>When omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain names, and tags.</p>',
        ),
      ),
    ]),
    certificateName: v.intersect([
      CertificateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the certificate for which to return information.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made.</p>',
        ),
      ),
    ]),
  }),
)

export type GetCertificatesRequest = v.InferOutput<typeof GetCertificatesRequestSchema>

export const RecordStateSchema = v.picklist(['Started', 'Succeeded', 'Failed'])

export type RecordState = v.InferOutput<typeof RecordStateSchema>

export const CloudFormationStackRecordSourceTypeSchema = v.literal('ExportSnapshotRecord')

export type CloudFormationStackRecordSourceType = v.InferOutput<
  typeof CloudFormationStackRecordSourceTypeSchema
>

export const CloudFormationStackRecordSourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        CloudFormationStackRecordSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).'),
        ),
      ]),
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the record.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the export snapshot record.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the source of a CloudFormation stack record (i.e., the export snapshot record).',
  ),
)

export type CloudFormationStackRecordSourceInfo = v.InferOutput<
  typeof CloudFormationStackRecordSourceInfoSchema
>

export const CloudFormationStackRecordSourceInfoListSchema = v.array(
  CloudFormationStackRecordSourceInfoSchema,
)

export type CloudFormationStackRecordSourceInfoList = v.InferOutput<
  typeof CloudFormationStackRecordSourceInfoListSchema
>

export const DestinationInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the resource created at the destination.')),
      ]),
      service: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The destination service of the record.')),
      ]),
    }),
  ),
  v.description('Describes the destination of a record.'),
)

export type DestinationInfo = v.InferOutput<typeof DestinationInfoSchema>

export const CloudFormationStackRecordSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the CloudFormation stack record. It starts with <code>CloudFormationStackRecord</code> followed by a GUID.',
          ),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the CloudFormation stack record.'),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The date when the CloudFormation stack record was created.'),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects describing the Availability Zone and Amazon Web Services Region of the CloudFormation stack record.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lightsail resource type (e.g., <code>CloudFormationStackRecord</code>).',
          ),
        ),
      ]),
      state: v.intersect([
        RecordStateSchema,
        v.pipe(v.any(), v.description('The current state of the CloudFormation stack record.')),
      ]),
      sourceInfo: v.intersect([
        CloudFormationStackRecordSourceInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects describing the source of the CloudFormation stack record.',
          ),
        ),
      ]),
      destinationInfo: v.intersect([
        DestinationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects describing the destination service, which is AWS CloudFormation, and the Amazon Resource Name (ARN) of the AWS CloudFormation stack.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a CloudFormation stack record created as a result of the <code>create cloud formation stack</code> action.</p> <p>A CloudFormation stack record provides information about the AWS CloudFormation stack used to create a new Amazon Elastic Compute Cloud instance from an exported Lightsail instance snapshot.</p>',
  ),
)

export type CloudFormationStackRecord = v.InferOutput<typeof CloudFormationStackRecordSchema>

export const CloudFormationStackRecordListSchema = v.array(CloudFormationStackRecordSchema)

export type CloudFormationStackRecordList = v.InferOutput<
  typeof CloudFormationStackRecordListSchema
>

export const GetCloudFormationStackRecordsResultSchema = v.partial(
  v.object({
    cloudFormationStackRecords: v.intersect([
      CloudFormationStackRecordListSchema,
      v.pipe(
        v.any(),
        v.description('A list of objects describing the CloudFormation stack records.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetCloudFormationStackRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetCloudFormationStackRecordsResult = v.InferOutput<
  typeof GetCloudFormationStackRecordsResultSchema
>

export const GetCloudFormationStackRecordsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetClouFormationStackRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetCloudFormationStackRecordsRequest = v.InferOutput<
  typeof GetCloudFormationStackRecordsRequestSchema
>

export const ContactMethodStatusSchema = v.picklist(['PendingVerification', 'Valid', 'Invalid'])

export type ContactMethodStatus = v.InferOutput<typeof ContactMethodStatusSchema>

export const ContactMethodSchema = v.pipe(
  v.partial(
    v.object({
      contactEndpoint: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination of the contact method, such as an email address or a mobile phone number.',
          ),
        ),
      ]),
      status: v.intersect([
        ContactMethodStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the contact method.</p> <p>A contact method has the following possible status:</p> <ul> <li> <p> <code>PendingVerification</code> - The contact method has not yet been verified, and the verification has not yet expired.</p> </li> <li> <p> <code>Valid</code> - The contact method has been verified.</p> </li> <li> <p> <code>InValid</code> - An attempt was made to verify the contact method, but the verification has expired.</p> </li> </ul>',
          ),
        ),
      ]),
      protocol: v.intersect([
        ContactProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol of the contact method, such as email or SMS (text messaging).',
          ),
        ),
      ]),
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the contact method.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the contact method.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the contact method was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the location of the contact method, such as the Amazon Web Services Region and Availability Zone.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (e.g., <code>ContactMethod</code>).'),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail contact method. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a contact method.</p> <p>A contact method is a way to send you notifications. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
  ),
)

export type ContactMethod = v.InferOutput<typeof ContactMethodSchema>

export const ContactMethodsListSchema = v.array(ContactMethodSchema)

export type ContactMethodsList = v.InferOutput<typeof ContactMethodsListSchema>

export const GetContactMethodsResultSchema = v.partial(
  v.object({
    contactMethods: v.intersect([
      ContactMethodsListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the contact methods.')),
    ]),
  }),
)

export type GetContactMethodsResult = v.InferOutput<typeof GetContactMethodsResultSchema>

export const GetContactMethodsRequestSchema = v.partial(
  v.object({
    protocols: v.intersect([
      ContactProtocolsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The protocols used to send notifications, such as <code>Email</code>, or <code>SMS</code> (text messaging).</p> <p>Specify a protocol in your request to return information about a specific contact method protocol.</p>',
        ),
      ),
    ]),
  }),
)

export type GetContactMethodsRequest = v.InferOutput<typeof GetContactMethodsRequestSchema>

export const ContainerServiceMetadataEntrySchema = v.record(v.string(), StringSchema)

export type ContainerServiceMetadataEntry = v.InferOutput<
  typeof ContainerServiceMetadataEntrySchema
>

export const ContainerServiceMetadataEntryListSchema = v.array(ContainerServiceMetadataEntrySchema)

export type ContainerServiceMetadataEntryList = v.InferOutput<
  typeof ContainerServiceMetadataEntryListSchema
>

export const GetContainerAPIMetadataResultSchema = v.partial(
  v.object({
    metadata: v.intersect([
      ContainerServiceMetadataEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata about Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
        ),
      ),
    ]),
  }),
)

export type GetContainerAPIMetadataResult = v.InferOutput<
  typeof GetContainerAPIMetadataResultSchema
>

export const GetContainerAPIMetadataRequestSchema = v.partial(v.object({}))

export type GetContainerAPIMetadataRequest = v.InferOutput<
  typeof GetContainerAPIMetadataRequestSchema
>

export const ContainerImageSchema = v.pipe(
  v.partial(
    v.object({
      image: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the container image.')),
      ]),
      digest: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The digest of the container image.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the container image was created.')),
      ]),
    }),
  ),
  v.description(
    'Describes a container image that is registered to an Amazon Lightsail container service.',
  ),
)

export type ContainerImage = v.InferOutput<typeof ContainerImageSchema>

export const ContainerImageListSchema = v.array(ContainerImageSchema)

export type ContainerImageList = v.InferOutput<typeof ContainerImageListSchema>

export const GetContainerImagesResultSchema = v.partial(
  v.object({
    containerImages: v.intersect([
      ContainerImageListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe container images that are registered to the container service.',
        ),
      ),
    ]),
  }),
)

export type GetContainerImagesResult = v.InferOutput<typeof GetContainerImagesResultSchema>

export const GetContainerImagesRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container service for which to return registered container images.',
      ),
    ),
  ]),
})

export type GetContainerImagesRequest = v.InferOutput<typeof GetContainerImagesRequestSchema>

export const ContainerServiceLogEventSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the container service log event was created.'),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message of the container service log event.')),
      ]),
    }),
  ),
  v.description(
    'Describes the log events of a container of an Amazon Lightsail container service.',
  ),
)

export type ContainerServiceLogEvent = v.InferOutput<typeof ContainerServiceLogEventSchema>

export const ContainerServiceLogEventListSchema = v.array(ContainerServiceLogEventSchema)

export type ContainerServiceLogEventList = v.InferOutput<typeof ContainerServiceLogEventListSchema>

export const GetContainerLogResultSchema = v.partial(
  v.object({
    logEvents: v.intersect([
      ContainerServiceLogEventListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that describe the log events of a container.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetContainerLog</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetContainerLogResult = v.InferOutput<typeof GetContainerLogResultSchema>

export const GetContainerLogRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container service for which to get a container log.'),
    ),
  ]),
  containerName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container that is either running or previously ran on the container service for which to return a log.',
      ),
    ),
  ]),
  startTime: v.optional(
    v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The start of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        ),
      ),
    ]),
  ),
  endTime: v.optional(
    v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The end of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        ),
      ),
    ]),
  ),
  filterPattern: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pattern to use to filter the returned log events to a specific term.</p> <p>The following are a few examples of filter patterns that you can specify:</p> <ul> <li> <p>To return all log events, specify a filter pattern of <code>""</code>.</p> </li> <li> <p>To exclude log events that contain the <code>ERROR</code> term, and return all other log events, specify a filter pattern of <code>"-ERROR"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> term, specify a filter pattern of <code>"ERROR"</code>.</p> </li> <li> <p>To return log events that contain both the <code>ERROR</code> and <code>Exception</code> terms, specify a filter pattern of <code>"ERROR Exception"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> <i>or</i> the <code>Exception</code> term, specify a filter pattern of <code>"?ERROR ?Exception"</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  pageToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetContainerLog</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  ),
})

export type GetContainerLogRequest = v.InferOutput<typeof GetContainerLogRequestSchema>

export const ContainerServiceDeploymentListSchema = v.array(ContainerServiceDeploymentSchema)

export type ContainerServiceDeploymentList = v.InferOutput<
  typeof ContainerServiceDeploymentListSchema
>

export const GetContainerServiceDeploymentsResultSchema = v.partial(
  v.object({
    deployments: v.intersect([
      ContainerServiceDeploymentListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that describe deployments for a container service.'),
      ),
    ]),
  }),
)

export type GetContainerServiceDeploymentsResult = v.InferOutput<
  typeof GetContainerServiceDeploymentsResultSchema
>

export const GetContainerServiceDeploymentsRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container service for which to return deployments.'),
    ),
  ]),
})

export type GetContainerServiceDeploymentsRequest = v.InferOutput<
  typeof GetContainerServiceDeploymentsRequestSchema
>

export const ContainerServiceMetricNameSchema = v.picklist(['CPUUtilization', 'MemoryUtilization'])

export type ContainerServiceMetricName = v.InferOutput<typeof ContainerServiceMetricNameSchema>

export const GetContainerServiceMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      ContainerServiceMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned. ')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetContainerServiceMetricDataResult = v.InferOutput<
  typeof GetContainerServiceMetricDataResultSchema
>

export const GetContainerServiceMetricDataRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container service for which to get metric data.'),
    ),
  ]),
  metricName: v.intersect([
    ContainerServiceMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The metric for which you want to return information.</p> <p>Valid container service metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <ul> <li> <p> <code>CPUUtilization</code> - The average percentage of compute units that are currently in use across all nodes of the container service. This metric identifies the processing power required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> <li> <p> <code>MemoryUtilization</code> - The average percentage of available memory that is currently in use across all nodes of the container service. This metric identifies the memory required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  startTime: v.intersect([
    IsoDateSchema,
    v.pipe(v.any(), v.description('The start time of the time period.')),
  ]),
  endTime: v.intersect([
    IsoDateSchema,
    v.pipe(v.any(), v.description('The end time of the time period.')),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The granularity, in seconds, of the returned data points.</p> <p>All container service metric data is available in 5-minute (300 seconds) granularity.</p>',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetContainerServiceMetricDataRequest = v.InferOutput<
  typeof GetContainerServiceMetricDataRequestSchema
>

export const ContainerServicePowerSchema = v.pipe(
  v.partial(
    v.object({
      powerId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the power (e.g., <code>nano-1</code>).')),
      ]),
      price: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The monthly price of the power in USD.')),
      ]),
      cpuCount: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The number of vCPUs included in the power.')),
      ]),
      ramSizeInGb: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The amount of RAM (in GB) of the power.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The friendly name of the power (e.g., <code>nano</code>).')),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the power is active and can be specified for container services.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the powers that can be specified for an Amazon Lightsail container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
  ),
)

export type ContainerServicePower = v.InferOutput<typeof ContainerServicePowerSchema>

export const ContainerServicePowerListSchema = v.array(ContainerServicePowerSchema)

export type ContainerServicePowerList = v.InferOutput<typeof ContainerServicePowerListSchema>

export const GetContainerServicePowersResultSchema = v.partial(
  v.object({
    powers: v.intersect([
      ContainerServicePowerListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the powers that can be specified for a container service.',
        ),
      ),
    ]),
  }),
)

export type GetContainerServicePowersResult = v.InferOutput<
  typeof GetContainerServicePowersResultSchema
>

export const GetContainerServicePowersRequestSchema = v.partial(v.object({}))

export type GetContainerServicePowersRequest = v.InferOutput<
  typeof GetContainerServicePowersRequestSchema
>

export const ContainerServiceListSchema = v.array(ContainerServiceSchema)

export type ContainerServiceList = v.InferOutput<typeof ContainerServiceListSchema>

export const ContainerServicesListResultSchema = v.partial(
  v.object({
    containerServices: v.intersect([
      ContainerServiceListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects that describe one or more container services.'),
      ),
    ]),
  }),
)

export type ContainerServicesListResult = v.InferOutput<typeof ContainerServicesListResultSchema>

export const GetContainerServicesRequestSchema = v.partial(
  v.object({
    serviceName: v.intersect([
      ContainerServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the container service for which to return information.</p> <p>When omitted, the response includes all of your container services in the Amazon Web Services Region where the request is made.</p>',
        ),
      ),
    ]),
  }),
)

export type GetContainerServicesRequest = v.InferOutput<typeof GetContainerServicesRequestSchema>

export const PricingUnitSchema = v.picklist(['GB', 'Hrs', 'GB-Mo', 'Bundles', 'Queries'])

export type PricingUnit = v.InferOutput<typeof PricingUnitSchema>

export const CurrencySchema = v.literal('USD')

export type Currency = v.InferOutput<typeof CurrencySchema>

export const TimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      start: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Lightsail for Research retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
          ),
        ),
      ]),
      end: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Lightsail for Research retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Sets the start date and end date for retrieving a cost estimate. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
  ),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const EstimateByTimeSchema = v.pipe(
  v.partial(
    v.object({
      usageCost: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description("The amount of cost or usage that's measured for the cost estimate."),
        ),
      ]),
      pricingUnit: v.intersect([
        PricingUnitSchema,
        v.pipe(
          v.any(),
          v.description("The unit of measurement that's used for the cost estimate."),
        ),
      ]),
      unit: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of pricing units used to calculate the total number of hours. For example, 1 unit equals 1 hour.',
          ),
        ),
      ]),
      currency: v.intersect([
        CurrencySchema,
        v.pipe(v.any(), v.description('The currency of the estimate in USD.')),
      ]),
      timePeriod: v.intersect([
        TimePeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The period of time, in days, that an estimate covers. The period has a start date and an end date. The start date must come before the end date.',
          ),
        ),
      ]),
    }),
  ),
  v.description("An estimate that's associated with a time period. "),
)

export type EstimateByTime = v.InferOutput<typeof EstimateByTimeSchema>

export const EstimatesByTimeSchema = v.array(EstimateByTimeSchema)

export type EstimatesByTime = v.InferOutput<typeof EstimatesByTimeSchema>

export const CostEstimateSchema = v.pipe(
  v.partial(
    v.object({
      usageType: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of usage that are included in the estimate, such as costs, usage, or data transfer.',
          ),
        ),
      ]),
      resultsByTime: v.intersect([
        EstimatesByTimeSchema,
        v.pipe(
          v.any(),
          v.description("The cost estimate result that's associated with a time period."),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the estimated cost for resources in your Lightsail for Research account.',
  ),
)

export type CostEstimate = v.InferOutput<typeof CostEstimateSchema>

export const CostEstimatesSchema = v.array(CostEstimateSchema)

export type CostEstimates = v.InferOutput<typeof CostEstimatesSchema>

export const ResourceBudgetEstimateSchema = v.pipe(
  v.partial(
    v.object({
      resourceName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The resource name.')),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of resource the budget will track.')),
      ]),
      costEstimates: v.intersect([
        CostEstimatesSchema,
        v.pipe(v.any(), v.description('The cost estimate for the specified budget.')),
      ]),
      startTime: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The estimate start time.')),
      ]),
      endTime: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The estimate end time.')),
      ]),
    }),
  ),
  v.description('Describes the estimated cost or usage that a budget tracks.'),
)

export type ResourceBudgetEstimate = v.InferOutput<typeof ResourceBudgetEstimateSchema>

export const ResourcesBudgetEstimateSchema = v.array(ResourceBudgetEstimateSchema)

export type ResourcesBudgetEstimate = v.InferOutput<typeof ResourcesBudgetEstimateSchema>

export const GetCostEstimateResultSchema = v.partial(
  v.object({
    resourcesBudgetEstimate: v.intersect([
      ResourcesBudgetEstimateSchema,
      v.pipe(v.any(), v.description("Returns the estimate's forecasted cost or usage.")),
    ]),
  }),
)

export type GetCostEstimateResult = v.InferOutput<typeof GetCostEstimateResultSchema>

export const GetCostEstimateRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The resource name.')),
  ]),
  startTime: v.intersect([
    IsoDateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The cost estimate start time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      ),
    ),
  ]),
  endTime: v.intersect([
    IsoDateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The cost estimate end time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      ),
    ),
  ]),
})

export type GetCostEstimateRequest = v.InferOutput<typeof GetCostEstimateRequestSchema>

export const AddOnSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the add-on.'))]),
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the add-on.')),
      ]),
      snapshotTimeOfDay: v.intersect([
        TimeOfDaySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time when an automatic snapshot is created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
          ),
        ),
      ]),
      nextSnapshotTimeOfDay: v.intersect([
        TimeOfDaySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The next daily time an automatic snapshot will be created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
          ),
        ),
      ]),
      threshold: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The trigger threshold of the action.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
      duration: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of idle time in minutes after which your virtual computer will automatically stop.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an add-on that is enabled for an Amazon Lightsail resource.'),
)

export type AddOn = v.InferOutput<typeof AddOnSchema>

export const AddOnListSchema = v.array(AddOnSchema)

export type AddOnList = v.InferOutput<typeof AddOnListSchema>

export const DiskStateSchema = v.picklist(['pending', 'error', 'available', 'in-use', 'unknown'])

export type DiskState = v.InferOutput<typeof DiskStateSchema>

export const AutoMountStatusSchema = v.picklist(['Failed', 'Pending', 'Mounted', 'NotMounted'])

export type AutoMountStatus = v.InferOutput<typeof AutoMountStatusSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The unique name of the disk.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the disk.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The date when the disk was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The AWS Region and Availability Zone where the disk is located.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The Lightsail resource type (e.g., <code>Disk</code>).')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      addOns: v.intersect([
        AddOnListSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects representing the add-ons enabled on the disk.'),
        ),
      ]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk in GB.')),
      ]),
      isSystemDisk: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
          ),
        ),
      ]),
      iops: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The input/output operations per second (IOPS) of the disk.'),
        ),
      ]),
      path: v.intersect([StringSchema, v.pipe(v.any(), v.description('The disk path.'))]),
      state: v.intersect([
        DiskStateSchema,
        v.pipe(v.any(), v.description('Describes the status of the disk.')),
      ]),
      attachedTo: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The resources to which the disk is attached.')),
      ]),
      isAttached: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('A Boolean value indicating whether the disk is attached.')),
      ]),
      attachmentState: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Deprecated) The attachment state of the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter returned <code>attached</code> for system disks in the API response. It is now deprecated, but still included in the response. Use <code>isAttached</code> instead.</p> </note>',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      gbInUse: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Deprecated) The number of GB in use by the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      autoMountStatus: v.intersect([
        AutoMountStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of automatically mounting a storage disk to a virtual computer.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a block storage disk.'),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const GetDiskResultSchema = v.partial(
  v.object({
    disk: v.intersect([
      DiskSchema,
      v.pipe(v.any(), v.description('An object containing information about the disk.')),
    ]),
  }),
)

export type GetDiskResult = v.InferOutput<typeof GetDiskResultSchema>

export const GetDiskRequestSchema = v.object({
  diskName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the disk (e.g., <code>my-disk</code>).')),
  ]),
})

export type GetDiskRequest = v.InferOutput<typeof GetDiskRequestSchema>

export const DiskSnapshotStateSchema = v.picklist(['pending', 'completed', 'error', 'unknown'])

export type DiskSnapshotState = v.InferOutput<typeof DiskSnapshotStateSchema>

export const DiskSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).'),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the disk snapshot.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The date when the disk snapshot was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region and Availability Zone where the disk snapshot was created.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (e.g., <code>DiskSnapshot</code>).'),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk in GB.')),
      ]),
      state: v.intersect([
        DiskSnapshotStateSchema,
        v.pipe(v.any(), v.description('The status of the disk snapshot operation.')),
      ]),
      progress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The progress of the snapshot.')),
      ]),
      fromDiskName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique name of the source disk from which the disk snapshot was created.',
          ),
        ),
      ]),
      fromDiskArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source disk from which the disk snapshot was created.',
          ),
        ),
      ]),
      fromInstanceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique name of the source instance from which the disk (system volume) snapshot was created.',
          ),
        ),
      ]),
      fromInstanceArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source instance from which the disk (system volume) snapshot was created.',
          ),
        ),
      ]),
      isFromAutoSnapshot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a block storage disk snapshot.'),
)

export type DiskSnapshot = v.InferOutput<typeof DiskSnapshotSchema>

export const GetDiskSnapshotResultSchema = v.partial(
  v.object({
    diskSnapshot: v.intersect([
      DiskSnapshotSchema,
      v.pipe(v.any(), v.description('An object containing information about the disk snapshot.')),
    ]),
  }),
)

export type GetDiskSnapshotResult = v.InferOutput<typeof GetDiskSnapshotResultSchema>

export const GetDiskSnapshotRequestSchema = v.object({
  diskSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).'),
    ),
  ]),
})

export type GetDiskSnapshotRequest = v.InferOutput<typeof GetDiskSnapshotRequestSchema>

export const DiskSnapshotListSchema = v.array(DiskSnapshotSchema)

export type DiskSnapshotList = v.InferOutput<typeof DiskSnapshotListSchema>

export const GetDiskSnapshotsResultSchema = v.partial(
  v.object({
    diskSnapshots: v.intersect([
      DiskSnapshotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects containing information about all block storage disk snapshots.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDiskSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDiskSnapshotsResult = v.InferOutput<typeof GetDiskSnapshotsResultSchema>

export const GetDiskSnapshotsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDiskSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDiskSnapshotsRequest = v.InferOutput<typeof GetDiskSnapshotsRequestSchema>

export const DiskListSchema = v.array(DiskSchema)

export type DiskList = v.InferOutput<typeof DiskListSchema>

export const GetDisksResultSchema = v.partial(
  v.object({
    disks: v.intersect([
      DiskListSchema,
      v.pipe(
        v.any(),
        v.description('An array of objects containing information about all block storage disks.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDisks</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDisksResult = v.InferOutput<typeof GetDisksResultSchema>

export const GetDisksRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDisks</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDisksRequest = v.InferOutput<typeof GetDisksRequestSchema>

export const DistributionBundleSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the bundle.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the distribution bundle.')),
      ]),
      price: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The monthly price, in US dollars, of the bundle.')),
      ]),
      transferPerMonthInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The monthly network transfer quota of the bundle.')),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the bundle is active, and can be specified for a new or existing distribution.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the specifications of a distribution bundle.'),
)

export type DistributionBundle = v.InferOutput<typeof DistributionBundleSchema>

export const DistributionBundleListSchema = v.array(DistributionBundleSchema)

export type DistributionBundleList = v.InferOutput<typeof DistributionBundleListSchema>

export const GetDistributionBundlesResultSchema = v.partial(
  v.object({
    bundles: v.intersect([
      DistributionBundleListSchema,
      v.pipe(v.any(), v.description('An object that describes a distribution bundle.')),
    ]),
  }),
)

export type GetDistributionBundlesResult = v.InferOutput<typeof GetDistributionBundlesResultSchema>

export const GetDistributionBundlesRequestSchema = v.partial(v.object({}))

export type GetDistributionBundlesRequest = v.InferOutput<
  typeof GetDistributionBundlesRequestSchema
>

export const GetDistributionLatestCacheResetResultSchema = v.partial(
  v.object({
    status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the last cache reset.')),
    ]),
    createTime: v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of the last cache reset (e.g., <code>1479734909.17</code>) in Unix time format.',
        ),
      ),
    ]),
  }),
)

export type GetDistributionLatestCacheResetResult = v.InferOutput<
  typeof GetDistributionLatestCacheResetResultSchema
>

export const GetDistributionLatestCacheResetRequestSchema = v.partial(
  v.object({
    distributionName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the distribution for which to return the timestamp of the last cache reset.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p> <p>When omitted, the response includes the latest cache reset timestamp of all your distributions.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDistributionLatestCacheResetRequest = v.InferOutput<
  typeof GetDistributionLatestCacheResetRequestSchema
>

export const DistributionMetricNameSchema = v.picklist([
  'Requests',
  'BytesDownloaded',
  'BytesUploaded',
  'TotalErrorRate',
  'Http4xxErrorRate',
  'Http5xxErrorRate',
])

export type DistributionMetricName = v.InferOutput<typeof DistributionMetricNameSchema>

export const GetDistributionMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      DistributionMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned.')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetDistributionMetricDataResult = v.InferOutput<
  typeof GetDistributionMetricDataResultSchema
>

export const GetDistributionMetricDataRequestSchema = v.object({
  distributionName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the distribution for which to get metric data.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      ),
    ),
  ]),
  metricName: v.intersect([
    DistributionMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The metric for which you want to return information.</p> <p>Valid distribution metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>Requests</code> </b> - The total number of viewer requests received by your Lightsail distribution, for all HTTP methods, and for both HTTP and HTTPS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesDownloaded</code> </b> - The number of bytes downloaded by viewers for GET, HEAD, and OPTIONS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesUploaded </code> </b> - The number of bytes uploaded to your origin by your Lightsail distribution, using POST and PUT requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>TotalErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 4xx or 5xx.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>4xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status cod was 4xx. In these cases, the client or client viewer may have made an error. For example, a status code of 404 (Not Found) means that the client requested an object that could not be found.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>5xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 5xx. In these cases, the origin server did not satisfy the requests. For example, a status code of 503 (Service Unavailable) means that the origin server is currently unavailable.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> </ul>",
      ),
    ),
  ]),
  startTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The start of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      ),
    ),
  ]),
  endTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The end of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      ),
    ),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        'The granularity, in seconds, for the metric data points that will be returned.',
      ),
    ),
  ]),
  unit: v.intersect([
    MetricUnitSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetDistributionMetricDataRequest = v.InferOutput<
  typeof GetDistributionMetricDataRequestSchema
>

export const DistributionListSchema = v.array(LightsailDistributionSchema)

export type DistributionList = v.InferOutput<typeof DistributionListSchema>

export const GetDistributionsResultSchema = v.partial(
  v.object({
    distributions: v.intersect([
      DistributionListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe your distributions.')),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDistributions</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDistributionsResult = v.InferOutput<typeof GetDistributionsResultSchema>

export const GetDistributionsRequestSchema = v.partial(
  v.object({
    distributionName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the distribution for which to return information.</p> <p>When omitted, the response includes all of your distributions in the Amazon Web Services Region where the request is made.</p>',
        ),
      ),
    ]),
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDistributions</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDistributionsRequest = v.InferOutput<typeof GetDistributionsRequestSchema>

export const DomainEntryListSchema = v.array(DomainEntrySchema)

export type DomainEntryList = v.InferOutput<typeof DomainEntryListSchema>

export const NameServersUpdateStateCodeSchema = v.picklist([
  'SUCCEEDED',
  'PENDING',
  'FAILED',
  'STARTED',
])

export type NameServersUpdateStateCode = v.InferOutput<typeof NameServersUpdateStateCodeSchema>

export const NameServersUpdateStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        NameServersUpdateStateCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status code for the name servers update.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The name server records were successfully updated.</p> </li> <li> <p> <code>PENDING</code> - The name server record update is in progress.</p> </li> <li> <p> <code>FAILED</code> - The name server record update failed.</p> </li> <li> <p> <code>STARTED</code> - The automatic name server record update started.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The message that describes the reason for the status code.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the state of the name server records update made by Amazon Lightsail to an Amazon Route 53 registered domain.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/understanding-dns-in-amazon-lightsail">DNS in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type NameServersUpdateState = v.InferOutput<typeof NameServersUpdateStateSchema>

export const R53HostedZoneDeletionStateCodeSchema = v.picklist([
  'SUCCEEDED',
  'PENDING',
  'FAILED',
  'STARTED',
])

export type R53HostedZoneDeletionStateCode = v.InferOutput<
  typeof R53HostedZoneDeletionStateCodeSchema
>

export const R53HostedZoneDeletionStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        R53HostedZoneDeletionStateCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status code for the deletion state.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The hosted zone was successfully deleted.</p> </li> <li> <p> <code>PENDING</code> - The hosted zone deletion is in progress.</p> </li> <li> <p> <code>FAILED</code> - The hosted zone deletion failed.</p> </li> <li> <p> <code>STARTED</code> - The hosted zone deletion started.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The message that describes the reason for the status code.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
  ),
)

export type R53HostedZoneDeletionState = v.InferOutput<typeof R53HostedZoneDeletionStateSchema>

export const RegisteredDomainDelegationInfoSchema = v.pipe(
  v.partial(
    v.object({
      nameServersUpdateState: v.intersect([
        NameServersUpdateStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the state of the name server records that are automatically added to the Route 53 domain by Lightsail.',
          ),
        ),
      ]),
      r53HostedZoneDeletionState: v.intersect([
        R53HostedZoneDeletionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the delegation state of an Amazon Route 53 registered domain to Amazon Lightsail.</p> <p>When you delegate an Amazon Route 53 registered domain to Lightsail, you can manage the DNS of the domain using a Lightsail DNS zone. You no longer use the Route 53 hosted zone to manage the DNS of the domain. To delegate the domain, Lightsail automatically updates the domain\'s name servers in Route 53 to the name servers of the Lightsail DNS zone. Then, Lightsail automatically deletes the Route 53 hosted zone for the domain.</p> <p>All of the following conditions must be true for automatic domain delegation to be successful:</p> <ul> <li> <p>The registered domain must be in the same Amazon Web Services account as the Lightsail account making the request.</p> </li> <li> <p>The user or entity making the request must have permission to manage domains in Route 53.</p> </li> <li> <p>The Route 53 hosted zone for the domain must be empty. It cannot contain DNS records other than start of authority (SOA) and name server records.</p> </li> </ul> <p>If automatic domain delegation fails, or if you manage the DNS of your domain using a service other than Route 53, then you must manually add the Lightsail DNS zone name servers to your domain in order to delegate management of its DNS to Lightsail. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-how-to-create-dns-entry">Creating a DNS zone to manage your domain’s records in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type RegisteredDomainDelegationInfo = v.InferOutput<
  typeof RegisteredDomainDelegationInfoSchema
>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the domain.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the domain recordset (e.g., <code>arn:aws:lightsail:global:123456789101:Domain/824cede0-abc7-4f84-8dbc-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The date when the domain recordset was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region and Availability Zones where the domain recordset was created.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type. ')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      domainEntries: v.intersect([
        DomainEntryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of key-value pairs containing information about the domain entries.',
          ),
        ),
      ]),
      registeredDomainDelegationInfo: v.intersect([
        RegisteredDomainDelegationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the state of the Route 53 domain delegation to a Lightsail DNS zone.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a domain where you are storing recordsets.'),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const GetDomainResultSchema = v.partial(
  v.object({
    domain: v.intersect([
      DomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about your get domain request.',
        ),
      ),
    ]),
  }),
)

export type GetDomainResult = v.InferOutput<typeof GetDomainResultSchema>

export const GetDomainRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The domain name for which your want to return information about.'),
    ),
  ]),
})

export type GetDomainRequest = v.InferOutput<typeof GetDomainRequestSchema>

export const DomainListSchema = v.array(DomainSchema)

export type DomainList = v.InferOutput<typeof DomainListSchema>

export const GetDomainsResultSchema = v.partial(
  v.object({
    domains: v.intersect([
      DomainListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of key-value pairs containing information about each of the domain entries in the user's account.",
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDomains</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDomainsResult = v.InferOutput<typeof GetDomainsResultSchema>

export const GetDomainsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDomains</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetDomainsRequest = v.InferOutput<typeof GetDomainsRequestSchema>

export const ExportSnapshotRecordSourceTypeSchema = v.picklist(['InstanceSnapshot', 'DiskSnapshot'])

export type ExportSnapshotRecordSourceType = v.InferOutput<
  typeof ExportSnapshotRecordSourceTypeSchema
>

export const DiskInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The disk name.'))]),
      path: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('The disk path.'))]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk in GB (e.g., <code>32</code>).')),
      ]),
      isSystemDisk: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a disk.'),
)

export type DiskInfo = v.InferOutput<typeof DiskInfoSchema>

export const DiskInfoListSchema = v.array(DiskInfoSchema)

export type DiskInfoList = v.InferOutput<typeof DiskInfoListSchema>

export const InstanceSnapshotInfoSchema = v.pipe(
  v.partial(
    v.object({
      fromBundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bundle ID from which the source instance was created (e.g., <code>micro_1_0</code>).',
          ),
        ),
      ]),
      fromBlueprintId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The blueprint ID from which the source instance (e.g., <code>os_debian_8_3</code>).',
          ),
        ),
      ]),
      fromDiskInfo: v.intersect([
        DiskInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects describing the disks that were attached to the source instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an instance snapshot.'),
)

export type InstanceSnapshotInfo = v.InferOutput<typeof InstanceSnapshotInfoSchema>

export const DiskSnapshotInfoSchema = v.pipe(
  v.partial(
    v.object({
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk in GB (e.g., <code>32</code>).')),
      ]),
    }),
  ),
  v.description('Describes a disk snapshot.'),
)

export type DiskSnapshotInfo = v.InferOutput<typeof DiskSnapshotInfoSchema>

export const ExportSnapshotRecordSourceInfoSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        ExportSnapshotRecordSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lightsail resource type (e.g., <code>InstanceSnapshot</code> or <code>DiskSnapshot</code>).',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The date when the source instance or disk snapshot was created.'),
        ),
      ]),
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the source instance or disk snapshot.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the source instance or disk snapshot.'),
        ),
      ]),
      fromResourceName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description("The name of the snapshot's source instance or disk.")),
      ]),
      fromResourceArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the snapshot's source instance or disk.",
          ),
        ),
      ]),
      instanceSnapshotInfo: v.intersect([
        InstanceSnapshotInfoSchema,
        v.pipe(v.any(), v.description('A list of objects describing an instance snapshot.')),
      ]),
      diskSnapshotInfo: v.intersect([
        DiskSnapshotInfoSchema,
        v.pipe(v.any(), v.description('A list of objects describing a disk snapshot.')),
      ]),
    }),
  ),
  v.description('Describes the source of an export snapshot record.'),
)

export type ExportSnapshotRecordSourceInfo = v.InferOutput<
  typeof ExportSnapshotRecordSourceInfoSchema
>

export const ExportSnapshotRecordSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The export snapshot record name.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the export snapshot record.'),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The date when the export snapshot record was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region and Availability Zone where the export snapshot record is located.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).'),
        ),
      ]),
      state: v.intersect([
        RecordStateSchema,
        v.pipe(v.any(), v.description('The state of the export snapshot record.')),
      ]),
      sourceInfo: v.intersect([
        ExportSnapshotRecordSourceInfoSchema,
        v.pipe(
          v.any(),
          v.description('A list of objects describing the source of the export snapshot record.'),
        ),
      ]),
      destinationInfo: v.intersect([
        DestinationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of objects describing the destination of the export snapshot record.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an export snapshot record.'),
)

export type ExportSnapshotRecord = v.InferOutput<typeof ExportSnapshotRecordSchema>

export const ExportSnapshotRecordListSchema = v.array(ExportSnapshotRecordSchema)

export type ExportSnapshotRecordList = v.InferOutput<typeof ExportSnapshotRecordListSchema>

export const GetExportSnapshotRecordsResultSchema = v.partial(
  v.object({
    exportSnapshotRecords: v.intersect([
      ExportSnapshotRecordListSchema,
      v.pipe(v.any(), v.description('A list of objects describing the export snapshot records.')),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetExportSnapshotRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetExportSnapshotRecordsResult = v.InferOutput<
  typeof GetExportSnapshotRecordsResultSchema
>

export const GetExportSnapshotRecordsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetExportSnapshotRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetExportSnapshotRecordsRequest = v.InferOutput<
  typeof GetExportSnapshotRecordsRequestSchema
>

export const IpAddressSchema = v.pipe(v.string(), v.regex(/([0-9]{1,3}\.){3}[0-9]{1,3}/))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const Ipv6AddressSchema = v.pipe(v.string(), v.regex(/([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}/))

export type Ipv6Address = v.InferOutput<typeof Ipv6AddressSchema>

export const Ipv6AddressListSchema = v.array(Ipv6AddressSchema)

export type Ipv6AddressList = v.InferOutput<typeof Ipv6AddressListSchema>

export const InstanceHardwareSchema = v.pipe(
  v.partial(
    v.object({
      cpuCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of vCPUs the instance has.')),
      ]),
      disks: v.intersect([
        DiskListSchema,
        v.pipe(v.any(), v.description('The disks attached to the instance.')),
      ]),
      ramSizeInGb: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description('The amount of RAM in GB on the instance (e.g., <code>1.0</code>).'),
        ),
      ]),
    }),
  ),
  v.description('Describes the hardware for the instance.'),
)

export type InstanceHardware = v.InferOutput<typeof InstanceHardwareSchema>

export const MonthlyTransferSchema = v.pipe(
  v.partial(
    v.object({
      gbPerMonthAllocated: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The amount allocated per month (in GB).')),
      ]),
    }),
  ),
  v.description(
    'Describes the monthly data transfer in and out of your virtual private server (or <i>instance</i>).',
  ),
)

export type MonthlyTransfer = v.InferOutput<typeof MonthlyTransferSchema>

export const PortAccessTypeSchema = v.picklist(['Public', 'Private'])

export type PortAccessType = v.InferOutput<typeof PortAccessTypeSchema>

export const AccessDirectionSchema = v.picklist(['inbound', 'outbound'])

export type AccessDirection = v.InferOutput<typeof AccessDirectionSchema>

export const InstancePortInfoSchema = v.pipe(
  v.partial(
    v.object({
      fromPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      toPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      protocol: v.intersect([
        NetworkProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
      accessFrom: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location from which access is allowed. For example, <code>Anywhere (0.0.0.0/0)</code>, or <code>Custom</code> if a specific IP address or range of IP addresses is allowed.',
          ),
        ),
      ]),
      accessType: v.intersect([
        PortAccessTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of access (<code>Public</code> or <code>Private</code>).'),
        ),
      ]),
      commonName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The common name of the port information.')),
      ]),
      accessDirection: v.intersect([
        AccessDirectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The access direction (<code>inbound</code> or <code>outbound</code>).</p> <note> <p>Lightsail currently supports only <code>inbound</code> access direction.</p> </note>',
          ),
        ),
      ]),
      cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      ipv6Cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      cidrListAliases: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes information about ports for an Amazon Lightsail instance.'),
)

export type InstancePortInfo = v.InferOutput<typeof InstancePortInfoSchema>

export const InstancePortInfoListSchema = v.array(InstancePortInfoSchema)

export type InstancePortInfoList = v.InferOutput<typeof InstancePortInfoListSchema>

export const InstanceNetworkingSchema = v.pipe(
  v.partial(
    v.object({
      monthlyTransfer: v.intersect([
        MonthlyTransferSchema,
        v.pipe(
          v.any(),
          v.description('The amount of data in GB allocated for monthly data transfers.'),
        ),
      ]),
      ports: v.intersect([
        InstancePortInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of key-value pairs containing information about the ports on the instance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes monthly data transfer rates and port information for an instance.'),
)

export type InstanceNetworking = v.InferOutput<typeof InstanceNetworkingSchema>

export const InstanceStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The status code for the instance.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the instance (e.g., <code>running</code> or <code>pending</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the virtual private server (or <i>instance</i>) status.'),
)

export type InstanceState = v.InferOutput<typeof InstanceStateSchema>

export const InstanceMetadataStateSchema = v.picklist(['pending', 'applied'])

export type InstanceMetadataState = v.InferOutput<typeof InstanceMetadataStateSchema>

export const HttpTokensSchema = v.picklist(['optional', 'required'])

export type HttpTokens = v.InferOutput<typeof HttpTokensSchema>

export const HttpEndpointSchema = v.picklist(['disabled', 'enabled'])

export type HttpEndpoint = v.InferOutput<typeof HttpEndpointSchema>

export const HttpProtocolIpv6Schema = v.picklist(['disabled', 'enabled'])

export type HttpProtocolIpv6 = v.InferOutput<typeof HttpProtocolIpv6Schema>

export const InstanceMetadataOptionsSchema = v.pipe(
  v.partial(
    v.object({
      state: v.intersect([
        InstanceMetadataStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the metadata option changes.</p> <p>The following states are possible:</p> <ul> <li> <p> <code>pending</code> - The metadata options are being updated. The instance is not yet ready to process metadata traffic with the new selection.</p> </li> <li> <p> <code>applied</code> - The metadata options have been successfully applied to the instance.</p> </li> </ul>',
          ),
        ),
      ]),
      httpTokens: v.intersect([
        HttpTokensSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of token usage for your instance metadata requests.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p> <important> <p>Not all instance blueprints in Lightsail support version 2.0 credentials. Use the <code>MetadataNoToken</code> instance metric to track the number of calls to the instance metadata service that are using version 1.0 credentials. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-health-metrics">Viewing instance metrics in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </important>',
          ),
        ),
      ]),
      httpEndpoint: v.intersect([
        HttpEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>',
          ),
        ),
      ]),
      httpPutResponseHopLimit: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther.',
          ),
        ),
      ]),
      httpProtocolIpv6: v.intersect([
        HttpProtocolIpv6Schema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The metadata options for the instance.'),
)

export type InstanceMetadataOptions = v.InferOutput<typeof InstanceMetadataOptionsSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name the user gave the instance (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
          ),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the instance (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/244ad76f-8aad-4741-809f-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the instance was created (e.g., <code>1479734909.17</code>) in Unix time format.',
          ),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The region name and Availability Zone where the instance is located.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of resource (usually <code>Instance</code>).')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      blueprintId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The blueprint ID (e.g., <code>os_amlinux_2016_03</code>).')),
      ]),
      blueprintName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).'),
        ),
      ]),
      bundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The bundle for the instance (e.g., <code>micro_1_0</code>).'),
        ),
      ]),
      addOns: v.intersect([
        AddOnListSchema,
        v.pipe(
          v.any(),
          v.description('An array of objects representing the add-ons enabled on the instance.'),
        ),
      ]),
      isStaticIp: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether this instance has a static IP assigned to it.',
          ),
        ),
      ]),
      privateIpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The private IP address of the instance.')),
      ]),
      publicIpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The public IP address of the instance.')),
      ]),
      ipv6Addresses: v.intersect([
        Ipv6AddressListSchema,
        v.pipe(v.any(), v.description('The IPv6 addresses of the instance.')),
      ]),
      ipAddressType: v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP address type of the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          ),
        ),
      ]),
      hardware: v.intersect([
        InstanceHardwareSchema,
        v.pipe(
          v.any(),
          v.description('The size of the vCPU and the amount of RAM for the instance.'),
        ),
      ]),
      networking: v.intersect([
        InstanceNetworkingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the public ports and monthly data transfer rates for the instance.',
          ),
        ),
      ]),
      state: v.intersect([
        InstanceStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status code and the state (e.g., <code>running</code>) for the instance.',
          ),
        ),
      ]),
      username: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user name for connecting to the instance (e.g., <code>ec2-user</code>).',
          ),
        ),
      ]),
      sshKeyName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the SSH key being used to connect to the instance (e.g., <code>LightsailDefaultKeyPair</code>).',
          ),
        ),
      ]),
      metadataOptions: v.intersect([
        InstanceMetadataOptionsSchema,
        v.pipe(v.any(), v.description('The metadata options for the Amazon Lightsail instance.')),
      ]),
    }),
  ),
  v.description('Describes an instance (a virtual private server).'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const GetInstanceResultSchema = v.partial(
  v.object({
    instance: v.intersect([
      InstanceSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about the specified instance.',
        ),
      ),
    ]),
  }),
)

export type GetInstanceResult = v.InferOutput<typeof GetInstanceResultSchema>

export const GetInstanceRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance.')),
  ]),
})

export type GetInstanceRequest = v.InferOutput<typeof GetInstanceRequestSchema>

export const PasswordDataSchema = v.pipe(
  v.partial(
    v.object({
      ciphertext: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encrypted password. Ciphertext will be an empty string if access to your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you use the default key pair (<code>LightsailDefaultKeyPair</code>), the decrypted password will be available in the password field.</p> <p>If you are using a custom key pair, you need to use your own means of decryption.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original ciphertext value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
          ),
        ),
      ]),
      keyPairName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the key pair that you used when creating your instance. If no key pair name was specified when creating the instance, Lightsail uses the default key pair (<code>LightsailDefaultKeyPair</code>).</p> <p>If you are using a custom key pair, you need to use your own means of decrypting your password using the <code>ciphertext</code>. Lightsail creates the ciphertext by encrypting your password with the public key part of this key pair.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The password data for the Windows Server-based instance, including the ciphertext and the key pair name.',
  ),
)

export type PasswordData = v.InferOutput<typeof PasswordDataSchema>

export const InstanceAccessProtocolSchema = v.picklist(['ssh', 'rdp'])

export type InstanceAccessProtocol = v.InferOutput<typeof InstanceAccessProtocolSchema>

export const HostKeyAttributesSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The SSH host key algorithm or the RDP certificate format.</p> <p>For SSH host keys, the algorithm may be <code>ssh-rsa</code>, <code>ecdsa-sha2-nistp256</code>, <code>ssh-ed25519</code>, etc. For RDP certificates, the algorithm is always <code>x509-cert</code>.</p>',
          ),
        ),
      ]),
      publicKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public SSH host key or the RDP certificate.')),
      ]),
      witnessedAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the SSH host key or RDP certificate was recorded by Lightsail.',
          ),
        ),
      ]),
      fingerprintSHA1: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The SHA-1 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-1 SSH fingerprint:</p> <p> <code>SHA1:1CHH6FaAaXjtFOsR/t83vf91SR0</code> </p> </li> <li> <p>Example of an SHA-1 RDP fingerprint:</p> <p> <code>af:34:51:fe:09:f0:e0:da:b8:4e:56:ca:60:c2:10:ff:38:06:db:45</code> </p> </li> </ul>',
          ),
        ),
      ]),
      fingerprintSHA256: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The SHA-256 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-256 SSH fingerprint:</p> <p> <code>SHA256:KTsMnRBh1IhD17HpdfsbzeGA4jOijm5tyXsMjKVbB8o</code> </p> </li> <li> <p>Example of an SHA-256 RDP fingerprint:</p> <p> <code>03:9b:36:9f:4b:de:4e:61:70:fc:7c:c9:78:e7:d2:1a:1c:25:a8:0c:91:f6:7c:e4:d6:a0:85:c8:b4:53:99:68</code> </p> </li> </ul>',
          ),
        ),
      ]),
      notValidBefore: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The returned RDP certificate is valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
          ),
        ),
      ]),
      notValidAfter: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The returned RDP certificate is not valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the public SSH host keys or the RDP certificate.'),
)

export type HostKeyAttributes = v.InferOutput<typeof HostKeyAttributesSchema>

export const HostKeysListSchema = v.array(HostKeyAttributesSchema)

export type HostKeysList = v.InferOutput<typeof HostKeysListSchema>

export const InstanceAccessDetailsSchema = v.pipe(
  v.partial(
    v.object({
      certKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For SSH access, the public key to use when accessing your instance For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey-cert.pub</code>.',
          ),
        ),
      ]),
      expiresAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('For SSH access, the date on which the temporary keys expire.'),
        ),
      ]),
      ipAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The public IP address of the Amazon Lightsail instance.')),
      ]),
      password: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For RDP access, the password for your Amazon Lightsail instance. Password will be an empty string if the password for your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you create an instance using any key pair other than the default (<code>LightsailDefaultKeyPair</code>), <code>password</code> will always be an empty string.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original password value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
          ),
        ),
      ]),
      passwordData: v.intersect([
        PasswordDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a Windows Server-based instance, an object with the data you can use to retrieve your password. This is only needed if <code>password</code> is empty and the instance is not new (and therefore the password is not ready yet). When you create an instance, it can take up to 15 minutes for the instance to be ready.',
          ),
        ),
      ]),
      privateKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For SSH access, the temporary private key. For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey</code>).',
          ),
        ),
      ]),
      protocol: v.intersect([
        InstanceAccessProtocolSchema,
        v.pipe(
          v.any(),
          v.description('The protocol for these Amazon Lightsail instance access details.'),
        ),
      ]),
      instanceName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of this Amazon Lightsail instance.')),
      ]),
      username: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user name to use when logging in to the Amazon Lightsail instance.'),
        ),
      ]),
      hostKeys: v.intersect([
        HostKeysListSchema,
        v.pipe(
          v.any(),
          v.description('Describes the public SSH host keys or the RDP certificate.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The parameters for gaining temporary access to one of your Amazon Lightsail instances.',
  ),
)

export type InstanceAccessDetails = v.InferOutput<typeof InstanceAccessDetailsSchema>

export const GetInstanceAccessDetailsResultSchema = v.partial(
  v.object({
    accessDetails: v.intersect([
      InstanceAccessDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about a get instance access request.',
        ),
      ),
    ]),
  }),
)

export type GetInstanceAccessDetailsResult = v.InferOutput<
  typeof GetInstanceAccessDetailsResultSchema
>

export const GetInstanceAccessDetailsRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance to access.')),
  ]),
  protocol: v.optional(
    v.intersect([
      InstanceAccessProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol to use to connect to your instance. Defaults to <code>ssh</code>.',
        ),
      ),
    ]),
  ),
})

export type GetInstanceAccessDetailsRequest = v.InferOutput<
  typeof GetInstanceAccessDetailsRequestSchema
>

export const InstanceMetricNameSchema = v.picklist([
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

export type InstanceMetricName = v.InferOutput<typeof InstanceMetricNameSchema>

export const GetInstanceMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      InstanceMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned.')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetInstanceMetricDataResult = v.InferOutput<typeof GetInstanceMetricDataResultSchema>

export const GetInstanceMetricDataRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the instance for which you want to get metrics data.'),
    ),
  ]),
  metricName: v.intersect([
    InstanceMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The metric for which you want to return information.</p> <p>Valid instance metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>BurstCapacityPercentage</code> </b> - The percentage of CPU performance available for your instance to burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst capacity stops accruing when your instance\'s <code>BurstCapacityPercentage</code> reaches 100%. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>BurstCapacityTime</code> </b> - The available amount of time for your instance to burst at 100% CPU utilization. Your instance continuously accrues and consumes burst capacity. Burst capacity time stops accruing when your instance\'s <code>BurstCapacityPercentage</code> metric reaches 100%.</p> <p>Burst capacity time is consumed at the full rate only when your instance operates at 100% CPU utilization. For example, if your instance operates at 50% CPU utilization in the burstable zone for a 5-minute period, then it consumes CPU burst capacity minutes at a 50% rate in that period. Your instance consumed 2 minutes and 30 seconds of CPU burst capacity minutes in the 5-minute period. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of allocated compute units that are currently in use on the instance. This metric identifies the processing power to run the applications on the instance. Tools in your operating system can show a lower percentage than Lightsail when the instance is not allocated a full processor core.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>NetworkIn</code> </b> - The number of bytes received on all network interfaces by the instance. This metric identifies the volume of incoming network traffic to the instance. The number reported is the number of bytes received during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkOut</code> </b> - The number of bytes sent out on all network interfaces by the instance. This metric identifies the volume of outgoing network traffic from the instance. The number reported is the number of bytes sent during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed</code> </b> - Reports whether the instance passed or failed both the instance status check and the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_Instance</code> </b> - Reports whether the instance passed or failed the instance status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_System</code> </b> - Reports whether the instance passed or failed the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>MetadataNoToken</code> </b> - Reports the number of times that the instance metadata service was successfully accessed without a token. This metric determines if there are any processes accessing instance metadata by using Instance Metadata Service Version 1, which doesn\'t use a token. If all requests use token-backed sessions, such as Instance Metadata Service Version 2, then the value is 0.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The granularity, in seconds, of the returned data points.</p> <p>The <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code> instance metric data is available in 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300 seconds) granularity.</p>',
      ),
    ),
  ]),
  startTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The start time of the time period.')),
  ]),
  endTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The end time of the time period.')),
  ]),
  unit: v.intersect([
    MetricUnitSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units to specify with each available metric, see the <code>metricName</code> parameter.',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetInstanceMetricDataRequest = v.InferOutput<typeof GetInstanceMetricDataRequestSchema>

export const PortStateSchema = v.picklist(['open', 'closed'])

export type PortState = v.InferOutput<typeof PortStateSchema>

export const InstancePortStateSchema = v.pipe(
  v.partial(
    v.object({
      fromPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      toPort: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
          ),
        ),
      ]),
      protocol: v.intersect([
        NetworkProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
      state: v.intersect([
        PortStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the instance port is <code>open</code> or <code>closed</code>.</p> <note> <p>The port state for Lightsail instances is always <code>open</code>.</p> </note>',
          ),
        ),
      ]),
      cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      ipv6Cidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
          ),
        ),
      ]),
      cidrListAliases: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes open ports on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  ),
)

export type InstancePortState = v.InferOutput<typeof InstancePortStateSchema>

export const InstancePortStateListSchema = v.array(InstancePortStateSchema)

export type InstancePortStateList = v.InferOutput<typeof InstancePortStateListSchema>

export const GetInstancePortStatesResultSchema = v.partial(
  v.object({
    portStates: v.intersect([
      InstancePortStateListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the firewall port states for the specified instance.',
        ),
      ),
    ]),
  }),
)

export type GetInstancePortStatesResult = v.InferOutput<typeof GetInstancePortStatesResultSchema>

export const GetInstancePortStatesRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the instance for which to return firewall port states.'),
    ),
  ]),
})

export type GetInstancePortStatesRequest = v.InferOutput<typeof GetInstancePortStatesRequestSchema>

export const InstanceSnapshotStateSchema = v.picklist(['pending', 'error', 'available'])

export type InstanceSnapshotState = v.InferOutput<typeof InstanceSnapshotStateSchema>

export const InstanceSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the snapshot.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the snapshot (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:InstanceSnapshot/d23b5706-3322-4d83-81e5-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the snapshot was created (e.g., <code>1479907467.024</code>).',
          ),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The region name and Availability Zone where you created the snapshot.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of resource (usually <code>InstanceSnapshot</code>).'),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      state: v.intersect([
        InstanceSnapshotStateSchema,
        v.pipe(v.any(), v.description('The state the snapshot is in.')),
      ]),
      progress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The progress of the snapshot.</p> <note> <p>This is populated only for disk snapshots, and is <code>null</code> for instance snapshots.</p> </note>',
          ),
        ),
      ]),
      fromAttachedDisks: v.intersect([
        DiskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of disk objects containing information about all block storage disks.',
          ),
        ),
      ]),
      fromInstanceName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The instance from which the snapshot was created.')),
      ]),
      fromInstanceArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the instance from which the snapshot was created (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/64b8404c-ccb1-430b-8daf-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      fromBlueprintId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The blueprint ID from which you created the snapshot (e.g., <code>os_debian_8_3</code>). A blueprint is a virtual private server (or <i>instance</i>) image used to create instances quickly.',
          ),
        ),
      ]),
      fromBundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bundle ID from which you created the snapshot (e.g., <code>micro_1_0</code>).',
          ),
        ),
      ]),
      isFromAutoSnapshot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
          ),
        ),
      ]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size in GB of the SSD.')),
      ]),
    }),
  ),
  v.description('Describes an instance snapshot.'),
)

export type InstanceSnapshot = v.InferOutput<typeof InstanceSnapshotSchema>

export const GetInstanceSnapshotResultSchema = v.partial(
  v.object({
    instanceSnapshot: v.intersect([
      InstanceSnapshotSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about the results of your get instance snapshot request.',
        ),
      ),
    ]),
  }),
)

export type GetInstanceSnapshotResult = v.InferOutput<typeof GetInstanceSnapshotResultSchema>

export const GetInstanceSnapshotRequestSchema = v.object({
  instanceSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the snapshot for which you are requesting information.'),
    ),
  ]),
})

export type GetInstanceSnapshotRequest = v.InferOutput<typeof GetInstanceSnapshotRequestSchema>

export const InstanceSnapshotListSchema = v.array(InstanceSnapshotSchema)

export type InstanceSnapshotList = v.InferOutput<typeof InstanceSnapshotListSchema>

export const GetInstanceSnapshotsResultSchema = v.partial(
  v.object({
    instanceSnapshots: v.intersect([
      InstanceSnapshotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about the results of your get instance snapshots request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstanceSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetInstanceSnapshotsResult = v.InferOutput<typeof GetInstanceSnapshotsResultSchema>

export const GetInstanceSnapshotsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstanceSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetInstanceSnapshotsRequest = v.InferOutput<typeof GetInstanceSnapshotsRequestSchema>

export const GetInstanceStateResultSchema = v.partial(
  v.object({
    state: v.intersect([
      InstanceStateSchema,
      v.pipe(v.any(), v.description('The state of the instance.')),
    ]),
  }),
)

export type GetInstanceStateResult = v.InferOutput<typeof GetInstanceStateResultSchema>

export const GetInstanceStateRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance to get state information about.')),
  ]),
})

export type GetInstanceStateRequest = v.InferOutput<typeof GetInstanceStateRequestSchema>

export const InstanceListSchema = v.array(InstanceSchema)

export type InstanceList = v.InferOutput<typeof InstanceListSchema>

export const GetInstancesResultSchema = v.partial(
  v.object({
    instances: v.intersect([
      InstanceListSchema,
      v.pipe(
        v.any(),
        v.description('An array of key-value pairs containing information about your instances.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstances</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetInstancesResult = v.InferOutput<typeof GetInstancesResultSchema>

export const GetInstancesRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstances</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetInstancesRequest = v.InferOutput<typeof GetInstancesRequestSchema>

export const GetKeyPairResultSchema = v.partial(
  v.object({
    keyPair: v.intersect([
      KeyPairSchema,
      v.pipe(
        v.any(),
        v.description('An array of key-value pairs containing information about the key pair.'),
      ),
    ]),
  }),
)

export type GetKeyPairResult = v.InferOutput<typeof GetKeyPairResultSchema>

export const GetKeyPairRequestSchema = v.object({
  keyPairName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the key pair for which you are requesting information.'),
    ),
  ]),
})

export type GetKeyPairRequest = v.InferOutput<typeof GetKeyPairRequestSchema>

export const KeyPairListSchema = v.array(KeyPairSchema)

export type KeyPairList = v.InferOutput<typeof KeyPairListSchema>

export const GetKeyPairsResultSchema = v.partial(
  v.object({
    keyPairs: v.intersect([
      KeyPairListSchema,
      v.pipe(
        v.any(),
        v.description('An array of key-value pairs containing information about the key pairs.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetKeyPairs</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetKeyPairsResult = v.InferOutput<typeof GetKeyPairsResultSchema>

export const GetKeyPairsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetKeyPairs</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    includeDefaultKeyPair: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include the default key pair in the response of your request.',
        ),
      ),
    ]),
  }),
)

export type GetKeyPairsRequest = v.InferOutput<typeof GetKeyPairsRequestSchema>

export const LoadBalancerStateSchema = v.picklist([
  'active',
  'provisioning',
  'active_impaired',
  'failed',
  'unknown',
])

export type LoadBalancerState = v.InferOutput<typeof LoadBalancerStateSchema>

export const LoadBalancerProtocolSchema = v.picklist(['HTTP_HTTPS', 'HTTP'])

export type LoadBalancerProtocol = v.InferOutput<typeof LoadBalancerProtocolSchema>

export const PortListSchema = v.array(PortSchema)

export type PortList = v.InferOutput<typeof PortListSchema>

export const InstanceHealthStateSchema = v.picklist([
  'initial',
  'healthy',
  'unhealthy',
  'unused',
  'draining',
  'unavailable',
])

export type InstanceHealthState = v.InferOutput<typeof InstanceHealthStateSchema>

export const InstanceHealthReasonSchema = v.picklist([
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

export type InstanceHealthReason = v.InferOutput<typeof InstanceHealthReasonSchema>

export const InstanceHealthSummarySchema = v.pipe(
  v.partial(
    v.object({
      instanceName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Lightsail instance for which you are requesting health check data.',
          ),
        ),
      ]),
      instanceHealth: v.intersect([
        InstanceHealthStateSchema,
        v.pipe(
          v.any(),
          v.description('Describes the overall instance health. Valid values are below.'),
        ),
      ]),
      instanceHealthReason: v.intersect([
        InstanceHealthReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>More information about the instance health. If the <code>instanceHealth</code> is <code>healthy</code>, then an <code>instanceHealthReason</code> value is not provided.</p> <p>If <b> <code>instanceHealth</code> </b> is <code>initial</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Lb.RegistrationInProgress</code> </b> - The target instance is in the process of being registered with the load balancer.</p> </li> <li> <p> <b> <code>Lb.InitialHealthChecking</code> </b> - The Lightsail load balancer is still sending the target instance the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unhealthy</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.ResponseCodeMismatch</code> </b> - The health checks did not return an expected HTTP code.</p> </li> <li> <p> <b> <code>Instance.Timeout</code> </b> - The health check requests timed out.</p> </li> <li> <p> <b> <code>Instance.FailedHealthChecks</code> </b> - The health checks failed because the connection to the target instance timed out, the target instance response was malformed, or the target instance failed the health check for an unknown reason.</p> </li> <li> <p> <b> <code>Lb.InternalError</code> </b> - The health checks failed due to an internal error.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unused</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.NotRegistered</code> </b> - The target instance is not registered with the target group.</p> </li> <li> <p> <b> <code>Instance.NotInUse</code> </b> - The target group is not used by any load balancer, or the target instance is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <b> <code>Instance.IpUnusable</code> </b> - The target IP address is reserved for use by a Lightsail load balancer.</p> </li> <li> <p> <b> <code>Instance.InvalidState</code> </b> - The target is in the stopped or terminated state.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>draining</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.DeregistrationInProgress</code> </b> - The target instance is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes information about the health of the instance.'),
)

export type InstanceHealthSummary = v.InferOutput<typeof InstanceHealthSummarySchema>

export const InstanceHealthSummaryListSchema = v.array(InstanceHealthSummarySchema)

export type InstanceHealthSummaryList = v.InferOutput<typeof InstanceHealthSummaryListSchema>

export const LoadBalancerTlsCertificateSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the SSL/TLS certificate.')),
      ]),
      isAttached: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides a summary of SSL/TLS certificate metadata.'),
)

export type LoadBalancerTlsCertificateSummary = v.InferOutput<
  typeof LoadBalancerTlsCertificateSummarySchema
>

export const LoadBalancerTlsCertificateSummaryListSchema = v.array(
  LoadBalancerTlsCertificateSummarySchema,
)

export type LoadBalancerTlsCertificateSummaryList = v.InferOutput<
  typeof LoadBalancerTlsCertificateSummaryListSchema
>

export const LoadBalancerConfigurationOptionsSchema = v.record(v.string(), StringSchema)

export type LoadBalancerConfigurationOptions = v.InferOutput<
  typeof LoadBalancerConfigurationOptionsSchema
>

export const LoadBalancerSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the load balancer (e.g., <code>my-load-balancer</code>).'),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the load balancer.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The date when your load balancer was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region where your load balancer was created (e.g., <code>us-east-2a</code>). Lightsail automatically creates your load balancer across Availability Zones.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type (e.g., <code>LoadBalancer</code>.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      dnsName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The DNS name of your Lightsail load balancer.')),
      ]),
      state: v.intersect([
        LoadBalancerStateSchema,
        v.pipe(v.any(), v.description('The status of your load balancer. Valid values are below.')),
      ]),
      protocol: v.intersect([
        LoadBalancerProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The protocol you have enabled for your load balancer. Valid values are below.</p> <p>You can't just have <code>HTTP_HTTPS</code>, but you can have just <code>HTTP</code>.</p>",
          ),
        ),
      ]),
      publicPorts: v.intersect([
        PortListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of public port settings for your load balancer. For HTTP, use port 80. For HTTPS, use port 443.',
          ),
        ),
      ]),
      healthCheckPath: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path you specified to perform your health checks. If no path is specified, the load balancer tries to make a request to the default (root) page.',
          ),
        ),
      ]),
      instancePort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "The port where the load balancer will direct traffic to your Lightsail instances. For HTTP traffic, it's port 80. For HTTPS traffic, it's port 443.",
          ),
        ),
      ]),
      instanceHealthSummary: v.intersect([
        InstanceHealthSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of InstanceHealthSummary objects describing the health of the load balancer.',
          ),
        ),
      ]),
      tlsCertificateSummaries: v.intersect([
        LoadBalancerTlsCertificateSummaryListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of LoadBalancerTlsCertificateSummary objects that provide additional information about the SSL/TLS certificates. For example, if <code>true</code>, the certificate is attached to the load balancer.',
          ),
        ),
      ]),
      configurationOptions: v.intersect([
        LoadBalancerConfigurationOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string to string map of the configuration options for your load balancer. Valid values are listed below.',
          ),
        ),
      ]),
      ipAddressType: v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IP address type of the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
          ),
        ),
      ]),
      httpsRedirectionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.',
          ),
        ),
      ]),
      tlsPolicyName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the TLS security policy for the load balancer.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a load balancer.'),
)

export type LoadBalancer = v.InferOutput<typeof LoadBalancerSchema>

export const GetLoadBalancerResultSchema = v.partial(
  v.object({
    loadBalancer: v.intersect([
      LoadBalancerSchema,
      v.pipe(v.any(), v.description('An object containing information about your load balancer.')),
    ]),
  }),
)

export type GetLoadBalancerResult = v.InferOutput<typeof GetLoadBalancerResultSchema>

export const GetLoadBalancerRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the load balancer.')),
  ]),
})

export type GetLoadBalancerRequest = v.InferOutput<typeof GetLoadBalancerRequestSchema>

export const LoadBalancerMetricNameSchema = v.picklist([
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

export type LoadBalancerMetricName = v.InferOutput<typeof LoadBalancerMetricNameSchema>

export const GetLoadBalancerMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      LoadBalancerMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned.')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetLoadBalancerMetricDataResult = v.InferOutput<
  typeof GetLoadBalancerMetricDataResultSchema
>

export const GetLoadBalancerMetricDataRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the load balancer.')),
  ]),
  metricName: v.intersect([
    LoadBalancerMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The metric for which you want to return information.</p> <p>Valid load balancer metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>ClientTLSNegotiationErrorCount</code> </b> - The number of TLS connections initiated by the client that did not establish a session with the load balancer due to a TLS error generated by the load balancer. Possible causes include a mismatch of ciphers or protocols.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HealthyHostCount</code> </b> - The number of target instances that are considered healthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_2XX_Count</code> </b> - The number of HTTP 2XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_3XX_Count</code> </b> - The number of HTTP 3XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_4XX_Count</code> </b> - The number of HTTP 4XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_5XX_Count</code> </b> - The number of HTTP 5XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_4XX_Count</code> </b> - The number of HTTP 4XX client error codes that originated from the load balancer. Client errors are generated when requests are malformed or incomplete. These requests were not received by the target instance. This count does not include response codes generated by the target instances.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_5XX_Count</code> </b> - The number of HTTP 5XX server error codes that originated from the load balancer. This does not include any response codes generated by the target instance. This metric is reported if there are no healthy instances attached to the load balancer, or if the request rate exceeds the capacity of the instances (spillover) or the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>InstanceResponseTime</code> </b> - The time elapsed, in seconds, after the request leaves the load balancer until a response from the target instance is received.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>RejectedConnectionCount</code> </b> - The number of connections that were rejected because the load balancer had reached its maximum number of connections.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>RequestCount</code> </b> - The number of requests processed over IPv4. This count includes only the requests with a response generated by a target instance of the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>UnhealthyHostCount</code> </b> - The number of target instances that are considered unhealthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(v.any(), v.description('The granularity, in seconds, of the returned data points.')),
  ]),
  startTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The start time of the period.')),
  ]),
  endTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The end time of the period.')),
  ]),
  unit: v.intersect([
    MetricUnitSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetLoadBalancerMetricDataRequest = v.InferOutput<
  typeof GetLoadBalancerMetricDataRequestSchema
>

export const LoadBalancerTlsCertificateStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'ISSUED',
  'INACTIVE',
  'EXPIRED',
  'VALIDATION_TIMED_OUT',
  'REVOKED',
  'FAILED',
  'UNKNOWN',
])

export type LoadBalancerTlsCertificateStatus = v.InferOutput<
  typeof LoadBalancerTlsCertificateStatusSchema
>

export const LoadBalancerTlsCertificateDomainStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'FAILED',
  'SUCCESS',
])

export type LoadBalancerTlsCertificateDomainStatus = v.InferOutput<
  typeof LoadBalancerTlsCertificateDomainStatusSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema = v.picklist([
  'SUCCEEDED',
  'STARTED',
  'FAILED',
])

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode = v.InferOutput<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation record addition failed.</p> </li> </ul>',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The message that describes the reason for the status code.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
  ),
)

export type LoadBalancerTlsCertificateDnsRecordCreationState = v.InferOutput<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A fully qualified domain name in the certificate. For example, <code>example.com</code>.',
          ),
        ),
      ]),
      type: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of validation record. For example, <code>CNAME</code> for domain validation.',
          ),
        ),
      ]),
      value: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The value for that type.')),
      ]),
      validationStatus: v.intersect([
        LoadBalancerTlsCertificateDomainStatusSchema,
        v.pipe(v.any(), v.description('The validation status. Valid values are listed below.')),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The domain name against which your SSL/TLS certificate was validated.'),
        ),
      ]),
      dnsRecordCreationState: v.intersect([
        LoadBalancerTlsCertificateDnsRecordCreationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of a domain to validate domain ownership.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the validation record of each domain name in the SSL/TLS certificate.'),
)

export type LoadBalancerTlsCertificateDomainValidationRecord = v.InferOutput<
  typeof LoadBalancerTlsCertificateDomainValidationRecordSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordListSchema = v.array(
  LoadBalancerTlsCertificateDomainValidationRecordSchema,
)

export type LoadBalancerTlsCertificateDomainValidationRecordList = v.InferOutput<
  typeof LoadBalancerTlsCertificateDomainValidationRecordListSchema
>

export const LoadBalancerTlsCertificateFailureReasonSchema = v.picklist([
  'NO_AVAILABLE_CONTACTS',
  'ADDITIONAL_VERIFICATION_REQUIRED',
  'DOMAIN_NOT_ALLOWED',
  'INVALID_PUBLIC_DOMAIN',
  'OTHER',
])

export type LoadBalancerTlsCertificateFailureReason = v.InferOutput<
  typeof LoadBalancerTlsCertificateFailureReasonSchema
>

export const LoadBalancerTlsCertificateRenewalStatusSchema = v.picklist([
  'PENDING_AUTO_RENEWAL',
  'PENDING_VALIDATION',
  'SUCCESS',
  'FAILED',
])

export type LoadBalancerTlsCertificateRenewalStatus = v.InferOutput<
  typeof LoadBalancerTlsCertificateRenewalStatusSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionSchema = v.pipe(
  v.partial(
    v.object({
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name in the certificate request.'),
        ),
      ]),
      validationStatus: v.intersect([
        LoadBalancerTlsCertificateDomainStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the domain validation. Valid values are listed below.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the domain names on an SSL/TLS certificate that you will use to validate domain ownership.',
  ),
)

export type LoadBalancerTlsCertificateDomainValidationOption = v.InferOutput<
  typeof LoadBalancerTlsCertificateDomainValidationOptionSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionListSchema = v.array(
  LoadBalancerTlsCertificateDomainValidationOptionSchema,
)

export type LoadBalancerTlsCertificateDomainValidationOptionList = v.InferOutput<
  typeof LoadBalancerTlsCertificateDomainValidationOptionListSchema
>

export const LoadBalancerTlsCertificateRenewalSummarySchema = v.pipe(
  v.partial(
    v.object({
      renewalStatus: v.intersect([
        LoadBalancerTlsCertificateRenewalStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
          ),
        ),
      ]),
      domainValidationOptions: v.intersect([
        LoadBalancerTlsCertificateDomainValidationOptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Contains information about the validation of each domain name in the certificate, as it pertains to Lightsail's managed renewal. This is different from the initial validation that occurs as a result of the RequestCertificate request.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains information about the status of Lightsail's managed renewal for the certificate.</p> <p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names in the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names in the certificate. You must take action to validate these domain names or the certificate won't be renewed. If you used DNS validation, check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
  ),
)

export type LoadBalancerTlsCertificateRenewalSummary = v.InferOutput<
  typeof LoadBalancerTlsCertificateRenewalSummarySchema
>

export const LoadBalancerTlsCertificateRevocationReasonSchema = v.picklist([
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

export type LoadBalancerTlsCertificateRevocationReason = v.InferOutput<
  typeof LoadBalancerTlsCertificateRevocationReasonSchema
>

export const LoadBalancerTlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the SSL/TLS certificate (e.g., <code>my-certificate</code>).'),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the SSL/TLS certificate.'),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer or SSL/TLS certificate. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The time when you created your SSL/TLS certificate.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region and Availability Zone where you created your certificate.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The resource type (e.g., <code>LoadBalancerTlsCertificate</code>).</p> <ul> <li> <p> <b> <code>Instance</code> </b> - A Lightsail instance (a virtual private server)</p> </li> <li> <p> <b> <code>StaticIp</code> </b> - A static IP address</p> </li> <li> <p> <b> <code>KeyPair</code> </b> - The key pair used to connect to a Lightsail instance</p> </li> <li> <p> <b> <code>InstanceSnapshot</code> </b> - A Lightsail instance snapshot</p> </li> <li> <p> <b> <code>Domain</code> </b> - A DNS zone</p> </li> <li> <p> <b> <code>PeeredVpc</code> </b> - A peered VPC</p> </li> <li> <p> <b> <code>LoadBalancer</code> </b> - A Lightsail load balancer</p> </li> <li> <p> <b> <code>LoadBalancerTlsCertificate</code> </b> - An SSL/TLS certificate associated with a Lightsail load balancer</p> </li> <li> <p> <b> <code>Disk</code> </b> - A Lightsail block storage disk</p> </li> <li> <p> <b> <code>DiskSnapshot</code> </b> - A block storage disk snapshot</p> </li> </ul>',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      loadBalancerName: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The load balancer name where your SSL/TLS certificate is attached.'),
        ),
      ]),
      isAttached: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
          ),
        ),
      ]),
      status: v.intersect([
        LoadBalancerTlsCertificateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The validation status of the SSL/TLS certificate. Valid values are below.',
          ),
        ),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The domain name for your SSL/TLS certificate.')),
      ]),
      domainValidationRecords: v.intersect([
        LoadBalancerTlsCertificateDomainValidationRecordListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of LoadBalancerTlsCertificateDomainValidationRecord objects describing the records.',
          ),
        ),
      ]),
      failureReason: v.intersect([
        LoadBalancerTlsCertificateFailureReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> to contact AWS Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
          ),
        ),
      ]),
      issuedAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The time when the SSL/TLS certificate was issued.')),
      ]),
      issuer: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The issuer of the certificate.')),
      ]),
      keyAlgorithm: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The algorithm used to generate the key pair (the public and private key).',
          ),
        ),
      ]),
      notAfter: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the SSL/TLS certificate expires.')),
      ]),
      notBefore: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the SSL/TLS certificate is first valid.'),
        ),
      ]),
      renewalSummary: v.intersect([
        LoadBalancerTlsCertificateRenewalSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that describes the status of the certificate renewal managed by Lightsail.',
          ),
        ),
      ]),
      revocationReason: v.intersect([
        LoadBalancerTlsCertificateRevocationReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          ),
        ),
      ]),
      revokedAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
          ),
        ),
      ]),
      serial: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The serial number of the certificate.')),
      ]),
      signatureAlgorithm: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The algorithm that was used to sign the certificate.')),
      ]),
      subject: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the entity that is associated with the public key contained in the certificate.',
          ),
        ),
      ]),
      subjectAlternativeNames: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a load balancer SSL/TLS certificate.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p>',
  ),
)

export type LoadBalancerTlsCertificate = v.InferOutput<typeof LoadBalancerTlsCertificateSchema>

export const LoadBalancerTlsCertificateListSchema = v.array(LoadBalancerTlsCertificateSchema)

export type LoadBalancerTlsCertificateList = v.InferOutput<
  typeof LoadBalancerTlsCertificateListSchema
>

export const GetLoadBalancerTlsCertificatesResultSchema = v.partial(
  v.object({
    tlsCertificates: v.intersect([
      LoadBalancerTlsCertificateListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of LoadBalancerTlsCertificate objects describing your SSL/TLS certificates.',
        ),
      ),
    ]),
  }),
)

export type GetLoadBalancerTlsCertificatesResult = v.InferOutput<
  typeof GetLoadBalancerTlsCertificatesResultSchema
>

export const GetLoadBalancerTlsCertificatesRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the load balancer you associated with your SSL/TLS certificate.'),
    ),
  ]),
})

export type GetLoadBalancerTlsCertificatesRequest = v.InferOutput<
  typeof GetLoadBalancerTlsCertificatesRequestSchema
>

export const LoadBalancerTlsPolicySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the TLS security policy.')),
      ]),
      isDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether the TLS security policy is the default.',
          ),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the TLS security policy.')),
      ]),
      protocols: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The protocols used in a given TLS security policy.')),
      ]),
      ciphers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ciphers used by the TLS security policy.</p> <p>The ciphers are listed in order of preference.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Describes the TLS security policies that are available for Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  ),
)

export type LoadBalancerTlsPolicy = v.InferOutput<typeof LoadBalancerTlsPolicySchema>

export const LoadBalancerTlsPolicyListSchema = v.array(LoadBalancerTlsPolicySchema)

export type LoadBalancerTlsPolicyList = v.InferOutput<typeof LoadBalancerTlsPolicyListSchema>

export const GetLoadBalancerTlsPoliciesResultSchema = v.partial(
  v.object({
    tlsPolicies: v.intersect([
      LoadBalancerTlsPolicyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the TLS security policies that are available.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancerTlsPolicies</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetLoadBalancerTlsPoliciesResult = v.InferOutput<
  typeof GetLoadBalancerTlsPoliciesResultSchema
>

export const GetLoadBalancerTlsPoliciesRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancerTlsPolicies</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetLoadBalancerTlsPoliciesRequest = v.InferOutput<
  typeof GetLoadBalancerTlsPoliciesRequestSchema
>

export const LoadBalancerListSchema = v.array(LoadBalancerSchema)

export type LoadBalancerList = v.InferOutput<typeof LoadBalancerListSchema>

export const GetLoadBalancersResultSchema = v.partial(
  v.object({
    loadBalancers: v.intersect([
      LoadBalancerListSchema,
      v.pipe(
        v.any(),
        v.description('An array of LoadBalancer objects describing your load balancers.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancers</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetLoadBalancersResult = v.InferOutput<typeof GetLoadBalancersResultSchema>

export const GetLoadBalancersRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancers</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetLoadBalancersRequest = v.InferOutput<typeof GetLoadBalancersRequestSchema>

export const GetOperationResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type GetOperationResult = v.InferOutput<typeof GetOperationResultSchema>

export const GetOperationRequestSchema = v.object({
  operationId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('A GUID used to identify the operation.')),
  ]),
})

export type GetOperationRequest = v.InferOutput<typeof GetOperationRequestSchema>

export const GetOperationsResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperations</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetOperationsResult = v.InferOutput<typeof GetOperationsResultSchema>

export const GetOperationsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperations</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetOperationsRequest = v.InferOutput<typeof GetOperationsRequestSchema>

export const GetOperationsForResourceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
    nextPageCount: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>(Deprecated) Returns the number of pages of results that remain.</p> <note> <p>In releases prior to June 12, 2017, this parameter returned <code>null</code> by the API. It is now deprecated, and the API returns the <code>next page token</code> parameter instead.</p> </note>',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperationsForResource</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetOperationsForResourceResult = v.InferOutput<
  typeof GetOperationsForResourceResultSchema
>

export const GetOperationsForResourceRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the resource for which you are requesting information.'),
    ),
  ]),
  pageToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperationsForResource</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  ),
})

export type GetOperationsForResourceRequest = v.InferOutput<
  typeof GetOperationsForResourceRequestSchema
>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      zoneName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Availability Zone. The format is <code>us-east-2a</code> (case-sensitive).',
          ),
        ),
      ]),
      state: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The state of the Availability Zone.')),
      ]),
    }),
  ),
  v.description(
    'Describes an Availability Zone. This is returned only as part of a <code>GetRegions</code> request.',
  ),
)

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = v.array(AvailabilityZoneSchema)

export type AvailabilityZoneList = v.InferOutput<typeof AvailabilityZoneListSchema>

export const RegionSchema = v.pipe(
  v.partial(
    v.object({
      continentCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The continent code (e.g., <code>NA</code>, meaning North America).'),
        ),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the Amazon Web Services Region (e.g., <code>This region is recommended to serve users in the eastern United States and eastern Canada</code>).',
          ),
        ),
      ]),
      displayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The display name (e.g., <code>Ohio</code>).')),
      ]),
      name: v.intersect([
        RegionNameSchema,
        v.pipe(v.any(), v.description('The region name (e.g., <code>us-east-2</code>).')),
      ]),
      availabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zones. Follows the format <code>us-east-2a</code> (case-sensitive).',
          ),
        ),
      ]),
      relationalDatabaseAvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zones for databases. Follows the format <code>us-east-2a</code> (case-sensitive).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the Amazon Web Services Region.'),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const RegionListSchema = v.array(RegionSchema)

export type RegionList = v.InferOutput<typeof RegionListSchema>

export const GetRegionsResultSchema = v.partial(
  v.object({
    regions: v.intersect([
      RegionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about your get regions request.',
        ),
      ),
    ]),
  }),
)

export type GetRegionsResult = v.InferOutput<typeof GetRegionsResultSchema>

export const GetRegionsRequestSchema = v.partial(
  v.object({
    includeAvailabilityZones: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value indicating whether to also include Availability Zones in your get regions request. Availability Zones are indicated with a letter: e.g., <code>us-east-2a</code>.',
        ),
      ),
    ]),
    includeRelationalDatabaseAvailabilityZones: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value indicating whether to also include Availability Zones for databases in your get regions request. Availability Zones are indicated with a letter (e.g., <code>us-east-2a</code>).',
        ),
      ),
    ]),
  }),
)

export type GetRegionsRequest = v.InferOutput<typeof GetRegionsRequestSchema>

export const RelationalDatabaseHardwareSchema = v.pipe(
  v.partial(
    v.object({
      cpuCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of vCPUs for the database.')),
      ]),
      diskSizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk for the database.')),
      ]),
      ramSizeInGb: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The amount of RAM in GB for the database.')),
      ]),
    }),
  ),
  v.description('Describes the hardware of a database.'),
)

export type RelationalDatabaseHardware = v.InferOutput<typeof RelationalDatabaseHardwareSchema>

export const PendingModifiedRelationalDatabaseValuesSchema = v.pipe(
  v.partial(
    v.object({
      masterUserPassword: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The password for the master user of the database.')),
      ]),
      engineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine version.')),
      ]),
      backupRetentionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether automated backup retention is enabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a pending database value modification.'),
)

export type PendingModifiedRelationalDatabaseValues = v.InferOutput<
  typeof PendingModifiedRelationalDatabaseValuesSchema
>

export const RelationalDatabaseEndpointSchema = v.pipe(
  v.partial(
    v.object({
      port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the port that the database is listening on.')),
      ]),
      address: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Specifies the DNS address of the database.')),
      ]),
    }),
  ),
  v.description('Describes an endpoint for a database.'),
)

export type RelationalDatabaseEndpoint = v.InferOutput<typeof RelationalDatabaseEndpointSchema>

export const PendingMaintenanceActionSchema = v.pipe(
  v.partial(
    v.object({
      action: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The type of pending database maintenance action.')),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Additional detail about the pending database maintenance action.'),
        ),
      ]),
      currentApplyDate: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The effective date of the pending database maintenance action.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a pending database maintenance action.'),
)

export type PendingMaintenanceAction = v.InferOutput<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionListSchema = v.array(PendingMaintenanceActionSchema)

export type PendingMaintenanceActionList = v.InferOutput<typeof PendingMaintenanceActionListSchema>

export const RelationalDatabaseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The unique name of the database resource in Lightsail.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the database.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code for the database. Include this code in your email to support when you have questions about a database in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the database was created. Formatted in Unix time.'),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The Region name and Availability Zone where the database is located.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Lightsail resource type for the database (for example, <code>RelationalDatabase</code>).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      relationalDatabaseBlueprintId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The blueprint ID for the database. A blueprint describes the major engine version of a database.',
          ),
        ),
      ]),
      relationalDatabaseBundleId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bundle ID for the database. A bundle describes the performance specifications for your database.',
          ),
        ),
      ]),
      masterDatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the master database created when the Lightsail database resource is created.',
          ),
        ),
      ]),
      hardware: v.intersect([
        RelationalDatabaseHardwareSchema,
        v.pipe(v.any(), v.description('Describes the hardware of the database.')),
      ]),
      state: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Describes the current state of the database.')),
      ]),
      secondaryAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the secondary Availability Zone of a high availability database.</p> <p>The secondary database is used for failover support of a high availability database.</p>',
          ),
        ),
      ]),
      backupRetentionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether automated backup retention is enabled for the database.',
          ),
        ),
      ]),
      pendingModifiedValues: v.intersect([
        PendingModifiedRelationalDatabaseValuesSchema,
        v.pipe(v.any(), v.description('Describes pending database value modifications.')),
      ]),
      engine: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The database software (for example, <code>MySQL</code>).')),
      ]),
      engineVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The database engine version (for example, <code>5.7.23</code>).'),
        ),
      ]),
      latestRestorableTime: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest point in time to which the database can be restored. Formatted in Unix time.',
          ),
        ),
      ]),
      masterUsername: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The master user name of the database.')),
      ]),
      parameterApplyStatus: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The status of parameter updates for the database.')),
      ]),
      preferredBackupWindow: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The daily time range during which automated backups are created for the database (for example, <code>16:00-16:30</code>).',
          ),
        ),
      ]),
      preferredMaintenanceWindow: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range during which system maintenance can occur on the database.</p> <p>In the format <code>ddd:hh24:mi-ddd:hh24:mi</code>. For example, <code>Tue:17:00-Tue:17:30</code>.</p>',
          ),
        ),
      ]),
      publiclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the database is publicly accessible.'),
        ),
      ]),
      masterEndpoint: v.intersect([
        RelationalDatabaseEndpointSchema,
        v.pipe(v.any(), v.description('The master endpoint for the database.')),
      ]),
      pendingMaintenanceActions: v.intersect([
        PendingMaintenanceActionListSchema,
        v.pipe(
          v.any(),
          v.description('Describes the pending maintenance actions for the database.'),
        ),
      ]),
      caCertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The certificate associated with the database.')),
      ]),
    }),
  ),
  v.description('Describes a database.'),
)

export type RelationalDatabase = v.InferOutput<typeof RelationalDatabaseSchema>

export const GetRelationalDatabaseResultSchema = v.partial(
  v.object({
    relationalDatabase: v.intersect([
      RelationalDatabaseSchema,
      v.pipe(v.any(), v.description('An object describing the specified database.')),
    ]),
  }),
)

export type GetRelationalDatabaseResult = v.InferOutput<typeof GetRelationalDatabaseResultSchema>

export const GetRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the database that you are looking up.')),
  ]),
})

export type GetRelationalDatabaseRequest = v.InferOutput<typeof GetRelationalDatabaseRequestSchema>

export const RelationalDatabaseEngineSchema = v.literal('mysql')

export type RelationalDatabaseEngine = v.InferOutput<typeof RelationalDatabaseEngineSchema>

export const RelationalDatabaseBlueprintSchema = v.pipe(
  v.partial(
    v.object({
      blueprintId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID for the database blueprint.')),
      ]),
      engine: v.intersect([
        RelationalDatabaseEngineSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database software of the database blueprint (for example, <code>MySQL</code>).',
          ),
        ),
      ]),
      engineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine version for the database blueprint (for example, <code>5.7.23</code>).',
          ),
        ),
      ]),
      engineDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The description of the database engine for the database blueprint.'),
        ),
      ]),
      engineVersionDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the database engine version for the database blueprint.',
          ),
        ),
      ]),
      isEngineDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether the engine version is the default for the database blueprint.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a database image, or blueprint. A blueprint describes the major engine version of a database.',
  ),
)

export type RelationalDatabaseBlueprint = v.InferOutput<typeof RelationalDatabaseBlueprintSchema>

export const RelationalDatabaseBlueprintListSchema = v.array(RelationalDatabaseBlueprintSchema)

export type RelationalDatabaseBlueprintList = v.InferOutput<
  typeof RelationalDatabaseBlueprintListSchema
>

export const GetRelationalDatabaseBlueprintsResultSchema = v.partial(
  v.object({
    blueprints: v.intersect([
      RelationalDatabaseBlueprintListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database blueprints request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseBlueprintsResult = v.InferOutput<
  typeof GetRelationalDatabaseBlueprintsResultSchema
>

export const GetRelationalDatabaseBlueprintsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseBlueprintsRequest = v.InferOutput<
  typeof GetRelationalDatabaseBlueprintsRequestSchema
>

export const RelationalDatabaseBundleSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID for the database bundle.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name for the database bundle.')),
      ]),
      price: v.intersect([
        FloatSchema,
        v.pipe(v.any(), v.description('The cost of the database bundle in US currency.')),
      ]),
      ramSizeInGb: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of RAM in GB (for example, <code>2.0</code>) for the database bundle.',
          ),
        ),
      ]),
      diskSizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The size of the disk for the database bundle.')),
      ]),
      transferPerMonthInGb: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The data transfer rate per month in GB for the database bundle.'),
        ),
      ]),
      cpuCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of virtual CPUs (vCPUs) for the database bundle.'),
        ),
      ]),
      isEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the database bundle is encrypted.'),
        ),
      ]),
      isActive: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the database bundle is active.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a database bundle. A bundle describes the performance specifications of the database.',
  ),
)

export type RelationalDatabaseBundle = v.InferOutput<typeof RelationalDatabaseBundleSchema>

export const RelationalDatabaseBundleListSchema = v.array(RelationalDatabaseBundleSchema)

export type RelationalDatabaseBundleList = v.InferOutput<typeof RelationalDatabaseBundleListSchema>

export const GetRelationalDatabaseBundlesResultSchema = v.partial(
  v.object({
    bundles: v.intersect([
      RelationalDatabaseBundleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database bundles request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseBundlesResult = v.InferOutput<
  typeof GetRelationalDatabaseBundlesResultSchema
>

export const GetRelationalDatabaseBundlesRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
    includeInactive: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseBundlesRequest = v.InferOutput<
  typeof GetRelationalDatabaseBundlesRequestSchema
>

export const RelationalDatabaseEventSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The database that the database event relates to.')),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the database event was created.')),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message of the database event.')),
      ]),
      eventCategories: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The category that the database event belongs to.')),
      ]),
    }),
  ),
  v.description('Describes an event for a database.'),
)

export type RelationalDatabaseEvent = v.InferOutput<typeof RelationalDatabaseEventSchema>

export const RelationalDatabaseEventListSchema = v.array(RelationalDatabaseEventSchema)

export type RelationalDatabaseEventList = v.InferOutput<typeof RelationalDatabaseEventListSchema>

export const GetRelationalDatabaseEventsResultSchema = v.partial(
  v.object({
    relationalDatabaseEvents: v.intersect([
      RelationalDatabaseEventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database events request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseEvents</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseEventsResult = v.InferOutput<
  typeof GetRelationalDatabaseEventsResultSchema
>

export const GetRelationalDatabaseEventsRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the database from which to get events.')),
  ]),
  durationInMinutes: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of minutes in the past from which to retrieve events. For example, to get all events from the past 2 hours, enter 120.</p> <p>Default: <code>60</code> </p> <p>The minimum is 1 and the maximum is 14 days (20160 minutes).</p>',
        ),
      ),
    ]),
  ),
  pageToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseEvents</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  ),
})

export type GetRelationalDatabaseEventsRequest = v.InferOutput<
  typeof GetRelationalDatabaseEventsRequestSchema
>

export const LogEventSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the database log event was created.')),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message of the database log event.')),
      ]),
    }),
  ),
  v.description('Describes a database log event.'),
)

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const LogEventListSchema = v.array(LogEventSchema)

export type LogEventList = v.InferOutput<typeof LogEventListSchema>

export const GetRelationalDatabaseLogEventsResultSchema = v.partial(
  v.object({
    resourceLogEvents: v.intersect([
      LogEventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database log events request.',
        ),
      ),
    ]),
    nextBackwardToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for advancing to the previous page of results from your get relational database log events request.',
        ),
      ),
    ]),
    nextForwardToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token used for advancing to the next page of results from your get relational database log events request.',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseLogEventsResult = v.InferOutput<
  typeof GetRelationalDatabaseLogEventsResultSchema
>

export const GetRelationalDatabaseLogEventsRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database for which to get log events.')),
  ]),
  logStreamName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the log stream.</p> <p>Use the <code>get relational database log streams</code> operation to get a list of available log streams.</p>',
      ),
    ),
  ]),
  startTime: v.optional(
    v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The start of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  endTime: v.optional(
    v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The end of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  startFromHead: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Parameter to specify if the log should start from head or tail. If <code>true</code> is specified, the log event starts from the head of the log. If <code>false</code> is specified, the log event starts from the tail of the log.</p> <note> <p>For PostgreSQL, the default value of <code>false</code> is the only option available.</p> </note>',
        ),
      ),
    ]),
  ),
  pageToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next or previous page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseLogEvents</code> request. If your results are paginated, the response will return a next forward token and/or next backward token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  ),
})

export type GetRelationalDatabaseLogEventsRequest = v.InferOutput<
  typeof GetRelationalDatabaseLogEventsRequestSchema
>

export const GetRelationalDatabaseLogStreamsResultSchema = v.partial(
  v.object({
    logStreams: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database log streams request.',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseLogStreamsResult = v.InferOutput<
  typeof GetRelationalDatabaseLogStreamsResultSchema
>

export const GetRelationalDatabaseLogStreamsRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database for which to get log streams.')),
  ]),
})

export type GetRelationalDatabaseLogStreamsRequest = v.InferOutput<
  typeof GetRelationalDatabaseLogStreamsRequestSchema
>

export const GetRelationalDatabaseMasterUserPasswordResultSchema = v.partial(
  v.object({
    masterUserPassword: v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description('The master user password for the <code>password version</code> specified.'),
      ),
    ]),
    createdAt: v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp when the specified version of the master user password was created.',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseMasterUserPasswordResult = v.InferOutput<
  typeof GetRelationalDatabaseMasterUserPasswordResultSchema
>

export const RelationalDatabasePasswordVersionSchema = v.picklist([
  'CURRENT',
  'PREVIOUS',
  'PENDING',
])

export type RelationalDatabasePasswordVersion = v.InferOutput<
  typeof RelationalDatabasePasswordVersionSchema
>

export const GetRelationalDatabaseMasterUserPasswordRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of your database for which to get the master user password.'),
    ),
  ]),
  passwordVersion: v.optional(
    v.intersect([
      RelationalDatabasePasswordVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password version to return.</p> <p>Specifying <code>CURRENT</code> or <code>PREVIOUS</code> returns the current or previous passwords respectively. Specifying <code>PENDING</code> returns the newest version of the password that will rotate to <code>CURRENT</code>. After the <code>PENDING</code> password rotates to <code>CURRENT</code>, the <code>PENDING</code> password is no longer available.</p> <p>Default: <code>CURRENT</code> </p>',
        ),
      ),
    ]),
  ),
})

export type GetRelationalDatabaseMasterUserPasswordRequest = v.InferOutput<
  typeof GetRelationalDatabaseMasterUserPasswordRequestSchema
>

export const RelationalDatabaseMetricNameSchema = v.picklist([
  'CPUUtilization',
  'DatabaseConnections',
  'DiskQueueDepth',
  'FreeStorageSpace',
  'NetworkReceiveThroughput',
  'NetworkTransmitThroughput',
])

export type RelationalDatabaseMetricName = v.InferOutput<typeof RelationalDatabaseMetricNameSchema>

export const GetRelationalDatabaseMetricDataResultSchema = v.partial(
  v.object({
    metricName: v.intersect([
      RelationalDatabaseMetricNameSchema,
      v.pipe(v.any(), v.description('The name of the metric returned.')),
    ]),
    metricData: v.intersect([
      MetricDatapointListSchema,
      v.pipe(v.any(), v.description('An array of objects that describe the metric data returned.')),
    ]),
  }),
)

export type GetRelationalDatabaseMetricDataResult = v.InferOutput<
  typeof GetRelationalDatabaseMetricDataResultSchema
>

export const GetRelationalDatabaseMetricDataRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database from which to get metric data.')),
  ]),
  metricName: v.intersect([
    RelationalDatabaseMetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The metric for which you want to return information.</p> <p>Valid relational database metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value. All relational database metric data is available in 1-minute (60 seconds) granularity.</p> <ul> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of CPU utilization currently in use on the database.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>DatabaseConnections</code> </b> - The number of database connections in use.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>DiskQueueDepth</code> </b> - The number of outstanding IOs (read/write requests) that are waiting to access the disk.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>FreeStorageSpace</code> </b> - The amount of available storage space.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkReceiveThroughput</code> </b> - The incoming (Receive) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> <li> <p> <b> <code>NetworkTransmitThroughput</code> </b> - The outgoing (Transmit) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  period: v.intersect([
    MetricPeriodSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The granularity, in seconds, of the returned data points.</p> <p>All relational database metric data is available in 1-minute (60 seconds) granularity.</p>',
      ),
    ),
  ]),
  startTime: v.intersect([
    IsoDateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The start of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
      ),
    ),
  ]),
  endTime: v.intersect([
    IsoDateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The end of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
      ),
    ),
  ]),
  unit: v.intersect([
    MetricUnitSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      ),
    ),
  ]),
  statistics: v.intersect([
    MetricStatisticListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetRelationalDatabaseMetricDataRequest = v.InferOutput<
  typeof GetRelationalDatabaseMetricDataRequestSchema
>

export const RelationalDatabaseParameterSchema = v.pipe(
  v.partial(
    v.object({
      allowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid range of values for the parameter.')),
      ]),
      applyMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates when parameter updates are applied.</p> <p>Can be <code>immediate</code> or <code>pending-reboot</code>.</p>',
          ),
        ),
      ]),
      applyType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the engine-specific parameter type.')),
      ]),
      dataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid data type for the parameter.')),
      ]),
      description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides a description of the parameter.')),
      ]),
      isModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the parameter can be modified.'),
        ),
      ]),
      parameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
      ]),
      parameterValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
      ]),
    }),
  ),
  v.description('Describes the parameters of a database.'),
)

export type RelationalDatabaseParameter = v.InferOutput<typeof RelationalDatabaseParameterSchema>

export const RelationalDatabaseParameterListSchema = v.array(RelationalDatabaseParameterSchema)

export type RelationalDatabaseParameterList = v.InferOutput<
  typeof RelationalDatabaseParameterListSchema
>

export const GetRelationalDatabaseParametersResultSchema = v.partial(
  v.object({
    parameters: v.intersect([
      RelationalDatabaseParameterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database parameters request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseParameters</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseParametersResult = v.InferOutput<
  typeof GetRelationalDatabaseParametersResultSchema
>

export const GetRelationalDatabaseParametersRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database for which to get parameters.')),
  ]),
  pageToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseParameters</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  ),
})

export type GetRelationalDatabaseParametersRequest = v.InferOutput<
  typeof GetRelationalDatabaseParametersRequestSchema
>

export const RelationalDatabaseSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the database snapshot.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the database snapshot.')),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(v.any(), v.description('The timestamp when the database snapshot was created.')),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Region name and Availability Zone where the database snapshot is located.',
          ),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The Lightsail resource type.')),
      ]),
      tags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
          ),
        ),
      ]),
      engine: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The software of the database snapshot (for example, <code>MySQL</code>)'),
        ),
      ]),
      engineVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database engine version for the database snapshot (for example, <code>5.7.23</code>).',
          ),
        ),
      ]),
      sizeInGb: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the disk in GB (for example, <code>32</code>) for the database snapshot.',
          ),
        ),
      ]),
      state: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The state of the database snapshot.')),
      ]),
      fromRelationalDatabaseName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the source database from which the database snapshot was created.',
          ),
        ),
      ]),
      fromRelationalDatabaseArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the database from which the database snapshot was created.',
          ),
        ),
      ]),
      fromRelationalDatabaseBundleId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bundle ID of the database from which the database snapshot was created.',
          ),
        ),
      ]),
      fromRelationalDatabaseBlueprintId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a database snapshot.'),
)

export type RelationalDatabaseSnapshot = v.InferOutput<typeof RelationalDatabaseSnapshotSchema>

export const GetRelationalDatabaseSnapshotResultSchema = v.partial(
  v.object({
    relationalDatabaseSnapshot: v.intersect([
      RelationalDatabaseSnapshotSchema,
      v.pipe(v.any(), v.description('An object describing the specified database snapshot.')),
    ]),
  }),
)

export type GetRelationalDatabaseSnapshotResult = v.InferOutput<
  typeof GetRelationalDatabaseSnapshotResultSchema
>

export const GetRelationalDatabaseSnapshotRequestSchema = v.object({
  relationalDatabaseSnapshotName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the database snapshot for which to get information.'),
    ),
  ]),
})

export type GetRelationalDatabaseSnapshotRequest = v.InferOutput<
  typeof GetRelationalDatabaseSnapshotRequestSchema
>

export const RelationalDatabaseSnapshotListSchema = v.array(RelationalDatabaseSnapshotSchema)

export type RelationalDatabaseSnapshotList = v.InferOutput<
  typeof RelationalDatabaseSnapshotListSchema
>

export const GetRelationalDatabaseSnapshotsResultSchema = v.partial(
  v.object({
    relationalDatabaseSnapshots: v.intersect([
      RelationalDatabaseSnapshotListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object describing the result of your get relational database snapshots request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseSnapshotsResult = v.InferOutput<
  typeof GetRelationalDatabaseSnapshotsResultSchema
>

export const GetRelationalDatabaseSnapshotsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabaseSnapshotsRequest = v.InferOutput<
  typeof GetRelationalDatabaseSnapshotsRequestSchema
>

export const RelationalDatabaseListSchema = v.array(RelationalDatabaseSchema)

export type RelationalDatabaseList = v.InferOutput<typeof RelationalDatabaseListSchema>

export const GetRelationalDatabasesResultSchema = v.partial(
  v.object({
    relationalDatabases: v.intersect([
      RelationalDatabaseListSchema,
      v.pipe(
        v.any(),
        v.description('An object describing the result of your get relational databases request.'),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabases</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabasesResult = v.InferOutput<typeof GetRelationalDatabasesResultSchema>

export const GetRelationalDatabasesRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabases</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetRelationalDatabasesRequest = v.InferOutput<
  typeof GetRelationalDatabasesRequestSchema
>

export const StaticIpSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the static IP (e.g., <code>StaticIP-Ohio-EXAMPLE</code>).'),
        ),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the static IP (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:StaticIp/9cbb4a9e-f8e3-4dfe-b57e-12345EXAMPLE</code>).',
          ),
        ),
      ]),
      supportCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        IsoDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the static IP was created (e.g., <code>1479735304.222</code>).',
          ),
        ),
      ]),
      location: v.intersect([
        ResourceLocationSchema,
        v.pipe(
          v.any(),
          v.description('The region and Availability Zone where the static IP was created.'),
        ),
      ]),
      resourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type (usually <code>StaticIp</code>).')),
      ]),
      ipAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('The static IP address.')),
      ]),
      attachedTo: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance where the static IP is attached (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
          ),
        ),
      ]),
      isAttached: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the static IP is attached.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a static IP.'),
)

export type StaticIp = v.InferOutput<typeof StaticIpSchema>

export const GetStaticIpResultSchema = v.partial(
  v.object({
    staticIp: v.intersect([
      StaticIpSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about the requested static IP.',
        ),
      ),
    ]),
  }),
)

export type GetStaticIpResult = v.InferOutput<typeof GetStaticIpResultSchema>

export const GetStaticIpRequestSchema = v.object({
  staticIpName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the static IP in Lightsail.')),
  ]),
})

export type GetStaticIpRequest = v.InferOutput<typeof GetStaticIpRequestSchema>

export const StaticIpListSchema = v.array(StaticIpSchema)

export type StaticIpList = v.InferOutput<typeof StaticIpListSchema>

export const GetStaticIpsResultSchema = v.partial(
  v.object({
    staticIps: v.intersect([
      StaticIpListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key-value pairs containing information about your get static IPs request.',
        ),
      ),
    ]),
    nextPageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetStaticIps</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        ),
      ),
    ]),
  }),
)

export type GetStaticIpsResult = v.InferOutput<typeof GetStaticIpsResultSchema>

export const GetStaticIpsRequestSchema = v.partial(
  v.object({
    pageToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetStaticIps</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        ),
      ),
    ]),
  }),
)

export type GetStaticIpsRequest = v.InferOutput<typeof GetStaticIpsRequestSchema>

export const ImportKeyPairResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type ImportKeyPairResult = v.InferOutput<typeof ImportKeyPairResultSchema>

export const ImportKeyPairRequestSchema = v.object({
  keyPairName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the key pair for which you want to import the public key.'),
    ),
  ]),
  publicKeyBase64: v.intersect([
    Base64Schema,
    v.pipe(v.any(), v.description('A base64-encoded public key of the <code>ssh-rsa</code> type.')),
  ]),
})

export type ImportKeyPairRequest = v.InferOutput<typeof ImportKeyPairRequestSchema>

export const IsVpcPeeredResultSchema = v.partial(
  v.object({
    isPeered: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns <code>true</code> if the Lightsail VPC is peered; otherwise, <code>false</code>.',
        ),
      ),
    ]),
  }),
)

export type IsVpcPeeredResult = v.InferOutput<typeof IsVpcPeeredResultSchema>

export const IsVpcPeeredRequestSchema = v.partial(v.object({}))

export type IsVpcPeeredRequest = v.InferOutput<typeof IsVpcPeeredRequestSchema>

export const OpenInstancePublicPortsResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type OpenInstancePublicPortsResult = v.InferOutput<
  typeof OpenInstancePublicPortsResultSchema
>

export const OpenInstancePublicPortsRequestSchema = v.object({
  portInfo: v.intersect([
    PortInfoSchema,
    v.pipe(
      v.any(),
      v.description('An object to describe the ports to open for the specified instance.'),
    ),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance for which to open ports.')),
  ]),
})

export type OpenInstancePublicPortsRequest = v.InferOutput<
  typeof OpenInstancePublicPortsRequestSchema
>

export const PeerVpcResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type PeerVpcResult = v.InferOutput<typeof PeerVpcResultSchema>

export const PeerVpcRequestSchema = v.partial(v.object({}))

export type PeerVpcRequest = v.InferOutput<typeof PeerVpcRequestSchema>

export const PutAlarmResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type PutAlarmResult = v.InferOutput<typeof PutAlarmResultSchema>

export const PutAlarmRequestSchema = v.object({
  alarmName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.',
      ),
    ),
  ]),
  metricName: v.intersect([
    MetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the metric to associate with the alarm.</p> <p>You can configure up to two alarms per metric.</p> <p>The following metrics are available for each resource type:</p> <ul> <li> <p> <b>Instances</b>: <code>BurstCapacityPercentage</code>, <code>BurstCapacityTime</code>, <code>CPUUtilization</code>, <code>NetworkIn</code>, <code>NetworkOut</code>, <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code>.</p> </li> <li> <p> <b>Load balancers</b>: <code>ClientTLSNegotiationErrorCount</code>, <code>HealthyHostCount</code>, <code>UnhealthyHostCount</code>, <code>HTTPCode_LB_4XX_Count</code>, <code>HTTPCode_LB_5XX_Count</code>, <code>HTTPCode_Instance_2XX_Count</code>, <code>HTTPCode_Instance_3XX_Count</code>, <code>HTTPCode_Instance_4XX_Count</code>, <code>HTTPCode_Instance_5XX_Count</code>, <code>InstanceResponseTime</code>, <code>RejectedConnectionCount</code>, and <code>RequestCount</code>.</p> </li> <li> <p> <b>Relational databases</b>: <code>CPUUtilization</code>, <code>DatabaseConnections</code>, <code>DiskQueueDepth</code>, <code>FreeStorageSpace</code>, <code>NetworkReceiveThroughput</code>, and <code>NetworkTransmitThroughput</code>.</p> </li> </ul> <p>For more information about these metrics, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-resource-health-metrics#available-metrics">Metrics available in Lightsail</a>.</p>',
      ),
    ),
  ]),
  monitoredResourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the Lightsail resource that will be monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
      ),
    ),
  ]),
  comparisonOperator: v.intersect([
    ComparisonOperatorSchema,
    v.pipe(
      v.any(),
      v.description(
        'The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.',
      ),
    ),
  ]),
  threshold: v.intersect([
    DoubleSchema,
    v.pipe(v.any(), v.description('The value against which the specified statistic is compared.')),
  ]),
  evaluationPeriods: v.intersect([
    IntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (<code>evaluationPeriods</code>) is the N.</p> <p>If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies the rolling period of time in which data points are evaluated.</p> <p>Each evaluation period is five minutes long. For example, specify an evaluation period of 24 to evaluate a metric over a rolling period of two hours.</p> <p>You can specify a minimum valuation period of 1 (5 minutes), and a maximum evaluation period of 288 (24 hours).</p>',
      ),
    ),
  ]),
  datapointsToAlarm: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (<code>datapointsToAlarm</code>) is the M.',
        ),
      ),
    ]),
  ),
  treatMissingData: v.optional(
    v.intersect([
      TreatMissingDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Sets how this alarm will handle missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul> <p>If <code>treatMissingData</code> is not specified, the default behavior of <code>missing</code> is used.</p>',
        ),
      ),
    ]),
  ),
  contactProtocols: v.optional(
    v.intersect([
      ContactProtocolsListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The contact protocols to use for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.</p> <p>A notification is sent via the specified contact protocol if notifications are enabled for the alarm, and when the alarm is triggered.</p> <p>A notification is not sent if a contact protocol is not specified, if the specified contact protocol is not configured in the Amazon Web Services Region, or if notifications are not enabled for the alarm using the <code>notificationEnabled</code> paramater.</p> <p>Use the <code>CreateContactMethod</code> action to configure a contact protocol in an Amazon Web Services Region.</p>',
        ),
      ),
    ]),
  ),
  notificationTriggers: v.optional(
    v.intersect([
      NotificationTriggerListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The alarm states that trigger a notification.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul> <p>When you specify a notification trigger, the <code>ALARM</code> state must be specified. The <code>INSUFFICIENT_DATA</code> and <code>OK</code> states can be specified in addition to the <code>ALARM</code> state.</p> <ul> <li> <p>If you specify <code>OK</code> as an alarm trigger, a notification is sent when the alarm switches from an <code>ALARM</code> or <code>INSUFFICIENT_DATA</code> alarm state to an <code>OK</code> state. This can be thought of as an <i>all clear</i> alarm notification.</p> </li> <li> <p>If you specify <code>INSUFFICIENT_DATA</code> as the alarm trigger, a notification is sent when the alarm switches from an <code>OK</code> or <code>ALARM</code> alarm state to an <code>INSUFFICIENT_DATA</code> state.</p> </li> </ul> <p>The notification trigger defaults to <code>ALARM</code> if you don't specify this parameter.</p>",
        ),
      ),
    ]),
  ),
  notificationEnabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether the alarm is enabled.</p> <p>Notifications are enabled by default if you don't specify this parameter.</p>",
        ),
      ),
    ]),
  ),
})

export type PutAlarmRequest = v.InferOutput<typeof PutAlarmRequestSchema>

export const PutInstancePublicPortsResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type PutInstancePublicPortsResult = v.InferOutput<typeof PutInstancePublicPortsResultSchema>

export const PortInfoListSchema = v.array(PortInfoSchema)

export type PortInfoList = v.InferOutput<typeof PortInfoListSchema>

export const PutInstancePublicPortsRequestSchema = v.object({
  portInfos: v.intersect([
    PortInfoListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of objects to describe the ports to open for the specified instance.',
      ),
    ),
  ]),
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance for which to open ports.')),
  ]),
})

export type PutInstancePublicPortsRequest = v.InferOutput<
  typeof PutInstancePublicPortsRequestSchema
>

export const RebootInstanceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type RebootInstanceResult = v.InferOutput<typeof RebootInstanceResultSchema>

export const RebootInstanceRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance to reboot.')),
  ]),
})

export type RebootInstanceRequest = v.InferOutput<typeof RebootInstanceRequestSchema>

export const RebootRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type RebootRelationalDatabaseResult = v.InferOutput<
  typeof RebootRelationalDatabaseResultSchema
>

export const RebootRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database to reboot.')),
  ]),
})

export type RebootRelationalDatabaseRequest = v.InferOutput<
  typeof RebootRelationalDatabaseRequestSchema
>

export const RegisterContainerImageResultSchema = v.partial(
  v.object({
    containerImage: v.intersect([
      ContainerImageSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes a container image that is registered to a Lightsail container service',
        ),
      ),
    ]),
  }),
)

export type RegisterContainerImageResult = v.InferOutput<typeof RegisterContainerImageResultSchema>

export const ContainerLabelSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/),
  v.minCodePoints(1),
  v.maxCodePoints(53),
)

export type ContainerLabel = v.InferOutput<typeof ContainerLabelSchema>

export const RegisterContainerImageRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container service for which to register a container image.'),
    ),
  ]),
  label: v.intersect([
    ContainerLabelSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The label for the container image when it's registered to the container service.</p> <p>Use a descriptive label that you can use to track the different versions of your registered container images.</p> <p>Use the <code>GetContainerImages</code> action to return the container images registered to a Lightsail container service. The label is the <code>&lt;imagelabel&gt;</code> portion of the following image name example:</p> <ul> <li> <p> <code>:container-service-1.&lt;imagelabel&gt;.1</code> </p> </li> </ul> <p>If the name of your container service is <code>mycontainerservice</code>, and the label that you specify is <code>mystaticwebsite</code>, then the name of the registered container image will be <code>:mycontainerservice.mystaticwebsite.1</code>.</p> <p>The number at the end of these image name examples represents the version of the registered container image. If you push and register another container image to the same Lightsail container service, with the same label, then the version number for the new registered container image will be <code>2</code>. If you push and register another container image, the version number will be <code>3</code>, and so on.</p>",
      ),
    ),
  ]),
  digest: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The digest of the container image to be registered.')),
  ]),
})

export type RegisterContainerImageRequest = v.InferOutput<
  typeof RegisterContainerImageRequestSchema
>

export const ReleaseStaticIpResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type ReleaseStaticIpResult = v.InferOutput<typeof ReleaseStaticIpResultSchema>

export const ReleaseStaticIpRequestSchema = v.object({
  staticIpName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the static IP to delete.')),
  ]),
})

export type ReleaseStaticIpRequest = v.InferOutput<typeof ReleaseStaticIpRequestSchema>

export const ResetDistributionCacheResultSchema = v.partial(
  v.object({
    status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status of the reset cache request.')),
    ]),
    createTime: v.intersect([
      IsoDateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timestamp of the reset cache request (e.g., <code>1479734909.17</code>) in Unix time format.',
        ),
      ),
    ]),
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type ResetDistributionCacheResult = v.InferOutput<typeof ResetDistributionCacheResultSchema>

export const ResetDistributionCacheRequestSchema = v.partial(
  v.object({
    distributionName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the distribution for which to reset cache.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        ),
      ),
    ]),
  }),
)

export type ResetDistributionCacheRequest = v.InferOutput<
  typeof ResetDistributionCacheRequestSchema
>

export const SendContactMethodVerificationResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type SendContactMethodVerificationResult = v.InferOutput<
  typeof SendContactMethodVerificationResultSchema
>

export const ContactMethodVerificationProtocolSchema = v.literal('Email')

export type ContactMethodVerificationProtocol = v.InferOutput<
  typeof ContactMethodVerificationProtocolSchema
>

export const SendContactMethodVerificationRequestSchema = v.object({
  protocol: v.intersect([
    ContactMethodVerificationProtocolSchema,
    v.pipe(
      v.any(),
      v.description(
        'The protocol to verify, such as <code>Email</code> or <code>SMS</code> (text messaging).',
      ),
    ),
  ]),
})

export type SendContactMethodVerificationRequest = v.InferOutput<
  typeof SendContactMethodVerificationRequestSchema
>

export const SetIpAddressTypeResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type SetIpAddressTypeResult = v.InferOutput<typeof SetIpAddressTypeResultSchema>

export const SetIpAddressTypeRequestSchema = v.object({
  resourceType: v.intersect([
    ResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The resource type.</p> <p>The possible values are <code>Distribution</code>, <code>Instance</code>, and <code>LoadBalancer</code>.</p> <note> <p>Distribution-related APIs are available only in the N. Virginia (<code>us-east-1</code>) Amazon Web Services Region. Set your Amazon Web Services Region configuration to <code>us-east-1</code> to create, view, or edit distributions.</p> </note>',
      ),
    ),
  ]),
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the resource for which to set the IP address type.'),
    ),
  ]),
  ipAddressType: v.intersect([
    IpAddressTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The IP address type to set for the specified resource.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
      ),
    ),
  ]),
})

export type SetIpAddressTypeRequest = v.InferOutput<typeof SetIpAddressTypeRequestSchema>

export const SetResourceAccessForBucketResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type SetResourceAccessForBucketResult = v.InferOutput<
  typeof SetResourceAccessForBucketResultSchema
>

export const ResourceBucketAccessSchema = v.picklist(['allow', 'deny'])

export type ResourceBucketAccess = v.InferOutput<typeof ResourceBucketAccessSchema>

export const SetResourceAccessForBucketRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Lightsail instance for which to set bucket access. The instance must be in a running or stopped state.',
      ),
    ),
  ]),
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the bucket for which to set access to another Lightsail resource.',
      ),
    ),
  ]),
  access: v.intersect([
    ResourceBucketAccessSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The access setting.</p> <p>The following access settings are available:</p> <ul> <li> <p> <code>allow</code> - Allows access to the bucket and its objects.</p> </li> <li> <p> <code>deny</code> - Denies access to the bucket and its objects. Use this setting to remove access for a resource previously set to <code>allow</code>.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type SetResourceAccessForBucketRequest = v.InferOutput<
  typeof SetResourceAccessForBucketRequestSchema
>

export const StartGUISessionResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(v.any(), v.description('The available API operations.')),
    ]),
  }),
)

export type StartGUISessionResult = v.InferOutput<typeof StartGUISessionResultSchema>

export const StartGUISessionRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The resource name.')),
  ]),
})

export type StartGUISessionRequest = v.InferOutput<typeof StartGUISessionRequestSchema>

export const StartInstanceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type StartInstanceResult = v.InferOutput<typeof StartInstanceResultSchema>

export const StartInstanceRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance (a virtual private server) to start.')),
  ]),
})

export type StartInstanceRequest = v.InferOutput<typeof StartInstanceRequestSchema>

export const StartRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type StartRelationalDatabaseResult = v.InferOutput<
  typeof StartRelationalDatabaseResultSchema
>

export const StartRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database to start.')),
  ]),
})

export type StartRelationalDatabaseRequest = v.InferOutput<
  typeof StartRelationalDatabaseRequestSchema
>

export const StopGUISessionResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(v.any(), v.description('The available API operations.')),
    ]),
  }),
)

export type StopGUISessionResult = v.InferOutput<typeof StopGUISessionResultSchema>

export const StopGUISessionRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The resource name.')),
  ]),
})

export type StopGUISessionRequest = v.InferOutput<typeof StopGUISessionRequestSchema>

export const StopInstanceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type StopInstanceResult = v.InferOutput<typeof StopInstanceResultSchema>

export const StopInstanceRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the instance (a virtual private server) to stop.')),
  ]),
  force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When set to <code>True</code>, forces a Lightsail instance that is stuck in a <code>stopping</code> state to stop.</p> <important> <p>Only use the <code>force</code> parameter if your instance is stuck in the <code>stopping</code> state. In any other state, your instance should stop normally without adding this parameter to your API request.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type StopInstanceRequest = v.InferOutput<typeof StopInstanceRequestSchema>

export const StopRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type StopRelationalDatabaseResult = v.InferOutput<typeof StopRelationalDatabaseResultSchema>

export const StopRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database to stop.')),
  ]),
  relationalDatabaseSnapshotName: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of your new database snapshot to be created before stopping your database.',
        ),
      ),
    ]),
  ),
})

export type StopRelationalDatabaseRequest = v.InferOutput<
  typeof StopRelationalDatabaseRequestSchema
>

export const TagResourceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the resource to which you are adding tags.')),
  ]),
  resourceArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to which you want to add a tag.',
        ),
      ),
    ]),
  ),
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The tag key and optional value.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestAlarmResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type TestAlarmResult = v.InferOutput<typeof TestAlarmResultSchema>

export const TestAlarmRequestSchema = v.object({
  alarmName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the alarm to test.')),
  ]),
  state: v.intersect([
    AlarmStateSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The alarm state to test.</p> <p>An alarm has the following possible states that can be tested:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type TestAlarmRequest = v.InferOutput<typeof TestAlarmRequestSchema>

export const UnpeerVpcResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UnpeerVpcResult = v.InferOutput<typeof UnpeerVpcResultSchema>

export const UnpeerVpcRequestSchema = v.partial(v.object({}))

export type UnpeerVpcRequest = v.InferOutput<typeof UnpeerVpcRequestSchema>

export const UntagResourceResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  resourceName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the resource from which you are removing a tag.')),
  ]),
  resourceArn: v.optional(
    v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource from which you want to remove a tag.',
        ),
      ),
    ]),
  ),
  tagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('The tag keys to delete from the specified resource.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateBucketResultSchema = v.partial(
  v.object({
    bucket: v.intersect([
      BucketSchema,
      v.pipe(v.any(), v.description('An object that describes the bucket that is updated.')),
    ]),
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateBucketResult = v.InferOutput<typeof UpdateBucketResultSchema>

export const UpdateBucketRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the bucket to update.')),
  ]),
  accessRules: v.optional(
    v.intersect([
      AccessRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that sets the public accessibility of objects in the specified bucket.',
        ),
      ),
    ]),
  ),
  versioning: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies whether to enable or suspend versioning of objects in the bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>Enabled</code> - Enables versioning of objects in the specified bucket.</p> </li> <li> <p> <code>Suspended</code> - Suspends versioning of objects in the specified bucket. Existing object versions are retained.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  readonlyAccessAccounts: v.optional(
    v.intersect([
      PartnerIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of strings to specify the Amazon Web Services account IDs that can access the bucket.</p> <p>You can give a maximum of 10 Amazon Web Services accounts access to a bucket.</p>',
        ),
      ),
    ]),
  ),
  accessLogConfig: v.optional(
    v.intersect([
      BucketAccessLogConfigSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the access log configuration for the bucket.'),
      ),
    ]),
  ),
})

export type UpdateBucketRequest = v.InferOutput<typeof UpdateBucketRequestSchema>

export const UpdateBucketBundleResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateBucketBundleResult = v.InferOutput<typeof UpdateBucketBundleResultSchema>

export const UpdateBucketBundleRequestSchema = v.object({
  bucketName: v.intersect([
    BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the bucket for which to update the bundle.')),
  ]),
  bundleId: v.intersect([
    NonEmptyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the new bundle to apply to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p>',
      ),
    ),
  ]),
})

export type UpdateBucketBundleRequest = v.InferOutput<typeof UpdateBucketBundleRequestSchema>

export const UpdateContainerServiceResultSchema = v.partial(
  v.object({
    containerService: v.intersect([
      ContainerServiceSchema,
      v.pipe(v.any(), v.description('An object that describes a container service.')),
    ]),
  }),
)

export type UpdateContainerServiceResult = v.InferOutput<typeof UpdateContainerServiceResultSchema>

export const UpdateContainerServiceRequestSchema = v.object({
  serviceName: v.intersect([
    ContainerServiceNameSchema,
    v.pipe(v.any(), v.description('The name of the container service to update.')),
  ]),
  power: v.optional(
    v.intersect([
      ContainerServicePowerNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The power for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to view the specifications of each power option.</p>',
        ),
      ),
    ]),
  ),
  scale: v.optional(
    v.intersect([
      ContainerServiceScaleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scale for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
        ),
      ),
    ]),
  ),
  isDisabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A Boolean value to indicate whether the container service is disabled.'),
      ),
    ]),
  ),
  publicDomainNames: v.optional(
    v.intersect([
      ContainerServicePublicDomainsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        ),
      ),
    ]),
  ),
  privateRegistryAccess: v.optional(
    v.intersect([
      PrivateRegistryAccessRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateContainerServiceRequest = v.InferOutput<
  typeof UpdateContainerServiceRequestSchema
>

export const UpdateDistributionResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateDistributionResult = v.InferOutput<typeof UpdateDistributionResultSchema>

export const UpdateDistributionRequestSchema = v.object({
  distributionName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the distribution to update.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      ),
    ),
  ]),
  origin: v.optional(
    v.intersect([
      InputOriginSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
        ),
      ),
    ]),
  ),
  defaultCacheBehavior: v.optional(
    v.intersect([
      CacheBehaviorSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the default cache behavior for the distribution.'),
      ),
    ]),
  ),
  cacheBehaviorSettings: v.optional(
    v.intersect([
      CacheSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>An object that describes the cache behavior settings for the distribution.</p> <note> <p>The <code>cacheBehaviorSettings</code> specified in your <code>UpdateDistributionRequest</code> will replace your distribution's existing settings.</p> </note>",
        ),
      ),
    ]),
  ),
  cacheBehaviors: v.optional(
    v.intersect([
      CacheBehaviorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the per-path cache behavior for the distribution.',
        ),
      ),
    ]),
  ),
  isEnabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether to enable the distribution.')),
    ]),
  ),
})

export type UpdateDistributionRequest = v.InferOutput<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionBundleResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateDistributionBundleResult = v.InferOutput<
  typeof UpdateDistributionBundleResultSchema
>

export const UpdateDistributionBundleRequestSchema = v.partial(
  v.object({
    distributionName: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the distribution for which to update the bundle.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        ),
      ),
    ]),
    bundleId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The bundle ID of the new bundle to apply to your distribution.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateDistributionBundleRequest = v.InferOutput<
  typeof UpdateDistributionBundleRequestSchema
>

export const UpdateDomainEntryResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateDomainEntryResult = v.InferOutput<typeof UpdateDomainEntryResultSchema>

export const UpdateDomainEntryRequestSchema = v.object({
  domainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain recordset to update.')),
  ]),
  domainEntry: v.intersect([
    DomainEntrySchema,
    v.pipe(
      v.any(),
      v.description('An array of key-value pairs containing information about the domain entry.'),
    ),
  ]),
})

export type UpdateDomainEntryRequest = v.InferOutput<typeof UpdateDomainEntryRequestSchema>

export const UpdateInstanceMetadataOptionsResultSchema = v.partial(
  v.object({
    operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateInstanceMetadataOptionsResult = v.InferOutput<
  typeof UpdateInstanceMetadataOptionsResultSchema
>

export const UpdateInstanceMetadataOptionsRequestSchema = v.object({
  instanceName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the instance for which to update metadata parameters.'),
    ),
  ]),
  httpTokens: v.optional(
    v.intersect([
      HttpTokensSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p>',
        ),
      ),
    ]),
  ),
  httpEndpoint: v.optional(
    v.intersect([
      HttpEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not specified, the existing state is maintained.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p>',
        ),
      ),
    ]),
  ),
  httpPutResponseHopLimit: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther. If no parameter is specified, the existing state is maintained.',
        ),
      ),
    ]),
  ),
  httpProtocolIpv6: v.optional(
    v.intersect([
      HttpProtocolIpv6Schema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies only when the HTTP metadata endpoint is enabled.</p> <note> <p>This parameter is available only for instances in the Europe (Stockholm) Amazon Web Services Region (<code>eu-north-1</code>).</p> </note>',
        ),
      ),
    ]),
  ),
})

export type UpdateInstanceMetadataOptionsRequest = v.InferOutput<
  typeof UpdateInstanceMetadataOptionsRequestSchema
>

export const UpdateLoadBalancerAttributeResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateLoadBalancerAttributeResult = v.InferOutput<
  typeof UpdateLoadBalancerAttributeResultSchema
>

export const LoadBalancerAttributeNameSchema = v.picklist([
  'HealthCheckPath',
  'SessionStickinessEnabled',
  'SessionStickiness_LB_CookieDurationSeconds',
  'HttpsRedirectionEnabled',
  'TlsPolicyName',
])

export type LoadBalancerAttributeName = v.InferOutput<typeof LoadBalancerAttributeNameSchema>

export const UpdateLoadBalancerAttributeRequestSchema = v.object({
  loadBalancerName: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the load balancer that you want to modify (e.g., <code>my-load-balancer</code>.',
      ),
    ),
  ]),
  attributeName: v.intersect([
    LoadBalancerAttributeNameSchema,
    v.pipe(v.any(), v.description('The name of the attribute you want to update.')),
  ]),
  attributeValue: v.intersect([
    StringMax256Schema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The value that you want to specify for the attribute name.</p> <p>The following values are supported depending on what you specify for the <code>attributeName</code> request parameter:</p> <ul> <li> <p>If you specify <code>HealthCheckPath</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the path to ping on the target (for example, <code>/weather/us/wa/seattle</code>).</p> </li> <li> <p>If you specify <code>SessionStickinessEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate session stickiness or <code>false</code> to deactivate session stickiness.</p> </li> <li> <p>If you specify <code>SessionStickiness_LB_CookieDurationSeconds</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be an interger that represents the cookie duration in seconds.</p> </li> <li> <p>If you specify <code>HttpsRedirectionEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate HTTP to HTTPS redirection or <code>false</code> to deactivate HTTP to HTTPS redirection.</p> </li> <li> <p>If you specify <code>TlsPolicyName</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the name of the TLS policy.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type UpdateLoadBalancerAttributeRequest = v.InferOutput<
  typeof UpdateLoadBalancerAttributeRequestSchema
>

export const UpdateRelationalDatabaseResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateRelationalDatabaseResult = v.InferOutput<
  typeof UpdateRelationalDatabaseResultSchema
>

export const UpdateRelationalDatabaseRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your Lightsail database resource to update.')),
  ]),
  masterUserPassword: v.optional(
    v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>My<b>SQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        ),
      ),
    ]),
  ),
  rotateMasterUserPassword: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, the master user password is changed to a new strong password generated by Lightsail.</p> <p>Use the <code>get relational database master user password</code> operation to get the new password.</p>',
        ),
      ),
    ]),
  ),
  preferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The daily time range during which automated backups are created for your database if automated backups are enabled.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  preferredMaintenanceWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The weekly time range during which system maintenance can occur on your database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  enableBackupRetention: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, enables automated backup retention for your database.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        ),
      ),
    ]),
  ),
  disableBackupRetention: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, disables automated backup retention for your database.</p> <p>Disabling backup retention deletes all automated database backups. Before disabling this, you may want to create a snapshot of your database using the <code>create relational database snapshot</code> operation.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        ),
      ),
    ]),
  ),
  publiclyAccessible: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the accessibility options for your database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        ),
      ),
    ]),
  ),
  applyImmediately: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>When <code>true</code>, applies changes immediately. When <code>false</code>, applies changes during the preferred maintenance window. Some changes may cause an outage.</p> <p>Default: <code>false</code> </p>',
        ),
      ),
    ]),
  ),
  caCertificateIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the certificate that needs to be associated with the database.'),
      ),
    ]),
  ),
})

export type UpdateRelationalDatabaseRequest = v.InferOutput<
  typeof UpdateRelationalDatabaseRequestSchema
>

export const UpdateRelationalDatabaseParametersResultSchema = v.partial(
  v.object({
    operations: v.intersect([
      OperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateRelationalDatabaseParametersResult = v.InferOutput<
  typeof UpdateRelationalDatabaseParametersResultSchema
>

export const UpdateRelationalDatabaseParametersRequestSchema = v.object({
  relationalDatabaseName: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of your database for which to update parameters.')),
  ]),
  parameters: v.intersect([
    RelationalDatabaseParameterListSchema,
    v.pipe(v.any(), v.description('The database parameters to update.')),
  ]),
})

export type UpdateRelationalDatabaseParametersRequest = v.InferOutput<
  typeof UpdateRelationalDatabaseParametersRequestSchema
>

export const ContainerNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/),
  v.minCodePoints(1),
  v.maxCodePoints(53),
)

export type ContainerName = v.InferOutput<typeof ContainerNameSchema>

export const DomainEntryOptionsKeysSchema = v.string()

export type DomainEntryOptionsKeys = v.InferOutput<typeof DomainEntryOptionsKeysSchema>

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

export const postXAmzTargetLightsail20161128AllocateStaticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.AllocateStaticIp'),
  }),
  json: AllocateStaticIpRequestSchema,
  response: AllocateStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128AttachCertificateToDistributionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.AttachCertificateToDistribution'),
  }),
  json: AttachCertificateToDistributionRequestSchema,
  response: AttachCertificateToDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128AttachDiskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.AttachDisk'),
  }),
  json: AttachDiskRequestSchema,
  response: AttachDiskResultSchema,
})

export const postXAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.AttachInstancesToLoadBalancer'),
  }),
  json: AttachInstancesToLoadBalancerRequestSchema,
  response: AttachInstancesToLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.AttachLoadBalancerTlsCertificate'),
    }),
    json: AttachLoadBalancerTlsCertificateRequestSchema,
    response: AttachLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128AttachStaticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.AttachStaticIp'),
  }),
  json: AttachStaticIpRequestSchema,
  response: AttachStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128CloseInstancePublicPortsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CloseInstancePublicPorts'),
  }),
  json: CloseInstancePublicPortsRequestSchema,
  response: CloseInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128CopySnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CopySnapshot'),
  }),
  json: CopySnapshotRequestSchema,
  response: CopySnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateBucket'),
  }),
  json: CreateBucketRequestSchema,
  response: CreateBucketResultSchema,
})

export const postXAmzTargetLightsail20161128CreateBucketAccessKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateBucketAccessKey'),
  }),
  json: CreateBucketAccessKeyRequestSchema,
  response: CreateBucketAccessKeyResultSchema,
})

export const postXAmzTargetLightsail20161128CreateCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateCertificate'),
  }),
  json: CreateCertificateRequestSchema,
  response: CreateCertificateResultSchema,
})

export const postXAmzTargetLightsail20161128CreateCloudFormationStackHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateCloudFormationStack'),
  }),
  json: CreateCloudFormationStackRequestSchema,
  response: CreateCloudFormationStackResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContactMethodHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateContactMethod'),
  }),
  json: CreateContactMethodRequestSchema,
  response: CreateContactMethodResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContainerServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateContainerService'),
  }),
  json: CreateContainerServiceRequestSchema,
  response: CreateContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.CreateContainerServiceDeployment'),
    }),
    json: CreateContainerServiceDeploymentRequestSchema,
    response: CreateContainerServiceDeploymentResultSchema,
  },
)

export const postXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.CreateContainerServiceRegistryLogin'),
    }),
    json: CreateContainerServiceRegistryLoginRequestSchema,
    response: CreateContainerServiceRegistryLoginResultSchema,
  })

export const postXAmzTargetLightsail20161128CreateDiskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDisk'),
  }),
  json: CreateDiskRequestSchema,
  response: CreateDiskResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDiskFromSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDiskFromSnapshot'),
  }),
  json: CreateDiskFromSnapshotRequestSchema,
  response: CreateDiskFromSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDiskSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDiskSnapshot'),
  }),
  json: CreateDiskSnapshotRequestSchema,
  response: CreateDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDistributionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDistribution'),
  }),
  json: CreateDistributionRequestSchema,
  response: CreateDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDomain'),
  }),
  json: CreateDomainRequestSchema,
  response: CreateDomainResultSchema,
})

export const postXAmzTargetLightsail20161128CreateDomainEntryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateDomainEntry'),
  }),
  json: CreateDomainEntryRequestSchema,
  response: CreateDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128CreateGUISessionAccessDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateGUISessionAccessDetails'),
  }),
  json: CreateGUISessionAccessDetailsRequestSchema,
  response: CreateGUISessionAccessDetailsResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstanceSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateInstanceSnapshot'),
  }),
  json: CreateInstanceSnapshotRequestSchema,
  response: CreateInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateInstances'),
  }),
  json: CreateInstancesRequestSchema,
  response: CreateInstancesResultSchema,
})

export const postXAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateInstancesFromSnapshot'),
  }),
  json: CreateInstancesFromSnapshotRequestSchema,
  response: CreateInstancesFromSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128CreateKeyPairHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateKeyPair'),
  }),
  json: CreateKeyPairRequestSchema,
  response: CreateKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateLoadBalancer'),
  }),
  json: CreateLoadBalancerRequestSchema,
  response: CreateLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.CreateLoadBalancerTlsCertificate'),
    }),
    json: CreateLoadBalancerTlsCertificateRequestSchema,
    response: CreateLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.CreateRelationalDatabase'),
  }),
  json: CreateRelationalDatabaseRequestSchema,
  response: CreateRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'),
    }),
    json: CreateRelationalDatabaseFromSnapshotRequestSchema,
    response: CreateRelationalDatabaseFromSnapshotResultSchema,
  })

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.CreateRelationalDatabaseSnapshot'),
    }),
    json: CreateRelationalDatabaseSnapshotRequestSchema,
    response: CreateRelationalDatabaseSnapshotResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DeleteAlarmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteAlarm'),
  }),
  json: DeleteAlarmRequestSchema,
  response: DeleteAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteAutoSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteAutoSnapshot'),
  }),
  json: DeleteAutoSnapshotRequestSchema,
  response: DeleteAutoSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteBucket'),
  }),
  json: DeleteBucketRequestSchema,
  response: DeleteBucketResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteBucketAccessKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteBucketAccessKey'),
  }),
  json: DeleteBucketAccessKeyRequestSchema,
  response: DeleteBucketAccessKeyResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
  response: DeleteCertificateResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContactMethodHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteContactMethod'),
  }),
  json: DeleteContactMethodRequestSchema,
  response: DeleteContactMethodResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContainerImageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteContainerImage'),
  }),
  json: DeleteContainerImageRequestSchema,
  response: DeleteContainerImageResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteContainerServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteContainerService'),
  }),
  json: DeleteContainerServiceRequestSchema,
  response: DeleteContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDiskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteDisk'),
  }),
  json: DeleteDiskRequestSchema,
  response: DeleteDiskResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDiskSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteDiskSnapshot'),
  }),
  json: DeleteDiskSnapshotRequestSchema,
  response: DeleteDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDistributionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteDistribution'),
  }),
  json: DeleteDistributionRequestSchema,
  response: DeleteDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteDomain'),
  }),
  json: DeleteDomainRequestSchema,
  response: DeleteDomainResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteDomainEntryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteDomainEntry'),
  }),
  json: DeleteDomainEntryRequestSchema,
  response: DeleteDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteInstance'),
  }),
  json: DeleteInstanceRequestSchema,
  response: DeleteInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteInstanceSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteInstanceSnapshot'),
  }),
  json: DeleteInstanceSnapshotRequestSchema,
  response: DeleteInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteKeyPairHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteKeyPair'),
  }),
  json: DeleteKeyPairRequestSchema,
  response: DeleteKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteKnownHostKeysHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteKnownHostKeys'),
  }),
  json: DeleteKnownHostKeysRequestSchema,
  response: DeleteKnownHostKeysResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteLoadBalancer'),
  }),
  json: DeleteLoadBalancerRequestSchema,
  response: DeleteLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.DeleteLoadBalancerTlsCertificate'),
    }),
    json: DeleteLoadBalancerTlsCertificateRequestSchema,
    response: DeleteLoadBalancerTlsCertificateResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DeleteRelationalDatabase'),
  }),
  json: DeleteRelationalDatabaseRequestSchema,
  response: DeleteRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.DeleteRelationalDatabaseSnapshot'),
    }),
    json: DeleteRelationalDatabaseSnapshotRequestSchema,
    response: DeleteRelationalDatabaseSnapshotResultSchema,
  },
)

export const postXAmzTargetLightsail20161128DetachCertificateFromDistributionHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.DetachCertificateFromDistribution'),
    }),
    json: DetachCertificateFromDistributionRequestSchema,
    response: DetachCertificateFromDistributionResultSchema,
  })

export const postXAmzTargetLightsail20161128DetachDiskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DetachDisk'),
  }),
  json: DetachDiskRequestSchema,
  response: DetachDiskResultSchema,
})

export const postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DetachInstancesFromLoadBalancer'),
  }),
  json: DetachInstancesFromLoadBalancerRequestSchema,
  response: DetachInstancesFromLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128DetachStaticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DetachStaticIp'),
  }),
  json: DetachStaticIpRequestSchema,
  response: DetachStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128DisableAddOnHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DisableAddOn'),
  }),
  json: DisableAddOnRequestSchema,
  response: DisableAddOnResultSchema,
})

export const postXAmzTargetLightsail20161128DownloadDefaultKeyPairHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.DownloadDefaultKeyPair'),
  }),
  json: DownloadDefaultKeyPairRequestSchema,
  response: DownloadDefaultKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128EnableAddOnHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.EnableAddOn'),
  }),
  json: EnableAddOnRequestSchema,
  response: EnableAddOnResultSchema,
})

export const postXAmzTargetLightsail20161128ExportSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.ExportSnapshot'),
  }),
  json: ExportSnapshotRequestSchema,
  response: ExportSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetActiveNamesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetActiveNames'),
  }),
  json: GetActiveNamesRequestSchema,
  response: GetActiveNamesResultSchema,
})

export const postXAmzTargetLightsail20161128GetAlarmsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetAlarms'),
  }),
  json: GetAlarmsRequestSchema,
  response: GetAlarmsResultSchema,
})

export const postXAmzTargetLightsail20161128GetAutoSnapshotsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetAutoSnapshots'),
  }),
  json: GetAutoSnapshotsRequestSchema,
  response: GetAutoSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBlueprintsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBlueprints'),
  }),
  json: GetBlueprintsRequestSchema,
  response: GetBlueprintsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketAccessKeysHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBucketAccessKeys'),
  }),
  json: GetBucketAccessKeysRequestSchema,
  response: GetBucketAccessKeysResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketBundlesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBucketBundles'),
  }),
  json: GetBucketBundlesRequestSchema,
  response: GetBucketBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBucketMetricData'),
  }),
  json: GetBucketMetricDataRequestSchema,
  response: GetBucketMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetBucketsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBuckets'),
  }),
  json: GetBucketsRequestSchema,
  response: GetBucketsResultSchema,
})

export const postXAmzTargetLightsail20161128GetBundlesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetBundles'),
  }),
  json: GetBundlesRequestSchema,
  response: GetBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetCertificatesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetCertificates'),
  }),
  json: GetCertificatesRequestSchema,
  response: GetCertificatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetCloudFormationStackRecords'),
  }),
  json: GetCloudFormationStackRecordsRequestSchema,
  response: GetCloudFormationStackRecordsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContactMethodsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContactMethods'),
  }),
  json: GetContactMethodsRequestSchema,
  response: GetContactMethodsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerAPIMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerAPIMetadata'),
  }),
  json: GetContainerAPIMetadataRequestSchema,
  response: GetContainerAPIMetadataResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerImagesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerImages'),
  }),
  json: GetContainerImagesRequestSchema,
  response: GetContainerImagesResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerLogHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerLog'),
  }),
  json: GetContainerLogRequestSchema,
  response: GetContainerLogResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServiceDeploymentsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerServiceDeployments'),
  }),
  json: GetContainerServiceDeploymentsRequestSchema,
  response: GetContainerServiceDeploymentsResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServiceMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerServiceMetricData'),
  }),
  json: GetContainerServiceMetricDataRequestSchema,
  response: GetContainerServiceMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServicePowersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerServicePowers'),
  }),
  json: GetContainerServicePowersRequestSchema,
  response: GetContainerServicePowersResultSchema,
})

export const postXAmzTargetLightsail20161128GetContainerServicesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetContainerServices'),
  }),
  json: GetContainerServicesRequestSchema,
  response: ContainerServicesListResultSchema,
})

export const postXAmzTargetLightsail20161128GetCostEstimateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetCostEstimate'),
  }),
  json: GetCostEstimateRequestSchema,
  response: GetCostEstimateResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDisk'),
  }),
  json: GetDiskRequestSchema,
  response: GetDiskResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDiskSnapshot'),
  }),
  json: GetDiskSnapshotRequestSchema,
  response: GetDiskSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDiskSnapshots'),
  }),
  json: GetDiskSnapshotsRequestSchema,
  response: GetDiskSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetDisksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDisks'),
  }),
  json: GetDisksRequestSchema,
  response: GetDisksResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionBundlesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDistributionBundles'),
  }),
  json: GetDistributionBundlesRequestSchema,
  response: GetDistributionBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDistributionLatestCacheReset'),
  }),
  json: GetDistributionLatestCacheResetRequestSchema,
  response: GetDistributionLatestCacheResetResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDistributionMetricData'),
  }),
  json: GetDistributionMetricDataRequestSchema,
  response: GetDistributionMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetDistributionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDistributions'),
  }),
  json: GetDistributionsRequestSchema,
  response: GetDistributionsResultSchema,
})

export const postXAmzTargetLightsail20161128GetDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDomain'),
  }),
  json: GetDomainRequestSchema,
  response: GetDomainResultSchema,
})

export const postXAmzTargetLightsail20161128GetDomainsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetDomains'),
  }),
  json: GetDomainsRequestSchema,
  response: GetDomainsResultSchema,
})

export const postXAmzTargetLightsail20161128GetExportSnapshotRecordsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetExportSnapshotRecords'),
  }),
  json: GetExportSnapshotRecordsRequestSchema,
  response: GetExportSnapshotRecordsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstance'),
  }),
  json: GetInstanceRequestSchema,
  response: GetInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceAccessDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstanceAccessDetails'),
  }),
  json: GetInstanceAccessDetailsRequestSchema,
  response: GetInstanceAccessDetailsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstanceMetricData'),
  }),
  json: GetInstanceMetricDataRequestSchema,
  response: GetInstanceMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstancePortStatesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstancePortStates'),
  }),
  json: GetInstancePortStatesRequestSchema,
  response: GetInstancePortStatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstanceSnapshot'),
  }),
  json: GetInstanceSnapshotRequestSchema,
  response: GetInstanceSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstanceSnapshots'),
  }),
  json: GetInstanceSnapshotsRequestSchema,
  response: GetInstanceSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstanceStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstanceState'),
  }),
  json: GetInstanceStateRequestSchema,
  response: GetInstanceStateResultSchema,
})

export const postXAmzTargetLightsail20161128GetInstancesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetInstances'),
  }),
  json: GetInstancesRequestSchema,
  response: GetInstancesResultSchema,
})

export const postXAmzTargetLightsail20161128GetKeyPairHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetKeyPair'),
  }),
  json: GetKeyPairRequestSchema,
  response: GetKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128GetKeyPairsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetKeyPairs'),
  }),
  json: GetKeyPairsRequestSchema,
  response: GetKeyPairsResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetLoadBalancer'),
  }),
  json: GetLoadBalancerRequestSchema,
  response: GetLoadBalancerResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetLoadBalancerMetricData'),
  }),
  json: GetLoadBalancerMetricDataRequestSchema,
  response: GetLoadBalancerMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetLoadBalancerTlsCertificates'),
  }),
  json: GetLoadBalancerTlsCertificatesRequestSchema,
  response: GetLoadBalancerTlsCertificatesResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetLoadBalancerTlsPolicies'),
  }),
  json: GetLoadBalancerTlsPoliciesRequestSchema,
  response: GetLoadBalancerTlsPoliciesResultSchema,
})

export const postXAmzTargetLightsail20161128GetLoadBalancersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetLoadBalancers'),
  }),
  json: GetLoadBalancersRequestSchema,
  response: GetLoadBalancersResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetOperation'),
  }),
  json: GetOperationRequestSchema,
  response: GetOperationResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetOperations'),
  }),
  json: GetOperationsRequestSchema,
  response: GetOperationsResultSchema,
})

export const postXAmzTargetLightsail20161128GetOperationsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetOperationsForResource'),
  }),
  json: GetOperationsForResourceRequestSchema,
  response: GetOperationsForResourceResultSchema,
})

export const postXAmzTargetLightsail20161128GetRegionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRegions'),
  }),
  json: GetRegionsRequestSchema,
  response: GetRegionsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabase'),
  }),
  json: GetRelationalDatabaseRequestSchema,
  response: GetRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseBlueprints'),
  }),
  json: GetRelationalDatabaseBlueprintsRequestSchema,
  response: GetRelationalDatabaseBlueprintsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBundlesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseBundles'),
  }),
  json: GetRelationalDatabaseBundlesRequestSchema,
  response: GetRelationalDatabaseBundlesResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseEvents'),
  }),
  json: GetRelationalDatabaseEventsRequestSchema,
  response: GetRelationalDatabaseEventsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseLogEvents'),
  }),
  json: GetRelationalDatabaseLogEventsRequestSchema,
  response: GetRelationalDatabaseLogEventsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseLogStreams'),
  }),
  json: GetRelationalDatabaseLogStreamsRequestSchema,
  response: GetRelationalDatabaseLogStreamsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'),
    }),
    json: GetRelationalDatabaseMasterUserPasswordRequestSchema,
    response: GetRelationalDatabaseMasterUserPasswordResultSchema,
  })

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseMetricData'),
  }),
  json: GetRelationalDatabaseMetricDataRequestSchema,
  response: GetRelationalDatabaseMetricDataResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseParameters'),
  }),
  json: GetRelationalDatabaseParametersRequestSchema,
  response: GetRelationalDatabaseParametersResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseSnapshot'),
  }),
  json: GetRelationalDatabaseSnapshotRequestSchema,
  response: GetRelationalDatabaseSnapshotResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseSnapshots'),
  }),
  json: GetRelationalDatabaseSnapshotsRequestSchema,
  response: GetRelationalDatabaseSnapshotsResultSchema,
})

export const postXAmzTargetLightsail20161128GetRelationalDatabasesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabases'),
  }),
  json: GetRelationalDatabasesRequestSchema,
  response: GetRelationalDatabasesResultSchema,
})

export const postXAmzTargetLightsail20161128GetStaticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetStaticIp'),
  }),
  json: GetStaticIpRequestSchema,
  response: GetStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128GetStaticIpsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.GetStaticIps'),
  }),
  json: GetStaticIpsRequestSchema,
  response: GetStaticIpsResultSchema,
})

export const postXAmzTargetLightsail20161128ImportKeyPairHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.ImportKeyPair'),
  }),
  json: ImportKeyPairRequestSchema,
  response: ImportKeyPairResultSchema,
})

export const postXAmzTargetLightsail20161128IsVpcPeeredHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.IsVpcPeered'),
  }),
  json: IsVpcPeeredRequestSchema,
  response: IsVpcPeeredResultSchema,
})

export const postXAmzTargetLightsail20161128OpenInstancePublicPortsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.OpenInstancePublicPorts'),
  }),
  json: OpenInstancePublicPortsRequestSchema,
  response: OpenInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128PeerVpcHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.PeerVpc'),
  }),
  json: PeerVpcRequestSchema,
  response: PeerVpcResultSchema,
})

export const postXAmzTargetLightsail20161128PutAlarmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.PutAlarm'),
  }),
  json: PutAlarmRequestSchema,
  response: PutAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128PutInstancePublicPortsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.PutInstancePublicPorts'),
  }),
  json: PutInstancePublicPortsRequestSchema,
  response: PutInstancePublicPortsResultSchema,
})

export const postXAmzTargetLightsail20161128RebootInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.RebootInstance'),
  }),
  json: RebootInstanceRequestSchema,
  response: RebootInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128RebootRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.RebootRelationalDatabase'),
  }),
  json: RebootRelationalDatabaseRequestSchema,
  response: RebootRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128RegisterContainerImageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.RegisterContainerImage'),
  }),
  json: RegisterContainerImageRequestSchema,
  response: RegisterContainerImageResultSchema,
})

export const postXAmzTargetLightsail20161128ReleaseStaticIpHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.ReleaseStaticIp'),
  }),
  json: ReleaseStaticIpRequestSchema,
  response: ReleaseStaticIpResultSchema,
})

export const postXAmzTargetLightsail20161128ResetDistributionCacheHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.ResetDistributionCache'),
  }),
  json: ResetDistributionCacheRequestSchema,
  response: ResetDistributionCacheResultSchema,
})

export const postXAmzTargetLightsail20161128SendContactMethodVerificationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.SendContactMethodVerification'),
  }),
  json: SendContactMethodVerificationRequestSchema,
  response: SendContactMethodVerificationResultSchema,
})

export const postXAmzTargetLightsail20161128SetIpAddressTypeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.SetIpAddressType'),
  }),
  json: SetIpAddressTypeRequestSchema,
  response: SetIpAddressTypeResultSchema,
})

export const postXAmzTargetLightsail20161128SetResourceAccessForBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.SetResourceAccessForBucket'),
  }),
  json: SetResourceAccessForBucketRequestSchema,
  response: SetResourceAccessForBucketResultSchema,
})

export const postXAmzTargetLightsail20161128StartGUISessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StartGUISession'),
  }),
  json: StartGUISessionRequestSchema,
  response: StartGUISessionResultSchema,
})

export const postXAmzTargetLightsail20161128StartInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StartInstance'),
  }),
  json: StartInstanceRequestSchema,
  response: StartInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128StartRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StartRelationalDatabase'),
  }),
  json: StartRelationalDatabaseRequestSchema,
  response: StartRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128StopGUISessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StopGUISession'),
  }),
  json: StopGUISessionRequestSchema,
  response: StopGUISessionResultSchema,
})

export const postXAmzTargetLightsail20161128StopInstanceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StopInstance'),
  }),
  json: StopInstanceRequestSchema,
  response: StopInstanceResultSchema,
})

export const postXAmzTargetLightsail20161128StopRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.StopRelationalDatabase'),
  }),
  json: StopRelationalDatabaseRequestSchema,
  response: StopRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResultSchema,
})

export const postXAmzTargetLightsail20161128TestAlarmHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.TestAlarm'),
  }),
  json: TestAlarmRequestSchema,
  response: TestAlarmResultSchema,
})

export const postXAmzTargetLightsail20161128UnpeerVpcHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UnpeerVpc'),
  }),
  json: UnpeerVpcRequestSchema,
  response: UnpeerVpcResultSchema,
})

export const postXAmzTargetLightsail20161128UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateBucketHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateBucket'),
  }),
  json: UpdateBucketRequestSchema,
  response: UpdateBucketResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateBucketBundleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateBucketBundle'),
  }),
  json: UpdateBucketBundleRequestSchema,
  response: UpdateBucketBundleResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateContainerServiceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateContainerService'),
  }),
  json: UpdateContainerServiceRequestSchema,
  response: UpdateContainerServiceResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDistributionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateDistribution'),
  }),
  json: UpdateDistributionRequestSchema,
  response: UpdateDistributionResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDistributionBundleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateDistributionBundle'),
  }),
  json: UpdateDistributionBundleRequestSchema,
  response: UpdateDistributionBundleResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateDomainEntryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateDomainEntry'),
  }),
  json: UpdateDomainEntryRequestSchema,
  response: UpdateDomainEntryResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateInstanceMetadataOptions'),
  }),
  json: UpdateInstanceMetadataOptionsRequestSchema,
  response: UpdateInstanceMetadataOptionsResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateLoadBalancerAttribute'),
  }),
  json: UpdateLoadBalancerAttributeRequestSchema,
  response: UpdateLoadBalancerAttributeResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Lightsail_20161128.UpdateRelationalDatabase'),
  }),
  json: UpdateRelationalDatabaseRequestSchema,
  response: UpdateRelationalDatabaseResultSchema,
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Lightsail_20161128.UpdateRelationalDatabaseParameters'),
    }),
    json: UpdateRelationalDatabaseParametersRequestSchema,
    response: UpdateRelationalDatabaseParametersResultSchema,
  })
