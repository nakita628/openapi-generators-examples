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

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', pattern: '.*\\S.*' })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ResourceNameSchema = Type.String({ ref: 'ResourceName', pattern: '\\w[\\w\\-]*\\w' })

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('ContainerService'),
    Type.Literal('Instance'),
    Type.Literal('StaticIp'),
    Type.Literal('KeyPair'),
    Type.Literal('InstanceSnapshot'),
    Type.Literal('Domain'),
    Type.Literal('PeeredVpc'),
    Type.Literal('LoadBalancer'),
    Type.Literal('LoadBalancerTlsCertificate'),
    Type.Literal('Disk'),
    Type.Literal('DiskSnapshot'),
    Type.Literal('RelationalDatabase'),
    Type.Literal('RelationalDatabaseSnapshot'),
    Type.Literal('ExportSnapshotRecord'),
    Type.Literal('CloudFormationStackRecord'),
    Type.Literal('Alarm'),
    Type.Literal('ContactMethod'),
    Type.Literal('Distribution'),
    Type.Literal('Certificate'),
    Type.Literal('Bucket'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const IsoDateSchema = Type.String({ ref: 'IsoDate', format: 'date-time' })

export type IsoDate = Static<typeof IsoDateSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const RegionNameSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('eu-central-1'),
    Type.Literal('ca-central-1'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('eu-north-1'),
  ],
  { ref: 'RegionName' },
)

export type RegionName = Static<typeof RegionNameSchema>

export const ResourceLocationSchema = Type.Object(
  {
    availabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Availability Zone. Follows the format <code>us-east-2a</code> (case-sensitive).',
        }),
      ]),
    ),
    regionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The Amazon Web Services Region name.' }),
      ]),
    ),
  },
  { ref: 'ResourceLocation', description: 'Describes the resource location.' },
)

export type ResourceLocation = Static<typeof ResourceLocationSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const OperationTypeSchema = Type.Union(
  [
    Type.Literal('DeleteKnownHostKeys'),
    Type.Literal('DeleteInstance'),
    Type.Literal('CreateInstance'),
    Type.Literal('StopInstance'),
    Type.Literal('StartInstance'),
    Type.Literal('RebootInstance'),
    Type.Literal('OpenInstancePublicPorts'),
    Type.Literal('PutInstancePublicPorts'),
    Type.Literal('CloseInstancePublicPorts'),
    Type.Literal('AllocateStaticIp'),
    Type.Literal('ReleaseStaticIp'),
    Type.Literal('AttachStaticIp'),
    Type.Literal('DetachStaticIp'),
    Type.Literal('UpdateDomainEntry'),
    Type.Literal('DeleteDomainEntry'),
    Type.Literal('CreateDomain'),
    Type.Literal('DeleteDomain'),
    Type.Literal('CreateInstanceSnapshot'),
    Type.Literal('DeleteInstanceSnapshot'),
    Type.Literal('CreateInstancesFromSnapshot'),
    Type.Literal('CreateLoadBalancer'),
    Type.Literal('DeleteLoadBalancer'),
    Type.Literal('AttachInstancesToLoadBalancer'),
    Type.Literal('DetachInstancesFromLoadBalancer'),
    Type.Literal('UpdateLoadBalancerAttribute'),
    Type.Literal('CreateLoadBalancerTlsCertificate'),
    Type.Literal('DeleteLoadBalancerTlsCertificate'),
    Type.Literal('AttachLoadBalancerTlsCertificate'),
    Type.Literal('CreateDisk'),
    Type.Literal('DeleteDisk'),
    Type.Literal('AttachDisk'),
    Type.Literal('DetachDisk'),
    Type.Literal('CreateDiskSnapshot'),
    Type.Literal('DeleteDiskSnapshot'),
    Type.Literal('CreateDiskFromSnapshot'),
    Type.Literal('CreateRelationalDatabase'),
    Type.Literal('UpdateRelationalDatabase'),
    Type.Literal('DeleteRelationalDatabase'),
    Type.Literal('CreateRelationalDatabaseFromSnapshot'),
    Type.Literal('CreateRelationalDatabaseSnapshot'),
    Type.Literal('DeleteRelationalDatabaseSnapshot'),
    Type.Literal('UpdateRelationalDatabaseParameters'),
    Type.Literal('StartRelationalDatabase'),
    Type.Literal('RebootRelationalDatabase'),
    Type.Literal('StopRelationalDatabase'),
    Type.Literal('EnableAddOn'),
    Type.Literal('DisableAddOn'),
    Type.Literal('PutAlarm'),
    Type.Literal('GetAlarms'),
    Type.Literal('DeleteAlarm'),
    Type.Literal('TestAlarm'),
    Type.Literal('CreateContactMethod'),
    Type.Literal('GetContactMethods'),
    Type.Literal('SendContactMethodVerification'),
    Type.Literal('DeleteContactMethod'),
    Type.Literal('CreateDistribution'),
    Type.Literal('UpdateDistribution'),
    Type.Literal('DeleteDistribution'),
    Type.Literal('ResetDistributionCache'),
    Type.Literal('AttachCertificateToDistribution'),
    Type.Literal('DetachCertificateFromDistribution'),
    Type.Literal('UpdateDistributionBundle'),
    Type.Literal('SetIpAddressType'),
    Type.Literal('CreateCertificate'),
    Type.Literal('DeleteCertificate'),
    Type.Literal('CreateContainerService'),
    Type.Literal('UpdateContainerService'),
    Type.Literal('DeleteContainerService'),
    Type.Literal('CreateContainerServiceDeployment'),
    Type.Literal('CreateContainerServiceRegistryLogin'),
    Type.Literal('RegisterContainerImage'),
    Type.Literal('DeleteContainerImage'),
    Type.Literal('CreateBucket'),
    Type.Literal('DeleteBucket'),
    Type.Literal('CreateBucketAccessKey'),
    Type.Literal('DeleteBucketAccessKey'),
    Type.Literal('UpdateBucketBundle'),
    Type.Literal('UpdateBucket'),
    Type.Literal('SetResourceAccessForBucket'),
    Type.Literal('UpdateInstanceMetadataOptions'),
    Type.Literal('StartGUISession'),
    Type.Literal('StopGUISession'),
  ],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('NotStarted'),
    Type.Literal('Started'),
    Type.Literal('Failed'),
    Type.Literal('Completed'),
    Type.Literal('Succeeded'),
  ],
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const OperationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ID of the operation.' })]),
    ),
    resourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The resource name.' })]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The resource type. ' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the operation was initialized (e.g., <code>1479816991.349</code>).',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({ description: 'The Amazon Web Services Region and Availability Zone.' }),
      ]),
    ),
    isTerminal: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value indicating whether the operation is terminal.' }),
      ]),
    ),
    operationDetails: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Details about the operation (e.g., <code>Debian-1GB-Ohio-1</code>).',
        }),
      ]),
    ),
    operationType: Type.Optional(
      Type.Intersect([OperationTypeSchema, Type.Any({ description: 'The type of operation. ' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({ description: 'The status of the operation. ' }),
      ]),
    ),
    statusChangedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the status was changed (e.g., <code>1479816991.349</code>).',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
    ),
    errorDetails: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error details.' })]),
    ),
  },
  { ref: 'Operation', description: 'Describes the API operation.' },
)

export type Operation = Static<typeof OperationSchema>

export const OperationListSchema = Type.Array(OperationSchema, { ref: 'OperationList' })

export type OperationList = Static<typeof OperationListSchema>

export const AllocateStaticIpResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'AllocateStaticIpResult' },
)

export type AllocateStaticIpResult = Static<typeof AllocateStaticIpResultSchema>

export const AllocateStaticIpRequestSchema = Type.Object(
  {
    staticIpName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the static IP address.' }),
    ]),
  },
  { ref: 'AllocateStaticIpRequest' },
)

export type AllocateStaticIpRequest = Static<typeof AllocateStaticIpRequestSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const OperationFailureExceptionSchema = Type.Any({ ref: 'OperationFailureException' })

export type OperationFailureException = Static<typeof OperationFailureExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const AccountSetupInProgressExceptionSchema = Type.Any({
  ref: 'AccountSetupInProgressException',
})

export type AccountSetupInProgressException = Static<typeof AccountSetupInProgressExceptionSchema>

export const UnauthenticatedExceptionSchema = Type.Any({ ref: 'UnauthenticatedException' })

export type UnauthenticatedException = Static<typeof UnauthenticatedExceptionSchema>

export const AttachCertificateToDistributionResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'AttachCertificateToDistributionResult' },
)

export type AttachCertificateToDistributionResult = Static<
  typeof AttachCertificateToDistributionResultSchema
>

export const AttachCertificateToDistributionRequestSchema = Type.Object(
  {
    distributionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the distribution that the certificate will be attached to.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
    ]),
    certificateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the certificate to attach to a distribution.</p> <p>Only certificates with a status of <code>ISSUED</code> can be attached to a distribution.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p> <note> <p>This is the name of the certificate resource type and is used only to reference the certificate in other API actions. It can be different than the domain name of the certificate. For example, your certificate name might be <code>WordPress-Blog-Certificate</code> and the domain name of the certificate might be <code>example.com</code>.</p> </note>',
      }),
    ]),
  },
  { ref: 'AttachCertificateToDistributionRequest' },
)

export type AttachCertificateToDistributionRequest = Static<
  typeof AttachCertificateToDistributionRequestSchema
>

export const AttachDiskResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'AttachDiskResult' },
)

export type AttachDiskResult = Static<typeof AttachDiskResultSchema>

export const AttachDiskRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the Lightsail instance where you want to utilize the storage disk.',
      }),
    ]),
    diskPath: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'The disk path to expose to the instance (e.g., <code>/dev/xvdf</code>).',
      }),
    ]),
    autoMounting: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value used to determine the automatic mounting of a storage volume to a virtual computer. The default value is <code>False</code>.</p> <important> <p>This value only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'AttachDiskRequest' },
)

export type AttachDiskRequest = Static<typeof AttachDiskRequestSchema>

export const AttachInstancesToLoadBalancerResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'AttachInstancesToLoadBalancerResult' },
)

export type AttachInstancesToLoadBalancerResult = Static<
  typeof AttachInstancesToLoadBalancerResultSchema
>

export const ResourceNameListSchema = Type.Array(ResourceNameSchema, { ref: 'ResourceNameList' })

export type ResourceNameList = Static<typeof ResourceNameListSchema>

export const AttachInstancesToLoadBalancerRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    instanceNames: Type.Intersect([
      ResourceNameListSchema,
      Type.Any({
        description:
          '<p>An array of strings representing the instance name(s) you want to attach to your load balancer.</p> <p>An instance must be <code>running</code> before you can attach it to your load balancer.</p> <p>There are no additional limits on the number of instances you can attach to your load balancer, aside from the limit of Lightsail instances you can create in your account (20).</p>',
      }),
    ]),
  },
  { ref: 'AttachInstancesToLoadBalancerRequest' },
)

export type AttachInstancesToLoadBalancerRequest = Static<
  typeof AttachInstancesToLoadBalancerRequestSchema
>

export const AttachLoadBalancerTlsCertificateResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            "<p>An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.</p> <p>These SSL/TLS certificates are only usable by Lightsail load balancers. You can't get the certificate and use it for another purpose.</p>",
        }),
      ]),
    ),
  },
  { ref: 'AttachLoadBalancerTlsCertificateResult' },
)

export type AttachLoadBalancerTlsCertificateResult = Static<
  typeof AttachLoadBalancerTlsCertificateResultSchema
>

export const AttachLoadBalancerTlsCertificateRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the load balancer to which you want to associate the SSL/TLS certificate.',
      }),
    ]),
    certificateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your SSL/TLS certificate.' }),
    ]),
  },
  { ref: 'AttachLoadBalancerTlsCertificateRequest' },
)

export type AttachLoadBalancerTlsCertificateRequest = Static<
  typeof AttachLoadBalancerTlsCertificateRequestSchema
>

export const AttachStaticIpResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'AttachStaticIpResult' },
)

export type AttachStaticIpResult = Static<typeof AttachStaticIpResultSchema>

export const AttachStaticIpRequestSchema = Type.Object(
  {
    staticIpName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the static IP.' }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The instance name to which you want to attach the static IP address.',
      }),
    ]),
  },
  { ref: 'AttachStaticIpRequest' },
)

export type AttachStaticIpRequest = Static<typeof AttachStaticIpRequestSchema>

export const CloseInstancePublicPortsResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CloseInstancePublicPortsResult' },
)

export type CloseInstancePublicPortsResult = Static<typeof CloseInstancePublicPortsResultSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: -1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const NetworkProtocolSchema = Type.Union(
  [Type.Literal('tcp'), Type.Literal('all'), Type.Literal('udp'), Type.Literal('icmp')],
  { ref: 'NetworkProtocol' },
)

export type NetworkProtocol = Static<typeof NetworkProtocolSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const PortInfoSchema = Type.Object(
  {
    fromPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    toPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        NetworkProtocolSchema,
        Type.Any({
          description:
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>Examples:</p> <ul> <li> <p>To allow the IP address <code>192.0.2.44</code>, specify <code>192.0.2.44</code> or <code>192.0.2.44/32</code>. </p> </li> <li> <p>To allow the IP addresses <code>192.0.2.0</code> to <code>192.0.2.255</code>, specify <code>192.0.2.0/24</code>.</p> </li> </ul> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    ipv6Cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    cidrListAliases: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PortInfo',
    description:
      'Describes ports to open on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  },
)

export type PortInfo = Static<typeof PortInfoSchema>

export const CloseInstancePublicPortsRequestSchema = Type.Object(
  {
    portInfo: Type.Intersect([
      PortInfoSchema,
      Type.Any({
        description: 'An object to describe the ports to close for the specified instance.',
      }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance for which to close ports.' }),
    ]),
  },
  { ref: 'CloseInstancePublicPortsRequest' },
)

export type CloseInstancePublicPortsRequest = Static<typeof CloseInstancePublicPortsRequestSchema>

export const CopySnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CopySnapshotResult' },
)

export type CopySnapshotResult = Static<typeof CopySnapshotResultSchema>

export const CopySnapshotRequestSchema = Type.Object(
  {
    sourceSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the source manual snapshot to copy.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying a manual snapshot as another manual snapshot.</p> </li> </ul>',
        }),
      ]),
    ),
    sourceResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the source instance or disk from which the source automatic snapshot was created.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    restoreDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The date of the source automatic snapshot to copy. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    useLatestRestorableAutoSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot of the specified source instance or disk.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    targetSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the new manual snapshot to be created as a copy.' }),
    ]),
    sourceRegion: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region where the source manual or automatic snapshot is located.',
      }),
    ]),
  },
  { ref: 'CopySnapshotRequest' },
)

export type CopySnapshotRequest = Static<typeof CopySnapshotRequestSchema>

export const AccessTypeSchema = Type.Union([Type.Literal('public'), Type.Literal('private')], {
  ref: 'AccessType',
})

export type AccessType = Static<typeof AccessTypeSchema>

export const AccessRulesSchema = Type.Object(
  {
    getObject: Type.Optional(
      Type.Intersect([
        AccessTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the anonymous access to all objects in a bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>public</code> - Sets all objects in the bucket to public (read-only), making them readable by anyone in the world.</p> <p>If the <code>getObject</code> value is set to <code>public</code>, then all objects in the bucket default to public regardless of the <code>allowPublicOverrides</code> value.</p> </li> <li> <p> <code>private</code> - Sets all objects in the bucket to private, making them readable only by you or anyone you give access to.</p> <p>If the <code>getObject</code> value is set to <code>private</code>, and the <code>allowPublicOverrides</code> value is set to <code>true</code>, then all objects in the bucket default to private unless they are configured with a <code>public-read</code> ACL. Individual objects with a <code>public-read</code> ACL are readable by anyone in the world.</p> </li> </ul>',
        }),
      ]),
    ),
    allowPublicOverrides: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value that indicates whether the access control list (ACL) permissions that are applied to individual objects override the <code>getObject</code> option that is currently specified.</p> <p>When this is true, you can use the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html">PutObjectAcl</a> Amazon S3 API action to set individual objects to public (read-only) using the <code>public-read</code> ACL, or to private using the <code>private</code> ACL.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessRules',
    description:
      '<p>Describes the anonymous access permissions for an Amazon Lightsail bucket and its objects.</p> <p>For more information about bucket access permissions, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-understanding-bucket-permissions">Understanding bucket permissions in Amazon Lightsail</a> in the </p> <p> <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type AccessRules = Static<typeof AccessRulesSchema>

export const BucketNameSchema = Type.String({
  ref: 'BucketName',
  pattern: '^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$',
  minLength: 3,
  maxLength: 54,
})

export type BucketName = Static<typeof BucketNameSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            '<p>The key of the tag.</p> <p>Constraints: Tag keys accept a maximum of 128 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            '<p>The value of the tag.</p> <p>Constraints: Tag values accept a maximum of 256 letters, numbers, spaces in UTF-8, or the following characters: + - = . _ : / @</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      '<p>Describes a tag key and optional value assigned to an Amazon Lightsail resource.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const PartnerIdListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'PartnerIdList',
  maxItems: 10,
})

export type PartnerIdList = Static<typeof PartnerIdListSchema>

export const ResourceReceivingAccessSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the Lightsail instance.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The Lightsail resource type (for example, <code>Instance</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceReceivingAccess',
    description: 'Describes an Amazon Lightsail instance that has access to a Lightsail bucket.',
  },
)

export type ResourceReceivingAccess = Static<typeof ResourceReceivingAccessSchema>

export const AccessReceiverListSchema = Type.Array(ResourceReceivingAccessSchema, {
  ref: 'AccessReceiverList',
})

export type AccessReceiverList = Static<typeof AccessReceiverListSchema>

export const BucketStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The state code of the bucket.</p> <p>The following codes are possible:</p> <ul> <li> <p> <code>OK</code> - The bucket is in a running state.</p> </li> <li> <p> <code>Unknown</code> - Creation of the bucket might have timed-out. You might want to delete the bucket and create a new one.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message that describes the state of the bucket.' }),
      ]),
    ),
  },
  { ref: 'BucketState', description: 'Describes the state of an Amazon Lightsail bucket.' },
)

export type BucketState = Static<typeof BucketStateSchema>

export const BucketAccessLogPrefixSchema = Type.String({
  ref: 'BucketAccessLogPrefix',
  pattern: "^[\\w/!.*')(-]+$",
  minLength: 1,
  maxLength: 100,
})

export type BucketAccessLogPrefix = Static<typeof BucketAccessLogPrefixSchema>

export const BucketAccessLogConfigSchema = Type.Object(
  {
    enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean value that indicates whether bucket access logging is enabled for the bucket.',
      }),
    ]),
    destination: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The name of the bucket where the access logs are saved. The destination can be a Lightsail bucket in the same account, and in the same Amazon Web Services Region as the source bucket.</p> <note> <p>This parameter is required when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
        }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([
        BucketAccessLogPrefixSchema,
        Type.Any({
          description:
            '<p>The optional object prefix for the bucket access log.</p> <p>The prefix is an optional addition to the object key that organizes your access log files in the destination bucket. For example, if you specify a <code>logs/</code> prefix, then each log object will begin with the <code>logs/</code> prefix in its key (for example, <code>logs/2021-11-01-21-32-16-E568B2907131C0C0</code>).</p> <note> <p>This parameter can be optionally specified when enabling the access log for a bucket, and should be omitted when disabling the access log.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketAccessLogConfig',
    description:
      '<p>Describes the access log configuration for a bucket in the Amazon Lightsail object storage service.</p> <p>For more information about bucket access logs, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-bucket-access-logs">Logging bucket requests using access logging in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type BucketAccessLogConfig = Static<typeof BucketAccessLogConfigSchema>

export const BucketSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Lightsail resource type of the bucket (for example, <code>Bucket</code>).',
        }),
      ]),
    ),
    accessRules: Type.Optional(
      Type.Intersect([
        AccessRulesSchema,
        Type.Any({ description: 'An object that describes the access rules of the bucket.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the bucket.' }),
      ]),
    ),
    bundleId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The ID of the bundle currently applied to the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle of a bucket.</p>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the distribution was created.' }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The URL of the bucket.' })]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'An object that describes the location of the bucket, such as the Amazon Web Services Region and Availability Zone.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([BucketNameSchema, Type.Any({ description: 'The name of the bucket.' })]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The support code for a bucket. Include this code in your email to support when you have questions about a Lightsail bucket. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the bucket. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en/articles/amazon-lightsail-tags">Tags in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.',
        }),
      ]),
    ),
    objectVersioning: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>Indicates whether object versioning is enabled for the bucket.</p> <p>The following options can be configured:</p> <ul> <li> <p> <code>Enabled</code> - Object versioning is enabled.</p> </li> <li> <p> <code>Suspended</code> - Object versioning was previously enabled but is currently suspended. Existing object versions are retained.</p> </li> <li> <p> <code>NeverEnabled</code> - Object versioning has never been enabled.</p> </li> </ul>',
        }),
      ]),
    ),
    ableToUpdateBundle: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the bundle that is currently applied to a bucket can be changed to another bundle.</p> <p>You can update a bucket\'s bundle only one time within a monthly Amazon Web Services billing cycle.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change a bucket\'s bundle.</p>',
        }),
      ]),
    ),
    readonlyAccessAccounts: Type.Optional(
      Type.Intersect([
        PartnerIdListSchema,
        Type.Any({
          description:
            'An array of strings that specify the Amazon Web Services account IDs that have read-only access to the bucket.',
        }),
      ]),
    ),
    resourcesReceivingAccess: Type.Optional(
      Type.Intersect([
        AccessReceiverListSchema,
        Type.Any({
          description:
            '<p>An array of objects that describe Lightsail instances that have access to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action to update the instances that have access to a bucket.</p>',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        BucketStateSchema,
        Type.Any({ description: 'An object that describes the state of the bucket.' }),
      ]),
    ),
    accessLogConfig: Type.Optional(
      Type.Intersect([
        BucketAccessLogConfigSchema,
        Type.Any({
          description: 'An object that describes the access log configuration for the bucket.',
        }),
      ]),
    ),
  },
  { ref: 'Bucket', description: 'Describes an Amazon Lightsail bucket.' },
)

export type Bucket = Static<typeof BucketSchema>

export const CreateBucketResultSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        BucketSchema,
        Type.Any({ description: 'An object that describes the bucket that is created.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBucketResult' },
)

export type CreateBucketResult = Static<typeof CreateBucketResultSchema>

export const CreateBucketRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          '<p>The name for the bucket.</p> <p>For more information about bucket names, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/bucket-naming-rules-in-amazon-lightsail">Bucket naming rules in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
      }),
    ]),
    bundleId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The ID of the bundle to use for the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to change the bundle after the bucket is created.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>The tag keys and optional values to add to the bucket during creation.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_TagResource.html">TagResource</a> action to tag the bucket after it\'s created.</p>',
        }),
      ]),
    ),
    enableObjectVersioning: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value that indicates whether to enable versioning of objects in the bucket.</p> <p>For more information about versioning, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-managing-bucket-object-versioning">Enabling and suspending object versioning in a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateBucketRequest' },
)

export type CreateBucketRequest = Static<typeof CreateBucketRequestSchema>

export const IAMAccessKeyIdSchema = Type.String({
  ref: 'IAMAccessKeyId',
  pattern: '^[A-Z0-9]{20}$',
  minLength: 20,
  maxLength: 20,
})

export type IAMAccessKeyId = Static<typeof IAMAccessKeyIdSchema>

export const StatusTypeSchema = Type.Union([Type.Literal('Active'), Type.Literal('Inactive')], {
  ref: 'StatusType',
})

export type StatusType = Static<typeof StatusTypeSchema>

export const AccessKeyLastUsedSchema = Type.Object(
  {
    lastUsedDate: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The date and time when the access key was most recently used.</p> <p>This value is null if the access key has not been used.</p>',
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services Region where this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
        }),
      ]),
    ),
    serviceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon Web Services service with which this access key was most recently used.</p> <p>This value is <code>N/A</code> if the access key has not been used.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessKeyLastUsed',
    description:
      '<p>Describes the last time an access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action.</p> </note>',
  },
)

export type AccessKeyLastUsed = Static<typeof AccessKeyLastUsedSchema>

export const AccessKeySchema = Type.Object(
  {
    accessKeyId: Type.Optional(
      Type.Intersect([
        IAMAccessKeyIdSchema,
        Type.Any({ description: 'The ID of the access key.' }),
      ]),
    ),
    secretAccessKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The secret access key used to sign requests.</p> <p>You should store the secret access key in a safe location. We recommend that you delete the access key if the secret access key is compromised.</p>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusTypeSchema,
        Type.Any({
          description:
            '<p>The status of the access key.</p> <p>A status of <code>Active</code> means that the key is valid, while <code>Inactive</code> means it is not.</p>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the access key was created.' }),
      ]),
    ),
    lastUsed: Type.Optional(
      Type.Intersect([
        AccessKeyLastUsedSchema,
        Type.Any({
          description:
            '<p>An object that describes the last time the access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action. If the access key has not been used, the <code>region</code> and <code>serviceName</code> values are <code>N/A</code>, and the <code>lastUsedDate</code> value is null.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'AccessKey',
    description:
      '<p>Describes an access key for an Amazon Lightsail bucket.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action to create an access key for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
  },
)

export type AccessKey = Static<typeof AccessKeySchema>

export const CreateBucketAccessKeyResultSchema = Type.Object(
  {
    accessKey: Type.Optional(
      Type.Intersect([
        AccessKeySchema,
        Type.Any({ description: 'An object that describes the access key that is created.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBucketAccessKeyResult' },
)

export type CreateBucketAccessKeyResult = Static<typeof CreateBucketAccessKeyResultSchema>

export const CreateBucketAccessKeyRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The name of the bucket that the new access key will belong to, and grant access to.',
      }),
    ]),
  },
  { ref: 'CreateBucketAccessKeyRequest' },
)

export type CreateBucketAccessKeyRequest = Static<typeof CreateBucketAccessKeyRequestSchema>

export const CertificateNameSchema = Type.String({ ref: 'CertificateName' })

export type CertificateName = Static<typeof CertificateNameSchema>

export const DomainNameSchema = Type.String({ ref: 'DomainName' })

export type DomainName = Static<typeof DomainNameSchema>

export const CertificateStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('ISSUED'),
    Type.Literal('INACTIVE'),
    Type.Literal('EXPIRED'),
    Type.Literal('VALIDATION_TIMED_OUT'),
    Type.Literal('REVOKED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'CertificateStatus' },
)

export type CertificateStatus = Static<typeof CertificateStatusSchema>

export const SerialNumberSchema = Type.String({ ref: 'SerialNumber' })

export type SerialNumber = Static<typeof SerialNumberSchema>

export const SubjectAlternativeNameListSchema = Type.Array(DomainNameSchema, {
  ref: 'SubjectAlternativeNameList',
})

export type SubjectAlternativeNameList = Static<typeof SubjectAlternativeNameListSchema>

export const ResourceRecordSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the record.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The DNS record type.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The value for the DNS record.' })]),
    ),
  },
  {
    ref: 'ResourceRecord',
    description:
      "Describes the domain name system (DNS) records to add to your domain's DNS to validate it for an Amazon Lightsail certificate.",
  },
)

export type ResourceRecord = Static<typeof ResourceRecordSchema>

export const DnsRecordCreationStateCodeSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('STARTED'), Type.Literal('FAILED')],
  { ref: 'DnsRecordCreationStateCode' },
)

export type DnsRecordCreationStateCode = Static<typeof DnsRecordCreationStateCodeSchema>

export const DnsRecordCreationStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        DnsRecordCreationStateCodeSchema,
        Type.Any({
          description:
            '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added to the domain.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation records failed to be added to the domain.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message that describes the reason for the status code.' }),
      ]),
    ),
  },
  {
    ref: 'DnsRecordCreationState',
    description:
      '<p>Describes the creation state of the canonical name (CNAME) records that are automatically added by Amazon Lightsail to the DNS of a domain to validate domain ownership for an SSL/TLS certificate.</p> <p>When you create an SSL/TLS certificate for a Lightsail resource, you must add a set of CNAME records to the DNS of the domains for the certificate to validate that you own the domains. Lightsail can automatically add the CNAME records to the DNS of the domain if the DNS zone for the domain exists within your Lightsail account. If automatic record addition fails, or if you manage the DNS of your domain using a third-party service, then you must manually add the CNAME records to the DNS of your domain. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/verify-tls-ssl-certificate-using-dns-cname-https">Verify an SSL/TLS certificate in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type DnsRecordCreationState = Static<typeof DnsRecordCreationStateSchema>

export const CertificateDomainValidationStatusSchema = Type.Union(
  [Type.Literal('PENDING_VALIDATION'), Type.Literal('FAILED'), Type.Literal('SUCCESS')],
  { ref: 'CertificateDomainValidationStatus' },
)

export type CertificateDomainValidationStatus = Static<
  typeof CertificateDomainValidationStatusSchema
>

export const DomainValidationRecordSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The domain name of the certificate validation record. For example, <code>example.com</code> or <code>www.example.com</code>.',
        }),
      ]),
    ),
    resourceRecord: Type.Optional(
      Type.Intersect([
        ResourceRecordSchema,
        Type.Any({
          description:
            "An object that describes the DNS records to add to your domain's DNS to validate it for the certificate.",
        }),
      ]),
    ),
    dnsRecordCreationState: Type.Optional(
      Type.Intersect([
        DnsRecordCreationStateSchema,
        Type.Any({
          description:
            'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
        }),
      ]),
    ),
    validationStatus: Type.Optional(
      Type.Intersect([
        CertificateDomainValidationStatusSchema,
        Type.Any({ description: 'The validation status of the record.' }),
      ]),
    ),
  },
  {
    ref: 'DomainValidationRecord',
    description:
      'Describes the domain name system (DNS) records that you must add to the DNS of your registered domain to validate ownership for an Amazon Lightsail SSL/TLS certificate.',
  },
)

export type DomainValidationRecord = Static<typeof DomainValidationRecordSchema>

export const DomainValidationRecordListSchema = Type.Array(DomainValidationRecordSchema, {
  ref: 'DomainValidationRecordList',
})

export type DomainValidationRecordList = Static<typeof DomainValidationRecordListSchema>

export const RequestFailureReasonSchema = Type.String({ ref: 'RequestFailureReason' })

export type RequestFailureReason = Static<typeof RequestFailureReasonSchema>

export const InUseResourceCountSchema = Type.Integer({ ref: 'InUseResourceCount' })

export type InUseResourceCount = Static<typeof InUseResourceCountSchema>

export const KeyAlgorithmSchema = Type.String({ ref: 'KeyAlgorithm' })

export type KeyAlgorithm = Static<typeof KeyAlgorithmSchema>

export const IssuerCASchema = Type.String({ ref: 'IssuerCA' })

export type IssuerCA = Static<typeof IssuerCASchema>

export const EligibleToRenewSchema = Type.String({ ref: 'EligibleToRenew' })

export type EligibleToRenew = Static<typeof EligibleToRenewSchema>

export const RenewalStatusSchema = Type.Union(
  [
    Type.Literal('PendingAutoRenewal'),
    Type.Literal('PendingValidation'),
    Type.Literal('Success'),
    Type.Literal('Failed'),
  ],
  { ref: 'RenewalStatus' },
)

export type RenewalStatus = Static<typeof RenewalStatusSchema>

export const RenewalStatusReasonSchema = Type.String({ ref: 'RenewalStatusReason' })

export type RenewalStatusReason = Static<typeof RenewalStatusReasonSchema>

export const RenewalSummarySchema = Type.Object(
  {
    domainValidationRecords: Type.Optional(
      Type.Intersect([
        DomainValidationRecordListSchema,
        Type.Any({
          description:
            'An array of objects that describe the domain validation records of the certificate.',
        }),
      ]),
    ),
    renewalStatus: Type.Optional(
      Type.Intersect([
        RenewalStatusSchema,
        Type.Any({
          description:
            "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
        }),
      ]),
    ),
    renewalStatusReason: Type.Optional(
      Type.Intersect([
        RenewalStatusReasonSchema,
        Type.Any({ description: 'The reason for the renewal status of the certificate.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the certificate was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'RenewalSummary',
    description:
      'Describes the status of a SSL/TLS certificate renewal managed by Amazon Lightsail.',
  },
)

export type RenewalSummary = Static<typeof RenewalSummarySchema>

export const RevocationReasonSchema = Type.String({ ref: 'RevocationReason' })

export type RevocationReason = Static<typeof RevocationReasonSchema>

export const CertificateSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        CertificateNameSchema,
        Type.Any({
          description: 'The name of the certificate (e.g., <code>my-certificate</code>).',
        }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The domain name of the certificate.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({ description: 'The validation status of the certificate.' }),
      ]),
    ),
    serialNumber: Type.Optional(
      Type.Intersect([
        SerialNumberSchema,
        Type.Any({ description: 'The serial number of the certificate.' }),
      ]),
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNameListSchema,
        Type.Any({
          description:
            'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) of the certificate.',
        }),
      ]),
    ),
    domainValidationRecords: Type.Optional(
      Type.Intersect([
        DomainValidationRecordListSchema,
        Type.Any({
          description:
            'An array of objects that describe the domain validation records of the certificate.',
        }),
      ]),
    ),
    requestFailureReason: Type.Optional(
      Type.Intersect([
        RequestFailureReasonSchema,
        Type.Any({
          description:
            '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> to contact Amazon Web Services Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
        }),
      ]),
    ),
    inUseResourceCount: Type.Optional(
      Type.Intersect([
        InUseResourceCountSchema,
        Type.Any({
          description: 'The number of Lightsail resources that the certificate is attached to.',
        }),
      ]),
    ),
    keyAlgorithm: Type.Optional(
      Type.Intersect([
        KeyAlgorithmSchema,
        Type.Any({
          description:
            'The algorithm used to generate the key pair (the public and private key) of the certificate.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the certificate was created.' }),
      ]),
    ),
    issuedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the certificate was issued.' }),
      ]),
    ),
    issuerCA: Type.Optional(
      Type.Intersect([
        IssuerCASchema,
        Type.Any({ description: 'The certificate authority that issued the certificate.' }),
      ]),
    ),
    notBefore: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the certificate is first valid.' }),
      ]),
    ),
    notAfter: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the certificate expires.' }),
      ]),
    ),
    eligibleToRenew: Type.Optional(
      Type.Intersect([
        EligibleToRenewSchema,
        Type.Any({ description: 'The renewal eligibility of the certificate.' }),
      ]),
    ),
    renewalSummary: Type.Optional(
      Type.Intersect([
        RenewalSummarySchema,
        Type.Any({
          description:
            'An object that describes the status of the certificate renewal managed by Lightsail.',
        }),
      ]),
    ),
    revokedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
        }),
      ]),
    ),
    revocationReason: Type.Optional(
      Type.Intersect([
        RevocationReasonSchema,
        Type.Any({
          description:
            'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail certificate. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
  },
  {
    ref: 'Certificate',
    description:
      '<p>Describes the full details of an Amazon Lightsail SSL/TLS certificate.</p> <note> <p>To get a summary of a certificate, use the <code>GetCertificates</code> action and ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateSummarySchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
      ]),
    ),
    certificateName: Type.Optional(
      Type.Intersect([
        CertificateNameSchema,
        Type.Any({ description: 'The name of the certificate.' }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The domain name of the certificate.' }),
      ]),
    ),
    certificateDetail: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({ description: 'An object that describes a certificate in detail.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CertificateSummary', description: 'Describes an Amazon Lightsail SSL/TLS certificate.' },
)

export type CertificateSummary = Static<typeof CertificateSummarySchema>

export const CreateCertificateResultSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.Intersect([
        CertificateSummarySchema,
        Type.Any({ description: 'An object that describes the certificate created.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCertificateResult' },
)

export type CreateCertificateResult = Static<typeof CreateCertificateResultSchema>

export const CreateCertificateRequestSchema = Type.Object(
  {
    certificateName: Type.Intersect([
      CertificateNameSchema,
      Type.Any({ description: 'The name for the certificate.' }),
    ]),
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The domain name (e.g., <code>example.com</code>) for the certificate.',
      }),
    ]),
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        SubjectAlternativeNameListSchema,
        Type.Any({
          description:
            '<p>An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.</p> <p>You can specify a maximum of nine alternate domains (in addition to the primary domain name).</p> <p>Wildcard domain entries (e.g., <code>*.example.com</code>) are not supported.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the certificate during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateCertificateRequest' },
)

export type CreateCertificateRequest = Static<typeof CreateCertificateRequestSchema>

export const CreateCloudFormationStackResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCloudFormationStackResult' },
)

export type CreateCloudFormationStackResult = Static<typeof CreateCloudFormationStackResultSchema>

export const PortInfoSourceTypeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('INSTANCE'), Type.Literal('NONE'), Type.Literal('CLOSED')],
  { ref: 'PortInfoSourceType' },
)

export type PortInfoSourceType = Static<typeof PortInfoSourceTypeSchema>

export const InstanceEntrySchema = Type.Object(
  {
    sourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the export snapshot record, which contains the exported Lightsail instance snapshot that will be used as the source of the new Amazon EC2 instance.</p> <p>Use the <code>get export snapshot records</code> operation to get a list of export snapshot records that you can use to create a CloudFormation stack.</p>',
      }),
    ]),
    instanceType: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The instance type (e.g., <code>t2.micro</code>) to use for the new Amazon EC2 instance.',
      }),
    ]),
    portInfoSource: Type.Intersect([
      PortInfoSourceTypeSchema,
      Type.Any({
        description:
          '<p>The port configuration to use for the new Amazon EC2 instance.</p> <p>The following configuration options are available:</p> <ul> <li> <p> <code>DEFAULT</code> - Use the default firewall settings from the Lightsail instance blueprint. If this is specified, then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>INSTANCE</code> - Use the configured firewall settings from the source Lightsail instance. If this is specified, the new instance that is created in Amazon EC2 will be configured to match the configuration of the source Lightsail instance. For example, if the source instance is configured for dual-stack (IPv4 and IPv6), then IPv4 and IPv6 will be configured for the new instance that is created in Amazon EC2. If the source instance is configured for IPv4 only, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>NONE</code> - Use the default Amazon EC2 security group. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> <li> <p> <code>CLOSED</code> - All ports closed. If this is specified, then only IPv4 will be configured for the new instance that is created in Amazon EC2.</p> </li> </ul> <note> <p>If you configured <code>lightsail-connect</code> as a <code>cidrListAliases</code> on your instance, or if you chose to allow the Lightsail browser-based SSH or RDP clients to connect to your instance, that configuration is not carried over to your new Amazon EC2 instance.</p> </note>',
      }),
    ]),
    userData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>.</p> </note>',
        }),
      ]),
    ),
    availabilityZone: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Availability Zone for the new Amazon EC2 instance.' }),
    ]),
  },
  {
    ref: 'InstanceEntry',
    description:
      'Describes the Amazon Elastic Compute Cloud instance and related resources to be created using the <code>create cloud formation stack</code> operation.',
  },
)

export type InstanceEntry = Static<typeof InstanceEntrySchema>

export const InstanceEntryListSchema = Type.Array(InstanceEntrySchema, { ref: 'InstanceEntryList' })

export type InstanceEntryList = Static<typeof InstanceEntryListSchema>

export const CreateCloudFormationStackRequestSchema = Type.Object(
  {
    instances: Type.Intersect([
      InstanceEntryListSchema,
      Type.Any({
        description:
          'An array of parameters that will be used to create the new Amazon EC2 instance. You can only pass one instance entry at a time in this array. You will get an invalid parameter error if you pass more than one instance entry in this array.',
      }),
    ]),
  },
  { ref: 'CreateCloudFormationStackRequest' },
)

export type CreateCloudFormationStackRequest = Static<typeof CreateCloudFormationStackRequestSchema>

export const CreateContactMethodResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContactMethodResult' },
)

export type CreateContactMethodResult = Static<typeof CreateContactMethodResultSchema>

export const ContactProtocolSchema = Type.Union([Type.Literal('Email'), Type.Literal('SMS')], {
  ref: 'ContactProtocol',
})

export type ContactProtocol = Static<typeof ContactProtocolSchema>

export const StringMax256Schema = Type.String({ ref: 'StringMax256', minLength: 1, maxLength: 256 })

export type StringMax256 = Static<typeof StringMax256Schema>

export const CreateContactMethodRequestSchema = Type.Object(
  {
    protocol: Type.Intersect([
      ContactProtocolSchema,
      Type.Any({
        description:
          '<p>The protocol of the contact method, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <p>The <code>SMS</code> protocol is supported only in the following Amazon Web Services Regions.</p> <ul> <li> <p>US East (N. Virginia) (<code>us-east-1</code>)</p> </li> <li> <p>US West (Oregon) (<code>us-west-2</code>)</p> </li> <li> <p>Europe (Ireland) (<code>eu-west-1</code>)</p> </li> <li> <p>Asia Pacific (Tokyo) (<code>ap-northeast-1</code>)</p> </li> <li> <p>Asia Pacific (Singapore) (<code>ap-southeast-1</code>)</p> </li> <li> <p>Asia Pacific (Sydney) (<code>ap-southeast-2</code>)</p> </li> </ul> <p>For a list of countries/regions where SMS text messages can be sent, and the latest Amazon Web Services Regions where SMS text messaging is supported, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-supported-regions-countries.html">Supported Regions and Countries</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>For more information about notifications in Amazon Lightsail, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
      }),
    ]),
    contactEndpoint: Type.Intersect([
      StringMax256Schema,
      Type.Any({
        description:
          '<p>The destination of the contact method, such as an email address or a mobile phone number.</p> <p>Use the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone number structure used for international telecommunication. Phone numbers that follow this format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and the country code. For example, a U.S. phone number in E.164 format would be specified as +1XXX5550100. For more information, see <a href="https://en.wikipedia.org/wiki/E.164">E.164</a> on <i>Wikipedia</i>.</p>',
      }),
    ]),
  },
  { ref: 'CreateContactMethodRequest' },
)

export type CreateContactMethodRequest = Static<typeof CreateContactMethodRequestSchema>

export const ContainerServiceNameSchema = Type.String({
  ref: 'ContainerServiceName',
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 63,
})

export type ContainerServiceName = Static<typeof ContainerServiceNameSchema>

export const ContainerServicePowerNameSchema = Type.Union(
  [
    Type.Literal('nano'),
    Type.Literal('micro'),
    Type.Literal('small'),
    Type.Literal('medium'),
    Type.Literal('large'),
    Type.Literal('xlarge'),
  ],
  { ref: 'ContainerServicePowerName' },
)

export type ContainerServicePowerName = Static<typeof ContainerServicePowerNameSchema>

export const ContainerServiceStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('READY'),
    Type.Literal('RUNNING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DISABLED'),
    Type.Literal('DEPLOYING'),
  ],
  { ref: 'ContainerServiceState' },
)

export type ContainerServiceState = Static<typeof ContainerServiceStateSchema>

export const ContainerServiceStateDetailCodeSchema = Type.Union(
  [
    Type.Literal('CREATING_SYSTEM_RESOURCES'),
    Type.Literal('CREATING_NETWORK_INFRASTRUCTURE'),
    Type.Literal('PROVISIONING_CERTIFICATE'),
    Type.Literal('PROVISIONING_SERVICE'),
    Type.Literal('CREATING_DEPLOYMENT'),
    Type.Literal('EVALUATING_HEALTH_CHECK'),
    Type.Literal('ACTIVATING_DEPLOYMENT'),
    Type.Literal('CERTIFICATE_LIMIT_EXCEEDED'),
    Type.Literal('UNKNOWN_ERROR'),
  ],
  { ref: 'ContainerServiceStateDetailCode' },
)

export type ContainerServiceStateDetailCode = Static<typeof ContainerServiceStateDetailCodeSchema>

export const ContainerServiceStateDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        ContainerServiceStateDetailCodeSchema,
        Type.Any({
          description:
            '<p>The state code of the container service.</p> <p>The following state codes are possible:</p> <ul> <li> <p>The following state codes are possible if your container service is in a <code>DEPLOYING</code> or <code>UPDATING</code> state:</p> <ul> <li> <p> <code>CREATING_SYSTEM_RESOURCES</code> - The system resources for your container service are being created.</p> </li> <li> <p> <code>CREATING_NETWORK_INFRASTRUCTURE</code> - The network infrastructure for your container service are being created.</p> </li> <li> <p> <code>PROVISIONING_CERTIFICATE</code> - The SSL/TLS certificate for your container service is being created.</p> </li> <li> <p> <code>PROVISIONING_SERVICE</code> - Your container service is being provisioned.</p> </li> <li> <p> <code>CREATING_DEPLOYMENT</code> - Your deployment is being created on your container service.</p> </li> <li> <p> <code>EVALUATING_HEALTH_CHECK</code> - The health of your deployment is being evaluated.</p> </li> <li> <p> <code>ACTIVATING_DEPLOYMENT</code> - Your deployment is being activated.</p> </li> </ul> </li> <li> <p>The following state codes are possible if your container service is in a <code>PENDING</code> state:</p> <ul> <li> <p> <code>CERTIFICATE_LIMIT_EXCEEDED</code> - The SSL/TLS certificate required for your container service exceeds the maximum number of certificates allowed for your account.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code> - An error was experienced when your container service was being created.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A message that provides more information for the state code.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceStateDetail',
    description: 'Describes the current state of a container service.',
  },
)

export type ContainerServiceStateDetail = Static<typeof ContainerServiceStateDetailSchema>

export const ContainerServiceScaleSchema = Type.Integer({
  ref: 'ContainerServiceScale',
  minimum: 1,
  maximum: 20,
})

export type ContainerServiceScale = Static<typeof ContainerServiceScaleSchema>

export const IntegerSchema = Type.Integer({ ref: 'integer' })

export type Integer = Static<typeof IntegerSchema>

export const ContainerServiceDeploymentStateSchema = Type.Union(
  [
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ContainerServiceDeploymentState' },
)

export type ContainerServiceDeploymentState = Static<typeof ContainerServiceDeploymentStateSchema>

export const EnvironmentSchema = Type.Record(Type.String(), StringSchema, { ref: 'Environment' })

export type Environment = Static<typeof EnvironmentSchema>

export const ContainerServiceProtocolSchema = Type.Union(
  [Type.Literal('HTTP'), Type.Literal('HTTPS'), Type.Literal('TCP'), Type.Literal('UDP')],
  { ref: 'ContainerServiceProtocol' },
)

export type ContainerServiceProtocol = Static<typeof ContainerServiceProtocolSchema>

export const PortMapSchema = Type.Record(Type.String(), ContainerServiceProtocolSchema, {
  ref: 'PortMap',
})

export type PortMap = Static<typeof PortMapSchema>

export const ContainerSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The name of the image used for the container.</p> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, if your container service name is <code>container-service-1</code>, the container image label is <code>mystaticsite</code>, and you want to use the third (<code>3</code>) version of the registered container image, then you should specify <code>:container-service-1.mystaticsite.3</code>. To use the latest version of a container image, specify <code>latest</code> instead of a version number (for example, <code>:container-service-1.mystaticsite.latest</code>). Lightsail will automatically use the highest numbered version of the registered container image.</p> <p>Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p>",
        }),
      ]),
    ),
    command: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The launch command for the container.' }),
      ]),
    ),
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({ description: 'The environment variables of the container.' }),
      ]),
    ),
    ports: Type.Optional(
      Type.Intersect([
        PortMapSchema,
        Type.Any({ description: 'The open firewall ports of the container.' }),
      ]),
    ),
  },
  {
    ref: 'Container',
    description:
      'Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.',
  },
)

export type Container = Static<typeof ContainerSchema>

export const ContainerMapSchema = Type.Record(Type.String(), ContainerSchema, {
  ref: 'ContainerMap',
})

export type ContainerMap = Static<typeof ContainerMapSchema>

export const ContainerServiceHealthCheckConfigSchema = Type.Object(
  {
    healthyThreshold: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of consecutive health checks successes required before moving the container to the <code>Healthy</code> state. The default value is <code>2</code>.',
        }),
      ]),
    ),
    unhealthyThreshold: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of consecutive health check failures required before moving the container to the <code>Unhealthy</code> state. The default value is <code>2</code>.',
        }),
      ]),
    ),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, during which no response means a failed health check. You can specify between 2 and 60 seconds. The default value is <code>2</code>.',
        }),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The approximate interval, in seconds, between health checks of an individual container. You can specify between 5 and 300 seconds. The default value is <code>5</code>.',
        }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The path on the container on which to perform the health check. The default value is <code>/</code>.',
        }),
      ]),
    ),
    successCodes: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The HTTP codes to use when checking for a successful response from a container. You can specify values between <code>200</code> and <code>499</code>. You can specify multiple values (for example, <code>200,202</code>) or a range of values (for example, <code>200-299</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceHealthCheckConfig',
    description:
      'Describes the health check configuration of an Amazon Lightsail container service.',
  },
)

export type ContainerServiceHealthCheckConfig = Static<
  typeof ContainerServiceHealthCheckConfigSchema
>

export const ContainerServiceEndpointSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the container entry of the deployment that the endpoint configuration applies to.',
        }),
      ]),
    ),
    containerPort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The port of the specified container to which traffic is forwarded to.',
        }),
      ]),
    ),
    healthCheck: Type.Optional(
      Type.Intersect([
        ContainerServiceHealthCheckConfigSchema,
        Type.Any({
          description: 'An object that describes the health check configuration of the container.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceEndpoint',
    description:
      'Describes the public endpoint configuration of a deployment of an Amazon Lightsail container service.',
  },
)

export type ContainerServiceEndpoint = Static<typeof ContainerServiceEndpointSchema>

export const ContainerServiceDeploymentSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The version number of the deployment.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ContainerServiceDeploymentStateSchema,
        Type.Any({
          description:
            "<p>The state of the deployment.</p> <p>A deployment can be in one of the following states:</p> <ul> <li> <p> <code>Activating</code> - The deployment is being created.</p> </li> <li> <p> <code>Active</code> - The deployment was successfully created, and it's currently running on the container service. The container service can have only one deployment in an active state at a time.</p> </li> <li> <p> <code>Inactive</code> - The deployment was previously successfully created, but it is not currently running on the container service.</p> </li> <li> <p> <code>Failed</code> - The deployment failed. Use the <code>GetContainerLog</code> action to view the log events for the containers in the deployment to try to determine the reason for the failure.</p> </li> </ul>",
        }),
      ]),
    ),
    containers: Type.Optional(
      Type.Intersect([
        ContainerMapSchema,
        Type.Any({
          description:
            'An object that describes the configuration for the containers of the deployment.',
        }),
      ]),
    ),
    publicEndpoint: Type.Optional(
      Type.Intersect([
        ContainerServiceEndpointSchema,
        Type.Any({ description: 'An object that describes the endpoint of the deployment.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the deployment was created.' }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceDeployment',
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  },
)

export type ContainerServiceDeployment = Static<typeof ContainerServiceDeploymentSchema>

export const ContainerServicePublicDomainsListSchema = Type.Array(StringSchema, {
  ref: 'ContainerServicePublicDomainsList',
})

export type ContainerServicePublicDomainsList = Static<
  typeof ContainerServicePublicDomainsListSchema
>

export const ContainerServicePublicDomainsSchema = Type.Record(
  Type.String(),
  ContainerServicePublicDomainsListSchema,
  { ref: 'ContainerServicePublicDomains' },
)

export type ContainerServicePublicDomains = Static<typeof ContainerServicePublicDomainsSchema>

export const ContainerServiceECRImagePullerRoleSchema = Type.Object(
  {
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value that indicates whether the role is activated.' }),
      ]),
    ),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the role, if it is activated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceECRImagePullerRole',
    description:
      '<p>Describes the activation status of the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type ContainerServiceECRImagePullerRole = Static<
  typeof ContainerServiceECRImagePullerRoleSchema
>

export const PrivateRegistryAccessSchema = Type.Object(
  {
    ecrImagePullerRole: Type.Optional(
      Type.Intersect([
        ContainerServiceECRImagePullerRoleSchema,
        Type.Any({
          description:
            'An object that describes the activation status of the role that you can use to grant a Lightsail container service access to Amazon ECR private repositories. If the role is activated, the Amazon Resource Name (ARN) of the role is also listed.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrivateRegistryAccess',
    description:
      '<p>Describes the configuration for an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type PrivateRegistryAccess = Static<typeof PrivateRegistryAccessSchema>

export const ContainerServiceSchema = Type.Object(
  {
    containerServiceName: Type.Optional(
      Type.Intersect([
        ContainerServiceNameSchema,
        Type.Any({ description: 'The name of the container service.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the container service.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the container service was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'An object that describes the location of the container service, such as the Amazon Web Services Region and Availability Zone.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The Lightsail resource type of the container service (i.e., <code>ContainerService</code>).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    power: Type.Optional(
      Type.Intersect([
        ContainerServicePowerNameSchema,
        Type.Any({
          description:
            '<p>The power specification of the container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
        }),
      ]),
    ),
    powerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the power of the container service.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        ContainerServiceStateSchema,
        Type.Any({
          description:
            '<p>The current state of the container service.</p> <p>The following container service states are possible:</p> <ul> <li> <p> <code>PENDING</code> - The container service is being created.</p> </li> <li> <p> <code>READY</code> - The container service is running but it does not have an active container deployment.</p> </li> <li> <p> <code>DEPLOYING</code> - The container service is launching a container deployment.</p> </li> <li> <p> <code>RUNNING</code> - The container service is running and it has an active container deployment.</p> </li> <li> <p> <code>UPDATING</code> - The container service capacity or its custom domains are being updated.</p> </li> <li> <p> <code>DELETING</code> - The container service is being deleted.</p> </li> <li> <p> <code>DISABLED</code> - The container service is disabled, and its active deployment and containers, if any, are shut down.</p> </li> </ul>',
        }),
      ]),
    ),
    stateDetail: Type.Optional(
      Type.Intersect([
        ContainerServiceStateDetailSchema,
        Type.Any({
          description:
            '<p>An object that describes the current state of the container service.</p> <note> <p>The state detail is populated only when a container service is in a <code>PENDING</code>, <code>DEPLOYING</code>, or <code>UPDATING</code> state.</p> </note>',
        }),
      ]),
    ),
    scale: Type.Optional(
      Type.Intersect([
        ContainerServiceScaleSchema,
        Type.Any({
          description:
            '<p>The scale specification of the container service.</p> <p>The scale specifies the allocated compute nodes of the container service.</p>',
        }),
      ]),
    ),
    currentDeployment: Type.Optional(
      Type.Intersect([
        ContainerServiceDeploymentSchema,
        Type.Any({
          description:
            'An object that describes the current container deployment of the container service.',
        }),
      ]),
    ),
    nextDeployment: Type.Optional(
      Type.Intersect([
        ContainerServiceDeploymentSchema,
        Type.Any({
          description:
            '<p>An object that describes the next deployment of the container service.</p> <p>This value is <code>null</code> when there is no deployment in a <code>pending</code> state.</p>',
        }),
      ]),
    ),
    isDisabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the container service is disabled.',
        }),
      ]),
    ),
    principalArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The principal ARN of the container service.</p> <p>The principal ARN can be used to create a trust relationship between your standard Amazon Web Services account and your Lightsail container service. This allows you to give your service permission to access resources in your standard Amazon Web Services account.</p>',
        }),
      ]),
    ),
    privateDomainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The private domain name of the container service.</p> <p>The private domain name is accessible only by other resources within the default virtual private cloud (VPC) of your Lightsail account.</p>',
        }),
      ]),
    ),
    publicDomainNames: Type.Optional(
      Type.Intersect([
        ContainerServicePublicDomainsSchema,
        Type.Any({
          description:
            "<p>The public domain name of the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>See <code>CreateContainerService</code> or <code>UpdateContainerService</code> for information about how to specify public domain names for your Lightsail container service.</p>",
        }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The publicly accessible URL of the container service.</p> <p>If no public endpoint is specified in the <code>currentDeployment</code>, this URL returns a 404 response.</p>',
        }),
      ]),
    ),
    privateRegistryAccess: Type.Optional(
      Type.Intersect([
        PrivateRegistryAccessSchema,
        Type.Any({
          description:
            '<p>An object that describes the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ContainerService', description: 'Describes an Amazon Lightsail container service.' },
)

export type ContainerService = Static<typeof ContainerServiceSchema>

export const CreateContainerServiceResultSchema = Type.Object(
  {
    containerService: Type.Optional(
      Type.Intersect([
        ContainerServiceSchema,
        Type.Any({ description: 'An object that describes a container service.' }),
      ]),
    ),
  },
  { ref: 'CreateContainerServiceResult' },
)

export type CreateContainerServiceResult = Static<typeof CreateContainerServiceResultSchema>

export const EndpointRequestSchema = Type.Object(
  {
    containerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the container for the endpoint.' }),
    ]),
    containerPort: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The port of the container to which traffic is forwarded to.' }),
    ]),
    healthCheck: Type.Optional(
      Type.Intersect([
        ContainerServiceHealthCheckConfigSchema,
        Type.Any({
          description: 'An object that describes the health check configuration of the container.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointRequest',
    description:
      'Describes the settings of a public endpoint for an Amazon Lightsail container service.',
  },
)

export type EndpointRequest = Static<typeof EndpointRequestSchema>

export const ContainerServiceDeploymentRequestSchema = Type.Object(
  {
    containers: Type.Optional(
      Type.Intersect([
        ContainerMapSchema,
        Type.Any({
          description:
            'An object that describes the configuration for the containers of the deployment.',
        }),
      ]),
    ),
    publicEndpoint: Type.Optional(
      Type.Intersect([
        EndpointRequestSchema,
        Type.Any({ description: 'An object that describes the endpoint of the deployment.' }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceDeploymentRequest',
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  },
)

export type ContainerServiceDeploymentRequest = Static<
  typeof ContainerServiceDeploymentRequestSchema
>

export const ContainerServiceECRImagePullerRoleRequestSchema = Type.Object(
  {
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value that indicates whether to activate the role.' }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceECRImagePullerRoleRequest',
    description:
      '<p>Describes a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type ContainerServiceECRImagePullerRoleRequest = Static<
  typeof ContainerServiceECRImagePullerRoleRequestSchema
>

export const PrivateRegistryAccessRequestSchema = Type.Object(
  {
    ecrImagePullerRole: Type.Optional(
      Type.Intersect([
        ContainerServiceECRImagePullerRoleRequestSchema,
        Type.Any({
          description:
            'An object to describe a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrivateRegistryAccessRequest',
    description:
      '<p>Describes a request to configure an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type PrivateRegistryAccessRequest = Static<typeof PrivateRegistryAccessRequestSchema>

export const CreateContainerServiceRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description:
          "<p>The name for the container service.</p> <p>The name that you specify for your container service will make up part of its default domain. The default domain of a container service is typically <code>https://&lt;ServiceName&gt;.&lt;RandomGUID&gt;.&lt;AWSRegion&gt;.cs.amazonlightsail.com</code>. If the name of your container service is <code>container-service-1</code>, and it's located in the US East (Ohio) Amazon Web Services Region (<code>us-east-2</code>), then the domain for your container service will be like the following example: <code>https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com</code> </p> <p>The following are the requirements for container service names:</p> <ul> <li> <p>Must be unique within each Amazon Web Services Region in your Lightsail account.</p> </li> <li> <p>Must contain 1 to 63 characters.</p> </li> <li> <p>Must contain only alphanumeric characters and hyphens.</p> </li> <li> <p>A hyphen (-) can separate words but cannot be at the start or end of the name.</p> </li> </ul>",
      }),
    ]),
    power: Type.Intersect([
      ContainerServicePowerNameSchema,
      Type.Any({
        description:
          '<p>The power specification for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to get a list of power options that you can specify using this parameter, and their base monthly cost.</p>',
      }),
    ]),
    scale: Type.Intersect([
      ContainerServiceScaleSchema,
      Type.Any({
        description:
          '<p>The scale specification for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>The tag keys and optional values to add to the container service during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it\'s created.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
        }),
      ]),
    ),
    publicDomainNames: Type.Optional(
      Type.Intersect([
        ContainerServicePublicDomainsSchema,
        Type.Any({
          description:
            "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        }),
      ]),
    ),
    deployment: Type.Optional(
      Type.Intersect([
        ContainerServiceDeploymentRequestSchema,
        Type.Any({
          description:
            '<p>An object that describes a deployment for the container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p>',
        }),
      ]),
    ),
    privateRegistryAccess: Type.Optional(
      Type.Intersect([
        PrivateRegistryAccessRequestSchema,
        Type.Any({
          description:
            '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateContainerServiceRequest' },
)

export type CreateContainerServiceRequest = Static<typeof CreateContainerServiceRequestSchema>

export const CreateContainerServiceDeploymentResultSchema = Type.Object(
  {
    containerService: Type.Optional(
      Type.Intersect([
        ContainerServiceSchema,
        Type.Any({ description: 'An object that describes a container service.' }),
      ]),
    ),
  },
  { ref: 'CreateContainerServiceDeploymentResult' },
)

export type CreateContainerServiceDeploymentResult = Static<
  typeof CreateContainerServiceDeploymentResultSchema
>

export const CreateContainerServiceDeploymentRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description: 'The name of the container service for which to create the deployment.',
      }),
    ]),
    containers: Type.Optional(
      Type.Intersect([
        ContainerMapSchema,
        Type.Any({
          description:
            'An object that describes the settings of the containers that will be launched on the container service.',
        }),
      ]),
    ),
    publicEndpoint: Type.Optional(
      Type.Intersect([
        EndpointRequestSchema,
        Type.Any({
          description:
            'An object that describes the settings of the public endpoint for the container service.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContainerServiceDeploymentRequest' },
)

export type CreateContainerServiceDeploymentRequest = Static<
  typeof CreateContainerServiceDeploymentRequestSchema
>

export const ContainerServiceRegistryLoginSchema = Type.Object(
  {
    username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The container service registry username to use to push container images to the container image registry of a Lightsail account.',
        }),
      ]),
    ),
    password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The container service registry password to use to push container images to the container image registry of a Lightsail account',
        }),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The timestamp of when the container image registry sign-in credentials expire.</p> <p>The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials using the <code>CreateContainerServiceRegistryLogin</code> action.</p>',
        }),
      ]),
    ),
    registry: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The address to use to push container images to the container image registry of a Lightsail account.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceRegistryLogin',
    description:
      'Describes the sign-in credentials for the container image registry of an Amazon Lightsail account.',
  },
)

export type ContainerServiceRegistryLogin = Static<typeof ContainerServiceRegistryLoginSchema>

export const CreateContainerServiceRegistryLoginResultSchema = Type.Object(
  {
    registryLogin: Type.Optional(
      Type.Intersect([
        ContainerServiceRegistryLoginSchema,
        Type.Any({
          description:
            'An object that describes the log in information for the container service registry of your Lightsail account.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContainerServiceRegistryLoginResult' },
)

export type CreateContainerServiceRegistryLoginResult = Static<
  typeof CreateContainerServiceRegistryLoginResultSchema
>

export const CreateContainerServiceRegistryLoginRequestSchema = Type.Object(
  {},
  { ref: 'CreateContainerServiceRegistryLoginRequest' },
)

export type CreateContainerServiceRegistryLoginRequest = Static<
  typeof CreateContainerServiceRegistryLoginRequestSchema
>

export const CreateDiskResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskResult' },
)

export type CreateDiskResult = Static<typeof CreateDiskResultSchema>

export const AddOnTypeSchema = Type.Union(
  [Type.Literal('AutoSnapshot'), Type.Literal('StopInstanceOnIdle')],
  { ref: 'AddOnType' },
)

export type AddOnType = Static<typeof AddOnTypeSchema>

export const TimeOfDaySchema = Type.String({
  ref: 'TimeOfDay',
  pattern: '^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$',
})

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const AutoSnapshotAddOnRequestSchema = Type.Object(
  {
    snapshotTimeOfDay: Type.Optional(
      Type.Intersect([
        TimeOfDaySchema,
        Type.Any({
          description:
            '<p>The daily time when an automatic snapshot will be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be in <code>HH:00</code> format, and in an hourly increment.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>The snapshot will be automatically created between the time specified and up to 45 minutes after.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoSnapshotAddOnRequest',
    description:
      '<p>Describes a request to enable or modify the automatic snapshot add-on for an Amazon Lightsail instance or disk.</p> <p>When you modify the automatic snapshot time for a resource, it is typically effective immediately except under the following conditions:</p> <ul> <li> <p>If an automatic snapshot has been created for the current day, and you change the snapshot time to a later time of day, then the new snapshot time will be effective the following day. This ensures that two snapshots are not created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to an earlier time of day, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to a time that is within 30 minutes from your current time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> <li> <p>If an automatic snapshot is scheduled to be created within 30 minutes from your current time and you change the snapshot time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> </ul>',
  },
)

export type AutoSnapshotAddOnRequest = Static<typeof AutoSnapshotAddOnRequestSchema>

export const StopInstanceOnIdleRequestSchema = Type.Object(
  {
    threshold: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value to compare with the duration.' }),
      ]),
    ),
    duration: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The amount of idle time in minutes after which your virtual computer will automatically stop.',
        }),
      ]),
    ),
  },
  {
    ref: 'StopInstanceOnIdleRequest',
    description:
      '<p>Describes a request to create or edit the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
  },
)

export type StopInstanceOnIdleRequest = Static<typeof StopInstanceOnIdleRequestSchema>

export const AddOnRequestSchema = Type.Object(
  {
    addOnType: Type.Intersect([AddOnTypeSchema, Type.Any({ description: 'The add-on type.' })]),
    autoSnapshotAddOnRequest: Type.Optional(
      Type.Intersect([
        AutoSnapshotAddOnRequestSchema,
        Type.Any({
          description:
            'An object that represents additional parameters when enabling or modifying the automatic snapshot add-on.',
        }),
      ]),
    ),
    stopInstanceOnIdleRequest: Type.Optional(
      Type.Intersect([
        StopInstanceOnIdleRequestSchema,
        Type.Any({
          description:
            '<p>An object that represents additional parameters when enabling or modifying the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This object only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'AddOnRequest',
    description:
      '<p>Describes a request to enable, modify, or disable an add-on for an Amazon Lightsail resource.</p> <note> <p>An additional cost may be associated with enabling add-ons. For more information, see the <a href="https://aws.amazon.com/lightsail/pricing/">Lightsail pricing page</a>.</p> </note>',
  },
)

export type AddOnRequest = Static<typeof AddOnRequestSchema>

export const AddOnRequestListSchema = Type.Array(AddOnRequestSchema, { ref: 'AddOnRequestList' })

export type AddOnRequestList = Static<typeof AddOnRequestListSchema>

export const CreateDiskRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
    ]),
    availabilityZone: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Use the same Availability Zone as the Lightsail instance to which you want to attach the disk.</p> <p>Use the <code>get regions</code> operation to list the Availability Zones where Lightsail is currently available.</p>',
      }),
    ]),
    sizeInGb: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnRequestListSchema,
        Type.Any({
          description: 'An array of objects that represent the add-ons to enable for the new disk.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskRequest' },
)

export type CreateDiskRequest = Static<typeof CreateDiskRequestSchema>

export const CreateDiskFromSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskFromSnapshotResult' },
)

export type CreateDiskFromSnapshotResult = Static<typeof CreateDiskFromSnapshotResultSchema>

export const CreateDiskFromSnapshotRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The unique Lightsail disk name (e.g., <code>my-disk</code>).' }),
    ]),
    diskSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the disk snapshot (e.g., <code>my-snapshot</code>) from which to create the new storage disk.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source disk name</code> parameter. The <code>disk snapshot name</code> and <code>source disk name</code> parameters are mutually exclusive.</p> </li> </ul>',
        }),
      ]),
    ),
    availabilityZone: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Choose the same Availability Zone as the Lightsail instance where you want to create the disk.</p> <p>Use the GetRegions operation to list the Availability Zones where Lightsail is currently available.</p>',
      }),
    ]),
    sizeInGb: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnRequestListSchema,
        Type.Any({
          description: 'An array of objects that represent the add-ons to enable for the new disk.',
        }),
      ]),
    ),
    sourceDiskName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the source disk from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>disk snapshot name</code> parameter. The <code>source disk name</code> and <code>disk snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    restoreDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The date of the automatic snapshot to use for the new disk. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    useLatestRestorableAutoSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskFromSnapshotRequest' },
)

export type CreateDiskFromSnapshotRequest = Static<typeof CreateDiskFromSnapshotRequestSchema>

export const CreateDiskSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskSnapshotResult' },
)

export type CreateDiskSnapshotResult = Static<typeof CreateDiskSnapshotResultSchema>

export const CreateDiskSnapshotRequestSchema = Type.Object(
  {
    diskName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The unique name of the source disk (e.g., <code>Disk-Virginia-1</code>).</p> <note> <p>This parameter cannot be defined together with the <code>instance name</code> parameter. The <code>disk name</code> and <code>instance name</code> parameters are mutually exclusive.</p> </note>',
        }),
      ]),
    ),
    diskSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the destination disk snapshot (e.g., <code>my-disk-snapshot</code>) based on the source disk.',
      }),
    ]),
    instanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            "<p>The unique name of the source instance (e.g., <code>Amazon_Linux-512MB-Virginia-1</code>). When this is defined, a snapshot of the instance's system volume is created.</p> <note> <p>This parameter cannot be defined together with the <code>disk name</code> parameter. The <code>instance name</code> and <code>disk name</code> parameters are mutually exclusive.</p> </note>",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateDiskSnapshotRequest' },
)

export type CreateDiskSnapshotRequest = Static<typeof CreateDiskSnapshotRequestSchema>

export const OriginProtocolPolicyEnumSchema = Type.Union(
  [Type.Literal('http-only'), Type.Literal('https-only')],
  { ref: 'OriginProtocolPolicyEnum' },
)

export type OriginProtocolPolicyEnum = Static<typeof OriginProtocolPolicyEnumSchema>

export const OriginSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the origin resource.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The resource type of the origin resource (e.g., <i>Instance</i>).',
        }),
      ]),
    ),
    regionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The AWS Region name of the origin resource.' }),
      ]),
    ),
    protocolPolicy: Type.Optional(
      Type.Intersect([
        OriginProtocolPolicyEnumSchema,
        Type.Any({
          description:
            'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
        }),
      ]),
    ),
  },
  {
    ref: 'Origin',
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  },
)

export type Origin = Static<typeof OriginSchema>

export const BehaviorEnumSchema = Type.Union([Type.Literal('dont-cache'), Type.Literal('cache')], {
  ref: 'BehaviorEnum',
})

export type BehaviorEnum = Static<typeof BehaviorEnumSchema>

export const CacheBehaviorSchema = Type.Object(
  {
    behavior: Type.Optional(
      Type.Intersect([
        BehaviorEnumSchema,
        Type.Any({
          description:
            "<p>The cache behavior of the distribution.</p> <p>The following cache behaviors can be specified:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This option is best for static sites. When specified, your distribution caches and serves your entire website as static content. This behavior is ideal for websites with static content that doesn't change depending on who views it, or for websites that don't use cookies, headers, or query strings to personalize content.</p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This option is best for sites that serve a mix of static and dynamic content. When specified, your distribution caches and serve only the content that is specified in the distribution's <code>CacheBehaviorPerPath</code> parameter. This behavior is ideal for websites or web applications that use cookies, headers, and query strings to personalize content for individual users.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'CacheBehavior',
    description:
      'Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.',
  },
)

export type CacheBehavior = Static<typeof CacheBehaviorSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const ForwardValuesSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('allow-list'), Type.Literal('all')],
  { ref: 'ForwardValues' },
)

export type ForwardValues = Static<typeof ForwardValuesSchema>

export const CookieObjectSchema = Type.Object(
  {
    option: Type.Optional(
      Type.Intersect([
        ForwardValuesSchema,
        Type.Any({
          description:
            "Specifies which cookies to forward to the distribution's origin for a cache behavior: <code>all</code>, <code>none</code>, or <code>allow-list</code> to forward only the cookies specified in the <code>cookiesAllowList</code> parameter.",
        }),
      ]),
    ),
    cookiesAllowList: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: "The specific cookies to forward to your distribution's origin." }),
      ]),
    ),
  },
  {
    ref: 'CookieObject',
    description:
      '<p>Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.</p> <p>For the cookies that you specify, your distribution caches separate versions of the specified content based on the cookie values in viewer requests.</p>',
  },
)

export type CookieObject = Static<typeof CookieObjectSchema>

export const HeaderEnumSchema = Type.Union(
  [
    Type.Literal('Accept'),
    Type.Literal('Accept-Charset'),
    Type.Literal('Accept-Datetime'),
    Type.Literal('Accept-Encoding'),
    Type.Literal('Accept-Language'),
    Type.Literal('Authorization'),
    Type.Literal('CloudFront-Forwarded-Proto'),
    Type.Literal('CloudFront-Is-Desktop-Viewer'),
    Type.Literal('CloudFront-Is-Mobile-Viewer'),
    Type.Literal('CloudFront-Is-SmartTV-Viewer'),
    Type.Literal('CloudFront-Is-Tablet-Viewer'),
    Type.Literal('CloudFront-Viewer-Country'),
    Type.Literal('Host'),
    Type.Literal('Origin'),
    Type.Literal('Referer'),
  ],
  { ref: 'HeaderEnum' },
)

export type HeaderEnum = Static<typeof HeaderEnumSchema>

export const HeaderForwardListSchema = Type.Array(HeaderEnumSchema, { ref: 'HeaderForwardList' })

export type HeaderForwardList = Static<typeof HeaderForwardListSchema>

export const HeaderObjectSchema = Type.Object(
  {
    option: Type.Optional(
      Type.Intersect([
        ForwardValuesSchema,
        Type.Any({
          description:
            '<p>The headers that you want your distribution to forward to your origin and base caching on.</p> <p>You can configure your distribution to do one of the following:</p> <ul> <li> <p> <b> <code>all</code> </b> - Forward all headers to your origin.</p> </li> <li> <p> <b> <code>none</code> </b> - Forward only the default headers.</p> </li> <li> <p> <b> <code>allow-list</code> </b> - Forward only the headers you specify using the <code>headersAllowList</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    headersAllowList: Type.Optional(
      Type.Intersect([
        HeaderForwardListSchema,
        Type.Any({ description: "The specific headers to forward to your distribution's origin." }),
      ]),
    ),
  },
  {
    ref: 'HeaderObject',
    description:
      '<p>Describes the request headers that a Lightsail distribution bases caching on.</p> <p>For the headers that you specify, your distribution caches separate versions of the specified content based on the header values in viewer requests. For example, suppose viewer requests for <code>logo.jpg</code> contain a custom <code>product</code> header that has a value of either <code>acme</code> or <code>apex</code>, and you configure your distribution to cache your content based on values in the <code>product</code> header. Your distribution forwards the <code>product</code> header to the origin and caches the response from the origin once for each header value. </p>',
  },
)

export type HeaderObject = Static<typeof HeaderObjectSchema>

export const QueryStringObjectSchema = Type.Object(
  {
    option: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the distribution forwards and caches based on query strings.',
        }),
      ]),
    ),
    queryStringsAllowList: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The specific query strings that the distribution forwards to the origin.</p> <p>Your distribution will cache content based on the specified query strings.</p> <p>If the <code>option</code> parameter is true, then your distribution forwards all query strings, regardless of what you specify using the <code>queryStringsAllowList</code> parameter.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryStringObject',
    description:
      '<p>Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.</p> <p>For the query strings that you specify, your distribution caches separate versions of the specified content based on the query string values in viewer requests.</p>',
  },
)

export type QueryStringObject = Static<typeof QueryStringObjectSchema>

export const CacheSettingsSchema = Type.Object(
  {
    defaultTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The default amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the content has been updated.</p> <note> <p>The value specified applies only when the origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p> </note>",
        }),
      ]),
    ),
    minimumTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The minimum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>A value of <code>0</code> must be specified for <code>minimumTTL</code> if the distribution is configured to forward all headers to the origin.</p>",
        }),
      ]),
    ),
    maximumTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The maximum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.</p> <p>The value specified applies only when the origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects.</p>",
        }),
      ]),
    ),
    allowedHTTPMethods: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>The HTTP methods that are processed and forwarded to the distribution's origin.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution forwards the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE</code> - The distribution forwards the <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>PUT</code>, <code>PATCH</code>, <code>POST</code>, and <code>DELETE</code> methods.</p> </li> </ul> <p>If you specify the third option, you might need to restrict access to your distribution's origin so users can't perform operations that you don't want them to. For example, you might not want users to have permission to delete objects from your origin.</p>",
        }),
      ]),
    ),
    cachedHTTPMethods: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The HTTP method responses that are cached by your distribution.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>GET,HEAD</code> - The distribution caches responses to the <code>GET</code> and <code>HEAD</code> methods.</p> </li> <li> <p> <code>GET,HEAD,OPTIONS</code> - The distribution caches responses to the <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> methods.</p> </li> </ul>',
        }),
      ]),
    ),
    forwardedCookies: Type.Optional(
      Type.Intersect([
        CookieObjectSchema,
        Type.Any({
          description:
            'An object that describes the cookies that are forwarded to the origin. Your content is cached based on the cookies that are forwarded.',
        }),
      ]),
    ),
    forwardedHeaders: Type.Optional(
      Type.Intersect([
        HeaderObjectSchema,
        Type.Any({
          description:
            'An object that describes the headers that are forwarded to the origin. Your content is cached based on the headers that are forwarded.',
        }),
      ]),
    ),
    forwardedQueryStrings: Type.Optional(
      Type.Intersect([
        QueryStringObjectSchema,
        Type.Any({
          description:
            'An object that describes the query strings that are forwarded to the origin. Your content is cached based on the query strings that are forwarded.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheSettings',
    description:
      "<p>Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>These settings apply only to your distribution's <code>cacheBehaviors</code> (including the <code>defaultCacheBehavior</code>) that have a <code>behavior</code> of <code>cache</code>.</p>",
  },
)

export type CacheSettings = Static<typeof CacheSettingsSchema>

export const CacheBehaviorPerPathSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify wildcard directories (<code>path/to/assets/*</code>), and file types (<code>*.html, *jpg, *js</code>). Directories and file paths are case-sensitive.</p> <p>Examples:</p> <ul> <li> <p>Specify the following to cache all files in the document root of an Apache web server running on a Lightsail instance.</p> <p> <code>var/www/html/</code> </p> </li> <li> <p>Specify the following file to cache only the index page in the document root of an Apache web server.</p> <p> <code>var/www/html/index.html</code> </p> </li> <li> <p>Specify the following to cache only the .html files in the document root of an Apache web server.</p> <p> <code>var/www/html/*.html</code> </p> </li> <li> <p>Specify the following to cache only the .jpg, .png, and .gif files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/*.jpg</code> </p> <p> <code>var/www/html/images/*.png</code> </p> <p> <code>var/www/html/images/*.gif</code> </p> <p>Specify the following to cache all files in the images sub-directory of the document root of an Apache web server.</p> <p> <code>var/www/html/images/</code> </p> </li> </ul>',
        }),
      ]),
    ),
    behavior: Type.Optional(
      Type.Intersect([
        BehaviorEnumSchema,
        Type.Any({
          description:
            "<p>The cache behavior for the specified path.</p> <p>You can specify one of the following per-path cache behaviors:</p> <ul> <li> <p> <b> <code>cache</code> </b> - This behavior caches the specified path. </p> </li> <li> <p> <b> <code>dont-cache</code> </b> - This behavior doesn't cache the specified path. </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'CacheBehaviorPerPath',
    description:
      "<p>Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A per-path cache behavior is used to override, or add an exception to, the default cache behavior of a distribution. For example, if the <code>cacheBehavior</code> is set to <code>cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will cache. Alternately, if the distribution's <code>cacheBehavior</code> is <code>dont-cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will not cache.</p>",
  },
)

export type CacheBehaviorPerPath = Static<typeof CacheBehaviorPerPathSchema>

export const CacheBehaviorListSchema = Type.Array(CacheBehaviorPerPathSchema, {
  ref: 'CacheBehaviorList',
})

export type CacheBehaviorList = Static<typeof CacheBehaviorListSchema>

export const IpAddressTypeSchema = Type.Union([Type.Literal('dualstack'), Type.Literal('ipv4')], {
  ref: 'IpAddressType',
})

export type IpAddressType = Static<typeof IpAddressTypeSchema>

export const LightsailDistributionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the distribution.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the distribution.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail distribution. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the distribution was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            '<p>An object that describes the location of the distribution, such as the Amazon Web Services Region and Availability Zone.</p> <note> <p>Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </note>',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The Lightsail resource type (e.g., <code>Distribution</code>).' }),
      ]),
    ),
    alternativeDomainNames: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The alternate domain names of the distribution.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the distribution.' })]),
    ),
    isEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the distribution is enabled.' }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain name of the distribution.' }),
      ]),
    ),
    bundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the bundle currently applied to the distribution.' }),
      ]),
    ),
    certificateName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the SSL/TLS certificate attached to the distribution, if any.',
        }),
      ]),
    ),
    origin: Type.Optional(
      Type.Intersect([
        OriginSchema,
        Type.Any({
          description:
            '<p>An object that describes the origin resource of the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
        }),
      ]),
    ),
    originPublicDNS: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The public DNS of the origin.' })]),
    ),
    defaultCacheBehavior: Type.Optional(
      Type.Intersect([
        CacheBehaviorSchema,
        Type.Any({
          description: 'An object that describes the default cache behavior of the distribution.',
        }),
      ]),
    ),
    cacheBehaviorSettings: Type.Optional(
      Type.Intersect([
        CacheSettingsSchema,
        Type.Any({
          description: 'An object that describes the cache behavior settings of the distribution.',
        }),
      ]),
    ),
    cacheBehaviors: Type.Optional(
      Type.Intersect([
        CacheBehaviorListSchema,
        Type.Any({
          description:
            'An array of objects that describe the per-path cache behavior of the distribution.',
        }),
      ]),
    ),
    ableToUpdateBundle: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether the bundle that is currently applied to your distribution, specified using the <code>distributionName</code> parameter, can be changed to another bundle.</p> <p>Use the <code>UpdateDistributionBundle</code> action to change your distribution's bundle.</p>",
        }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type of the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LightsailDistribution',
    description: 'Describes an Amazon Lightsail content delivery network (CDN) distribution.',
  },
)

export type LightsailDistribution = Static<typeof LightsailDistributionSchema>

export const CreateDistributionResultSchema = Type.Object(
  {
    distribution: Type.Optional(
      Type.Intersect([
        LightsailDistributionSchema,
        Type.Any({ description: 'An object that describes the distribution created.' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDistributionResult' },
)

export type CreateDistributionResult = Static<typeof CreateDistributionResultSchema>

export const InputOriginSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the origin resource.' }),
      ]),
    ),
    regionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The AWS Region name of the origin resource.' }),
      ]),
    ),
    protocolPolicy: Type.Optional(
      Type.Intersect([
        OriginProtocolPolicyEnumSchema,
        Type.Any({
          description:
            'The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputOrigin',
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  },
)

export type InputOrigin = Static<typeof InputOriginSchema>

export const CreateDistributionRequestSchema = Type.Object(
  {
    distributionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name for the distribution.' }),
    ]),
    origin: Type.Intersect([
      InputOriginSchema,
      Type.Any({
        description:
          '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
      }),
    ]),
    defaultCacheBehavior: Type.Intersect([
      CacheBehaviorSchema,
      Type.Any({
        description: 'An object that describes the default cache behavior for the distribution.',
      }),
    ]),
    cacheBehaviorSettings: Type.Optional(
      Type.Intersect([
        CacheSettingsSchema,
        Type.Any({
          description: 'An object that describes the cache behavior settings for the distribution.',
        }),
      ]),
    ),
    cacheBehaviors: Type.Optional(
      Type.Intersect([
        CacheBehaviorListSchema,
        Type.Any({
          description:
            'An array of objects that describe the per-path cache behavior for the distribution.',
        }),
      ]),
    ),
    bundleId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The bundle ID to use for the distribution.</p> <p>A distribution bundle describes the specifications of your distribution, such as the monthly cost and monthly network transfer quota.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
      }),
    ]),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type for the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the distribution during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateDistributionRequest' },
)

export type CreateDistributionRequest = Static<typeof CreateDistributionRequestSchema>

export const CreateDomainResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainResult' },
)

export type CreateDomainResult = Static<typeof CreateDomainResultSchema>

export const CreateDomainRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain name to manage (e.g., <code>example.com</code>).' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainRequest' },
)

export type CreateDomainRequest = Static<typeof CreateDomainRequestSchema>

export const CreateDomainEntryResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainEntryResult' },
)

export type CreateDomainEntryResult = Static<typeof CreateDomainEntryResultSchema>

export const DomainEntryTypeSchema = Type.String({ ref: 'DomainEntryType' })

export type DomainEntryType = Static<typeof DomainEntryTypeSchema>

export const DomainEntryOptionsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'DomainEntryOptions',
})

export type DomainEntryOptions = Static<typeof DomainEntryOptionsSchema>

export const DomainEntrySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the domain recordset entry.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
    target: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The target IP address (e.g., <code>192.0.2.0</code>), or AWS name server (e.g., <code>ns-111.awsdns-22.com.</code>).</p> <p>For Lightsail load balancers, the value looks like <code>ab1234c56789c6b86aba6fb203d443bc-123456789.us-east-2.elb.amazonaws.com</code>. For Lightsail distributions, the value looks like <code>exampled1182ne.cloudfront.net</code>. For Lightsail container services, the value looks like <code>container-service-1.example23scljs.us-west-2.cs.amazonlightsail.com</code>. Be sure to also set <code>isAlias</code> to <code>true</code> when setting up an A record for a Lightsail load balancer, distribution, or container service.</p>',
        }),
      ]),
    ),
    isAlias: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When <code>true</code>, specifies whether the domain entry is an alias used by the Lightsail load balancer, Lightsail container service, Lightsail content delivery network (CDN) distribution, or another Amazon Web Services resource. You can include an alias (A type) record in your request, which points to the DNS name of a load balancer, container service, CDN distribution, or other Amazon Web Services resource and routes traffic to that resource.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DomainEntryTypeSchema,
        Type.Any({
          description:
            '<p>The type of domain entry, such as address for IPv4 (A), address for IPv6 (AAAA), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The following domain entry types can be used:</p> <ul> <li> <p> <code>A</code> </p> </li> <li> <p> <code>AAAA</code> </p> </li> <li> <p> <code>CNAME</code> </p> </li> <li> <p> <code>MX</code> </p> </li> <li> <p> <code>NS</code> </p> </li> <li> <p> <code>SOA</code> </p> </li> <li> <p> <code>SRV</code> </p> </li> <li> <p> <code>TXT</code> </p> </li> </ul>',
        }),
      ]),
    ),
    options: Type.Optional(
      Type.Intersect([
        DomainEntryOptionsSchema,
        Type.Any({
          description:
            '<p>(Deprecated) The options for the domain entry.</p> <note> <p>In releases prior to November 29, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
          deprecated: true,
        }),
      ]),
    ),
  },
  { ref: 'DomainEntry', description: 'Describes a domain recordset entry.' },
)

export type DomainEntry = Static<typeof DomainEntrySchema>

export const CreateDomainEntryRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The domain name (e.g., <code>example.com</code>) for which you want to create the domain entry.',
      }),
    ]),
    domainEntry: Type.Intersect([
      DomainEntrySchema,
      Type.Any({
        description:
          'An array of key-value pairs containing information about the domain entry request.',
      }),
    ]),
  },
  { ref: 'CreateDomainEntryRequest' },
)

export type CreateDomainEntryRequest = Static<typeof CreateDomainEntryRequestSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('startExpired'),
    Type.Literal('notStarted'),
    Type.Literal('started'),
    Type.Literal('starting'),
    Type.Literal('stopped'),
    Type.Literal('stopping'),
    Type.Literal('settingUpInstance'),
    Type.Literal('failedInstanceCreation'),
    Type.Literal('failedStartingGUISession'),
    Type.Literal('failedStoppingGUISession'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const SensitiveNonEmptyStringSchema = Type.String({
  ref: 'SensitiveNonEmptyString',
  pattern: '.*\\S.*',
})

export type SensitiveNonEmptyString = Static<typeof SensitiveNonEmptyStringSchema>

export const SessionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The session name.' })]),
    ),
    url: Type.Optional(
      Type.Intersect([
        SensitiveNonEmptyStringSchema,
        Type.Any({ description: 'The session URL.' }),
      ]),
    ),
    isPrimary: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When true, this Boolean value indicates the primary session for the specified resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'Session',
    description:
      'Describes a web-based, remote graphical user interface (GUI), NICE DCV session. The session is used to access a virtual computer’s operating system or application.',
  },
)

export type Session = Static<typeof SessionSchema>

export const SessionsSchema = Type.Array(SessionSchema, { ref: 'Sessions' })

export type Sessions = Static<typeof SessionsSchema>

export const CreateGUISessionAccessDetailsResultSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The resource name.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the operation.' })]),
    ),
    percentageComplete: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The percentage of completion for the operation.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason the operation failed.' })]),
    ),
    sessions: Type.Optional(
      Type.Intersect([
        SessionsSchema,
        Type.Any({ description: 'Returns information about the specified NICE DCV GUI session.' }),
      ]),
    ),
  },
  { ref: 'CreateGUISessionAccessDetailsResult' },
)

export type CreateGUISessionAccessDetailsResult = Static<
  typeof CreateGUISessionAccessDetailsResultSchema
>

export const CreateGUISessionAccessDetailsRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The resource name.' }),
    ]),
  },
  { ref: 'CreateGUISessionAccessDetailsRequest' },
)

export type CreateGUISessionAccessDetailsRequest = Static<
  typeof CreateGUISessionAccessDetailsRequestSchema
>

export const CreateInstanceSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceSnapshotResult' },
)

export type CreateInstanceSnapshotResult = Static<typeof CreateInstanceSnapshotResultSchema>

export const CreateInstanceSnapshotRequestSchema = Type.Object(
  {
    instanceSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name for your new snapshot.' }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The Lightsail instance on which to base your snapshot.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceSnapshotRequest' },
)

export type CreateInstanceSnapshotRequest = Static<typeof CreateInstanceSnapshotRequestSchema>

export const CreateInstancesResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstancesResult' },
)

export type CreateInstancesResult = Static<typeof CreateInstancesResultSchema>

export const CreateInstancesRequestSchema = Type.Object(
  {
    instanceNames: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The names to use for your new Lightsail instances. Separate multiple values using quotation marks and commas, for example: <code>["MyFirstInstance","MySecondInstance"]</code> ',
      }),
    ]),
    availabilityZone: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Availability Zone in which to create your instance. Use the following format: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      }),
    ]),
    customImageName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>(Deprecated) The name for your custom image.</p> <note> <p>In releases prior to June 12, 2017, this parameter was ignored by the API. It is now deprecated.</p> </note>',
          deprecated: true,
        }),
      ]),
    ),
    blueprintId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The ID for a virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>). Use the <code>get blueprints</code> operation to return a list of available images (or <i>blueprints</i>).</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
      }),
    ]),
    bundleId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      }),
    ]),
    userData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        }),
      ]),
    ),
    keyPairName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of your key pair.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnRequestListSchema,
        Type.Any({
          description:
            'An array of objects representing the add-ons to enable for the new instance.',
        }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstancesRequest' },
)

export type CreateInstancesRequest = Static<typeof CreateInstancesRequestSchema>

export const CreateInstancesFromSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstancesFromSnapshotResult' },
)

export type CreateInstancesFromSnapshotResult = Static<
  typeof CreateInstancesFromSnapshotResultSchema
>

export const DiskMapSchema = Type.Object(
  {
    originalDiskPath: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The original disk path exposed to the instance (for example, <code>/dev/sdh</code>).',
        }),
      ]),
    ),
    newDiskName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The new disk name (e.g., <code>my-new-disk</code>).' }),
      ]),
    ),
  },
  { ref: 'DiskMap', description: 'Describes a block storage disk mapping.' },
)

export type DiskMap = Static<typeof DiskMapSchema>

export const DiskMapListSchema = Type.Array(DiskMapSchema, { ref: 'DiskMapList' })

export type DiskMapList = Static<typeof DiskMapListSchema>

export const AttachedDiskMapSchema = Type.Record(Type.String(), DiskMapListSchema, {
  ref: 'AttachedDiskMap',
})

export type AttachedDiskMap = Static<typeof AttachedDiskMapSchema>

export const CreateInstancesFromSnapshotRequestSchema = Type.Object(
  {
    instanceNames: Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The names for your new instances.' }),
    ]),
    attachedDiskMapping: Type.Optional(
      Type.Intersect([
        AttachedDiskMapSchema,
        Type.Any({
          description: 'An object containing information about one or more disk mappings.',
        }),
      ]),
    ),
    availabilityZone: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Availability Zone where you want to create your instances. Use the following formatting: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href="http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.',
      }),
    ]),
    instanceSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the instance snapshot on which you are basing your new instances. Use the get instance snapshots operation to return information about your existing snapshots.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source instance name</code> parameter. The <code>instance snapshot name</code> and <code>source instance name</code> parameters are mutually exclusive.</p> </li> </ul>',
        }),
      ]),
    ),
    bundleId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).',
      }),
    ]),
    userData: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>You can create a launch script that configures a server with additional user data. For example, <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image">Amazon Lightsail Developer Guide</a>.</p> </note>',
        }),
      ]),
    ),
    keyPairName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name for your key pair.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnRequestListSchema,
        Type.Any({
          description:
            'An array of objects representing the add-ons to enable for the new instance.',
        }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
      ]),
    ),
    sourceInstanceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the source instance from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>instance snapshot name</code> parameter. The <code>source instance name</code> and <code>instance snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    restoreDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The date of the automatic snapshot to use for the new instance. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    useLatestRestorableAutoSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstancesFromSnapshotRequest' },
)

export type CreateInstancesFromSnapshotRequest = Static<
  typeof CreateInstancesFromSnapshotRequestSchema
>

export const Base64Schema = Type.String({ ref: 'Base64' })

export type Base64 = Static<typeof Base64Schema>

export const KeyPairSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The friendly name of the SSH key pair.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the key pair (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:KeyPair/05859e3d-331d-48ba-9034-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the key pair was created (e.g., <code>1479816991.349</code>).',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The region name and Availability Zone where the key pair was created.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type (usually <code>KeyPair</code>).' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    fingerprint: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({ description: 'The RSA fingerprint of the key pair.' }),
      ]),
    ),
  },
  { ref: 'KeyPair', description: 'Describes an SSH key pair.' },
)

export type KeyPair = Static<typeof KeyPairSchema>

export const CreateKeyPairResultSchema = Type.Object(
  {
    keyPair: Type.Optional(
      Type.Intersect([
        KeyPairSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the new key pair you just created.',
        }),
      ]),
    ),
    publicKeyBase64: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
      ]),
    ),
    privateKeyBase64: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({ description: 'A base64-encoded RSA private key.' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateKeyPairResult' },
)

export type CreateKeyPairResult = Static<typeof CreateKeyPairResultSchema>

export const CreateKeyPairRequestSchema = Type.Object(
  {
    keyPairName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name for your new key pair.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateKeyPairRequest' },
)

export type CreateKeyPairRequest = Static<typeof CreateKeyPairRequestSchema>

export const CreateLoadBalancerResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLoadBalancerResult' },
)

export type CreateLoadBalancerResult = Static<typeof CreateLoadBalancerResultSchema>

export const DomainNameListSchema = Type.Array(DomainNameSchema, { ref: 'DomainNameList' })

export type DomainNameList = Static<typeof DomainNameListSchema>

export const CreateLoadBalancerRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your load balancer.' }),
    ]),
    instancePort: Type.Intersect([
      PortSchema,
      Type.Any({ description: "The instance port where you're creating your load balancer." }),
    ]),
    healthCheckPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The path you provided to perform the load balancer health check. If you didn\'t specify a health check path, Lightsail uses the root path of your website (e.g., <code>"/"</code>).</p> <p>You may want to specify a custom health check path other than the root of your application if your home page loads slowly or has a lot of media or scripting on it.</p>',
        }),
      ]),
    ),
    certificateName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the SSL/TLS certificate.</p> <p>If you specify <code>certificateName</code>, then <code>certificateDomainName</code> is required (and vice-versa).</p>',
        }),
      ]),
    ),
    certificateDomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            '<p>The domain name with which your certificate is associated (e.g., <code>example.com</code>).</p> <p>If you specify <code>certificateDomainName</code>, then <code>certificateName</code> is required (and vice-versa).</p>',
        }),
      ]),
    ),
    certificateAlternativeNames: Type.Optional(
      Type.Intersect([
        DomainNameListSchema,
        Type.Any({
          description:
            'The optional alternative domains and subdomains to use with your SSL/TLS certificate (e.g., <code>www.example.com</code>, <code>example.com</code>, <code>m.example.com</code>, <code>blog.example.com</code>).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type for the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>',
        }),
      ]),
    ),
    tlsPolicyName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the TLS policy to apply to the load balancer.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> <p>For more information about load balancer TLS policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLoadBalancerRequest' },
)

export type CreateLoadBalancerRequest = Static<typeof CreateLoadBalancerRequestSchema>

export const CreateLoadBalancerTlsCertificateResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLoadBalancerTlsCertificateResult' },
)

export type CreateLoadBalancerTlsCertificateResult = Static<
  typeof CreateLoadBalancerTlsCertificateResultSchema
>

export const CreateLoadBalancerTlsCertificateRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The load balancer name where you want to create the SSL/TLS certificate.',
      }),
    ]),
    certificateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The SSL/TLS certificate name.</p> <p>You can have up to 10 certificates in your account at one time. Each Lightsail load balancer can have up to 2 certificates associated with it at one time. There is also an overall limit to the number of certificates that can be issue in a 365-day period. For more information, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Limits</a>.</p>',
      }),
    ]),
    certificateDomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The domain name (e.g., <code>example.com</code>) for your SSL/TLS certificate.',
      }),
    ]),
    certificateAlternativeNames: Type.Optional(
      Type.Intersect([
        DomainNameListSchema,
        Type.Any({
          description:
            'An array of strings listing alternative domains and subdomains for your SSL/TLS certificate. Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in addition to the 1 primary domain). We do not support wildcards (e.g., <code>*.example.com</code>).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateLoadBalancerTlsCertificateRequest' },
)

export type CreateLoadBalancerTlsCertificateRequest = Static<
  typeof CreateLoadBalancerTlsCertificateRequestSchema
>

export const CreateRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseResult' },
)

export type CreateRelationalDatabaseResult = Static<typeof CreateRelationalDatabaseResultSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const CreateRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
    ]),
    availabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        }),
      ]),
    ),
    relationalDatabaseBlueprintId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The blueprint ID for your new database. A blueprint describes the major engine version of a database.</p> <p>You can get a list of database blueprints IDs by using the <code>get relational database blueprints</code> operation.</p>',
      }),
    ]),
    relationalDatabaseBundleId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p>',
      }),
    ]),
    masterDatabaseName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, no database is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in MySQL, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, and <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn\'t specified, a database named <code>postgres</code> is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can\'t be a word reserved by the specified database engine.</p> <p>For more information about reserved words in PostgreSQL, see the SQL Key Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      }),
    ]),
    masterUsername: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name for the master user.</p> <p> <b>MySQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for MySQL.</p> </li> <li> <p>Must be 1 to 16 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://dev.mysql.com/doc/refman/5.6/en/keywords.html">MySQL 5.6</a>, <a href="https://dev.mysql.com/doc/refman/5.7/en/keywords.html">MySQL 5.7</a>, or <a href="https://dev.mysql.com/doc/refman/8.0/en/keywords.html">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for PostgreSQL.</p> </li> <li> <p>Must be 1 to 63 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can\'t be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href="https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html">PostgreSQL 9.6</a>, <a href="https://www.postgresql.org/docs/10/sql-keywords-appendix.html">PostgreSQL 10</a>, <a href="https://www.postgresql.org/docs/11/sql-keywords-appendix.html">PostgreSQL 11</a>, and <a href="https://www.postgresql.org/docs/12/sql-keywords-appendix.html">PostgreSQL 12</a>.</p> </li> </ul>',
      }),
    ]),
    masterUserPassword: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@". It cannot contain spaces.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        }),
      ]),
    ),
    preferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created for your new database if automated backups are enabled.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. For more information about the preferred backup window time blocks for each region, see the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Working With Backups</a> guide in the Amazon Relational Database Service documentation.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    preferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur on your new database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        }),
      ]),
    ),
    publiclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseRequest' },
)

export type CreateRelationalDatabaseRequest = Static<typeof CreateRelationalDatabaseRequestSchema>

export const CreateRelationalDatabaseFromSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseFromSnapshotResult' },
)

export type CreateRelationalDatabaseFromSnapshotResult = Static<
  typeof CreateRelationalDatabaseFromSnapshotResultSchema
>

export const CreateRelationalDatabaseFromSnapshotRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
    ]),
    availabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>',
        }),
      ]),
    ),
    publiclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
      ]),
    ),
    relationalDatabaseSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the database snapshot from which to create your new database.',
        }),
      ]),
    ),
    relationalDatabaseBundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p> <p>When creating a new database from a snapshot, you cannot choose a bundle that is smaller than the bundle of the source database.</p>',
        }),
      ]),
    ),
    sourceRelationalDatabaseName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the source database.' }),
      ]),
    ),
    restoreTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The date and time to restore your database from.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the database.</p> </li> <li> <p>Cannot be specified if the <code>use latest restorable time</code> parameter is <code>true</code>.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the restore time.</p> </li> </ul>',
        }),
      ]),
    ),
    useLatestRestorableTime: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether your database is restored from the latest backup time. A value of <code>true</code> restores from the latest backup time. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>restore time</code> parameter is provided.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseFromSnapshotRequest' },
)

export type CreateRelationalDatabaseFromSnapshotRequest = Static<
  typeof CreateRelationalDatabaseFromSnapshotRequestSchema
>

export const CreateRelationalDatabaseSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseSnapshotResult' },
)

export type CreateRelationalDatabaseSnapshotResult = Static<
  typeof CreateRelationalDatabaseSnapshotResultSchema
>

export const CreateRelationalDatabaseSnapshotRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database on which to base your new snapshot.' }),
    ]),
    relationalDatabaseSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name for your new database snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateRelationalDatabaseSnapshotRequest' },
)

export type CreateRelationalDatabaseSnapshotRequest = Static<
  typeof CreateRelationalDatabaseSnapshotRequestSchema
>

export const DeleteAlarmResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAlarmResult' },
)

export type DeleteAlarmResult = Static<typeof DeleteAlarmResultSchema>

export const DeleteAlarmRequestSchema = Type.Object(
  {
    alarmName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the alarm to delete.' }),
    ]),
  },
  { ref: 'DeleteAlarmRequest' },
)

export type DeleteAlarmRequest = Static<typeof DeleteAlarmRequestSchema>

export const DeleteAutoSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteAutoSnapshotResult' },
)

export type DeleteAutoSnapshotResult = Static<typeof DeleteAutoSnapshotResultSchema>

export const AutoSnapshotDateSchema = Type.String({
  ref: 'AutoSnapshotDate',
  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
})

export type AutoSnapshotDate = Static<typeof AutoSnapshotDateSchema>

export const DeleteAutoSnapshotRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the source instance or disk from which to delete the automatic snapshot.',
      }),
    ]),
    date: Type.Intersect([
      AutoSnapshotDateSchema,
      Type.Any({
        description:
          'The date of the automatic snapshot to delete in <code>YYYY-MM-DD</code> format. Use the <code>get auto snapshots</code> operation to get the available automatic snapshots for a resource.',
      }),
    ]),
  },
  { ref: 'DeleteAutoSnapshotRequest' },
)

export type DeleteAutoSnapshotRequest = Static<typeof DeleteAutoSnapshotRequestSchema>

export const DeleteBucketResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBucketResult' },
)

export type DeleteBucketResult = Static<typeof DeleteBucketResultSchema>

export const DeleteBucketRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          '<p>The name of the bucket to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html">GetBuckets</a> action to get a list of bucket names that you can specify.</p>',
      }),
    ]),
    forceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean value that indicates whether to force delete the bucket.</p> <p>You must force delete the bucket if it has one of the following conditions:</p> <ul> <li> <p>The bucket is the origin of a distribution.</p> </li> <li> <p>The bucket has instances that were granted access to it using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.</p> </li> <li> <p>The bucket has objects.</p> </li> <li> <p>The bucket has access keys.</p> </li> </ul> <important> <p>Force deleting a bucket might impact other resources that rely on the bucket, such as instances, distributions, or software that use the issued access keys.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBucketRequest' },
)

export type DeleteBucketRequest = Static<typeof DeleteBucketRequestSchema>

export const DeleteBucketAccessKeyResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteBucketAccessKeyResult' },
)

export type DeleteBucketAccessKeyResult = Static<typeof DeleteBucketAccessKeyResultSchema>

export const DeleteBucketAccessKeyRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket that the access key belongs to.' }),
    ]),
    accessKeyId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The ID of the access key to delete.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html">GetBucketAccessKeys</a> action to get a list of access key IDs that you can specify.</p>',
      }),
    ]),
  },
  { ref: 'DeleteBucketAccessKeyRequest' },
)

export type DeleteBucketAccessKeyRequest = Static<typeof DeleteBucketAccessKeyRequestSchema>

export const DeleteCertificateResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteCertificateResult' },
)

export type DeleteCertificateResult = Static<typeof DeleteCertificateResultSchema>

export const DeleteCertificateRequestSchema = Type.Object(
  {
    certificateName: Type.Intersect([
      CertificateNameSchema,
      Type.Any({
        description:
          '<p>The name of the certificate to delete.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p>',
      }),
    ]),
  },
  { ref: 'DeleteCertificateRequest' },
)

export type DeleteCertificateRequest = Static<typeof DeleteCertificateRequestSchema>

export const DeleteContactMethodResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteContactMethodResult' },
)

export type DeleteContactMethodResult = Static<typeof DeleteContactMethodResultSchema>

export const DeleteContactMethodRequestSchema = Type.Object(
  {
    protocol: Type.Intersect([
      ContactProtocolSchema,
      Type.Any({
        description:
          '<p>The protocol that will be deleted, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <note> <p>To delete an <code>Email</code> and an <code>SMS</code> contact method if you added both, you must run separate <code>DeleteContactMethod</code> actions to delete each protocol.</p> </note>',
      }),
    ]),
  },
  { ref: 'DeleteContactMethodRequest' },
)

export type DeleteContactMethodRequest = Static<typeof DeleteContactMethodRequestSchema>

export const DeleteContainerImageResultSchema = Type.Object(
  {},
  { ref: 'DeleteContainerImageResult' },
)

export type DeleteContainerImageResult = Static<typeof DeleteContainerImageResultSchema>

export const DeleteContainerImageRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description:
          'The name of the container service for which to delete a registered container image.',
      }),
    ]),
    image: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The name of the container image to delete from the container service.</p> <p>Use the <code>GetContainerImages</code> action to get the name of the container images that are registered to a container service.</p> <note> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, <code>:container-service-1.mystaticwebsite.1</code>. Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p> </note>",
      }),
    ]),
  },
  { ref: 'DeleteContainerImageRequest' },
)

export type DeleteContainerImageRequest = Static<typeof DeleteContainerImageRequestSchema>

export const DeleteContainerServiceResultSchema = Type.Object(
  {},
  { ref: 'DeleteContainerServiceResult' },
)

export type DeleteContainerServiceResult = Static<typeof DeleteContainerServiceResultSchema>

export const DeleteContainerServiceRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({ description: 'The name of the container service to delete.' }),
    ]),
  },
  { ref: 'DeleteContainerServiceRequest' },
)

export type DeleteContainerServiceRequest = Static<typeof DeleteContainerServiceRequestSchema>

export const DeleteDiskResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDiskResult' },
)

export type DeleteDiskResult = Static<typeof DeleteDiskResultSchema>

export const DeleteDiskRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The unique name of the disk you want to delete (e.g., <code>my-disk</code>).',
      }),
    ]),
    forceDeleteAddOns: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value to indicate whether to delete all add-ons for the disk.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDiskRequest' },
)

export type DeleteDiskRequest = Static<typeof DeleteDiskRequestSchema>

export const DeleteDiskSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDiskSnapshotResult' },
)

export type DeleteDiskSnapshotResult = Static<typeof DeleteDiskSnapshotResultSchema>

export const DeleteDiskSnapshotRequestSchema = Type.Object(
  {
    diskSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the disk snapshot you want to delete (e.g., <code>my-disk-snapshot</code>).',
      }),
    ]),
  },
  { ref: 'DeleteDiskSnapshotRequest' },
)

export type DeleteDiskSnapshotRequest = Static<typeof DeleteDiskSnapshotRequestSchema>

export const DeleteDistributionResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDistributionResult' },
)

export type DeleteDistributionResult = Static<typeof DeleteDistributionResultSchema>

export const DeleteDistributionRequestSchema = Type.Object(
  {
    distributionName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the distribution to delete.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDistributionRequest' },
)

export type DeleteDistributionRequest = Static<typeof DeleteDistributionRequestSchema>

export const DeleteDomainResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDomainResult' },
)

export type DeleteDomainResult = Static<typeof DeleteDomainResultSchema>

export const DeleteDomainRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The specific domain name to delete.' }),
    ]),
  },
  { ref: 'DeleteDomainRequest' },
)

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DeleteDomainEntryResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDomainEntryResult' },
)

export type DeleteDomainEntryResult = Static<typeof DeleteDomainEntryResultSchema>

export const DeleteDomainEntryRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain entry to delete.' }),
    ]),
    domainEntry: Type.Intersect([
      DomainEntrySchema,
      Type.Any({
        description:
          'An array of key-value pairs containing information about your domain entries.',
      }),
    ]),
  },
  { ref: 'DeleteDomainEntryRequest' },
)

export type DeleteDomainEntryRequest = Static<typeof DeleteDomainEntryRequestSchema>

export const DeleteInstanceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInstanceResult' },
)

export type DeleteInstanceResult = Static<typeof DeleteInstanceResultSchema>

export const DeleteInstanceRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance to delete.' }),
    ]),
    forceDeleteAddOns: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value to indicate whether to delete all add-ons for the instance.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInstanceRequest' },
)

export type DeleteInstanceRequest = Static<typeof DeleteInstanceRequestSchema>

export const DeleteInstanceSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteInstanceSnapshotResult' },
)

export type DeleteInstanceSnapshotResult = Static<typeof DeleteInstanceSnapshotResultSchema>

export const DeleteInstanceSnapshotRequestSchema = Type.Object(
  {
    instanceSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the snapshot to delete.' }),
    ]),
  },
  { ref: 'DeleteInstanceSnapshotRequest' },
)

export type DeleteInstanceSnapshotRequest = Static<typeof DeleteInstanceSnapshotRequestSchema>

export const DeleteKeyPairResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteKeyPairResult' },
)

export type DeleteKeyPairResult = Static<typeof DeleteKeyPairResultSchema>

export const DeleteKeyPairRequestSchema = Type.Object(
  {
    keyPairName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the key pair to delete.' }),
    ]),
    expectedFingerprint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The RSA fingerprint of the Lightsail default key pair to delete.</p> <note> <p>The <code>expectedFingerprint</code> parameter is required only when specifying to delete a Lightsail default key pair.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteKeyPairRequest' },
)

export type DeleteKeyPairRequest = Static<typeof DeleteKeyPairRequestSchema>

export const DeleteKnownHostKeysResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteKnownHostKeysResult' },
)

export type DeleteKnownHostKeysResult = Static<typeof DeleteKnownHostKeysResultSchema>

export const DeleteKnownHostKeysRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the instance for which you want to reset the host key or certificate.',
      }),
    ]),
  },
  { ref: 'DeleteKnownHostKeysRequest' },
)

export type DeleteKnownHostKeysRequest = Static<typeof DeleteKnownHostKeysRequestSchema>

export const DeleteLoadBalancerResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteLoadBalancerResult' },
)

export type DeleteLoadBalancerResult = Static<typeof DeleteLoadBalancerResultSchema>

export const DeleteLoadBalancerRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the load balancer you want to delete.' }),
    ]),
  },
  { ref: 'DeleteLoadBalancerRequest' },
)

export type DeleteLoadBalancerRequest = Static<typeof DeleteLoadBalancerRequestSchema>

export const DeleteLoadBalancerTlsCertificateResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteLoadBalancerTlsCertificateResult' },
)

export type DeleteLoadBalancerTlsCertificateResult = Static<
  typeof DeleteLoadBalancerTlsCertificateResultSchema
>

export const DeleteLoadBalancerTlsCertificateRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The load balancer name.' }),
    ]),
    certificateName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The SSL/TLS certificate name.' }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, forces the deletion of an SSL/TLS certificate.</p> <p>There can be two certificates associated with a Lightsail load balancer: the primary and the backup. The <code>force</code> parameter is required when the primary SSL/TLS certificate is in use by an instance attached to the load balancer.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteLoadBalancerTlsCertificateRequest' },
)

export type DeleteLoadBalancerTlsCertificateRequest = Static<
  typeof DeleteLoadBalancerTlsCertificateRequestSchema
>

export const DeleteRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRelationalDatabaseResult' },
)

export type DeleteRelationalDatabaseResult = Static<typeof DeleteRelationalDatabaseResultSchema>

export const DeleteRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database that you are deleting.' }),
    ]),
    skipFinalSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Determines whether a final database snapshot is created before your database is deleted. If <code>true</code> is specified, no database snapshot is created. If <code>false</code> is specified, a database snapshot is created before your database is deleted.</p> <p>You must specify the <code>final relational database snapshot name</code> parameter if the <code>skip final snapshot</code> parameter is <code>false</code>.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    finalRelationalDatabaseSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the database snapshot created if <code>skip final snapshot</code> is <code>false</code>, which is the default value for that parameter.</p> <note> <p>Specifying this parameter and also specifying the <code>skip final snapshot</code> parameter to <code>true</code> results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRelationalDatabaseRequest' },
)

export type DeleteRelationalDatabaseRequest = Static<typeof DeleteRelationalDatabaseRequestSchema>

export const DeleteRelationalDatabaseSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRelationalDatabaseSnapshotResult' },
)

export type DeleteRelationalDatabaseSnapshotResult = Static<
  typeof DeleteRelationalDatabaseSnapshotResultSchema
>

export const DeleteRelationalDatabaseSnapshotRequestSchema = Type.Object(
  {
    relationalDatabaseSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database snapshot that you are deleting.' }),
    ]),
  },
  { ref: 'DeleteRelationalDatabaseSnapshotRequest' },
)

export type DeleteRelationalDatabaseSnapshotRequest = Static<
  typeof DeleteRelationalDatabaseSnapshotRequestSchema
>

export const DetachCertificateFromDistributionResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DetachCertificateFromDistributionResult' },
)

export type DetachCertificateFromDistributionResult = Static<
  typeof DetachCertificateFromDistributionResultSchema
>

export const DetachCertificateFromDistributionRequestSchema = Type.Object(
  {
    distributionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the distribution from which to detach the certificate.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
    ]),
  },
  { ref: 'DetachCertificateFromDistributionRequest' },
)

export type DetachCertificateFromDistributionRequest = Static<
  typeof DetachCertificateFromDistributionRequestSchema
>

export const DetachDiskResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DetachDiskResult' },
)

export type DetachDiskResult = Static<typeof DetachDiskResultSchema>

export const DetachDiskRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The unique name of the disk you want to detach from your instance (e.g., <code>my-disk</code>).',
      }),
    ]),
  },
  { ref: 'DetachDiskRequest' },
)

export type DetachDiskRequest = Static<typeof DetachDiskRequestSchema>

export const DetachInstancesFromLoadBalancerResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DetachInstancesFromLoadBalancerResult' },
)

export type DetachInstancesFromLoadBalancerResult = Static<
  typeof DetachInstancesFromLoadBalancerResultSchema
>

export const DetachInstancesFromLoadBalancerRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the Lightsail load balancer.' }),
    ]),
    instanceNames: Type.Intersect([
      ResourceNameListSchema,
      Type.Any({
        description:
          'An array of strings containing the names of the instances you want to detach from the load balancer.',
      }),
    ]),
  },
  { ref: 'DetachInstancesFromLoadBalancerRequest' },
)

export type DetachInstancesFromLoadBalancerRequest = Static<
  typeof DetachInstancesFromLoadBalancerRequestSchema
>

export const DetachStaticIpResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DetachStaticIpResult' },
)

export type DetachStaticIpResult = Static<typeof DetachStaticIpResultSchema>

export const DetachStaticIpRequestSchema = Type.Object(
  {
    staticIpName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the static IP to detach from the instance.' }),
    ]),
  },
  { ref: 'DetachStaticIpRequest' },
)

export type DetachStaticIpRequest = Static<typeof DetachStaticIpRequestSchema>

export const DisableAddOnResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'DisableAddOnResult' },
)

export type DisableAddOnResult = Static<typeof DisableAddOnResultSchema>

export const DisableAddOnRequestSchema = Type.Object(
  {
    addOnType: Type.Intersect([
      AddOnTypeSchema,
      Type.Any({ description: 'The add-on type to disable.' }),
    ]),
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the source resource for which to disable the add-on.' }),
    ]),
  },
  { ref: 'DisableAddOnRequest' },
)

export type DisableAddOnRequest = Static<typeof DisableAddOnRequestSchema>

export const DownloadDefaultKeyPairResultSchema = Type.Object(
  {
    publicKeyBase64: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
      ]),
    ),
    privateKeyBase64: Type.Optional(
      Type.Intersect([
        Base64Schema,
        Type.Any({ description: 'A base64-encoded RSA private key.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the default key pair was created.' }),
      ]),
    ),
  },
  { ref: 'DownloadDefaultKeyPairResult' },
)

export type DownloadDefaultKeyPairResult = Static<typeof DownloadDefaultKeyPairResultSchema>

export const DownloadDefaultKeyPairRequestSchema = Type.Object(
  {},
  { ref: 'DownloadDefaultKeyPairRequest' },
)

export type DownloadDefaultKeyPairRequest = Static<typeof DownloadDefaultKeyPairRequestSchema>

export const EnableAddOnResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'EnableAddOnResult' },
)

export type EnableAddOnResult = Static<typeof EnableAddOnResultSchema>

export const EnableAddOnRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the source resource for which to enable or modify the add-on.',
      }),
    ]),
    addOnRequest: Type.Intersect([
      AddOnRequestSchema,
      Type.Any({ description: 'An array of strings representing the add-on to enable or modify.' }),
    ]),
  },
  { ref: 'EnableAddOnRequest' },
)

export type EnableAddOnRequest = Static<typeof EnableAddOnRequestSchema>

export const ExportSnapshotResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'ExportSnapshotResult' },
)

export type ExportSnapshotResult = Static<typeof ExportSnapshotResultSchema>

export const ExportSnapshotRequestSchema = Type.Object(
  {
    sourceSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the instance or disk snapshot to be exported to Amazon EC2.',
      }),
    ]),
  },
  { ref: 'ExportSnapshotRequest' },
)

export type ExportSnapshotRequest = Static<typeof ExportSnapshotRequestSchema>

export const GetActiveNamesResultSchema = Type.Object(
  {
    activeNames: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The list of active names returned by the get active names request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetActiveNames</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetActiveNamesResult' },
)

export type GetActiveNamesResult = Static<typeof GetActiveNamesResultSchema>

export const GetActiveNamesRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetActiveNames</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetActiveNamesRequest' },
)

export type GetActiveNamesRequest = Static<typeof GetActiveNamesRequestSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)/([a-zA-Z0-9-]+)$',
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const MonitoredResourceInfoSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the resource being monitored.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the Lightsail resource being monitored.' }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>The Lightsail resource type of the resource being monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitoredResourceInfo',
    description:
      '<p>Describes resource being monitored by an alarm.</p> <p>An alarm is a way to monitor your Amazon Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  },
)

export type MonitoredResourceInfo = Static<typeof MonitoredResourceInfoSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GreaterThanOrEqualToThreshold'),
    Type.Literal('GreaterThanThreshold'),
    Type.Literal('LessThanThreshold'),
    Type.Literal('LessThanOrEqualToThreshold'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const MetricPeriodSchema = Type.Integer({ ref: 'MetricPeriod', minimum: 60, maximum: 86400 })

export type MetricPeriod = Static<typeof MetricPeriodSchema>

export const DoubleSchema = Type.Number({ ref: 'double' })

export type Double = Static<typeof DoubleSchema>

export const TreatMissingDataSchema = Type.Union(
  [
    Type.Literal('breaching'),
    Type.Literal('notBreaching'),
    Type.Literal('ignore'),
    Type.Literal('missing'),
  ],
  { ref: 'TreatMissingData' },
)

export type TreatMissingData = Static<typeof TreatMissingDataSchema>

export const MetricStatisticSchema = Type.Union(
  [
    Type.Literal('Minimum'),
    Type.Literal('Maximum'),
    Type.Literal('Sum'),
    Type.Literal('Average'),
    Type.Literal('SampleCount'),
  ],
  { ref: 'MetricStatistic' },
)

export type MetricStatistic = Static<typeof MetricStatisticSchema>

export const MetricNameSchema = Type.Union(
  [
    Type.Literal('CPUUtilization'),
    Type.Literal('NetworkIn'),
    Type.Literal('NetworkOut'),
    Type.Literal('StatusCheckFailed'),
    Type.Literal('StatusCheckFailed_Instance'),
    Type.Literal('StatusCheckFailed_System'),
    Type.Literal('ClientTLSNegotiationErrorCount'),
    Type.Literal('HealthyHostCount'),
    Type.Literal('UnhealthyHostCount'),
    Type.Literal('HTTPCode_LB_4XX_Count'),
    Type.Literal('HTTPCode_LB_5XX_Count'),
    Type.Literal('HTTPCode_Instance_2XX_Count'),
    Type.Literal('HTTPCode_Instance_3XX_Count'),
    Type.Literal('HTTPCode_Instance_4XX_Count'),
    Type.Literal('HTTPCode_Instance_5XX_Count'),
    Type.Literal('InstanceResponseTime'),
    Type.Literal('RejectedConnectionCount'),
    Type.Literal('RequestCount'),
    Type.Literal('DatabaseConnections'),
    Type.Literal('DiskQueueDepth'),
    Type.Literal('FreeStorageSpace'),
    Type.Literal('NetworkReceiveThroughput'),
    Type.Literal('NetworkTransmitThroughput'),
    Type.Literal('BurstCapacityTime'),
    Type.Literal('BurstCapacityPercentage'),
  ],
  { ref: 'MetricName' },
)

export type MetricName = Static<typeof MetricNameSchema>

export const AlarmStateSchema = Type.Union(
  [Type.Literal('OK'), Type.Literal('ALARM'), Type.Literal('INSUFFICIENT_DATA')],
  { ref: 'AlarmState' },
)

export type AlarmState = Static<typeof AlarmStateSchema>

export const MetricUnitSchema = Type.Union(
  [
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Count'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
    Type.Literal('None'),
  ],
  { ref: 'MetricUnit' },
)

export type MetricUnit = Static<typeof MetricUnitSchema>

export const ContactProtocolsListSchema = Type.Array(ContactProtocolSchema, {
  ref: 'ContactProtocolsList',
})

export type ContactProtocolsList = Static<typeof ContactProtocolsListSchema>

export const NotificationTriggerListSchema = Type.Array(AlarmStateSchema, {
  ref: 'NotificationTriggerList',
})

export type NotificationTriggerList = Static<typeof NotificationTriggerListSchema>

export const AlarmSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the alarm.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the alarm.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the alarm was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'An object that lists information about the location of the alarm.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The Lightsail resource type (e.g., <code>Alarm</code>).' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail alarm. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    monitoredResourceInfo: Type.Optional(
      Type.Intersect([
        MonitoredResourceInfoSchema,
        Type.Any({
          description:
            'An object that lists information about the resource monitored by the alarm.',
        }),
      ]),
    ),
    comparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            'The arithmetic operation used when comparing the specified statistic and threshold.',
        }),
      ]),
    ),
    evaluationPeriods: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of periods over which data is compared to the specified threshold.',
        }),
      ]),
    ),
    period: Type.Optional(
      Type.Intersect([
        MetricPeriodSchema,
        Type.Any({ description: 'The period, in seconds, over which the statistic is applied.' }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The value against which the specified statistic is compared.' }),
      ]),
    ),
    datapointsToAlarm: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of data points that must not within the specified threshold to trigger the alarm.',
        }),
      ]),
    ),
    treatMissingData: Type.Optional(
      Type.Intersect([
        TreatMissingDataSchema,
        Type.Any({
          description:
            '<p>Specifies how the alarm handles missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul>',
        }),
      ]),
    ),
    statistic: Type.Optional(
      Type.Intersect([
        MetricStatisticSchema,
        Type.Any({
          description:
            '<p>The statistic for the metric associated with the alarm.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
        }),
      ]),
    ),
    metricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the metric associated with the alarm.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        AlarmStateSchema,
        Type.Any({
          description:
            '<p>The current state of the alarm.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
        }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        MetricUnitSchema,
        Type.Any({ description: 'The unit of the metric associated with the alarm.' }),
      ]),
    ),
    contactProtocols: Type.Optional(
      Type.Intersect([
        ContactProtocolsListSchema,
        Type.Any({
          description:
            'The contact protocols for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.',
        }),
      ]),
    ),
    notificationTriggers: Type.Optional(
      Type.Intersect([
        NotificationTriggerListSchema,
        Type.Any({ description: 'The alarm states that trigger a notification.' }),
      ]),
    ),
    notificationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the alarm is enabled.' }),
      ]),
    ),
  },
  {
    ref: 'Alarm',
    description:
      '<p>Describes an alarm.</p> <p>An alarm is a way to monitor your Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  },
)

export type Alarm = Static<typeof AlarmSchema>

export const AlarmsListSchema = Type.Array(AlarmSchema, { ref: 'AlarmsList' })

export type AlarmsList = Static<typeof AlarmsListSchema>

export const GetAlarmsResultSchema = Type.Object(
  {
    alarms: Type.Optional(
      Type.Intersect([
        AlarmsListSchema,
        Type.Any({ description: 'An array of objects that describe the alarms.' }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetAlarms</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetAlarmsResult' },
)

export type GetAlarmsResult = Static<typeof GetAlarmsResultSchema>

export const GetAlarmsRequestSchema = Type.Object(
  {
    alarmName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the alarm.</p> <p>Specify an alarm name to return information about a specific alarm.</p>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetAlarms</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    monitoredResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the Lightsail resource being monitored by the alarm.</p> <p>Specify a monitored resource name to return information about all alarms for a specific resource.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetAlarmsRequest' },
)

export type GetAlarmsRequest = Static<typeof GetAlarmsRequestSchema>

export const AutoSnapshotStatusSchema = Type.Union(
  [
    Type.Literal('Success'),
    Type.Literal('Failed'),
    Type.Literal('InProgress'),
    Type.Literal('NotFound'),
  ],
  { ref: 'AutoSnapshotStatus' },
)

export type AutoSnapshotStatus = Static<typeof AutoSnapshotStatusSchema>

export const AttachedDiskSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path of the disk (e.g., <code>/dev/xvdf</code>).' }),
      ]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The size of the disk in GB.' })]),
    ),
  },
  {
    ref: 'AttachedDisk',
    description:
      'Describes a block storage disk that is attached to an instance, and is included in an automatic snapshot.',
  },
)

export type AttachedDisk = Static<typeof AttachedDiskSchema>

export const AttachedDiskListSchema = Type.Array(AttachedDiskSchema, { ref: 'AttachedDiskList' })

export type AttachedDiskList = Static<typeof AttachedDiskListSchema>

export const AutoSnapshotDetailsSchema = Type.Object(
  {
    date: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The date of the automatic snapshot in <code>YYYY-MM-DD</code> format.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the automatic snapshot was created.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AutoSnapshotStatusSchema,
        Type.Any({ description: 'The status of the automatic snapshot.' }),
      ]),
    ),
    fromAttachedDisks: Type.Optional(
      Type.Intersect([
        AttachedDiskListSchema,
        Type.Any({
          description:
            'An array of objects that describe the block storage disks attached to the instance when the automatic snapshot was created.',
        }),
      ]),
    ),
  },
  { ref: 'AutoSnapshotDetails', description: 'Describes an automatic snapshot.' },
)

export type AutoSnapshotDetails = Static<typeof AutoSnapshotDetailsSchema>

export const AutoSnapshotDetailsListSchema = Type.Array(AutoSnapshotDetailsSchema, {
  ref: 'AutoSnapshotDetailsList',
})

export type AutoSnapshotDetailsList = Static<typeof AutoSnapshotDetailsListSchema>

export const GetAutoSnapshotsResultSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the source instance or disk for the automatic snapshots.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The resource type (e.g., <code>Instance</code> or <code>Disk</code>).',
        }),
      ]),
    ),
    autoSnapshots: Type.Optional(
      Type.Intersect([
        AutoSnapshotDetailsListSchema,
        Type.Any({
          description:
            'An array of objects that describe the automatic snapshots that are available for the specified source instance or disk.',
        }),
      ]),
    ),
  },
  { ref: 'GetAutoSnapshotsResult' },
)

export type GetAutoSnapshotsResult = Static<typeof GetAutoSnapshotsResultSchema>

export const GetAutoSnapshotsRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the source instance or disk from which to get automatic snapshot information.',
      }),
    ]),
  },
  { ref: 'GetAutoSnapshotsRequest' },
)

export type GetAutoSnapshotsRequest = Static<typeof GetAutoSnapshotsRequestSchema>

export const BlueprintTypeSchema = Type.Union([Type.Literal('os'), Type.Literal('app')], {
  ref: 'BlueprintType',
})

export type BlueprintType = Static<typeof BlueprintTypeSchema>

export const InstancePlatformSchema = Type.Union(
  [Type.Literal('LINUX_UNIX'), Type.Literal('WINDOWS')],
  { ref: 'InstancePlatform' },
)

export type InstancePlatform = Static<typeof InstancePlatformSchema>

export const AppCategorySchema = Type.Literal('LfR', { ref: 'AppCategory' })

export type AppCategory = Static<typeof AppCategorySchema>

export const BlueprintSchema = Type.Object(
  {
    blueprintId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The ID for the virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>).',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
        }),
      ]),
    ),
    group: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The group name of the blueprint (e.g., <code>amazon-linux</code>).',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        BlueprintTypeSchema,
        Type.Any({
          description: 'The type of the blueprint (e.g., <code>os</code> or <code>app</code>).',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the blueprint.' }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the blueprint is active. Inactive blueprints are listed to support customers with existing instances but are not necessarily available for launch of new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.',
        }),
      ]),
    ),
    minPower: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The minimum bundle power required to run this blueprint. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500. <code>0</code> indicates that the blueprint runs on all instance sizes. ',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version number of the operating system, application, or stack (e.g., <code>2016.03.0</code>).',
        }),
      ]),
    ),
    versionCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version code.' })]),
    ),
    productUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The product URL to learn more about the image or blueprint.' }),
      ]),
    ),
    licenseUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The end-user license agreement URL for the image or blueprint.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        InstancePlatformSchema,
        Type.Any({
          description:
            'The operating system platform (either Linux/Unix-based or Windows Server-based) of the blueprint.',
        }),
      ]),
    ),
    appCategory: Type.Optional(
      Type.Intersect([
        AppCategorySchema,
        Type.Any({
          description:
            '<p>Virtual computer blueprints that are supported by Lightsail for Research.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'Blueprint', description: 'Describes a blueprint (a virtual private server image).' },
)

export type Blueprint = Static<typeof BlueprintSchema>

export const BlueprintListSchema = Type.Array(BlueprintSchema, { ref: 'BlueprintList' })

export type BlueprintList = Static<typeof BlueprintListSchema>

export const GetBlueprintsResultSchema = Type.Object(
  {
    blueprints: Type.Optional(
      Type.Intersect([
        BlueprintListSchema,
        Type.Any({
          description:
            'An array of key-value pairs that contains information about the available blueprints.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetBlueprintsResult' },
)

export type GetBlueprintsResult = Static<typeof GetBlueprintsResultSchema>

export const GetBlueprintsRequestSchema = Type.Object(
  {
    includeInactive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) blueprints in the response of your request.',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    appCategory: Type.Optional(
      Type.Intersect([
        AppCategorySchema,
        Type.Any({
          description:
            '<p>Returns a list of blueprints that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research blueprints.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'GetBlueprintsRequest' },
)

export type GetBlueprintsRequest = Static<typeof GetBlueprintsRequestSchema>

export const AccessKeyListSchema = Type.Array(AccessKeySchema, { ref: 'AccessKeyList' })

export type AccessKeyList = Static<typeof AccessKeyListSchema>

export const GetBucketAccessKeysResultSchema = Type.Object(
  {
    accessKeys: Type.Optional(
      Type.Intersect([
        AccessKeyListSchema,
        Type.Any({
          description: 'An object that describes the access keys for the specified bucket.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketAccessKeysResult' },
)

export type GetBucketAccessKeysResult = Static<typeof GetBucketAccessKeysResultSchema>

export const GetBucketAccessKeysRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket for which to return access keys.' }),
    ]),
  },
  { ref: 'GetBucketAccessKeysRequest' },
)

export type GetBucketAccessKeysRequest = Static<typeof GetBucketAccessKeysRequestSchema>

export const FloatSchema = Type.Number({ ref: 'float' })

export type Float = Static<typeof FloatSchema>

export const BucketBundleSchema = Type.Object(
  {
    bundleId: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The ID of the bundle.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The name of the bundle.' })]),
    ),
    price: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The monthly price of the bundle, in US dollars.' }),
      ]),
    ),
    storagePerMonthInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The storage size of the bundle, in GB.' }),
      ]),
    ),
    transferPerMonthInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The monthly network transfer quota of the bundle.' }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether the bundle is active. Use for a new or existing bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BucketBundle',
    description:
      '<p>Describes the specifications of a bundle that can be applied to an Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p>',
  },
)

export type BucketBundle = Static<typeof BucketBundleSchema>

export const BucketBundleListSchema = Type.Array(BucketBundleSchema, { ref: 'BucketBundleList' })

export type BucketBundleList = Static<typeof BucketBundleListSchema>

export const GetBucketBundlesResultSchema = Type.Object(
  {
    bundles: Type.Optional(
      Type.Intersect([
        BucketBundleListSchema,
        Type.Any({ description: 'An object that describes bucket bundles.' }),
      ]),
    ),
  },
  { ref: 'GetBucketBundlesResult' },
)

export type GetBucketBundlesResult = Static<typeof GetBucketBundlesResultSchema>

export const GetBucketBundlesRequestSchema = Type.Object(
  {
    includeInactive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketBundlesRequest' },
)

export type GetBucketBundlesRequest = Static<typeof GetBucketBundlesRequestSchema>

export const BucketMetricNameSchema = Type.Union(
  [Type.Literal('BucketSizeBytes'), Type.Literal('NumberOfObjects')],
  { ref: 'BucketMetricName' },
)

export type BucketMetricName = Static<typeof BucketMetricNameSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const MetricDatapointSchema = Type.Object(
  {
    average: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The average.' })]),
    ),
    maximum: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The maximum.' })]),
    ),
    minimum: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The minimum.' })]),
    ),
    sampleCount: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The sample count.' })]),
    ),
    sum: Type.Optional(Type.Intersect([DoubleSchema, Type.Any({ description: 'The sum.' })])),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp (e.g., <code>1479816991.349</code>).' }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([MetricUnitSchema, Type.Any({ description: 'The unit. ' })]),
    ),
  },
  { ref: 'MetricDatapoint', description: 'Describes the metric data point.' },
)

export type MetricDatapoint = Static<typeof MetricDatapointSchema>

export const MetricDatapointListSchema = Type.Array(MetricDatapointSchema, {
  ref: 'MetricDatapointList',
})

export type MetricDatapointList = Static<typeof MetricDatapointListSchema>

export const GetBucketMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        BucketMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned.' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetBucketMetricDataResult' },
)

export type GetBucketMetricDataResult = Static<typeof GetBucketMetricDataResultSchema>

export const MetricStatisticListSchema = Type.Array(MetricStatisticSchema, {
  ref: 'MetricStatisticList',
})

export type MetricStatisticList = Static<typeof MetricStatisticListSchema>

export const GetBucketMetricDataRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket for which to get metric data.' }),
    ]),
    metricName: Type.Intersect([
      BucketMetricNameSchema,
      Type.Any({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid bucket metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <note> <p>These bucket metrics are reported once per day.</p> </note> <ul> <li> <p> <b> <code>BucketSizeBytes</code> </b> - The amount of data in bytes stored in a bucket. This value is calculated by summing the size of all objects in the bucket (including object versions), including the size of all parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Maximum</code>.</p> <p>Unit: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NumberOfObjects</code> </b> - The total number of objects stored in a bucket. This value is calculated by counting all objects in the bucket (including object versions) and the total number of parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Average</code>.</p> <p>Unit: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
    ]),
    startTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({ description: 'The timestamp indicating the earliest data to be returned.' }),
    ]),
    endTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({ description: 'The timestamp indicating the latest data to be returned.' }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <note> <p>Bucket storage metrics are reported once per day. Therefore, you should specify a period of 86400 seconds, which is the number of seconds in a day.</p> </note>',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - The sum of all values submitted for the matching metric. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
    unit: Type.Intersect([
      MetricUnitSchema,
      Type.Any({
        description:
          '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      }),
    ]),
  },
  { ref: 'GetBucketMetricDataRequest' },
)

export type GetBucketMetricDataRequest = Static<typeof GetBucketMetricDataRequestSchema>

export const BucketListSchema = Type.Array(BucketSchema, { ref: 'BucketList' })

export type BucketList = Static<typeof BucketListSchema>

export const AccountLevelBpaSyncStatusSchema = Type.Union(
  [
    Type.Literal('InSync'),
    Type.Literal('Failed'),
    Type.Literal('NeverSynced'),
    Type.Literal('Defaulted'),
  ],
  { ref: 'AccountLevelBpaSyncStatus' },
)

export type AccountLevelBpaSyncStatus = Static<typeof AccountLevelBpaSyncStatusSchema>

export const BPAStatusMessageSchema = Type.Union(
  [
    Type.Literal('DEFAULTED_FOR_SLR_MISSING'),
    Type.Literal('SYNC_ON_HOLD'),
    Type.Literal('DEFAULTED_FOR_SLR_MISSING_ON_HOLD'),
    Type.Literal('Unknown'),
  ],
  { ref: 'BPAStatusMessage' },
)

export type BPAStatusMessage = Static<typeof BPAStatusMessageSchema>

export const AccountLevelBpaSyncSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AccountLevelBpaSyncStatusSchema,
        Type.Any({
          description:
            '<p>The status of the account-level BPA synchronization.</p> <p>The following statuses are possible:</p> <ul> <li> <p> <code>InSync</code> - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration applies to your Lightsail buckets.</p> </li> <li> <p> <code>NeverSynced</code> - Synchronization has not yet happened. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Failed</code> - Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets.</p> </li> <li> <p> <code>Defaulted</code> - Synchronization failed and account-level BPA for your Lightsail buckets is defaulted to <i>active</i>.</p> </li> </ul> <note> <p>You might need to complete further actions if the status is <code>Failed</code> or <code>Defaulted</code>. The <code>message</code> parameter provides more information for those statuses.</p> </note>',
        }),
      ]),
    ),
    lastSyncedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp of when the account-level BPA configuration was last synchronized. This value is null when the account-level BPA configuration has not been synchronized.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        BPAStatusMessageSchema,
        Type.Any({
          description:
            '<p>A message that provides a reason for a <code>Failed</code> or <code>Defaulted</code> synchronization status.</p> <p>The following messages are possible:</p> <ul> <li> <p> <code>SYNC_ON_HOLD</code> - The synchronization has not yet happened. This status message occurs immediately after you create your first Lightsail bucket. This status message should change after the first synchronization happens, approximately 1 hour after the first bucket is created.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. The account-level BPA configuration for your Lightsail buckets is defaulted to <i>active</i> until the synchronization can occur. This means that all your buckets are private and not publicly accessible. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>DEFAULTED_FOR_SLR_MISSING_ON_HOLD</code> - The synchronization failed because the required service-linked role is missing from your Amazon Web Services account. Account-level BPA is not yet configured for your Lightsail buckets. Therefore, only the bucket access permissions and individual object access permissions apply to your Lightsail buckets. For more information about how to create the required service-linked role to allow synchronization, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-using-service-linked-roles">Using Service-Linked Roles for Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </li> <li> <p> <code>Unknown</code> - The reason that synchronization failed is unknown. Contact Amazon Web Services Support for more information.</p> </li> </ul>',
        }),
      ]),
    ),
    bpaImpactsLightsail: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether account-level block public access is affecting your Lightsail buckets.',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountLevelBpaSync',
    description:
      '<p>Describes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access (BPA) feature for your Lightsail buckets.</p> <p>The account-level BPA feature of Amazon S3 provides centralized controls to limit public access to all Amazon S3 buckets in an account. BPA can make all Amazon S3 buckets in an Amazon Web Services account private regardless of the individual bucket and object permissions that are configured. Lightsail buckets take into account the Amazon S3 account-level BPA configuration when allowing or denying public access. To do this, Lightsail periodically fetches the account-level BPA configuration from Amazon S3. When the account-level BPA status is <code>InSync</code>, the Amazon S3 account-level BPA configuration is synchronized and it applies to your Lightsail buckets. For more information about Amazon Simple Storage Service account-level BPA and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type AccountLevelBpaSync = Static<typeof AccountLevelBpaSyncSchema>

export const GetBucketsResultSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Intersect([
        BucketListSchema,
        Type.Any({ description: 'An array of objects that describe buckets.' }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBuckets</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
    accountLevelBpaSync: Type.Optional(
      Type.Intersect([
        AccountLevelBpaSyncSchema,
        Type.Any({
          description:
            '<p>An object that describes the synchronization status of the Amazon S3 account-level block public access feature for your Lightsail buckets.</p> <p>For more information about this feature and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketsResult' },
)

export type GetBucketsResult = Static<typeof GetBucketsResultSchema>

export const GetBucketsRequestSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            '<p>The name of the bucket for which to return information.</p> <p>When omitted, the response includes all of your buckets in the Amazon Web Services Region where the request is made.</p>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBuckets</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    includeConnectedResources: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include Lightsail instances that were given access to the bucket using the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html">SetResourceAccessForBucket</a> action.',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketsRequest' },
)

export type GetBucketsRequest = Static<typeof GetBucketsRequestSchema>

export const InstancePlatformListSchema = Type.Array(InstancePlatformSchema, {
  ref: 'InstancePlatformList',
})

export type InstancePlatformList = Static<typeof InstancePlatformListSchema>

export const AppCategoryListSchema = Type.Array(AppCategorySchema, { ref: 'AppCategoryList' })

export type AppCategoryList = Static<typeof AppCategoryListSchema>

export const BundleSchema = Type.Object(
  {
    price: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The price in US dollars (e.g., <code>5.0</code>) of the bundle.',
        }),
      ]),
    ),
    cpuCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of vCPUs included in the bundle (e.g., <code>2</code>).',
        }),
      ]),
    ),
    diskSizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the SSD (e.g., <code>30</code>).' }),
      ]),
    ),
    bundleId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The bundle ID (e.g., <code>micro_1_0</code>).' }),
      ]),
    ),
    instanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon EC2 instance type (e.g., <code>t2.micro</code>).' }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value indicating whether the bundle is active.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A friendly name for the bundle (e.g., <code>Micro</code>).' }),
      ]),
    ),
    power: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "A numeric value that represents the power of the bundle (e.g., <code>500</code>). You can use the bundle's power value in conjunction with a blueprint's minimum power value to determine whether the blueprint will run on the bundle. For example, you need a bundle with a power value of 500 or more to create an instance that uses a blueprint with a minimum power value of 500.",
        }),
      ]),
    ),
    ramSizeInGb: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The amount of RAM in GB (e.g., <code>2.0</code>).' }),
      ]),
    ),
    transferPerMonthInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The data transfer rate per month in GB (e.g., <code>2000</code>).',
        }),
      ]),
    ),
    supportedPlatforms: Type.Optional(
      Type.Intersect([
        InstancePlatformListSchema,
        Type.Any({
          description:
            'The operating system platform (Linux/Unix-based or Windows Server-based) that the bundle supports. You can only launch a <code>WINDOWS</code> bundle on a blueprint that supports the <code>WINDOWS</code> platform. <code>LINUX_UNIX</code> blueprints require a <code>LINUX_UNIX</code> bundle.',
        }),
      ]),
    ),
    supportedAppCategories: Type.Optional(
      Type.Intersect([
        AppCategoryListSchema,
        Type.Any({
          description:
            '<p>Virtual computer blueprints that are supported by a Lightsail for Research bundle.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'Bundle',
    description:
      'Describes a bundle, which is a set of specs describing your virtual private server (or <i>instance</i>).',
  },
)

export type Bundle = Static<typeof BundleSchema>

export const BundleListSchema = Type.Array(BundleSchema, { ref: 'BundleList' })

export type BundleList = Static<typeof BundleListSchema>

export const GetBundlesResultSchema = Type.Object(
  {
    bundles: Type.Optional(
      Type.Intersect([
        BundleListSchema,
        Type.Any({
          description:
            'An array of key-value pairs that contains information about the available bundles.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetBundlesResult' },
)

export type GetBundlesResult = Static<typeof GetBundlesResultSchema>

export const GetBundlesRequestSchema = Type.Object(
  {
    includeInactive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    appCategory: Type.Optional(
      Type.Intersect([
        AppCategorySchema,
        Type.Any({
          description:
            '<p>Returns a list of bundles that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research bundles.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'GetBundlesRequest' },
)

export type GetBundlesRequest = Static<typeof GetBundlesRequestSchema>

export const CertificateSummaryListSchema = Type.Array(CertificateSummarySchema, {
  ref: 'CertificateSummaryList',
})

export type CertificateSummaryList = Static<typeof CertificateSummaryListSchema>

export const GetCertificatesResultSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Intersect([
        CertificateSummaryListSchema,
        Type.Any({ description: 'An object that describes certificates.' }),
      ]),
    ),
  },
  { ref: 'GetCertificatesResult' },
)

export type GetCertificatesResult = Static<typeof GetCertificatesResultSchema>

export const CertificateStatusListSchema = Type.Array(CertificateStatusSchema, {
  ref: 'CertificateStatusList',
})

export type CertificateStatusList = Static<typeof CertificateStatusListSchema>

export const IncludeCertificateDetailsSchema = Type.Boolean({ ref: 'IncludeCertificateDetails' })

export type IncludeCertificateDetails = Static<typeof IncludeCertificateDetailsSchema>

export const GetCertificatesRequestSchema = Type.Object(
  {
    certificateStatuses: Type.Optional(
      Type.Intersect([
        CertificateStatusListSchema,
        Type.Any({
          description:
            '<p>The status of the certificates for which to return information.</p> <p>For example, specify <code>ISSUED</code> to return only certificates with an <code>ISSUED</code> status.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made, regardless of their current status.</p>',
        }),
      ]),
    ),
    includeCertificateDetails: Type.Optional(
      Type.Intersect([
        IncludeCertificateDetailsSchema,
        Type.Any({
          description:
            '<p>Indicates whether to include detailed information about the certificates in the response.</p> <p>When omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain names, and tags.</p>',
        }),
      ]),
    ),
    certificateName: Type.Optional(
      Type.Intersect([
        CertificateNameSchema,
        Type.Any({
          description:
            '<p>The name for the certificate for which to return information.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetCertificatesRequest' },
)

export type GetCertificatesRequest = Static<typeof GetCertificatesRequestSchema>

export const RecordStateSchema = Type.Union(
  [Type.Literal('Started'), Type.Literal('Succeeded'), Type.Literal('Failed')],
  { ref: 'RecordState' },
)

export type RecordState = Static<typeof RecordStateSchema>

export const CloudFormationStackRecordSourceTypeSchema = Type.Literal('ExportSnapshotRecord', {
  ref: 'CloudFormationStackRecordSourceType',
})

export type CloudFormationStackRecordSourceType = Static<
  typeof CloudFormationStackRecordSourceTypeSchema
>

export const CloudFormationStackRecordSourceInfoSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        CloudFormationStackRecordSourceTypeSchema,
        Type.Any({
          description: 'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The name of the record.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the export snapshot record.' }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationStackRecordSourceInfo',
    description:
      'Describes the source of a CloudFormation stack record (i.e., the export snapshot record).',
  },
)

export type CloudFormationStackRecordSourceInfo = Static<
  typeof CloudFormationStackRecordSourceInfoSchema
>

export const CloudFormationStackRecordSourceInfoListSchema = Type.Array(
  CloudFormationStackRecordSourceInfoSchema,
  { ref: 'CloudFormationStackRecordSourceInfoList' },
)

export type CloudFormationStackRecordSourceInfoList = Static<
  typeof CloudFormationStackRecordSourceInfoListSchema
>

export const DestinationInfoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the resource created at the destination.' }),
      ]),
    ),
    service: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The destination service of the record.' }),
      ]),
    ),
  },
  { ref: 'DestinationInfo', description: 'Describes the destination of a record.' },
)

export type DestinationInfo = Static<typeof DestinationInfoSchema>

export const CloudFormationStackRecordSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the CloudFormation stack record. It starts with <code>CloudFormationStackRecord</code> followed by a GUID.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the CloudFormation stack record.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when the CloudFormation stack record was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'A list of objects describing the Availability Zone and Amazon Web Services Region of the CloudFormation stack record.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The Lightsail resource type (e.g., <code>CloudFormationStackRecord</code>).',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        RecordStateSchema,
        Type.Any({ description: 'The current state of the CloudFormation stack record.' }),
      ]),
    ),
    sourceInfo: Type.Optional(
      Type.Intersect([
        CloudFormationStackRecordSourceInfoListSchema,
        Type.Any({
          description:
            'A list of objects describing the source of the CloudFormation stack record.',
        }),
      ]),
    ),
    destinationInfo: Type.Optional(
      Type.Intersect([
        DestinationInfoSchema,
        Type.Any({
          description:
            'A list of objects describing the destination service, which is AWS CloudFormation, and the Amazon Resource Name (ARN) of the AWS CloudFormation stack.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudFormationStackRecord',
    description:
      '<p>Describes a CloudFormation stack record created as a result of the <code>create cloud formation stack</code> action.</p> <p>A CloudFormation stack record provides information about the AWS CloudFormation stack used to create a new Amazon Elastic Compute Cloud instance from an exported Lightsail instance snapshot.</p>',
  },
)

export type CloudFormationStackRecord = Static<typeof CloudFormationStackRecordSchema>

export const CloudFormationStackRecordListSchema = Type.Array(CloudFormationStackRecordSchema, {
  ref: 'CloudFormationStackRecordList',
})

export type CloudFormationStackRecordList = Static<typeof CloudFormationStackRecordListSchema>

export const GetCloudFormationStackRecordsResultSchema = Type.Object(
  {
    cloudFormationStackRecords: Type.Optional(
      Type.Intersect([
        CloudFormationStackRecordListSchema,
        Type.Any({ description: 'A list of objects describing the CloudFormation stack records.' }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetCloudFormationStackRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetCloudFormationStackRecordsResult' },
)

export type GetCloudFormationStackRecordsResult = Static<
  typeof GetCloudFormationStackRecordsResultSchema
>

export const GetCloudFormationStackRecordsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetClouFormationStackRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetCloudFormationStackRecordsRequest' },
)

export type GetCloudFormationStackRecordsRequest = Static<
  typeof GetCloudFormationStackRecordsRequestSchema
>

export const ContactMethodStatusSchema = Type.Union(
  [Type.Literal('PendingVerification'), Type.Literal('Valid'), Type.Literal('Invalid')],
  { ref: 'ContactMethodStatus' },
)

export type ContactMethodStatus = Static<typeof ContactMethodStatusSchema>

export const ContactMethodSchema = Type.Object(
  {
    contactEndpoint: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The destination of the contact method, such as an email address or a mobile phone number.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ContactMethodStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the contact method.</p> <p>A contact method has the following possible status:</p> <ul> <li> <p> <code>PendingVerification</code> - The contact method has not yet been verified, and the verification has not yet expired.</p> </li> <li> <p> <code>Valid</code> - The contact method has been verified.</p> </li> <li> <p> <code>InValid</code> - An attempt was made to verify the contact method, but the verification has expired.</p> </li> </ul>',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        ContactProtocolSchema,
        Type.Any({
          description: 'The protocol of the contact method, such as email or SMS (text messaging).',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the contact method.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the contact method.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the contact method was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'An object that describes the location of the contact method, such as the Amazon Web Services Region and Availability Zone.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The Lightsail resource type (e.g., <code>ContactMethod</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail contact method. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContactMethod',
    description:
      '<p>Describes a contact method.</p> <p>A contact method is a way to send you notifications. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
  },
)

export type ContactMethod = Static<typeof ContactMethodSchema>

export const ContactMethodsListSchema = Type.Array(ContactMethodSchema, {
  ref: 'ContactMethodsList',
})

export type ContactMethodsList = Static<typeof ContactMethodsListSchema>

export const GetContactMethodsResultSchema = Type.Object(
  {
    contactMethods: Type.Optional(
      Type.Intersect([
        ContactMethodsListSchema,
        Type.Any({ description: 'An array of objects that describe the contact methods.' }),
      ]),
    ),
  },
  { ref: 'GetContactMethodsResult' },
)

export type GetContactMethodsResult = Static<typeof GetContactMethodsResultSchema>

export const GetContactMethodsRequestSchema = Type.Object(
  {
    protocols: Type.Optional(
      Type.Intersect([
        ContactProtocolsListSchema,
        Type.Any({
          description:
            '<p>The protocols used to send notifications, such as <code>Email</code>, or <code>SMS</code> (text messaging).</p> <p>Specify a protocol in your request to return information about a specific contact method protocol.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetContactMethodsRequest' },
)

export type GetContactMethodsRequest = Static<typeof GetContactMethodsRequestSchema>

export const ContainerServiceMetadataEntrySchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ContainerServiceMetadataEntry',
})

export type ContainerServiceMetadataEntry = Static<typeof ContainerServiceMetadataEntrySchema>

export const ContainerServiceMetadataEntryListSchema = Type.Array(
  ContainerServiceMetadataEntrySchema,
  { ref: 'ContainerServiceMetadataEntryList' },
)

export type ContainerServiceMetadataEntryList = Static<
  typeof ContainerServiceMetadataEntryListSchema
>

export const GetContainerAPIMetadataResultSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Intersect([
        ContainerServiceMetadataEntryListSchema,
        Type.Any({
          description:
            'Metadata about Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerAPIMetadataResult' },
)

export type GetContainerAPIMetadataResult = Static<typeof GetContainerAPIMetadataResultSchema>

export const GetContainerAPIMetadataRequestSchema = Type.Object(
  {},
  { ref: 'GetContainerAPIMetadataRequest' },
)

export type GetContainerAPIMetadataRequest = Static<typeof GetContainerAPIMetadataRequestSchema>

export const ContainerImageSchema = Type.Object(
  {
    image: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the container image.' })]),
    ),
    digest: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The digest of the container image.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the container image was created.' }),
      ]),
    ),
  },
  {
    ref: 'ContainerImage',
    description:
      'Describes a container image that is registered to an Amazon Lightsail container service.',
  },
)

export type ContainerImage = Static<typeof ContainerImageSchema>

export const ContainerImageListSchema = Type.Array(ContainerImageSchema, {
  ref: 'ContainerImageList',
})

export type ContainerImageList = Static<typeof ContainerImageListSchema>

export const GetContainerImagesResultSchema = Type.Object(
  {
    containerImages: Type.Optional(
      Type.Intersect([
        ContainerImageListSchema,
        Type.Any({
          description:
            'An array of objects that describe container images that are registered to the container service.',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerImagesResult' },
)

export type GetContainerImagesResult = Static<typeof GetContainerImagesResultSchema>

export const GetContainerImagesRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description:
          'The name of the container service for which to return registered container images.',
      }),
    ]),
  },
  { ref: 'GetContainerImagesRequest' },
)

export type GetContainerImagesRequest = Static<typeof GetContainerImagesRequestSchema>

export const ContainerServiceLogEventSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description: 'The timestamp when the container service log event was created.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message of the container service log event.' }),
      ]),
    ),
  },
  {
    ref: 'ContainerServiceLogEvent',
    description:
      'Describes the log events of a container of an Amazon Lightsail container service.',
  },
)

export type ContainerServiceLogEvent = Static<typeof ContainerServiceLogEventSchema>

export const ContainerServiceLogEventListSchema = Type.Array(ContainerServiceLogEventSchema, {
  ref: 'ContainerServiceLogEventList',
})

export type ContainerServiceLogEventList = Static<typeof ContainerServiceLogEventListSchema>

export const GetContainerLogResultSchema = Type.Object(
  {
    logEvents: Type.Optional(
      Type.Intersect([
        ContainerServiceLogEventListSchema,
        Type.Any({
          description: 'An array of objects that describe the log events of a container.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetContainerLog</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerLogResult' },
)

export type GetContainerLogResult = Static<typeof GetContainerLogResultSchema>

export const GetContainerLogRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description: 'The name of the container service for which to get a container log.',
      }),
    ]),
    containerName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the container that is either running or previously ran on the container service for which to return a log.',
      }),
    ]),
    startTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The start of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The end of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
        }),
      ]),
    ),
    filterPattern: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The pattern to use to filter the returned log events to a specific term.</p> <p>The following are a few examples of filter patterns that you can specify:</p> <ul> <li> <p>To return all log events, specify a filter pattern of <code>""</code>.</p> </li> <li> <p>To exclude log events that contain the <code>ERROR</code> term, and return all other log events, specify a filter pattern of <code>"-ERROR"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> term, specify a filter pattern of <code>"ERROR"</code>.</p> </li> <li> <p>To return log events that contain both the <code>ERROR</code> and <code>Exception</code> terms, specify a filter pattern of <code>"ERROR Exception"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> <i>or</i> the <code>Exception</code> term, specify a filter pattern of <code>"?ERROR ?Exception"</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetContainerLog</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerLogRequest' },
)

export type GetContainerLogRequest = Static<typeof GetContainerLogRequestSchema>

export const ContainerServiceDeploymentListSchema = Type.Array(ContainerServiceDeploymentSchema, {
  ref: 'ContainerServiceDeploymentList',
})

export type ContainerServiceDeploymentList = Static<typeof ContainerServiceDeploymentListSchema>

export const GetContainerServiceDeploymentsResultSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Intersect([
        ContainerServiceDeploymentListSchema,
        Type.Any({
          description: 'An array of objects that describe deployments for a container service.',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerServiceDeploymentsResult' },
)

export type GetContainerServiceDeploymentsResult = Static<
  typeof GetContainerServiceDeploymentsResultSchema
>

export const GetContainerServiceDeploymentsRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description: 'The name of the container service for which to return deployments.',
      }),
    ]),
  },
  { ref: 'GetContainerServiceDeploymentsRequest' },
)

export type GetContainerServiceDeploymentsRequest = Static<
  typeof GetContainerServiceDeploymentsRequestSchema
>

export const ContainerServiceMetricNameSchema = Type.Union(
  [Type.Literal('CPUUtilization'), Type.Literal('MemoryUtilization')],
  { ref: 'ContainerServiceMetricName' },
)

export type ContainerServiceMetricName = Static<typeof ContainerServiceMetricNameSchema>

export const GetContainerServiceMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        ContainerServiceMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned. ' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetContainerServiceMetricDataResult' },
)

export type GetContainerServiceMetricDataResult = Static<
  typeof GetContainerServiceMetricDataResultSchema
>

export const GetContainerServiceMetricDataRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({ description: 'The name of the container service for which to get metric data.' }),
    ]),
    metricName: Type.Intersect([
      ContainerServiceMetricNameSchema,
      Type.Any({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid container service metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <ul> <li> <p> <code>CPUUtilization</code> - The average percentage of compute units that are currently in use across all nodes of the container service. This metric identifies the processing power required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> <li> <p> <code>MemoryUtilization</code> - The average percentage of available memory that is currently in use across all nodes of the container service. This metric identifies the memory required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> </ul>',
      }),
    ]),
    startTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({ description: 'The start time of the time period.' }),
    ]),
    endTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({ description: 'The end time of the time period.' }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>All container service metric data is available in 5-minute (300 seconds) granularity.</p>',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetContainerServiceMetricDataRequest' },
)

export type GetContainerServiceMetricDataRequest = Static<
  typeof GetContainerServiceMetricDataRequestSchema
>

export const ContainerServicePowerSchema = Type.Object(
  {
    powerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the power (e.g., <code>nano-1</code>).' }),
      ]),
    ),
    price: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The monthly price of the power in USD.' }),
      ]),
    ),
    cpuCount: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The number of vCPUs included in the power.' }),
      ]),
    ),
    ramSizeInGb: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The amount of RAM (in GB) of the power.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The friendly name of the power (e.g., <code>nano</code>).' }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the power is active and can be specified for container services.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContainerServicePower',
    description:
      '<p>Describes the powers that can be specified for an Amazon Lightsail container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
  },
)

export type ContainerServicePower = Static<typeof ContainerServicePowerSchema>

export const ContainerServicePowerListSchema = Type.Array(ContainerServicePowerSchema, {
  ref: 'ContainerServicePowerList',
})

export type ContainerServicePowerList = Static<typeof ContainerServicePowerListSchema>

export const GetContainerServicePowersResultSchema = Type.Object(
  {
    powers: Type.Optional(
      Type.Intersect([
        ContainerServicePowerListSchema,
        Type.Any({
          description:
            'An array of objects that describe the powers that can be specified for a container service.',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerServicePowersResult' },
)

export type GetContainerServicePowersResult = Static<typeof GetContainerServicePowersResultSchema>

export const GetContainerServicePowersRequestSchema = Type.Object(
  {},
  { ref: 'GetContainerServicePowersRequest' },
)

export type GetContainerServicePowersRequest = Static<typeof GetContainerServicePowersRequestSchema>

export const ContainerServiceListSchema = Type.Array(ContainerServiceSchema, {
  ref: 'ContainerServiceList',
})

export type ContainerServiceList = Static<typeof ContainerServiceListSchema>

export const ContainerServicesListResultSchema = Type.Object(
  {
    containerServices: Type.Optional(
      Type.Intersect([
        ContainerServiceListSchema,
        Type.Any({
          description: 'An array of objects that describe one or more container services.',
        }),
      ]),
    ),
  },
  { ref: 'ContainerServicesListResult' },
)

export type ContainerServicesListResult = Static<typeof ContainerServicesListResultSchema>

export const GetContainerServicesRequestSchema = Type.Object(
  {
    serviceName: Type.Optional(
      Type.Intersect([
        ContainerServiceNameSchema,
        Type.Any({
          description:
            '<p>The name of the container service for which to return information.</p> <p>When omitted, the response includes all of your container services in the Amazon Web Services Region where the request is made.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetContainerServicesRequest' },
)

export type GetContainerServicesRequest = Static<typeof GetContainerServicesRequestSchema>

export const PricingUnitSchema = Type.Union(
  [
    Type.Literal('GB'),
    Type.Literal('Hrs'),
    Type.Literal('GB-Mo'),
    Type.Literal('Bundles'),
    Type.Literal('Queries'),
  ],
  { ref: 'PricingUnit' },
)

export type PricingUnit = Static<typeof PricingUnitSchema>

export const CurrencySchema = Type.Literal('USD', { ref: 'Currency' })

export type Currency = Static<typeof CurrencySchema>

export const TimePeriodSchema = Type.Object(
  {
    start: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Lightsail for Research retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
        }),
      ]),
    ),
    end: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Lightsail for Research retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TimePeriod',
    description:
      'Sets the start date and end date for retrieving a cost estimate. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
  },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const EstimateByTimeSchema = Type.Object(
  {
    usageCost: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: "The amount of cost or usage that's measured for the cost estimate.",
        }),
      ]),
    ),
    pricingUnit: Type.Optional(
      Type.Intersect([
        PricingUnitSchema,
        Type.Any({ description: "The unit of measurement that's used for the cost estimate." }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The number of pricing units used to calculate the total number of hours. For example, 1 unit equals 1 hour.',
        }),
      ]),
    ),
    currency: Type.Optional(
      Type.Intersect([
        CurrencySchema,
        Type.Any({ description: 'The currency of the estimate in USD.' }),
      ]),
    ),
    timePeriod: Type.Optional(
      Type.Intersect([
        TimePeriodSchema,
        Type.Any({
          description:
            'The period of time, in days, that an estimate covers. The period has a start date and an end date. The start date must come before the end date.',
        }),
      ]),
    ),
  },
  { ref: 'EstimateByTime', description: "An estimate that's associated with a time period. " },
)

export type EstimateByTime = Static<typeof EstimateByTimeSchema>

export const EstimatesByTimeSchema = Type.Array(EstimateByTimeSchema, { ref: 'EstimatesByTime' })

export type EstimatesByTime = Static<typeof EstimatesByTimeSchema>

export const CostEstimateSchema = Type.Object(
  {
    usageType: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The types of usage that are included in the estimate, such as costs, usage, or data transfer.',
        }),
      ]),
    ),
    resultsByTime: Type.Optional(
      Type.Intersect([
        EstimatesByTimeSchema,
        Type.Any({ description: "The cost estimate result that's associated with a time period." }),
      ]),
    ),
  },
  {
    ref: 'CostEstimate',
    description:
      'Describes the estimated cost for resources in your Lightsail for Research account.',
  },
)

export type CostEstimate = Static<typeof CostEstimateSchema>

export const CostEstimatesSchema = Type.Array(CostEstimateSchema, { ref: 'CostEstimates' })

export type CostEstimates = Static<typeof CostEstimatesSchema>

export const ResourceBudgetEstimateSchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The resource name.' })]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of resource the budget will track.' }),
      ]),
    ),
    costEstimates: Type.Optional(
      Type.Intersect([
        CostEstimatesSchema,
        Type.Any({ description: 'The cost estimate for the specified budget.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([IsoDateSchema, Type.Any({ description: 'The estimate start time.' })]),
    ),
    endTime: Type.Optional(
      Type.Intersect([IsoDateSchema, Type.Any({ description: 'The estimate end time.' })]),
    ),
  },
  {
    ref: 'ResourceBudgetEstimate',
    description: 'Describes the estimated cost or usage that a budget tracks.',
  },
)

export type ResourceBudgetEstimate = Static<typeof ResourceBudgetEstimateSchema>

export const ResourcesBudgetEstimateSchema = Type.Array(ResourceBudgetEstimateSchema, {
  ref: 'ResourcesBudgetEstimate',
})

export type ResourcesBudgetEstimate = Static<typeof ResourcesBudgetEstimateSchema>

export const GetCostEstimateResultSchema = Type.Object(
  {
    resourcesBudgetEstimate: Type.Optional(
      Type.Intersect([
        ResourcesBudgetEstimateSchema,
        Type.Any({ description: "Returns the estimate's forecasted cost or usage." }),
      ]),
    ),
  },
  { ref: 'GetCostEstimateResult' },
)

export type GetCostEstimateResult = Static<typeof GetCostEstimateResultSchema>

export const GetCostEstimateRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The resource name.' }),
    ]),
    startTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({
        description:
          '<p>The cost estimate start time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
    ]),
    endTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({
        description:
          '<p>The cost estimate end time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
    ]),
  },
  { ref: 'GetCostEstimateRequest' },
)

export type GetCostEstimateRequest = Static<typeof GetCostEstimateRequestSchema>

export const AddOnSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the add-on.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The status of the add-on.' })]),
    ),
    snapshotTimeOfDay: Type.Optional(
      Type.Intersect([
        TimeOfDaySchema,
        Type.Any({
          description:
            '<p>The daily time when an automatic snapshot is created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
        }),
      ]),
    ),
    nextSnapshotTimeOfDay: Type.Optional(
      Type.Intersect([
        TimeOfDaySchema,
        Type.Any({
          description:
            '<p>The next daily time an automatic snapshot will be created.</p> <p>The time shown is in <code>HH:00</code> format, and in Coordinated Universal Time (UTC).</p> <p>The snapshot is automatically created between the time shown and up to 45 minutes after.</p>',
        }),
      ]),
    ),
    threshold: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The trigger threshold of the action.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
    duration: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The amount of idle time in minutes after which your virtual computer will automatically stop.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'AddOn',
    description: 'Describes an add-on that is enabled for an Amazon Lightsail resource.',
  },
)

export type AddOn = Static<typeof AddOnSchema>

export const AddOnListSchema = Type.Array(AddOnSchema, { ref: 'AddOnList' })

export type AddOnList = Static<typeof AddOnListSchema>

export const DiskStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('error'),
    Type.Literal('available'),
    Type.Literal('in-use'),
    Type.Literal('unknown'),
  ],
  { ref: 'DiskState' },
)

export type DiskState = Static<typeof DiskStateSchema>

export const AutoMountStatusSchema = Type.Union(
  [
    Type.Literal('Failed'),
    Type.Literal('Pending'),
    Type.Literal('Mounted'),
    Type.Literal('NotMounted'),
  ],
  { ref: 'AutoMountStatus' },
)

export type AutoMountStatus = Static<typeof AutoMountStatusSchema>

export const DiskSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The unique name of the disk.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the disk.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when the disk was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The AWS Region and Availability Zone where the disk is located.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The Lightsail resource type (e.g., <code>Disk</code>).' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnListSchema,
        Type.Any({
          description: 'An array of objects representing the add-ons enabled on the disk.',
        }),
      ]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The size of the disk in GB.' })]),
    ),
    isSystemDisk: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
        }),
      ]),
    ),
    iops: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The input/output operations per second (IOPS) of the disk.' }),
      ]),
    ),
    path: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The disk path.' })]),
    ),
    state: Type.Optional(
      Type.Intersect([
        DiskStateSchema,
        Type.Any({ description: 'Describes the status of the disk.' }),
      ]),
    ),
    attachedTo: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The resources to which the disk is attached.' }),
      ]),
    ),
    isAttached: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value indicating whether the disk is attached.' }),
      ]),
    ),
    attachmentState: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>(Deprecated) The attachment state of the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter returned <code>attached</code> for system disks in the API response. It is now deprecated, but still included in the response. Use <code>isAttached</code> instead.</p> </note>',
          deprecated: true,
        }),
      ]),
    ),
    gbInUse: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>(Deprecated) The number of GB in use by the disk.</p> <note> <p>In releases prior to November 14, 2017, this parameter was not included in the API response. It is now deprecated.</p> </note>',
          deprecated: true,
        }),
      ]),
    ),
    autoMountStatus: Type.Optional(
      Type.Intersect([
        AutoMountStatusSchema,
        Type.Any({
          description:
            '<p>The status of automatically mounting a storage disk to a virtual computer.</p> <important> <p>This parameter only applies to Lightsail for Research resources.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'Disk', description: 'Describes a block storage disk.' },
)

export type Disk = Static<typeof DiskSchema>

export const GetDiskResultSchema = Type.Object(
  {
    disk: Type.Optional(
      Type.Intersect([
        DiskSchema,
        Type.Any({ description: 'An object containing information about the disk.' }),
      ]),
    ),
  },
  { ref: 'GetDiskResult' },
)

export type GetDiskResult = Static<typeof GetDiskResultSchema>

export const GetDiskRequestSchema = Type.Object(
  {
    diskName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the disk (e.g., <code>my-disk</code>).' }),
    ]),
  },
  { ref: 'GetDiskRequest' },
)

export type GetDiskRequest = Static<typeof GetDiskRequestSchema>

export const DiskSnapshotStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('completed'),
    Type.Literal('error'),
    Type.Literal('unknown'),
  ],
  { ref: 'DiskSnapshotState' },
)

export type DiskSnapshotState = Static<typeof DiskSnapshotStateSchema>

export const DiskSnapshotSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the disk snapshot.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when the disk snapshot was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The AWS Region and Availability Zone where the disk snapshot was created.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The Lightsail resource type (e.g., <code>DiskSnapshot</code>).' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The size of the disk in GB.' })]),
    ),
    state: Type.Optional(
      Type.Intersect([
        DiskSnapshotStateSchema,
        Type.Any({ description: 'The status of the disk snapshot operation.' }),
      ]),
    ),
    progress: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The progress of the snapshot.' })]),
    ),
    fromDiskName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The unique name of the source disk from which the disk snapshot was created.',
        }),
      ]),
    ),
    fromDiskArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source disk from which the disk snapshot was created.',
        }),
      ]),
    ),
    fromInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The unique name of the source instance from which the disk (system volume) snapshot was created.',
        }),
      ]),
    ),
    fromInstanceArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source instance from which the disk (system volume) snapshot was created.',
        }),
      ]),
    ),
    isFromAutoSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
        }),
      ]),
    ),
  },
  { ref: 'DiskSnapshot', description: 'Describes a block storage disk snapshot.' },
)

export type DiskSnapshot = Static<typeof DiskSnapshotSchema>

export const GetDiskSnapshotResultSchema = Type.Object(
  {
    diskSnapshot: Type.Optional(
      Type.Intersect([
        DiskSnapshotSchema,
        Type.Any({ description: 'An object containing information about the disk snapshot.' }),
      ]),
    ),
  },
  { ref: 'GetDiskSnapshotResult' },
)

export type GetDiskSnapshotResult = Static<typeof GetDiskSnapshotResultSchema>

export const GetDiskSnapshotRequestSchema = Type.Object(
  {
    diskSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).',
      }),
    ]),
  },
  { ref: 'GetDiskSnapshotRequest' },
)

export type GetDiskSnapshotRequest = Static<typeof GetDiskSnapshotRequestSchema>

export const DiskSnapshotListSchema = Type.Array(DiskSnapshotSchema, { ref: 'DiskSnapshotList' })

export type DiskSnapshotList = Static<typeof DiskSnapshotListSchema>

export const GetDiskSnapshotsResultSchema = Type.Object(
  {
    diskSnapshots: Type.Optional(
      Type.Intersect([
        DiskSnapshotListSchema,
        Type.Any({
          description:
            'An array of objects containing information about all block storage disk snapshots.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDiskSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDiskSnapshotsResult' },
)

export type GetDiskSnapshotsResult = Static<typeof GetDiskSnapshotsResultSchema>

export const GetDiskSnapshotsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDiskSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDiskSnapshotsRequest' },
)

export type GetDiskSnapshotsRequest = Static<typeof GetDiskSnapshotsRequestSchema>

export const DiskListSchema = Type.Array(DiskSchema, { ref: 'DiskList' })

export type DiskList = Static<typeof DiskListSchema>

export const GetDisksResultSchema = Type.Object(
  {
    disks: Type.Optional(
      Type.Intersect([
        DiskListSchema,
        Type.Any({
          description: 'An array of objects containing information about all block storage disks.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDisks</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDisksResult' },
)

export type GetDisksResult = Static<typeof GetDisksResultSchema>

export const GetDisksRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDisks</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDisksRequest' },
)

export type GetDisksRequest = Static<typeof GetDisksRequestSchema>

export const DistributionBundleSchema = Type.Object(
  {
    bundleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the bundle.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the distribution bundle.' }),
      ]),
    ),
    price: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The monthly price, in US dollars, of the bundle.' }),
      ]),
    ),
    transferPerMonthInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The monthly network transfer quota of the bundle.' }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether the bundle is active, and can be specified for a new or existing distribution.',
        }),
      ]),
    ),
  },
  {
    ref: 'DistributionBundle',
    description: 'Describes the specifications of a distribution bundle.',
  },
)

export type DistributionBundle = Static<typeof DistributionBundleSchema>

export const DistributionBundleListSchema = Type.Array(DistributionBundleSchema, {
  ref: 'DistributionBundleList',
})

export type DistributionBundleList = Static<typeof DistributionBundleListSchema>

export const GetDistributionBundlesResultSchema = Type.Object(
  {
    bundles: Type.Optional(
      Type.Intersect([
        DistributionBundleListSchema,
        Type.Any({ description: 'An object that describes a distribution bundle.' }),
      ]),
    ),
  },
  { ref: 'GetDistributionBundlesResult' },
)

export type GetDistributionBundlesResult = Static<typeof GetDistributionBundlesResultSchema>

export const GetDistributionBundlesRequestSchema = Type.Object(
  {},
  { ref: 'GetDistributionBundlesRequest' },
)

export type GetDistributionBundlesRequest = Static<typeof GetDistributionBundlesRequestSchema>

export const GetDistributionLatestCacheResetResultSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the last cache reset.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp of the last cache reset (e.g., <code>1479734909.17</code>) in Unix time format.',
        }),
      ]),
    ),
  },
  { ref: 'GetDistributionLatestCacheResetResult' },
)

export type GetDistributionLatestCacheResetResult = Static<
  typeof GetDistributionLatestCacheResetResultSchema
>

export const GetDistributionLatestCacheResetRequestSchema = Type.Object(
  {
    distributionName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the distribution for which to return the timestamp of the last cache reset.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p> <p>When omitted, the response includes the latest cache reset timestamp of all your distributions.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDistributionLatestCacheResetRequest' },
)

export type GetDistributionLatestCacheResetRequest = Static<
  typeof GetDistributionLatestCacheResetRequestSchema
>

export const DistributionMetricNameSchema = Type.Union(
  [
    Type.Literal('Requests'),
    Type.Literal('BytesDownloaded'),
    Type.Literal('BytesUploaded'),
    Type.Literal('TotalErrorRate'),
    Type.Literal('Http4xxErrorRate'),
    Type.Literal('Http5xxErrorRate'),
  ],
  { ref: 'DistributionMetricName' },
)

export type DistributionMetricName = Static<typeof DistributionMetricNameSchema>

export const GetDistributionMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        DistributionMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned.' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetDistributionMetricDataResult' },
)

export type GetDistributionMetricDataResult = Static<typeof GetDistributionMetricDataResultSchema>

export const GetDistributionMetricDataRequestSchema = Type.Object(
  {
    distributionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the distribution for which to get metric data.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
    ]),
    metricName: Type.Intersect([
      DistributionMetricNameSchema,
      Type.Any({
        description:
          "<p>The metric for which you want to return information.</p> <p>Valid distribution metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>Requests</code> </b> - The total number of viewer requests received by your Lightsail distribution, for all HTTP methods, and for both HTTP and HTTPS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesDownloaded</code> </b> - The number of bytes downloaded by viewers for GET, HEAD, and OPTIONS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesUploaded </code> </b> - The number of bytes uploaded to your origin by your Lightsail distribution, using POST and PUT requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>TotalErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 4xx or 5xx.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>4xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status cod was 4xx. In these cases, the client or client viewer may have made an error. For example, a status code of 404 (Not Found) means that the client requested an object that could not be found.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>5xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 5xx. In these cases, the origin server did not satisfy the requests. For example, a status code of 503 (Service Unavailable) means that the origin server is currently unavailable.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> </ul>",
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The start of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          '<p>The end of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href="https://www.epochconverter.com/">Epoch converter</a>.</p>',
      }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({
        description:
          'The granularity, in seconds, for the metric data points that will be returned.',
      }),
    ]),
    unit: Type.Intersect([
      MetricUnitSchema,
      Type.Any({
        description:
          '<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetDistributionMetricDataRequest' },
)

export type GetDistributionMetricDataRequest = Static<typeof GetDistributionMetricDataRequestSchema>

export const DistributionListSchema = Type.Array(LightsailDistributionSchema, {
  ref: 'DistributionList',
})

export type DistributionList = Static<typeof DistributionListSchema>

export const GetDistributionsResultSchema = Type.Object(
  {
    distributions: Type.Optional(
      Type.Intersect([
        DistributionListSchema,
        Type.Any({ description: 'An array of objects that describe your distributions.' }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDistributions</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDistributionsResult' },
)

export type GetDistributionsResult = Static<typeof GetDistributionsResultSchema>

export const GetDistributionsRequestSchema = Type.Object(
  {
    distributionName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the distribution for which to return information.</p> <p>When omitted, the response includes all of your distributions in the Amazon Web Services Region where the request is made.</p>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDistributions</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDistributionsRequest' },
)

export type GetDistributionsRequest = Static<typeof GetDistributionsRequestSchema>

export const DomainEntryListSchema = Type.Array(DomainEntrySchema, { ref: 'DomainEntryList' })

export type DomainEntryList = Static<typeof DomainEntryListSchema>

export const NameServersUpdateStateCodeSchema = Type.Union(
  [
    Type.Literal('SUCCEEDED'),
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('STARTED'),
  ],
  { ref: 'NameServersUpdateStateCode' },
)

export type NameServersUpdateStateCode = Static<typeof NameServersUpdateStateCodeSchema>

export const NameServersUpdateStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        NameServersUpdateStateCodeSchema,
        Type.Any({
          description:
            '<p>The status code for the name servers update.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The name server records were successfully updated.</p> </li> <li> <p> <code>PENDING</code> - The name server record update is in progress.</p> </li> <li> <p> <code>FAILED</code> - The name server record update failed.</p> </li> <li> <p> <code>STARTED</code> - The automatic name server record update started.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message that describes the reason for the status code.' }),
      ]),
    ),
  },
  {
    ref: 'NameServersUpdateState',
    description:
      '<p>Describes the state of the name server records update made by Amazon Lightsail to an Amazon Route 53 registered domain.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/understanding-dns-in-amazon-lightsail">DNS in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type NameServersUpdateState = Static<typeof NameServersUpdateStateSchema>

export const R53HostedZoneDeletionStateCodeSchema = Type.Union(
  [
    Type.Literal('SUCCEEDED'),
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('STARTED'),
  ],
  { ref: 'R53HostedZoneDeletionStateCode' },
)

export type R53HostedZoneDeletionStateCode = Static<typeof R53HostedZoneDeletionStateCodeSchema>

export const R53HostedZoneDeletionStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        R53HostedZoneDeletionStateCodeSchema,
        Type.Any({
          description:
            '<p>The status code for the deletion state.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The hosted zone was successfully deleted.</p> </li> <li> <p> <code>PENDING</code> - The hosted zone deletion is in progress.</p> </li> <li> <p> <code>FAILED</code> - The hosted zone deletion failed.</p> </li> <li> <p> <code>STARTED</code> - The hosted zone deletion started.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message that describes the reason for the status code.' }),
      ]),
    ),
  },
  {
    ref: 'R53HostedZoneDeletionState',
    description:
      'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
  },
)

export type R53HostedZoneDeletionState = Static<typeof R53HostedZoneDeletionStateSchema>

export const RegisteredDomainDelegationInfoSchema = Type.Object(
  {
    nameServersUpdateState: Type.Optional(
      Type.Intersect([
        NameServersUpdateStateSchema,
        Type.Any({
          description:
            'An object that describes the state of the name server records that are automatically added to the Route 53 domain by Lightsail.',
        }),
      ]),
    ),
    r53HostedZoneDeletionState: Type.Optional(
      Type.Intersect([
        R53HostedZoneDeletionStateSchema,
        Type.Any({
          description:
            'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisteredDomainDelegationInfo',
    description:
      '<p>Describes the delegation state of an Amazon Route 53 registered domain to Amazon Lightsail.</p> <p>When you delegate an Amazon Route 53 registered domain to Lightsail, you can manage the DNS of the domain using a Lightsail DNS zone. You no longer use the Route 53 hosted zone to manage the DNS of the domain. To delegate the domain, Lightsail automatically updates the domain\'s name servers in Route 53 to the name servers of the Lightsail DNS zone. Then, Lightsail automatically deletes the Route 53 hosted zone for the domain.</p> <p>All of the following conditions must be true for automatic domain delegation to be successful:</p> <ul> <li> <p>The registered domain must be in the same Amazon Web Services account as the Lightsail account making the request.</p> </li> <li> <p>The user or entity making the request must have permission to manage domains in Route 53.</p> </li> <li> <p>The Route 53 hosted zone for the domain must be empty. It cannot contain DNS records other than start of authority (SOA) and name server records.</p> </li> </ul> <p>If automatic domain delegation fails, or if you manage the DNS of your domain using a service other than Route 53, then you must manually add the Lightsail DNS zone name servers to your domain in order to delegate management of its DNS to Lightsail. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-how-to-create-dns-entry">Creating a DNS zone to manage your domain’s records in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type RegisteredDomainDelegationInfo = Static<typeof RegisteredDomainDelegationInfoSchema>

export const DomainSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the domain recordset (e.g., <code>arn:aws:lightsail:global:123456789101:Domain/824cede0-abc7-4f84-8dbc-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when the domain recordset was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'The AWS Region and Availability Zones where the domain recordset was created.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The resource type. ' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    domainEntries: Type.Optional(
      Type.Intersect([
        DomainEntryListSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the domain entries.',
        }),
      ]),
    ),
    registeredDomainDelegationInfo: Type.Optional(
      Type.Intersect([
        RegisteredDomainDelegationInfoSchema,
        Type.Any({
          description:
            'An object that describes the state of the Route 53 domain delegation to a Lightsail DNS zone.',
        }),
      ]),
    ),
  },
  { ref: 'Domain', description: 'Describes a domain where you are storing recordsets.' },
)

export type Domain = Static<typeof DomainSchema>

export const GetDomainResultSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about your get domain request.',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainResult' },
)

export type GetDomainResult = Static<typeof GetDomainResultSchema>

export const GetDomainRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain name for which your want to return information about.' }),
    ]),
  },
  { ref: 'GetDomainRequest' },
)

export type GetDomainRequest = Static<typeof GetDomainRequestSchema>

export const DomainListSchema = Type.Array(DomainSchema, { ref: 'DomainList' })

export type DomainList = Static<typeof DomainListSchema>

export const GetDomainsResultSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({
          description:
            "An array of key-value pairs containing information about each of the domain entries in the user's account.",
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetDomains</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainsResult' },
)

export type GetDomainsResult = Static<typeof GetDomainsResultSchema>

export const GetDomainsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDomains</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainsRequest' },
)

export type GetDomainsRequest = Static<typeof GetDomainsRequestSchema>

export const ExportSnapshotRecordSourceTypeSchema = Type.Union(
  [Type.Literal('InstanceSnapshot'), Type.Literal('DiskSnapshot')],
  { ref: 'ExportSnapshotRecordSourceType' },
)

export type ExportSnapshotRecordSourceType = Static<typeof ExportSnapshotRecordSourceTypeSchema>

export const DiskInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The disk name.' })]),
    ),
    path: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The disk path.' })]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
      ]),
    ),
    isSystemDisk: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether this disk is a system disk (has an operating system loaded on it).',
        }),
      ]),
    ),
  },
  { ref: 'DiskInfo', description: 'Describes a disk.' },
)

export type DiskInfo = Static<typeof DiskInfoSchema>

export const DiskInfoListSchema = Type.Array(DiskInfoSchema, { ref: 'DiskInfoList' })

export type DiskInfoList = Static<typeof DiskInfoListSchema>

export const InstanceSnapshotInfoSchema = Type.Object(
  {
    fromBundleId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The bundle ID from which the source instance was created (e.g., <code>micro_1_0</code>).',
        }),
      ]),
    ),
    fromBlueprintId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The blueprint ID from which the source instance (e.g., <code>os_debian_8_3</code>).',
        }),
      ]),
    ),
    fromDiskInfo: Type.Optional(
      Type.Intersect([
        DiskInfoListSchema,
        Type.Any({
          description:
            'A list of objects describing the disks that were attached to the source instance.',
        }),
      ]),
    ),
  },
  { ref: 'InstanceSnapshotInfo', description: 'Describes an instance snapshot.' },
)

export type InstanceSnapshotInfo = Static<typeof InstanceSnapshotInfoSchema>

export const DiskSnapshotInfoSchema = Type.Object(
  {
    sizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the disk in GB (e.g., <code>32</code>).' }),
      ]),
    ),
  },
  { ref: 'DiskSnapshotInfo', description: 'Describes a disk snapshot.' },
)

export type DiskSnapshotInfo = Static<typeof DiskSnapshotInfoSchema>

export const ExportSnapshotRecordSourceInfoSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        ExportSnapshotRecordSourceTypeSchema,
        Type.Any({
          description:
            'The Lightsail resource type (e.g., <code>InstanceSnapshot</code> or <code>DiskSnapshot</code>).',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description: 'The date when the source instance or disk snapshot was created.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the source instance or disk snapshot.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the source instance or disk snapshot.',
        }),
      ]),
    ),
    fromResourceName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: "The name of the snapshot's source instance or disk." }),
      ]),
    ),
    fromResourceArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) of the snapshot's source instance or disk.",
        }),
      ]),
    ),
    instanceSnapshotInfo: Type.Optional(
      Type.Intersect([
        InstanceSnapshotInfoSchema,
        Type.Any({ description: 'A list of objects describing an instance snapshot.' }),
      ]),
    ),
    diskSnapshotInfo: Type.Optional(
      Type.Intersect([
        DiskSnapshotInfoSchema,
        Type.Any({ description: 'A list of objects describing a disk snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'ExportSnapshotRecordSourceInfo',
    description: 'Describes the source of an export snapshot record.',
  },
)

export type ExportSnapshotRecordSourceInfo = Static<typeof ExportSnapshotRecordSourceInfoSchema>

export const ExportSnapshotRecordSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The export snapshot record name.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the export snapshot record.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when the export snapshot record was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'The AWS Region and Availability Zone where the export snapshot record is located.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description: 'The Lightsail resource type (e.g., <code>ExportSnapshotRecord</code>).',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        RecordStateSchema,
        Type.Any({ description: 'The state of the export snapshot record.' }),
      ]),
    ),
    sourceInfo: Type.Optional(
      Type.Intersect([
        ExportSnapshotRecordSourceInfoSchema,
        Type.Any({
          description: 'A list of objects describing the source of the export snapshot record.',
        }),
      ]),
    ),
    destinationInfo: Type.Optional(
      Type.Intersect([
        DestinationInfoSchema,
        Type.Any({
          description:
            'A list of objects describing the destination of the export snapshot record.',
        }),
      ]),
    ),
  },
  { ref: 'ExportSnapshotRecord', description: 'Describes an export snapshot record.' },
)

export type ExportSnapshotRecord = Static<typeof ExportSnapshotRecordSchema>

export const ExportSnapshotRecordListSchema = Type.Array(ExportSnapshotRecordSchema, {
  ref: 'ExportSnapshotRecordList',
})

export type ExportSnapshotRecordList = Static<typeof ExportSnapshotRecordListSchema>

export const GetExportSnapshotRecordsResultSchema = Type.Object(
  {
    exportSnapshotRecords: Type.Optional(
      Type.Intersect([
        ExportSnapshotRecordListSchema,
        Type.Any({ description: 'A list of objects describing the export snapshot records.' }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetExportSnapshotRecords</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetExportSnapshotRecordsResult' },
)

export type GetExportSnapshotRecordsResult = Static<typeof GetExportSnapshotRecordsResultSchema>

export const GetExportSnapshotRecordsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetExportSnapshotRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetExportSnapshotRecordsRequest' },
)

export type GetExportSnapshotRecordsRequest = Static<typeof GetExportSnapshotRecordsRequestSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern: '([0-9]{1,3}\\.){3}[0-9]{1,3}',
})

export type IpAddress = Static<typeof IpAddressSchema>

export const Ipv6AddressSchema = Type.String({
  ref: 'Ipv6Address',
  pattern: '([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}',
})

export type Ipv6Address = Static<typeof Ipv6AddressSchema>

export const Ipv6AddressListSchema = Type.Array(Ipv6AddressSchema, { ref: 'Ipv6AddressList' })

export type Ipv6AddressList = Static<typeof Ipv6AddressListSchema>

export const InstanceHardwareSchema = Type.Object(
  {
    cpuCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of vCPUs the instance has.' }),
      ]),
    ),
    disks: Type.Optional(
      Type.Intersect([
        DiskListSchema,
        Type.Any({ description: 'The disks attached to the instance.' }),
      ]),
    ),
    ramSizeInGb: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description: 'The amount of RAM in GB on the instance (e.g., <code>1.0</code>).',
        }),
      ]),
    ),
  },
  { ref: 'InstanceHardware', description: 'Describes the hardware for the instance.' },
)

export type InstanceHardware = Static<typeof InstanceHardwareSchema>

export const MonthlyTransferSchema = Type.Object(
  {
    gbPerMonthAllocated: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The amount allocated per month (in GB).' }),
      ]),
    ),
  },
  {
    ref: 'MonthlyTransfer',
    description:
      'Describes the monthly data transfer in and out of your virtual private server (or <i>instance</i>).',
  },
)

export type MonthlyTransfer = Static<typeof MonthlyTransferSchema>

export const PortAccessTypeSchema = Type.Union([Type.Literal('Public'), Type.Literal('Private')], {
  ref: 'PortAccessType',
})

export type PortAccessType = Static<typeof PortAccessTypeSchema>

export const AccessDirectionSchema = Type.Union(
  [Type.Literal('inbound'), Type.Literal('outbound')],
  { ref: 'AccessDirection' },
)

export type AccessDirection = Static<typeof AccessDirectionSchema>

export const InstancePortInfoSchema = Type.Object(
  {
    fromPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    toPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        NetworkProtocolSchema,
        Type.Any({
          description:
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    accessFrom: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location from which access is allowed. For example, <code>Anywhere (0.0.0.0/0)</code>, or <code>Custom</code> if a specific IP address or range of IP addresses is allowed.',
        }),
      ]),
    ),
    accessType: Type.Optional(
      Type.Intersect([
        PortAccessTypeSchema,
        Type.Any({
          description: 'The type of access (<code>Public</code> or <code>Private</code>).',
        }),
      ]),
    ),
    commonName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The common name of the port information.' }),
      ]),
    ),
    accessDirection: Type.Optional(
      Type.Intersect([
        AccessDirectionSchema,
        Type.Any({
          description:
            '<p>The access direction (<code>inbound</code> or <code>outbound</code>).</p> <note> <p>Lightsail currently supports only <code>inbound</code> access direction.</p> </note>',
        }),
      ]),
    ),
    cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    ipv6Cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    cidrListAliases: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstancePortInfo',
    description: 'Describes information about ports for an Amazon Lightsail instance.',
  },
)

export type InstancePortInfo = Static<typeof InstancePortInfoSchema>

export const InstancePortInfoListSchema = Type.Array(InstancePortInfoSchema, {
  ref: 'InstancePortInfoList',
})

export type InstancePortInfoList = Static<typeof InstancePortInfoListSchema>

export const InstanceNetworkingSchema = Type.Object(
  {
    monthlyTransfer: Type.Optional(
      Type.Intersect([
        MonthlyTransferSchema,
        Type.Any({ description: 'The amount of data in GB allocated for monthly data transfers.' }),
      ]),
    ),
    ports: Type.Optional(
      Type.Intersect([
        InstancePortInfoListSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the ports on the instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceNetworking',
    description: 'Describes monthly data transfer rates and port information for an instance.',
  },
)

export type InstanceNetworking = Static<typeof InstanceNetworkingSchema>

export const InstanceStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The status code for the instance.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The state of the instance (e.g., <code>running</code> or <code>pending</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceState',
    description: 'Describes the virtual private server (or <i>instance</i>) status.',
  },
)

export type InstanceState = Static<typeof InstanceStateSchema>

export const InstanceMetadataStateSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('applied')],
  { ref: 'InstanceMetadataState' },
)

export type InstanceMetadataState = Static<typeof InstanceMetadataStateSchema>

export const HttpTokensSchema = Type.Union([Type.Literal('optional'), Type.Literal('required')], {
  ref: 'HttpTokens',
})

export type HttpTokens = Static<typeof HttpTokensSchema>

export const HttpEndpointSchema = Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], {
  ref: 'HttpEndpoint',
})

export type HttpEndpoint = Static<typeof HttpEndpointSchema>

export const HttpProtocolIpv6Schema = Type.Union(
  [Type.Literal('disabled'), Type.Literal('enabled')],
  { ref: 'HttpProtocolIpv6' },
)

export type HttpProtocolIpv6 = Static<typeof HttpProtocolIpv6Schema>

export const InstanceMetadataOptionsSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Intersect([
        InstanceMetadataStateSchema,
        Type.Any({
          description:
            '<p>The state of the metadata option changes.</p> <p>The following states are possible:</p> <ul> <li> <p> <code>pending</code> - The metadata options are being updated. The instance is not yet ready to process metadata traffic with the new selection.</p> </li> <li> <p> <code>applied</code> - The metadata options have been successfully applied to the instance.</p> </li> </ul>',
        }),
      ]),
    ),
    httpTokens: Type.Optional(
      Type.Intersect([
        HttpTokensSchema,
        Type.Any({
          description:
            '<p>The state of token usage for your instance metadata requests.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p> <important> <p>Not all instance blueprints in Lightsail support version 2.0 credentials. Use the <code>MetadataNoToken</code> instance metric to track the number of calls to the instance metadata service that are using version 1.0 credentials. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-health-metrics">Viewing instance metrics in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </important>',
        }),
      ]),
    ),
    httpEndpoint: Type.Optional(
      Type.Intersect([
        HttpEndpointSchema,
        Type.Any({
          description:
            '<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>',
        }),
      ]),
    ),
    httpPutResponseHopLimit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther.',
        }),
      ]),
    ),
    httpProtocolIpv6: Type.Optional(
      Type.Intersect([
        HttpProtocolIpv6Schema,
        Type.Any({
          description:
            'Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.',
        }),
      ]),
    ),
  },
  { ref: 'InstanceMetadataOptions', description: 'The metadata options for the instance.' },
)

export type InstanceMetadataOptions = Static<typeof InstanceMetadataOptionsSchema>

export const InstanceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name the user gave the instance (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the instance (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/244ad76f-8aad-4741-809f-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the instance was created (e.g., <code>1479734909.17</code>) in Unix time format.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The region name and Availability Zone where the instance is located.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of resource (usually <code>Instance</code>).' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    blueprintId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The blueprint ID (e.g., <code>os_amlinux_2016_03</code>).' }),
      ]),
    ),
    blueprintName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The friendly name of the blueprint (e.g., <code>Amazon Linux</code>).',
        }),
      ]),
    ),
    bundleId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The bundle for the instance (e.g., <code>micro_1_0</code>).' }),
      ]),
    ),
    addOns: Type.Optional(
      Type.Intersect([
        AddOnListSchema,
        Type.Any({
          description: 'An array of objects representing the add-ons enabled on the instance.',
        }),
      ]),
    ),
    isStaticIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether this instance has a static IP assigned to it.',
        }),
      ]),
    ),
    privateIpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'The private IP address of the instance.' }),
      ]),
    ),
    publicIpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'The public IP address of the instance.' }),
      ]),
    ),
    ipv6Addresses: Type.Optional(
      Type.Intersect([
        Ipv6AddressListSchema,
        Type.Any({ description: 'The IPv6 addresses of the instance.' }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type of the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
        }),
      ]),
    ),
    hardware: Type.Optional(
      Type.Intersect([
        InstanceHardwareSchema,
        Type.Any({ description: 'The size of the vCPU and the amount of RAM for the instance.' }),
      ]),
    ),
    networking: Type.Optional(
      Type.Intersect([
        InstanceNetworkingSchema,
        Type.Any({
          description:
            'Information about the public ports and monthly data transfer rates for the instance.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        InstanceStateSchema,
        Type.Any({
          description:
            'The status code and the state (e.g., <code>running</code>) for the instance.',
        }),
      ]),
    ),
    username: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The user name for connecting to the instance (e.g., <code>ec2-user</code>).',
        }),
      ]),
    ),
    sshKeyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the SSH key being used to connect to the instance (e.g., <code>LightsailDefaultKeyPair</code>).',
        }),
      ]),
    ),
    metadataOptions: Type.Optional(
      Type.Intersect([
        InstanceMetadataOptionsSchema,
        Type.Any({ description: 'The metadata options for the Amazon Lightsail instance.' }),
      ]),
    ),
  },
  { ref: 'Instance', description: 'Describes an instance (a virtual private server).' },
)

export type Instance = Static<typeof InstanceSchema>

export const GetInstanceResultSchema = Type.Object(
  {
    instance: Type.Optional(
      Type.Intersect([
        InstanceSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the specified instance.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceResult' },
)

export type GetInstanceResult = Static<typeof GetInstanceResultSchema>

export const GetInstanceRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance.' }),
    ]),
  },
  { ref: 'GetInstanceRequest' },
)

export type GetInstanceRequest = Static<typeof GetInstanceRequestSchema>

export const PasswordDataSchema = Type.Object(
  {
    ciphertext: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The encrypted password. Ciphertext will be an empty string if access to your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you use the default key pair (<code>LightsailDefaultKeyPair</code>), the decrypted password will be available in the password field.</p> <p>If you are using a custom key pair, you need to use your own means of decryption.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original ciphertext value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
        }),
      ]),
    ),
    keyPairName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the key pair that you used when creating your instance. If no key pair name was specified when creating the instance, Lightsail uses the default key pair (<code>LightsailDefaultKeyPair</code>).</p> <p>If you are using a custom key pair, you need to use your own means of decrypting your password using the <code>ciphertext</code>. Lightsail creates the ciphertext by encrypting your password with the public key part of this key pair.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'PasswordData',
    description:
      'The password data for the Windows Server-based instance, including the ciphertext and the key pair name.',
  },
)

export type PasswordData = Static<typeof PasswordDataSchema>

export const InstanceAccessProtocolSchema = Type.Union([Type.Literal('ssh'), Type.Literal('rdp')], {
  ref: 'InstanceAccessProtocol',
})

export type InstanceAccessProtocol = Static<typeof InstanceAccessProtocolSchema>

export const HostKeyAttributesSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The SSH host key algorithm or the RDP certificate format.</p> <p>For SSH host keys, the algorithm may be <code>ssh-rsa</code>, <code>ecdsa-sha2-nistp256</code>, <code>ssh-ed25519</code>, etc. For RDP certificates, the algorithm is always <code>x509-cert</code>.</p>',
        }),
      ]),
    ),
    publicKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The public SSH host key or the RDP certificate.' }),
      ]),
    ),
    witnessedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The time that the SSH host key or RDP certificate was recorded by Lightsail.',
        }),
      ]),
    ),
    fingerprintSHA1: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The SHA-1 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-1 SSH fingerprint:</p> <p> <code>SHA1:1CHH6FaAaXjtFOsR/t83vf91SR0</code> </p> </li> <li> <p>Example of an SHA-1 RDP fingerprint:</p> <p> <code>af:34:51:fe:09:f0:e0:da:b8:4e:56:ca:60:c2:10:ff:38:06:db:45</code> </p> </li> </ul>',
        }),
      ]),
    ),
    fingerprintSHA256: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The SHA-256 fingerprint of the returned SSH host key or RDP certificate.</p> <ul> <li> <p>Example of an SHA-256 SSH fingerprint:</p> <p> <code>SHA256:KTsMnRBh1IhD17HpdfsbzeGA4jOijm5tyXsMjKVbB8o</code> </p> </li> <li> <p>Example of an SHA-256 RDP fingerprint:</p> <p> <code>03:9b:36:9f:4b:de:4e:61:70:fc:7c:c9:78:e7:d2:1a:1c:25:a8:0c:91:f6:7c:e4:d6:a0:85:c8:b4:53:99:68</code> </p> </li> </ul>',
        }),
      ]),
    ),
    notValidBefore: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The returned RDP certificate is valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
        }),
      ]),
    ),
    notValidAfter: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The returned RDP certificate is not valid after this point in time.</p> <p>This value is listed only for RDP certificates.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HostKeyAttributes',
    description: 'Describes the public SSH host keys or the RDP certificate.',
  },
)

export type HostKeyAttributes = Static<typeof HostKeyAttributesSchema>

export const HostKeysListSchema = Type.Array(HostKeyAttributesSchema, { ref: 'HostKeysList' })

export type HostKeysList = Static<typeof HostKeysListSchema>

export const InstanceAccessDetailsSchema = Type.Object(
  {
    certKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For SSH access, the public key to use when accessing your instance For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey-cert.pub</code>.',
        }),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'For SSH access, the date on which the temporary keys expire.' }),
      ]),
    ),
    ipAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'The public IP address of the Amazon Lightsail instance.' }),
      ]),
    ),
    password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>For RDP access, the password for your Amazon Lightsail instance. Password will be an empty string if the password for your new instance is not ready yet. When you create an instance, it can take up to 15 minutes for the instance to be ready.</p> <note> <p>If you create an instance using any key pair other than the default (<code>LightsailDefaultKeyPair</code>), <code>password</code> will always be an empty string.</p> <p>If you change the Administrator password on the instance, Lightsail will continue to return the original password value. When accessing the instance using RDP, you need to manually enter the Administrator password after changing it from the default.</p> </note>',
        }),
      ]),
    ),
    passwordData: Type.Optional(
      Type.Intersect([
        PasswordDataSchema,
        Type.Any({
          description:
            'For a Windows Server-based instance, an object with the data you can use to retrieve your password. This is only needed if <code>password</code> is empty and the instance is not new (and therefore the password is not ready yet). When you create an instance, it can take up to 15 minutes for the instance to be ready.',
        }),
      ]),
    ),
    privateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For SSH access, the temporary private key. For OpenSSH clients (e.g., command line SSH), you should save this value to <code>tempkey</code>).',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        InstanceAccessProtocolSchema,
        Type.Any({
          description: 'The protocol for these Amazon Lightsail instance access details.',
        }),
      ]),
    ),
    instanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of this Amazon Lightsail instance.' }),
      ]),
    ),
    username: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user name to use when logging in to the Amazon Lightsail instance.',
        }),
      ]),
    ),
    hostKeys: Type.Optional(
      Type.Intersect([
        HostKeysListSchema,
        Type.Any({ description: 'Describes the public SSH host keys or the RDP certificate.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceAccessDetails',
    description:
      'The parameters for gaining temporary access to one of your Amazon Lightsail instances.',
  },
)

export type InstanceAccessDetails = Static<typeof InstanceAccessDetailsSchema>

export const GetInstanceAccessDetailsResultSchema = Type.Object(
  {
    accessDetails: Type.Optional(
      Type.Intersect([
        InstanceAccessDetailsSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about a get instance access request.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceAccessDetailsResult' },
)

export type GetInstanceAccessDetailsResult = Static<typeof GetInstanceAccessDetailsResultSchema>

export const GetInstanceAccessDetailsRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance to access.' }),
    ]),
    protocol: Type.Optional(
      Type.Intersect([
        InstanceAccessProtocolSchema,
        Type.Any({
          description:
            'The protocol to use to connect to your instance. Defaults to <code>ssh</code>.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceAccessDetailsRequest' },
)

export type GetInstanceAccessDetailsRequest = Static<typeof GetInstanceAccessDetailsRequestSchema>

export const InstanceMetricNameSchema = Type.Union(
  [
    Type.Literal('CPUUtilization'),
    Type.Literal('NetworkIn'),
    Type.Literal('NetworkOut'),
    Type.Literal('StatusCheckFailed'),
    Type.Literal('StatusCheckFailed_Instance'),
    Type.Literal('StatusCheckFailed_System'),
    Type.Literal('BurstCapacityTime'),
    Type.Literal('BurstCapacityPercentage'),
    Type.Literal('MetadataNoToken'),
  ],
  { ref: 'InstanceMetricName' },
)

export type InstanceMetricName = Static<typeof InstanceMetricNameSchema>

export const GetInstanceMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        InstanceMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned.' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetInstanceMetricDataResult' },
)

export type GetInstanceMetricDataResult = Static<typeof GetInstanceMetricDataResultSchema>

export const GetInstanceMetricDataRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance for which you want to get metrics data.' }),
    ]),
    metricName: Type.Intersect([
      InstanceMetricNameSchema,
      Type.Any({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid instance metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>BurstCapacityPercentage</code> </b> - The percentage of CPU performance available for your instance to burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst capacity stops accruing when your instance\'s <code>BurstCapacityPercentage</code> reaches 100%. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>BurstCapacityTime</code> </b> - The available amount of time for your instance to burst at 100% CPU utilization. Your instance continuously accrues and consumes burst capacity. Burst capacity time stops accruing when your instance\'s <code>BurstCapacityPercentage</code> metric reaches 100%.</p> <p>Burst capacity time is consumed at the full rate only when your instance operates at 100% CPU utilization. For example, if your instance operates at 50% CPU utilization in the burstable zone for a 5-minute period, then it consumes CPU burst capacity minutes at a 50% rate in that period. Your instance consumed 2 minutes and 30 seconds of CPU burst capacity minutes in the 5-minute period. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of allocated compute units that are currently in use on the instance. This metric identifies the processing power to run the applications on the instance. Tools in your operating system can show a lower percentage than Lightsail when the instance is not allocated a full processor core.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>NetworkIn</code> </b> - The number of bytes received on all network interfaces by the instance. This metric identifies the volume of incoming network traffic to the instance. The number reported is the number of bytes received during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkOut</code> </b> - The number of bytes sent out on all network interfaces by the instance. This metric identifies the volume of outgoing network traffic from the instance. The number reported is the number of bytes sent during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed</code> </b> - Reports whether the instance passed or failed both the instance status check and the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_Instance</code> </b> - Reports whether the instance passed or failed the instance status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_System</code> </b> - Reports whether the instance passed or failed the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>MetadataNoToken</code> </b> - Reports the number of times that the instance metadata service was successfully accessed without a token. This metric determines if there are any processes accessing instance metadata by using Instance Metadata Service Version 1, which doesn\'t use a token. If all requests use token-backed sessions, such as Instance Metadata Service Version 2, then the value is 0.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>The <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code> instance metric data is available in 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300 seconds) granularity.</p>',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The start time of the time period.' }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The end time of the time period.' }),
    ]),
    unit: Type.Intersect([
      MetricUnitSchema,
      Type.Any({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units to specify with each available metric, see the <code>metricName</code> parameter.',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetInstanceMetricDataRequest' },
)

export type GetInstanceMetricDataRequest = Static<typeof GetInstanceMetricDataRequestSchema>

export const PortStateSchema = Type.Union([Type.Literal('open'), Type.Literal('closed')], {
  ref: 'PortState',
})

export type PortState = Static<typeof PortStateSchema>

export const InstancePortStateSchema = Type.Object(
  {
    fromPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The first port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP type for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP type for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    toPort: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            '<p>The last port in a range of open ports on an instance.</p> <p>Allowed ports:</p> <ul> <li> <p>TCP and UDP - <code>0</code> to <code>65535</code> </p> </li> <li> <p>ICMP - The ICMP code for IPv4 addresses. For example, specify <code>8</code> as the <code>fromPort</code> (ICMP type), and <code>-1</code> as the <code>toPort</code> (ICMP code), to enable ICMP Ping. For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol#Control_messages">Control Messages</a> on <i>Wikipedia</i>.</p> </li> <li> <p>ICMPv6 - The ICMP code for IPv6 addresses. For example, specify <code>128</code> as the <code>fromPort</code> (ICMPv6 type), and <code>0</code> as <code>toPort</code> (ICMPv6 code). For more information, see <a href="https://en.wikipedia.org/wiki/Internet_Control_Message_Protocol_for_IPv6">Internet Control Message Protocol for IPv6</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        NetworkProtocolSchema,
        Type.Any({
          description:
            '<p>The IP protocol name.</p> <p>The name can be one of the following:</p> <ul> <li> <p> <code>tcp</code> - Transmission Control Protocol (TCP) provides reliable, ordered, and error-checked delivery of streamed data between applications running on hosts communicating by an IP network. If you have an application that doesn\'t require reliable data stream service, use UDP instead.</p> </li> <li> <p> <code>all</code> - All transport layer protocol types. For more general information, see <a href="https://en.wikipedia.org/wiki/Transport_layer">Transport layer</a> on <i>Wikipedia</i>.</p> </li> <li> <p> <code>udp</code> - With User Datagram Protocol (UDP), computer applications can send messages (or datagrams) to other hosts on an Internet Protocol (IP) network. Prior communications are not required to set up transmission channels or data paths. Applications that don\'t require reliable data stream service can use UDP, which provides a connectionless datagram service that emphasizes reduced latency over reliability. If you do require reliable data stream service, use TCP instead.</p> </li> <li> <p> <code>icmp</code> - Internet Control Message Protocol (ICMP) is used to send error messages and operational information indicating success or failure when communicating with an instance. For example, an error is indicated when an instance could not be reached. When you specify <code>icmp</code> as the <code>protocol</code>, you must specify the ICMP type using the <code>fromPort</code> parameter, and ICMP code using the <code>toPort</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        PortStateSchema,
        Type.Any({
          description:
            '<p>Specifies whether the instance port is <code>open</code> or <code>closed</code>.</p> <note> <p>The port state for Lightsail instances is always <code>open</code>.</p> </note>',
        }),
      ]),
    ),
    cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv4 address, or range of IPv4 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol.</p> <note> <p>The <code>ipv6Cidrs</code> parameter lists the IPv6 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    ipv6Cidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The IPv6 address, or range of IPv6 addresses (in CIDR notation) that are allowed to connect to an instance through the ports, and the protocol. Only devices with an IPv6 address can connect to an instance through IPv6; otherwise, IPv4 should be used.</p> <note> <p>The <code>cidrs</code> parameter lists the IPv4 addresses that are allowed to connect to an instance.</p> </note> <p>For more information about CIDR block notation, see <a href="https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#CIDR_notation">Classless Inter-Domain Routing</a> on <i>Wikipedia</i>.</p>',
        }),
      ]),
    ),
    cidrListAliases: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>An alias that defines access for a preconfigured range of IP addresses.</p> <p>The only alias currently supported is <code>lightsail-connect</code>, which allows IP addresses of the browser-based RDP/SSH client in the Lightsail console to connect to your instance.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstancePortState',
    description:
      'Describes open ports on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  },
)

export type InstancePortState = Static<typeof InstancePortStateSchema>

export const InstancePortStateListSchema = Type.Array(InstancePortStateSchema, {
  ref: 'InstancePortStateList',
})

export type InstancePortStateList = Static<typeof InstancePortStateListSchema>

export const GetInstancePortStatesResultSchema = Type.Object(
  {
    portStates: Type.Optional(
      Type.Intersect([
        InstancePortStateListSchema,
        Type.Any({
          description:
            'An array of objects that describe the firewall port states for the specified instance.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstancePortStatesResult' },
)

export type GetInstancePortStatesResult = Static<typeof GetInstancePortStatesResultSchema>

export const GetInstancePortStatesRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the instance for which to return firewall port states.',
      }),
    ]),
  },
  { ref: 'GetInstancePortStatesRequest' },
)

export type GetInstancePortStatesRequest = Static<typeof GetInstancePortStatesRequestSchema>

export const InstanceSnapshotStateSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('error'), Type.Literal('available')],
  { ref: 'InstanceSnapshotState' },
)

export type InstanceSnapshotState = Static<typeof InstanceSnapshotStateSchema>

export const InstanceSnapshotSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the snapshot.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the snapshot (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:InstanceSnapshot/d23b5706-3322-4d83-81e5-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the snapshot was created (e.g., <code>1479907467.024</code>).',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The region name and Availability Zone where you created the snapshot.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of resource (usually <code>InstanceSnapshot</code>).' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        InstanceSnapshotStateSchema,
        Type.Any({ description: 'The state the snapshot is in.' }),
      ]),
    ),
    progress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The progress of the snapshot.</p> <note> <p>This is populated only for disk snapshots, and is <code>null</code> for instance snapshots.</p> </note>',
        }),
      ]),
    ),
    fromAttachedDisks: Type.Optional(
      Type.Intersect([
        DiskListSchema,
        Type.Any({
          description:
            'An array of disk objects containing information about all block storage disks.',
        }),
      ]),
    ),
    fromInstanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The instance from which the snapshot was created.' }),
      ]),
    ),
    fromInstanceArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the instance from which the snapshot was created (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:Instance/64b8404c-ccb1-430b-8daf-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    fromBlueprintId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The blueprint ID from which you created the snapshot (e.g., <code>os_debian_8_3</code>). A blueprint is a virtual private server (or <i>instance</i>) image used to create instances quickly.',
        }),
      ]),
    ),
    fromBundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The bundle ID from which you created the snapshot (e.g., <code>micro_1_0</code>).',
        }),
      ]),
    ),
    isFromAutoSnapshot: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the snapshot was created from an automatic snapshot.',
        }),
      ]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The size in GB of the SSD.' })]),
    ),
  },
  { ref: 'InstanceSnapshot', description: 'Describes an instance snapshot.' },
)

export type InstanceSnapshot = Static<typeof InstanceSnapshotSchema>

export const GetInstanceSnapshotResultSchema = Type.Object(
  {
    instanceSnapshot: Type.Optional(
      Type.Intersect([
        InstanceSnapshotSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the results of your get instance snapshot request.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceSnapshotResult' },
)

export type GetInstanceSnapshotResult = Static<typeof GetInstanceSnapshotResultSchema>

export const GetInstanceSnapshotRequestSchema = Type.Object(
  {
    instanceSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the snapshot for which you are requesting information.',
      }),
    ]),
  },
  { ref: 'GetInstanceSnapshotRequest' },
)

export type GetInstanceSnapshotRequest = Static<typeof GetInstanceSnapshotRequestSchema>

export const InstanceSnapshotListSchema = Type.Array(InstanceSnapshotSchema, {
  ref: 'InstanceSnapshotList',
})

export type InstanceSnapshotList = Static<typeof InstanceSnapshotListSchema>

export const GetInstanceSnapshotsResultSchema = Type.Object(
  {
    instanceSnapshots: Type.Optional(
      Type.Intersect([
        InstanceSnapshotListSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the results of your get instance snapshots request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstanceSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceSnapshotsResult' },
)

export type GetInstanceSnapshotsResult = Static<typeof GetInstanceSnapshotsResultSchema>

export const GetInstanceSnapshotsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstanceSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceSnapshotsRequest' },
)

export type GetInstanceSnapshotsRequest = Static<typeof GetInstanceSnapshotsRequestSchema>

export const GetInstanceStateResultSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Intersect([
        InstanceStateSchema,
        Type.Any({ description: 'The state of the instance.' }),
      ]),
    ),
  },
  { ref: 'GetInstanceStateResult' },
)

export type GetInstanceStateResult = Static<typeof GetInstanceStateResultSchema>

export const GetInstanceStateRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance to get state information about.' }),
    ]),
  },
  { ref: 'GetInstanceStateRequest' },
)

export type GetInstanceStateRequest = Static<typeof GetInstanceStateRequestSchema>

export const InstanceListSchema = Type.Array(InstanceSchema, { ref: 'InstanceList' })

export type InstanceList = Static<typeof InstanceListSchema>

export const GetInstancesResultSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Intersect([
        InstanceListSchema,
        Type.Any({
          description: 'An array of key-value pairs containing information about your instances.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetInstances</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetInstancesResult' },
)

export type GetInstancesResult = Static<typeof GetInstancesResultSchema>

export const GetInstancesRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstances</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetInstancesRequest' },
)

export type GetInstancesRequest = Static<typeof GetInstancesRequestSchema>

export const GetKeyPairResultSchema = Type.Object(
  {
    keyPair: Type.Optional(
      Type.Intersect([
        KeyPairSchema,
        Type.Any({
          description: 'An array of key-value pairs containing information about the key pair.',
        }),
      ]),
    ),
  },
  { ref: 'GetKeyPairResult' },
)

export type GetKeyPairResult = Static<typeof GetKeyPairResultSchema>

export const GetKeyPairRequestSchema = Type.Object(
  {
    keyPairName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the key pair for which you are requesting information.',
      }),
    ]),
  },
  { ref: 'GetKeyPairRequest' },
)

export type GetKeyPairRequest = Static<typeof GetKeyPairRequestSchema>

export const KeyPairListSchema = Type.Array(KeyPairSchema, { ref: 'KeyPairList' })

export type KeyPairList = Static<typeof KeyPairListSchema>

export const GetKeyPairsResultSchema = Type.Object(
  {
    keyPairs: Type.Optional(
      Type.Intersect([
        KeyPairListSchema,
        Type.Any({
          description: 'An array of key-value pairs containing information about the key pairs.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetKeyPairs</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetKeyPairsResult' },
)

export type GetKeyPairsResult = Static<typeof GetKeyPairsResultSchema>

export const GetKeyPairsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetKeyPairs</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    includeDefaultKeyPair: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include the default key pair in the response of your request.',
        }),
      ]),
    ),
  },
  { ref: 'GetKeyPairsRequest' },
)

export type GetKeyPairsRequest = Static<typeof GetKeyPairsRequestSchema>

export const LoadBalancerStateSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('provisioning'),
    Type.Literal('active_impaired'),
    Type.Literal('failed'),
    Type.Literal('unknown'),
  ],
  { ref: 'LoadBalancerState' },
)

export type LoadBalancerState = Static<typeof LoadBalancerStateSchema>

export const LoadBalancerProtocolSchema = Type.Union(
  [Type.Literal('HTTP_HTTPS'), Type.Literal('HTTP')],
  { ref: 'LoadBalancerProtocol' },
)

export type LoadBalancerProtocol = Static<typeof LoadBalancerProtocolSchema>

export const PortListSchema = Type.Array(PortSchema, { ref: 'PortList' })

export type PortList = Static<typeof PortListSchema>

export const InstanceHealthStateSchema = Type.Union(
  [
    Type.Literal('initial'),
    Type.Literal('healthy'),
    Type.Literal('unhealthy'),
    Type.Literal('unused'),
    Type.Literal('draining'),
    Type.Literal('unavailable'),
  ],
  { ref: 'InstanceHealthState' },
)

export type InstanceHealthState = Static<typeof InstanceHealthStateSchema>

export const InstanceHealthReasonSchema = Type.Union(
  [
    Type.Literal('Lb.RegistrationInProgress'),
    Type.Literal('Lb.InitialHealthChecking'),
    Type.Literal('Lb.InternalError'),
    Type.Literal('Instance.ResponseCodeMismatch'),
    Type.Literal('Instance.Timeout'),
    Type.Literal('Instance.FailedHealthChecks'),
    Type.Literal('Instance.NotRegistered'),
    Type.Literal('Instance.NotInUse'),
    Type.Literal('Instance.DeregistrationInProgress'),
    Type.Literal('Instance.InvalidState'),
    Type.Literal('Instance.IpUnusable'),
  ],
  { ref: 'InstanceHealthReason' },
)

export type InstanceHealthReason = Static<typeof InstanceHealthReasonSchema>

export const InstanceHealthSummarySchema = Type.Object(
  {
    instanceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the Lightsail instance for which you are requesting health check data.',
        }),
      ]),
    ),
    instanceHealth: Type.Optional(
      Type.Intersect([
        InstanceHealthStateSchema,
        Type.Any({ description: 'Describes the overall instance health. Valid values are below.' }),
      ]),
    ),
    instanceHealthReason: Type.Optional(
      Type.Intersect([
        InstanceHealthReasonSchema,
        Type.Any({
          description:
            '<p>More information about the instance health. If the <code>instanceHealth</code> is <code>healthy</code>, then an <code>instanceHealthReason</code> value is not provided.</p> <p>If <b> <code>instanceHealth</code> </b> is <code>initial</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Lb.RegistrationInProgress</code> </b> - The target instance is in the process of being registered with the load balancer.</p> </li> <li> <p> <b> <code>Lb.InitialHealthChecking</code> </b> - The Lightsail load balancer is still sending the target instance the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unhealthy</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.ResponseCodeMismatch</code> </b> - The health checks did not return an expected HTTP code.</p> </li> <li> <p> <b> <code>Instance.Timeout</code> </b> - The health check requests timed out.</p> </li> <li> <p> <b> <code>Instance.FailedHealthChecks</code> </b> - The health checks failed because the connection to the target instance timed out, the target instance response was malformed, or the target instance failed the health check for an unknown reason.</p> </li> <li> <p> <b> <code>Lb.InternalError</code> </b> - The health checks failed due to an internal error.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>unused</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.NotRegistered</code> </b> - The target instance is not registered with the target group.</p> </li> <li> <p> <b> <code>Instance.NotInUse</code> </b> - The target group is not used by any load balancer, or the target instance is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <b> <code>Instance.IpUnusable</code> </b> - The target IP address is reserved for use by a Lightsail load balancer.</p> </li> <li> <p> <b> <code>Instance.InvalidState</code> </b> - The target is in the stopped or terminated state.</p> </li> </ul> <p>If <b> <code>instanceHealth</code> </b> is <code>draining</code>, the <b> <code>instanceHealthReason</code> </b> value can be one of the following:</p> <ul> <li> <p> <b> <code>Instance.DeregistrationInProgress</code> </b> - The target instance is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceHealthSummary',
    description: 'Describes information about the health of the instance.',
  },
)

export type InstanceHealthSummary = Static<typeof InstanceHealthSummarySchema>

export const InstanceHealthSummaryListSchema = Type.Array(InstanceHealthSummarySchema, {
  ref: 'InstanceHealthSummaryList',
})

export type InstanceHealthSummaryList = Static<typeof InstanceHealthSummaryListSchema>

export const LoadBalancerTlsCertificateSummarySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the SSL/TLS certificate.' }),
      ]),
    ),
    isAttached: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificateSummary',
    description: 'Provides a summary of SSL/TLS certificate metadata.',
  },
)

export type LoadBalancerTlsCertificateSummary = Static<
  typeof LoadBalancerTlsCertificateSummarySchema
>

export const LoadBalancerTlsCertificateSummaryListSchema = Type.Array(
  LoadBalancerTlsCertificateSummarySchema,
  { ref: 'LoadBalancerTlsCertificateSummaryList' },
)

export type LoadBalancerTlsCertificateSummaryList = Static<
  typeof LoadBalancerTlsCertificateSummaryListSchema
>

export const LoadBalancerConfigurationOptionsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'LoadBalancerConfigurationOptions',
})

export type LoadBalancerConfigurationOptions = Static<typeof LoadBalancerConfigurationOptionsSchema>

export const LoadBalancerSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the load balancer (e.g., <code>my-load-balancer</code>).',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the load balancer.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The date when your load balancer was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'The AWS Region where your load balancer was created (e.g., <code>us-east-2a</code>). Lightsail automatically creates your load balancer across Availability Zones.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type (e.g., <code>LoadBalancer</code>.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    dnsName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The DNS name of your Lightsail load balancer.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        LoadBalancerStateSchema,
        Type.Any({ description: 'The status of your load balancer. Valid values are below.' }),
      ]),
    ),
    protocol: Type.Optional(
      Type.Intersect([
        LoadBalancerProtocolSchema,
        Type.Any({
          description:
            "<p>The protocol you have enabled for your load balancer. Valid values are below.</p> <p>You can't just have <code>HTTP_HTTPS</code>, but you can have just <code>HTTP</code>.</p>",
        }),
      ]),
    ),
    publicPorts: Type.Optional(
      Type.Intersect([
        PortListSchema,
        Type.Any({
          description:
            'An array of public port settings for your load balancer. For HTTP, use port 80. For HTTPS, use port 443.',
        }),
      ]),
    ),
    healthCheckPath: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The path you specified to perform your health checks. If no path is specified, the load balancer tries to make a request to the default (root) page.',
        }),
      ]),
    ),
    instancePort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "The port where the load balancer will direct traffic to your Lightsail instances. For HTTP traffic, it's port 80. For HTTPS traffic, it's port 443.",
        }),
      ]),
    ),
    instanceHealthSummary: Type.Optional(
      Type.Intersect([
        InstanceHealthSummaryListSchema,
        Type.Any({
          description:
            'An array of InstanceHealthSummary objects describing the health of the load balancer.',
        }),
      ]),
    ),
    tlsCertificateSummaries: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateSummaryListSchema,
        Type.Any({
          description:
            'An array of LoadBalancerTlsCertificateSummary objects that provide additional information about the SSL/TLS certificates. For example, if <code>true</code>, the certificate is attached to the load balancer.',
        }),
      ]),
    ),
    configurationOptions: Type.Optional(
      Type.Intersect([
        LoadBalancerConfigurationOptionsSchema,
        Type.Any({
          description:
            'A string to string map of the configuration options for your load balancer. Valid values are listed below.',
        }),
      ]),
    ),
    ipAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            '<p>The IP address type of the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
        }),
      ]),
    ),
    httpsRedirectionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.',
        }),
      ]),
    ),
    tlsPolicyName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the TLS security policy for the load balancer.' }),
      ]),
    ),
  },
  { ref: 'LoadBalancer', description: 'Describes a load balancer.' },
)

export type LoadBalancer = Static<typeof LoadBalancerSchema>

export const GetLoadBalancerResultSchema = Type.Object(
  {
    loadBalancer: Type.Optional(
      Type.Intersect([
        LoadBalancerSchema,
        Type.Any({ description: 'An object containing information about your load balancer.' }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancerResult' },
)

export type GetLoadBalancerResult = Static<typeof GetLoadBalancerResultSchema>

export const GetLoadBalancerRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
  },
  { ref: 'GetLoadBalancerRequest' },
)

export type GetLoadBalancerRequest = Static<typeof GetLoadBalancerRequestSchema>

export const LoadBalancerMetricNameSchema = Type.Union(
  [
    Type.Literal('ClientTLSNegotiationErrorCount'),
    Type.Literal('HealthyHostCount'),
    Type.Literal('UnhealthyHostCount'),
    Type.Literal('HTTPCode_LB_4XX_Count'),
    Type.Literal('HTTPCode_LB_5XX_Count'),
    Type.Literal('HTTPCode_Instance_2XX_Count'),
    Type.Literal('HTTPCode_Instance_3XX_Count'),
    Type.Literal('HTTPCode_Instance_4XX_Count'),
    Type.Literal('HTTPCode_Instance_5XX_Count'),
    Type.Literal('InstanceResponseTime'),
    Type.Literal('RejectedConnectionCount'),
    Type.Literal('RequestCount'),
  ],
  { ref: 'LoadBalancerMetricName' },
)

export type LoadBalancerMetricName = Static<typeof LoadBalancerMetricNameSchema>

export const GetLoadBalancerMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        LoadBalancerMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned.' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancerMetricDataResult' },
)

export type GetLoadBalancerMetricDataResult = Static<typeof GetLoadBalancerMetricDataResultSchema>

export const GetLoadBalancerMetricDataRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the load balancer.' }),
    ]),
    metricName: Type.Intersect([
      LoadBalancerMetricNameSchema,
      Type.Any({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid load balancer metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>ClientTLSNegotiationErrorCount</code> </b> - The number of TLS connections initiated by the client that did not establish a session with the load balancer due to a TLS error generated by the load balancer. Possible causes include a mismatch of ciphers or protocols.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HealthyHostCount</code> </b> - The number of target instances that are considered healthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_2XX_Count</code> </b> - The number of HTTP 2XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_3XX_Count</code> </b> - The number of HTTP 3XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_4XX_Count</code> </b> - The number of HTTP 4XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_5XX_Count</code> </b> - The number of HTTP 5XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_4XX_Count</code> </b> - The number of HTTP 4XX client error codes that originated from the load balancer. Client errors are generated when requests are malformed or incomplete. These requests were not received by the target instance. This count does not include response codes generated by the target instances.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_5XX_Count</code> </b> - The number of HTTP 5XX server error codes that originated from the load balancer. This does not include any response codes generated by the target instance. This metric is reported if there are no healthy instances attached to the load balancer, or if the request rate exceeds the capacity of the instances (spillover) or the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>InstanceResponseTime</code> </b> - The time elapsed, in seconds, after the request leaves the load balancer until a response from the target instance is received.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>RejectedConnectionCount</code> </b> - The number of connections that were rejected because the load balancer had reached its maximum number of connections.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>RequestCount</code> </b> - The number of requests processed over IPv4. This count includes only the requests with a response generated by a target instance of the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>UnhealthyHostCount</code> </b> - The number of target instances that are considered unhealthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>',
      }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({ description: 'The granularity, in seconds, of the returned data points.' }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The start time of the period.' }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The end time of the period.' }),
    ]),
    unit: Type.Intersect([
      MetricUnitSchema,
      Type.Any({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetLoadBalancerMetricDataRequest' },
)

export type GetLoadBalancerMetricDataRequest = Static<typeof GetLoadBalancerMetricDataRequestSchema>

export const LoadBalancerTlsCertificateStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('ISSUED'),
    Type.Literal('INACTIVE'),
    Type.Literal('EXPIRED'),
    Type.Literal('VALIDATION_TIMED_OUT'),
    Type.Literal('REVOKED'),
    Type.Literal('FAILED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'LoadBalancerTlsCertificateStatus' },
)

export type LoadBalancerTlsCertificateStatus = Static<typeof LoadBalancerTlsCertificateStatusSchema>

export const LoadBalancerTlsCertificateDomainStatusSchema = Type.Union(
  [Type.Literal('PENDING_VALIDATION'), Type.Literal('FAILED'), Type.Literal('SUCCESS')],
  { ref: 'LoadBalancerTlsCertificateDomainStatus' },
)

export type LoadBalancerTlsCertificateDomainStatus = Static<
  typeof LoadBalancerTlsCertificateDomainStatusSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('STARTED'), Type.Literal('FAILED')],
  { ref: 'LoadBalancerTlsCertificateDnsRecordCreationStateCode' },
)

export type LoadBalancerTlsCertificateDnsRecordCreationStateCode = Static<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema
>

export const LoadBalancerTlsCertificateDnsRecordCreationStateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema,
        Type.Any({
          description:
            '<p>The status code for the automated DNS record creation.</p> <p>Following are the possible values:</p> <ul> <li> <p> <code>SUCCEEDED</code> - The validation records were successfully added.</p> </li> <li> <p> <code>STARTED</code> - The automatic DNS record creation has started.</p> </li> <li> <p> <code>FAILED</code> - The validation record addition failed.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message that describes the reason for the status code.' }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificateDnsRecordCreationState',
    description:
      'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
  },
)

export type LoadBalancerTlsCertificateDnsRecordCreationState = Static<
  typeof LoadBalancerTlsCertificateDnsRecordCreationStateSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A fully qualified domain name in the certificate. For example, <code>example.com</code>.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The type of validation record. For example, <code>CNAME</code> for domain validation.',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'The value for that type.' })]),
    ),
    validationStatus: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDomainStatusSchema,
        Type.Any({ description: 'The validation status. Valid values are listed below.' }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description: 'The domain name against which your SSL/TLS certificate was validated.',
        }),
      ]),
    ),
    dnsRecordCreationState: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDnsRecordCreationStateSchema,
        Type.Any({
          description:
            'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of a domain to validate domain ownership.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificateDomainValidationRecord',
    description: 'Describes the validation record of each domain name in the SSL/TLS certificate.',
  },
)

export type LoadBalancerTlsCertificateDomainValidationRecord = Static<
  typeof LoadBalancerTlsCertificateDomainValidationRecordSchema
>

export const LoadBalancerTlsCertificateDomainValidationRecordListSchema = Type.Array(
  LoadBalancerTlsCertificateDomainValidationRecordSchema,
  { ref: 'LoadBalancerTlsCertificateDomainValidationRecordList' },
)

export type LoadBalancerTlsCertificateDomainValidationRecordList = Static<
  typeof LoadBalancerTlsCertificateDomainValidationRecordListSchema
>

export const LoadBalancerTlsCertificateFailureReasonSchema = Type.Union(
  [
    Type.Literal('NO_AVAILABLE_CONTACTS'),
    Type.Literal('ADDITIONAL_VERIFICATION_REQUIRED'),
    Type.Literal('DOMAIN_NOT_ALLOWED'),
    Type.Literal('INVALID_PUBLIC_DOMAIN'),
    Type.Literal('OTHER'),
  ],
  { ref: 'LoadBalancerTlsCertificateFailureReason' },
)

export type LoadBalancerTlsCertificateFailureReason = Static<
  typeof LoadBalancerTlsCertificateFailureReasonSchema
>

export const LoadBalancerTlsCertificateRenewalStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_AUTO_RENEWAL'),
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('SUCCESS'),
    Type.Literal('FAILED'),
  ],
  { ref: 'LoadBalancerTlsCertificateRenewalStatus' },
)

export type LoadBalancerTlsCertificateRenewalStatus = Static<
  typeof LoadBalancerTlsCertificateRenewalStatusSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The fully qualified domain name in the certificate request.' }),
      ]),
    ),
    validationStatus: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDomainStatusSchema,
        Type.Any({
          description: 'The status of the domain validation. Valid values are listed below.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificateDomainValidationOption',
    description:
      'Contains information about the domain names on an SSL/TLS certificate that you will use to validate domain ownership.',
  },
)

export type LoadBalancerTlsCertificateDomainValidationOption = Static<
  typeof LoadBalancerTlsCertificateDomainValidationOptionSchema
>

export const LoadBalancerTlsCertificateDomainValidationOptionListSchema = Type.Array(
  LoadBalancerTlsCertificateDomainValidationOptionSchema,
  { ref: 'LoadBalancerTlsCertificateDomainValidationOptionList' },
)

export type LoadBalancerTlsCertificateDomainValidationOptionList = Static<
  typeof LoadBalancerTlsCertificateDomainValidationOptionListSchema
>

export const LoadBalancerTlsCertificateRenewalSummarySchema = Type.Object(
  {
    renewalStatus: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateRenewalStatusSchema,
        Type.Any({
          description:
            "<p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names of the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names of the certificate. You must take action to validate these domain names or the certificate won't be renewed. Check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
        }),
      ]),
    ),
    domainValidationOptions: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDomainValidationOptionListSchema,
        Type.Any({
          description:
            "Contains information about the validation of each domain name in the certificate, as it pertains to Lightsail's managed renewal. This is different from the initial validation that occurs as a result of the RequestCertificate request.",
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificateRenewalSummary',
    description:
      "<p>Contains information about the status of Lightsail's managed renewal for the certificate.</p> <p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names in the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names in the certificate. You must take action to validate these domain names or the certificate won't be renewed. If you used DNS validation, check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
  },
)

export type LoadBalancerTlsCertificateRenewalSummary = Static<
  typeof LoadBalancerTlsCertificateRenewalSummarySchema
>

export const LoadBalancerTlsCertificateRevocationReasonSchema = Type.Union(
  [
    Type.Literal('UNSPECIFIED'),
    Type.Literal('KEY_COMPROMISE'),
    Type.Literal('CA_COMPROMISE'),
    Type.Literal('AFFILIATION_CHANGED'),
    Type.Literal('SUPERCEDED'),
    Type.Literal('CESSATION_OF_OPERATION'),
    Type.Literal('CERTIFICATE_HOLD'),
    Type.Literal('REMOVE_FROM_CRL'),
    Type.Literal('PRIVILEGE_WITHDRAWN'),
    Type.Literal('A_A_COMPROMISE'),
  ],
  { ref: 'LoadBalancerTlsCertificateRevocationReason' },
)

export type LoadBalancerTlsCertificateRevocationReason = Static<
  typeof LoadBalancerTlsCertificateRevocationReasonSchema
>

export const LoadBalancerTlsCertificateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the SSL/TLS certificate (e.g., <code>my-certificate</code>).',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the SSL/TLS certificate.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about your Lightsail load balancer or SSL/TLS certificate. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The time when you created your SSL/TLS certificate.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'The Amazon Web Services Region and Availability Zone where you created your certificate.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            '<p>The resource type (e.g., <code>LoadBalancerTlsCertificate</code>).</p> <ul> <li> <p> <b> <code>Instance</code> </b> - A Lightsail instance (a virtual private server)</p> </li> <li> <p> <b> <code>StaticIp</code> </b> - A static IP address</p> </li> <li> <p> <b> <code>KeyPair</code> </b> - The key pair used to connect to a Lightsail instance</p> </li> <li> <p> <b> <code>InstanceSnapshot</code> </b> - A Lightsail instance snapshot</p> </li> <li> <p> <b> <code>Domain</code> </b> - A DNS zone</p> </li> <li> <p> <b> <code>PeeredVpc</code> </b> - A peered VPC</p> </li> <li> <p> <b> <code>LoadBalancer</code> </b> - A Lightsail load balancer</p> </li> <li> <p> <b> <code>LoadBalancerTlsCertificate</code> </b> - An SSL/TLS certificate associated with a Lightsail load balancer</p> </li> <li> <p> <b> <code>Disk</code> </b> - A Lightsail block storage disk</p> </li> <li> <p> <b> <code>DiskSnapshot</code> </b> - A block storage disk snapshot</p> </li> </ul>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    loadBalancerName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The load balancer name where your SSL/TLS certificate is attached.',
        }),
      ]),
    ),
    isAttached: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When <code>true</code>, the SSL/TLS certificate is attached to the Lightsail load balancer.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateStatusSchema,
        Type.Any({
          description: 'The validation status of the SSL/TLS certificate. Valid values are below.',
        }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The domain name for your SSL/TLS certificate.' }),
      ]),
    ),
    domainValidationRecords: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateDomainValidationRecordListSchema,
        Type.Any({
          description:
            'An array of LoadBalancerTlsCertificateDomainValidationRecord objects describing the records.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateFailureReasonSchema,
        Type.Any({
          description:
            '<p>The validation failure reason, if any, of the certificate.</p> <p>The following failure reasons are possible:</p> <ul> <li> <p> <b> <code>NO_AVAILABLE_CONTACTS</code> </b> - This failure applies to email validation, which is not available for Lightsail certificates.</p> </li> <li> <p> <b> <code>ADDITIONAL_VERIFICATION_REQUIRED</code> </b> - Lightsail requires additional information to process this certificate request. This can happen as a fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To provide the required information, use the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> to contact AWS Support.</p> <note> <p>You cannot request a certificate for Amazon-owned domain names such as those ending in amazonaws.com, cloudfront.net, or elasticbeanstalk.com.</p> </note> </li> <li> <p> <b> <code>DOMAIN_NOT_ALLOWED</code> </b> - One or more of the domain names in the certificate request was reported as an unsafe domain by <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a>. To correct the problem, search for your domain name on the <a href="https://www.virustotal.com/gui/home/url">VirusTotal</a> website. If your domain is reported as suspicious, see <a href="https://developers.google.com/web/fundamentals/security/hacked">Google Help for Hacked Websites</a> to learn what you can do.</p> <p>If you believe that the result is a false positive, notify the organization that is reporting the domain. VirusTotal is an aggregate of several antivirus and URL scanners and cannot remove your domain from a block list itself. After you correct the problem and the VirusTotal registry has been updated, request a new certificate.</p> <p>If you see this error and your domain is not included in the VirusTotal list, visit the <a href="https://console.aws.amazon.com/support/home">AWS Support Center</a> and create a case.</p> </li> <li> <p> <b> <code>INVALID_PUBLIC_DOMAIN</code> </b> - One or more of the domain names in the certificate request is not valid. Typically, this is because a domain name in the request is not a valid top-level domain. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request, and ensure that all domain names in the request are for valid top-level domains. For example, you cannot request a certificate for <code>example.invalidpublicdomain</code> because <code>invalidpublicdomain</code> is not a valid top-level domain.</p> </li> <li> <p> <b> <code>OTHER</code> </b> - Typically, this failure occurs when there is a typographical error in one or more of the domain names in the certificate request. Try to request a certificate again, correcting any spelling errors or typos that were in the failed request. </p> </li> </ul>',
        }),
      ]),
    ),
    issuedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The time when the SSL/TLS certificate was issued.' }),
      ]),
    ),
    issuer: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The issuer of the certificate.' }),
      ]),
    ),
    keyAlgorithm: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The algorithm used to generate the key pair (the public and private key).',
        }),
      ]),
    ),
    notAfter: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the SSL/TLS certificate expires.' }),
      ]),
    ),
    notBefore: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the SSL/TLS certificate is first valid.' }),
      ]),
    ),
    renewalSummary: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateRenewalSummarySchema,
        Type.Any({
          description:
            'An object that describes the status of the certificate renewal managed by Lightsail.',
        }),
      ]),
    ),
    revocationReason: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateRevocationReasonSchema,
        Type.Any({
          description:
            'The reason the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
        }),
      ]),
    ),
    revokedAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the certificate was revoked. This value is present only when the certificate status is <code>REVOKED</code>.',
        }),
      ]),
    ),
    serial: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The serial number of the certificate.' }),
      ]),
    ),
    signatureAlgorithm: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The algorithm that was used to sign the certificate.' }),
      ]),
    ),
    subject: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the entity that is associated with the public key contained in the certificate.',
        }),
      ]),
    ),
    subjectAlternativeNames: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsCertificate',
    description:
      '<p>Describes a load balancer SSL/TLS certificate.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p>',
  },
)

export type LoadBalancerTlsCertificate = Static<typeof LoadBalancerTlsCertificateSchema>

export const LoadBalancerTlsCertificateListSchema = Type.Array(LoadBalancerTlsCertificateSchema, {
  ref: 'LoadBalancerTlsCertificateList',
})

export type LoadBalancerTlsCertificateList = Static<typeof LoadBalancerTlsCertificateListSchema>

export const GetLoadBalancerTlsCertificatesResultSchema = Type.Object(
  {
    tlsCertificates: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsCertificateListSchema,
        Type.Any({
          description:
            'An array of LoadBalancerTlsCertificate objects describing your SSL/TLS certificates.',
        }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancerTlsCertificatesResult' },
)

export type GetLoadBalancerTlsCertificatesResult = Static<
  typeof GetLoadBalancerTlsCertificatesResultSchema
>

export const GetLoadBalancerTlsCertificatesRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the load balancer you associated with your SSL/TLS certificate.',
      }),
    ]),
  },
  { ref: 'GetLoadBalancerTlsCertificatesRequest' },
)

export type GetLoadBalancerTlsCertificatesRequest = Static<
  typeof GetLoadBalancerTlsCertificatesRequestSchema
>

export const LoadBalancerTlsPolicySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the TLS security policy.' }),
      ]),
    ),
    isDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether the TLS security policy is the default.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the TLS security policy.' }),
      ]),
    ),
    protocols: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The protocols used in a given TLS security policy.' }),
      ]),
    ),
    ciphers: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>The ciphers used by the TLS security policy.</p> <p>The ciphers are listed in order of preference.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LoadBalancerTlsPolicy',
    description:
      '<p>Describes the TLS security policies that are available for Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export type LoadBalancerTlsPolicy = Static<typeof LoadBalancerTlsPolicySchema>

export const LoadBalancerTlsPolicyListSchema = Type.Array(LoadBalancerTlsPolicySchema, {
  ref: 'LoadBalancerTlsPolicyList',
})

export type LoadBalancerTlsPolicyList = Static<typeof LoadBalancerTlsPolicyListSchema>

export const GetLoadBalancerTlsPoliciesResultSchema = Type.Object(
  {
    tlsPolicies: Type.Optional(
      Type.Intersect([
        LoadBalancerTlsPolicyListSchema,
        Type.Any({
          description:
            'An array of objects that describe the TLS security policies that are available.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancerTlsPolicies</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancerTlsPoliciesResult' },
)

export type GetLoadBalancerTlsPoliciesResult = Static<typeof GetLoadBalancerTlsPoliciesResultSchema>

export const GetLoadBalancerTlsPoliciesRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancerTlsPolicies</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancerTlsPoliciesRequest' },
)

export type GetLoadBalancerTlsPoliciesRequest = Static<
  typeof GetLoadBalancerTlsPoliciesRequestSchema
>

export const LoadBalancerListSchema = Type.Array(LoadBalancerSchema, { ref: 'LoadBalancerList' })

export type LoadBalancerList = Static<typeof LoadBalancerListSchema>

export const GetLoadBalancersResultSchema = Type.Object(
  {
    loadBalancers: Type.Optional(
      Type.Intersect([
        LoadBalancerListSchema,
        Type.Any({
          description: 'An array of LoadBalancer objects describing your load balancers.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetLoadBalancers</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancersResult' },
)

export type GetLoadBalancersResult = Static<typeof GetLoadBalancersResultSchema>

export const GetLoadBalancersRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancers</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetLoadBalancersRequest' },
)

export type GetLoadBalancersRequest = Static<typeof GetLoadBalancersRequestSchema>

export const GetOperationResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'GetOperationResult' },
)

export type GetOperationResult = Static<typeof GetOperationResultSchema>

export const GetOperationRequestSchema = Type.Object(
  {
    operationId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'A GUID used to identify the operation.' }),
    ]),
  },
  { ref: 'GetOperationRequest' },
)

export type GetOperationRequest = Static<typeof GetOperationRequestSchema>

export const GetOperationsResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperations</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetOperationsResult' },
)

export type GetOperationsResult = Static<typeof GetOperationsResultSchema>

export const GetOperationsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperations</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetOperationsRequest' },
)

export type GetOperationsRequest = Static<typeof GetOperationsRequestSchema>

export const GetOperationsForResourceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
    nextPageCount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>(Deprecated) Returns the number of pages of results that remain.</p> <note> <p>In releases prior to June 12, 2017, this parameter returned <code>null</code> by the API. It is now deprecated, and the API returns the <code>next page token</code> parameter instead.</p> </note>',
          deprecated: true,
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetOperationsForResource</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetOperationsForResourceResult' },
)

export type GetOperationsForResourceResult = Static<typeof GetOperationsForResourceResultSchema>

export const GetOperationsForResourceRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the resource for which you are requesting information.',
      }),
    ]),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperationsForResource</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetOperationsForResourceRequest' },
)

export type GetOperationsForResourceRequest = Static<typeof GetOperationsForResourceRequestSchema>

export const AvailabilityZoneSchema = Type.Object(
  {
    zoneName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the Availability Zone. The format is <code>us-east-2a</code> (case-sensitive).',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The state of the Availability Zone.' }),
      ]),
    ),
  },
  {
    ref: 'AvailabilityZone',
    description:
      'Describes an Availability Zone. This is returned only as part of a <code>GetRegions</code> request.',
  },
)

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZoneListSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZoneList',
})

export type AvailabilityZoneList = Static<typeof AvailabilityZoneListSchema>

export const RegionSchema = Type.Object(
  {
    continentCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The continent code (e.g., <code>NA</code>, meaning North America).',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the Amazon Web Services Region (e.g., <code>This region is recommended to serve users in the eastern United States and eastern Canada</code>).',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The display name (e.g., <code>Ohio</code>).' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The region name (e.g., <code>us-east-2</code>).' }),
      ]),
    ),
    availabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({
          description:
            'The Availability Zones. Follows the format <code>us-east-2a</code> (case-sensitive).',
        }),
      ]),
    ),
    relationalDatabaseAvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZoneListSchema,
        Type.Any({
          description:
            'The Availability Zones for databases. Follows the format <code>us-east-2a</code> (case-sensitive).',
        }),
      ]),
    ),
  },
  { ref: 'Region', description: 'Describes the Amazon Web Services Region.' },
)

export type Region = Static<typeof RegionSchema>

export const RegionListSchema = Type.Array(RegionSchema, { ref: 'RegionList' })

export type RegionList = Static<typeof RegionListSchema>

export const GetRegionsResultSchema = Type.Object(
  {
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about your get regions request.',
        }),
      ]),
    ),
  },
  { ref: 'GetRegionsResult' },
)

export type GetRegionsResult = Static<typeof GetRegionsResultSchema>

export const GetRegionsRequestSchema = Type.Object(
  {
    includeAvailabilityZones: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether to also include Availability Zones in your get regions request. Availability Zones are indicated with a letter: e.g., <code>us-east-2a</code>.',
        }),
      ]),
    ),
    includeRelationalDatabaseAvailabilityZones: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether to also include Availability Zones for databases in your get regions request. Availability Zones are indicated with a letter (e.g., <code>us-east-2a</code>).',
        }),
      ]),
    ),
  },
  { ref: 'GetRegionsRequest' },
)

export type GetRegionsRequest = Static<typeof GetRegionsRequestSchema>

export const RelationalDatabaseHardwareSchema = Type.Object(
  {
    cpuCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of vCPUs for the database.' }),
      ]),
    ),
    diskSizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the disk for the database.' }),
      ]),
    ),
    ramSizeInGb: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The amount of RAM in GB for the database.' }),
      ]),
    ),
  },
  { ref: 'RelationalDatabaseHardware', description: 'Describes the hardware of a database.' },
)

export type RelationalDatabaseHardware = Static<typeof RelationalDatabaseHardwareSchema>

export const PendingModifiedRelationalDatabaseValuesSchema = Type.Object(
  {
    masterUserPassword: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The password for the master user of the database.' }),
      ]),
    ),
    engineVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The database engine version.' })]),
    ),
    backupRetentionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether automated backup retention is enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'PendingModifiedRelationalDatabaseValues',
    description: 'Describes a pending database value modification.',
  },
)

export type PendingModifiedRelationalDatabaseValues = Static<
  typeof PendingModifiedRelationalDatabaseValuesSchema
>

export const RelationalDatabaseEndpointSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'Specifies the port that the database is listening on.' }),
      ]),
    ),
    address: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Specifies the DNS address of the database.' }),
      ]),
    ),
  },
  { ref: 'RelationalDatabaseEndpoint', description: 'Describes an endpoint for a database.' },
)

export type RelationalDatabaseEndpoint = Static<typeof RelationalDatabaseEndpointSchema>

export const PendingMaintenanceActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The type of pending database maintenance action.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Additional detail about the pending database maintenance action.',
        }),
      ]),
    ),
    currentApplyDate: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The effective date of the pending database maintenance action.' }),
      ]),
    ),
  },
  {
    ref: 'PendingMaintenanceAction',
    description: 'Describes a pending database maintenance action.',
  },
)

export type PendingMaintenanceAction = Static<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionListSchema = Type.Array(PendingMaintenanceActionSchema, {
  ref: 'PendingMaintenanceActionList',
})

export type PendingMaintenanceActionList = Static<typeof PendingMaintenanceActionListSchema>

export const RelationalDatabaseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The unique name of the database resource in Lightsail.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the database.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code for the database. Include this code in your email to support when you have questions about a database in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description: 'The timestamp when the database was created. Formatted in Unix time.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The Region name and Availability Zone where the database is located.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({
          description:
            'The Lightsail resource type for the database (for example, <code>RelationalDatabase</code>).',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    relationalDatabaseBlueprintId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The blueprint ID for the database. A blueprint describes the major engine version of a database.',
        }),
      ]),
    ),
    relationalDatabaseBundleId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The bundle ID for the database. A bundle describes the performance specifications for your database.',
        }),
      ]),
    ),
    masterDatabaseName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the master database created when the Lightsail database resource is created.',
        }),
      ]),
    ),
    hardware: Type.Optional(
      Type.Intersect([
        RelationalDatabaseHardwareSchema,
        Type.Any({ description: 'Describes the hardware of the database.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Describes the current state of the database.' }),
      ]),
    ),
    secondaryAvailabilityZone: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Describes the secondary Availability Zone of a high availability database.</p> <p>The secondary database is used for failover support of a high availability database.</p>',
        }),
      ]),
    ),
    backupRetentionEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether automated backup retention is enabled for the database.',
        }),
      ]),
    ),
    pendingModifiedValues: Type.Optional(
      Type.Intersect([
        PendingModifiedRelationalDatabaseValuesSchema,
        Type.Any({ description: 'Describes pending database value modifications.' }),
      ]),
    ),
    engine: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The database software (for example, <code>MySQL</code>).' }),
      ]),
    ),
    engineVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The database engine version (for example, <code>5.7.23</code>).',
        }),
      ]),
    ),
    latestRestorableTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The latest point in time to which the database can be restored. Formatted in Unix time.',
        }),
      ]),
    ),
    masterUsername: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The master user name of the database.' }),
      ]),
    ),
    parameterApplyStatus: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The status of parameter updates for the database.' }),
      ]),
    ),
    preferredBackupWindow: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The daily time range during which automated backups are created for the database (for example, <code>16:00-16:30</code>).',
        }),
      ]),
    ),
    preferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur on the database.</p> <p>In the format <code>ddd:hh24:mi-ddd:hh24:mi</code>. For example, <code>Tue:17:00-Tue:17:30</code>.</p>',
        }),
      ]),
    ),
    publiclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the database is publicly accessible.',
        }),
      ]),
    ),
    masterEndpoint: Type.Optional(
      Type.Intersect([
        RelationalDatabaseEndpointSchema,
        Type.Any({ description: 'The master endpoint for the database.' }),
      ]),
    ),
    pendingMaintenanceActions: Type.Optional(
      Type.Intersect([
        PendingMaintenanceActionListSchema,
        Type.Any({ description: 'Describes the pending maintenance actions for the database.' }),
      ]),
    ),
    caCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The certificate associated with the database.' }),
      ]),
    ),
  },
  { ref: 'RelationalDatabase', description: 'Describes a database.' },
)

export type RelationalDatabase = Static<typeof RelationalDatabaseSchema>

export const GetRelationalDatabaseResultSchema = Type.Object(
  {
    relationalDatabase: Type.Optional(
      Type.Intersect([
        RelationalDatabaseSchema,
        Type.Any({ description: 'An object describing the specified database.' }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseResult' },
)

export type GetRelationalDatabaseResult = Static<typeof GetRelationalDatabaseResultSchema>

export const GetRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database that you are looking up.' }),
    ]),
  },
  { ref: 'GetRelationalDatabaseRequest' },
)

export type GetRelationalDatabaseRequest = Static<typeof GetRelationalDatabaseRequestSchema>

export const RelationalDatabaseEngineSchema = Type.Literal('mysql', {
  ref: 'RelationalDatabaseEngine',
})

export type RelationalDatabaseEngine = Static<typeof RelationalDatabaseEngineSchema>

export const RelationalDatabaseBlueprintSchema = Type.Object(
  {
    blueprintId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID for the database blueprint.' }),
      ]),
    ),
    engine: Type.Optional(
      Type.Intersect([
        RelationalDatabaseEngineSchema,
        Type.Any({
          description:
            'The database software of the database blueprint (for example, <code>MySQL</code>).',
        }),
      ]),
    ),
    engineVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The database engine version for the database blueprint (for example, <code>5.7.23</code>).',
        }),
      ]),
    ),
    engineDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The description of the database engine for the database blueprint.',
        }),
      ]),
    ),
    engineVersionDescription: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The description of the database engine version for the database blueprint.',
        }),
      ]),
    ),
    isEngineDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the engine version is the default for the database blueprint.',
        }),
      ]),
    ),
  },
  {
    ref: 'RelationalDatabaseBlueprint',
    description:
      'Describes a database image, or blueprint. A blueprint describes the major engine version of a database.',
  },
)

export type RelationalDatabaseBlueprint = Static<typeof RelationalDatabaseBlueprintSchema>

export const RelationalDatabaseBlueprintListSchema = Type.Array(RelationalDatabaseBlueprintSchema, {
  ref: 'RelationalDatabaseBlueprintList',
})

export type RelationalDatabaseBlueprintList = Static<typeof RelationalDatabaseBlueprintListSchema>

export const GetRelationalDatabaseBlueprintsResultSchema = Type.Object(
  {
    blueprints: Type.Optional(
      Type.Intersect([
        RelationalDatabaseBlueprintListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database blueprints request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBlueprints</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseBlueprintsResult' },
)

export type GetRelationalDatabaseBlueprintsResult = Static<
  typeof GetRelationalDatabaseBlueprintsResultSchema
>

export const GetRelationalDatabaseBlueprintsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseBlueprintsRequest' },
)

export type GetRelationalDatabaseBlueprintsRequest = Static<
  typeof GetRelationalDatabaseBlueprintsRequestSchema
>

export const RelationalDatabaseBundleSchema = Type.Object(
  {
    bundleId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the database bundle.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name for the database bundle.' }),
      ]),
    ),
    price: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({ description: 'The cost of the database bundle in US currency.' }),
      ]),
    ),
    ramSizeInGb: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'The amount of RAM in GB (for example, <code>2.0</code>) for the database bundle.',
        }),
      ]),
    ),
    diskSizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the disk for the database bundle.' }),
      ]),
    ),
    transferPerMonthInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The data transfer rate per month in GB for the database bundle.',
        }),
      ]),
    ),
    cpuCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of virtual CPUs (vCPUs) for the database bundle.' }),
      ]),
    ),
    isEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the database bundle is encrypted.',
        }),
      ]),
    ),
    isActive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the database bundle is active.',
        }),
      ]),
    ),
  },
  {
    ref: 'RelationalDatabaseBundle',
    description:
      'Describes a database bundle. A bundle describes the performance specifications of the database.',
  },
)

export type RelationalDatabaseBundle = Static<typeof RelationalDatabaseBundleSchema>

export const RelationalDatabaseBundleListSchema = Type.Array(RelationalDatabaseBundleSchema, {
  ref: 'RelationalDatabaseBundleList',
})

export type RelationalDatabaseBundleList = Static<typeof RelationalDatabaseBundleListSchema>

export const GetRelationalDatabaseBundlesResultSchema = Type.Object(
  {
    bundles: Type.Optional(
      Type.Intersect([
        RelationalDatabaseBundleListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database bundles request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseBundles</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseBundlesResult' },
)

export type GetRelationalDatabaseBundlesResult = Static<
  typeof GetRelationalDatabaseBundlesResultSchema
>

export const GetRelationalDatabaseBundlesRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
    includeInactive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseBundlesRequest' },
)

export type GetRelationalDatabaseBundlesRequest = Static<
  typeof GetRelationalDatabaseBundlesRequestSchema
>

export const RelationalDatabaseEventSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The database that the database event relates to.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the database event was created.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message of the database event.' }),
      ]),
    ),
    eventCategories: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The category that the database event belongs to.' }),
      ]),
    ),
  },
  { ref: 'RelationalDatabaseEvent', description: 'Describes an event for a database.' },
)

export type RelationalDatabaseEvent = Static<typeof RelationalDatabaseEventSchema>

export const RelationalDatabaseEventListSchema = Type.Array(RelationalDatabaseEventSchema, {
  ref: 'RelationalDatabaseEventList',
})

export type RelationalDatabaseEventList = Static<typeof RelationalDatabaseEventListSchema>

export const GetRelationalDatabaseEventsResultSchema = Type.Object(
  {
    relationalDatabaseEvents: Type.Optional(
      Type.Intersect([
        RelationalDatabaseEventListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database events request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseEvents</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseEventsResult' },
)

export type GetRelationalDatabaseEventsResult = Static<
  typeof GetRelationalDatabaseEventsResultSchema
>

export const GetRelationalDatabaseEventsRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database from which to get events.' }),
    ]),
    durationInMinutes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of minutes in the past from which to retrieve events. For example, to get all events from the past 2 hours, enter 120.</p> <p>Default: <code>60</code> </p> <p>The minimum is 1 and the maximum is 14 days (20160 minutes).</p>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseEvents</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseEventsRequest' },
)

export type GetRelationalDatabaseEventsRequest = Static<
  typeof GetRelationalDatabaseEventsRequestSchema
>

export const LogEventSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the database log event was created.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The message of the database log event.' }),
      ]),
    ),
  },
  { ref: 'LogEvent', description: 'Describes a database log event.' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const LogEventListSchema = Type.Array(LogEventSchema, { ref: 'LogEventList' })

export type LogEventList = Static<typeof LogEventListSchema>

export const GetRelationalDatabaseLogEventsResultSchema = Type.Object(
  {
    resourceLogEvents: Type.Optional(
      Type.Intersect([
        LogEventListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database log events request.',
        }),
      ]),
    ),
    nextBackwardToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for advancing to the previous page of results from your get relational database log events request.',
        }),
      ]),
    ),
    nextForwardToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for advancing to the next page of results from your get relational database log events request.',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseLogEventsResult' },
)

export type GetRelationalDatabaseLogEventsResult = Static<
  typeof GetRelationalDatabaseLogEventsResultSchema
>

export const GetRelationalDatabaseLogEventsRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database for which to get log events.' }),
    ]),
    logStreamName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The name of the log stream.</p> <p>Use the <code>get relational database log streams</code> operation to get a list of available log streams.</p>',
      }),
    ]),
    startTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The start of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            '<p>The end of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
        }),
      ]),
    ),
    startFromHead: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Parameter to specify if the log should start from head or tail. If <code>true</code> is specified, the log event starts from the head of the log. If <code>false</code> is specified, the log event starts from the tail of the log.</p> <note> <p>For PostgreSQL, the default value of <code>false</code> is the only option available.</p> </note>',
        }),
      ]),
    ),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next or previous page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseLogEvents</code> request. If your results are paginated, the response will return a next forward token and/or next backward token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseLogEventsRequest' },
)

export type GetRelationalDatabaseLogEventsRequest = Static<
  typeof GetRelationalDatabaseLogEventsRequestSchema
>

export const GetRelationalDatabaseLogStreamsResultSchema = Type.Object(
  {
    logStreams: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database log streams request.',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseLogStreamsResult' },
)

export type GetRelationalDatabaseLogStreamsResult = Static<
  typeof GetRelationalDatabaseLogStreamsResultSchema
>

export const GetRelationalDatabaseLogStreamsRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database for which to get log streams.' }),
    ]),
  },
  { ref: 'GetRelationalDatabaseLogStreamsRequest' },
)

export type GetRelationalDatabaseLogStreamsRequest = Static<
  typeof GetRelationalDatabaseLogStreamsRequestSchema
>

export const GetRelationalDatabaseMasterUserPasswordResultSchema = Type.Object(
  {
    masterUserPassword: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description: 'The master user password for the <code>password version</code> specified.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the specified version of the master user password was created.',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseMasterUserPasswordResult' },
)

export type GetRelationalDatabaseMasterUserPasswordResult = Static<
  typeof GetRelationalDatabaseMasterUserPasswordResultSchema
>

export const RelationalDatabasePasswordVersionSchema = Type.Union(
  [Type.Literal('CURRENT'), Type.Literal('PREVIOUS'), Type.Literal('PENDING')],
  { ref: 'RelationalDatabasePasswordVersion' },
)

export type RelationalDatabasePasswordVersion = Static<
  typeof RelationalDatabasePasswordVersionSchema
>

export const GetRelationalDatabaseMasterUserPasswordRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of your database for which to get the master user password.',
      }),
    ]),
    passwordVersion: Type.Optional(
      Type.Intersect([
        RelationalDatabasePasswordVersionSchema,
        Type.Any({
          description:
            '<p>The password version to return.</p> <p>Specifying <code>CURRENT</code> or <code>PREVIOUS</code> returns the current or previous passwords respectively. Specifying <code>PENDING</code> returns the newest version of the password that will rotate to <code>CURRENT</code>. After the <code>PENDING</code> password rotates to <code>CURRENT</code>, the <code>PENDING</code> password is no longer available.</p> <p>Default: <code>CURRENT</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseMasterUserPasswordRequest' },
)

export type GetRelationalDatabaseMasterUserPasswordRequest = Static<
  typeof GetRelationalDatabaseMasterUserPasswordRequestSchema
>

export const RelationalDatabaseMetricNameSchema = Type.Union(
  [
    Type.Literal('CPUUtilization'),
    Type.Literal('DatabaseConnections'),
    Type.Literal('DiskQueueDepth'),
    Type.Literal('FreeStorageSpace'),
    Type.Literal('NetworkReceiveThroughput'),
    Type.Literal('NetworkTransmitThroughput'),
  ],
  { ref: 'RelationalDatabaseMetricName' },
)

export type RelationalDatabaseMetricName = Static<typeof RelationalDatabaseMetricNameSchema>

export const GetRelationalDatabaseMetricDataResultSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        RelationalDatabaseMetricNameSchema,
        Type.Any({ description: 'The name of the metric returned.' }),
      ]),
    ),
    metricData: Type.Optional(
      Type.Intersect([
        MetricDatapointListSchema,
        Type.Any({ description: 'An array of objects that describe the metric data returned.' }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseMetricDataResult' },
)

export type GetRelationalDatabaseMetricDataResult = Static<
  typeof GetRelationalDatabaseMetricDataResultSchema
>

export const GetRelationalDatabaseMetricDataRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database from which to get metric data.' }),
    ]),
    metricName: Type.Intersect([
      RelationalDatabaseMetricNameSchema,
      Type.Any({
        description:
          '<p>The metric for which you want to return information.</p> <p>Valid relational database metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value. All relational database metric data is available in 1-minute (60 seconds) granularity.</p> <ul> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of CPU utilization currently in use on the database.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>DatabaseConnections</code> </b> - The number of database connections in use.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>DiskQueueDepth</code> </b> - The number of outstanding IOs (read/write requests) that are waiting to access the disk.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>FreeStorageSpace</code> </b> - The amount of available storage space.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkReceiveThroughput</code> </b> - The incoming (Receive) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> <li> <p> <b> <code>NetworkTransmitThroughput</code> </b> - The outgoing (Transmit) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> </ul>',
      }),
    ]),
    period: Type.Intersect([
      MetricPeriodSchema,
      Type.Any({
        description:
          '<p>The granularity, in seconds, of the returned data points.</p> <p>All relational database metric data is available in 1-minute (60 seconds) granularity.</p>',
      }),
    ]),
    startTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({
        description:
          '<p>The start of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>',
      }),
    ]),
    endTime: Type.Intersect([
      IsoDateSchema,
      Type.Any({
        description:
          '<p>The end of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>',
      }),
    ]),
    unit: Type.Intersect([
      MetricUnitSchema,
      Type.Any({
        description:
          'The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.',
      }),
    ]),
    statistics: Type.Intersect([
      MetricStatisticListSchema,
      Type.Any({
        description:
          '<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetRelationalDatabaseMetricDataRequest' },
)

export type GetRelationalDatabaseMetricDataRequest = Static<
  typeof GetRelationalDatabaseMetricDataRequestSchema
>

export const RelationalDatabaseParameterSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the valid range of values for the parameter.' }),
      ]),
    ),
    applyMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Indicates when parameter updates are applied.</p> <p>Can be <code>immediate</code> or <code>pending-reboot</code>.</p>',
        }),
      ]),
    ),
    applyType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the engine-specific parameter type.' }),
      ]),
    ),
    dataType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the valid data type for the parameter.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Provides a description of the parameter.' }),
      ]),
    ),
    isModifiable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the parameter can be modified.',
        }),
      ]),
    ),
    parameterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the name of the parameter.' }),
      ]),
    ),
    parameterValue: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Specifies the value of the parameter.' }),
      ]),
    ),
  },
  { ref: 'RelationalDatabaseParameter', description: 'Describes the parameters of a database.' },
)

export type RelationalDatabaseParameter = Static<typeof RelationalDatabaseParameterSchema>

export const RelationalDatabaseParameterListSchema = Type.Array(RelationalDatabaseParameterSchema, {
  ref: 'RelationalDatabaseParameterList',
})

export type RelationalDatabaseParameterList = Static<typeof RelationalDatabaseParameterListSchema>

export const GetRelationalDatabaseParametersResultSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Intersect([
        RelationalDatabaseParameterListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database parameters request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseParameters</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseParametersResult' },
)

export type GetRelationalDatabaseParametersResult = Static<
  typeof GetRelationalDatabaseParametersResultSchema
>

export const GetRelationalDatabaseParametersRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database for which to get parameters.' }),
    ]),
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseParameters</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseParametersRequest' },
)

export type GetRelationalDatabaseParametersRequest = Static<
  typeof GetRelationalDatabaseParametersRequestSchema
>

export const RelationalDatabaseSnapshotSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the database snapshot.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the database snapshot.' }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code for the database snapshot. Include this code in your email to support when you have questions about a database snapshot in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({ description: 'The timestamp when the database snapshot was created.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description:
            'The Region name and Availability Zone where the database snapshot is located.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The Lightsail resource type.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tag keys and optional values for the resource. For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.',
        }),
      ]),
    ),
    engine: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The software of the database snapshot (for example, <code>MySQL</code>)',
        }),
      ]),
    ),
    engineVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The database engine version for the database snapshot (for example, <code>5.7.23</code>).',
        }),
      ]),
    ),
    sizeInGb: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the disk in GB (for example, <code>32</code>) for the database snapshot.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The state of the database snapshot.' }),
      ]),
    ),
    fromRelationalDatabaseName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The name of the source database from which the database snapshot was created.',
        }),
      ]),
    ),
    fromRelationalDatabaseArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the database from which the database snapshot was created.',
        }),
      ]),
    ),
    fromRelationalDatabaseBundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The bundle ID of the database from which the database snapshot was created.',
        }),
      ]),
    ),
    fromRelationalDatabaseBlueprintId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The blueprint ID of the database from which the database snapshot was created. A blueprint describes the major engine version of a database.',
        }),
      ]),
    ),
  },
  { ref: 'RelationalDatabaseSnapshot', description: 'Describes a database snapshot.' },
)

export type RelationalDatabaseSnapshot = Static<typeof RelationalDatabaseSnapshotSchema>

export const GetRelationalDatabaseSnapshotResultSchema = Type.Object(
  {
    relationalDatabaseSnapshot: Type.Optional(
      Type.Intersect([
        RelationalDatabaseSnapshotSchema,
        Type.Any({ description: 'An object describing the specified database snapshot.' }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseSnapshotResult' },
)

export type GetRelationalDatabaseSnapshotResult = Static<
  typeof GetRelationalDatabaseSnapshotResultSchema
>

export const GetRelationalDatabaseSnapshotRequestSchema = Type.Object(
  {
    relationalDatabaseSnapshotName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the database snapshot for which to get information.' }),
    ]),
  },
  { ref: 'GetRelationalDatabaseSnapshotRequest' },
)

export type GetRelationalDatabaseSnapshotRequest = Static<
  typeof GetRelationalDatabaseSnapshotRequestSchema
>

export const RelationalDatabaseSnapshotListSchema = Type.Array(RelationalDatabaseSnapshotSchema, {
  ref: 'RelationalDatabaseSnapshotList',
})

export type RelationalDatabaseSnapshotList = Static<typeof RelationalDatabaseSnapshotListSchema>

export const GetRelationalDatabaseSnapshotsResultSchema = Type.Object(
  {
    relationalDatabaseSnapshots: Type.Optional(
      Type.Intersect([
        RelationalDatabaseSnapshotListSchema,
        Type.Any({
          description:
            'An object describing the result of your get relational database snapshots request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabaseSnapshots</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseSnapshotsResult' },
)

export type GetRelationalDatabaseSnapshotsResult = Static<
  typeof GetRelationalDatabaseSnapshotsResultSchema
>

export const GetRelationalDatabaseSnapshotsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabaseSnapshotsRequest' },
)

export type GetRelationalDatabaseSnapshotsRequest = Static<
  typeof GetRelationalDatabaseSnapshotsRequestSchema
>

export const RelationalDatabaseListSchema = Type.Array(RelationalDatabaseSchema, {
  ref: 'RelationalDatabaseList',
})

export type RelationalDatabaseList = Static<typeof RelationalDatabaseListSchema>

export const GetRelationalDatabasesResultSchema = Type.Object(
  {
    relationalDatabases: Type.Optional(
      Type.Intersect([
        RelationalDatabaseListSchema,
        Type.Any({
          description: 'An object describing the result of your get relational databases request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetRelationalDatabases</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabasesResult' },
)

export type GetRelationalDatabasesResult = Static<typeof GetRelationalDatabasesResultSchema>

export const GetRelationalDatabasesRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabases</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetRelationalDatabasesRequest' },
)

export type GetRelationalDatabasesRequest = Static<typeof GetRelationalDatabasesRequestSchema>

export const StaticIpSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The name of the static IP (e.g., <code>StaticIP-Ohio-EXAMPLE</code>).',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the static IP (e.g., <code>arn:aws:lightsail:us-east-2:123456789101:StaticIp/9cbb4a9e-f8e3-4dfe-b57e-12345EXAMPLE</code>).',
        }),
      ]),
    ),
    supportCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The support code. Include this code in your email to support when you have questions about an instance or another resource in Lightsail. This code enables our support team to look up your Lightsail information more easily.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp when the static IP was created (e.g., <code>1479735304.222</code>).',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        ResourceLocationSchema,
        Type.Any({
          description: 'The region and Availability Zone where the static IP was created.',
        }),
      ]),
    ),
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The resource type (usually <code>StaticIp</code>).' }),
      ]),
    ),
    ipAddress: Type.Optional(
      Type.Intersect([IpAddressSchema, Type.Any({ description: 'The static IP address.' })]),
    ),
    attachedTo: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The instance where the static IP is attached (e.g., <code>Amazon_Linux-1GB-Ohio-1</code>).',
        }),
      ]),
    ),
    isAttached: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'A Boolean value indicating whether the static IP is attached.' }),
      ]),
    ),
  },
  { ref: 'StaticIp', description: 'Describes a static IP.' },
)

export type StaticIp = Static<typeof StaticIpSchema>

export const GetStaticIpResultSchema = Type.Object(
  {
    staticIp: Type.Optional(
      Type.Intersect([
        StaticIpSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about the requested static IP.',
        }),
      ]),
    ),
  },
  { ref: 'GetStaticIpResult' },
)

export type GetStaticIpResult = Static<typeof GetStaticIpResultSchema>

export const GetStaticIpRequestSchema = Type.Object(
  {
    staticIpName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the static IP in Lightsail.' }),
    ]),
  },
  { ref: 'GetStaticIpRequest' },
)

export type GetStaticIpRequest = Static<typeof GetStaticIpRequestSchema>

export const StaticIpListSchema = Type.Array(StaticIpSchema, { ref: 'StaticIpList' })

export type StaticIpList = Static<typeof StaticIpListSchema>

export const GetStaticIpsResultSchema = Type.Object(
  {
    staticIps: Type.Optional(
      Type.Intersect([
        StaticIpListSchema,
        Type.Any({
          description:
            'An array of key-value pairs containing information about your get static IPs request.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>A next page token is not returned if there are no more results to display.</p> <p>To get the next page of results, perform another <code>GetStaticIps</code> request and specify the next page token using the <code>pageToken</code> parameter.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetStaticIpsResult' },
)

export type GetStaticIpsResult = Static<typeof GetStaticIpsResultSchema>

export const GetStaticIpsRequestSchema = Type.Object(
  {
    pageToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetStaticIps</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetStaticIpsRequest' },
)

export type GetStaticIpsRequest = Static<typeof GetStaticIpsRequestSchema>

export const ImportKeyPairResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'ImportKeyPairResult' },
)

export type ImportKeyPairResult = Static<typeof ImportKeyPairResultSchema>

export const ImportKeyPairRequestSchema = Type.Object(
  {
    keyPairName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the key pair for which you want to import the public key.',
      }),
    ]),
    publicKeyBase64: Type.Intersect([
      Base64Schema,
      Type.Any({ description: 'A base64-encoded public key of the <code>ssh-rsa</code> type.' }),
    ]),
  },
  { ref: 'ImportKeyPairRequest' },
)

export type ImportKeyPairRequest = Static<typeof ImportKeyPairRequestSchema>

export const IsVpcPeeredResultSchema = Type.Object(
  {
    isPeered: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Returns <code>true</code> if the Lightsail VPC is peered; otherwise, <code>false</code>.',
        }),
      ]),
    ),
  },
  { ref: 'IsVpcPeeredResult' },
)

export type IsVpcPeeredResult = Static<typeof IsVpcPeeredResultSchema>

export const IsVpcPeeredRequestSchema = Type.Object({}, { ref: 'IsVpcPeeredRequest' })

export type IsVpcPeeredRequest = Static<typeof IsVpcPeeredRequestSchema>

export const OpenInstancePublicPortsResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'OpenInstancePublicPortsResult' },
)

export type OpenInstancePublicPortsResult = Static<typeof OpenInstancePublicPortsResultSchema>

export const OpenInstancePublicPortsRequestSchema = Type.Object(
  {
    portInfo: Type.Intersect([
      PortInfoSchema,
      Type.Any({
        description: 'An object to describe the ports to open for the specified instance.',
      }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance for which to open ports.' }),
    ]),
  },
  { ref: 'OpenInstancePublicPortsRequest' },
)

export type OpenInstancePublicPortsRequest = Static<typeof OpenInstancePublicPortsRequestSchema>

export const PeerVpcResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'PeerVpcResult' },
)

export type PeerVpcResult = Static<typeof PeerVpcResultSchema>

export const PeerVpcRequestSchema = Type.Object({}, { ref: 'PeerVpcRequest' })

export type PeerVpcRequest = Static<typeof PeerVpcRequestSchema>

export const PutAlarmResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'PutAlarmResult' },
)

export type PutAlarmResult = Static<typeof PutAlarmResultSchema>

export const PutAlarmRequestSchema = Type.Object(
  {
    alarmName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.',
      }),
    ]),
    metricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description:
          '<p>The name of the metric to associate with the alarm.</p> <p>You can configure up to two alarms per metric.</p> <p>The following metrics are available for each resource type:</p> <ul> <li> <p> <b>Instances</b>: <code>BurstCapacityPercentage</code>, <code>BurstCapacityTime</code>, <code>CPUUtilization</code>, <code>NetworkIn</code>, <code>NetworkOut</code>, <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code>.</p> </li> <li> <p> <b>Load balancers</b>: <code>ClientTLSNegotiationErrorCount</code>, <code>HealthyHostCount</code>, <code>UnhealthyHostCount</code>, <code>HTTPCode_LB_4XX_Count</code>, <code>HTTPCode_LB_5XX_Count</code>, <code>HTTPCode_Instance_2XX_Count</code>, <code>HTTPCode_Instance_3XX_Count</code>, <code>HTTPCode_Instance_4XX_Count</code>, <code>HTTPCode_Instance_5XX_Count</code>, <code>InstanceResponseTime</code>, <code>RejectedConnectionCount</code>, and <code>RequestCount</code>.</p> </li> <li> <p> <b>Relational databases</b>: <code>CPUUtilization</code>, <code>DatabaseConnections</code>, <code>DiskQueueDepth</code>, <code>FreeStorageSpace</code>, <code>NetworkReceiveThroughput</code>, and <code>NetworkTransmitThroughput</code>.</p> </li> </ul> <p>For more information about these metrics, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-resource-health-metrics#available-metrics">Metrics available in Lightsail</a>.</p>',
      }),
    ]),
    monitoredResourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the Lightsail resource that will be monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>',
      }),
    ]),
    comparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description:
          'The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.',
      }),
    ]),
    threshold: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'The value against which the specified statistic is compared.' }),
    ]),
    evaluationPeriods: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The number of most recent periods over which data is compared to the specified threshold. If you are setting an "M out of N" alarm, this value (<code>evaluationPeriods</code>) is the N.</p> <p>If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies the rolling period of time in which data points are evaluated.</p> <p>Each evaluation period is five minutes long. For example, specify an evaluation period of 24 to evaluate a metric over a rolling period of two hours.</p> <p>You can specify a minimum valuation period of 1 (5 minutes), and a maximum evaluation period of 288 (24 hours).</p>',
      }),
    ]),
    datapointsToAlarm: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an "M out of N" alarm, this value (<code>datapointsToAlarm</code>) is the M.',
        }),
      ]),
    ),
    treatMissingData: Type.Optional(
      Type.Intersect([
        TreatMissingDataSchema,
        Type.Any({
          description:
            '<p>Sets how this alarm will handle missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul> <p>If <code>treatMissingData</code> is not specified, the default behavior of <code>missing</code> is used.</p>',
        }),
      ]),
    ),
    contactProtocols: Type.Optional(
      Type.Intersect([
        ContactProtocolsListSchema,
        Type.Any({
          description:
            '<p>The contact protocols to use for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.</p> <p>A notification is sent via the specified contact protocol if notifications are enabled for the alarm, and when the alarm is triggered.</p> <p>A notification is not sent if a contact protocol is not specified, if the specified contact protocol is not configured in the Amazon Web Services Region, or if notifications are not enabled for the alarm using the <code>notificationEnabled</code> paramater.</p> <p>Use the <code>CreateContactMethod</code> action to configure a contact protocol in an Amazon Web Services Region.</p>',
        }),
      ]),
    ),
    notificationTriggers: Type.Optional(
      Type.Intersect([
        NotificationTriggerListSchema,
        Type.Any({
          description:
            "<p>The alarm states that trigger a notification.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul> <p>When you specify a notification trigger, the <code>ALARM</code> state must be specified. The <code>INSUFFICIENT_DATA</code> and <code>OK</code> states can be specified in addition to the <code>ALARM</code> state.</p> <ul> <li> <p>If you specify <code>OK</code> as an alarm trigger, a notification is sent when the alarm switches from an <code>ALARM</code> or <code>INSUFFICIENT_DATA</code> alarm state to an <code>OK</code> state. This can be thought of as an <i>all clear</i> alarm notification.</p> </li> <li> <p>If you specify <code>INSUFFICIENT_DATA</code> as the alarm trigger, a notification is sent when the alarm switches from an <code>OK</code> or <code>ALARM</code> alarm state to an <code>INSUFFICIENT_DATA</code> state.</p> </li> </ul> <p>The notification trigger defaults to <code>ALARM</code> if you don't specify this parameter.</p>",
        }),
      ]),
    ),
    notificationEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether the alarm is enabled.</p> <p>Notifications are enabled by default if you don't specify this parameter.</p>",
        }),
      ]),
    ),
  },
  { ref: 'PutAlarmRequest' },
)

export type PutAlarmRequest = Static<typeof PutAlarmRequestSchema>

export const PutInstancePublicPortsResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'PutInstancePublicPortsResult' },
)

export type PutInstancePublicPortsResult = Static<typeof PutInstancePublicPortsResultSchema>

export const PortInfoListSchema = Type.Array(PortInfoSchema, { ref: 'PortInfoList' })

export type PortInfoList = Static<typeof PortInfoListSchema>

export const PutInstancePublicPortsRequestSchema = Type.Object(
  {
    portInfos: Type.Intersect([
      PortInfoListSchema,
      Type.Any({
        description:
          'An array of objects to describe the ports to open for the specified instance.',
      }),
    ]),
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance for which to open ports.' }),
    ]),
  },
  { ref: 'PutInstancePublicPortsRequest' },
)

export type PutInstancePublicPortsRequest = Static<typeof PutInstancePublicPortsRequestSchema>

export const RebootInstanceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'RebootInstanceResult' },
)

export type RebootInstanceResult = Static<typeof RebootInstanceResultSchema>

export const RebootInstanceRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance to reboot.' }),
    ]),
  },
  { ref: 'RebootInstanceRequest' },
)

export type RebootInstanceRequest = Static<typeof RebootInstanceRequestSchema>

export const RebootRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'RebootRelationalDatabaseResult' },
)

export type RebootRelationalDatabaseResult = Static<typeof RebootRelationalDatabaseResultSchema>

export const RebootRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database to reboot.' }),
    ]),
  },
  { ref: 'RebootRelationalDatabaseRequest' },
)

export type RebootRelationalDatabaseRequest = Static<typeof RebootRelationalDatabaseRequestSchema>

export const RegisterContainerImageResultSchema = Type.Object(
  {
    containerImage: Type.Optional(
      Type.Intersect([
        ContainerImageSchema,
        Type.Any({
          description:
            'An object that describes a container image that is registered to a Lightsail container service',
        }),
      ]),
    ),
  },
  { ref: 'RegisterContainerImageResult' },
)

export type RegisterContainerImageResult = Static<typeof RegisterContainerImageResultSchema>

export const ContainerLabelSchema = Type.String({
  ref: 'ContainerLabel',
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 53,
})

export type ContainerLabel = Static<typeof ContainerLabelSchema>

export const RegisterContainerImageRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({
        description: 'The name of the container service for which to register a container image.',
      }),
    ]),
    label: Type.Intersect([
      ContainerLabelSchema,
      Type.Any({
        description:
          "<p>The label for the container image when it's registered to the container service.</p> <p>Use a descriptive label that you can use to track the different versions of your registered container images.</p> <p>Use the <code>GetContainerImages</code> action to return the container images registered to a Lightsail container service. The label is the <code>&lt;imagelabel&gt;</code> portion of the following image name example:</p> <ul> <li> <p> <code>:container-service-1.&lt;imagelabel&gt;.1</code> </p> </li> </ul> <p>If the name of your container service is <code>mycontainerservice</code>, and the label that you specify is <code>mystaticwebsite</code>, then the name of the registered container image will be <code>:mycontainerservice.mystaticwebsite.1</code>.</p> <p>The number at the end of these image name examples represents the version of the registered container image. If you push and register another container image to the same Lightsail container service, with the same label, then the version number for the new registered container image will be <code>2</code>. If you push and register another container image, the version number will be <code>3</code>, and so on.</p>",
      }),
    ]),
    digest: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The digest of the container image to be registered.' }),
    ]),
  },
  { ref: 'RegisterContainerImageRequest' },
)

export type RegisterContainerImageRequest = Static<typeof RegisterContainerImageRequestSchema>

export const ReleaseStaticIpResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'ReleaseStaticIpResult' },
)

export type ReleaseStaticIpResult = Static<typeof ReleaseStaticIpResultSchema>

export const ReleaseStaticIpRequestSchema = Type.Object(
  {
    staticIpName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the static IP to delete.' }),
    ]),
  },
  { ref: 'ReleaseStaticIpRequest' },
)

export type ReleaseStaticIpRequest = Static<typeof ReleaseStaticIpRequestSchema>

export const ResetDistributionCacheResultSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the reset cache request.' }),
      ]),
    ),
    createTime: Type.Optional(
      Type.Intersect([
        IsoDateSchema,
        Type.Any({
          description:
            'The timestamp of the reset cache request (e.g., <code>1479734909.17</code>) in Unix time format.',
        }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'ResetDistributionCacheResult' },
)

export type ResetDistributionCacheResult = Static<typeof ResetDistributionCacheResultSchema>

export const ResetDistributionCacheRequestSchema = Type.Object(
  {
    distributionName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the distribution for which to reset cache.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ResetDistributionCacheRequest' },
)

export type ResetDistributionCacheRequest = Static<typeof ResetDistributionCacheRequestSchema>

export const SendContactMethodVerificationResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'SendContactMethodVerificationResult' },
)

export type SendContactMethodVerificationResult = Static<
  typeof SendContactMethodVerificationResultSchema
>

export const ContactMethodVerificationProtocolSchema = Type.Literal('Email', {
  ref: 'ContactMethodVerificationProtocol',
})

export type ContactMethodVerificationProtocol = Static<
  typeof ContactMethodVerificationProtocolSchema
>

export const SendContactMethodVerificationRequestSchema = Type.Object(
  {
    protocol: Type.Intersect([
      ContactMethodVerificationProtocolSchema,
      Type.Any({
        description:
          'The protocol to verify, such as <code>Email</code> or <code>SMS</code> (text messaging).',
      }),
    ]),
  },
  { ref: 'SendContactMethodVerificationRequest' },
)

export type SendContactMethodVerificationRequest = Static<
  typeof SendContactMethodVerificationRequestSchema
>

export const SetIpAddressTypeResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'SetIpAddressTypeResult' },
)

export type SetIpAddressTypeResult = Static<typeof SetIpAddressTypeResultSchema>

export const SetIpAddressTypeRequestSchema = Type.Object(
  {
    resourceType: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          '<p>The resource type.</p> <p>The possible values are <code>Distribution</code>, <code>Instance</code>, and <code>LoadBalancer</code>.</p> <note> <p>Distribution-related APIs are available only in the N. Virginia (<code>us-east-1</code>) Amazon Web Services Region. Set your Amazon Web Services Region configuration to <code>us-east-1</code> to create, view, or edit distributions.</p> </note>',
      }),
    ]),
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the resource for which to set the IP address type.' }),
    ]),
    ipAddressType: Type.Intersect([
      IpAddressTypeSchema,
      Type.Any({
        description:
          '<p>The IP address type to set for the specified resource.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>',
      }),
    ]),
  },
  { ref: 'SetIpAddressTypeRequest' },
)

export type SetIpAddressTypeRequest = Static<typeof SetIpAddressTypeRequestSchema>

export const SetResourceAccessForBucketResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'SetResourceAccessForBucketResult' },
)

export type SetResourceAccessForBucketResult = Static<typeof SetResourceAccessForBucketResultSchema>

export const ResourceBucketAccessSchema = Type.Union(
  [Type.Literal('allow'), Type.Literal('deny')],
  { ref: 'ResourceBucketAccess' },
)

export type ResourceBucketAccess = Static<typeof ResourceBucketAccessSchema>

export const SetResourceAccessForBucketRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the Lightsail instance for which to set bucket access. The instance must be in a running or stopped state.',
      }),
    ]),
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description:
          'The name of the bucket for which to set access to another Lightsail resource.',
      }),
    ]),
    access: Type.Intersect([
      ResourceBucketAccessSchema,
      Type.Any({
        description:
          '<p>The access setting.</p> <p>The following access settings are available:</p> <ul> <li> <p> <code>allow</code> - Allows access to the bucket and its objects.</p> </li> <li> <p> <code>deny</code> - Denies access to the bucket and its objects. Use this setting to remove access for a resource previously set to <code>allow</code>.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'SetResourceAccessForBucketRequest' },
)

export type SetResourceAccessForBucketRequest = Static<
  typeof SetResourceAccessForBucketRequestSchema
>

export const StartGUISessionResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({ description: 'The available API operations.' }),
      ]),
    ),
  },
  { ref: 'StartGUISessionResult' },
)

export type StartGUISessionResult = Static<typeof StartGUISessionResultSchema>

export const StartGUISessionRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The resource name.' }),
    ]),
  },
  { ref: 'StartGUISessionRequest' },
)

export type StartGUISessionRequest = Static<typeof StartGUISessionRequestSchema>

export const StartInstanceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'StartInstanceResult' },
)

export type StartInstanceResult = Static<typeof StartInstanceResultSchema>

export const StartInstanceRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance (a virtual private server) to start.' }),
    ]),
  },
  { ref: 'StartInstanceRequest' },
)

export type StartInstanceRequest = Static<typeof StartInstanceRequestSchema>

export const StartRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'StartRelationalDatabaseResult' },
)

export type StartRelationalDatabaseResult = Static<typeof StartRelationalDatabaseResultSchema>

export const StartRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database to start.' }),
    ]),
  },
  { ref: 'StartRelationalDatabaseRequest' },
)

export type StartRelationalDatabaseRequest = Static<typeof StartRelationalDatabaseRequestSchema>

export const StopGUISessionResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({ description: 'The available API operations.' }),
      ]),
    ),
  },
  { ref: 'StopGUISessionResult' },
)

export type StopGUISessionResult = Static<typeof StopGUISessionResultSchema>

export const StopGUISessionRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The resource name.' }),
    ]),
  },
  { ref: 'StopGUISessionRequest' },
)

export type StopGUISessionRequest = Static<typeof StopGUISessionRequestSchema>

export const StopInstanceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'StopInstanceResult' },
)

export type StopInstanceResult = Static<typeof StopInstanceResultSchema>

export const StopInstanceRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the instance (a virtual private server) to stop.' }),
    ]),
    force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When set to <code>True</code>, forces a Lightsail instance that is stuck in a <code>stopping</code> state to stop.</p> <important> <p>Only use the <code>force</code> parameter if your instance is stuck in the <code>stopping</code> state. In any other state, your instance should stop normally without adding this parameter to your API request.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'StopInstanceRequest' },
)

export type StopInstanceRequest = Static<typeof StopInstanceRequestSchema>

export const StopRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'StopRelationalDatabaseResult' },
)

export type StopRelationalDatabaseResult = Static<typeof StopRelationalDatabaseResultSchema>

export const StopRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database to stop.' }),
    ]),
    relationalDatabaseSnapshotName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of your new database snapshot to be created before stopping your database.',
        }),
      ]),
    ),
  },
  { ref: 'StopRelationalDatabaseRequest' },
)

export type StopRelationalDatabaseRequest = Static<typeof StopRelationalDatabaseRequestSchema>

export const TagResourceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'TagResourceResult' },
)

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the resource to which you are adding tags.' }),
    ]),
    resourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource to which you want to add a tag.',
        }),
      ]),
    ),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tag key and optional value.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestAlarmResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'TestAlarmResult' },
)

export type TestAlarmResult = Static<typeof TestAlarmResultSchema>

export const TestAlarmRequestSchema = Type.Object(
  {
    alarmName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the alarm to test.' }),
    ]),
    state: Type.Intersect([
      AlarmStateSchema,
      Type.Any({
        description:
          '<p>The alarm state to test.</p> <p>An alarm has the following possible states that can be tested:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TestAlarmRequest' },
)

export type TestAlarmRequest = Static<typeof TestAlarmRequestSchema>

export const UnpeerVpcResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UnpeerVpcResult' },
)

export type UnpeerVpcResult = Static<typeof UnpeerVpcResultSchema>

export const UnpeerVpcRequestSchema = Type.Object({}, { ref: 'UnpeerVpcRequest' })

export type UnpeerVpcRequest = Static<typeof UnpeerVpcRequestSchema>

export const UntagResourceResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UntagResourceResult' },
)

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the resource from which you are removing a tag.' }),
    ]),
    resourceArn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource from which you want to remove a tag.',
        }),
      ]),
    ),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The tag keys to delete from the specified resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateBucketResultSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        BucketSchema,
        Type.Any({ description: 'An object that describes the bucket that is updated.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBucketResult' },
)

export type UpdateBucketResult = Static<typeof UpdateBucketResultSchema>

export const UpdateBucketRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket to update.' }),
    ]),
    accessRules: Type.Optional(
      Type.Intersect([
        AccessRulesSchema,
        Type.Any({
          description:
            'An object that sets the public accessibility of objects in the specified bucket.',
        }),
      ]),
    ),
    versioning: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>Specifies whether to enable or suspend versioning of objects in the bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>Enabled</code> - Enables versioning of objects in the specified bucket.</p> </li> <li> <p> <code>Suspended</code> - Suspends versioning of objects in the specified bucket. Existing object versions are retained.</p> </li> </ul>',
        }),
      ]),
    ),
    readonlyAccessAccounts: Type.Optional(
      Type.Intersect([
        PartnerIdListSchema,
        Type.Any({
          description:
            '<p>An array of strings to specify the Amazon Web Services account IDs that can access the bucket.</p> <p>You can give a maximum of 10 Amazon Web Services accounts access to a bucket.</p>',
        }),
      ]),
    ),
    accessLogConfig: Type.Optional(
      Type.Intersect([
        BucketAccessLogConfigSchema,
        Type.Any({
          description: 'An object that describes the access log configuration for the bucket.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBucketRequest' },
)

export type UpdateBucketRequest = Static<typeof UpdateBucketRequestSchema>

export const UpdateBucketBundleResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBucketBundleResult' },
)

export type UpdateBucketBundleResult = Static<typeof UpdateBucketBundleResultSchema>

export const UpdateBucketBundleRequestSchema = Type.Object(
  {
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the bucket for which to update the bundle.' }),
    ]),
    bundleId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          '<p>The ID of the new bundle to apply to the bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p>',
      }),
    ]),
  },
  { ref: 'UpdateBucketBundleRequest' },
)

export type UpdateBucketBundleRequest = Static<typeof UpdateBucketBundleRequestSchema>

export const UpdateContainerServiceResultSchema = Type.Object(
  {
    containerService: Type.Optional(
      Type.Intersect([
        ContainerServiceSchema,
        Type.Any({ description: 'An object that describes a container service.' }),
      ]),
    ),
  },
  { ref: 'UpdateContainerServiceResult' },
)

export type UpdateContainerServiceResult = Static<typeof UpdateContainerServiceResultSchema>

export const UpdateContainerServiceRequestSchema = Type.Object(
  {
    serviceName: Type.Intersect([
      ContainerServiceNameSchema,
      Type.Any({ description: 'The name of the container service to update.' }),
    ]),
    power: Type.Optional(
      Type.Intersect([
        ContainerServicePowerNameSchema,
        Type.Any({
          description:
            '<p>The power for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to view the specifications of each power option.</p>',
        }),
      ]),
    ),
    scale: Type.Optional(
      Type.Intersect([
        ContainerServiceScaleSchema,
        Type.Any({
          description:
            '<p>The scale for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>',
        }),
      ]),
    ),
    isDisabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'A Boolean value to indicate whether the container service is disabled.',
        }),
      ]),
    ),
    publicDomainNames: Type.Optional(
      Type.Intersect([
        ContainerServicePublicDomainsSchema,
        Type.Any({
          description:
            "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
        }),
      ]),
    ),
    privateRegistryAccess: Type.Optional(
      Type.Intersect([
        PrivateRegistryAccessRequestSchema,
        Type.Any({
          description:
            '<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateContainerServiceRequest' },
)

export type UpdateContainerServiceRequest = Static<typeof UpdateContainerServiceRequestSchema>

export const UpdateDistributionResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDistributionResult' },
)

export type UpdateDistributionResult = Static<typeof UpdateDistributionResultSchema>

export const UpdateDistributionRequestSchema = Type.Object(
  {
    distributionName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          '<p>The name of the distribution to update.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
      }),
    ]),
    origin: Type.Optional(
      Type.Intersect([
        InputOriginSchema,
        Type.Any({
          description:
            '<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>',
        }),
      ]),
    ),
    defaultCacheBehavior: Type.Optional(
      Type.Intersect([
        CacheBehaviorSchema,
        Type.Any({
          description: 'An object that describes the default cache behavior for the distribution.',
        }),
      ]),
    ),
    cacheBehaviorSettings: Type.Optional(
      Type.Intersect([
        CacheSettingsSchema,
        Type.Any({
          description:
            "<p>An object that describes the cache behavior settings for the distribution.</p> <note> <p>The <code>cacheBehaviorSettings</code> specified in your <code>UpdateDistributionRequest</code> will replace your distribution's existing settings.</p> </note>",
        }),
      ]),
    ),
    cacheBehaviors: Type.Optional(
      Type.Intersect([
        CacheBehaviorListSchema,
        Type.Any({
          description:
            'An array of objects that describe the per-path cache behavior for the distribution.',
        }),
      ]),
    ),
    isEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether to enable the distribution.' }),
      ]),
    ),
  },
  { ref: 'UpdateDistributionRequest' },
)

export type UpdateDistributionRequest = Static<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionBundleResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An object that describes the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDistributionBundleResult' },
)

export type UpdateDistributionBundleResult = Static<typeof UpdateDistributionBundleResultSchema>

export const UpdateDistributionBundleRequestSchema = Type.Object(
  {
    distributionName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            '<p>The name of the distribution for which to update the bundle.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>',
        }),
      ]),
    ),
    bundleId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The bundle ID of the new bundle to apply to your distribution.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDistributionBundleRequest' },
)

export type UpdateDistributionBundleRequest = Static<typeof UpdateDistributionBundleRequestSchema>

export const UpdateDomainEntryResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDomainEntryResult' },
)

export type UpdateDomainEntryResult = Static<typeof UpdateDomainEntryResultSchema>

export const UpdateDomainEntryRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain recordset to update.' }),
    ]),
    domainEntry: Type.Intersect([
      DomainEntrySchema,
      Type.Any({
        description: 'An array of key-value pairs containing information about the domain entry.',
      }),
    ]),
  },
  { ref: 'UpdateDomainEntryRequest' },
)

export type UpdateDomainEntryRequest = Static<typeof UpdateDomainEntryRequestSchema>

export const UpdateInstanceMetadataOptionsResultSchema = Type.Object(
  {
    operation: Type.Optional(
      Type.Intersect([
        OperationSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInstanceMetadataOptionsResult' },
)

export type UpdateInstanceMetadataOptionsResult = Static<
  typeof UpdateInstanceMetadataOptionsResultSchema
>

export const UpdateInstanceMetadataOptionsRequestSchema = Type.Object(
  {
    instanceName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description: 'The name of the instance for which to update metadata parameters.',
      }),
    ]),
    httpTokens: Type.Optional(
      Type.Intersect([
        HttpTokensSchema,
        Type.Any({
          description:
            '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p>',
        }),
      ]),
    ),
    httpEndpoint: Type.Optional(
      Type.Intersect([
        HttpEndpointSchema,
        Type.Any({
          description:
            '<p>Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not specified, the existing state is maintained.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p>',
        }),
      ]),
    ),
    httpPutResponseHopLimit: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther. If no parameter is specified, the existing state is maintained.',
        }),
      ]),
    ),
    httpProtocolIpv6: Type.Optional(
      Type.Intersect([
        HttpProtocolIpv6Schema,
        Type.Any({
          description:
            '<p>Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies only when the HTTP metadata endpoint is enabled.</p> <note> <p>This parameter is available only for instances in the Europe (Stockholm) Amazon Web Services Region (<code>eu-north-1</code>).</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInstanceMetadataOptionsRequest' },
)

export type UpdateInstanceMetadataOptionsRequest = Static<
  typeof UpdateInstanceMetadataOptionsRequestSchema
>

export const UpdateLoadBalancerAttributeResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLoadBalancerAttributeResult' },
)

export type UpdateLoadBalancerAttributeResult = Static<
  typeof UpdateLoadBalancerAttributeResultSchema
>

export const LoadBalancerAttributeNameSchema = Type.Union(
  [
    Type.Literal('HealthCheckPath'),
    Type.Literal('SessionStickinessEnabled'),
    Type.Literal('SessionStickiness_LB_CookieDurationSeconds'),
    Type.Literal('HttpsRedirectionEnabled'),
    Type.Literal('TlsPolicyName'),
  ],
  { ref: 'LoadBalancerAttributeName' },
)

export type LoadBalancerAttributeName = Static<typeof LoadBalancerAttributeNameSchema>

export const UpdateLoadBalancerAttributeRequestSchema = Type.Object(
  {
    loadBalancerName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'The name of the load balancer that you want to modify (e.g., <code>my-load-balancer</code>.',
      }),
    ]),
    attributeName: Type.Intersect([
      LoadBalancerAttributeNameSchema,
      Type.Any({ description: 'The name of the attribute you want to update.' }),
    ]),
    attributeValue: Type.Intersect([
      StringMax256Schema,
      Type.Any({
        description:
          '<p>The value that you want to specify for the attribute name.</p> <p>The following values are supported depending on what you specify for the <code>attributeName</code> request parameter:</p> <ul> <li> <p>If you specify <code>HealthCheckPath</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the path to ping on the target (for example, <code>/weather/us/wa/seattle</code>).</p> </li> <li> <p>If you specify <code>SessionStickinessEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate session stickiness or <code>false</code> to deactivate session stickiness.</p> </li> <li> <p>If you specify <code>SessionStickiness_LB_CookieDurationSeconds</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be an interger that represents the cookie duration in seconds.</p> </li> <li> <p>If you specify <code>HttpsRedirectionEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate HTTP to HTTPS redirection or <code>false</code> to deactivate HTTP to HTTPS redirection.</p> </li> <li> <p>If you specify <code>TlsPolicyName</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the name of the TLS policy.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'UpdateLoadBalancerAttributeRequest' },
)

export type UpdateLoadBalancerAttributeRequest = Static<
  typeof UpdateLoadBalancerAttributeRequestSchema
>

export const UpdateRelationalDatabaseResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRelationalDatabaseResult' },
)

export type UpdateRelationalDatabaseResult = Static<typeof UpdateRelationalDatabaseResultSchema>

export const UpdateRelationalDatabaseRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your Lightsail database resource to update.' }),
    ]),
    masterUserPassword: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>My<b>SQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        }),
      ]),
    ),
    rotateMasterUserPassword: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, the master user password is changed to a new strong password generated by Lightsail.</p> <p>Use the <code>get relational database master user password</code> operation to get the new password.</p>',
        }),
      ]),
    ),
    preferredBackupWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The daily time range during which automated backups are created for your database if automated backups are enabled.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        }),
      ]),
    ),
    preferredMaintenanceWindow: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The weekly time range during which system maintenance can occur on your database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>',
        }),
      ]),
    ),
    enableBackupRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, enables automated backup retention for your database.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        }),
      ]),
    ),
    disableBackupRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, disables automated backup retention for your database.</p> <p>Disabling backup retention deletes all automated database backups. Before disabling this, you may want to create a snapshot of your database using the <code>create relational database snapshot</code> operation.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>',
        }),
      ]),
    ),
    publiclyAccessible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies the accessibility options for your database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.',
        }),
      ]),
    ),
    applyImmediately: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, applies changes immediately. When <code>false</code>, applies changes during the preferred maintenance window. Some changes may cause an outage.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
    caCertificateIdentifier: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Indicates the certificate that needs to be associated with the database.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRelationalDatabaseRequest' },
)

export type UpdateRelationalDatabaseRequest = Static<typeof UpdateRelationalDatabaseRequestSchema>

export const UpdateRelationalDatabaseParametersResultSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Intersect([
        OperationListSchema,
        Type.Any({
          description:
            'An array of objects that describe the result of the action, such as the status of the request, the timestamp of the request, and the resources affected by the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRelationalDatabaseParametersResult' },
)

export type UpdateRelationalDatabaseParametersResult = Static<
  typeof UpdateRelationalDatabaseParametersResultSchema
>

export const UpdateRelationalDatabaseParametersRequestSchema = Type.Object(
  {
    relationalDatabaseName: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of your database for which to update parameters.' }),
    ]),
    parameters: Type.Intersect([
      RelationalDatabaseParameterListSchema,
      Type.Any({ description: 'The database parameters to update.' }),
    ]),
  },
  { ref: 'UpdateRelationalDatabaseParametersRequest' },
)

export type UpdateRelationalDatabaseParametersRequest = Static<
  typeof UpdateRelationalDatabaseParametersRequestSchema
>

export const ContainerNameSchema = Type.String({
  ref: 'ContainerName',
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 53,
})

export type ContainerName = Static<typeof ContainerNameSchema>

export const DomainEntryOptionsKeysSchema = Type.String({ ref: 'DomainEntryOptionsKeys' })

export type DomainEntryOptionsKeys = Static<typeof DomainEntryOptionsKeysSchema>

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
