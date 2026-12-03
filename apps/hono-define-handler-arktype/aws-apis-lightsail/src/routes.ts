import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ResourceNameSchema = type('string').and(/\w[\w\-]*\w/)

export type ResourceName = typeof ResourceNameSchema.infer

export const ResourceTypeSchema = type.enumerated(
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
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const IsoDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type IsoDate = typeof IsoDateSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const RegionNameSchema = type(
  "'us-east-1' | 'us-east-2' | 'us-west-1' | 'us-west-2' | 'eu-west-1' | 'eu-west-2' | 'eu-west-3' | 'eu-central-1' | 'ca-central-1' | 'ap-south-1' | 'ap-southeast-1' | 'ap-southeast-2' | 'ap-northeast-1' | 'ap-northeast-2' | 'eu-north-1'",
)

export type RegionName = typeof RegionNameSchema.infer

export const ResourceLocationSchema = type({
  'availabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone. Follows the format <code>us-east-2a</code> (case-sensitive).',
    ),
  ),
  'regionName?': type(RegionNameSchema).and(
    type('unknown').describe('The Amazon Web Services Region name.'),
  ),
}).describe('Describes the resource location.')

export type ResourceLocation = typeof ResourceLocationSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const OperationTypeSchema = type.enumerated(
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
)

export type OperationType = typeof OperationTypeSchema.infer

export const OperationStatusSchema = type(
  "'NotStarted' | 'Started' | 'Failed' | 'Completed' | 'Succeeded'",
)

export type OperationStatus = typeof OperationStatusSchema.infer

export const OperationSchema = type({
  'id?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the operation.')),
  'resourceName?': type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The resource type. ')),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the operation was initialized (e.g., <code>1479816991.349</code>).',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe('The Amazon Web Services Region and Availability Zone.'),
  ),
  'isTerminal?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the operation is terminal.'),
  ),
  'operationDetails?': type(StringSchema).and(
    type('unknown').describe('Details about the operation (e.g., <code>Debian-1GB-Ohio-1</code>).'),
  ),
  'operationType?': type(OperationTypeSchema).and(
    type('unknown').describe('The type of operation. '),
  ),
  'status?': type(OperationStatusSchema).and(
    type('unknown').describe('The status of the operation. '),
  ),
  'statusChangedAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the status was changed (e.g., <code>1479816991.349</code>).',
    ),
  ),
  'errorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'errorDetails?': type(StringSchema).and(type('unknown').describe('The error details.')),
}).describe('Describes the API operation.')

export type Operation = typeof OperationSchema.infer

export const OperationListSchema = type(OperationSchema).array()

export type OperationList = typeof OperationListSchema.infer

export const AllocateStaticIpResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type AllocateStaticIpResult = typeof AllocateStaticIpResultSchema.infer

export const AllocateStaticIpRequestSchema = type({
  staticIpName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the static IP address.'),
  ),
})

export type AllocateStaticIpRequest = typeof AllocateStaticIpRequestSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceException = typeof ServiceExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const OperationFailureExceptionSchema = type('unknown')

export type OperationFailureException = typeof OperationFailureExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const AccountSetupInProgressExceptionSchema = type('unknown')

export type AccountSetupInProgressException = typeof AccountSetupInProgressExceptionSchema.infer

export const UnauthenticatedExceptionSchema = type('unknown')

export type UnauthenticatedException = typeof UnauthenticatedExceptionSchema.infer

export const AttachCertificateToDistributionResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type AttachCertificateToDistributionResult =
  typeof AttachCertificateToDistributionResultSchema.infer

export const AttachCertificateToDistributionRequestSchema = type({
  distributionName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution that the certificate will be attached to.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
  certificateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the certificate to attach to a distribution.</p> <p>Only certificates with a status of <code>ISSUED</code> can be attached to a distribution.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p> <note> <p>This is the name of the certificate resource type and is used only to reference the certificate in other API actions. It can be different than the domain name of the certificate. For example, your certificate name might be <code>WordPress-Blog-Certificate</code> and the domain name of the certificate might be <code>example.com</code>.</p> </note>',
    ),
  ),
})

export type AttachCertificateToDistributionRequest =
  typeof AttachCertificateToDistributionRequestSchema.infer

export const AttachDiskResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type AttachDiskResult = typeof AttachDiskResultSchema.infer

export const AttachDiskRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe('The unique Lightsail disk name (e.g., <code>my-disk</code>).'),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the Lightsail instance where you want to utilize the storage disk.',
    ),
  ),
  diskPath: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The disk path to expose to the instance (e.g., <code>/dev/xvdf</code>).',
    ),
  ),
  'autoMounting?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value used to determine the automatic mounting of a storage volume to a virtual computer. The default value is <code>False</code>.</p> <important> <p>This value only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
})

export type AttachDiskRequest = typeof AttachDiskRequestSchema.infer

export const AttachInstancesToLoadBalancerResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type AttachInstancesToLoadBalancerResult =
  typeof AttachInstancesToLoadBalancerResultSchema.infer

export const ResourceNameListSchema = type(ResourceNameSchema).array()

export type ResourceNameList = typeof ResourceNameListSchema.infer

export const AttachInstancesToLoadBalancerRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  instanceNames: type(ResourceNameListSchema).and(
    type('unknown').describe(
      '<p>An array of strings representing the instance name(s) you want to attach to your load balancer.</p> <p>An instance must be <code>running</code> before you can attach it to your load balancer.</p> <p>There are no additional limits on the number of instances you can attach to your load balancer, aside from the limit of Lightsail instances you can create in your account (20).</p>',
    ),
  ),
})

export type AttachInstancesToLoadBalancerRequest =
  typeof AttachInstancesToLoadBalancerRequestSchema.infer

export const AttachLoadBalancerTlsCertificateResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      "<p>An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.</p> <p>These SSL/TLS certificates are only usable by Lightsail load balancers. You can't get the certificate and use it for another purpose.</p>",
    ),
  ),
})

export type AttachLoadBalancerTlsCertificateResult =
  typeof AttachLoadBalancerTlsCertificateResultSchema.infer

export const AttachLoadBalancerTlsCertificateRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the load balancer to which you want to associate the SSL/TLS certificate.',
    ),
  ),
  certificateName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your SSL/TLS certificate.'),
  ),
})

export type AttachLoadBalancerTlsCertificateRequest =
  typeof AttachLoadBalancerTlsCertificateRequestSchema.infer

export const AttachStaticIpResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type AttachStaticIpResult = typeof AttachStaticIpResultSchema.infer

export const AttachStaticIpRequestSchema = type({
  staticIpName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the static IP.'),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The instance name to which you want to attach the static IP address.',
    ),
  ),
})

export type AttachStaticIpRequest = typeof AttachStaticIpRequestSchema.infer

export const CloseInstancePublicPortsResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CloseInstancePublicPortsResult = typeof CloseInstancePublicPortsResultSchema.infer

export const PortSchema = type('number.integer >= -1 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const NetworkProtocolSchema = type("'tcp' | 'all' | 'udp' | 'icmp'")

export type NetworkProtocol = typeof NetworkProtocolSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const PortInfoSchema = type({
  'fromPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'toPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'protocol?': type(NetworkProtocolSchema).and(
    type('unknown').describe(
      '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
    ),
  ),
  'cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>Examples:</p> <ul> <li> <p>To allow the IP address <code>192.0.2.44</code>, specify <code>192.0.2.44</code> or <code>192.0.2.44/32</code>. </p> </li> <li> <p>To allow the IP addresses <code>192.0.2.0</code> to <code>192.0.2.255</code>, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'ipv6Cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'cidrListAliases?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
    ),
  ),
}).describe(
  'Describes ports to open on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
)

export type PortInfo = typeof PortInfoSchema.infer

export const CloseInstancePublicPortsRequestSchema = type({
  portInfo: type(PortInfoSchema).and(
    type('unknown').describe(
      'An object to describe the ports to close for the specified instance.',
    ),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which to close ports.'),
  ),
})

export type CloseInstancePublicPortsRequest = typeof CloseInstancePublicPortsRequestSchema.infer

export const CopySnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CopySnapshotResult = typeof CopySnapshotResultSchema.infer

export const CopySnapshotRequestSchema = type({
  'sourceSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the source manual snapshot to copy.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying a manual snapshot as another manual snapshot.</p> </li> </ul>',
    ),
  ),
  'sourceResourceName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the source instance or disk from which the source automatic snapshot was created.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'restoreDate?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The date of the source automatic snapshot to copy. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'useLatestRestorableAutoSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value to indicate whether to use the latest available automatic snapshot of the specified source instance or disk.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  targetSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the new manual snapshot to be created as a copy.'),
  ),
  sourceRegion: type(RegionNameSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the source manual or automatic snapshot is located.',
    ),
  ),
})

export type CopySnapshotRequest = typeof CopySnapshotRequestSchema.infer

export const AccessTypeSchema = type("'public' | 'private'")

export type AccessType = typeof AccessTypeSchema.infer

export const AccessRulesSchema = type({
  'getObject?': type(AccessTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the anonymous access to all objects in a bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>public</code> - Sets all objects in the bucket to public (read-only), making them readable by anyone in the world.</p> <p>If the <code>getObject</code> value is set to <code>public</code>, then all objects in the bucket default to public regardless of the <code>allowPublicOverrides</code> value.</p> </li> <li> <p> <code>private</code> - Sets all objects in the bucket to private, making them readable only by you or anyone you give access to.</p> <p>If the <code>getObject</code> value is set to <code>private</code>, and the <code>allowPublicOverrides</code> value is set to <code>true</code>, then all objects in the bucket default to private unless they are configured with a <code>public-read</code> ACL. Individual objects with a <code>public-read</code> ACL are readable by anyone in the world.</p> </li> </ul>',
    ),
  ),
  'allowPublicOverrides?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the <code>getObject</code> option that is currently specified.</p> <p>When this is true, you can use the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html">PutObjectAcl</a> Amazon S3 API action to set individual objects to public (read-only) using the <code>public-read</code> ACL, or to private using the <code>private</code> ACL.</p>',
    ),
  ),
}).describe(
  '<p>Describes the anonymous access permissions for an Amazon Lightsail bucket and its objects.</p> <p>For more information about bucket access permissions, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-understanding-bucket-permissions">Understanding bucket permissions in Amazon Lightsail</a> in the </p> <p> <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type AccessRules = typeof AccessRulesSchema.infer

export const BucketNameSchema = type('string')
  .and(/^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 54 || ctx.mustBe('at most 54 characters'))

export type BucketName = typeof BucketNameSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'key?': type(TagKeySchema).and(
    type('unknown').describe(
      '<p>The key of the tag.</p> <p>Constraints: Tag keys accept a maximum of 128 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
    ),
  ),
  'value?': type(TagValueSchema).and(
    type('unknown').describe(
      '<p>The value of the tag.</p> <p>Constraints: Tag values accept a maximum of 256 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
    ),
  ),
}).describe(
  '<p>Describes a tag key and optional value assigned to an Amazon Lightsail resource.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const PartnerIdListSchema = type(type(NonEmptyStringSchema).array()).and(
  type('unknown[] <= 10'),
)

export type PartnerIdList = typeof PartnerIdListSchema.infer

export const ResourceReceivingAccessSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the Lightsail instance.'),
  ),
  'resourceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Lightsail resource type (for example, <code>Instance</code>).'),
  ),
}).describe('Describes an Amazon Lightsail instance that has access to a Lightsail bucket.')

export type ResourceReceivingAccess = typeof ResourceReceivingAccessSchema.infer

export const AccessReceiverListSchema = type(ResourceReceivingAccessSchema).array()

export type AccessReceiverList = typeof AccessReceiverListSchema.infer

export const BucketStateSchema = type({
  'code?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The state code of the bucket.</p> <p>The following codes are possible:</p> <ul> <li> <p> <code>OK</code> - The bucket is in a running state.</p> </li> <li> <p> <code>Unknown</code> - Creation of the bucket might have timed-out. You might want to delete the bucket and create a new one.</p> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('A message that describes the state of the bucket.'),
  ),
}).describe('Describes the state of an Amazon Lightsail bucket.')

export type BucketState = typeof BucketStateSchema.infer

export const BucketAccessLogPrefixSchema = type('string')
  .and(/^[\w\/!.*')(-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type BucketAccessLogPrefix = typeof BucketAccessLogPrefixSchema.infer

export const BucketAccessLogConfigSchema = type({
  enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether bucket access logging is enabled for the bucket.',
    ),
  ),
  'destination?': type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket where the access logs are saved. The destination can be a Lightsail bucket in the same account, and in the same Amazon Web Services Region as the source bucket.</p> <note> <p>This parameter is required when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
    ),
  ),
  'prefix?': type(BucketAccessLogPrefixSchema).and(
    type('unknown').describe(
      '<p>The optional object prefix for the bucket access log.</p> <p>The prefix is an optional addition to the object key that organizes your access log files in the destination bucket. For example, if you specify a <code>logs/</code> prefix, then each log object will begin with the <code>logs/</code> prefix in its key (for example, <code>logs/2021-11-01-21-32-16-E568B2907131C0C0</code>).</p> <note> <p>This parameter can be optionally specified when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
    ),
  ),
}).describe(
  '<p>Describes the access log configuration for a bucket in the Amazon Lightsail object storage service.</p> <p>For more information about bucket access logs, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-bucket-access-logs">Logging bucket requests using access logging in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type BucketAccessLogConfig = typeof BucketAccessLogConfigSchema.infer

export const BucketSchema = type({
  'resourceType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Lightsail resource type of the bucket (for example, <code>Bucket</code>).',
    ),
  ),
  'accessRules?': type(AccessRulesSchema).and(
    type('unknown').describe('An object that describes the access rules of the bucket.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the bucket.'),
  ),
  'bundleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID of the bundle currently applied to the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle of a bucket.</p>',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the distribution was created.'),
  ),
  'url?': type(NonEmptyStringSchema).and(type('unknown').describe('The URL of the bucket.')),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'An object that describes the location of the bucket, such as the Amazon Web Services Region and Availability Zone.',
    ),
  ),
  'name?': type(BucketNameSchema).and(type('unknown').describe('The name of the bucket.')),
  'supportCode?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The support code for a bucket. Include this code in your email to support when you have questions about a Lightsail bucket. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the bucket. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en/articles/amazon-lightsail-tags">Tags in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.',
    ),
  ),
  'objectVersioning?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Indicates whether object versioning is enabled for the bucket.</p> <p>The following options can be configured:</p> <ul> <li> <p> <code>Enabled</code> - Object versioning is enabled.</p> </li> <li> <p> <code>Suspended</code> - Object versioning was previously enabled but is currently suspended. Existing object versions are retained.</p> </li> <li> <p> <code>NeverEnabled</code> - Object versioning has never been enabled.</p> </li> </ul>',
    ),
  ),
  'ableToUpdateBundle?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle.</p> <p>You can update a bucket\'s bundle only one time within a monthly Amazon Web Services billing cycle.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change a bucket\'s bundle.</p>',
    ),
  ),
  'readonlyAccessAccounts?': type(PartnerIdListSchema).and(
    type('unknown').describe(
      'An array of strings that specify the Amazon Web Services account IDs that have read-only access to the bucket.',
    ),
  ),
  'resourcesReceivingAccess?': type(AccessReceiverListSchema).and(
    type('unknown').describe(
      '<p>An array of objects that describe Lightsail instances that have access to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action to update the instances that have access to a bucket.</p>',
    ),
  ),
  'state?': type(BucketStateSchema).and(
    type('unknown').describe('An object that describes the state of the bucket.'),
  ),
  'accessLogConfig?': type(BucketAccessLogConfigSchema).and(
    type('unknown').describe(
      'An object that describes the access log configuration for the bucket.',
    ),
  ),
}).describe('Describes an Amazon Lightsail bucket.')

export type Bucket = typeof BucketSchema.infer

export const CreateBucketResultSchema = type({
  'bucket?': type(BucketSchema).and(
    type('unknown').describe('An object that describes the bucket that is created.'),
  ),
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateBucketResult = typeof CreateBucketResultSchema.infer

export const CreateBucketRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name for the bucket.</p> <p>For more information about bucket names, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/bucket-naming-rules-in-amazon-lightsail">Bucket naming rules in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
  bundleId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID of the bundle to use for the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle after the bucket is created.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>The tag keys and optional values to add to the bucket during creation.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_TagResource.html">TagResource</a> action to tag the bucket after it\'s created.</p>',
    ),
  ),
  'enableObjectVersioning?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value that indicates whether to enable versioning of objects in the bucket.</p> <p>For more information about versioning, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-managing-bucket-object-versioning">Enabling and suspending object versioning in a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateBucketRequest = typeof CreateBucketRequestSchema.infer

export const IAMAccessKeyIdSchema = type('string')
  .and(/^[A-Z0-9]{20}$/)
  .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))

export type IAMAccessKeyId = typeof IAMAccessKeyIdSchema.infer

export const StatusTypeSchema = type("'Active' | 'Inactive'")

export type StatusType = typeof StatusTypeSchema.infer

export const AccessKeyLastUsedSchema = type({
  'lastUsedDate?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The date and time when the access key was most recently used.</p> <p>This value is null if the access key has not been used.</p>',
    ),
  ),
  'region?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Region where this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
    ),
  ),
  'serviceName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the Amazon Web Services service with which this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
    ),
  ),
}).describe(
  '<p>Describes the last time an access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action.</p> </note>',
)

export type AccessKeyLastUsed = typeof AccessKeyLastUsedSchema.infer

export const AccessKeySchema = type({
  'accessKeyId?': type(IAMAccessKeyIdSchema).and(
    type('unknown').describe('The ID of the access key.'),
  ),
  'secretAccessKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The secret access key used to sign requests.</p> <p>You should store the secret access key in a safe location. We recommend that you delete the access key if the secret access key is compromised.</p>',
    ),
  ),
  'status?': type(StatusTypeSchema).and(
    type('unknown').describe(
      '<p>The status of the access key.</p> <p>A status of <code>Active</code> means that the key is valid, while <code>Inactive</code> means it is not.</p>',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the access key was created.'),
  ),
  'lastUsed?': type(AccessKeyLastUsedSchema).and(
    type('unknown').describe(
      '<p>An object that describes the last time the access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If the access key has not been used, the <code>region</code> and <code>serviceName</code> values are <code>N/A</code>, and the <code>lastUsedDate</code> value is null.</p> </note>',
    ),
  ),
}).describe(
  '<p>Describes an access key for an Amazon Lightsail bucket.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action to create an access key for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
)

export type AccessKey = typeof AccessKeySchema.infer

export const CreateBucketAccessKeyResultSchema = type({
  'accessKey?': type(AccessKeySchema).and(
    type('unknown').describe('An object that describes the access key that is created.'),
  ),
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateBucketAccessKeyResult = typeof CreateBucketAccessKeyResultSchema.infer

export const CreateBucketAccessKeyRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      'The name of the bucket that the new access key will belong to, and grant access to.',
    ),
  ),
})

export type CreateBucketAccessKeyRequest = typeof CreateBucketAccessKeyRequestSchema.infer

export const CertificateNameSchema = type('string')

export type CertificateName = typeof CertificateNameSchema.infer

export const DomainNameSchema = type('string')

export type DomainName = typeof DomainNameSchema.infer

export const CertificateStatusSchema = type(
  "'PENDING_VALIDATION' | 'ISSUED' | 'INACTIVE' | 'EXPIRED' | 'VALIDATION_TIMED_OUT' | 'REVOKED' | 'FAILED'",
)

export type CertificateStatus = typeof CertificateStatusSchema.infer

export const SerialNumberSchema = type('string')

export type SerialNumber = typeof SerialNumberSchema.infer

export const SubjectAlternativeNameListSchema = type(DomainNameSchema).array()

export type SubjectAlternativeNameList = typeof SubjectAlternativeNameListSchema.infer

export const ResourceRecordSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the record.')),
  'type?': type(StringSchema).and(type('unknown').describe('The DNS record type.')),
  'value?': type(StringSchema).and(type('unknown').describe('The value for the DNS record.')),
}).describe(
  "Describes the domain name system (DNS) records to add to your domain's DNS to validate it for an Amazon Lightsail certificate.",
)

export type ResourceRecord = typeof ResourceRecordSchema.infer

export const DnsRecordCreationStateCodeSchema = type("'SUCCEEDED' | 'STARTED' | 'FAILED'")

export type DnsRecordCreationStateCode = typeof DnsRecordCreationStateCodeSchema.infer

export const DnsRecordCreationStateSchema = type({
  'code?': type(DnsRecordCreationStateCodeSchema).and(
    type('unknown').describe(
      '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added to the domain.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation records failed to be added to the domain.</p> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message that describes the reason for the status code.'),
  ),
}).describe(
  '<p>Describes the creation state of the canonical name (CNAME) records that are automatically added by Amazon Lightsail to the DNS of a domain to validate domain ownership for an SSL/TLS certificate.</p> <p>When you create an SSL/TLS certificate for a Lightsail resource, you must add a set of CNAME records to the DNS of the domains for the certificate to validate that you own the domains. Lightsail can automatically add the CNAME records to the DNS of the domain if the DNS zone for the domain exists within your Lightsail account. If automatic record addition fails, or if you manage the DNS of your domain using a third-party service, then you must manually add the CNAME records to the DNS of your domain. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/verify-tls-ssl-certificate-using-dns-cname-https">Verify an SSL/TLS certificate in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type DnsRecordCreationState = typeof DnsRecordCreationStateSchema.infer

export const CertificateDomainValidationStatusSchema = type(
  "'PENDING_VALIDATION' | 'FAILED' | 'SUCCESS'",
)

export type CertificateDomainValidationStatus = typeof CertificateDomainValidationStatusSchema.infer

export const DomainValidationRecordSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name of the certificate validation record. For example, <code>example.com</code> or <code>www.example.com</code>.',
    ),
  ),
  'resourceRecord?': type(ResourceRecordSchema).and(
    type('unknown').describe(
      "An object that describes the DNS records to add to your domain's DNS to validate it for the certificate.",
    ),
  ),
  'dnsRecordCreationState?': type(DnsRecordCreationStateSchema).and(
    type('unknown').describe(
      'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
    ),
  ),
  'validationStatus?': type(CertificateDomainValidationStatusSchema).and(
    type('unknown').describe('The validation status of the record.'),
  ),
}).describe(
  'Describes the domain name system (DNS) records that you must add to the DNS of your registered domain to validate ownership for an Amazon Lightsail SSL/TLS certificate.',
)

export type DomainValidationRecord = typeof DomainValidationRecordSchema.infer

export const DomainValidationRecordListSchema = type(DomainValidationRecordSchema).array()

export type DomainValidationRecordList = typeof DomainValidationRecordListSchema.infer

export const RequestFailureReasonSchema = type('string')

export type RequestFailureReason = typeof RequestFailureReasonSchema.infer

export const InUseResourceCountSchema = type('number.integer')

export type InUseResourceCount = typeof InUseResourceCountSchema.infer

export const KeyAlgorithmSchema = type('string')

export type KeyAlgorithm = typeof KeyAlgorithmSchema.infer

export const IssuerCASchema = type('string')

export type IssuerCA = typeof IssuerCASchema.infer

export const EligibleToRenewSchema = type('string')

export type EligibleToRenew = typeof EligibleToRenewSchema.infer

export const RenewalStatusSchema = type(
  "'PendingAutoRenewal' | 'PendingValidation' | 'Success' | 'Failed'",
)

export type RenewalStatus = typeof RenewalStatusSchema.infer

export const RenewalStatusReasonSchema = type('string')

export type RenewalStatusReason = typeof RenewalStatusReasonSchema.infer

export const RenewalSummarySchema = type({
  'domainValidationRecords?': type(DomainValidationRecordListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the domain validation records of the certificate.',
    ),
  ),
  'renewalStatus?': type(RenewalStatusSchema).and(
    type('unknown').describe(
      "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
    ),
  ),
  'renewalStatusReason?': type(RenewalStatusReasonSchema).and(
    type('unknown').describe('The reason for the renewal status of the certificate.'),
  ),
  'updatedAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the certificate was last updated.'),
  ),
}).describe('Describes the status of a SSL/TLS certificate renewal managed by Amazon Lightsail.')

export type RenewalSummary = typeof RenewalSummarySchema.infer

export const RevocationReasonSchema = type('string')

export type RevocationReason = typeof RevocationReasonSchema.infer

export const CertificateSchema = type({
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
  ),
  'name?': type(CertificateNameSchema).and(
    type('unknown').describe('The name of the certificate (e.g., <code>my-certificate</code>).'),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The domain name of the certificate.'),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe('The validation status of the certificate.'),
  ),
  'serialNumber?': type(SerialNumberSchema).and(
    type('unknown').describe('The serial number of the certificate.'),
  ),
  'subjectAlternativeNames?': type(SubjectAlternativeNameListSchema).and(
    type('unknown').describe(
      'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) of the certificate.',
    ),
  ),
  'domainValidationRecords?': type(DomainValidationRecordListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the domain validation records of the certificate.',
    ),
  ),
  'requestFailureReason?': type(RequestFailureReasonSchema).and(
    type('unknown').describe(
      '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> to contact Amazon Web Services Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
    ),
  ),
  'inUseResourceCount?': type(InUseResourceCountSchema).and(
    type('unknown').describe(
      'The number of Lightsail resources that the certificate is attached to.',
    ),
  ),
  'keyAlgorithm?': type(KeyAlgorithmSchema).and(
    type('unknown').describe(
      'The algorithm used to generate the key pair (the public and private key) of the certificate.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the certificate was created.'),
  ),
  'issuedAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the certificate was issued.'),
  ),
  'issuerCA?': type(IssuerCASchema).and(
    type('unknown').describe('The certificate authority that issued the certificate.'),
  ),
  'notBefore?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the certificate is first valid.'),
  ),
  'notAfter?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the certificate expires.'),
  ),
  'eligibleToRenew?': type(EligibleToRenewSchema).and(
    type('unknown').describe('The renewal eligibility of the certificate.'),
  ),
  'renewalSummary?': type(RenewalSummarySchema).and(
    type('unknown').describe(
      'An object that describes the status of the certificate renewal managed by Lightsail.',
    ),
  ),
  'revokedAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
    ),
  ),
  'revocationReason?': type(RevocationReasonSchema).and(
    type('unknown').describe(
      'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail certificate. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
}).describe(
  '<p>Describes the full details of an Amazon Lightsail SSL/TLS certificate.</p> <note> <p>To get a summary of a certificate, use the <code>GetCertificates</code> action and ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
)

export type Certificate = typeof CertificateSchema.infer

export const CertificateSummarySchema = type({
  'certificateArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
  ),
  'certificateName?': type(CertificateNameSchema).and(
    type('unknown').describe('The name of the certificate.'),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The domain name of the certificate.'),
  ),
  'certificateDetail?': type(CertificateSchema).and(
    type('unknown').describe('An object that describes a certificate in detail.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
}).describe('Describes an Amazon Lightsail SSL/TLS certificate.')

export type CertificateSummary = typeof CertificateSummarySchema.infer

export const CreateCertificateResultSchema = type({
  'certificate?': type(CertificateSummarySchema).and(
    type('unknown').describe('An object that describes the certificate created.'),
  ),
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateCertificateResult = typeof CreateCertificateResultSchema.infer

export const CreateCertificateRequestSchema = type({
  certificateName: type(CertificateNameSchema).and(
    type('unknown').describe('The name for the certificate.'),
  ),
  domainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name (e.g., <code>example.com</code>) for the certificate.',
    ),
  ),
  'subjectAlternativeNames?': type(SubjectAlternativeNameListSchema).and(
    type('unknown').describe(
      '<p>An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.</p> <p>You can specify a maximum of nine alternate domains (in addition to the primary domain name).</p> <p>Wildcard domain entries (e.g., <code>*.example.com</code>) are not supported.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the certificate during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateCertificateRequest = typeof CreateCertificateRequestSchema.infer

export const CreateCloudFormationStackResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateCloudFormationStackResult = typeof CreateCloudFormationStackResultSchema.infer

export const PortInfoSourceTypeSchema = type("'DEFAULT' | 'INSTANCE' | 'NONE' | 'CLOSED'")

export type PortInfoSourceType = typeof PortInfoSourceTypeSchema.infer

export const InstanceEntrySchema = type({
  sourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the export snapshot record, which contains the exported Lightsail instance snapshot that will be used as the source of the new Amazon EC2 instance.</p> <p>Use the <code>get export snapshot records</code> operation to get a list of export snapshot records that you can use to create a CloudFormation stack.</p>',
    ),
  ),
  instanceType: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The instance type (e.g., <code>t2.micro</code>) to use for the new Amazon EC2 instance.',
    ),
  ),
  portInfoSource: type(PortInfoSourceTypeSchema).and(
    type('unknown').describe(
      '<p>The port configuration to use for the new Amazon EC2 instance.</p> <p>The following configuration options are available:</p> <ul> <li> <p> <code>DEFAULT</code> - Use the default firewall settings from the Lightsail instance blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>INSTANCE</code> - Use the configured firewall settings from the source Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will be configured to match the configuration of the source Lightsail instance. For example, if the source instance is configured for dual-stack (IPv4 and IPv6), then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2. If the source instance is configured for IPv4 only, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>NONE</code> - Use the default Amazon EC2 security group. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>CLOSED</code> - All ports closed. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> </ul> <note> <p>If you configured <code>lightsail-connect</code> as a <code>cidrListAliases</code> on your instance, or if you chose to allow the Lightsail browser-based SSH or RDP clients to connect to your instance, that configuration is not carried over to your new Amazon EC2 instance.</p> </note>',
    ),
  ),
  'userData?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>.</p> </note>',
    ),
  ),
  availabilityZone: type(StringSchema).and(
    type('unknown').describe('The Availability Zone for the new Amazon EC2 instance.'),
  ),
}).describe(
  'Describes the Amazon Elastic Compute Cloud instance and related resources to be created using the <code>create cloud formation stack</code> operation.',
)

export type InstanceEntry = typeof InstanceEntrySchema.infer

export const InstanceEntryListSchema = type(InstanceEntrySchema).array()

export type InstanceEntryList = typeof InstanceEntryListSchema.infer

export const CreateCloudFormationStackRequestSchema = type({
  instances: type(InstanceEntryListSchema).and(
    type('unknown').describe(
      'An array of parameters that will be used to create the new Amazon EC2 instance. You can only pass one instance entry at a time in this array. You will get an invalid parameter error if you pass more than one instance entry in this array.',
    ),
  ),
})

export type CreateCloudFormationStackRequest = typeof CreateCloudFormationStackRequestSchema.infer

export const CreateContactMethodResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateContactMethodResult = typeof CreateContactMethodResultSchema.infer

export const ContactProtocolSchema = type("'Email' | 'SMS'")

export type ContactProtocol = typeof ContactProtocolSchema.infer

export const StringMax256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringMax256 = typeof StringMax256Schema.infer

export const CreateContactMethodRequestSchema = type({
  protocol: type(ContactProtocolSchema).and(
    type('unknown').describe(
      '<p>The protocol of the contact method, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <p>The <code>SMS</code> protocol is supported only in the following Amazon Web Services Regions.</p> <ul> <li> <p>US East (N. Virginia) (<code>us-east-1</code>)</p> </li> <li> <p>US West (Oregon) (<code>us-west-2</code>)</p> </li> <li> <p>Europe (Ireland) (<code>eu-west-1</code>)</p> </li> <li> <p>Asia Pacific (Tokyo) (<code>ap-northeast-1</code>)</p> </li> <li> <p>Asia Pacific (Singapore) (<code>ap-southeast-1</code>)</p> </li> <li> <p>Asia Pacific (Sydney) (<code>ap-southeast-2</code>)</p> </li> </ul> <p>For a list of countries/regions where SMS text messages can be sent, and the latest Amazon Web Services Regions where SMS text messaging is supported, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-supported-regions-countries.html">Supported Regions and Countries</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>For more information about notifications in Amazon Lightsail, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
    ),
  ),
  contactEndpoint: type(StringMax256Schema).and(
    type('unknown').describe(
      '<p>The destination of the contact method, such as an email address or a mobile phone number.</p> <p>Use the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone number structure used for international telecommunication. Phone numbers that follow this format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and the country code. For example, a U.S. phone number in E.164 format would be specified as +1XXX5550100. For more information, see <a href="https://en.wikipedia.org/wiki/E.164">E.164</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
})

export type CreateContactMethodRequest = typeof CreateContactMethodRequestSchema.infer

export const ContainerServiceNameSchema = type('string')
  .and(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ContainerServiceName = typeof ContainerServiceNameSchema.infer

export const ContainerServicePowerNameSchema = type(
  "'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xlarge'",
)

export type ContainerServicePowerName = typeof ContainerServicePowerNameSchema.infer

export const ContainerServiceStateSchema = type(
  "'PENDING' | 'READY' | 'RUNNING' | 'UPDATING' | 'DELETING' | 'DISABLED' | 'DEPLOYING'",
)

export type ContainerServiceState = typeof ContainerServiceStateSchema.infer

export const ContainerServiceStateDetailCodeSchema = type(
  "'CREATING_SYSTEM_RESOURCES' | 'CREATING_NETWORK_INFRASTRUCTURE' | 'PROVISIONING_CERTIFICATE' | 'PROVISIONING_SERVICE' | 'CREATING_DEPLOYMENT' | 'EVALUATING_HEALTH_CHECK' | 'ACTIVATING_DEPLOYMENT' | 'CERTIFICATE_LIMIT_EXCEEDED' | 'UNKNOWN_ERROR'",
)

export type ContainerServiceStateDetailCode = typeof ContainerServiceStateDetailCodeSchema.infer

export const ContainerServiceStateDetailSchema = type({
  'code?': type(ContainerServiceStateDetailCodeSchema).and(
    type('unknown').describe(
      '<p>The state code of the container service.</p> <p>The following state codes are possible:</p> <ul> <li> <p>The following state codes are possible if your container service is in a <code>DEPLOYING</code> or <code>UPDATING</code> state:</p> <ul> <li> <p> <code>CREATING_SYSTEM_RESOURCES</code> - The system resources for your container service are being created.</p> </li> <li> <p> <code>CREATING_NETWORK_INFRASTRUCTURE</code> - The network infrastructure for your container service are being created.</p> </li> <li> <p> <code>PROVISIONING_CERTIFICATE</code> - The SSL/TLS certificate for your container service is being created.</p> </li> <li> <p> <code>PROVISIONING_SERVICE</code> - Your container service is being provisioned.</p> </li> <li> <p> <code>CREATING_DEPLOYMENT</code> - Your deployment is being created on your container service.</p> </li> <li> <p> <code>EVALUATING_HEALTH_CHECK</code> - The health of your deployment is being evaluated.</p> </li> <li> <p> <code>ACTIVATING_DEPLOYMENT</code> - Your deployment is being activated.</p> </li> </ul> </li> <li> <p>The following state codes are possible if your container service is in a <code>PENDING</code> state:</p> <ul> <li> <p> <code>CERTIFICATE_LIMIT_EXCEEDED</code> - The SSL/TLS certificate required for your container service exceeds the maximum number of certificates allowed for your account.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code> - An error was experienced when your container service was being created.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A message that provides more information for the state code.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
    ),
  ),
}).describe('Describes the current state of a container service.')

export type ContainerServiceStateDetail = typeof ContainerServiceStateDetailSchema.infer

export const ContainerServiceScaleSchema = type('number.integer >= 1 & number.integer <= 20')

export type ContainerServiceScale = typeof ContainerServiceScaleSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ContainerServiceDeploymentStateSchema = type(
  "'ACTIVATING' | 'ACTIVE' | 'INACTIVE' | 'FAILED'",
)

export type ContainerServiceDeploymentState = typeof ContainerServiceDeploymentStateSchema.infer

export const EnvironmentSchema = type({ '[string]': StringSchema })

export type Environment = typeof EnvironmentSchema.infer

export const ContainerServiceProtocolSchema = type("'HTTP' | 'HTTPS' | 'TCP' | 'UDP'")

export type ContainerServiceProtocol = typeof ContainerServiceProtocolSchema.infer

export const PortMapSchema = type({ '[string]': ContainerServiceProtocolSchema })

export type PortMap = typeof PortMapSchema.infer

export const ContainerSchema = type({
  'image?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the image used for the container.</p> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, if your container service name is <code>container-service-1</code>, the container image label is <code>mystaticsite</code>, and you want to use the third (<code>3</code>) version of the registered container image, then you should specify <code>:container-service-1.mystaticsite.3</code>. To use the latest version of a container image, specify <code>latest</code> instead of a version number (for example, <code>:container-service-1.mystaticsite.latest</code>). Lightsail will automatically use the highest numbered version of the registered container image.</p> <p>Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p>",
    ),
  ),
  'command?': type(StringListSchema).and(
    type('unknown').describe('The launch command for the container.'),
  ),
  'environment?': type(EnvironmentSchema).and(
    type('unknown').describe('The environment variables of the container.'),
  ),
  'ports?': type(PortMapSchema).and(
    type('unknown').describe('The open firewall ports of the container.'),
  ),
}).describe(
  'Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.',
)

export type Container = typeof ContainerSchema.infer

export const ContainerMapSchema = type({ '[string]': ContainerSchema })

export type ContainerMap = typeof ContainerMapSchema.infer

export const ContainerServiceHealthCheckConfigSchema = type({
  'healthyThreshold?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of consecutive health checks successes required before moving the container to the <code>Healthy</code> state. The default value is <code>2</code>.',
    ),
  ),
  'unhealthyThreshold?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of consecutive health check failures required before moving the container to the <code>Unhealthy</code> state. The default value is <code>2</code>.',
    ),
  ),
  'timeoutSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is <code>2</code>.',
    ),
  ),
  'intervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is <code>5</code>.',
    ),
  ),
  'path?': type(StringSchema).and(
    type('unknown').describe(
      'The path on the container on which to perform the health check. The default value is <code>/</code>.',
    ),
  ),
  'successCodes?': type(StringSchema).and(
    type('unknown').describe(
      'The HTTP codes to use when checking for a successful response from a container. You can specify values between <code>200</code> and <code>499</code>. You can specify multiple values (for example, <code>200,202</code>) or a range of values (for example, <code>200-299</code>).',
    ),
  ),
}).describe('Describes the health check configuration of an Amazon Lightsail container service.')

export type ContainerServiceHealthCheckConfig = typeof ContainerServiceHealthCheckConfigSchema.infer

export const ContainerServiceEndpointSchema = type({
  'containerName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the container entry of the deployment that the endpoint configuration applies to.',
    ),
  ),
  'containerPort?': type(IntegerSchema).and(
    type('unknown').describe(
      'The port of the specified container to which traffic is forwarded to.',
    ),
  ),
  'healthCheck?': type(ContainerServiceHealthCheckConfigSchema).and(
    type('unknown').describe(
      'An object that describes the health check configuration of the container.',
    ),
  ),
}).describe(
  'Describes the public endpoint configuration of a deployment of an Amazon Lightsail container service.',
)

export type ContainerServiceEndpoint = typeof ContainerServiceEndpointSchema.infer

export const ContainerServiceDeploymentSchema = type({
  'version?': type(IntegerSchema).and(
    type('unknown').describe('The version number of the deployment.'),
  ),
  'state?': type(ContainerServiceDeploymentStateSchema).and(
    type('unknown').describe(
      "<p>The state of the deployment.</p> <p>A deployment can be in one of the following states:</p> <ul> <li> <p> <code>Activating</code> - The deployment is being created.</p> </li> <li> <p> <code>Active</code> - The deployment was successfully created, and it's currently running on the container service. The container service can have only one deployment in an active state at a time.</p> </li> <li> <p> <code>Inactive</code> - The deployment was previously successfully created, but it is not currently running on the container service.</p> </li> <li> <p> <code>Failed</code> - The deployment failed. Use the <code>GetContainerLog</code> action to view the log events for the containers in the deployment to try to determine the reason for the failure.</p> </li> </ul>",
    ),
  ),
  'containers?': type(ContainerMapSchema).and(
    type('unknown').describe(
      'An object that describes the configuration for the containers of the deployment.',
    ),
  ),
  'publicEndpoint?': type(ContainerServiceEndpointSchema).and(
    type('unknown').describe('An object that describes the endpoint of the deployment.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the deployment was created.'),
  ),
}).describe(
  '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
)

export type ContainerServiceDeployment = typeof ContainerServiceDeploymentSchema.infer

export const ContainerServicePublicDomainsListSchema = type(StringSchema).array()

export type ContainerServicePublicDomainsList = typeof ContainerServicePublicDomainsListSchema.infer

export const ContainerServicePublicDomainsSchema = type({
  '[string]': ContainerServicePublicDomainsListSchema,
})

export type ContainerServicePublicDomains = typeof ContainerServicePublicDomainsSchema.infer

export const ContainerServiceECRImagePullerRoleSchema = type({
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value that indicates whether the role is activated.'),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the role, if it is activated.'),
  ),
}).describe(
  '<p>Describes the activation status of the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type ContainerServiceECRImagePullerRole =
  typeof ContainerServiceECRImagePullerRoleSchema.infer

export const PrivateRegistryAccessSchema = type({
  'ecrImagePullerRole?': type(ContainerServiceECRImagePullerRoleSchema).and(
    type('unknown').describe(
      'An object that describes the activation status of the role that you can use to grant a Lightsail container service access to Amazon ECR private repositories. If the role is activated, the Amazon Resource Name (ARN) of the role is also listed.',
    ),
  ),
}).describe(
  '<p>Describes the configuration for an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type PrivateRegistryAccess = typeof PrivateRegistryAccessSchema.infer

export const ContainerServiceSchema = type({
  'containerServiceName?': type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the container service.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the container service was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'An object that describes the location of the container service, such as the Amazon Web Services Region and Availability Zone.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type of the container service (i.e., <code>ContainerService</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'power?': type(ContainerServicePowerNameSchema).and(
    type('unknown').describe(
      '<p>The power specification of the container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
    ),
  ),
  'powerId?': type(StringSchema).and(
    type('unknown').describe('The ID of the power of the container service.'),
  ),
  'state?': type(ContainerServiceStateSchema).and(
    type('unknown').describe(
      '<p>The current state of the container service.</p> <p>The following container service states are possible:</p> <ul> <li> <p> <code>PENDING</code> - The container service is being created.</p> </li> <li> <p> <code>READY</code> - The container service is running but it does not have an active container deployment.</p> </li> <li> <p> <code>DEPLOYING</code> - The container service is launching a container deployment.</p> </li> <li> <p> <code>RUNNING</code> - The container service is running and it has an active container deployment.</p> </li> <li> <p> <code>UPDATING</code> - The container service capacity or its custom domains are being updated.</p> </li> <li> <p> <code>DELETING</code> - The container service is being deleted.</p> </li> <li> <p> <code>DISABLED</code> - The container service is disabled, and its active deployment and containers, if any, are shut down.</p> </li> </ul>',
    ),
  ),
  'stateDetail?': type(ContainerServiceStateDetailSchema).and(
    type('unknown').describe(
      '<p>An object that describes the current state of the container service.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
    ),
  ),
  'scale?': type(ContainerServiceScaleSchema).and(
    type('unknown').describe(
      '<p>The scale specification of the container service.</p> <p>The scale specifies the allocated compute nodes of the container service.</p>',
    ),
  ),
  'currentDeployment?': type(ContainerServiceDeploymentSchema).and(
    type('unknown').describe(
      'An object that describes the current container deployment of the container service.',
    ),
  ),
  'nextDeployment?': type(ContainerServiceDeploymentSchema).and(
    type('unknown').describe(
      '<p>An object that describes the next deployment of the container service.</p> <p>This value is <code>null</code> when there is no deployment in a <code>pending</code> state.</p>',
    ),
  ),
  'isDisabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the container service is disabled.',
    ),
  ),
  'principalArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The principal ARN of the container service.</p> <p>The principal ARN can be used to create a trust relationship between your standard Amazon Web Services account and your Lightsail container service. This allows you to give your service permission to access resources in your standard Amazon Web Services account.</p>',
    ),
  ),
  'privateDomainName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The private domain name of the container service.</p> <p>The private domain name is accessible only by other resources within the default virtual private cloud (VPC) of your Lightsail account.</p>',
    ),
  ),
  'publicDomainNames?': type(ContainerServicePublicDomainsSchema).and(
    type('unknown').describe(
      "<p>The public domain name of the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>See <code>CreateContainerService</code> or <code>UpdateContainerService</code> for information about how to specify public domain names for your Lightsail container service.</p>",
    ),
  ),
  'url?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The publicly accessible URL of the container service.</p> <p>If no public endpoint is specified in the <code>currentDeployment</code>, this URL returns a 404 response.</p>',
    ),
  ),
  'privateRegistryAccess?': type(PrivateRegistryAccessSchema).and(
    type('unknown').describe(
      '<p>An object that describes the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
}).describe('Describes an Amazon Lightsail container service.')

export type ContainerService = typeof ContainerServiceSchema.infer

export const CreateContainerServiceResultSchema = type({
  'containerService?': type(ContainerServiceSchema).and(
    type('unknown').describe('An object that describes a container service.'),
  ),
})

export type CreateContainerServiceResult = typeof CreateContainerServiceResultSchema.infer

export const EndpointRequestSchema = type({
  containerName: type(StringSchema).and(
    type('unknown').describe('The name of the container for the endpoint.'),
  ),
  containerPort: type(IntegerSchema).and(
    type('unknown').describe('The port of the container to which traffic is forwarded to.'),
  ),
  'healthCheck?': type(ContainerServiceHealthCheckConfigSchema).and(
    type('unknown').describe(
      'An object that describes the health check configuration of the container.',
    ),
  ),
}).describe(
  'Describes the settings of a public endpoint for an Amazon Lightsail container service.',
)

export type EndpointRequest = typeof EndpointRequestSchema.infer

export const ContainerServiceDeploymentRequestSchema = type({
  'containers?': type(ContainerMapSchema).and(
    type('unknown').describe(
      'An object that describes the configuration for the containers of the deployment.',
    ),
  ),
  'publicEndpoint?': type(EndpointRequestSchema).and(
    type('unknown').describe('An object that describes the endpoint of the deployment.'),
  ),
}).describe(
  '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
)

export type ContainerServiceDeploymentRequest = typeof ContainerServiceDeploymentRequestSchema.infer

export const ContainerServiceECRImagePullerRoleRequestSchema = type({
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value that indicates whether to activate the role.'),
  ),
}).describe(
  '<p>Describes a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type ContainerServiceECRImagePullerRoleRequest =
  typeof ContainerServiceECRImagePullerRoleRequestSchema.infer

export const PrivateRegistryAccessRequestSchema = type({
  'ecrImagePullerRole?': type(ContainerServiceECRImagePullerRoleRequestSchema).and(
    type('unknown').describe(
      'An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.',
    ),
  ),
}).describe(
  '<p>Describes a request to configure an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type PrivateRegistryAccessRequest = typeof PrivateRegistryAccessRequestSchema.infer

export const CreateContainerServiceRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      "<p>The name for the container service.</p> <p>The name that you specify for your container service will make up part of its default domain. The default domain of a container service is typically <code>https://&lt;ServiceName&gt;.&lt;RandomGUID&gt;.&lt;AWSRegion&gt;.cs.amazonlightsail.com</code>. If the name of your container service is <code>container-service-1</code>, and it's located in the US East (Ohio) Amazon Web Services Region (<code>us-east-2</code>), then the domain for your container service will be like the following example: <code>https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com</code> </p> <p>The following are the requirements for container service names:</p> <ul> <li> <p>Must be unique within each Amazon Web Services Region in your Lightsail account.</p> </li> <li> <p>Must contain 1 to 63 characters.</p> </li> <li> <p>Must contain only alphanumeric characters and hyphens.</p> </li> <li> <p>A hyphen (-) can separate words but cannot be at the start or end of the name.</p> </li> </ul>",
    ),
  ),
  power: type(ContainerServicePowerNameSchema).and(
    type('unknown').describe(
      '<p>The power specification for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to get a list of power options that you can specify using this parameter, and their base monthly cost.</p>',
    ),
  ),
  scale: type(ContainerServiceScaleSchema).and(
    type('unknown').describe(
      '<p>The scale specification for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>The tag keys and optional values to add to the container service during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it\'s created.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
    ),
  ),
  'publicDomainNames?': type(ContainerServicePublicDomainsSchema).and(
    type('unknown').describe(
      "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
    ),
  ),
  'deployment?': type(ContainerServiceDeploymentRequestSchema).and(
    type('unknown').describe(
      '<p>An object that describes a deployment for the container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p>',
    ),
  ),
  'privateRegistryAccess?': type(PrivateRegistryAccessRequestSchema).and(
    type('unknown').describe(
      '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateContainerServiceRequest = typeof CreateContainerServiceRequestSchema.infer

export const CreateContainerServiceDeploymentResultSchema = type({
  'containerService?': type(ContainerServiceSchema).and(
    type('unknown').describe('An object that describes a container service.'),
  ),
})

export type CreateContainerServiceDeploymentResult =
  typeof CreateContainerServiceDeploymentResultSchema.infer

export const CreateContainerServiceDeploymentRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      'The name of the container service for which to create the deployment.',
    ),
  ),
  'containers?': type(ContainerMapSchema).and(
    type('unknown').describe(
      'An object that describes the settings of the containers that will be launched on the container service.',
    ),
  ),
  'publicEndpoint?': type(EndpointRequestSchema).and(
    type('unknown').describe(
      'An object that describes the settings of the public endpoint for the container service.',
    ),
  ),
})

export type CreateContainerServiceDeploymentRequest =
  typeof CreateContainerServiceDeploymentRequestSchema.infer

export const ContainerServiceRegistryLoginSchema = type({
  'username?': type(StringSchema).and(
    type('unknown').describe(
      'The container service registry username to use to push container images to the container image registry of a Lightsail account.',
    ),
  ),
  'password?': type(StringSchema).and(
    type('unknown').describe(
      'The container service registry password to use to push container images to the container image registry of a Lightsail account',
    ),
  ),
  'expiresAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The timestamp of when the container image registry sign-in credentials expire.</p> <p>The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials using the <code>CreateContainerServiceRegistryLogin</code> action.</p>',
    ),
  ),
  'registry?': type(StringSchema).and(
    type('unknown').describe(
      'The address to use to push container images to the container image registry of a Lightsail account.',
    ),
  ),
}).describe(
  'Describes the sign-in credentials for the container image registry of an Amazon Lightsail account.',
)

export type ContainerServiceRegistryLogin = typeof ContainerServiceRegistryLoginSchema.infer

export const CreateContainerServiceRegistryLoginResultSchema = type({
  'registryLogin?': type(ContainerServiceRegistryLoginSchema).and(
    type('unknown').describe(
      'An object that describes the log in information for the container service registry of your Lightsail account.',
    ),
  ),
})

export type CreateContainerServiceRegistryLoginResult =
  typeof CreateContainerServiceRegistryLoginResultSchema.infer

export const CreateContainerServiceRegistryLoginRequestSchema = type({})

export type CreateContainerServiceRegistryLoginRequest =
  typeof CreateContainerServiceRegistryLoginRequestSchema.infer

export const CreateDiskResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDiskResult = typeof CreateDiskResultSchema.infer

export const AddOnTypeSchema = type("'AutoSnapshot' | 'StopInstanceOnIdle'")

export type AddOnType = typeof AddOnTypeSchema.infer

export const TimeOfDaySchema = type('string').and(/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const AutoSnapshotAddOnRequestSchema = type({
  'snapshotTimeOfDay?': type(TimeOfDaySchema).and(
    type('unknown').describe(
      '<p>The daily time when an automatic snapshot will be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be in <code>HH:00</code> format, and in an hourly increment.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>The snapshot will be automatically created between the time specified and up to 45 minutes after.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Describes a request to enable or modify the automatic snapshot add-on for an Amazon Lightsail instance or disk.</p> <p>When you modify the automatic snapshot time for a resource, it is typically effective immediately except under the following conditions:</p> <ul> <li> <p>If an automatic snapshot has been created for the current day, and you change the snapshot time to a later time of day, then the new snapshot time will be effective the following day. This ensures that two snapshots are not created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to an earlier time of day, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to a time that is within 30 minutes from your current time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> <li> <p>If an automatic snapshot is scheduled to be created within 30 minutes from your current time and you change the snapshot time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> </ul>',
)

export type AutoSnapshotAddOnRequest = typeof AutoSnapshotAddOnRequestSchema.infer

export const StopInstanceOnIdleRequestSchema = type({
  'threshold?': type(StringSchema).and(
    type('unknown').describe('The value to compare with the duration.'),
  ),
  'duration?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of idle time in minutes after which your virtual computer will automatically stop.',
    ),
  ),
}).describe(
  '<p>Describes a request to create or edit the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
)

export type StopInstanceOnIdleRequest = typeof StopInstanceOnIdleRequestSchema.infer

export const AddOnRequestSchema = type({
  addOnType: type(AddOnTypeSchema).and(type('unknown').describe('The add-on type.')),
  'autoSnapshotAddOnRequest?': type(AutoSnapshotAddOnRequestSchema).and(
    type('unknown').describe(
      'An object that represents additional parameters when enabling or modifying the automatic snapshot add-on.',
    ),
  ),
  'stopInstanceOnIdleRequest?': type(StopInstanceOnIdleRequestSchema).and(
    type('unknown').describe(
      '<p>An object that represents additional parameters when enabling or modifying the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This object only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
}).describe(
  '<p>Describes a request to enable, modify, or disable an add-on for an Amazon Lightsail resource.</p> <note> <p>An additional cost may be associated with enabling add-ons. For more information, see the <a href="https://aws.amazon.com/lightsail/pricing/">Lightsail pricing page</a>.</p> </note>',
)

export type AddOnRequest = typeof AddOnRequestSchema.infer

export const AddOnRequestListSchema = type(AddOnRequestSchema).array()

export type AddOnRequestList = typeof AddOnRequestListSchema.infer

export const CreateDiskRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe('The unique Lightsail disk name (e.g., <code>my-disk</code>).'),
  ),
  availabilityZone: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Use the same Availability Zone as the Lightsail instance to which you want to attach the disk.</p> <p>Use the <code>get regions</code> operation to list the Availability Zones where Lightsail is currently available.</p>',
    ),
  ),
  sizeInGb: type(IntegerSchema).and(
    type('unknown').describe('The size of the disk in GB (e.g., <code>32</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
  'addOns?': type(AddOnRequestListSchema).and(
    type('unknown').describe(
      'An array of objects that represent the add-ons to enable for the new disk.',
    ),
  ),
})

export type CreateDiskRequest = typeof CreateDiskRequestSchema.infer

export const CreateDiskFromSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDiskFromSnapshotResult = typeof CreateDiskFromSnapshotResultSchema.infer

export const CreateDiskFromSnapshotRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe('The unique Lightsail disk name (e.g., <code>my-disk</code>).'),
  ),
  'diskSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the disk snapshot (e.g., <code>my-snapshot</code>) from which to create the new storage disk.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source disk name</code> parameter. The <code>disk snapshot name</code> and <code>source disk name</code> parameters are mutually exclusive.</p> </li> </ul>',
    ),
  ),
  availabilityZone: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Choose the same Availability Zone as the Lightsail instance where you want to create the disk.</p> <p>Use the GetRegions operation to list the Availability Zones where Lightsail is currently available.</p>',
    ),
  ),
  sizeInGb: type(IntegerSchema).and(
    type('unknown').describe('The size of the disk in GB (e.g., <code>32</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
  'addOns?': type(AddOnRequestListSchema).and(
    type('unknown').describe(
      'An array of objects that represent the add-ons to enable for the new disk.',
    ),
  ),
  'sourceDiskName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the source disk from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>disk snapshot name</code> parameter. The <code>source disk name</code> and <code>disk snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'restoreDate?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The date of the automatic snapshot to use for the new disk. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'useLatestRestorableAutoSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
})

export type CreateDiskFromSnapshotRequest = typeof CreateDiskFromSnapshotRequestSchema.infer

export const CreateDiskSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDiskSnapshotResult = typeof CreateDiskSnapshotResultSchema.infer

export const CreateDiskSnapshotRequestSchema = type({
  'diskName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The unique name of the source disk (e.g., <code>Disk-Virginia-1</code>).</p> <note> <p>This parameter cannot be defined together with the <code>instance name</code> parameter. The <code>disk name</code> and <code>instance name</code> parameters are mutually exclusive.</p> </note>',
    ),
  ),
  diskSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the destination disk snapshot (e.g., <code>my-disk-snapshot</code>) based on the source disk.',
    ),
  ),
  'instanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      "<p>The unique name of the source instance (e.g., <code>Amazon_Linux-512MB-Virginia-1</code>). When this is defined, a snapshot of the instance's system volume is created.</p> <note> <p>This parameter cannot be defined together with the <code>disk name</code> parameter. The <code>instance name</code> and <code>disk name</code> parameters are mutually exclusive.</p> </note>",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateDiskSnapshotRequest = typeof CreateDiskSnapshotRequestSchema.infer

export const OriginProtocolPolicyEnumSchema = type("'http-only' | 'https-only'")

export type OriginProtocolPolicyEnum = typeof OriginProtocolPolicyEnumSchema.infer

export const OriginSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the origin resource.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type of the origin resource (e.g., <i>Instance</i>).'),
  ),
  'regionName?': type(RegionNameSchema).and(
    type('unknown').describe('The AWS Region name of the origin resource.'),
  ),
  'protocolPolicy?': type(OriginProtocolPolicyEnumSchema).and(
    type('unknown').describe(
      'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
    ),
  ),
}).describe(
  '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
)

export type Origin = typeof OriginSchema.infer

export const BehaviorEnumSchema = type("'dont-cache' | 'cache'")

export type BehaviorEnum = typeof BehaviorEnumSchema.infer

export const CacheBehaviorSchema = type({
  'behavior?': type(BehaviorEnumSchema).and(
    type('unknown').describe(
      "<p>The cache behavior of the distribution.</p> <p>The following cache behaviors can be specified:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This option is best for static sites. When specified, your distribution caches and serves your entire website as static content. This behavior is ideal for websites with static content that doesn't change depending on who views it, or for websites that don't use cookies, headers, or query strings to personalize content.</p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This option is best for sites that serve a mix of static and dynamic content. When specified, your distribution caches and serve only the content that is specified in the distribution's <code>CacheBehaviorPerPath</code> parameter. This behavior is ideal for websites or web applications that use cookies, headers, and query strings to personalize content for individual users.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.',
)

export type CacheBehavior = typeof CacheBehaviorSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ForwardValuesSchema = type("'none' | 'allow-list' | 'all'")

export type ForwardValues = typeof ForwardValuesSchema.infer

export const CookieObjectSchema = type({
  'option?': type(ForwardValuesSchema).and(
    type('unknown').describe(
      "Specifies which cookies to forward to the distribution's origin for a cache behavior: <code>all</code>, <code>none</code>, or <code>allow-list</code> to forward only the cookies specified in the <code>cookiesAllowList</code> parameter.",
    ),
  ),
  'cookiesAllowList?': type(StringListSchema).and(
    type('unknown').describe("The specific cookies to forward to your distribution's origin."),
  ),
}).describe(
  '<p>Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.</p> <p>For the cookies that you specify, your distribution caches separate versions of the specified content based on the cookie values in viewer requests.</p>',
)

export type CookieObject = typeof CookieObjectSchema.infer

export const HeaderEnumSchema = type(
  "'Accept' | 'Accept-Charset' | 'Accept-Datetime' | 'Accept-Encoding' | 'Accept-Language' | 'Authorization' | 'CloudFront-Forwarded-Proto' | 'CloudFront-Is-Desktop-Viewer' | 'CloudFront-Is-Mobile-Viewer' | 'CloudFront-Is-SmartTV-Viewer' | 'CloudFront-Is-Tablet-Viewer' | 'CloudFront-Viewer-Country' | 'Host' | 'Origin' | 'Referer'",
)

export type HeaderEnum = typeof HeaderEnumSchema.infer

export const HeaderForwardListSchema = type(HeaderEnumSchema).array()

export type HeaderForwardList = typeof HeaderForwardListSchema.infer

export const HeaderObjectSchema = type({
  'option?': type(ForwardValuesSchema).and(
    type('unknown').describe(
      '<p>The headers that you want your distribution to forward to your origin and base caching on.</p> <p>You can configure your distribution to do one of the following:</p> <ul> <li> <p> <b> <code>all</code> </b> - Forward all headers to your origin.</p> </li> <li> <p> <b> <code>none</code> </b> - Forward only the default headers.</p> </li> <li> <p> <b> <code>allow-list</code> </b> - Forward only the headers you specify using the <code>headersAllowList</code> parameter.</p> </li> </ul>',
    ),
  ),
  'headersAllowList?': type(HeaderForwardListSchema).and(
    type('unknown').describe("The specific headers to forward to your distribution's origin."),
  ),
}).describe(
  '<p>Describes the request headers that a Lightsail distribution bases caching on.</p> <p>For the headers that you specify, your distribution caches separate versions of the specified content based on the header values in viewer requests. For example, suppose viewer requests for <code>logo.jpg</code> contain a custom <code>product</code> header that has a value of either <code>acme</code> or <code>apex</code>, and you configure your distribution to cache your content based on values in the <code>product</code> header. Your distribution forwards the <code>product</code> header to the origin and caches the response from the origin once for each header value. </p>',
)

export type HeaderObject = typeof HeaderObjectSchema.infer

export const QueryStringObjectSchema = type({
  'option?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the distribution forwards and caches based on query strings.',
    ),
  ),
  'queryStringsAllowList?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The specific query strings that the distribution forwards to the origin.</p> <p>Your distribution will cache content based on the specified query strings.</p> <p>If the <code>option</code> parameter is true, then your distribution forwards all query strings, regardless of what you specify using the <code>queryStringsAllowList</code> parameter.</p>',
    ),
  ),
}).describe(
  '<p>Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.</p> <p>For the query strings that you specify, your distribution caches separate versions of the specified content based on the query string values in viewer requests.</p>',
)

export type QueryStringObject = typeof QueryStringObjectSchema.infer

export const CacheSettingsSchema = type({
  'defaultTTL?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The default amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the content has been updated.</p> <note> <p>The value specified applies only when the origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p> </note>",
    ),
  ),
  'minimumTTL?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The minimum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>A value of <code>0</code> must be specified for <code>minimumTTL</code> if the distribution is configured to forward all headers to the origin.</p>",
    ),
  ),
  'maximumTTL?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The maximum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>The value specified applies only when the origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p>",
    ),
  ),
  'allowedHTTPMethods?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>The HTTP methods that are processed and forwarded to the distribution's origin.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution forwards the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code>, <code>PATCH</code>, <code>POST</code>, and <code>DELETE</code> methods.</p> </li> </ul> <p>If you specify the third option, you might need to restrict access to your distribution's origin so users can't perform operations that you don't want them to. For example, you might not want users to have permission to delete objects from your origin.</p>",
    ),
  ),
  'cachedHTTPMethods?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The HTTP method responses that are cached by your distribution.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution caches responses to the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution caches responses to the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> </ul>',
    ),
  ),
  'forwardedCookies?': type(CookieObjectSchema).and(
    type('unknown').describe(
      'An object that describes the cookies that are forwarded to the origin. Your content is cached based on the cookies that are forwarded.',
    ),
  ),
  'forwardedHeaders?': type(HeaderObjectSchema).and(
    type('unknown').describe(
      'An object that describes the headers that are forwarded to the origin. Your content is cached based on the headers that are forwarded.',
    ),
  ),
  'forwardedQueryStrings?': type(QueryStringObjectSchema).and(
    type('unknown').describe(
      'An object that describes the query strings that are forwarded to the origin. Your content is cached based on the query strings that are forwarded.',
    ),
  ),
}).describe(
  "<p>Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>These settings apply only to your distribution's <code>cacheBehaviors</code> (including the <code>defaultCacheBehavior</code>) that have a <code>behavior</code> of <code>cache</code>.</p>",
)

export type CacheSettings = typeof CacheSettingsSchema.infer

export const CacheBehaviorPerPathSchema = type({
  'path?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify wildcard directories (<code>path/to/assets/*</code>), and file types (<code>*.html, *jpg, *js</code>). Directories and file paths are case-sensitive.</p> <p>Examples:</p> <ul> <li> <p>Specify the following to cache all files in the document root of an Apache web server running on a Lightsail instance.</p> <p> <code>var/www/html/</code> </p> </li> <li> <p>Specify the following file to cache only the index page in the document root of an Apache web server.</p> <p> <code>var/www/html/index.html</code> </p> </li> <li> <p>Specify the following to cache only the .html files in the document root of an Apache web server.</p> <p> <code>var/www/html/*.html</code> </p> </li> <li> <p>Specify the following to cache only the .jpg, .png, and .gif files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/*.jpg</code> </p> <p> <code>var/www/html/images/*.png</code> </p> <p> <code>var/www/html/images/*.gif</code> </p> <p>Specify the following to cache all files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/</code> </p> </li> </ul>',
    ),
  ),
  'behavior?': type(BehaviorEnumSchema).and(
    type('unknown').describe(
      "<p>The cache behavior for the specified path.</p> <p>You can specify one of the following per-path cache behaviors:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This behavior caches the specified path. </p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This behavior doesn't cache the specified path. </p> </li> </ul>",
    ),
  ),
}).describe(
  "<p>Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A per-path cache behavior is used to override, or add an exception to, the default cache behavior of a distribution. For example, if the <code>cacheBehavior</code> is set to <code>cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will cache. Alternately, if the distribution's <code>cacheBehavior</code> is <code>dont-cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will not cache.</p>",
)

export type CacheBehaviorPerPath = typeof CacheBehaviorPerPathSchema.infer

export const CacheBehaviorListSchema = type(CacheBehaviorPerPathSchema).array()

export type CacheBehaviorList = typeof CacheBehaviorListSchema.infer

export const IpAddressTypeSchema = type("'dualstack' | 'ipv4'")

export type IpAddressType = typeof IpAddressTypeSchema.infer

export const LightsailDistributionSchema = type({
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the distribution.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the distribution.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail distribution. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the distribution was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      '<p>An object that describes the location of the distribution, such as the Amazon Web Services Region and Availability Zone.</p> <note> <p>Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </note>',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type (e.g., <code>Distribution</code>).'),
  ),
  'alternativeDomainNames?': type(StringListSchema).and(
    type('unknown').describe('The alternate domain names of the distribution.'),
  ),
  'status?': type(StringSchema).and(type('unknown').describe('The status of the distribution.')),
  'isEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the distribution is enabled.'),
  ),
  'domainName?': type(StringSchema).and(
    type('unknown').describe('The domain name of the distribution.'),
  ),
  'bundleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the bundle currently applied to the distribution.'),
  ),
  'certificateName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the SSL/TLS certificate attached to the distribution, if any.',
    ),
  ),
  'origin?': type(OriginSchema).and(
    type('unknown').describe(
      '<p>An object that describes the origin resource of the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
    ),
  ),
  'originPublicDNS?': type(StringSchema).and(
    type('unknown').describe('The public DNS of the origin.'),
  ),
  'defaultCacheBehavior?': type(CacheBehaviorSchema).and(
    type('unknown').describe(
      'An object that describes the default cache behavior of the distribution.',
    ),
  ),
  'cacheBehaviorSettings?': type(CacheSettingsSchema).and(
    type('unknown').describe(
      'An object that describes the cache behavior settings of the distribution.',
    ),
  ),
  'cacheBehaviors?': type(CacheBehaviorListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the per-path cache behavior of the distribution.',
    ),
  ),
  'ableToUpdateBundle?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the bundle that is currently applied to your distribution, specified using the <code>distributionName</code> parameter, can be changed to another bundle.</p> <p>Use the <code>UpdateDistributionBundle</code> action to change your distribution's bundle.</p>",
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type of the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
}).describe('Describes an Amazon Lightsail content delivery network (CDN) distribution.')

export type LightsailDistribution = typeof LightsailDistributionSchema.infer

export const CreateDistributionResultSchema = type({
  'distribution?': type(LightsailDistributionSchema).and(
    type('unknown').describe('An object that describes the distribution created.'),
  ),
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDistributionResult = typeof CreateDistributionResultSchema.infer

export const InputOriginSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the origin resource.'),
  ),
  'regionName?': type(RegionNameSchema).and(
    type('unknown').describe('The AWS Region name of the origin resource.'),
  ),
  'protocolPolicy?': type(OriginProtocolPolicyEnumSchema).and(
    type('unknown').describe(
      'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
    ),
  ),
}).describe(
  '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
)

export type InputOrigin = typeof InputOriginSchema.infer

export const CreateDistributionRequestSchema = type({
  distributionName: type(ResourceNameSchema).and(
    type('unknown').describe('The name for the distribution.'),
  ),
  origin: type(InputOriginSchema).and(
    type('unknown').describe(
      '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
    ),
  ),
  defaultCacheBehavior: type(CacheBehaviorSchema).and(
    type('unknown').describe(
      'An object that describes the default cache behavior for the distribution.',
    ),
  ),
  'cacheBehaviorSettings?': type(CacheSettingsSchema).and(
    type('unknown').describe(
      'An object that describes the cache behavior settings for the distribution.',
    ),
  ),
  'cacheBehaviors?': type(CacheBehaviorListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the per-path cache behavior for the distribution.',
    ),
  ),
  bundleId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The bundle ID to use for the distribution.</p> <p>A distribution bundle describes the specifications of your distribution, such as the monthly cost and monthly network transfer quota.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type for the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the distribution during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateDistributionRequest = typeof CreateDistributionRequestSchema.infer

export const CreateDomainResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDomainResult = typeof CreateDomainResultSchema.infer

export const CreateDomainRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain name to manage (e.g., <code>example.com</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateDomainRequest = typeof CreateDomainRequestSchema.infer

export const CreateDomainEntryResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateDomainEntryResult = typeof CreateDomainEntryResultSchema.infer

export const DomainEntryTypeSchema = type('string')

export type DomainEntryType = typeof DomainEntryTypeSchema.infer

export const DomainEntryOptionsSchema = type({ '[string]': StringSchema })

export type DomainEntryOptions = typeof DomainEntryOptionsSchema.infer

export const DomainEntrySchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the domain recordset entry.'),
  ),
  'name?': type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'target?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The target IP address (e.g., <code>192.0.2.0</code>), or AWS name server (e.g., <code>ns-111.awsdns-22.com.</code>).</p> <p>For Lightsail load balancers, the value looks like <code>ab1234c56789c6b86aba6fb203d443bc-123456789.us-east-2.elb.amazonaws.com</code>. For Lightsail distributions, the value looks like <code>exampled1182ne.cloudfront.net</code>. For Lightsail container services, the value looks like <code>container-service-1.example23scljs.us-west-2.cs.amazonlightsail.com</code>. Be sure to also set <code>isAlias</code> to <code>true</code> when setting up an A record for a Lightsail load balancer, distribution, or container service.</p>',
    ),
  ),
  'isAlias?': type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, specifies whether the domain entry is an alias used by the Lightsail load balancer, Lightsail container service, Lightsail content delivery network (CDN) distribution, or another Amazon Web Services resource. You can include an alias (A type) record in your request, which points to the DNS name of a load balancer, container service, CDN distribution, or other Amazon Web Services resource and routes traffic to that resource.',
    ),
  ),
  'type?': type(DomainEntryTypeSchema).and(
    type('unknown').describe(
      '<p>The type of domain entry, such as address for IPv4 (A), address for IPv6 (AAAA), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The following domain entry types can be used:</p> <ul> <li> <p> <code>A</code> </p> </li> <li> <p> <code>AAAA</code> </p> </li> <li> <p> <code>CNAME</code> </p> </li> <li> <p> <code>MX</code> </p> </li> <li> <p> <code>NS</code> </p> </li> <li> <p> <code>SOA</code> </p> </li> <li> <p> <code>SRV</code> </p> </li> <li> <p> <code>TXT</code> </p> </li> </ul>',
    ),
  ),
  'options?': type(DomainEntryOptionsSchema).and(
    type('unknown').describe(
      '<p>(Deprecated) The options for the domain entry.</p> <note> <p>In releases prior to November 29, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
    ),
  ),
}).describe('Describes a domain recordset entry.')

export type DomainEntry = typeof DomainEntrySchema.infer

export const CreateDomainEntryRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name (e.g., <code>example.com</code>) for which you want to create the domain entry.',
    ),
  ),
  domainEntry: type(DomainEntrySchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the domain entry request.',
    ),
  ),
})

export type CreateDomainEntryRequest = typeof CreateDomainEntryRequestSchema.infer

export const StatusSchema = type(
  "'startExpired' | 'notStarted' | 'started' | 'starting' | 'stopped' | 'stopping' | 'settingUpInstance' | 'failedInstanceCreation' | 'failedStartingGUISession' | 'failedStoppingGUISession'",
)

export type Status = typeof StatusSchema.infer

export const SensitiveNonEmptyStringSchema = type('string').and(/.*\S.*/)

export type SensitiveNonEmptyString = typeof SensitiveNonEmptyStringSchema.infer

export const SessionSchema = type({
  'name?': type(NonEmptyStringSchema).and(type('unknown').describe('The session name.')),
  'url?': type(SensitiveNonEmptyStringSchema).and(type('unknown').describe('The session URL.')),
  'isPrimary?': type(BooleanSchema).and(
    type('unknown').describe(
      'When true, this Boolean value indicates the primary session for the specified resource.',
    ),
  ),
}).describe(
  'Describes a web-based, remote graphical user interface (GUI), NICE DCV session. The session is used to access a virtual computer’s operating system or application.',
)

export type Session = typeof SessionSchema.infer

export const SessionsSchema = type(SessionSchema).array()

export type Sessions = typeof SessionsSchema.infer

export const CreateGUISessionAccessDetailsResultSchema = type({
  'resourceName?': type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
  'status?': type(StatusSchema).and(type('unknown').describe('The status of the operation.')),
  'percentageComplete?': type(IntegerSchema).and(
    type('unknown').describe('The percentage of completion for the operation.'),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe('The reason the operation failed.'),
  ),
  'sessions?': type(SessionsSchema).and(
    type('unknown').describe('Returns information about the specified NICE DCV GUI session.'),
  ),
})

export type CreateGUISessionAccessDetailsResult =
  typeof CreateGUISessionAccessDetailsResultSchema.infer

export const CreateGUISessionAccessDetailsRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
})

export type CreateGUISessionAccessDetailsRequest =
  typeof CreateGUISessionAccessDetailsRequestSchema.infer

export const CreateInstanceSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateInstanceSnapshotResult = typeof CreateInstanceSnapshotResultSchema.infer

export const CreateInstanceSnapshotRequestSchema = type({
  instanceSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name for your new snapshot.'),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The Lightsail instance on which to base your snapshot.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateInstanceSnapshotRequest = typeof CreateInstanceSnapshotRequestSchema.infer

export const CreateInstancesResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateInstancesResult = typeof CreateInstancesResultSchema.infer

export const CreateInstancesRequestSchema = type({
  instanceNames: type(StringListSchema).and(
    type('unknown').describe(
      'The names to use for your new Lightsail instances. Separate multiple values using quotation marks and commas, for example: <code>["MyFirstInstance","MySecondInstance"]</code> ',
    ),
  ),
  availabilityZone: type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone in which to create your instance. Use the following format: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
    ),
  ),
  'customImageName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>(Deprecated) The name for your custom image.</p> <note> <p>In releases prior to June 12, 2017, this parameter was ignored by the API. It is now deprecated.</p> </note>',
    ),
  ),
  blueprintId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID for a virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>). Use the <code>get blueprints</code> operation to return a list of available images (or <i>blueprints</i>).</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
    ),
  ),
  bundleId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
    ),
  ),
  'userData?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
    ),
  ),
  'keyPairName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of your key pair.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
  'addOns?': type(AddOnRequestListSchema).and(
    type('unknown').describe(
      'An array of objects representing the add-ons to enable for the new instance.',
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
    ),
  ),
})

export type CreateInstancesRequest = typeof CreateInstancesRequestSchema.infer

export const CreateInstancesFromSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateInstancesFromSnapshotResult = typeof CreateInstancesFromSnapshotResultSchema.infer

export const DiskMapSchema = type({
  'originalDiskPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The original disk path exposed to the instance (for example, <code>/dev/sdh</code>).',
    ),
  ),
  'newDiskName?': type(ResourceNameSchema).and(
    type('unknown').describe('The new disk name (e.g., <code>my-new-disk</code>).'),
  ),
}).describe('Describes a block storage disk mapping.')

export type DiskMap = typeof DiskMapSchema.infer

export const DiskMapListSchema = type(DiskMapSchema).array()

export type DiskMapList = typeof DiskMapListSchema.infer

export const AttachedDiskMapSchema = type({ '[string]': DiskMapListSchema })

export type AttachedDiskMap = typeof AttachedDiskMapSchema.infer

export const CreateInstancesFromSnapshotRequestSchema = type({
  instanceNames: type(StringListSchema).and(
    type('unknown').describe('The names for your new instances.'),
  ),
  'attachedDiskMapping?': type(AttachedDiskMapSchema).and(
    type('unknown').describe('An object containing information about one or more disk mappings.'),
  ),
  availabilityZone: type(StringSchema).and(
    type('unknown').describe(
      'The Availability Zone where you want to create your instances. Use the following formatting: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
    ),
  ),
  'instanceSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the instance snapshot on which you are basing your new instances. Use the get instance snapshots operation to return information about your existing snapshots.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source instance name</code> parameter. The <code>instance snapshot name</code> and <code>source instance name</code> parameters are mutually exclusive.</p> </li> </ul>',
    ),
  ),
  bundleId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
    ),
  ),
  'userData?': type(StringSchema).and(
    type('unknown').describe(
      '<p>You can create a launch script that configures a server with additional user data. For example, <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
    ),
  ),
  'keyPairName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name for your key pair.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
  'addOns?': type(AddOnRequestListSchema).and(
    type('unknown').describe(
      'An array of objects representing the add-ons to enable for the new instance.',
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
    ),
  ),
  'sourceInstanceName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the source instance from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>instance snapshot name</code> parameter. The <code>source instance name</code> and <code>instance snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'restoreDate?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The date of the automatic snapshot to use for the new instance. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
  'useLatestRestorableAutoSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
    ),
  ),
})

export type CreateInstancesFromSnapshotRequest =
  typeof CreateInstancesFromSnapshotRequestSchema.infer

export const Base64Schema = type('string')

export type Base64 = typeof Base64Schema.infer

export const KeyPairSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The friendly name of the SSH key pair.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the key pair (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:KeyPair/05859e3d-331d-48ba-9034-12345EXAMPLE</code>).',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the key pair was created (e.g., <code>1479816991.349</code>).',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The region name and Availability Zone where the key pair was created.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type (usually <code>KeyPair</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'fingerprint?': type(Base64Schema).and(
    type('unknown').describe('The RSA fingerprint of the key pair.'),
  ),
}).describe('Describes an SSH key pair.')

export type KeyPair = typeof KeyPairSchema.infer

export const CreateKeyPairResultSchema = type({
  'keyPair?': type(KeyPairSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the new key pair you just created.',
    ),
  ),
  'publicKeyBase64?': type(Base64Schema).and(
    type('unknown').describe('A base64-encoded public key of the <code>ssh-rsa</code> type.'),
  ),
  'privateKeyBase64?': type(Base64Schema).and(
    type('unknown').describe('A base64-encoded RSA private key.'),
  ),
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateKeyPairResult = typeof CreateKeyPairResultSchema.infer

export const CreateKeyPairRequestSchema = type({
  keyPairName: type(ResourceNameSchema).and(
    type('unknown').describe('The name for your new key pair.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateKeyPairRequest = typeof CreateKeyPairRequestSchema.infer

export const CreateLoadBalancerResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateLoadBalancerResult = typeof CreateLoadBalancerResultSchema.infer

export const DomainNameListSchema = type(DomainNameSchema).array()

export type DomainNameList = typeof DomainNameListSchema.infer

export const CreateLoadBalancerRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your load balancer.'),
  ),
  instancePort: type(PortSchema).and(
    type('unknown').describe("The instance port where you're creating your load balancer."),
  ),
  'healthCheckPath?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The path you provided to perform the load balancer health check. If you didn\'t specify a health check path, Lightsail uses the root path of your website (e.g., <code>"/"</code>).</p> <p>You may want to specify a custom health check path other than the root of your application if your home page loads slowly or has a lot of media or scripting on it.</p>',
    ),
  ),
  'certificateName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the SSL/TLS certificate.</p> <p>If you specify <code>certificateName</code>, then <code>certificateDomainName</code> is required (and vice-versa).</p>',
    ),
  ),
  'certificateDomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>The domain name with which your certificate is associated (e.g., <code>example.com</code>).</p> <p>If you specify <code>certificateDomainName</code>, then <code>certificateName</code> is required (and vice-versa).</p>',
    ),
  ),
  'certificateAlternativeNames?': type(DomainNameListSchema).and(
    type('unknown').describe(
      'The optional alternative domains and subdomains to use with your SSL/TLS certificate (e.g., <code>www.example.com</code>, <code>example.com</code>, <code>m.example.com</code>, <code>blog.example.com</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type for the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
    ),
  ),
  'tlsPolicyName?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the TLS policy to apply to the load balancer.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> <p>For more information about load balancer TLS policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
})

export type CreateLoadBalancerRequest = typeof CreateLoadBalancerRequestSchema.infer

export const CreateLoadBalancerTlsCertificateResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateLoadBalancerTlsCertificateResult =
  typeof CreateLoadBalancerTlsCertificateResultSchema.infer

export const CreateLoadBalancerTlsCertificateRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The load balancer name where you want to create the SSL/TLS certificate.',
    ),
  ),
  certificateName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The SSL/TLS certificate name.</p> <p>You can have up to 10 certificates in your account at one time. Each Lightsail load balancer can have up to 2 certificates associated with it at one time. There is also an overall limit to the number of certificates that can be issue in a 365-day period. For more information, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Limits</a>.</p>',
    ),
  ),
  certificateDomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name (e.g., <code>example.com</code>) for your SSL/TLS certificate.',
    ),
  ),
  'certificateAlternativeNames?': type(DomainNameListSchema).and(
    type('unknown').describe(
      'An array of strings listing alternative domains and subdomains for your SSL/TLS certificate. Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in addition to the 1 primary domain). We do not support wildcards (e.g., <code>*.example.com</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateLoadBalancerTlsCertificateRequest =
  typeof CreateLoadBalancerTlsCertificateRequestSchema.infer

export const CreateRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateRelationalDatabaseResult = typeof CreateRelationalDatabaseResultSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveString = typeof SensitiveStringSchema.infer

export const CreateRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
    ),
  ),
  'availabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
    ),
  ),
  relationalDatabaseBlueprintId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The blueprint ID for your new database. A blueprint describes the major engine version of a database.</p> <p>You can get a list of database blueprints IDs by using the <code>get relational database blueprints</code> operation.</p>',
    ),
  ),
  relationalDatabaseBundleId: type(StringSchema).and(
    type('unknown').describe(
      '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p>',
    ),
  ),
  masterDatabaseName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, no database is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in MySQL, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, and <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, a database named <code>postgres</code> is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in PostgreSQL, see the SQL Key Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
    ),
  ),
  masterUsername: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name for the master user.</p> <p> <b>MySQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for MySQL.</p> </li> <li> <p>Must be 1 to 16 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, or <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for PostgreSQL.</p> </li> <li> <p>Must be 1 to 63 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
    ),
  ),
  'masterUserPassword?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
    ),
  ),
  'preferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created for your new database if automated backups are enabled.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. For more information about the preferred backup window time blocks for each region, see the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Working With Backups</a> guide in the Amazon Relational Database Service documentation.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'preferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur on your new database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
    ),
  ),
  'publiclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateRelationalDatabaseRequest = typeof CreateRelationalDatabaseRequestSchema.infer

export const CreateRelationalDatabaseFromSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateRelationalDatabaseFromSnapshotResult =
  typeof CreateRelationalDatabaseFromSnapshotResultSchema.infer

export const CreateRelationalDatabaseFromSnapshotRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
    ),
  ),
  'availabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
    ),
  ),
  'publiclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
    ),
  ),
  'relationalDatabaseSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the database snapshot from which to create your new database.',
    ),
  ),
  'relationalDatabaseBundleId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p> <p>When creating a new database from a snapshot, you cannot choose a bundle that is smaller than the bundle of the source database.</p>',
    ),
  ),
  'sourceRelationalDatabaseName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the source database.'),
  ),
  'restoreTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The date and time to restore your database from.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the database.</p> </li> <li> <p>Cannot be specified if the <code>use latest restorable time</code> parameter is <code>true</code>.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the restore time.</p> </li> </ul>',
    ),
  ),
  'useLatestRestorableTime?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether your database is restored from the latest backup time. A value of <code>true</code> restores from the latest backup time. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>restore time</code> parameter is provided.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateRelationalDatabaseFromSnapshotRequest =
  typeof CreateRelationalDatabaseFromSnapshotRequestSchema.infer

export const CreateRelationalDatabaseSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type CreateRelationalDatabaseSnapshotResult =
  typeof CreateRelationalDatabaseSnapshotResultSchema.infer

export const CreateRelationalDatabaseSnapshotRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database on which to base your new snapshot.'),
  ),
  relationalDatabaseSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name for your new database snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
    ),
  ),
})

export type CreateRelationalDatabaseSnapshotRequest =
  typeof CreateRelationalDatabaseSnapshotRequestSchema.infer

export const DeleteAlarmResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteAlarmResult = typeof DeleteAlarmResultSchema.infer

export const DeleteAlarmRequestSchema = type({
  alarmName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the alarm to delete.'),
  ),
})

export type DeleteAlarmRequest = typeof DeleteAlarmRequestSchema.infer

export const DeleteAutoSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteAutoSnapshotResult = typeof DeleteAutoSnapshotResultSchema.infer

export const AutoSnapshotDateSchema = type('string').and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)

export type AutoSnapshotDate = typeof AutoSnapshotDateSchema.infer

export const DeleteAutoSnapshotRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the source instance or disk from which to delete the automatic snapshot.',
    ),
  ),
  date: type(AutoSnapshotDateSchema).and(
    type('unknown').describe(
      'The date of the automatic snapshot to delete in <code>YYYY-MM-DD</code> format. Use the <code>get auto snapshots</code> operation to get the available automatic snapshots for a resource.',
    ),
  ),
})

export type DeleteAutoSnapshotRequest = typeof DeleteAutoSnapshotRequestSchema.infer

export const DeleteBucketResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteBucketResult = typeof DeleteBucketResultSchema.infer

export const DeleteBucketRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html">GetBuckets</a> action to get a list of bucket names that you can specify.</p>',
    ),
  ),
  'forceDelete?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean value that indicates whether to force delete the bucket.</p> <p>You must force delete the bucket if it has one of the following conditions:</p> <ul> <li> <p>The bucket is the origin of a distribution.</p> </li> <li> <p>The bucket has instances that were granted access to it using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.</p> </li> <li> <p>The bucket has objects.</p> </li> <li> <p>The bucket has access keys.</p> </li> </ul> <important> <p>Force deleting a bucket might impact other resources that rely on the bucket, such as instances, distributions, or software that use the issued access keys.</p> </important>',
    ),
  ),
})

export type DeleteBucketRequest = typeof DeleteBucketRequestSchema.infer

export const DeleteBucketAccessKeyResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteBucketAccessKeyResult = typeof DeleteBucketAccessKeyResultSchema.infer

export const DeleteBucketAccessKeyRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket that the access key belongs to.'),
  ),
  accessKeyId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID of the access key to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html">GetBucketAccessKeys</a> action to get a list of access key IDs that you can specify.</p>',
    ),
  ),
})

export type DeleteBucketAccessKeyRequest = typeof DeleteBucketAccessKeyRequestSchema.infer

export const DeleteCertificateResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteCertificateResult = typeof DeleteCertificateResultSchema.infer

export const DeleteCertificateRequestSchema = type({
  certificateName: type(CertificateNameSchema).and(
    type('unknown').describe(
      '<p>The name of the certificate to delete.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p>',
    ),
  ),
})

export type DeleteCertificateRequest = typeof DeleteCertificateRequestSchema.infer

export const DeleteContactMethodResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteContactMethodResult = typeof DeleteContactMethodResultSchema.infer

export const DeleteContactMethodRequestSchema = type({
  protocol: type(ContactProtocolSchema).and(
    type('unknown').describe(
      '<p>The protocol that will be deleted, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <note> <p>To delete an <code>Email</code> and an <code>SMS</code> contact method if you added both, you must run separate <code>DeleteContactMethod</code> actions to delete each protocol.</p> </note>',
    ),
  ),
})

export type DeleteContactMethodRequest = typeof DeleteContactMethodRequestSchema.infer

export const DeleteContainerImageResultSchema = type({})

export type DeleteContainerImageResult = typeof DeleteContainerImageResultSchema.infer

export const DeleteContainerImageRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      'The name of the container service for which to delete a registered container image.',
    ),
  ),
  image: type(StringSchema).and(
    type('unknown').describe(
      "<p>The name of the container image to delete from the container service.</p> <p>Use the <code>GetContainerImages</code> action to get the name of the container images that are registered to a container service.</p> <note> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, <code>:container-service-1.mystaticwebsite.1</code>. Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p> </note>",
    ),
  ),
})

export type DeleteContainerImageRequest = typeof DeleteContainerImageRequestSchema.infer

export const DeleteContainerServiceResultSchema = type({})

export type DeleteContainerServiceResult = typeof DeleteContainerServiceResultSchema.infer

export const DeleteContainerServiceRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service to delete.'),
  ),
})

export type DeleteContainerServiceRequest = typeof DeleteContainerServiceRequestSchema.infer

export const DeleteDiskResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteDiskResult = typeof DeleteDiskResultSchema.infer

export const DeleteDiskRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The unique name of the disk you want to delete (e.g., <code>my-disk</code>).',
    ),
  ),
  'forceDeleteAddOns?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value to indicate whether to delete all add-ons for the disk.',
    ),
  ),
})

export type DeleteDiskRequest = typeof DeleteDiskRequestSchema.infer

export const DeleteDiskSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteDiskSnapshotResult = typeof DeleteDiskSnapshotResultSchema.infer

export const DeleteDiskSnapshotRequestSchema = type({
  diskSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the disk snapshot you want to delete (e.g., <code>my-disk-snapshot</code>).',
    ),
  ),
})

export type DeleteDiskSnapshotRequest = typeof DeleteDiskSnapshotRequestSchema.infer

export const DeleteDistributionResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteDistributionResult = typeof DeleteDistributionResultSchema.infer

export const DeleteDistributionRequestSchema = type({
  'distributionName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution to delete.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
})

export type DeleteDistributionRequest = typeof DeleteDistributionRequestSchema.infer

export const DeleteDomainResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteDomainResult = typeof DeleteDomainResultSchema.infer

export const DeleteDomainRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe('The specific domain name to delete.'),
  ),
})

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeleteDomainEntryResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteDomainEntryResult = typeof DeleteDomainEntryResultSchema.infer

export const DeleteDomainEntryRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain entry to delete.'),
  ),
  domainEntry: type(DomainEntrySchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about your domain entries.',
    ),
  ),
})

export type DeleteDomainEntryRequest = typeof DeleteDomainEntryRequestSchema.infer

export const DeleteInstanceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteInstanceResult = typeof DeleteInstanceResultSchema.infer

export const DeleteInstanceRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance to delete.'),
  ),
  'forceDeleteAddOns?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value to indicate whether to delete all add-ons for the instance.',
    ),
  ),
})

export type DeleteInstanceRequest = typeof DeleteInstanceRequestSchema.infer

export const DeleteInstanceSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteInstanceSnapshotResult = typeof DeleteInstanceSnapshotResultSchema.infer

export const DeleteInstanceSnapshotRequestSchema = type({
  instanceSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the snapshot to delete.'),
  ),
})

export type DeleteInstanceSnapshotRequest = typeof DeleteInstanceSnapshotRequestSchema.infer

export const DeleteKeyPairResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteKeyPairResult = typeof DeleteKeyPairResultSchema.infer

export const DeleteKeyPairRequestSchema = type({
  keyPairName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the key pair to delete.'),
  ),
  'expectedFingerprint?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The RSA fingerprint of the Lightsail default key pair to delete.</p> <note> <p>The <code>expectedFingerprint</code> parameter is required only when specifying to delete a Lightsail default key pair.</p> </note>',
    ),
  ),
})

export type DeleteKeyPairRequest = typeof DeleteKeyPairRequestSchema.infer

export const DeleteKnownHostKeysResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteKnownHostKeysResult = typeof DeleteKnownHostKeysResultSchema.infer

export const DeleteKnownHostKeysRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the instance for which you want to reset the host key or certificate.',
    ),
  ),
})

export type DeleteKnownHostKeysRequest = typeof DeleteKnownHostKeysRequestSchema.infer

export const DeleteLoadBalancerResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteLoadBalancerResult = typeof DeleteLoadBalancerResultSchema.infer

export const DeleteLoadBalancerRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the load balancer you want to delete.'),
  ),
})

export type DeleteLoadBalancerRequest = typeof DeleteLoadBalancerRequestSchema.infer

export const DeleteLoadBalancerTlsCertificateResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteLoadBalancerTlsCertificateResult =
  typeof DeleteLoadBalancerTlsCertificateResultSchema.infer

export const DeleteLoadBalancerTlsCertificateRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The load balancer name.'),
  ),
  certificateName: type(ResourceNameSchema).and(
    type('unknown').describe('The SSL/TLS certificate name.'),
  ),
  'force?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, forces the deletion of an SSL/TLS certificate.</p> <p>There can be two certificates associated with a Lightsail load balancer: the primary and the backup. The <code>force</code> parameter is required when the primary SSL/TLS certificate is in use by an instance attached to the load balancer.</p>',
    ),
  ),
})

export type DeleteLoadBalancerTlsCertificateRequest =
  typeof DeleteLoadBalancerTlsCertificateRequestSchema.infer

export const DeleteRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteRelationalDatabaseResult = typeof DeleteRelationalDatabaseResultSchema.infer

export const DeleteRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database that you are deleting.'),
  ),
  'skipFinalSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Determines whether a final database snapshot is created before your database is deleted. If <code>true</code> is specified, no database snapshot is created. If <code>false</code> is specified, a database snapshot is created before your database is deleted.</p> <p>You must specify the <code>final relational database snapshot name</code> parameter if the <code>skip final snapshot</code> parameter is <code>false</code>.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'finalRelationalDatabaseSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the database snapshot created if <code>skip final snapshot</code> is <code>false</code>, which is the default value for that parameter.</p> <note> <p>Specifying this parameter and also specifying the <code>skip final snapshot</code> parameter to <code>true</code> results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
    ),
  ),
})

export type DeleteRelationalDatabaseRequest = typeof DeleteRelationalDatabaseRequestSchema.infer

export const DeleteRelationalDatabaseSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DeleteRelationalDatabaseSnapshotResult =
  typeof DeleteRelationalDatabaseSnapshotResultSchema.infer

export const DeleteRelationalDatabaseSnapshotRequestSchema = type({
  relationalDatabaseSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database snapshot that you are deleting.'),
  ),
})

export type DeleteRelationalDatabaseSnapshotRequest =
  typeof DeleteRelationalDatabaseSnapshotRequestSchema.infer

export const DetachCertificateFromDistributionResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DetachCertificateFromDistributionResult =
  typeof DetachCertificateFromDistributionResultSchema.infer

export const DetachCertificateFromDistributionRequestSchema = type({
  distributionName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution from which to detach the certificate.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
})

export type DetachCertificateFromDistributionRequest =
  typeof DetachCertificateFromDistributionRequestSchema.infer

export const DetachDiskResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DetachDiskResult = typeof DetachDiskResultSchema.infer

export const DetachDiskRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The unique name of the disk you want to detach from your instance (e.g., <code>my-disk</code>).',
    ),
  ),
})

export type DetachDiskRequest = typeof DetachDiskRequestSchema.infer

export const DetachInstancesFromLoadBalancerResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DetachInstancesFromLoadBalancerResult =
  typeof DetachInstancesFromLoadBalancerResultSchema.infer

export const DetachInstancesFromLoadBalancerRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Lightsail load balancer.'),
  ),
  instanceNames: type(ResourceNameListSchema).and(
    type('unknown').describe(
      'An array of strings containing the names of the instances you want to detach from the load balancer.',
    ),
  ),
})

export type DetachInstancesFromLoadBalancerRequest =
  typeof DetachInstancesFromLoadBalancerRequestSchema.infer

export const DetachStaticIpResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DetachStaticIpResult = typeof DetachStaticIpResultSchema.infer

export const DetachStaticIpRequestSchema = type({
  staticIpName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the static IP to detach from the instance.'),
  ),
})

export type DetachStaticIpRequest = typeof DetachStaticIpRequestSchema.infer

export const DisableAddOnResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type DisableAddOnResult = typeof DisableAddOnResultSchema.infer

export const DisableAddOnRequestSchema = type({
  addOnType: type(AddOnTypeSchema).and(type('unknown').describe('The add-on type to disable.')),
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the source resource for which to disable the add-on.'),
  ),
})

export type DisableAddOnRequest = typeof DisableAddOnRequestSchema.infer

export const DownloadDefaultKeyPairResultSchema = type({
  'publicKeyBase64?': type(Base64Schema).and(
    type('unknown').describe('A base64-encoded public key of the <code>ssh-rsa</code> type.'),
  ),
  'privateKeyBase64?': type(Base64Schema).and(
    type('unknown').describe('A base64-encoded RSA private key.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the default key pair was created.'),
  ),
})

export type DownloadDefaultKeyPairResult = typeof DownloadDefaultKeyPairResultSchema.infer

export const DownloadDefaultKeyPairRequestSchema = type({})

export type DownloadDefaultKeyPairRequest = typeof DownloadDefaultKeyPairRequestSchema.infer

export const EnableAddOnResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type EnableAddOnResult = typeof EnableAddOnResultSchema.infer

export const EnableAddOnRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the source resource for which to enable or modify the add-on.',
    ),
  ),
  addOnRequest: type(AddOnRequestSchema).and(
    type('unknown').describe('An array of strings representing the add-on to enable or modify.'),
  ),
})

export type EnableAddOnRequest = typeof EnableAddOnRequestSchema.infer

export const ExportSnapshotResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type ExportSnapshotResult = typeof ExportSnapshotResultSchema.infer

export const ExportSnapshotRequestSchema = type({
  sourceSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the instance or disk snapshot to be exported to Amazon EC2.',
    ),
  ),
})

export type ExportSnapshotRequest = typeof ExportSnapshotRequestSchema.infer

export const GetActiveNamesResultSchema = type({
  'activeNames?': type(StringListSchema).and(
    type('unknown').describe('The list of active names returned by the get active names request.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetActiveNames</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetActiveNamesResult = typeof GetActiveNamesResultSchema.infer

export const GetActiveNamesRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetActiveNames</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetActiveNamesRequest = typeof GetActiveNamesRequestSchema.infer

export const ResourceArnSchema = type('string').and(
  /^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)\/([a-zA-Z0-9-]+)$/,
)

export type ResourceArn = typeof ResourceArnSchema.infer

export const MonitoredResourceInfoSchema = type({
  'arn?': type(ResourceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource being monitored.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the Lightsail resource being monitored.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The Lightsail resource type of the resource being monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
    ),
  ),
}).describe(
  '<p>Describes resource being monitored by an alarm.</p> <p>An alarm is a way to monitor your Amazon Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
)

export type MonitoredResourceInfo = typeof MonitoredResourceInfoSchema.infer

export const ComparisonOperatorSchema = type(
  "'GreaterThanOrEqualToThreshold' | 'GreaterThanThreshold' | 'LessThanThreshold' | 'LessThanOrEqualToThreshold'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const MetricPeriodSchema = type('number.integer >= 60 & number.integer <= 86400')

export type MetricPeriod = typeof MetricPeriodSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const TreatMissingDataSchema = type("'breaching' | 'notBreaching' | 'ignore' | 'missing'")

export type TreatMissingData = typeof TreatMissingDataSchema.infer

export const MetricStatisticSchema = type(
  "'Minimum' | 'Maximum' | 'Sum' | 'Average' | 'SampleCount'",
)

export type MetricStatistic = typeof MetricStatisticSchema.infer

export const MetricNameSchema = type.enumerated(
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
)

export type MetricName = typeof MetricNameSchema.infer

export const AlarmStateSchema = type("'OK' | 'ALARM' | 'INSUFFICIENT_DATA'")

export type AlarmState = typeof AlarmStateSchema.infer

export const MetricUnitSchema = type.enumerated(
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
)

export type MetricUnit = typeof MetricUnitSchema.infer

export const ContactProtocolsListSchema = type(ContactProtocolSchema).array()

export type ContactProtocolsList = typeof ContactProtocolsListSchema.infer

export const NotificationTriggerListSchema = type(AlarmStateSchema).array()

export type NotificationTriggerList = typeof NotificationTriggerListSchema.infer

export const AlarmSchema = type({
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the alarm.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the alarm.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the alarm was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe('An object that lists information about the location of the alarm.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type (e.g., <code>Alarm</code>).'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail alarm. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'monitoredResourceInfo?': type(MonitoredResourceInfoSchema).and(
    type('unknown').describe(
      'An object that lists information about the resource monitored by the alarm.',
    ),
  ),
  'comparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'The arithmetic operation used when comparing the specified statistic and threshold.',
    ),
  ),
  'evaluationPeriods?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of periods over which data is compared to the specified threshold.',
    ),
  ),
  'period?': type(MetricPeriodSchema).and(
    type('unknown').describe('The period, in seconds, over which the statistic is applied.'),
  ),
  'threshold?': type(DoubleSchema).and(
    type('unknown').describe('The value against which the specified statistic is compared.'),
  ),
  'datapointsToAlarm?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of data points that must not within the specified threshold to trigger the alarm.',
    ),
  ),
  'treatMissingData?': type(TreatMissingDataSchema).and(
    type('unknown').describe(
      '<p>Specifies how the alarm handles missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul>',
    ),
  ),
  'statistic?': type(MetricStatisticSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric associated with the alarm.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
  'metricName?': type(MetricNameSchema).and(
    type('unknown').describe('The name of the metric associated with the alarm.'),
  ),
  'state?': type(AlarmStateSchema).and(
    type('unknown').describe(
      '<p>The current state of the alarm.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
    ),
  ),
  'unit?': type(MetricUnitSchema).and(
    type('unknown').describe('The unit of the metric associated with the alarm.'),
  ),
  'contactProtocols?': type(ContactProtocolsListSchema).and(
    type('unknown').describe(
      'The contact protocols for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.',
    ),
  ),
  'notificationTriggers?': type(NotificationTriggerListSchema).and(
    type('unknown').describe('The alarm states that trigger a notification.'),
  ),
  'notificationEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the alarm is enabled.'),
  ),
}).describe(
  '<p>Describes an alarm.</p> <p>An alarm is a way to monitor your Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
)

export type Alarm = typeof AlarmSchema.infer

export const AlarmsListSchema = type(AlarmSchema).array()

export type AlarmsList = typeof AlarmsListSchema.infer

export const GetAlarmsResultSchema = type({
  'alarms?': type(AlarmsListSchema).and(
    type('unknown').describe('An array of objects that describe the alarms.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetAlarms</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetAlarmsResult = typeof GetAlarmsResultSchema.infer

export const GetAlarmsRequestSchema = type({
  'alarmName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the alarm.</p> <p>Specify an alarm name to return information about a specific alarm.</p>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetAlarms</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'monitoredResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lightsail resource being monitored by the alarm.</p> <p>Specify a monitored resource name to return information about all alarms for a specific resource.</p>',
    ),
  ),
})

export type GetAlarmsRequest = typeof GetAlarmsRequestSchema.infer

export const AutoSnapshotStatusSchema = type("'Success' | 'Failed' | 'InProgress' | 'NotFound'")

export type AutoSnapshotStatus = typeof AutoSnapshotStatusSchema.infer

export const AttachedDiskSchema = type({
  'path?': type(StringSchema).and(
    type('unknown').describe('The path of the disk (e.g., <code>/dev/xvdf</code>).'),
  ),
  'sizeInGb?': type(IntegerSchema).and(type('unknown').describe('The size of the disk in GB.')),
}).describe(
  'Describes a block storage disk that is attached to an instance, and is included in an automatic snapshot.',
)

export type AttachedDisk = typeof AttachedDiskSchema.infer

export const AttachedDiskListSchema = type(AttachedDiskSchema).array()

export type AttachedDiskList = typeof AttachedDiskListSchema.infer

export const AutoSnapshotDetailsSchema = type({
  'date?': type(StringSchema).and(
    type('unknown').describe(
      'The date of the automatic snapshot in <code>YYYY-MM-DD</code> format.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the automatic snapshot was created.'),
  ),
  'status?': type(AutoSnapshotStatusSchema).and(
    type('unknown').describe('The status of the automatic snapshot.'),
  ),
  'fromAttachedDisks?': type(AttachedDiskListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the block storage disks attached to the instance when the automatic snapshot was created.',
    ),
  ),
}).describe('Describes an automatic snapshot.')

export type AutoSnapshotDetails = typeof AutoSnapshotDetailsSchema.infer

export const AutoSnapshotDetailsListSchema = type(AutoSnapshotDetailsSchema).array()

export type AutoSnapshotDetailsList = typeof AutoSnapshotDetailsListSchema.infer

export const GetAutoSnapshotsResultSchema = type({
  'resourceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the source instance or disk for the automatic snapshots.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The resource type (e.g., <code>Instance</code> or <code>Disk</code>).',
    ),
  ),
  'autoSnapshots?': type(AutoSnapshotDetailsListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the automatic snapshots that are available for the specified source instance or disk.',
    ),
  ),
})

export type GetAutoSnapshotsResult = typeof GetAutoSnapshotsResultSchema.infer

export const GetAutoSnapshotsRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the source instance or disk from which to get automatic snapshot information.',
    ),
  ),
})

export type GetAutoSnapshotsRequest = typeof GetAutoSnapshotsRequestSchema.infer

export const BlueprintTypeSchema = type("'os' | 'app'")

export type BlueprintType = typeof BlueprintTypeSchema.infer

export const InstancePlatformSchema = type("'LINUX_UNIX' | 'WINDOWS'")

export type InstancePlatform = typeof InstancePlatformSchema.infer

export const AppCategorySchema = type("'LfR'")

export type AppCategory = typeof AppCategorySchema.infer

export const BlueprintSchema = type({
  'blueprintId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID for the virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>).',
    ),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
    ),
  ),
  'group?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The group name of the blueprint (e.g., <code>amazon-linux</code>).'),
  ),
  'type?': type(BlueprintTypeSchema).and(
    type('unknown').describe(
      'The type of the blueprint (e.g., <code>os</code> or <code>app</code>).',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the blueprint.'),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the blueprint is active. Inactive blueprints are listed to support customers with existing instances but are not necessarily available for launch of new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.',
    ),
  ),
  'minPower?': type(IntegerSchema).and(
    type('unknown').describe(
      'The minimum bundle power required to run this blueprint. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500. <code>0</code> indicates that the blueprint runs on all instance sizes. ',
    ),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe(
      'The version number of the operating system, application, or stack (e.g., <code>2016.03.0</code>).',
    ),
  ),
  'versionCode?': type(StringSchema).and(type('unknown').describe('The version code.')),
  'productUrl?': type(StringSchema).and(
    type('unknown').describe('The product URL to learn more about the image or blueprint.'),
  ),
  'licenseUrl?': type(StringSchema).and(
    type('unknown').describe('The end-user license agreement URL for the image or blueprint.'),
  ),
  'platform?': type(InstancePlatformSchema).and(
    type('unknown').describe(
      'The operating system platform (either Linux/Unix-based or Windows Server-based) of the blueprint.',
    ),
  ),
  'appCategory?': type(AppCategorySchema).and(
    type('unknown').describe(
      '<p>Virtual computer blueprints that are supported by Lightsail for Research.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
}).describe('Describes a blueprint (a virtual private server image).')

export type Blueprint = typeof BlueprintSchema.infer

export const BlueprintListSchema = type(BlueprintSchema).array()

export type BlueprintList = typeof BlueprintListSchema.infer

export const GetBlueprintsResultSchema = type({
  'blueprints?': type(BlueprintListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs that contains information about the available blueprints.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetBlueprintsResult = typeof GetBlueprintsResultSchema.infer

export const GetBlueprintsRequestSchema = type({
  'includeInactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include inactive (unavailable) blueprints in the response of your request.',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'appCategory?': type(AppCategorySchema).and(
    type('unknown').describe(
      '<p>Returns a list of blueprints that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research blueprints.</p> </important>',
    ),
  ),
})

export type GetBlueprintsRequest = typeof GetBlueprintsRequestSchema.infer

export const AccessKeyListSchema = type(AccessKeySchema).array()

export type AccessKeyList = typeof AccessKeyListSchema.infer

export const GetBucketAccessKeysResultSchema = type({
  'accessKeys?': type(AccessKeyListSchema).and(
    type('unknown').describe('An object that describes the access keys for the specified bucket.'),
  ),
})

export type GetBucketAccessKeysResult = typeof GetBucketAccessKeysResultSchema.infer

export const GetBucketAccessKeysRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket for which to return access keys.'),
  ),
})

export type GetBucketAccessKeysRequest = typeof GetBucketAccessKeysRequestSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const BucketBundleSchema = type({
  'bundleId?': type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the bundle.')),
  'name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the bundle.')),
  'price?': type(FloatSchema).and(
    type('unknown').describe('The monthly price of the bundle, in US dollars.'),
  ),
  'storagePerMonthInGb?': type(IntegerSchema).and(
    type('unknown').describe('The storage size of the bundle, in GB.'),
  ),
  'transferPerMonthInGb?': type(IntegerSchema).and(
    type('unknown').describe('The monthly network transfer quota of the bundle.'),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the bundle is active. Use for a new or existing bucket.',
    ),
  ),
}).describe(
  '<p>Describes the specifications of a bundle that can be applied to an Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p>',
)

export type BucketBundle = typeof BucketBundleSchema.infer

export const BucketBundleListSchema = type(BucketBundleSchema).array()

export type BucketBundleList = typeof BucketBundleListSchema.infer

export const GetBucketBundlesResultSchema = type({
  'bundles?': type(BucketBundleListSchema).and(
    type('unknown').describe('An object that describes bucket bundles.'),
  ),
})

export type GetBucketBundlesResult = typeof GetBucketBundlesResultSchema.infer

export const GetBucketBundlesRequestSchema = type({
  'includeInactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
    ),
  ),
})

export type GetBucketBundlesRequest = typeof GetBucketBundlesRequestSchema.infer

export const BucketMetricNameSchema = type("'BucketSizeBytes' | 'NumberOfObjects'")

export type BucketMetricName = typeof BucketMetricNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const MetricDatapointSchema = type({
  'average?': type(DoubleSchema).and(type('unknown').describe('The average.')),
  'maximum?': type(DoubleSchema).and(type('unknown').describe('The maximum.')),
  'minimum?': type(DoubleSchema).and(type('unknown').describe('The minimum.')),
  'sampleCount?': type(DoubleSchema).and(type('unknown').describe('The sample count.')),
  'sum?': type(DoubleSchema).and(type('unknown').describe('The sum.')),
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp (e.g., <code>1479816991.349</code>).'),
  ),
  'unit?': type(MetricUnitSchema).and(type('unknown').describe('The unit. ')),
}).describe('Describes the metric data point.')

export type MetricDatapoint = typeof MetricDatapointSchema.infer

export const MetricDatapointListSchema = type(MetricDatapointSchema).array()

export type MetricDatapointList = typeof MetricDatapointListSchema.infer

export const GetBucketMetricDataResultSchema = type({
  'metricName?': type(BucketMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned.'),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetBucketMetricDataResult = typeof GetBucketMetricDataResultSchema.infer

export const MetricStatisticListSchema = type(MetricStatisticSchema).array()

export type MetricStatisticList = typeof MetricStatisticListSchema.infer

export const GetBucketMetricDataRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket for which to get metric data.'),
  ),
  metricName: type(BucketMetricNameSchema).and(
    type('unknown').describe(
      '<p>The metric for which you want to return information.</p> <p>Valid bucket metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <note> <p>These bucket metrics are reported once per day.</p> </note> <ul> <li> <p> <b> <code>BucketSizeBytes</code> </b> - The amount of data in bytes stored in a bucket. This value is calculated by summing the size of all objects in the bucket (including object versions), including the size of all parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Maximum</code>.</p> <p>Unit: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NumberOfObjects</code> </b> - The total number of objects stored in a bucket. This value is calculated by counting all objects in the bucket (including object versions) and the total number of parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Average</code>.</p> <p>Unit: The published unit is <code>Count</code>.</p> </li> </ul>',
    ),
  ),
  startTime: type(IsoDateSchema).and(
    type('unknown').describe('The timestamp indicating the earliest data to be returned.'),
  ),
  endTime: type(IsoDateSchema).and(
    type('unknown').describe('The timestamp indicating the latest data to be returned.'),
  ),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe(
      '<p>The granularity, in seconds, of the returned data points.</p> <note> <p>Bucket storage metrics are reported once per day. Therefore, you should specify a period of 86400 seconds, which is the number of seconds in a day.</p> </note>',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - The sum of all values submitted for the matching metric. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
  unit: type(MetricUnitSchema).and(
    type('unknown').describe(
      '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
    ),
  ),
})

export type GetBucketMetricDataRequest = typeof GetBucketMetricDataRequestSchema.infer

export const BucketListSchema = type(BucketSchema).array()

export type BucketList = typeof BucketListSchema.infer

export const AccountLevelBpaSyncStatusSchema = type(
  "'InSync' | 'Failed' | 'NeverSynced' | 'Defaulted'",
)

export type AccountLevelBpaSyncStatus = typeof AccountLevelBpaSyncStatusSchema.infer

export const BPAStatusMessageSchema = type(
  "'DEFAULTED_FOR_SLR_MISSING' | 'SYNC_ON_HOLD' | 'DEFAULTED_FOR_SLR_MISSING_ON_HOLD' | 'Unknown'",
)

export type BPAStatusMessage = typeof BPAStatusMessageSchema.infer

export const AccountLevelBpaSyncSchema = type({
  'status?': type(AccountLevelBpaSyncStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the account-level BPA synchronization.</p> <p>The following statuses are possible:</p> <ul> <li> <p> <code>InSync</code> - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration applies to your Lightsail buckets.</p> </li> <li> <p> <code>NeverSynced</code> - Synchronization has not yet happened. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Failed</code> - Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Defaulted</code> - Synchronization failed and account-level BPA for your Lightsail buckets is defaulted to <i>active</i>.</p> </li> </ul> <note> <p>You might need to complete further actions if the status is <code>Failed</code> or <code>Defaulted</code>. The <code>message</code> parameter provides more information for those statuses.</p> </note>',
    ),
  ),
  'lastSyncedAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp of when the account-level BPA configuration was last synchronized. This value is null when the account-level BPA configuration has not been synchronized.',
    ),
  ),
  'message?': type(BPAStatusMessageSchema).and(
    type('unknown').describe(
      '<p>A message that provides a reason for a <code>Failed</code> or <code>Defaulted</code> synchronization status.</p> <p>The following messages are possible:</p> <ul> <li> <p> <code>SYNC_ON_HOLD</code> - The synchronization has not yet happened. This status message occurs immediately after you create your first Lightsail bucket. This status message should change after the first synchronization happens, approximately 1 hour after the first bucket is created.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. The account-level BPA configuration for your Lightsail buckets is defaulted to <i>active</i> until the synchronization can occur. This means that all your buckets are private and not publicly accessible. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING_ON_HOLD</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. Account-level BPA is not yet configured for your Lightsail buckets. Therefore, only the bucket access permissions and individual object access permissions apply to your Lightsail buckets. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>Unknown</code> - The reason that synchronization failed is unknown. Contact Amazon Web Services Support for more information.</p> </li> </ul>',
    ),
  ),
  'bpaImpactsLightsail?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether account-level block public access is affecting your Lightsail buckets.',
    ),
  ),
}).describe(
  '<p>Describes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access (BPA) feature for your Lightsail buckets.</p> <p>The account-level BPA feature of Amazon S3 provides centralized controls to limit public access to all Amazon S3 buckets in an account. BPA can make all Amazon S3 buckets in an Amazon Web Services account private regardless of the individual bucket and object permissions that are configured. Lightsail buckets take into account the Amazon S3 account-level BPA configuration when allowing or denying public access. To do this, Lightsail periodically fetches the account-level BPA configuration from Amazon S3. When the account-level BPA status is <code>InSync</code>, the Amazon S3 account-level BPA configuration is synchronized and it applies to your Lightsail buckets. For more information about Amazon Simple Storage Service account-level BPA and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type AccountLevelBpaSync = typeof AccountLevelBpaSyncSchema.infer

export const GetBucketsResultSchema = type({
  'buckets?': type(BucketListSchema).and(
    type('unknown').describe('An array of objects that describe buckets.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBuckets</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
  'accountLevelBpaSync?': type(AccountLevelBpaSyncSchema).and(
    type('unknown').describe(
      '<p>An object that describes the synchronization status of the Amazon S3 account-level block public access feature for your Lightsail buckets.</p> <p>For more information about this feature and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a>.</p>',
    ),
  ),
})

export type GetBucketsResult = typeof GetBucketsResultSchema.infer

export const GetBucketsRequestSchema = type({
  'bucketName?': type(BucketNameSchema).and(
    type('unknown').describe(
      '<p>The name of the bucket for which to return information.</p> <p>When omitted, the response includes all of your buckets in the Amazon Web Services Region where the request is made.</p>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBuckets</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'includeConnectedResources?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include Lightsail instances that were given access to the bucket using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.',
    ),
  ),
})

export type GetBucketsRequest = typeof GetBucketsRequestSchema.infer

export const InstancePlatformListSchema = type(InstancePlatformSchema).array()

export type InstancePlatformList = typeof InstancePlatformListSchema.infer

export const AppCategoryListSchema = type(AppCategorySchema).array()

export type AppCategoryList = typeof AppCategoryListSchema.infer

export const BundleSchema = type({
  'price?': type(FloatSchema).and(
    type('unknown').describe('The price in US dollars (e.g., <code>5.0</code>) of the bundle.'),
  ),
  'cpuCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of vCPUs included in the bundle (e.g., <code>2</code>).'),
  ),
  'diskSizeInGb?': type(IntegerSchema).and(
    type('unknown').describe('The size of the SSD (e.g., <code>30</code>).'),
  ),
  'bundleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The bundle ID (e.g., <code>micro_1_0</code>).'),
  ),
  'instanceType?': type(StringSchema).and(
    type('unknown').describe('The Amazon EC2 instance type (e.g., <code>t2.micro</code>).'),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the bundle is active.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('A friendly name for the bundle (e.g., <code>Micro</code>).'),
  ),
  'power?': type(IntegerSchema).and(
    type('unknown').describe(
      "A numeric value that represents the power of the bundle (e.g., <code>500</code>). You can use the bundle's power value in conjunction with a blueprint's minimum power value to determine whether the blueprint will run on the bundle. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500.",
    ),
  ),
  'ramSizeInGb?': type(FloatSchema).and(
    type('unknown').describe('The amount of RAM in GB (e.g., <code>2.0</code>).'),
  ),
  'transferPerMonthInGb?': type(IntegerSchema).and(
    type('unknown').describe('The data transfer rate per month in GB (e.g., <code>2000</code>).'),
  ),
  'supportedPlatforms?': type(InstancePlatformListSchema).and(
    type('unknown').describe(
      'The operating system platform (Linux/Unix-based or Windows Server-based) that the bundle supports. You can only launch a <code>WINDOWS</code> bundle on a blueprint that supports the <code>WINDOWS</code> platform. <code>LINUX_UNIX</code> blueprints require a <code>LINUX_UNIX</code> bundle.',
    ),
  ),
  'supportedAppCategories?': type(AppCategoryListSchema).and(
    type('unknown').describe(
      '<p>Virtual computer blueprints that are supported by a Lightsail for Research bundle.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
}).describe(
  'Describes a bundle, which is a set of specs describing your virtual private server (or <i>instance</i>).',
)

export type Bundle = typeof BundleSchema.infer

export const BundleListSchema = type(BundleSchema).array()

export type BundleList = typeof BundleListSchema.infer

export const GetBundlesResultSchema = type({
  'bundles?': type(BundleListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs that contains information about the available bundles.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetBundlesResult = typeof GetBundlesResultSchema.infer

export const GetBundlesRequestSchema = type({
  'includeInactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'appCategory?': type(AppCategorySchema).and(
    type('unknown').describe(
      '<p>Returns a list of bundles that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research bundles.</p> </important>',
    ),
  ),
})

export type GetBundlesRequest = typeof GetBundlesRequestSchema.infer

export const CertificateSummaryListSchema = type(CertificateSummarySchema).array()

export type CertificateSummaryList = typeof CertificateSummaryListSchema.infer

export const GetCertificatesResultSchema = type({
  'certificates?': type(CertificateSummaryListSchema).and(
    type('unknown').describe('An object that describes certificates.'),
  ),
})

export type GetCertificatesResult = typeof GetCertificatesResultSchema.infer

export const CertificateStatusListSchema = type(CertificateStatusSchema).array()

export type CertificateStatusList = typeof CertificateStatusListSchema.infer

export const IncludeCertificateDetailsSchema = type('boolean')

export type IncludeCertificateDetails = typeof IncludeCertificateDetailsSchema.infer

export const GetCertificatesRequestSchema = type({
  'certificateStatuses?': type(CertificateStatusListSchema).and(
    type('unknown').describe(
      '<p>The status of the certificates for which to return information.</p> <p>For example, specify <code>ISSUED</code> to return only certificates with an <code>ISSUED</code> status.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made, regardless of their current status.</p>',
    ),
  ),
  'includeCertificateDetails?': type(IncludeCertificateDetailsSchema).and(
    type('unknown').describe(
      '<p>Indicates whether to include detailed information about the certificates in the response.</p> <p>When omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain names, and tags.</p>',
    ),
  ),
  'certificateName?': type(CertificateNameSchema).and(
    type('unknown').describe(
      '<p>The name for the certificate for which to return information.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made.</p>',
    ),
  ),
})

export type GetCertificatesRequest = typeof GetCertificatesRequestSchema.infer

export const RecordStateSchema = type("'Started' | 'Succeeded' | 'Failed'")

export type RecordState = typeof RecordStateSchema.infer

export const CloudFormationStackRecordSourceTypeSchema = type("'ExportSnapshotRecord'")

export type CloudFormationStackRecordSourceType =
  typeof CloudFormationStackRecordSourceTypeSchema.infer

export const CloudFormationStackRecordSourceInfoSchema = type({
  'resourceType?': type(CloudFormationStackRecordSourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
    ),
  ),
  'name?': type(NonEmptyStringSchema).and(type('unknown').describe('The name of the record.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the export snapshot record.'),
  ),
}).describe(
  'Describes the source of a CloudFormation stack record (i.e., the export snapshot record).',
)

export type CloudFormationStackRecordSourceInfo =
  typeof CloudFormationStackRecordSourceInfoSchema.infer

export const CloudFormationStackRecordSourceInfoListSchema = type(
  CloudFormationStackRecordSourceInfoSchema,
).array()

export type CloudFormationStackRecordSourceInfoList =
  typeof CloudFormationStackRecordSourceInfoListSchema.infer

export const DestinationInfoSchema = type({
  'id?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the resource created at the destination.'),
  ),
  'service?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The destination service of the record.'),
  ),
}).describe('Describes the destination of a record.')

export type DestinationInfo = typeof DestinationInfoSchema.infer

export const CloudFormationStackRecordSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the CloudFormation stack record. It starts with <code>CloudFormationStackRecord</code> followed by a GUID.',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the CloudFormation stack record.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the CloudFormation stack record was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'A list of objects describing the Availability Zone and Amazon Web Services Region of the CloudFormation stack record.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type (e.g., <code>CloudFormationStackRecord</code>).',
    ),
  ),
  'state?': type(RecordStateSchema).and(
    type('unknown').describe('The current state of the CloudFormation stack record.'),
  ),
  'sourceInfo?': type(CloudFormationStackRecordSourceInfoListSchema).and(
    type('unknown').describe(
      'A list of objects describing the source of the CloudFormation stack record.',
    ),
  ),
  'destinationInfo?': type(DestinationInfoSchema).and(
    type('unknown').describe(
      'A list of objects describing the destination service, which is AWS CloudFormation, and the Amazon Resource Name (ARN) of the AWS CloudFormation stack.',
    ),
  ),
}).describe(
  '<p>Describes a CloudFormation stack record created as a result of the <code>create cloud formation stack</code> action.</p> <p>A CloudFormation stack record provides information about the AWS CloudFormation stack used to create a new Amazon Elastic Compute Cloud instance from an exported Lightsail instance snapshot.</p>',
)

export type CloudFormationStackRecord = typeof CloudFormationStackRecordSchema.infer

export const CloudFormationStackRecordListSchema = type(CloudFormationStackRecordSchema).array()

export type CloudFormationStackRecordList = typeof CloudFormationStackRecordListSchema.infer

export const GetCloudFormationStackRecordsResultSchema = type({
  'cloudFormationStackRecords?': type(CloudFormationStackRecordListSchema).and(
    type('unknown').describe('A list of objects describing the CloudFormation stack records.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetCloudFormationStackRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetCloudFormationStackRecordsResult =
  typeof GetCloudFormationStackRecordsResultSchema.infer

export const GetCloudFormationStackRecordsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetClouFormationStackRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetCloudFormationStackRecordsRequest =
  typeof GetCloudFormationStackRecordsRequestSchema.infer

export const ContactMethodStatusSchema = type("'PendingVerification' | 'Valid' | 'Invalid'")

export type ContactMethodStatus = typeof ContactMethodStatusSchema.infer

export const ContactMethodSchema = type({
  'contactEndpoint?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The destination of the contact method, such as an email address or a mobile phone number.',
    ),
  ),
  'status?': type(ContactMethodStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the contact method.</p> <p>A contact method has the following possible status:</p> <ul> <li> <p> <code>PendingVerification</code> - The contact method has not yet been verified, and the verification has not yet expired.</p> </li> <li> <p> <code>Valid</code> - The contact method has been verified.</p> </li> <li> <p> <code>InValid</code> - An attempt was made to verify the contact method, but the verification has expired.</p> </li> </ul>',
    ),
  ),
  'protocol?': type(ContactProtocolSchema).and(
    type('unknown').describe(
      'The protocol of the contact method, such as email or SMS (text messaging).',
    ),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the contact method.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the contact method.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the contact method was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'An object that describes the location of the contact method, such as the Amazon Web Services Region and Availability Zone.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type (e.g., <code>ContactMethod</code>).'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail contact method. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
}).describe(
  '<p>Describes a contact method.</p> <p>A contact method is a way to send you notifications. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
)

export type ContactMethod = typeof ContactMethodSchema.infer

export const ContactMethodsListSchema = type(ContactMethodSchema).array()

export type ContactMethodsList = typeof ContactMethodsListSchema.infer

export const GetContactMethodsResultSchema = type({
  'contactMethods?': type(ContactMethodsListSchema).and(
    type('unknown').describe('An array of objects that describe the contact methods.'),
  ),
})

export type GetContactMethodsResult = typeof GetContactMethodsResultSchema.infer

export const GetContactMethodsRequestSchema = type({
  'protocols?': type(ContactProtocolsListSchema).and(
    type('unknown').describe(
      '<p>The protocols used to send notifications, such as <code>Email</code>, or <code>SMS</code> (text messaging).</p> <p>Specify a protocol in your request to return information about a specific contact method protocol.</p>',
    ),
  ),
})

export type GetContactMethodsRequest = typeof GetContactMethodsRequestSchema.infer

export const ContainerServiceMetadataEntrySchema = type({ '[string]': StringSchema })

export type ContainerServiceMetadataEntry = typeof ContainerServiceMetadataEntrySchema.infer

export const ContainerServiceMetadataEntryListSchema = type(
  ContainerServiceMetadataEntrySchema,
).array()

export type ContainerServiceMetadataEntryList = typeof ContainerServiceMetadataEntryListSchema.infer

export const GetContainerAPIMetadataResultSchema = type({
  'metadata?': type(ContainerServiceMetadataEntryListSchema).and(
    type('unknown').describe(
      'Metadata about Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
    ),
  ),
})

export type GetContainerAPIMetadataResult = typeof GetContainerAPIMetadataResultSchema.infer

export const GetContainerAPIMetadataRequestSchema = type({})

export type GetContainerAPIMetadataRequest = typeof GetContainerAPIMetadataRequestSchema.infer

export const ContainerImageSchema = type({
  'image?': type(StringSchema).and(type('unknown').describe('The name of the container image.')),
  'digest?': type(StringSchema).and(type('unknown').describe('The digest of the container image.')),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the container image was created.'),
  ),
}).describe(
  'Describes a container image that is registered to an Amazon Lightsail container service.',
)

export type ContainerImage = typeof ContainerImageSchema.infer

export const ContainerImageListSchema = type(ContainerImageSchema).array()

export type ContainerImageList = typeof ContainerImageListSchema.infer

export const GetContainerImagesResultSchema = type({
  'containerImages?': type(ContainerImageListSchema).and(
    type('unknown').describe(
      'An array of objects that describe container images that are registered to the container service.',
    ),
  ),
})

export type GetContainerImagesResult = typeof GetContainerImagesResultSchema.infer

export const GetContainerImagesRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      'The name of the container service for which to return registered container images.',
    ),
  ),
})

export type GetContainerImagesRequest = typeof GetContainerImagesRequestSchema.infer

export const ContainerServiceLogEventSchema = type({
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the container service log event was created.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message of the container service log event.'),
  ),
}).describe('Describes the log events of a container of an Amazon Lightsail container service.')

export type ContainerServiceLogEvent = typeof ContainerServiceLogEventSchema.infer

export const ContainerServiceLogEventListSchema = type(ContainerServiceLogEventSchema).array()

export type ContainerServiceLogEventList = typeof ContainerServiceLogEventListSchema.infer

export const GetContainerLogResultSchema = type({
  'logEvents?': type(ContainerServiceLogEventListSchema).and(
    type('unknown').describe('An array of objects that describe the log events of a container.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetContainerLog</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetContainerLogResult = typeof GetContainerLogResultSchema.infer

export const GetContainerLogRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service for which to get a container log.'),
  ),
  containerName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the container that is either running or previously ran on the container service for which to return a log.',
    ),
  ),
  'startTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The start of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
  'endTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
  'filterPattern?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The pattern to use to filter the returned log events to a specific term.</p> <p>The following are a few examples of filter patterns that you can specify:</p> <ul> <li> <p>To return all log events, specify a filter pattern of <code>""</code>.</p> </li> <li> <p>To exclude log events that contain the <code>ERROR</code> term, and return all other log events, specify a filter pattern of <code>"-ERROR"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> term, specify a filter pattern of <code>"ERROR"</code>.</p> </li> <li> <p>To return log events that contain both the <code>ERROR</code> and <code>Exception</code> terms, specify a filter pattern of <code>"ERROR Exception"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> <i>or</i> the <code>Exception</code> term, specify a filter pattern of <code>"?ERROR ?Exception"</code>.</p> </li> </ul>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetContainerLog</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetContainerLogRequest = typeof GetContainerLogRequestSchema.infer

export const ContainerServiceDeploymentListSchema = type(ContainerServiceDeploymentSchema).array()

export type ContainerServiceDeploymentList = typeof ContainerServiceDeploymentListSchema.infer

export const GetContainerServiceDeploymentsResultSchema = type({
  'deployments?': type(ContainerServiceDeploymentListSchema).and(
    type('unknown').describe(
      'An array of objects that describe deployments for a container service.',
    ),
  ),
})

export type GetContainerServiceDeploymentsResult =
  typeof GetContainerServiceDeploymentsResultSchema.infer

export const GetContainerServiceDeploymentsRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service for which to return deployments.'),
  ),
})

export type GetContainerServiceDeploymentsRequest =
  typeof GetContainerServiceDeploymentsRequestSchema.infer

export const ContainerServiceMetricNameSchema = type("'CPUUtilization' | 'MemoryUtilization'")

export type ContainerServiceMetricName = typeof ContainerServiceMetricNameSchema.infer

export const GetContainerServiceMetricDataResultSchema = type({
  'metricName?': type(ContainerServiceMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned. '),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetContainerServiceMetricDataResult =
  typeof GetContainerServiceMetricDataResultSchema.infer

export const GetContainerServiceMetricDataRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service for which to get metric data.'),
  ),
  metricName: type(ContainerServiceMetricNameSchema).and(
    type('unknown').describe(
      '<p>The metric for which you want to return information.</p> <p>Valid container service metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <ul> <li> <p> <code>CPUUtilization</code> - The average percentage of compute units that are currently in use across all nodes of the container service. This metric identifies the processing power required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> <li> <p> <code>MemoryUtilization</code> - The average percentage of available memory that is currently in use across all nodes of the container service. This metric identifies the memory required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> </ul>',
    ),
  ),
  startTime: type(IsoDateSchema).and(
    type('unknown').describe('The start time of the time period.'),
  ),
  endTime: type(IsoDateSchema).and(type('unknown').describe('The end time of the time period.')),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe(
      '<p>The granularity, in seconds, of the returned data points.</p> <p>All container service metric data is available in 5-minute (300 seconds) granularity.</p>',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
})

export type GetContainerServiceMetricDataRequest =
  typeof GetContainerServiceMetricDataRequestSchema.infer

export const ContainerServicePowerSchema = type({
  'powerId?': type(StringSchema).and(
    type('unknown').describe('The ID of the power (e.g., <code>nano-1</code>).'),
  ),
  'price?': type(FloatSchema).and(
    type('unknown').describe('The monthly price of the power in USD.'),
  ),
  'cpuCount?': type(FloatSchema).and(
    type('unknown').describe('The number of vCPUs included in the power.'),
  ),
  'ramSizeInGb?': type(FloatSchema).and(
    type('unknown').describe('The amount of RAM (in GB) of the power.'),
  ),
  'name?': type(StringSchema).and(
    type('unknown').describe('The friendly name of the power (e.g., <code>nano</code>).'),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the power is active and can be specified for container services.',
    ),
  ),
}).describe(
  '<p>Describes the powers that can be specified for an Amazon Lightsail container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
)

export type ContainerServicePower = typeof ContainerServicePowerSchema.infer

export const ContainerServicePowerListSchema = type(ContainerServicePowerSchema).array()

export type ContainerServicePowerList = typeof ContainerServicePowerListSchema.infer

export const GetContainerServicePowersResultSchema = type({
  'powers?': type(ContainerServicePowerListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the powers that can be specified for a container service.',
    ),
  ),
})

export type GetContainerServicePowersResult = typeof GetContainerServicePowersResultSchema.infer

export const GetContainerServicePowersRequestSchema = type({})

export type GetContainerServicePowersRequest = typeof GetContainerServicePowersRequestSchema.infer

export const ContainerServiceListSchema = type(ContainerServiceSchema).array()

export type ContainerServiceList = typeof ContainerServiceListSchema.infer

export const ContainerServicesListResultSchema = type({
  'containerServices?': type(ContainerServiceListSchema).and(
    type('unknown').describe('An array of objects that describe one or more container services.'),
  ),
})

export type ContainerServicesListResult = typeof ContainerServicesListResultSchema.infer

export const GetContainerServicesRequestSchema = type({
  'serviceName?': type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the container service for which to return information.</p> <p>When omitted, the response includes all of your container services in the Amazon Web Services Region where the request is made.</p>',
    ),
  ),
})

export type GetContainerServicesRequest = typeof GetContainerServicesRequestSchema.infer

export const PricingUnitSchema = type("'GB' | 'Hrs' | 'GB-Mo' | 'Bundles' | 'Queries'")

export type PricingUnit = typeof PricingUnitSchema.infer

export const CurrencySchema = type("'USD'")

export type Currency = typeof CurrencySchema.infer

export const TimePeriodSchema = type({
  'start?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Lightsail for Research retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
    ),
  ),
  'end?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Lightsail for Research retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
    ),
  ),
}).describe(
  'Sets the start date and end date for retrieving a cost estimate. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
)

export type TimePeriod = typeof TimePeriodSchema.infer

export const EstimateByTimeSchema = type({
  'usageCost?': type(DoubleSchema).and(
    type('unknown').describe("The amount of cost or usage that's measured for the cost estimate."),
  ),
  'pricingUnit?': type(PricingUnitSchema).and(
    type('unknown').describe("The unit of measurement that's used for the cost estimate."),
  ),
  'unit?': type(DoubleSchema).and(
    type('unknown').describe(
      'The number of pricing units used to calculate the total number of hours. For example, 1 unit equals 1 hour.',
    ),
  ),
  'currency?': type(CurrencySchema).and(
    type('unknown').describe('The currency of the estimate in USD.'),
  ),
  'timePeriod?': type(TimePeriodSchema).and(
    type('unknown').describe(
      'The period of time, in days, that an estimate covers. The period has a start date and an end date. The start date must come before the end date.',
    ),
  ),
}).describe("An estimate that's associated with a time period. ")

export type EstimateByTime = typeof EstimateByTimeSchema.infer

export const EstimatesByTimeSchema = type(EstimateByTimeSchema).array()

export type EstimatesByTime = typeof EstimatesByTimeSchema.infer

export const CostEstimateSchema = type({
  'usageType?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The types of usage that are included in the estimate, such as costs, usage, or data transfer.',
    ),
  ),
  'resultsByTime?': type(EstimatesByTimeSchema).and(
    type('unknown').describe("The cost estimate result that's associated with a time period."),
  ),
}).describe('Describes the estimated cost for resources in your Lightsail for Research account.')

export type CostEstimate = typeof CostEstimateSchema.infer

export const CostEstimatesSchema = type(CostEstimateSchema).array()

export type CostEstimates = typeof CostEstimatesSchema.infer

export const ResourceBudgetEstimateSchema = type({
  'resourceName?': type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource the budget will track.'),
  ),
  'costEstimates?': type(CostEstimatesSchema).and(
    type('unknown').describe('The cost estimate for the specified budget.'),
  ),
  'startTime?': type(IsoDateSchema).and(type('unknown').describe('The estimate start time.')),
  'endTime?': type(IsoDateSchema).and(type('unknown').describe('The estimate end time.')),
}).describe('Describes the estimated cost or usage that a budget tracks.')

export type ResourceBudgetEstimate = typeof ResourceBudgetEstimateSchema.infer

export const ResourcesBudgetEstimateSchema = type(ResourceBudgetEstimateSchema).array()

export type ResourcesBudgetEstimate = typeof ResourcesBudgetEstimateSchema.infer

export const GetCostEstimateResultSchema = type({
  'resourcesBudgetEstimate?': type(ResourcesBudgetEstimateSchema).and(
    type('unknown').describe("Returns the estimate's forecasted cost or usage."),
  ),
})

export type GetCostEstimateResult = typeof GetCostEstimateResultSchema.infer

export const GetCostEstimateRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
  startTime: type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The cost estimate start time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
  endTime: type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The cost estimate end time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
})

export type GetCostEstimateRequest = typeof GetCostEstimateRequestSchema.infer

export const AddOnSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the add-on.')),
  'status?': type(StringSchema).and(type('unknown').describe('The status of the add-on.')),
  'snapshotTimeOfDay?': type(TimeOfDaySchema).and(
    type('unknown').describe(
      '<p>The daily time when an automatic snapshot is created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
    ),
  ),
  'nextSnapshotTimeOfDay?': type(TimeOfDaySchema).and(
    type('unknown').describe(
      '<p>The next daily time an automatic snapshot will be created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
    ),
  ),
  'threshold?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The trigger threshold of the action.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
  'duration?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The amount of idle time in minutes after which your virtual computer will automatically stop.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
}).describe('Describes an add-on that is enabled for an Amazon Lightsail resource.')

export type AddOn = typeof AddOnSchema.infer

export const AddOnListSchema = type(AddOnSchema).array()

export type AddOnList = typeof AddOnListSchema.infer

export const DiskStateSchema = type("'pending' | 'error' | 'available' | 'in-use' | 'unknown'")

export type DiskState = typeof DiskStateSchema.infer

export const AutoMountStatusSchema = type("'Failed' | 'Pending' | 'Mounted' | 'NotMounted'")

export type AutoMountStatus = typeof AutoMountStatusSchema.infer

export const DiskSchema = type({
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The unique name of the disk.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the disk.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the disk was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe('The AWS Region and Availability Zone where the disk is located.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type (e.g., <code>Disk</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'addOns?': type(AddOnListSchema).and(
    type('unknown').describe('An array of objects representing the add-ons enabled on the disk.'),
  ),
  'sizeInGb?': type(IntegerSchema).and(type('unknown').describe('The size of the disk in GB.')),
  'isSystemDisk?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
    ),
  ),
  'iops?': type(IntegerSchema).and(
    type('unknown').describe('The input/output operations per second (IOPS) of the disk.'),
  ),
  'path?': type(StringSchema).and(type('unknown').describe('The disk path.')),
  'state?': type(DiskStateSchema).and(
    type('unknown').describe('Describes the status of the disk.'),
  ),
  'attachedTo?': type(ResourceNameSchema).and(
    type('unknown').describe('The resources to which the disk is attached.'),
  ),
  'isAttached?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the disk is attached.'),
  ),
  'attachmentState?': type(StringSchema).and(
    type('unknown').describe(
      '<p>(Deprecated) The attachment state of the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter returned <code>attached</code> for system disks in the API response. It is now deprecated, but still included in the response. Use <code>isAttached</code> instead.</p> </note>',
    ),
  ),
  'gbInUse?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>(Deprecated) The number of GB in use by the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
    ),
  ),
  'autoMountStatus?': type(AutoMountStatusSchema).and(
    type('unknown').describe(
      '<p>The status of automatically mounting a storage disk to a virtual computer.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
    ),
  ),
}).describe('Describes a block storage disk.')

export type Disk = typeof DiskSchema.infer

export const GetDiskResultSchema = type({
  'disk?': type(DiskSchema).and(
    type('unknown').describe('An object containing information about the disk.'),
  ),
})

export type GetDiskResult = typeof GetDiskResultSchema.infer

export const GetDiskRequestSchema = type({
  diskName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the disk (e.g., <code>my-disk</code>).'),
  ),
})

export type GetDiskRequest = typeof GetDiskRequestSchema.infer

export const DiskSnapshotStateSchema = type("'pending' | 'completed' | 'error' | 'unknown'")

export type DiskSnapshotState = typeof DiskSnapshotStateSchema.infer

export const DiskSnapshotSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the disk snapshot.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the disk snapshot was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The AWS Region and Availability Zone where the disk snapshot was created.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type (e.g., <code>DiskSnapshot</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'sizeInGb?': type(IntegerSchema).and(type('unknown').describe('The size of the disk in GB.')),
  'state?': type(DiskSnapshotStateSchema).and(
    type('unknown').describe('The status of the disk snapshot operation.'),
  ),
  'progress?': type(StringSchema).and(type('unknown').describe('The progress of the snapshot.')),
  'fromDiskName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The unique name of the source disk from which the disk snapshot was created.',
    ),
  ),
  'fromDiskArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source disk from which the disk snapshot was created.',
    ),
  ),
  'fromInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The unique name of the source instance from which the disk (system volume) snapshot was created.',
    ),
  ),
  'fromInstanceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source instance from which the disk (system volume) snapshot was created.',
    ),
  ),
  'isFromAutoSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
    ),
  ),
}).describe('Describes a block storage disk snapshot.')

export type DiskSnapshot = typeof DiskSnapshotSchema.infer

export const GetDiskSnapshotResultSchema = type({
  'diskSnapshot?': type(DiskSnapshotSchema).and(
    type('unknown').describe('An object containing information about the disk snapshot.'),
  ),
})

export type GetDiskSnapshotResult = typeof GetDiskSnapshotResultSchema.infer

export const GetDiskSnapshotRequestSchema = type({
  diskSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
    ),
  ),
})

export type GetDiskSnapshotRequest = typeof GetDiskSnapshotRequestSchema.infer

export const DiskSnapshotListSchema = type(DiskSnapshotSchema).array()

export type DiskSnapshotList = typeof DiskSnapshotListSchema.infer

export const GetDiskSnapshotsResultSchema = type({
  'diskSnapshots?': type(DiskSnapshotListSchema).and(
    type('unknown').describe(
      'An array of objects containing information about all block storage disk snapshots.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDiskSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetDiskSnapshotsResult = typeof GetDiskSnapshotsResultSchema.infer

export const GetDiskSnapshotsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDiskSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetDiskSnapshotsRequest = typeof GetDiskSnapshotsRequestSchema.infer

export const DiskListSchema = type(DiskSchema).array()

export type DiskList = typeof DiskListSchema.infer

export const GetDisksResultSchema = type({
  'disks?': type(DiskListSchema).and(
    type('unknown').describe(
      'An array of objects containing information about all block storage disks.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDisks</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetDisksResult = typeof GetDisksResultSchema.infer

export const GetDisksRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDisks</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetDisksRequest = typeof GetDisksRequestSchema.infer

export const DistributionBundleSchema = type({
  'bundleId?': type(StringSchema).and(type('unknown').describe('The ID of the bundle.')),
  'name?': type(StringSchema).and(type('unknown').describe('The name of the distribution bundle.')),
  'price?': type(FloatSchema).and(
    type('unknown').describe('The monthly price, in US dollars, of the bundle.'),
  ),
  'transferPerMonthInGb?': type(IntegerSchema).and(
    type('unknown').describe('The monthly network transfer quota of the bundle.'),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the bundle is active, and can be specified for a new or existing distribution.',
    ),
  ),
}).describe('Describes the specifications of a distribution bundle.')

export type DistributionBundle = typeof DistributionBundleSchema.infer

export const DistributionBundleListSchema = type(DistributionBundleSchema).array()

export type DistributionBundleList = typeof DistributionBundleListSchema.infer

export const GetDistributionBundlesResultSchema = type({
  'bundles?': type(DistributionBundleListSchema).and(
    type('unknown').describe('An object that describes a distribution bundle.'),
  ),
})

export type GetDistributionBundlesResult = typeof GetDistributionBundlesResultSchema.infer

export const GetDistributionBundlesRequestSchema = type({})

export type GetDistributionBundlesRequest = typeof GetDistributionBundlesRequestSchema.infer

export const GetDistributionLatestCacheResetResultSchema = type({
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of the last cache reset.'),
  ),
  'createTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp of the last cache reset (e.g., <code>1479734909.17</code>) in Unix time format.',
    ),
  ),
})

export type GetDistributionLatestCacheResetResult =
  typeof GetDistributionLatestCacheResetResultSchema.infer

export const GetDistributionLatestCacheResetRequestSchema = type({
  'distributionName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution for which to return the timestamp of the last cache reset.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p> <p>When omitted, the response includes the latest cache reset timestamp of all your distributions.</p>',
    ),
  ),
})

export type GetDistributionLatestCacheResetRequest =
  typeof GetDistributionLatestCacheResetRequestSchema.infer

export const DistributionMetricNameSchema = type(
  "'Requests' | 'BytesDownloaded' | 'BytesUploaded' | 'TotalErrorRate' | 'Http4xxErrorRate' | 'Http5xxErrorRate'",
)

export type DistributionMetricName = typeof DistributionMetricNameSchema.infer

export const GetDistributionMetricDataResultSchema = type({
  'metricName?': type(DistributionMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned.'),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetDistributionMetricDataResult = typeof GetDistributionMetricDataResultSchema.infer

export const GetDistributionMetricDataRequestSchema = type({
  distributionName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution for which to get metric data.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
  metricName: type(DistributionMetricNameSchema).and(
    type('unknown').describe(
      "<p>The metric for which you want to return information.</p> <p>Valid distribution metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>Requests</code> </b> - The total number of viewer requests received by your Lightsail distribution, for all HTTP methods, and for both HTTP and HTTPS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesDownloaded</code> </b> - The number of bytes downloaded by viewers for GET, HEAD, and OPTIONS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesUploaded </code> </b> - The number of bytes uploaded to your origin by your Lightsail distribution, using POST and PUT requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>TotalErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 4xx or 5xx.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>4xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status cod was 4xx. In these cases, the client or client viewer may have made an error. For example, a status code of 404 (Not Found) means that the client requested an object that could not be found.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>5xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 5xx. In these cases, the origin server did not satisfy the requests. For example, a status code of 503 (Service Unavailable) means that the origin server is currently unavailable.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> </ul>",
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The start of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
    ),
  ),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe(
      'The granularity, in seconds, for the metric data points that will be returned.',
    ),
  ),
  unit: type(MetricUnitSchema).and(
    type('unknown').describe(
      '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
})

export type GetDistributionMetricDataRequest = typeof GetDistributionMetricDataRequestSchema.infer

export const DistributionListSchema = type(LightsailDistributionSchema).array()

export type DistributionList = typeof DistributionListSchema.infer

export const GetDistributionsResultSchema = type({
  'distributions?': type(DistributionListSchema).and(
    type('unknown').describe('An array of objects that describe your distributions.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDistributions</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetDistributionsResult = typeof GetDistributionsResultSchema.infer

export const GetDistributionsRequestSchema = type({
  'distributionName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution for which to return information.</p> <p>When omitted, the response includes all of your distributions in the Amazon Web Services Region where the request is made.</p>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDistributions</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetDistributionsRequest = typeof GetDistributionsRequestSchema.infer

export const DomainEntryListSchema = type(DomainEntrySchema).array()

export type DomainEntryList = typeof DomainEntryListSchema.infer

export const NameServersUpdateStateCodeSchema = type(
  "'SUCCEEDED' | 'PENDING' | 'FAILED' | 'STARTED'",
)

export type NameServersUpdateStateCode = typeof NameServersUpdateStateCodeSchema.infer

export const NameServersUpdateStateSchema = type({
  'code?': type(NameServersUpdateStateCodeSchema).and(
    type('unknown').describe(
      '<p>The status code for the name servers update.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The name server records were successfully updated.</p> </li> <li> <p> <code>PENDING</code> - The name server record update is in progress.</p> </li> <li> <p> <code>FAILED</code> - The name server record update failed.</p> </li> <li> <p> <code>STARTED</code> - The automatic name server record update started.</p> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message that describes the reason for the status code.'),
  ),
}).describe(
  '<p>Describes the state of the name server records update made by Amazon Lightsail to an Amazon Route 53 registered domain.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/understanding-dns-in-amazon-lightsail">DNS in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type NameServersUpdateState = typeof NameServersUpdateStateSchema.infer

export const R53HostedZoneDeletionStateCodeSchema = type(
  "'SUCCEEDED' | 'PENDING' | 'FAILED' | 'STARTED'",
)

export type R53HostedZoneDeletionStateCode = typeof R53HostedZoneDeletionStateCodeSchema.infer

export const R53HostedZoneDeletionStateSchema = type({
  'code?': type(R53HostedZoneDeletionStateCodeSchema).and(
    type('unknown').describe(
      '<p>The status code for the deletion state.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The hosted zone was successfully deleted.</p> </li> <li> <p> <code>PENDING</code> - The hosted zone deletion is in progress.</p> </li> <li> <p> <code>FAILED</code> - The hosted zone deletion failed.</p> </li> <li> <p> <code>STARTED</code> - The hosted zone deletion started.</p> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message that describes the reason for the status code.'),
  ),
}).describe(
  'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
)

export type R53HostedZoneDeletionState = typeof R53HostedZoneDeletionStateSchema.infer

export const RegisteredDomainDelegationInfoSchema = type({
  'nameServersUpdateState?': type(NameServersUpdateStateSchema).and(
    type('unknown').describe(
      'An object that describes the state of the name server records that are automatically added to the Route 53 domain by Lightsail.',
    ),
  ),
  'r53HostedZoneDeletionState?': type(R53HostedZoneDeletionStateSchema).and(
    type('unknown').describe(
      'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
    ),
  ),
}).describe(
  '<p>Describes the delegation state of an Amazon Route 53 registered domain to Amazon Lightsail.</p> <p>When you delegate an Amazon Route 53 registered domain to Lightsail, you can manage the DNS of the domain using a Lightsail DNS zone. You no longer use the Route 53 hosted zone to manage the DNS of the domain. To delegate the domain, Lightsail automatically updates the domain\'s name servers in Route 53 to the name servers of the Lightsail DNS zone. Then, Lightsail automatically deletes the Route 53 hosted zone for the domain.</p> <p>All of the following conditions must be true for automatic domain delegation to be successful:</p> <ul> <li> <p>The registered domain must be in the same Amazon Web Services account as the Lightsail account making the request.</p> </li> <li> <p>The user or entity making the request must have permission to manage domains in Route 53.</p> </li> <li> <p>The Route 53 hosted zone for the domain must be empty. It cannot contain DNS records other than start of authority (SOA) and name server records.</p> </li> </ul> <p>If automatic domain delegation fails, or if you manage the DNS of your domain using a service other than Route 53, then you must manually add the Lightsail DNS zone name servers to your domain in order to delegate management of its DNS to Lightsail. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-how-to-create-dns-entry">Creating a DNS zone to manage your domain’s records in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type RegisteredDomainDelegationInfo = typeof RegisteredDomainDelegationInfoSchema.infer

export const DomainSchema = type({
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the domain.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the domain recordset (e.g., <code>arn:aws:lightsail:global:123456789101:Domain/824cede0-abc7-4f84-8dbc-12345EXAMPLE</code>).',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the domain recordset was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The AWS Region and Availability Zones where the domain recordset was created.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The resource type. ')),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'domainEntries?': type(DomainEntryListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the domain entries.',
    ),
  ),
  'registeredDomainDelegationInfo?': type(RegisteredDomainDelegationInfoSchema).and(
    type('unknown').describe(
      'An object that describes the state of the Route 53 domain delegation to a Lightsail DNS zone.',
    ),
  ),
}).describe('Describes a domain where you are storing recordsets.')

export type Domain = typeof DomainSchema.infer

export const GetDomainResultSchema = type({
  'domain?': type(DomainSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about your get domain request.',
    ),
  ),
})

export type GetDomainResult = typeof GetDomainResultSchema.infer

export const GetDomainRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain name for which your want to return information about.'),
  ),
})

export type GetDomainRequest = typeof GetDomainRequestSchema.infer

export const DomainListSchema = type(DomainSchema).array()

export type DomainList = typeof DomainListSchema.infer

export const GetDomainsResultSchema = type({
  'domains?': type(DomainListSchema).and(
    type('unknown').describe(
      "An array of key-value pairs containing information about each of the domain entries in the user's account.",
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDomains</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetDomainsResult = typeof GetDomainsResultSchema.infer

export const GetDomainsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDomains</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetDomainsRequest = typeof GetDomainsRequestSchema.infer

export const ExportSnapshotRecordSourceTypeSchema = type("'InstanceSnapshot' | 'DiskSnapshot'")

export type ExportSnapshotRecordSourceType = typeof ExportSnapshotRecordSourceTypeSchema.infer

export const DiskInfoSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The disk name.')),
  'path?': type(NonEmptyStringSchema).and(type('unknown').describe('The disk path.')),
  'sizeInGb?': type(IntegerSchema).and(
    type('unknown').describe('The size of the disk in GB (e.g., <code>32</code>).'),
  ),
  'isSystemDisk?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
    ),
  ),
}).describe('Describes a disk.')

export type DiskInfo = typeof DiskInfoSchema.infer

export const DiskInfoListSchema = type(DiskInfoSchema).array()

export type DiskInfoList = typeof DiskInfoListSchema.infer

export const InstanceSnapshotInfoSchema = type({
  'fromBundleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The bundle ID from which the source instance was created (e.g., <code>micro_1_0</code>).',
    ),
  ),
  'fromBlueprintId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The blueprint ID from which the source instance (e.g., <code>os_debian_8_3</code>).',
    ),
  ),
  'fromDiskInfo?': type(DiskInfoListSchema).and(
    type('unknown').describe(
      'A list of objects describing the disks that were attached to the source instance.',
    ),
  ),
}).describe('Describes an instance snapshot.')

export type InstanceSnapshotInfo = typeof InstanceSnapshotInfoSchema.infer

export const DiskSnapshotInfoSchema = type({
  'sizeInGb?': type(IntegerSchema).and(
    type('unknown').describe('The size of the disk in GB (e.g., <code>32</code>).'),
  ),
}).describe('Describes a disk snapshot.')

export type DiskSnapshotInfo = typeof DiskSnapshotInfoSchema.infer

export const ExportSnapshotRecordSourceInfoSchema = type({
  'resourceType?': type(ExportSnapshotRecordSourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type (e.g., <code>InstanceSnapshot</code> or <code>DiskSnapshot</code>).',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the source instance or disk snapshot was created.'),
  ),
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the source instance or disk snapshot.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source instance or disk snapshot.',
    ),
  ),
  'fromResourceName?': type(NonEmptyStringSchema).and(
    type('unknown').describe("The name of the snapshot's source instance or disk."),
  ),
  'fromResourceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the snapshot's source instance or disk.",
    ),
  ),
  'instanceSnapshotInfo?': type(InstanceSnapshotInfoSchema).and(
    type('unknown').describe('A list of objects describing an instance snapshot.'),
  ),
  'diskSnapshotInfo?': type(DiskSnapshotInfoSchema).and(
    type('unknown').describe('A list of objects describing a disk snapshot.'),
  ),
}).describe('Describes the source of an export snapshot record.')

export type ExportSnapshotRecordSourceInfo = typeof ExportSnapshotRecordSourceInfoSchema.infer

export const ExportSnapshotRecordSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The export snapshot record name.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the export snapshot record.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when the export snapshot record was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The AWS Region and Availability Zone where the export snapshot record is located.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
    ),
  ),
  'state?': type(RecordStateSchema).and(
    type('unknown').describe('The state of the export snapshot record.'),
  ),
  'sourceInfo?': type(ExportSnapshotRecordSourceInfoSchema).and(
    type('unknown').describe(
      'A list of objects describing the source of the export snapshot record.',
    ),
  ),
  'destinationInfo?': type(DestinationInfoSchema).and(
    type('unknown').describe(
      'A list of objects describing the destination of the export snapshot record.',
    ),
  ),
}).describe('Describes an export snapshot record.')

export type ExportSnapshotRecord = typeof ExportSnapshotRecordSchema.infer

export const ExportSnapshotRecordListSchema = type(ExportSnapshotRecordSchema).array()

export type ExportSnapshotRecordList = typeof ExportSnapshotRecordListSchema.infer

export const GetExportSnapshotRecordsResultSchema = type({
  'exportSnapshotRecords?': type(ExportSnapshotRecordListSchema).and(
    type('unknown').describe('A list of objects describing the export snapshot records.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetExportSnapshotRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetExportSnapshotRecordsResult = typeof GetExportSnapshotRecordsResultSchema.infer

export const GetExportSnapshotRecordsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetExportSnapshotRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetExportSnapshotRecordsRequest = typeof GetExportSnapshotRecordsRequestSchema.infer

export const IpAddressSchema = type('string').and(/([0-9]{1,3}\.){3}[0-9]{1,3}/)

export type IpAddress = typeof IpAddressSchema.infer

export const Ipv6AddressSchema = type('string').and(/([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}/)

export type Ipv6Address = typeof Ipv6AddressSchema.infer

export const Ipv6AddressListSchema = type(Ipv6AddressSchema).array()

export type Ipv6AddressList = typeof Ipv6AddressListSchema.infer

export const InstanceHardwareSchema = type({
  'cpuCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of vCPUs the instance has.'),
  ),
  'disks?': type(DiskListSchema).and(
    type('unknown').describe('The disks attached to the instance.'),
  ),
  'ramSizeInGb?': type(FloatSchema).and(
    type('unknown').describe('The amount of RAM in GB on the instance (e.g., <code>1.0</code>).'),
  ),
}).describe('Describes the hardware for the instance.')

export type InstanceHardware = typeof InstanceHardwareSchema.infer

export const MonthlyTransferSchema = type({
  'gbPerMonthAllocated?': type(IntegerSchema).and(
    type('unknown').describe('The amount allocated per month (in GB).'),
  ),
}).describe(
  'Describes the monthly data transfer in and out of your virtual private server (or <i>instance</i>).',
)

export type MonthlyTransfer = typeof MonthlyTransferSchema.infer

export const PortAccessTypeSchema = type("'Public' | 'Private'")

export type PortAccessType = typeof PortAccessTypeSchema.infer

export const AccessDirectionSchema = type("'inbound' | 'outbound'")

export type AccessDirection = typeof AccessDirectionSchema.infer

export const InstancePortInfoSchema = type({
  'fromPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'toPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'protocol?': type(NetworkProtocolSchema).and(
    type('unknown').describe(
      '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
    ),
  ),
  'accessFrom?': type(StringSchema).and(
    type('unknown').describe(
      'The location from which access is allowed. For example, <code>Anywhere (0.0.0.0/0)</code>, or <code>Custom</code> if a specific IP address or range of IP addresses is allowed.',
    ),
  ),
  'accessType?': type(PortAccessTypeSchema).and(
    type('unknown').describe('The type of access (<code>Public</code> or <code>Private</code>).'),
  ),
  'commonName?': type(StringSchema).and(
    type('unknown').describe('The common name of the port information.'),
  ),
  'accessDirection?': type(AccessDirectionSchema).and(
    type('unknown').describe(
      '<p>The access direction (<code>inbound</code> or <code>outbound</code>).</p> <note> <p>Lightsail currently supports only <code>inbound</code> access direction.</p> </note>',
    ),
  ),
  'cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'ipv6Cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'cidrListAliases?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
    ),
  ),
}).describe('Describes information about ports for an Amazon Lightsail instance.')

export type InstancePortInfo = typeof InstancePortInfoSchema.infer

export const InstancePortInfoListSchema = type(InstancePortInfoSchema).array()

export type InstancePortInfoList = typeof InstancePortInfoListSchema.infer

export const InstanceNetworkingSchema = type({
  'monthlyTransfer?': type(MonthlyTransferSchema).and(
    type('unknown').describe('The amount of data in GB allocated for monthly data transfers.'),
  ),
  'ports?': type(InstancePortInfoListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the ports on the instance.',
    ),
  ),
}).describe('Describes monthly data transfer rates and port information for an instance.')

export type InstanceNetworking = typeof InstanceNetworkingSchema.infer

export const InstanceStateSchema = type({
  'code?': type(IntegerSchema).and(type('unknown').describe('The status code for the instance.')),
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The state of the instance (e.g., <code>running</code> or <code>pending</code>).',
    ),
  ),
}).describe('Describes the virtual private server (or <i>instance</i>) status.')

export type InstanceState = typeof InstanceStateSchema.infer

export const InstanceMetadataStateSchema = type("'pending' | 'applied'")

export type InstanceMetadataState = typeof InstanceMetadataStateSchema.infer

export const HttpTokensSchema = type("'optional' | 'required'")

export type HttpTokens = typeof HttpTokensSchema.infer

export const HttpEndpointSchema = type("'disabled' | 'enabled'")

export type HttpEndpoint = typeof HttpEndpointSchema.infer

export const HttpProtocolIpv6Schema = type("'disabled' | 'enabled'")

export type HttpProtocolIpv6 = typeof HttpProtocolIpv6Schema.infer

export const InstanceMetadataOptionsSchema = type({
  'state?': type(InstanceMetadataStateSchema).and(
    type('unknown').describe(
      '<p>The state of the metadata option changes.</p> <p>The following states are possible:</p> <ul> <li> <p> <code>pending</code> - The metadata options are being updated. The instance is not yet ready to process metadata traffic with the new selection.</p> </li> <li> <p> <code>applied</code> - The metadata options have been successfully applied to the instance.</p> </li> </ul>',
    ),
  ),
  'httpTokens?': type(HttpTokensSchema).and(
    type('unknown').describe(
      '<p>The state of token usage for your instance metadata requests.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p> <important> <p>Not all instance blueprints in Lightsail support version 2.0 credentials. Use the <code>MetadataNoToken</code> instance metric to track the number of calls to the instance metadata service that are using version 1.0 credentials. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-health-metrics">Viewing instance metrics in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </important>',
    ),
  ),
  'httpEndpoint?': type(HttpEndpointSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>',
    ),
  ),
  'httpPutResponseHopLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther.',
    ),
  ),
  'httpProtocolIpv6?': type(HttpProtocolIpv6Schema).and(
    type('unknown').describe(
      'Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.',
    ),
  ),
}).describe('The metadata options for the instance.')

export type InstanceMetadataOptions = typeof InstanceMetadataOptionsSchema.infer

export const InstanceSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name the user gave the instance (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the instance (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/244ad76f-8aad-4741-809f-12345EXAMPLE</code>).',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the instance was created (e.g., <code>1479734909.17</code>) in Unix time format.',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The region name and Availability Zone where the instance is located.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource (usually <code>Instance</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'blueprintId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The blueprint ID (e.g., <code>os_amlinux_2016_03</code>).'),
  ),
  'blueprintName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
    ),
  ),
  'bundleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The bundle for the instance (e.g., <code>micro_1_0</code>).'),
  ),
  'addOns?': type(AddOnListSchema).and(
    type('unknown').describe(
      'An array of objects representing the add-ons enabled on the instance.',
    ),
  ),
  'isStaticIp?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether this instance has a static IP assigned to it.',
    ),
  ),
  'privateIpAddress?': type(IpAddressSchema).and(
    type('unknown').describe('The private IP address of the instance.'),
  ),
  'publicIpAddress?': type(IpAddressSchema).and(
    type('unknown').describe('The public IP address of the instance.'),
  ),
  'ipv6Addresses?': type(Ipv6AddressListSchema).and(
    type('unknown').describe('The IPv6 addresses of the instance.'),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type of the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
    ),
  ),
  'hardware?': type(InstanceHardwareSchema).and(
    type('unknown').describe('The size of the vCPU and the amount of RAM for the instance.'),
  ),
  'networking?': type(InstanceNetworkingSchema).and(
    type('unknown').describe(
      'Information about the public ports and monthly data transfer rates for the instance.',
    ),
  ),
  'state?': type(InstanceStateSchema).and(
    type('unknown').describe(
      'The status code and the state (e.g., <code>running</code>) for the instance.',
    ),
  ),
  'username?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The user name for connecting to the instance (e.g., <code>ec2-user</code>).',
    ),
  ),
  'sshKeyName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the SSH key being used to connect to the instance (e.g., <code>LightsailDefaultKeyPair</code>).',
    ),
  ),
  'metadataOptions?': type(InstanceMetadataOptionsSchema).and(
    type('unknown').describe('The metadata options for the Amazon Lightsail instance.'),
  ),
}).describe('Describes an instance (a virtual private server).')

export type Instance = typeof InstanceSchema.infer

export const GetInstanceResultSchema = type({
  'instance?': type(InstanceSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the specified instance.',
    ),
  ),
})

export type GetInstanceResult = typeof GetInstanceResultSchema.infer

export const GetInstanceRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(type('unknown').describe('The name of the instance.')),
})

export type GetInstanceRequest = typeof GetInstanceRequestSchema.infer

export const PasswordDataSchema = type({
  'ciphertext?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The encrypted password. Ciphertext will be an empty string if access to your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you use the default key pair (<code>LightsailDefaultKeyPair</code>), the decrypted password will be available in the password field.</p> <p>If you are using a custom key pair, you need to use your own means of decryption.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original ciphertext value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
    ),
  ),
  'keyPairName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the key pair that you used when creating your instance. If no key pair name was specified when creating the instance, Lightsail uses the default key pair (<code>LightsailDefaultKeyPair</code>).</p> <p>If you are using a custom key pair, you need to use your own means of decrypting your password using the <code>ciphertext</code>. Lightsail creates the ciphertext by encrypting your password with the public key part of this key pair.</p>',
    ),
  ),
}).describe(
  'The password data for the Windows Server-based instance, including the ciphertext and the key pair name.',
)

export type PasswordData = typeof PasswordDataSchema.infer

export const InstanceAccessProtocolSchema = type("'ssh' | 'rdp'")

export type InstanceAccessProtocol = typeof InstanceAccessProtocolSchema.infer

export const HostKeyAttributesSchema = type({
  'algorithm?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The SSH host key algorithm or the RDP certificate format.</p> <p>For SSH host keys, the algorithm may be <code>ssh-rsa</code>, <code>ecdsa-sha2-nistp256</code>, <code>ssh-ed25519</code>, etc. For RDP certificates, the algorithm is always <code>x509-cert</code>.</p>',
    ),
  ),
  'publicKey?': type(StringSchema).and(
    type('unknown').describe('The public SSH host key or the RDP certificate.'),
  ),
  'witnessedAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The time that the SSH host key or RDP certificate was recorded by Lightsail.',
    ),
  ),
  'fingerprintSHA1?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The SHA-1 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-1 SSH fingerprint:</p> <p> <code>SHA1:1CHH6FaAaXjtFOsR/t83vf91SR0</code> </p> </li> <li> <p>Example of an SHA-1 RDP fingerprint:</p> <p> <code>af:34:51:fe:09:f0:e0:da:b8:4e:56:ca:60:c2:10:ff:38:06:db:45</code> </p> </li> </ul>',
    ),
  ),
  'fingerprintSHA256?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The SHA-256 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-256 SSH fingerprint:</p> <p> <code>SHA256:KTsMnRBh1IhD17HpdfsbzeGA4jOijm5tyXsMjKVbB8o</code> </p> </li> <li> <p>Example of an SHA-256 RDP fingerprint:</p> <p> <code>03:9b:36:9f:4b:de:4e:61:70:fc:7c:c9:78:e7:d2:1a:1c:25:a8:0c:91:f6:7c:e4:d6:a0:85:c8:b4:53:99:68</code> </p> </li> </ul>',
    ),
  ),
  'notValidBefore?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The returned RDP certificate is valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
    ),
  ),
  'notValidAfter?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The returned RDP certificate is not valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
    ),
  ),
}).describe('Describes the public SSH host keys or the RDP certificate.')

export type HostKeyAttributes = typeof HostKeyAttributesSchema.infer

export const HostKeysListSchema = type(HostKeyAttributesSchema).array()

export type HostKeysList = typeof HostKeysListSchema.infer

export const InstanceAccessDetailsSchema = type({
  'certKey?': type(StringSchema).and(
    type('unknown').describe(
      'For SSH access, the public key to use when accessing your instance For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey-cert.pub</code>.',
    ),
  ),
  'expiresAt?': type(IsoDateSchema).and(
    type('unknown').describe('For SSH access, the date on which the temporary keys expire.'),
  ),
  'ipAddress?': type(IpAddressSchema).and(
    type('unknown').describe('The public IP address of the Amazon Lightsail instance.'),
  ),
  'password?': type(StringSchema).and(
    type('unknown').describe(
      '<p>For RDP access, the password for your Amazon Lightsail instance. Password will be an empty string if the password for your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you create an instance using any key pair other than the default (<code>LightsailDefaultKeyPair</code>), <code>password</code> will always be an empty string.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original password value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
    ),
  ),
  'passwordData?': type(PasswordDataSchema).and(
    type('unknown').describe(
      'For a Windows Server-based instance, an object with the data you can use to retrieve your password. This is only needed if <code>password</code> is empty and the instance is not new (and therefore the password is not ready yet). When you create an instance, it can take up to 15 minutes for the instance to be ready.',
    ),
  ),
  'privateKey?': type(StringSchema).and(
    type('unknown').describe(
      'For SSH access, the temporary private key. For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey</code>).',
    ),
  ),
  'protocol?': type(InstanceAccessProtocolSchema).and(
    type('unknown').describe('The protocol for these Amazon Lightsail instance access details.'),
  ),
  'instanceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of this Amazon Lightsail instance.'),
  ),
  'username?': type(StringSchema).and(
    type('unknown').describe(
      'The user name to use when logging in to the Amazon Lightsail instance.',
    ),
  ),
  'hostKeys?': type(HostKeysListSchema).and(
    type('unknown').describe('Describes the public SSH host keys or the RDP certificate.'),
  ),
}).describe(
  'The parameters for gaining temporary access to one of your Amazon Lightsail instances.',
)

export type InstanceAccessDetails = typeof InstanceAccessDetailsSchema.infer

export const GetInstanceAccessDetailsResultSchema = type({
  'accessDetails?': type(InstanceAccessDetailsSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about a get instance access request.',
    ),
  ),
})

export type GetInstanceAccessDetailsResult = typeof GetInstanceAccessDetailsResultSchema.infer

export const GetInstanceAccessDetailsRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance to access.'),
  ),
  'protocol?': type(InstanceAccessProtocolSchema).and(
    type('unknown').describe(
      'The protocol to use to connect to your instance. Defaults to <code>ssh</code>.',
    ),
  ),
})

export type GetInstanceAccessDetailsRequest = typeof GetInstanceAccessDetailsRequestSchema.infer

export const InstanceMetricNameSchema = type(
  "'CPUUtilization' | 'NetworkIn' | 'NetworkOut' | 'StatusCheckFailed' | 'StatusCheckFailed_Instance' | 'StatusCheckFailed_System' | 'BurstCapacityTime' | 'BurstCapacityPercentage' | 'MetadataNoToken'",
)

export type InstanceMetricName = typeof InstanceMetricNameSchema.infer

export const GetInstanceMetricDataResultSchema = type({
  'metricName?': type(InstanceMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned.'),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetInstanceMetricDataResult = typeof GetInstanceMetricDataResultSchema.infer

export const GetInstanceMetricDataRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which you want to get metrics data.'),
  ),
  metricName: type(InstanceMetricNameSchema).and(
    type('unknown').describe(
      '<p>The metric for which you want to return information.</p> <p>Valid instance metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>BurstCapacityPercentage</code> </b> - The percentage of CPU performance available for your instance to burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst capacity stops accruing when your instance\'s <code>BurstCapacityPercentage</code> reaches 100%. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>BurstCapacityTime</code> </b> - The available amount of time for your instance to burst at 100% CPU utilization. Your instance continuously accrues and consumes burst capacity. Burst capacity time stops accruing when your instance\'s <code>BurstCapacityPercentage</code> metric reaches 100%.</p> <p>Burst capacity time is consumed at the full rate only when your instance operates at 100% CPU utilization. For example, if your instance operates at 50% CPU utilization in the burstable zone for a 5-minute period, then it consumes CPU burst capacity minutes at a 50% rate in that period. Your instance consumed 2 minutes and 30 seconds of CPU burst capacity minutes in the 5-minute period. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of allocated compute units that are currently in use on the instance. This metric identifies the processing power to run the applications on the instance. Tools in your operating system can show a lower percentage than Lightsail when the instance is not allocated a full processor core.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>NetworkIn</code> </b> - The number of bytes received on all network interfaces by the instance. This metric identifies the volume of incoming network traffic to the instance. The number reported is the number of bytes received during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkOut</code> </b> - The number of bytes sent out on all network interfaces by the instance. This metric identifies the volume of outgoing network traffic from the instance. The number reported is the number of bytes sent during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed</code> </b> - Reports whether the instance passed or failed both the instance status check and the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_Instance</code> </b> - Reports whether the instance passed or failed the instance status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_System</code> </b> - Reports whether the instance passed or failed the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>MetadataNoToken</code> </b> - Reports the number of times that the instance metadata service was successfully accessed without a token. This metric determines if there are any processes accessing instance metadata by using Instance Metadata Service Version 1, which doesn\'t use a token. If all requests use token-backed sessions, such as Instance Metadata Service Version 2, then the value is 0.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
    ),
  ),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe(
      '<p>The granularity, in seconds, of the returned data points.</p> <p>The <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code> instance metric data is available in 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300 seconds) granularity.</p>',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe('The start time of the time period.'),
  ),
  endTime: type(TimestampSchema).and(type('unknown').describe('The end time of the time period.')),
  unit: type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units to specify with each available metric, see the <code>metricName</code> parameter.',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
})

export type GetInstanceMetricDataRequest = typeof GetInstanceMetricDataRequestSchema.infer

export const PortStateSchema = type("'open' | 'closed'")

export type PortState = typeof PortStateSchema.infer

export const InstancePortStateSchema = type({
  'fromPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'toPort?': type(PortSchema).and(
    type('unknown').describe(
      '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
    ),
  ),
  'protocol?': type(NetworkProtocolSchema).and(
    type('unknown').describe(
      '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
    ),
  ),
  'state?': type(PortStateSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the instance port is <code>open</code> or <code>closed</code>.</p> <note> <p>The port state for Lightsail instances is always <code>open</code>.</p> </note>',
    ),
  ),
  'cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'ipv6Cidrs?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
    ),
  ),
  'cidrListAliases?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
    ),
  ),
}).describe(
  'Describes open ports on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
)

export type InstancePortState = typeof InstancePortStateSchema.infer

export const InstancePortStateListSchema = type(InstancePortStateSchema).array()

export type InstancePortStateList = typeof InstancePortStateListSchema.infer

export const GetInstancePortStatesResultSchema = type({
  'portStates?': type(InstancePortStateListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the firewall port states for the specified instance.',
    ),
  ),
})

export type GetInstancePortStatesResult = typeof GetInstancePortStatesResultSchema.infer

export const GetInstancePortStatesRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which to return firewall port states.'),
  ),
})

export type GetInstancePortStatesRequest = typeof GetInstancePortStatesRequestSchema.infer

export const InstanceSnapshotStateSchema = type("'pending' | 'error' | 'available'")

export type InstanceSnapshotState = typeof InstanceSnapshotStateSchema.infer

export const InstanceSnapshotSchema = type({
  'name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the snapshot.')),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the snapshot (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:InstanceSnapshot/d23b5706-3322-4d83-81e5-12345EXAMPLE</code>).',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the snapshot was created (e.g., <code>1479907467.024</code>).',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The region name and Availability Zone where you created the snapshot.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of resource (usually <code>InstanceSnapshot</code>).'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'state?': type(InstanceSnapshotStateSchema).and(
    type('unknown').describe('The state the snapshot is in.'),
  ),
  'progress?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The progress of the snapshot.</p> <note> <p>This is populated only for disk snapshots, and is <code>null</code> for instance snapshots.</p> </note>',
    ),
  ),
  'fromAttachedDisks?': type(DiskListSchema).and(
    type('unknown').describe(
      'An array of disk objects containing information about all block storage disks.',
    ),
  ),
  'fromInstanceName?': type(ResourceNameSchema).and(
    type('unknown').describe('The instance from which the snapshot was created.'),
  ),
  'fromInstanceArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the instance from which the snapshot was created (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/64b8404c-ccb1-430b-8daf-12345EXAMPLE</code>).',
    ),
  ),
  'fromBlueprintId?': type(StringSchema).and(
    type('unknown').describe(
      'The blueprint ID from which you created the snapshot (e.g., <code>os_debian_8_3</code>). A blueprint is a virtual private server (or <i>instance</i>) image used to create instances quickly.',
    ),
  ),
  'fromBundleId?': type(StringSchema).and(
    type('unknown').describe(
      'The bundle ID from which you created the snapshot (e.g., <code>micro_1_0</code>).',
    ),
  ),
  'isFromAutoSnapshot?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
    ),
  ),
  'sizeInGb?': type(IntegerSchema).and(type('unknown').describe('The size in GB of the SSD.')),
}).describe('Describes an instance snapshot.')

export type InstanceSnapshot = typeof InstanceSnapshotSchema.infer

export const GetInstanceSnapshotResultSchema = type({
  'instanceSnapshot?': type(InstanceSnapshotSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the results of your get instance snapshot request.',
    ),
  ),
})

export type GetInstanceSnapshotResult = typeof GetInstanceSnapshotResultSchema.infer

export const GetInstanceSnapshotRequestSchema = type({
  instanceSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the snapshot for which you are requesting information.'),
  ),
})

export type GetInstanceSnapshotRequest = typeof GetInstanceSnapshotRequestSchema.infer

export const InstanceSnapshotListSchema = type(InstanceSnapshotSchema).array()

export type InstanceSnapshotList = typeof InstanceSnapshotListSchema.infer

export const GetInstanceSnapshotsResultSchema = type({
  'instanceSnapshots?': type(InstanceSnapshotListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the results of your get instance snapshots request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstanceSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetInstanceSnapshotsResult = typeof GetInstanceSnapshotsResultSchema.infer

export const GetInstanceSnapshotsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstanceSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetInstanceSnapshotsRequest = typeof GetInstanceSnapshotsRequestSchema.infer

export const GetInstanceStateResultSchema = type({
  'state?': type(InstanceStateSchema).and(type('unknown').describe('The state of the instance.')),
})

export type GetInstanceStateResult = typeof GetInstanceStateResultSchema.infer

export const GetInstanceStateRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance to get state information about.'),
  ),
})

export type GetInstanceStateRequest = typeof GetInstanceStateRequestSchema.infer

export const InstanceListSchema = type(InstanceSchema).array()

export type InstanceList = typeof InstanceListSchema.infer

export const GetInstancesResultSchema = type({
  'instances?': type(InstanceListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about your instances.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstances</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetInstancesResult = typeof GetInstancesResultSchema.infer

export const GetInstancesRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstances</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetInstancesRequest = typeof GetInstancesRequestSchema.infer

export const GetKeyPairResultSchema = type({
  'keyPair?': type(KeyPairSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the key pair.',
    ),
  ),
})

export type GetKeyPairResult = typeof GetKeyPairResultSchema.infer

export const GetKeyPairRequestSchema = type({
  keyPairName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the key pair for which you are requesting information.'),
  ),
})

export type GetKeyPairRequest = typeof GetKeyPairRequestSchema.infer

export const KeyPairListSchema = type(KeyPairSchema).array()

export type KeyPairList = typeof KeyPairListSchema.infer

export const GetKeyPairsResultSchema = type({
  'keyPairs?': type(KeyPairListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the key pairs.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetKeyPairs</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetKeyPairsResult = typeof GetKeyPairsResultSchema.infer

export const GetKeyPairsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetKeyPairs</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'includeDefaultKeyPair?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include the default key pair in the response of your request.',
    ),
  ),
})

export type GetKeyPairsRequest = typeof GetKeyPairsRequestSchema.infer

export const LoadBalancerStateSchema = type(
  "'active' | 'provisioning' | 'active_impaired' | 'failed' | 'unknown'",
)

export type LoadBalancerState = typeof LoadBalancerStateSchema.infer

export const LoadBalancerProtocolSchema = type("'HTTP_HTTPS' | 'HTTP'")

export type LoadBalancerProtocol = typeof LoadBalancerProtocolSchema.infer

export const PortListSchema = type(PortSchema).array()

export type PortList = typeof PortListSchema.infer

export const InstanceHealthStateSchema = type(
  "'initial' | 'healthy' | 'unhealthy' | 'unused' | 'draining' | 'unavailable'",
)

export type InstanceHealthState = typeof InstanceHealthStateSchema.infer

export const InstanceHealthReasonSchema = type(
  "'Lb.RegistrationInProgress' | 'Lb.InitialHealthChecking' | 'Lb.InternalError' | 'Instance.ResponseCodeMismatch' | 'Instance.Timeout' | 'Instance.FailedHealthChecks' | 'Instance.NotRegistered' | 'Instance.NotInUse' | 'Instance.DeregistrationInProgress' | 'Instance.InvalidState' | 'Instance.IpUnusable'",
)

export type InstanceHealthReason = typeof InstanceHealthReasonSchema.infer

export const InstanceHealthSummarySchema = type({
  'instanceName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the Lightsail instance for which you are requesting health check data.',
    ),
  ),
  'instanceHealth?': type(InstanceHealthStateSchema).and(
    type('unknown').describe('Describes the overall instance health. Valid values are below.'),
  ),
  'instanceHealthReason?': type(InstanceHealthReasonSchema).and(
    type('unknown').describe(
      '<p>More information about the instance health. If the <code>instanceHealth</code> is <code>healthy</code>, then an <code>instanceHealthReason</code> value is not provided.</p> <p>If <b> <code>instanceHealth</code> </b> is <code>initial</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Lb.RegistrationInProgress</code> </b> - The target instance is in the process of being registered with the load balancer.</p> </li> <li> <p> <b> <code>Lb.InitialHealthChecking</code> </b> - The Lightsail load balancer is still sending the target instance the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unhealthy</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.ResponseCodeMismatch</code> </b> - The health checks did not return an expected HTTP code.</p> </li> <li> <p> <b> <code>Instance.Timeout</code> </b> - The health check requests timed out.</p> </li> <li> <p> <b> <code>Instance.FailedHealthChecks</code> </b> - The health checks failed because the connection to the target instance timed out, the target instance response was malformed, or the target instance failed the health check for an unknown reason.</p> </li> <li> <p> <b> <code>Lb.InternalError</code> </b> - The health checks failed due to an internal error.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unused</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.NotRegistered</code> </b> - The target instance is not registered with the target group.</p> </li> <li> <p> <b> <code>Instance.NotInUse</code> </b> - The target group is not used by any load balancer, or the target instance is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <b> <code>Instance.IpUnusable</code> </b> - The target IP address is reserved for use by a Lightsail load balancer.</p> </li> <li> <p> <b> <code>Instance.InvalidState</code> </b> - The target is in the stopped or terminated state.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>draining</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.DeregistrationInProgress</code> </b> - The target instance is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul>',
    ),
  ),
}).describe('Describes information about the health of the instance.')

export type InstanceHealthSummary = typeof InstanceHealthSummarySchema.infer

export const InstanceHealthSummaryListSchema = type(InstanceHealthSummarySchema).array()

export type InstanceHealthSummaryList = typeof InstanceHealthSummaryListSchema.infer

export const LoadBalancerTlsCertificateSummarySchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the SSL/TLS certificate.'),
  ),
  'isAttached?': type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
    ),
  ),
}).describe('Provides a summary of SSL/TLS certificate metadata.')

export type LoadBalancerTlsCertificateSummary = typeof LoadBalancerTlsCertificateSummarySchema.infer

export const LoadBalancerTlsCertificateSummaryListSchema = type(
  LoadBalancerTlsCertificateSummarySchema,
).array()

export type LoadBalancerTlsCertificateSummaryList =
  typeof LoadBalancerTlsCertificateSummaryListSchema.infer

export const LoadBalancerConfigurationOptionsSchema = type({ '[string]': StringSchema })

export type LoadBalancerConfigurationOptions = typeof LoadBalancerConfigurationOptionsSchema.infer

export const LoadBalancerSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the load balancer (e.g., <code>my-load-balancer</code>).',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the load balancer.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The date when your load balancer was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The AWS Region where your load balancer was created (e.g., <code>us-east-2a</code>). Lightsail automatically creates your load balancer across Availability Zones.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type (e.g., <code>LoadBalancer</code>.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'dnsName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The DNS name of your Lightsail load balancer.'),
  ),
  'state?': type(LoadBalancerStateSchema).and(
    type('unknown').describe('The status of your load balancer. Valid values are below.'),
  ),
  'protocol?': type(LoadBalancerProtocolSchema).and(
    type('unknown').describe(
      "<p>The protocol you have enabled for your load balancer. Valid values are below.</p> <p>You can't just have <code>HTTP_HTTPS</code>, but you can have just <code>HTTP</code>.</p>",
    ),
  ),
  'publicPorts?': type(PortListSchema).and(
    type('unknown').describe(
      'An array of public port settings for your load balancer. For HTTP, use port 80. For HTTPS, use port 443.',
    ),
  ),
  'healthCheckPath?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The path you specified to perform your health checks. If no path is specified, the load balancer tries to make a request to the default (root) page.',
    ),
  ),
  'instancePort?': type(IntegerSchema).and(
    type('unknown').describe(
      "The port where the load balancer will direct traffic to your Lightsail instances. For HTTP traffic, it's port 80. For HTTPS traffic, it's port 443.",
    ),
  ),
  'instanceHealthSummary?': type(InstanceHealthSummaryListSchema).and(
    type('unknown').describe(
      'An array of InstanceHealthSummary objects describing the health of the load balancer.',
    ),
  ),
  'tlsCertificateSummaries?': type(LoadBalancerTlsCertificateSummaryListSchema).and(
    type('unknown').describe(
      'An array of LoadBalancerTlsCertificateSummary objects that provide additional information about the SSL/TLS certificates. For example, if <code>true</code>, the certificate is attached to the load balancer.',
    ),
  ),
  'configurationOptions?': type(LoadBalancerConfigurationOptionsSchema).and(
    type('unknown').describe(
      'A string to string map of the configuration options for your load balancer. Valid values are listed below.',
    ),
  ),
  'ipAddressType?': type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type of the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
    ),
  ),
  'httpsRedirectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.',
    ),
  ),
  'tlsPolicyName?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the TLS security policy for the load balancer.'),
  ),
}).describe('Describes a load balancer.')

export type LoadBalancer = typeof LoadBalancerSchema.infer

export const GetLoadBalancerResultSchema = type({
  'loadBalancer?': type(LoadBalancerSchema).and(
    type('unknown').describe('An object containing information about your load balancer.'),
  ),
})

export type GetLoadBalancerResult = typeof GetLoadBalancerResultSchema.infer

export const GetLoadBalancerRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
})

export type GetLoadBalancerRequest = typeof GetLoadBalancerRequestSchema.infer

export const LoadBalancerMetricNameSchema = type(
  "'ClientTLSNegotiationErrorCount' | 'HealthyHostCount' | 'UnhealthyHostCount' | 'HTTPCode_LB_4XX_Count' | 'HTTPCode_LB_5XX_Count' | 'HTTPCode_Instance_2XX_Count' | 'HTTPCode_Instance_3XX_Count' | 'HTTPCode_Instance_4XX_Count' | 'HTTPCode_Instance_5XX_Count' | 'InstanceResponseTime' | 'RejectedConnectionCount' | 'RequestCount'",
)

export type LoadBalancerMetricName = typeof LoadBalancerMetricNameSchema.infer

export const GetLoadBalancerMetricDataResultSchema = type({
  'metricName?': type(LoadBalancerMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned.'),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetLoadBalancerMetricDataResult = typeof GetLoadBalancerMetricDataResultSchema.infer

export const GetLoadBalancerMetricDataRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the load balancer.'),
  ),
  metricName: type(LoadBalancerMetricNameSchema).and(
    type('unknown').describe(
      '<p>The metric for which you want to return information.</p> <p>Valid load balancer metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>ClientTLSNegotiationErrorCount</code> </b> - The number of TLS connections initiated by the client that did not establish a session with the load balancer due to a TLS error generated by the load balancer. Possible causes include a mismatch of ciphers or protocols.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HealthyHostCount</code> </b> - The number of target instances that are considered healthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_2XX_Count</code> </b> - The number of HTTP 2XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_3XX_Count</code> </b> - The number of HTTP 3XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_4XX_Count</code> </b> - The number of HTTP 4XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_5XX_Count</code> </b> - The number of HTTP 5XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_4XX_Count</code> </b> - The number of HTTP 4XX client error codes that originated from the load balancer. Client errors are generated when requests are malformed or incomplete. These requests were not received by the target instance. This count does not include response codes generated by the target instances.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_5XX_Count</code> </b> - The number of HTTP 5XX server error codes that originated from the load balancer. This does not include any response codes generated by the target instance. This metric is reported if there are no healthy instances attached to the load balancer, or if the request rate exceeds the capacity of the instances (spillover) or the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>InstanceResponseTime</code> </b> - The time elapsed, in seconds, after the request leaves the load balancer until a response from the target instance is received.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>RejectedConnectionCount</code> </b> - The number of connections that were rejected because the load balancer had reached its maximum number of connections.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>RequestCount</code> </b> - The number of requests processed over IPv4. This count includes only the requests with a response generated by a target instance of the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>UnhealthyHostCount</code> </b> - The number of target instances that are considered unhealthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
    ),
  ),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe('The granularity, in seconds, of the returned data points.'),
  ),
  startTime: type(TimestampSchema).and(type('unknown').describe('The start time of the period.')),
  endTime: type(TimestampSchema).and(type('unknown').describe('The end time of the period.')),
  unit: type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
})

export type GetLoadBalancerMetricDataRequest = typeof GetLoadBalancerMetricDataRequestSchema.infer

export const LoadBalancerTlsCertificateStatusSchema = type(
  "'PENDING_VALIDATION' | 'ISSUED' | 'INACTIVE' | 'EXPIRED' | 'VALIDATION_TIMED_OUT' | 'REVOKED' | 'FAILED' | 'UNKNOWN'",
)

export type LoadBalancerTlsCertificateStatus = typeof LoadBalancerTlsCertificateStatusSchema.infer

export const LoadBalancerTlsCertificateDomainStatusSchema = type(
  "'PENDING_VALIDATION' | 'FAILED' | 'SUCCESS'",
)

export type LoadBalancerTlsCertificateDomainStatus =
  typeof LoadBalancerTlsCertificateDomainStatusSchema.infer

export const LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema = type(
  "'SUCCEEDED' | 'STARTED' | 'FAILED'",
)

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode =
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema.infer

export const LoadBalancerTlsCertificateDnsRecordCreationStateSchema = type({
  'code?': type(LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema).and(
    type('unknown').describe(
      '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation record addition failed.</p> </li> </ul>',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message that describes the reason for the status code.'),
  ),
}).describe(
  'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
)

export type LoadBalancerTlsCertificateDnsRecordCreationState =
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateSchema.infer

export const LoadBalancerTlsCertificateDomainValidationRecordSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A fully qualified domain name in the certificate. For example, <code>example.com</code>.',
    ),
  ),
  'type?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The type of validation record. For example, <code>CNAME</code> for domain validation.',
    ),
  ),
  'value?': type(NonEmptyStringSchema).and(type('unknown').describe('The value for that type.')),
  'validationStatus?': type(LoadBalancerTlsCertificateDomainStatusSchema).and(
    type('unknown').describe('The validation status. Valid values are listed below.'),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name against which your SSL/TLS certificate was validated.',
    ),
  ),
  'dnsRecordCreationState?': type(LoadBalancerTlsCertificateDnsRecordCreationStateSchema).and(
    type('unknown').describe(
      'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of a domain to validate domain ownership.',
    ),
  ),
}).describe('Describes the validation record of each domain name in the SSL/TLS certificate.')

export type LoadBalancerTlsCertificateDomainValidationRecord =
  typeof LoadBalancerTlsCertificateDomainValidationRecordSchema.infer

export const LoadBalancerTlsCertificateDomainValidationRecordListSchema = type(
  LoadBalancerTlsCertificateDomainValidationRecordSchema,
).array()

export type LoadBalancerTlsCertificateDomainValidationRecordList =
  typeof LoadBalancerTlsCertificateDomainValidationRecordListSchema.infer

export const LoadBalancerTlsCertificateFailureReasonSchema = type(
  "'NO_AVAILABLE_CONTACTS' | 'ADDITIONAL_VERIFICATION_REQUIRED' | 'DOMAIN_NOT_ALLOWED' | 'INVALID_PUBLIC_DOMAIN' | 'OTHER'",
)

export type LoadBalancerTlsCertificateFailureReason =
  typeof LoadBalancerTlsCertificateFailureReasonSchema.infer

export const LoadBalancerTlsCertificateRenewalStatusSchema = type(
  "'PENDING_AUTO_RENEWAL' | 'PENDING_VALIDATION' | 'SUCCESS' | 'FAILED'",
)

export type LoadBalancerTlsCertificateRenewalStatus =
  typeof LoadBalancerTlsCertificateRenewalStatusSchema.infer

export const LoadBalancerTlsCertificateDomainValidationOptionSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The fully qualified domain name in the certificate request.'),
  ),
  'validationStatus?': type(LoadBalancerTlsCertificateDomainStatusSchema).and(
    type('unknown').describe('The status of the domain validation. Valid values are listed below.'),
  ),
}).describe(
  'Contains information about the domain names on an SSL/TLS certificate that you will use to validate domain ownership.',
)

export type LoadBalancerTlsCertificateDomainValidationOption =
  typeof LoadBalancerTlsCertificateDomainValidationOptionSchema.infer

export const LoadBalancerTlsCertificateDomainValidationOptionListSchema = type(
  LoadBalancerTlsCertificateDomainValidationOptionSchema,
).array()

export type LoadBalancerTlsCertificateDomainValidationOptionList =
  typeof LoadBalancerTlsCertificateDomainValidationOptionListSchema.infer

export const LoadBalancerTlsCertificateRenewalSummarySchema = type({
  'renewalStatus?': type(LoadBalancerTlsCertificateRenewalStatusSchema).and(
    type('unknown').describe(
      "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
    ),
  ),
  'domainValidationOptions?': type(LoadBalancerTlsCertificateDomainValidationOptionListSchema).and(
    type('unknown').describe(
      "Contains information about the validation of each domain name in the certificate, as it pertains to Lightsail's managed renewal. This is different from the initial validation that occurs as a result of the RequestCertificate request.",
    ),
  ),
}).describe(
  "<p>Contains information about the status of Lightsail's managed renewal for the certificate.</p> <p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names in the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names in the certificate. You must take action to validate these domain names or the certificate won't be renewed. If you used DNS validation, check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
)

export type LoadBalancerTlsCertificateRenewalSummary =
  typeof LoadBalancerTlsCertificateRenewalSummarySchema.infer

export const LoadBalancerTlsCertificateRevocationReasonSchema = type(
  "'UNSPECIFIED' | 'KEY_COMPROMISE' | 'CA_COMPROMISE' | 'AFFILIATION_CHANGED' | 'SUPERCEDED' | 'CESSATION_OF_OPERATION' | 'CERTIFICATE_HOLD' | 'REMOVE_FROM_CRL' | 'PRIVILEGE_WITHDRAWN' | 'A_A_COMPROMISE'",
)

export type LoadBalancerTlsCertificateRevocationReason =
  typeof LoadBalancerTlsCertificateRevocationReasonSchema.infer

export const LoadBalancerTlsCertificateSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the SSL/TLS certificate (e.g., <code>my-certificate</code>).',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SSL/TLS certificate.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer or SSL/TLS certificate. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The time when you created your SSL/TLS certificate.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region and Availability Zone where you created your certificate.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The resource type (e.g., <code>LoadBalancerTlsCertificate</code>).</p> <ul> <li> <p> <b> <code>Instance</code> </b> - A Lightsail instance (a virtual private server)</p> </li> <li> <p> <b> <code>StaticIp</code> </b> - A static IP address</p> </li> <li> <p> <b> <code>KeyPair</code> </b> - The key pair used to connect to a Lightsail instance</p> </li> <li> <p> <b> <code>InstanceSnapshot</code> </b> - A Lightsail instance snapshot</p> </li> <li> <p> <b> <code>Domain</code> </b> - A DNS zone</p> </li> <li> <p> <b> <code>PeeredVpc</code> </b> - A peered VPC</p> </li> <li> <p> <b> <code>LoadBalancer</code> </b> - A Lightsail load balancer</p> </li> <li> <p> <b> <code>LoadBalancerTlsCertificate</code> </b> - An SSL/TLS certificate associated with a Lightsail load balancer</p> </li> <li> <p> <b> <code>Disk</code> </b> - A Lightsail block storage disk</p> </li> <li> <p> <b> <code>DiskSnapshot</code> </b> - A block storage disk snapshot</p> </li> </ul>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'loadBalancerName?': type(ResourceNameSchema).and(
    type('unknown').describe('The load balancer name where your SSL/TLS certificate is attached.'),
  ),
  'isAttached?': type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
    ),
  ),
  'status?': type(LoadBalancerTlsCertificateStatusSchema).and(
    type('unknown').describe(
      'The validation status of the SSL/TLS certificate. Valid values are below.',
    ),
  ),
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The domain name for your SSL/TLS certificate.'),
  ),
  'domainValidationRecords?': type(LoadBalancerTlsCertificateDomainValidationRecordListSchema).and(
    type('unknown').describe(
      'An array of LoadBalancerTlsCertificateDomainValidationRecord objects describing the records.',
    ),
  ),
  'failureReason?': type(LoadBalancerTlsCertificateFailureReasonSchema).and(
    type('unknown').describe(
      '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> to contact AWS Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
    ),
  ),
  'issuedAt?': type(IsoDateSchema).and(
    type('unknown').describe('The time when the SSL/TLS certificate was issued.'),
  ),
  'issuer?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The issuer of the certificate.'),
  ),
  'keyAlgorithm?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The algorithm used to generate the key pair (the public and private key).',
    ),
  ),
  'notAfter?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the SSL/TLS certificate expires.'),
  ),
  'notBefore?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the SSL/TLS certificate is first valid.'),
  ),
  'renewalSummary?': type(LoadBalancerTlsCertificateRenewalSummarySchema).and(
    type('unknown').describe(
      'An object that describes the status of the certificate renewal managed by Lightsail.',
    ),
  ),
  'revocationReason?': type(LoadBalancerTlsCertificateRevocationReasonSchema).and(
    type('unknown').describe(
      'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
    ),
  ),
  'revokedAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
    ),
  ),
  'serial?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The serial number of the certificate.'),
  ),
  'signatureAlgorithm?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The algorithm that was used to sign the certificate.'),
  ),
  'subject?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the entity that is associated with the public key contained in the certificate.',
    ),
  ),
  'subjectAlternativeNames?': type(StringListSchema).and(
    type('unknown').describe(
      'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.',
    ),
  ),
}).describe(
  '<p>Describes a load balancer SSL/TLS certificate.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p>',
)

export type LoadBalancerTlsCertificate = typeof LoadBalancerTlsCertificateSchema.infer

export const LoadBalancerTlsCertificateListSchema = type(LoadBalancerTlsCertificateSchema).array()

export type LoadBalancerTlsCertificateList = typeof LoadBalancerTlsCertificateListSchema.infer

export const GetLoadBalancerTlsCertificatesResultSchema = type({
  'tlsCertificates?': type(LoadBalancerTlsCertificateListSchema).and(
    type('unknown').describe(
      'An array of LoadBalancerTlsCertificate objects describing your SSL/TLS certificates.',
    ),
  ),
})

export type GetLoadBalancerTlsCertificatesResult =
  typeof GetLoadBalancerTlsCertificatesResultSchema.infer

export const GetLoadBalancerTlsCertificatesRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the load balancer you associated with your SSL/TLS certificate.',
    ),
  ),
})

export type GetLoadBalancerTlsCertificatesRequest =
  typeof GetLoadBalancerTlsCertificatesRequestSchema.infer

export const LoadBalancerTlsPolicySchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the TLS security policy.'),
  ),
  'isDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether the TLS security policy is the default.',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('The description of the TLS security policy.'),
  ),
  'protocols?': type(StringListSchema).and(
    type('unknown').describe('The protocols used in a given TLS security policy.'),
  ),
  'ciphers?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The ciphers used by the TLS security policy.</p> <p>The ciphers are listed in order of preference.</p>',
    ),
  ),
}).describe(
  '<p>Describes the TLS security policies that are available for Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
)

export type LoadBalancerTlsPolicy = typeof LoadBalancerTlsPolicySchema.infer

export const LoadBalancerTlsPolicyListSchema = type(LoadBalancerTlsPolicySchema).array()

export type LoadBalancerTlsPolicyList = typeof LoadBalancerTlsPolicyListSchema.infer

export const GetLoadBalancerTlsPoliciesResultSchema = type({
  'tlsPolicies?': type(LoadBalancerTlsPolicyListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the TLS security policies that are available.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancerTlsPolicies</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetLoadBalancerTlsPoliciesResult = typeof GetLoadBalancerTlsPoliciesResultSchema.infer

export const GetLoadBalancerTlsPoliciesRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancerTlsPolicies</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetLoadBalancerTlsPoliciesRequest = typeof GetLoadBalancerTlsPoliciesRequestSchema.infer

export const LoadBalancerListSchema = type(LoadBalancerSchema).array()

export type LoadBalancerList = typeof LoadBalancerListSchema.infer

export const GetLoadBalancersResultSchema = type({
  'loadBalancers?': type(LoadBalancerListSchema).and(
    type('unknown').describe('An array of LoadBalancer objects describing your load balancers.'),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancers</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetLoadBalancersResult = typeof GetLoadBalancersResultSchema.infer

export const GetLoadBalancersRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancers</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetLoadBalancersRequest = typeof GetLoadBalancersRequestSchema.infer

export const GetOperationResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type GetOperationResult = typeof GetOperationResultSchema.infer

export const GetOperationRequestSchema = type({
  operationId: type(NonEmptyStringSchema).and(
    type('unknown').describe('A GUID used to identify the operation.'),
  ),
})

export type GetOperationRequest = typeof GetOperationRequestSchema.infer

export const GetOperationsResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperations</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetOperationsResult = typeof GetOperationsResultSchema.infer

export const GetOperationsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperations</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetOperationsRequest = typeof GetOperationsRequestSchema.infer

export const GetOperationsForResourceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
  'nextPageCount?': type(StringSchema).and(
    type('unknown').describe(
      '<p>(Deprecated) Returns the number of pages of results that remain.</p> <note> <p>In releases prior to June 12, 2017, this parameter returned <code>null</code> by the API. It is now deprecated, and the API returns the <code>next page token</code> parameter instead.</p> </note>',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperationsForResource</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetOperationsForResourceResult = typeof GetOperationsForResourceResultSchema.infer

export const GetOperationsForResourceRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource for which you are requesting information.'),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperationsForResource</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetOperationsForResourceRequest = typeof GetOperationsForResourceRequestSchema.infer

export const AvailabilityZoneSchema = type({
  'zoneName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the Availability Zone. The format is <code>us-east-2a</code> (case-sensitive).',
    ),
  ),
  'state?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The state of the Availability Zone.'),
  ),
}).describe(
  'Describes an Availability Zone. This is returned only as part of a <code>GetRegions</code> request.',
)

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZoneListSchema = type(AvailabilityZoneSchema).array()

export type AvailabilityZoneList = typeof AvailabilityZoneListSchema.infer

export const RegionSchema = type({
  'continentCode?': type(StringSchema).and(
    type('unknown').describe('The continent code (e.g., <code>NA</code>, meaning North America).'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the Amazon Web Services Region (e.g., <code>This region is recommended to serve users in the eastern United States and eastern Canada</code>).',
    ),
  ),
  'displayName?': type(StringSchema).and(
    type('unknown').describe('The display name (e.g., <code>Ohio</code>).'),
  ),
  'name?': type(RegionNameSchema).and(
    type('unknown').describe('The region name (e.g., <code>us-east-2</code>).'),
  ),
  'availabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe(
      'The Availability Zones. Follows the format <code>us-east-2a</code> (case-sensitive).',
    ),
  ),
  'relationalDatabaseAvailabilityZones?': type(AvailabilityZoneListSchema).and(
    type('unknown').describe(
      'The Availability Zones for databases. Follows the format <code>us-east-2a</code> (case-sensitive).',
    ),
  ),
}).describe('Describes the Amazon Web Services Region.')

export type Region = typeof RegionSchema.infer

export const RegionListSchema = type(RegionSchema).array()

export type RegionList = typeof RegionListSchema.infer

export const GetRegionsResultSchema = type({
  'regions?': type(RegionListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about your get regions request.',
    ),
  ),
})

export type GetRegionsResult = typeof GetRegionsResultSchema.infer

export const GetRegionsRequestSchema = type({
  'includeAvailabilityZones?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether to also include Availability Zones in your get regions request. Availability Zones are indicated with a letter: e.g., <code>us-east-2a</code>.',
    ),
  ),
  'includeRelationalDatabaseAvailabilityZones?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether to also include Availability Zones for databases in your get regions request. Availability Zones are indicated with a letter (e.g., <code>us-east-2a</code>).',
    ),
  ),
})

export type GetRegionsRequest = typeof GetRegionsRequestSchema.infer

export const RelationalDatabaseHardwareSchema = type({
  'cpuCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of vCPUs for the database.'),
  ),
  'diskSizeInGb?': type(IntegerSchema).and(
    type('unknown').describe('The size of the disk for the database.'),
  ),
  'ramSizeInGb?': type(FloatSchema).and(
    type('unknown').describe('The amount of RAM in GB for the database.'),
  ),
}).describe('Describes the hardware of a database.')

export type RelationalDatabaseHardware = typeof RelationalDatabaseHardwareSchema.infer

export const PendingModifiedRelationalDatabaseValuesSchema = type({
  'masterUserPassword?': type(StringSchema).and(
    type('unknown').describe('The password for the master user of the database.'),
  ),
  'engineVersion?': type(StringSchema).and(
    type('unknown').describe('The database engine version.'),
  ),
  'backupRetentionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether automated backup retention is enabled.',
    ),
  ),
}).describe('Describes a pending database value modification.')

export type PendingModifiedRelationalDatabaseValues =
  typeof PendingModifiedRelationalDatabaseValuesSchema.infer

export const RelationalDatabaseEndpointSchema = type({
  'port?': type(IntegerSchema).and(
    type('unknown').describe('Specifies the port that the database is listening on.'),
  ),
  'address?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Specifies the DNS address of the database.'),
  ),
}).describe('Describes an endpoint for a database.')

export type RelationalDatabaseEndpoint = typeof RelationalDatabaseEndpointSchema.infer

export const PendingMaintenanceActionSchema = type({
  'action?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The type of pending database maintenance action.'),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Additional detail about the pending database maintenance action.'),
  ),
  'currentApplyDate?': type(IsoDateSchema).and(
    type('unknown').describe('The effective date of the pending database maintenance action.'),
  ),
}).describe('Describes a pending database maintenance action.')

export type PendingMaintenanceAction = typeof PendingMaintenanceActionSchema.infer

export const PendingMaintenanceActionListSchema = type(PendingMaintenanceActionSchema).array()

export type PendingMaintenanceActionList = typeof PendingMaintenanceActionListSchema.infer

export const RelationalDatabaseSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The unique name of the database resource in Lightsail.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the database.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code for the database. Include this code in your email to support when you have questions about a database in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the database was created. Formatted in Unix time.',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The Region name and Availability Zone where the database is located.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The Lightsail resource type for the database (for example, <code>RelationalDatabase</code>).',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'relationalDatabaseBlueprintId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The blueprint ID for the database. A blueprint describes the major engine version of a database.',
    ),
  ),
  'relationalDatabaseBundleId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The bundle ID for the database. A bundle describes the performance specifications for your database.',
    ),
  ),
  'masterDatabaseName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the master database created when the Lightsail database resource is created.',
    ),
  ),
  'hardware?': type(RelationalDatabaseHardwareSchema).and(
    type('unknown').describe('Describes the hardware of the database.'),
  ),
  'state?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Describes the current state of the database.'),
  ),
  'secondaryAvailabilityZone?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Describes the secondary Availability Zone of a high availability database.</p> <p>The secondary database is used for failover support of a high availability database.</p>',
    ),
  ),
  'backupRetentionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether automated backup retention is enabled for the database.',
    ),
  ),
  'pendingModifiedValues?': type(PendingModifiedRelationalDatabaseValuesSchema).and(
    type('unknown').describe('Describes pending database value modifications.'),
  ),
  'engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The database software (for example, <code>MySQL</code>).'),
  ),
  'engineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The database engine version (for example, <code>5.7.23</code>).'),
  ),
  'latestRestorableTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The latest point in time to which the database can be restored. Formatted in Unix time.',
    ),
  ),
  'masterUsername?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The master user name of the database.'),
  ),
  'parameterApplyStatus?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The status of parameter updates for the database.'),
  ),
  'preferredBackupWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The daily time range during which automated backups are created for the database (for example, <code>16:00-16:30</code>).',
    ),
  ),
  'preferredMaintenanceWindow?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur on the database.</p> <p>In the format <code>ddd:hh24:mi-ddd:hh24:mi</code>. For example, <code>Tue:17:00-Tue:17:30</code>.</p>',
    ),
  ),
  'publiclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the database is publicly accessible.',
    ),
  ),
  'masterEndpoint?': type(RelationalDatabaseEndpointSchema).and(
    type('unknown').describe('The master endpoint for the database.'),
  ),
  'pendingMaintenanceActions?': type(PendingMaintenanceActionListSchema).and(
    type('unknown').describe('Describes the pending maintenance actions for the database.'),
  ),
  'caCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe('The certificate associated with the database.'),
  ),
}).describe('Describes a database.')

export type RelationalDatabase = typeof RelationalDatabaseSchema.infer

export const GetRelationalDatabaseResultSchema = type({
  'relationalDatabase?': type(RelationalDatabaseSchema).and(
    type('unknown').describe('An object describing the specified database.'),
  ),
})

export type GetRelationalDatabaseResult = typeof GetRelationalDatabaseResultSchema.infer

export const GetRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database that you are looking up.'),
  ),
})

export type GetRelationalDatabaseRequest = typeof GetRelationalDatabaseRequestSchema.infer

export const RelationalDatabaseEngineSchema = type("'mysql'")

export type RelationalDatabaseEngine = typeof RelationalDatabaseEngineSchema.infer

export const RelationalDatabaseBlueprintSchema = type({
  'blueprintId?': type(StringSchema).and(
    type('unknown').describe('The ID for the database blueprint.'),
  ),
  'engine?': type(RelationalDatabaseEngineSchema).and(
    type('unknown').describe(
      'The database software of the database blueprint (for example, <code>MySQL</code>).',
    ),
  ),
  'engineVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The database engine version for the database blueprint (for example, <code>5.7.23</code>).',
    ),
  ),
  'engineDescription?': type(StringSchema).and(
    type('unknown').describe('The description of the database engine for the database blueprint.'),
  ),
  'engineVersionDescription?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the database engine version for the database blueprint.',
    ),
  ),
  'isEngineDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the engine version is the default for the database blueprint.',
    ),
  ),
}).describe(
  'Describes a database image, or blueprint. A blueprint describes the major engine version of a database.',
)

export type RelationalDatabaseBlueprint = typeof RelationalDatabaseBlueprintSchema.infer

export const RelationalDatabaseBlueprintListSchema = type(RelationalDatabaseBlueprintSchema).array()

export type RelationalDatabaseBlueprintList = typeof RelationalDatabaseBlueprintListSchema.infer

export const GetRelationalDatabaseBlueprintsResultSchema = type({
  'blueprints?': type(RelationalDatabaseBlueprintListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database blueprints request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabaseBlueprintsResult =
  typeof GetRelationalDatabaseBlueprintsResultSchema.infer

export const GetRelationalDatabaseBlueprintsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabaseBlueprintsRequest =
  typeof GetRelationalDatabaseBlueprintsRequestSchema.infer

export const RelationalDatabaseBundleSchema = type({
  'bundleId?': type(StringSchema).and(type('unknown').describe('The ID for the database bundle.')),
  'name?': type(StringSchema).and(type('unknown').describe('The name for the database bundle.')),
  'price?': type(FloatSchema).and(
    type('unknown').describe('The cost of the database bundle in US currency.'),
  ),
  'ramSizeInGb?': type(FloatSchema).and(
    type('unknown').describe(
      'The amount of RAM in GB (for example, <code>2.0</code>) for the database bundle.',
    ),
  ),
  'diskSizeInGb?': type(IntegerSchema).and(
    type('unknown').describe('The size of the disk for the database bundle.'),
  ),
  'transferPerMonthInGb?': type(IntegerSchema).and(
    type('unknown').describe('The data transfer rate per month in GB for the database bundle.'),
  ),
  'cpuCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of virtual CPUs (vCPUs) for the database bundle.'),
  ),
  'isEncrypted?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the database bundle is encrypted.',
    ),
  ),
  'isActive?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the database bundle is active.'),
  ),
}).describe(
  'Describes a database bundle. A bundle describes the performance specifications of the database.',
)

export type RelationalDatabaseBundle = typeof RelationalDatabaseBundleSchema.infer

export const RelationalDatabaseBundleListSchema = type(RelationalDatabaseBundleSchema).array()

export type RelationalDatabaseBundleList = typeof RelationalDatabaseBundleListSchema.infer

export const GetRelationalDatabaseBundlesResultSchema = type({
  'bundles?': type(RelationalDatabaseBundleListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database bundles request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabaseBundlesResult =
  typeof GetRelationalDatabaseBundlesResultSchema.infer

export const GetRelationalDatabaseBundlesRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
  'includeInactive?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
    ),
  ),
})

export type GetRelationalDatabaseBundlesRequest =
  typeof GetRelationalDatabaseBundlesRequestSchema.infer

export const RelationalDatabaseEventSchema = type({
  'resource?': type(ResourceNameSchema).and(
    type('unknown').describe('The database that the database event relates to.'),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the database event was created.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message of the database event.'),
  ),
  'eventCategories?': type(StringListSchema).and(
    type('unknown').describe('The category that the database event belongs to.'),
  ),
}).describe('Describes an event for a database.')

export type RelationalDatabaseEvent = typeof RelationalDatabaseEventSchema.infer

export const RelationalDatabaseEventListSchema = type(RelationalDatabaseEventSchema).array()

export type RelationalDatabaseEventList = typeof RelationalDatabaseEventListSchema.infer

export const GetRelationalDatabaseEventsResultSchema = type({
  'relationalDatabaseEvents?': type(RelationalDatabaseEventListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database events request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseEvents</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabaseEventsResult = typeof GetRelationalDatabaseEventsResultSchema.infer

export const GetRelationalDatabaseEventsRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database from which to get events.'),
  ),
  'durationInMinutes?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of minutes in the past from which to retrieve events. For example, to get all events from the past 2 hours, enter 120.</p> <p>Default: <code>60</code> </p> <p>The minimum is 1 and the maximum is 14 days (20160 minutes).</p>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseEvents</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabaseEventsRequest =
  typeof GetRelationalDatabaseEventsRequestSchema.infer

export const LogEventSchema = type({
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the database log event was created.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The message of the database log event.'),
  ),
}).describe('Describes a database log event.')

export type LogEvent = typeof LogEventSchema.infer

export const LogEventListSchema = type(LogEventSchema).array()

export type LogEventList = typeof LogEventListSchema.infer

export const GetRelationalDatabaseLogEventsResultSchema = type({
  'resourceLogEvents?': type(LogEventListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database log events request.',
    ),
  ),
  'nextBackwardToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for advancing to the previous page of results from your get relational database log events request.',
    ),
  ),
  'nextForwardToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for advancing to the next page of results from your get relational database log events request.',
    ),
  ),
})

export type GetRelationalDatabaseLogEventsResult =
  typeof GetRelationalDatabaseLogEventsResultSchema.infer

export const GetRelationalDatabaseLogEventsRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database for which to get log events.'),
  ),
  logStreamName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the log stream.</p> <p>Use the <code>get relational database log streams</code> operation to get a list of available log streams.</p>',
    ),
  ),
  'startTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The start of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
    ),
  ),
  'endTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
    ),
  ),
  'startFromHead?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Parameter to specify if the log should start from head or tail. If <code>true</code> is specified, the log event starts from the head of the log. If <code>false</code> is specified, the log event starts from the tail of the log.</p> <note> <p>For PostgreSQL, the default value of <code>false</code> is the only option available.</p> </note>',
    ),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next or previous page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseLogEvents</code> request. If your results are paginated, the response will return a next forward token and/or next backward token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabaseLogEventsRequest =
  typeof GetRelationalDatabaseLogEventsRequestSchema.infer

export const GetRelationalDatabaseLogStreamsResultSchema = type({
  'logStreams?': type(StringListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database log streams request.',
    ),
  ),
})

export type GetRelationalDatabaseLogStreamsResult =
  typeof GetRelationalDatabaseLogStreamsResultSchema.infer

export const GetRelationalDatabaseLogStreamsRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database for which to get log streams.'),
  ),
})

export type GetRelationalDatabaseLogStreamsRequest =
  typeof GetRelationalDatabaseLogStreamsRequestSchema.infer

export const GetRelationalDatabaseMasterUserPasswordResultSchema = type({
  'masterUserPassword?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The master user password for the <code>password version</code> specified.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the specified version of the master user password was created.',
    ),
  ),
})

export type GetRelationalDatabaseMasterUserPasswordResult =
  typeof GetRelationalDatabaseMasterUserPasswordResultSchema.infer

export const RelationalDatabasePasswordVersionSchema = type("'CURRENT' | 'PREVIOUS' | 'PENDING'")

export type RelationalDatabasePasswordVersion = typeof RelationalDatabasePasswordVersionSchema.infer

export const GetRelationalDatabaseMasterUserPasswordRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of your database for which to get the master user password.',
    ),
  ),
  'passwordVersion?': type(RelationalDatabasePasswordVersionSchema).and(
    type('unknown').describe(
      '<p>The password version to return.</p> <p>Specifying <code>CURRENT</code> or <code>PREVIOUS</code> returns the current or previous passwords respectively. Specifying <code>PENDING</code> returns the newest version of the password that will rotate to <code>CURRENT</code>. After the <code>PENDING</code> password rotates to <code>CURRENT</code>, the <code>PENDING</code> password is no longer available.</p> <p>Default: <code>CURRENT</code> </p>',
    ),
  ),
})

export type GetRelationalDatabaseMasterUserPasswordRequest =
  typeof GetRelationalDatabaseMasterUserPasswordRequestSchema.infer

export const RelationalDatabaseMetricNameSchema = type(
  "'CPUUtilization' | 'DatabaseConnections' | 'DiskQueueDepth' | 'FreeStorageSpace' | 'NetworkReceiveThroughput' | 'NetworkTransmitThroughput'",
)

export type RelationalDatabaseMetricName = typeof RelationalDatabaseMetricNameSchema.infer

export const GetRelationalDatabaseMetricDataResultSchema = type({
  'metricName?': type(RelationalDatabaseMetricNameSchema).and(
    type('unknown').describe('The name of the metric returned.'),
  ),
  'metricData?': type(MetricDatapointListSchema).and(
    type('unknown').describe('An array of objects that describe the metric data returned.'),
  ),
})

export type GetRelationalDatabaseMetricDataResult =
  typeof GetRelationalDatabaseMetricDataResultSchema.infer

export const GetRelationalDatabaseMetricDataRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database from which to get metric data.'),
  ),
  metricName: type(RelationalDatabaseMetricNameSchema).and(
    type('unknown').describe(
      '<p>The metric for which you want to return information.</p> <p>Valid relational database metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value. All relational database metric data is available in 1-minute (60 seconds) granularity.</p> <ul> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of CPU utilization currently in use on the database.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>DatabaseConnections</code> </b> - The number of database connections in use.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>DiskQueueDepth</code> </b> - The number of outstanding IOs (read/write requests) that are waiting to access the disk.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>FreeStorageSpace</code> </b> - The amount of available storage space.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkReceiveThroughput</code> </b> - The incoming (Receive) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> <li> <p> <b> <code>NetworkTransmitThroughput</code> </b> - The outgoing (Transmit) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> </ul>',
    ),
  ),
  period: type(MetricPeriodSchema).and(
    type('unknown').describe(
      '<p>The granularity, in seconds, of the returned data points.</p> <p>All relational database metric data is available in 1-minute (60 seconds) granularity.</p>',
    ),
  ),
  startTime: type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The start of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
    ),
  ),
  endTime: type(IsoDateSchema).and(
    type('unknown').describe(
      '<p>The end of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
    ),
  ),
  unit: type(MetricUnitSchema).and(
    type('unknown').describe(
      'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
    ),
  ),
  statistics: type(MetricStatisticListSchema).and(
    type('unknown').describe(
      '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
    ),
  ),
})

export type GetRelationalDatabaseMetricDataRequest =
  typeof GetRelationalDatabaseMetricDataRequestSchema.infer

export const RelationalDatabaseParameterSchema = type({
  'allowedValues?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid range of values for the parameter.'),
  ),
  'applyMethod?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Indicates when parameter updates are applied.</p> <p>Can be <code>immediate</code> or <code>pending-reboot</code>.</p>',
    ),
  ),
  'applyType?': type(StringSchema).and(
    type('unknown').describe('Specifies the engine-specific parameter type.'),
  ),
  'dataType?': type(StringSchema).and(
    type('unknown').describe('Specifies the valid data type for the parameter.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('Provides a description of the parameter.'),
  ),
  'isModifiable?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the parameter can be modified.'),
  ),
  'parameterName?': type(StringSchema).and(
    type('unknown').describe('Specifies the name of the parameter.'),
  ),
  'parameterValue?': type(StringSchema).and(
    type('unknown').describe('Specifies the value of the parameter.'),
  ),
}).describe('Describes the parameters of a database.')

export type RelationalDatabaseParameter = typeof RelationalDatabaseParameterSchema.infer

export const RelationalDatabaseParameterListSchema = type(RelationalDatabaseParameterSchema).array()

export type RelationalDatabaseParameterList = typeof RelationalDatabaseParameterListSchema.infer

export const GetRelationalDatabaseParametersResultSchema = type({
  'parameters?': type(RelationalDatabaseParameterListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database parameters request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseParameters</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabaseParametersResult =
  typeof GetRelationalDatabaseParametersResultSchema.infer

export const GetRelationalDatabaseParametersRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database for which to get parameters.'),
  ),
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseParameters</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabaseParametersRequest =
  typeof GetRelationalDatabaseParametersRequestSchema.infer

export const RelationalDatabaseSnapshotSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database snapshot.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the database snapshot.'),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe('The timestamp when the database snapshot was created.'),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe(
      'The Region name and Availability Zone where the database snapshot is located.',
    ),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The Lightsail resource type.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
    ),
  ),
  'engine?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The software of the database snapshot (for example, <code>MySQL</code>)',
    ),
  ),
  'engineVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The database engine version for the database snapshot (for example, <code>5.7.23</code>).',
    ),
  ),
  'sizeInGb?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of the disk in GB (for example, <code>32</code>) for the database snapshot.',
    ),
  ),
  'state?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The state of the database snapshot.'),
  ),
  'fromRelationalDatabaseName?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the source database from which the database snapshot was created.',
    ),
  ),
  'fromRelationalDatabaseArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the database from which the database snapshot was created.',
    ),
  ),
  'fromRelationalDatabaseBundleId?': type(StringSchema).and(
    type('unknown').describe(
      'The bundle ID of the database from which the database snapshot was created.',
    ),
  ),
  'fromRelationalDatabaseBlueprintId?': type(StringSchema).and(
    type('unknown').describe(
      'The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.',
    ),
  ),
}).describe('Describes a database snapshot.')

export type RelationalDatabaseSnapshot = typeof RelationalDatabaseSnapshotSchema.infer

export const GetRelationalDatabaseSnapshotResultSchema = type({
  'relationalDatabaseSnapshot?': type(RelationalDatabaseSnapshotSchema).and(
    type('unknown').describe('An object describing the specified database snapshot.'),
  ),
})

export type GetRelationalDatabaseSnapshotResult =
  typeof GetRelationalDatabaseSnapshotResultSchema.infer

export const GetRelationalDatabaseSnapshotRequestSchema = type({
  relationalDatabaseSnapshotName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the database snapshot for which to get information.'),
  ),
})

export type GetRelationalDatabaseSnapshotRequest =
  typeof GetRelationalDatabaseSnapshotRequestSchema.infer

export const RelationalDatabaseSnapshotListSchema = type(RelationalDatabaseSnapshotSchema).array()

export type RelationalDatabaseSnapshotList = typeof RelationalDatabaseSnapshotListSchema.infer

export const GetRelationalDatabaseSnapshotsResultSchema = type({
  'relationalDatabaseSnapshots?': type(RelationalDatabaseSnapshotListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational database snapshots request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabaseSnapshotsResult =
  typeof GetRelationalDatabaseSnapshotsResultSchema.infer

export const GetRelationalDatabaseSnapshotsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabaseSnapshotsRequest =
  typeof GetRelationalDatabaseSnapshotsRequestSchema.infer

export const RelationalDatabaseListSchema = type(RelationalDatabaseSchema).array()

export type RelationalDatabaseList = typeof RelationalDatabaseListSchema.infer

export const GetRelationalDatabasesResultSchema = type({
  'relationalDatabases?': type(RelationalDatabaseListSchema).and(
    type('unknown').describe(
      'An object describing the result of your get relational databases request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabases</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetRelationalDatabasesResult = typeof GetRelationalDatabasesResultSchema.infer

export const GetRelationalDatabasesRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabases</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetRelationalDatabasesRequest = typeof GetRelationalDatabasesRequestSchema.infer

export const StaticIpSchema = type({
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the static IP (e.g., <code>StaticIP-Ohio-EXAMPLE</code>).',
    ),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the static IP (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:StaticIp/9cbb4a9e-f8e3-4dfe-b57e-12345EXAMPLE</code>).',
    ),
  ),
  'supportCode?': type(StringSchema).and(
    type('unknown').describe(
      'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
    ),
  ),
  'createdAt?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp when the static IP was created (e.g., <code>1479735304.222</code>).',
    ),
  ),
  'location?': type(ResourceLocationSchema).and(
    type('unknown').describe('The region and Availability Zone where the static IP was created.'),
  ),
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The resource type (usually <code>StaticIp</code>).'),
  ),
  'ipAddress?': type(IpAddressSchema).and(type('unknown').describe('The static IP address.')),
  'attachedTo?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The instance where the static IP is attached (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
    ),
  ),
  'isAttached?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether the static IP is attached.'),
  ),
}).describe('Describes a static IP.')

export type StaticIp = typeof StaticIpSchema.infer

export const GetStaticIpResultSchema = type({
  'staticIp?': type(StaticIpSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the requested static IP.',
    ),
  ),
})

export type GetStaticIpResult = typeof GetStaticIpResultSchema.infer

export const GetStaticIpRequestSchema = type({
  staticIpName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the static IP in Lightsail.'),
  ),
})

export type GetStaticIpRequest = typeof GetStaticIpRequestSchema.infer

export const StaticIpListSchema = type(StaticIpSchema).array()

export type StaticIpList = typeof StaticIpListSchema.infer

export const GetStaticIpsResultSchema = type({
  'staticIps?': type(StaticIpListSchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about your get static IPs request.',
    ),
  ),
  'nextPageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetStaticIps</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
    ),
  ),
})

export type GetStaticIpsResult = typeof GetStaticIpsResultSchema.infer

export const GetStaticIpsRequestSchema = type({
  'pageToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetStaticIps</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
    ),
  ),
})

export type GetStaticIpsRequest = typeof GetStaticIpsRequestSchema.infer

export const ImportKeyPairResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type ImportKeyPairResult = typeof ImportKeyPairResultSchema.infer

export const ImportKeyPairRequestSchema = type({
  keyPairName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the key pair for which you want to import the public key.',
    ),
  ),
  publicKeyBase64: type(Base64Schema).and(
    type('unknown').describe('A base64-encoded public key of the <code>ssh-rsa</code> type.'),
  ),
})

export type ImportKeyPairRequest = typeof ImportKeyPairRequestSchema.infer

export const IsVpcPeeredResultSchema = type({
  'isPeered?': type(BooleanSchema).and(
    type('unknown').describe(
      'Returns <code>true</code> if the Lightsail VPC is peered; otherwise, <code>false</code>.',
    ),
  ),
})

export type IsVpcPeeredResult = typeof IsVpcPeeredResultSchema.infer

export const IsVpcPeeredRequestSchema = type({})

export type IsVpcPeeredRequest = typeof IsVpcPeeredRequestSchema.infer

export const OpenInstancePublicPortsResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type OpenInstancePublicPortsResult = typeof OpenInstancePublicPortsResultSchema.infer

export const OpenInstancePublicPortsRequestSchema = type({
  portInfo: type(PortInfoSchema).and(
    type('unknown').describe('An object to describe the ports to open for the specified instance.'),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which to open ports.'),
  ),
})

export type OpenInstancePublicPortsRequest = typeof OpenInstancePublicPortsRequestSchema.infer

export const PeerVpcResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type PeerVpcResult = typeof PeerVpcResultSchema.infer

export const PeerVpcRequestSchema = type({})

export type PeerVpcRequest = typeof PeerVpcRequestSchema.infer

export const PutAlarmResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type PutAlarmResult = typeof PutAlarmResultSchema.infer

export const PutAlarmRequestSchema = type({
  alarmName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.',
    ),
  ),
  metricName: type(MetricNameSchema).and(
    type('unknown').describe(
      '<p>The name of the metric to associate with the alarm.</p> <p>You can configure up to two alarms per metric.</p> <p>The following metrics are available for each resource type:</p> <ul> <li> <p> <b>Instances</b>: <code>BurstCapacityPercentage</code>, <code>BurstCapacityTime</code>, <code>CPUUtilization</code>, <code>NetworkIn</code>, <code>NetworkOut</code>, <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code>.</p> </li> <li> <p> <b>Load balancers</b>: <code>ClientTLSNegotiationErrorCount</code>, <code>HealthyHostCount</code>, <code>UnhealthyHostCount</code>, <code>HTTPCode_LB_4XX_Count</code>, <code>HTTPCode_LB_5XX_Count</code>, <code>HTTPCode_Instance_2XX_Count</code>, <code>HTTPCode_Instance_3XX_Count</code>, <code>HTTPCode_Instance_4XX_Count</code>, <code>HTTPCode_Instance_5XX_Count</code>, <code>InstanceResponseTime</code>, <code>RejectedConnectionCount</code>, and <code>RequestCount</code>.</p> </li> <li> <p> <b>Relational databases</b>: <code>CPUUtilization</code>, <code>DatabaseConnections</code>, <code>DiskQueueDepth</code>, <code>FreeStorageSpace</code>, <code>NetworkReceiveThroughput</code>, and <code>NetworkTransmitThroughput</code>.</p> </li> </ul> <p>For more information about these metrics, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-resource-health-metrics#available-metrics">Metrics available in Lightsail</a>.</p>',
    ),
  ),
  monitoredResourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the Lightsail resource that will be monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
    ),
  ),
  comparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.',
    ),
  ),
  threshold: type(DoubleSchema).and(
    type('unknown').describe('The value against which the specified statistic is compared.'),
  ),
  evaluationPeriods: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (<code>evaluationPeriods</code>) is the N.</p> <p>If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies the rolling period of time in which data points are evaluated.</p> <p>Each evaluation period is five minutes long. For example, specify an evaluation period of 24 to evaluate a metric over a rolling period of two hours.</p> <p>You can specify a minimum valuation period of 1 (5 minutes), and a maximum evaluation period of 288 (24 hours).</p>',
    ),
  ),
  'datapointsToAlarm?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (<code>datapointsToAlarm</code>) is the M.',
    ),
  ),
  'treatMissingData?': type(TreatMissingDataSchema).and(
    type('unknown').describe(
      '<p>Sets how this alarm will handle missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul> <p>If <code>treatMissingData</code> is not specified, the default behavior of <code>missing</code> is used.</p>',
    ),
  ),
  'contactProtocols?': type(ContactProtocolsListSchema).and(
    type('unknown').describe(
      '<p>The contact protocols to use for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.</p> <p>A notification is sent via the specified contact protocol if notifications are enabled for the alarm, and when the alarm is triggered.</p> <p>A notification is not sent if a contact protocol is not specified, if the specified contact protocol is not configured in the Amazon Web Services Region, or if notifications are not enabled for the alarm using the <code>notificationEnabled</code> paramater.</p> <p>Use the <code>CreateContactMethod</code> action to configure a contact protocol in an Amazon Web Services Region.</p>',
    ),
  ),
  'notificationTriggers?': type(NotificationTriggerListSchema).and(
    type('unknown').describe(
      "<p>The alarm states that trigger a notification.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul> <p>When you specify a notification trigger, the <code>ALARM</code> state must be specified. The <code>INSUFFICIENT_DATA</code> and <code>OK</code> states can be specified in addition to the <code>ALARM</code> state.</p> <ul> <li> <p>If you specify <code>OK</code> as an alarm trigger, a notification is sent when the alarm switches from an <code>ALARM</code> or <code>INSUFFICIENT_DATA</code> alarm state to an <code>OK</code> state. This can be thought of as an <i>all clear</i> alarm notification.</p> </li> <li> <p>If you specify <code>INSUFFICIENT_DATA</code> as the alarm trigger, a notification is sent when the alarm switches from an <code>OK</code> or <code>ALARM</code> alarm state to an <code>INSUFFICIENT_DATA</code> state.</p> </li> </ul> <p>The notification trigger defaults to <code>ALARM</code> if you don't specify this parameter.</p>",
    ),
  ),
  'notificationEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>Indicates whether the alarm is enabled.</p> <p>Notifications are enabled by default if you don't specify this parameter.</p>",
    ),
  ),
})

export type PutAlarmRequest = typeof PutAlarmRequestSchema.infer

export const PutInstancePublicPortsResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type PutInstancePublicPortsResult = typeof PutInstancePublicPortsResultSchema.infer

export const PortInfoListSchema = type(PortInfoSchema).array()

export type PortInfoList = typeof PortInfoListSchema.infer

export const PutInstancePublicPortsRequestSchema = type({
  portInfos: type(PortInfoListSchema).and(
    type('unknown').describe(
      'An array of objects to describe the ports to open for the specified instance.',
    ),
  ),
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which to open ports.'),
  ),
})

export type PutInstancePublicPortsRequest = typeof PutInstancePublicPortsRequestSchema.infer

export const RebootInstanceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type RebootInstanceResult = typeof RebootInstanceResultSchema.infer

export const RebootInstanceRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance to reboot.'),
  ),
})

export type RebootInstanceRequest = typeof RebootInstanceRequestSchema.infer

export const RebootRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type RebootRelationalDatabaseResult = typeof RebootRelationalDatabaseResultSchema.infer

export const RebootRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database to reboot.'),
  ),
})

export type RebootRelationalDatabaseRequest = typeof RebootRelationalDatabaseRequestSchema.infer

export const RegisterContainerImageResultSchema = type({
  'containerImage?': type(ContainerImageSchema).and(
    type('unknown').describe(
      'An object that describes a container image that is registered to a Lightsail container service',
    ),
  ),
})

export type RegisterContainerImageResult = typeof RegisterContainerImageResultSchema.infer

export const ContainerLabelSchema = type('string')
  .and(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 53 || ctx.mustBe('at most 53 characters'))

export type ContainerLabel = typeof ContainerLabelSchema.infer

export const RegisterContainerImageRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe(
      'The name of the container service for which to register a container image.',
    ),
  ),
  label: type(ContainerLabelSchema).and(
    type('unknown').describe(
      "<p>The label for the container image when it's registered to the container service.</p> <p>Use a descriptive label that you can use to track the different versions of your registered container images.</p> <p>Use the <code>GetContainerImages</code> action to return the container images registered to a Lightsail container service. The label is the <code>&lt;imagelabel&gt;</code> portion of the following image name example:</p> <ul> <li> <p> <code>:container-service-1.&lt;imagelabel&gt;.1</code> </p> </li> </ul> <p>If the name of your container service is <code>mycontainerservice</code>, and the label that you specify is <code>mystaticwebsite</code>, then the name of the registered container image will be <code>:mycontainerservice.mystaticwebsite.1</code>.</p> <p>The number at the end of these image name examples represents the version of the registered container image. If you push and register another container image to the same Lightsail container service, with the same label, then the version number for the new registered container image will be <code>2</code>. If you push and register another container image, the version number will be <code>3</code>, and so on.</p>",
    ),
  ),
  digest: type(StringSchema).and(
    type('unknown').describe('The digest of the container image to be registered.'),
  ),
})

export type RegisterContainerImageRequest = typeof RegisterContainerImageRequestSchema.infer

export const ReleaseStaticIpResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type ReleaseStaticIpResult = typeof ReleaseStaticIpResultSchema.infer

export const ReleaseStaticIpRequestSchema = type({
  staticIpName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the static IP to delete.'),
  ),
})

export type ReleaseStaticIpRequest = typeof ReleaseStaticIpRequestSchema.infer

export const ResetDistributionCacheResultSchema = type({
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of the reset cache request.'),
  ),
  'createTime?': type(IsoDateSchema).and(
    type('unknown').describe(
      'The timestamp of the reset cache request (e.g., <code>1479734909.17</code>) in Unix time format.',
    ),
  ),
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type ResetDistributionCacheResult = typeof ResetDistributionCacheResultSchema.infer

export const ResetDistributionCacheRequestSchema = type({
  'distributionName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution for which to reset cache.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
})

export type ResetDistributionCacheRequest = typeof ResetDistributionCacheRequestSchema.infer

export const SendContactMethodVerificationResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type SendContactMethodVerificationResult =
  typeof SendContactMethodVerificationResultSchema.infer

export const ContactMethodVerificationProtocolSchema = type("'Email'")

export type ContactMethodVerificationProtocol = typeof ContactMethodVerificationProtocolSchema.infer

export const SendContactMethodVerificationRequestSchema = type({
  protocol: type(ContactMethodVerificationProtocolSchema).and(
    type('unknown').describe(
      'The protocol to verify, such as <code>Email</code> or <code>SMS</code> (text messaging).',
    ),
  ),
})

export type SendContactMethodVerificationRequest =
  typeof SendContactMethodVerificationRequestSchema.infer

export const SetIpAddressTypeResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type SetIpAddressTypeResult = typeof SetIpAddressTypeResultSchema.infer

export const SetIpAddressTypeRequestSchema = type({
  resourceType: type(ResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The resource type.</p> <p>The possible values are <code>Distribution</code>, <code>Instance</code>, and <code>LoadBalancer</code>.</p> <note> <p>Distribution-related APIs are available only in the N. Virginia (<code>us-east-1</code>) Amazon Web Services Region. Set your Amazon Web Services Region configuration to <code>us-east-1</code> to create, view, or edit distributions.</p> </note>',
    ),
  ),
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource for which to set the IP address type.'),
  ),
  ipAddressType: type(IpAddressTypeSchema).and(
    type('unknown').describe(
      '<p>The IP address type to set for the specified resource.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
    ),
  ),
})

export type SetIpAddressTypeRequest = typeof SetIpAddressTypeRequestSchema.infer

export const SetResourceAccessForBucketResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type SetResourceAccessForBucketResult = typeof SetResourceAccessForBucketResultSchema.infer

export const ResourceBucketAccessSchema = type("'allow' | 'deny'")

export type ResourceBucketAccess = typeof ResourceBucketAccessSchema.infer

export const SetResourceAccessForBucketRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the Lightsail instance for which to set bucket access. The instance must be in a running or stopped state.',
    ),
  ),
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe(
      'The name of the bucket for which to set access to another Lightsail resource.',
    ),
  ),
  access: type(ResourceBucketAccessSchema).and(
    type('unknown').describe(
      '<p>The access setting.</p> <p>The following access settings are available:</p> <ul> <li> <p> <code>allow</code> - Allows access to the bucket and its objects.</p> </li> <li> <p> <code>deny</code> - Denies access to the bucket and its objects. Use this setting to remove access for a resource previously set to <code>allow</code>.</p> </li> </ul>',
    ),
  ),
})

export type SetResourceAccessForBucketRequest = typeof SetResourceAccessForBucketRequestSchema.infer

export const StartGUISessionResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe('The available API operations.'),
  ),
})

export type StartGUISessionResult = typeof StartGUISessionResultSchema.infer

export const StartGUISessionRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
})

export type StartGUISessionRequest = typeof StartGUISessionRequestSchema.infer

export const StartInstanceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type StartInstanceResult = typeof StartInstanceResultSchema.infer

export const StartInstanceRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance (a virtual private server) to start.'),
  ),
})

export type StartInstanceRequest = typeof StartInstanceRequestSchema.infer

export const StartRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type StartRelationalDatabaseResult = typeof StartRelationalDatabaseResultSchema.infer

export const StartRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database to start.'),
  ),
})

export type StartRelationalDatabaseRequest = typeof StartRelationalDatabaseRequestSchema.infer

export const StopGUISessionResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe('The available API operations.'),
  ),
})

export type StopGUISessionResult = typeof StopGUISessionResultSchema.infer

export const StopGUISessionRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(type('unknown').describe('The resource name.')),
})

export type StopGUISessionRequest = typeof StopGUISessionRequestSchema.infer

export const StopInstanceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type StopInstanceResult = typeof StopInstanceResultSchema.infer

export const StopInstanceRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance (a virtual private server) to stop.'),
  ),
  'force?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When set to <code>True</code>, forces a Lightsail instance that is stuck in a <code>stopping</code> state to stop.</p> <important> <p>Only use the <code>force</code> parameter if your instance is stuck in the <code>stopping</code> state. In any other state, your instance should stop normally without adding this parameter to your API request.</p> </important>',
    ),
  ),
})

export type StopInstanceRequest = typeof StopInstanceRequestSchema.infer

export const StopRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type StopRelationalDatabaseResult = typeof StopRelationalDatabaseResultSchema.infer

export const StopRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database to stop.'),
  ),
  'relationalDatabaseSnapshotName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of your new database snapshot to be created before stopping your database.',
    ),
  ),
})

export type StopRelationalDatabaseRequest = typeof StopRelationalDatabaseRequestSchema.infer

export const TagResourceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const TagResourceRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource to which you are adding tags.'),
  ),
  'resourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to which you want to add a tag.',
    ),
  ),
  tags: type(TagListSchema).and(type('unknown').describe('The tag key and optional value.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestAlarmResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type TestAlarmResult = typeof TestAlarmResultSchema.infer

export const TestAlarmRequestSchema = type({
  alarmName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the alarm to test.'),
  ),
  state: type(AlarmStateSchema).and(
    type('unknown').describe(
      '<p>The alarm state to test.</p> <p>An alarm has the following possible states that can be tested:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
    ),
  ),
})

export type TestAlarmRequest = typeof TestAlarmRequestSchema.infer

export const UnpeerVpcResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UnpeerVpcResult = typeof UnpeerVpcResultSchema.infer

export const UnpeerVpcRequestSchema = type({})

export type UnpeerVpcRequest = typeof UnpeerVpcRequestSchema.infer

export const UntagResourceResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  resourceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource from which you are removing a tag.'),
  ),
  'resourceArn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource from which you want to remove a tag.',
    ),
  ),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag keys to delete from the specified resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateBucketResultSchema = type({
  'bucket?': type(BucketSchema).and(
    type('unknown').describe('An object that describes the bucket that is updated.'),
  ),
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateBucketResult = typeof UpdateBucketResultSchema.infer

export const UpdateBucketRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket to update.'),
  ),
  'accessRules?': type(AccessRulesSchema).and(
    type('unknown').describe(
      'An object that sets the public accessibility of objects in the specified bucket.',
    ),
  ),
  'versioning?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to enable or suspend versioning of objects in the bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>Enabled</code> - Enables versioning of objects in the specified bucket.</p> </li> <li> <p> <code>Suspended</code> - Suspends versioning of objects in the specified bucket. Existing object versions are retained.</p> </li> </ul>',
    ),
  ),
  'readonlyAccessAccounts?': type(PartnerIdListSchema).and(
    type('unknown').describe(
      '<p>An array of strings to specify the Amazon Web Services account IDs that can access the bucket.</p> <p>You can give a maximum of 10 Amazon Web Services accounts access to a bucket.</p>',
    ),
  ),
  'accessLogConfig?': type(BucketAccessLogConfigSchema).and(
    type('unknown').describe(
      'An object that describes the access log configuration for the bucket.',
    ),
  ),
})

export type UpdateBucketRequest = typeof UpdateBucketRequestSchema.infer

export const UpdateBucketBundleResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateBucketBundleResult = typeof UpdateBucketBundleResultSchema.infer

export const UpdateBucketBundleRequestSchema = type({
  bucketName: type(BucketNameSchema).and(
    type('unknown').describe('The name of the bucket for which to update the bundle.'),
  ),
  bundleId: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The ID of the new bundle to apply to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p>',
    ),
  ),
})

export type UpdateBucketBundleRequest = typeof UpdateBucketBundleRequestSchema.infer

export const UpdateContainerServiceResultSchema = type({
  'containerService?': type(ContainerServiceSchema).and(
    type('unknown').describe('An object that describes a container service.'),
  ),
})

export type UpdateContainerServiceResult = typeof UpdateContainerServiceResultSchema.infer

export const UpdateContainerServiceRequestSchema = type({
  serviceName: type(ContainerServiceNameSchema).and(
    type('unknown').describe('The name of the container service to update.'),
  ),
  'power?': type(ContainerServicePowerNameSchema).and(
    type('unknown').describe(
      '<p>The power for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to view the specifications of each power option.</p>',
    ),
  ),
  'scale?': type(ContainerServiceScaleSchema).and(
    type('unknown').describe(
      '<p>The scale for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
    ),
  ),
  'isDisabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value to indicate whether the container service is disabled.',
    ),
  ),
  'publicDomainNames?': type(ContainerServicePublicDomainsSchema).and(
    type('unknown').describe(
      "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
    ),
  ),
  'privateRegistryAccess?': type(PrivateRegistryAccessRequestSchema).and(
    type('unknown').describe(
      '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
    ),
  ),
})

export type UpdateContainerServiceRequest = typeof UpdateContainerServiceRequestSchema.infer

export const UpdateDistributionResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateDistributionResult = typeof UpdateDistributionResultSchema.infer

export const UpdateDistributionRequestSchema = type({
  distributionName: type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution to update.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
  'origin?': type(InputOriginSchema).and(
    type('unknown').describe(
      '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
    ),
  ),
  'defaultCacheBehavior?': type(CacheBehaviorSchema).and(
    type('unknown').describe(
      'An object that describes the default cache behavior for the distribution.',
    ),
  ),
  'cacheBehaviorSettings?': type(CacheSettingsSchema).and(
    type('unknown').describe(
      "<p>An object that describes the cache behavior settings for the distribution.</p> <note> <p>The <code>cacheBehaviorSettings</code> specified in your <code>UpdateDistributionRequest</code> will replace your distribution's existing settings.</p> </note>",
    ),
  ),
  'cacheBehaviors?': type(CacheBehaviorListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the per-path cache behavior for the distribution.',
    ),
  ),
  'isEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether to enable the distribution.'),
  ),
})

export type UpdateDistributionRequest = typeof UpdateDistributionRequestSchema.infer

export const UpdateDistributionBundleResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateDistributionBundleResult = typeof UpdateDistributionBundleResultSchema.infer

export const UpdateDistributionBundleRequestSchema = type({
  'distributionName?': type(ResourceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the distribution for which to update the bundle.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
    ),
  ),
  'bundleId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The bundle ID of the new bundle to apply to your distribution.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
    ),
  ),
})

export type UpdateDistributionBundleRequest = typeof UpdateDistributionBundleRequestSchema.infer

export const UpdateDomainEntryResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateDomainEntryResult = typeof UpdateDomainEntryResultSchema.infer

export const UpdateDomainEntryRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain recordset to update.'),
  ),
  domainEntry: type(DomainEntrySchema).and(
    type('unknown').describe(
      'An array of key-value pairs containing information about the domain entry.',
    ),
  ),
})

export type UpdateDomainEntryRequest = typeof UpdateDomainEntryRequestSchema.infer

export const UpdateInstanceMetadataOptionsResultSchema = type({
  'operation?': type(OperationSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateInstanceMetadataOptionsResult =
  typeof UpdateInstanceMetadataOptionsResultSchema.infer

export const UpdateInstanceMetadataOptionsRequestSchema = type({
  instanceName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the instance for which to update metadata parameters.'),
  ),
  'httpTokens?': type(HttpTokensSchema).and(
    type('unknown').describe(
      '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p>',
    ),
  ),
  'httpEndpoint?': type(HttpEndpointSchema).and(
    type('unknown').describe(
      '<p>Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not specified, the existing state is maintained.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p>',
    ),
  ),
  'httpPutResponseHopLimit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther. If no parameter is specified, the existing state is maintained.',
    ),
  ),
  'httpProtocolIpv6?': type(HttpProtocolIpv6Schema).and(
    type('unknown').describe(
      '<p>Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies only when the HTTP metadata endpoint is enabled.</p> <note> <p>This parameter is available only for instances in the Europe (Stockholm) Amazon Web Services Region (<code>eu-north-1</code>).</p> </note>',
    ),
  ),
})

export type UpdateInstanceMetadataOptionsRequest =
  typeof UpdateInstanceMetadataOptionsRequestSchema.infer

export const UpdateLoadBalancerAttributeResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateLoadBalancerAttributeResult = typeof UpdateLoadBalancerAttributeResultSchema.infer

export const LoadBalancerAttributeNameSchema = type(
  "'HealthCheckPath' | 'SessionStickinessEnabled' | 'SessionStickiness_LB_CookieDurationSeconds' | 'HttpsRedirectionEnabled' | 'TlsPolicyName'",
)

export type LoadBalancerAttributeName = typeof LoadBalancerAttributeNameSchema.infer

export const UpdateLoadBalancerAttributeRequestSchema = type({
  loadBalancerName: type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the load balancer that you want to modify (e.g., <code>my-load-balancer</code>.',
    ),
  ),
  attributeName: type(LoadBalancerAttributeNameSchema).and(
    type('unknown').describe('The name of the attribute you want to update.'),
  ),
  attributeValue: type(StringMax256Schema).and(
    type('unknown').describe(
      '<p>The value that you want to specify for the attribute name.</p> <p>The following values are supported depending on what you specify for the <code>attributeName</code> request parameter:</p> <ul> <li> <p>If you specify <code>HealthCheckPath</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the path to ping on the target (for example, <code>/weather/us/wa/seattle</code>).</p> </li> <li> <p>If you specify <code>SessionStickinessEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate session stickiness or <code>false</code> to deactivate session stickiness.</p> </li> <li> <p>If you specify <code>SessionStickiness_LB_CookieDurationSeconds</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be an interger that represents the cookie duration in seconds.</p> </li> <li> <p>If you specify <code>HttpsRedirectionEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate HTTP to HTTPS redirection or <code>false</code> to deactivate HTTP to HTTPS redirection.</p> </li> <li> <p>If you specify <code>TlsPolicyName</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the name of the TLS policy.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> </li> </ul>',
    ),
  ),
})

export type UpdateLoadBalancerAttributeRequest =
  typeof UpdateLoadBalancerAttributeRequestSchema.infer

export const UpdateRelationalDatabaseResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateRelationalDatabaseResult = typeof UpdateRelationalDatabaseResultSchema.infer

export const UpdateRelationalDatabaseRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your Lightsail database resource to update.'),
  ),
  'masterUserPassword?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>My<b>SQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
    ),
  ),
  'rotateMasterUserPassword?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, the master user password is changed to a new strong password generated by Lightsail.</p> <p>Use the <code>get relational database master user password</code> operation to get the new password.</p>',
    ),
  ),
  'preferredBackupWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The daily time range during which automated backups are created for your database if automated backups are enabled.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
    ),
  ),
  'preferredMaintenanceWindow?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The weekly time range during which system maintenance can occur on your database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
    ),
  ),
  'enableBackupRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, enables automated backup retention for your database.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
    ),
  ),
  'disableBackupRetention?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, disables automated backup retention for your database.</p> <p>Disabling backup retention deletes all automated database backups. Before disabling this, you may want to create a snapshot of your database using the <code>create relational database snapshot</code> operation.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
    ),
  ),
  'publiclyAccessible?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies the accessibility options for your database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
    ),
  ),
  'applyImmediately?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, applies changes immediately. When <code>false</code>, applies changes during the preferred maintenance window. Some changes may cause an outage.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
  'caCertificateIdentifier?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the certificate that needs to be associated with the database.',
    ),
  ),
})

export type UpdateRelationalDatabaseRequest = typeof UpdateRelationalDatabaseRequestSchema.infer

export const UpdateRelationalDatabaseParametersResultSchema = type({
  'operations?': type(OperationListSchema).and(
    type('unknown').describe(
      'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
    ),
  ),
})

export type UpdateRelationalDatabaseParametersResult =
  typeof UpdateRelationalDatabaseParametersResultSchema.infer

export const UpdateRelationalDatabaseParametersRequestSchema = type({
  relationalDatabaseName: type(ResourceNameSchema).and(
    type('unknown').describe('The name of your database for which to update parameters.'),
  ),
  parameters: type(RelationalDatabaseParameterListSchema).and(
    type('unknown').describe('The database parameters to update.'),
  ),
})

export type UpdateRelationalDatabaseParametersRequest =
  typeof UpdateRelationalDatabaseParametersRequestSchema.infer

export const ContainerNameSchema = type('string')
  .and(/^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 53 || ctx.mustBe('at most 53 characters'))

export type ContainerName = typeof ContainerNameSchema.infer

export const DomainEntryOptionsKeysSchema = type('string')

export type DomainEntryOptionsKeys = typeof DomainEntryOptionsKeysSchema.infer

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

export const postXAmzTargetLightsail20161128AllocateStaticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.AllocateStaticIp'",
    })['~standard'],
  },
  json: { '~standard': AllocateStaticIpRequestSchema['~standard'] },
  response: { '~standard': AllocateStaticIpResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128AttachCertificateToDistributionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.AttachCertificateToDistribution'",
    })['~standard'],
  },
  json: { '~standard': AttachCertificateToDistributionRequestSchema['~standard'] },
  response: { '~standard': AttachCertificateToDistributionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128AttachDiskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.AttachDisk'",
    })['~standard'],
  },
  json: { '~standard': AttachDiskRequestSchema['~standard'] },
  response: { '~standard': AttachDiskResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128AttachInstancesToLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.AttachInstancesToLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': AttachInstancesToLoadBalancerRequestSchema['~standard'] },
  response: { '~standard': AttachInstancesToLoadBalancerResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128AttachLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.AttachLoadBalancerTlsCertificate'",
      })['~standard'],
    },
    json: { '~standard': AttachLoadBalancerTlsCertificateRequestSchema['~standard'] },
    response: { '~standard': AttachLoadBalancerTlsCertificateResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128AttachStaticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.AttachStaticIp'",
    })['~standard'],
  },
  json: { '~standard': AttachStaticIpRequestSchema['~standard'] },
  response: { '~standard': AttachStaticIpResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CloseInstancePublicPortsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CloseInstancePublicPorts'",
    })['~standard'],
  },
  json: { '~standard': CloseInstancePublicPortsRequestSchema['~standard'] },
  response: { '~standard': CloseInstancePublicPortsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CopySnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CopySnapshot'",
    })['~standard'],
  },
  json: { '~standard': CopySnapshotRequestSchema['~standard'] },
  response: { '~standard': CopySnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateBucketHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateBucket'",
    })['~standard'],
  },
  json: { '~standard': CreateBucketRequestSchema['~standard'] },
  response: { '~standard': CreateBucketResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateBucketAccessKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateBucketAccessKey'",
    })['~standard'],
  },
  json: { '~standard': CreateBucketAccessKeyRequestSchema['~standard'] },
  response: { '~standard': CreateBucketAccessKeyResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateCertificate'",
    })['~standard'],
  },
  json: { '~standard': CreateCertificateRequestSchema['~standard'] },
  response: { '~standard': CreateCertificateResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateCloudFormationStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateCloudFormationStack'",
    })['~standard'],
  },
  json: { '~standard': CreateCloudFormationStackRequestSchema['~standard'] },
  response: { '~standard': CreateCloudFormationStackResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateContactMethodHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateContactMethod'",
    })['~standard'],
  },
  json: { '~standard': CreateContactMethodRequestSchema['~standard'] },
  response: { '~standard': CreateContactMethodResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateContainerServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateContainerService'",
    })['~standard'],
  },
  json: { '~standard': CreateContainerServiceRequestSchema['~standard'] },
  response: { '~standard': CreateContainerServiceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateContainerServiceDeploymentHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.CreateContainerServiceDeployment'",
      })['~standard'],
    },
    json: { '~standard': CreateContainerServiceDeploymentRequestSchema['~standard'] },
    response: { '~standard': CreateContainerServiceDeploymentResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128CreateContainerServiceRegistryLoginHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.CreateContainerServiceRegistryLogin'",
      })['~standard'],
    },
    json: { '~standard': CreateContainerServiceRegistryLoginRequestSchema['~standard'] },
    response: { '~standard': CreateContainerServiceRegistryLoginResultSchema['~standard'] },
  })

export const postXAmzTargetLightsail20161128CreateDiskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDisk'",
    })['~standard'],
  },
  json: { '~standard': CreateDiskRequestSchema['~standard'] },
  response: { '~standard': CreateDiskResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateDiskFromSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDiskFromSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateDiskFromSnapshotRequestSchema['~standard'] },
  response: { '~standard': CreateDiskFromSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateDiskSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDiskSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateDiskSnapshotRequestSchema['~standard'] },
  response: { '~standard': CreateDiskSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateDistributionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDistribution'",
    })['~standard'],
  },
  json: { '~standard': CreateDistributionRequestSchema['~standard'] },
  response: { '~standard': CreateDistributionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDomain'",
    })['~standard'],
  },
  json: { '~standard': CreateDomainRequestSchema['~standard'] },
  response: { '~standard': CreateDomainResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateDomainEntryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateDomainEntry'",
    })['~standard'],
  },
  json: { '~standard': CreateDomainEntryRequestSchema['~standard'] },
  response: { '~standard': CreateDomainEntryResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateGUISessionAccessDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateGUISessionAccessDetails'",
    })['~standard'],
  },
  json: { '~standard': CreateGUISessionAccessDetailsRequestSchema['~standard'] },
  response: { '~standard': CreateGUISessionAccessDetailsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateInstanceSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateInstanceSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateInstanceSnapshotRequestSchema['~standard'] },
  response: { '~standard': CreateInstanceSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateInstances'",
    })['~standard'],
  },
  json: { '~standard': CreateInstancesRequestSchema['~standard'] },
  response: { '~standard': CreateInstancesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateInstancesFromSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateInstancesFromSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateInstancesFromSnapshotRequestSchema['~standard'] },
  response: { '~standard': CreateInstancesFromSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateKeyPair'",
    })['~standard'],
  },
  json: { '~standard': CreateKeyPairRequestSchema['~standard'] },
  response: { '~standard': CreateKeyPairResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': CreateLoadBalancerRequestSchema['~standard'] },
  response: { '~standard': CreateLoadBalancerResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.CreateLoadBalancerTlsCertificate'",
      })['~standard'],
    },
    json: { '~standard': CreateLoadBalancerTlsCertificateRequestSchema['~standard'] },
    response: { '~standard': CreateLoadBalancerTlsCertificateResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.CreateRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': CreateRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': CreateRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.CreateRelationalDatabaseFromSnapshot'",
      })['~standard'],
    },
    json: { '~standard': CreateRelationalDatabaseFromSnapshotRequestSchema['~standard'] },
    response: { '~standard': CreateRelationalDatabaseFromSnapshotResultSchema['~standard'] },
  })

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.CreateRelationalDatabaseSnapshot'",
      })['~standard'],
    },
    json: { '~standard': CreateRelationalDatabaseSnapshotRequestSchema['~standard'] },
    response: { '~standard': CreateRelationalDatabaseSnapshotResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128DeleteAlarmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteAlarm'",
    })['~standard'],
  },
  json: { '~standard': DeleteAlarmRequestSchema['~standard'] },
  response: { '~standard': DeleteAlarmResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteAutoSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteAutoSnapshot'",
    })['~standard'],
  },
  json: { '~standard': DeleteAutoSnapshotRequestSchema['~standard'] },
  response: { '~standard': DeleteAutoSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteBucketHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteBucket'",
    })['~standard'],
  },
  json: { '~standard': DeleteBucketRequestSchema['~standard'] },
  response: { '~standard': DeleteBucketResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteBucketAccessKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteBucketAccessKey'",
    })['~standard'],
  },
  json: { '~standard': DeleteBucketAccessKeyRequestSchema['~standard'] },
  response: { '~standard': DeleteBucketAccessKeyResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteCertificate'",
    })['~standard'],
  },
  json: { '~standard': DeleteCertificateRequestSchema['~standard'] },
  response: { '~standard': DeleteCertificateResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteContactMethodHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteContactMethod'",
    })['~standard'],
  },
  json: { '~standard': DeleteContactMethodRequestSchema['~standard'] },
  response: { '~standard': DeleteContactMethodResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteContainerImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteContainerImage'",
    })['~standard'],
  },
  json: { '~standard': DeleteContainerImageRequestSchema['~standard'] },
  response: { '~standard': DeleteContainerImageResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteContainerServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteContainerService'",
    })['~standard'],
  },
  json: { '~standard': DeleteContainerServiceRequestSchema['~standard'] },
  response: { '~standard': DeleteContainerServiceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteDiskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteDisk'",
    })['~standard'],
  },
  json: { '~standard': DeleteDiskRequestSchema['~standard'] },
  response: { '~standard': DeleteDiskResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteDiskSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteDiskSnapshot'",
    })['~standard'],
  },
  json: { '~standard': DeleteDiskSnapshotRequestSchema['~standard'] },
  response: { '~standard': DeleteDiskSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteDistributionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteDistribution'",
    })['~standard'],
  },
  json: { '~standard': DeleteDistributionRequestSchema['~standard'] },
  response: { '~standard': DeleteDistributionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteDomain'",
    })['~standard'],
  },
  json: { '~standard': DeleteDomainRequestSchema['~standard'] },
  response: { '~standard': DeleteDomainResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteDomainEntryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteDomainEntry'",
    })['~standard'],
  },
  json: { '~standard': DeleteDomainEntryRequestSchema['~standard'] },
  response: { '~standard': DeleteDomainEntryResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteInstance'",
    })['~standard'],
  },
  json: { '~standard': DeleteInstanceRequestSchema['~standard'] },
  response: { '~standard': DeleteInstanceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteInstanceSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteInstanceSnapshot'",
    })['~standard'],
  },
  json: { '~standard': DeleteInstanceSnapshotRequestSchema['~standard'] },
  response: { '~standard': DeleteInstanceSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteKeyPair'",
    })['~standard'],
  },
  json: { '~standard': DeleteKeyPairRequestSchema['~standard'] },
  response: { '~standard': DeleteKeyPairResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteKnownHostKeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteKnownHostKeys'",
    })['~standard'],
  },
  json: { '~standard': DeleteKnownHostKeysRequestSchema['~standard'] },
  response: { '~standard': DeleteKnownHostKeysResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': DeleteLoadBalancerRequestSchema['~standard'] },
  response: { '~standard': DeleteLoadBalancerResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteLoadBalancerTlsCertificateHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.DeleteLoadBalancerTlsCertificate'",
      })['~standard'],
    },
    json: { '~standard': DeleteLoadBalancerTlsCertificateRequestSchema['~standard'] },
    response: { '~standard': DeleteLoadBalancerTlsCertificateResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DeleteRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': DeleteRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': DeleteRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.DeleteRelationalDatabaseSnapshot'",
      })['~standard'],
    },
    json: { '~standard': DeleteRelationalDatabaseSnapshotRequestSchema['~standard'] },
    response: { '~standard': DeleteRelationalDatabaseSnapshotResultSchema['~standard'] },
  },
)

export const postXAmzTargetLightsail20161128DetachCertificateFromDistributionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.DetachCertificateFromDistribution'",
      })['~standard'],
    },
    json: { '~standard': DetachCertificateFromDistributionRequestSchema['~standard'] },
    response: { '~standard': DetachCertificateFromDistributionResultSchema['~standard'] },
  })

export const postXAmzTargetLightsail20161128DetachDiskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DetachDisk'",
    })['~standard'],
  },
  json: { '~standard': DetachDiskRequestSchema['~standard'] },
  response: { '~standard': DetachDiskResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DetachInstancesFromLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': DetachInstancesFromLoadBalancerRequestSchema['~standard'] },
  response: { '~standard': DetachInstancesFromLoadBalancerResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DetachStaticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DetachStaticIp'",
    })['~standard'],
  },
  json: { '~standard': DetachStaticIpRequestSchema['~standard'] },
  response: { '~standard': DetachStaticIpResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DisableAddOnHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DisableAddOn'",
    })['~standard'],
  },
  json: { '~standard': DisableAddOnRequestSchema['~standard'] },
  response: { '~standard': DisableAddOnResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128DownloadDefaultKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.DownloadDefaultKeyPair'",
    })['~standard'],
  },
  json: { '~standard': DownloadDefaultKeyPairRequestSchema['~standard'] },
  response: { '~standard': DownloadDefaultKeyPairResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128EnableAddOnHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.EnableAddOn'",
    })['~standard'],
  },
  json: { '~standard': EnableAddOnRequestSchema['~standard'] },
  response: { '~standard': EnableAddOnResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128ExportSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.ExportSnapshot'",
    })['~standard'],
  },
  json: { '~standard': ExportSnapshotRequestSchema['~standard'] },
  response: { '~standard': ExportSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetActiveNamesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetActiveNames'",
    })['~standard'],
  },
  json: { '~standard': GetActiveNamesRequestSchema['~standard'] },
  response: { '~standard': GetActiveNamesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetAlarmsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetAlarms'",
    })['~standard'],
  },
  json: { '~standard': GetAlarmsRequestSchema['~standard'] },
  response: { '~standard': GetAlarmsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetAutoSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetAutoSnapshots'",
    })['~standard'],
  },
  json: { '~standard': GetAutoSnapshotsRequestSchema['~standard'] },
  response: { '~standard': GetAutoSnapshotsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBlueprintsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBlueprints'",
    })['~standard'],
  },
  json: { '~standard': GetBlueprintsRequestSchema['~standard'] },
  response: { '~standard': GetBlueprintsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBucketAccessKeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBucketAccessKeys'",
    })['~standard'],
  },
  json: { '~standard': GetBucketAccessKeysRequestSchema['~standard'] },
  response: { '~standard': GetBucketAccessKeysResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBucketBundlesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBucketBundles'",
    })['~standard'],
  },
  json: { '~standard': GetBucketBundlesRequestSchema['~standard'] },
  response: { '~standard': GetBucketBundlesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBucketMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBucketMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetBucketMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetBucketMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBucketsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBuckets'",
    })['~standard'],
  },
  json: { '~standard': GetBucketsRequestSchema['~standard'] },
  response: { '~standard': GetBucketsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetBundlesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetBundles'",
    })['~standard'],
  },
  json: { '~standard': GetBundlesRequestSchema['~standard'] },
  response: { '~standard': GetBundlesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetCertificatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetCertificates'",
    })['~standard'],
  },
  json: { '~standard': GetCertificatesRequestSchema['~standard'] },
  response: { '~standard': GetCertificatesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetCloudFormationStackRecords'",
    })['~standard'],
  },
  json: { '~standard': GetCloudFormationStackRecordsRequestSchema['~standard'] },
  response: { '~standard': GetCloudFormationStackRecordsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContactMethodsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContactMethods'",
    })['~standard'],
  },
  json: { '~standard': GetContactMethodsRequestSchema['~standard'] },
  response: { '~standard': GetContactMethodsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerAPIMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerAPIMetadata'",
    })['~standard'],
  },
  json: { '~standard': GetContainerAPIMetadataRequestSchema['~standard'] },
  response: { '~standard': GetContainerAPIMetadataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerImagesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerImages'",
    })['~standard'],
  },
  json: { '~standard': GetContainerImagesRequestSchema['~standard'] },
  response: { '~standard': GetContainerImagesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerLogHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerLog'",
    })['~standard'],
  },
  json: { '~standard': GetContainerLogRequestSchema['~standard'] },
  response: { '~standard': GetContainerLogResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerServiceDeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerServiceDeployments'",
    })['~standard'],
  },
  json: { '~standard': GetContainerServiceDeploymentsRequestSchema['~standard'] },
  response: { '~standard': GetContainerServiceDeploymentsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerServiceMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerServiceMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetContainerServiceMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetContainerServiceMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerServicePowersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerServicePowers'",
    })['~standard'],
  },
  json: { '~standard': GetContainerServicePowersRequestSchema['~standard'] },
  response: { '~standard': GetContainerServicePowersResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetContainerServicesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetContainerServices'",
    })['~standard'],
  },
  json: { '~standard': GetContainerServicesRequestSchema['~standard'] },
  response: { '~standard': ContainerServicesListResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetCostEstimateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetCostEstimate'",
    })['~standard'],
  },
  json: { '~standard': GetCostEstimateRequestSchema['~standard'] },
  response: { '~standard': GetCostEstimateResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDiskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDisk'",
    })['~standard'],
  },
  json: { '~standard': GetDiskRequestSchema['~standard'] },
  response: { '~standard': GetDiskResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDiskSnapshot'",
    })['~standard'],
  },
  json: { '~standard': GetDiskSnapshotRequestSchema['~standard'] },
  response: { '~standard': GetDiskSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDiskSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDiskSnapshots'",
    })['~standard'],
  },
  json: { '~standard': GetDiskSnapshotsRequestSchema['~standard'] },
  response: { '~standard': GetDiskSnapshotsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDisksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDisks'",
    })['~standard'],
  },
  json: { '~standard': GetDisksRequestSchema['~standard'] },
  response: { '~standard': GetDisksResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDistributionBundlesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDistributionBundles'",
    })['~standard'],
  },
  json: { '~standard': GetDistributionBundlesRequestSchema['~standard'] },
  response: { '~standard': GetDistributionBundlesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDistributionLatestCacheReset'",
    })['~standard'],
  },
  json: { '~standard': GetDistributionLatestCacheResetRequestSchema['~standard'] },
  response: { '~standard': GetDistributionLatestCacheResetResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDistributionMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDistributionMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetDistributionMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetDistributionMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDistributionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDistributions'",
    })['~standard'],
  },
  json: { '~standard': GetDistributionsRequestSchema['~standard'] },
  response: { '~standard': GetDistributionsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDomain'",
    })['~standard'],
  },
  json: { '~standard': GetDomainRequestSchema['~standard'] },
  response: { '~standard': GetDomainResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetDomainsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetDomains'",
    })['~standard'],
  },
  json: { '~standard': GetDomainsRequestSchema['~standard'] },
  response: { '~standard': GetDomainsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetExportSnapshotRecordsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetExportSnapshotRecords'",
    })['~standard'],
  },
  json: { '~standard': GetExportSnapshotRecordsRequestSchema['~standard'] },
  response: { '~standard': GetExportSnapshotRecordsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstance'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceRequestSchema['~standard'] },
  response: { '~standard': GetInstanceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceAccessDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstanceAccessDetails'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceAccessDetailsRequestSchema['~standard'] },
  response: { '~standard': GetInstanceAccessDetailsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstanceMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetInstanceMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstancePortStatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstancePortStates'",
    })['~standard'],
  },
  json: { '~standard': GetInstancePortStatesRequestSchema['~standard'] },
  response: { '~standard': GetInstancePortStatesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstanceSnapshot'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceSnapshotRequestSchema['~standard'] },
  response: { '~standard': GetInstanceSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstanceSnapshots'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceSnapshotsRequestSchema['~standard'] },
  response: { '~standard': GetInstanceSnapshotsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstanceStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstanceState'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceStateRequestSchema['~standard'] },
  response: { '~standard': GetInstanceStateResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetInstances'",
    })['~standard'],
  },
  json: { '~standard': GetInstancesRequestSchema['~standard'] },
  response: { '~standard': GetInstancesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetKeyPair'",
    })['~standard'],
  },
  json: { '~standard': GetKeyPairRequestSchema['~standard'] },
  response: { '~standard': GetKeyPairResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetKeyPairsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetKeyPairs'",
    })['~standard'],
  },
  json: { '~standard': GetKeyPairsRequestSchema['~standard'] },
  response: { '~standard': GetKeyPairsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetLoadBalancerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancer'",
    })['~standard'],
  },
  json: { '~standard': GetLoadBalancerRequestSchema['~standard'] },
  response: { '~standard': GetLoadBalancerResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetLoadBalancerMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancerMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetLoadBalancerMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetLoadBalancerMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsCertificatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancerTlsCertificates'",
    })['~standard'],
  },
  json: { '~standard': GetLoadBalancerTlsCertificatesRequestSchema['~standard'] },
  response: { '~standard': GetLoadBalancerTlsCertificatesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetLoadBalancerTlsPoliciesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancerTlsPolicies'",
    })['~standard'],
  },
  json: { '~standard': GetLoadBalancerTlsPoliciesRequestSchema['~standard'] },
  response: { '~standard': GetLoadBalancerTlsPoliciesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetLoadBalancersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetLoadBalancers'",
    })['~standard'],
  },
  json: { '~standard': GetLoadBalancersRequestSchema['~standard'] },
  response: { '~standard': GetLoadBalancersResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetOperationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetOperation'",
    })['~standard'],
  },
  json: { '~standard': GetOperationRequestSchema['~standard'] },
  response: { '~standard': GetOperationResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetOperationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetOperations'",
    })['~standard'],
  },
  json: { '~standard': GetOperationsRequestSchema['~standard'] },
  response: { '~standard': GetOperationsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetOperationsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetOperationsForResource'",
    })['~standard'],
  },
  json: { '~standard': GetOperationsForResourceRequestSchema['~standard'] },
  response: { '~standard': GetOperationsForResourceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRegionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRegions'",
    })['~standard'],
  },
  json: { '~standard': GetRegionsRequestSchema['~standard'] },
  response: { '~standard': GetRegionsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprintsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseBlueprints'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseBlueprintsRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseBlueprintsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBundlesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseBundles'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseBundlesRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseBundlesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseEventsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseEvents'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseEventsRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseEventsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogEventsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseLogEvents'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseLogEventsRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseLogEventsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseLogStreams'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseLogStreamsRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseLogStreamsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'",
      })['~standard'],
    },
    json: { '~standard': GetRelationalDatabaseMasterUserPasswordRequestSchema['~standard'] },
    response: { '~standard': GetRelationalDatabaseMasterUserPasswordResultSchema['~standard'] },
  })

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseMetricData'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseMetricDataRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseMetricDataResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseParametersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseParameters'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseParametersRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseParametersResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseSnapshot'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseSnapshotRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseSnapshotResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabaseSnapshots'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabaseSnapshotsRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabaseSnapshotsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetRelationalDatabasesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetRelationalDatabases'",
    })['~standard'],
  },
  json: { '~standard': GetRelationalDatabasesRequestSchema['~standard'] },
  response: { '~standard': GetRelationalDatabasesResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetStaticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetStaticIp'",
    })['~standard'],
  },
  json: { '~standard': GetStaticIpRequestSchema['~standard'] },
  response: { '~standard': GetStaticIpResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128GetStaticIpsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.GetStaticIps'",
    })['~standard'],
  },
  json: { '~standard': GetStaticIpsRequestSchema['~standard'] },
  response: { '~standard': GetStaticIpsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128ImportKeyPairHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.ImportKeyPair'",
    })['~standard'],
  },
  json: { '~standard': ImportKeyPairRequestSchema['~standard'] },
  response: { '~standard': ImportKeyPairResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128IsVpcPeeredHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.IsVpcPeered'",
    })['~standard'],
  },
  json: { '~standard': IsVpcPeeredRequestSchema['~standard'] },
  response: { '~standard': IsVpcPeeredResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128OpenInstancePublicPortsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.OpenInstancePublicPorts'",
    })['~standard'],
  },
  json: { '~standard': OpenInstancePublicPortsRequestSchema['~standard'] },
  response: { '~standard': OpenInstancePublicPortsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128PeerVpcHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.PeerVpc'",
    })['~standard'],
  },
  json: { '~standard': PeerVpcRequestSchema['~standard'] },
  response: { '~standard': PeerVpcResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128PutAlarmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.PutAlarm'",
    })['~standard'],
  },
  json: { '~standard': PutAlarmRequestSchema['~standard'] },
  response: { '~standard': PutAlarmResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128PutInstancePublicPortsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.PutInstancePublicPorts'",
    })['~standard'],
  },
  json: { '~standard': PutInstancePublicPortsRequestSchema['~standard'] },
  response: { '~standard': PutInstancePublicPortsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128RebootInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.RebootInstance'",
    })['~standard'],
  },
  json: { '~standard': RebootInstanceRequestSchema['~standard'] },
  response: { '~standard': RebootInstanceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128RebootRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.RebootRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': RebootRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': RebootRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128RegisterContainerImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.RegisterContainerImage'",
    })['~standard'],
  },
  json: { '~standard': RegisterContainerImageRequestSchema['~standard'] },
  response: { '~standard': RegisterContainerImageResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128ReleaseStaticIpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.ReleaseStaticIp'",
    })['~standard'],
  },
  json: { '~standard': ReleaseStaticIpRequestSchema['~standard'] },
  response: { '~standard': ReleaseStaticIpResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128ResetDistributionCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.ResetDistributionCache'",
    })['~standard'],
  },
  json: { '~standard': ResetDistributionCacheRequestSchema['~standard'] },
  response: { '~standard': ResetDistributionCacheResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128SendContactMethodVerificationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.SendContactMethodVerification'",
    })['~standard'],
  },
  json: { '~standard': SendContactMethodVerificationRequestSchema['~standard'] },
  response: { '~standard': SendContactMethodVerificationResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128SetIpAddressTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.SetIpAddressType'",
    })['~standard'],
  },
  json: { '~standard': SetIpAddressTypeRequestSchema['~standard'] },
  response: { '~standard': SetIpAddressTypeResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128SetResourceAccessForBucketHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.SetResourceAccessForBucket'",
    })['~standard'],
  },
  json: { '~standard': SetResourceAccessForBucketRequestSchema['~standard'] },
  response: { '~standard': SetResourceAccessForBucketResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StartGUISessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StartGUISession'",
    })['~standard'],
  },
  json: { '~standard': StartGUISessionRequestSchema['~standard'] },
  response: { '~standard': StartGUISessionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StartInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StartInstance'",
    })['~standard'],
  },
  json: { '~standard': StartInstanceRequestSchema['~standard'] },
  response: { '~standard': StartInstanceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StartRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StartRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': StartRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': StartRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StopGUISessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StopGUISession'",
    })['~standard'],
  },
  json: { '~standard': StopGUISessionRequestSchema['~standard'] },
  response: { '~standard': StopGUISessionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StopInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StopInstance'",
    })['~standard'],
  },
  json: { '~standard': StopInstanceRequestSchema['~standard'] },
  response: { '~standard': StopInstanceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128StopRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.StopRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': StopRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': StopRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128TestAlarmHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.TestAlarm'",
    })['~standard'],
  },
  json: { '~standard': TestAlarmRequestSchema['~standard'] },
  response: { '~standard': TestAlarmResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UnpeerVpcHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UnpeerVpc'",
    })['~standard'],
  },
  json: { '~standard': UnpeerVpcRequestSchema['~standard'] },
  response: { '~standard': UnpeerVpcResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateBucketHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateBucket'",
    })['~standard'],
  },
  json: { '~standard': UpdateBucketRequestSchema['~standard'] },
  response: { '~standard': UpdateBucketResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateBucketBundleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateBucketBundle'",
    })['~standard'],
  },
  json: { '~standard': UpdateBucketBundleRequestSchema['~standard'] },
  response: { '~standard': UpdateBucketBundleResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateContainerServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateContainerService'",
    })['~standard'],
  },
  json: { '~standard': UpdateContainerServiceRequestSchema['~standard'] },
  response: { '~standard': UpdateContainerServiceResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateDistributionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateDistribution'",
    })['~standard'],
  },
  json: { '~standard': UpdateDistributionRequestSchema['~standard'] },
  response: { '~standard': UpdateDistributionResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateDistributionBundleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateDistributionBundle'",
    })['~standard'],
  },
  json: { '~standard': UpdateDistributionBundleRequestSchema['~standard'] },
  response: { '~standard': UpdateDistributionBundleResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateDomainEntryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateDomainEntry'",
    })['~standard'],
  },
  json: { '~standard': UpdateDomainEntryRequestSchema['~standard'] },
  response: { '~standard': UpdateDomainEntryResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateInstanceMetadataOptions'",
    })['~standard'],
  },
  json: { '~standard': UpdateInstanceMetadataOptionsRequestSchema['~standard'] },
  response: { '~standard': UpdateInstanceMetadataOptionsResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateLoadBalancerAttributeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateLoadBalancerAttribute'",
    })['~standard'],
  },
  json: { '~standard': UpdateLoadBalancerAttributeRequestSchema['~standard'] },
  response: { '~standard': UpdateLoadBalancerAttributeResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Lightsail_20161128.UpdateRelationalDatabase'",
    })['~standard'],
  },
  json: { '~standard': UpdateRelationalDatabaseRequestSchema['~standard'] },
  response: { '~standard': UpdateRelationalDatabaseResultSchema['~standard'] },
})

export const postXAmzTargetLightsail20161128UpdateRelationalDatabaseParametersHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Lightsail_20161128.UpdateRelationalDatabaseParameters'",
      })['~standard'],
    },
    json: { '~standard': UpdateRelationalDatabaseParametersRequestSchema['~standard'] },
    response: { '~standard': UpdateRelationalDatabaseParametersResultSchema['~standard'] },
  })
