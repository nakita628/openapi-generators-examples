import { t } from 'elysia'

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const ResourceNameSchema = t.String({ pattern: '\\w[\\w\\-]*\\w' })

export const ResourceTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const IsoDateSchema = t.Date()

export const StringSchema = t.String()

export const RegionNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceLocationSchema = t.Object(
  {
    availabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    regionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
  },
  { description: 'Describes the resource location.' },
)

export const BooleanSchema = t.Boolean()

export const OperationTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const OperationStatusSchema = t.UnionEnum(
  ['NotStarted', 'Started', 'Failed', 'Completed', 'Succeeded'],
  { default: undefined },
)

export const OperationSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    isTerminal: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    operationDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    operationType: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    statusChangedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorDetails: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the API operation.' },
)

export const OperationListSchema = t.Array(OperationSchema)

export const AllocateStaticIpResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AllocateStaticIpRequestSchema = t.Object(
  { staticIpName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'AllocateStaticIpRequest' },
)

export const ServiceExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const OperationFailureExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const AccountSetupInProgressExceptionSchema = t.Unknown()

export const UnauthenticatedExceptionSchema = t.Unknown()

export const AttachCertificateToDistributionResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const AttachCertificateToDistributionRequestSchema = t.Object(
  {
    distributionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    certificateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'AttachCertificateToDistributionRequest' },
)

export const AttachDiskResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AttachDiskRequestSchema = t.Object(
  {
    diskName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    diskPath: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    autoMounting: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AttachDiskRequest' },
)

export const AttachInstancesToLoadBalancerResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ResourceNameListSchema = t.Array(ResourceNameSchema)

export const AttachInstancesToLoadBalancerRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceNames: t.Intersect([ResourceNameListSchema, t.Unknown()]),
  },
  { title: 'AttachInstancesToLoadBalancerRequest' },
)

export const AttachLoadBalancerTlsCertificateResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AttachLoadBalancerTlsCertificateRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    certificateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'AttachLoadBalancerTlsCertificateRequest' },
)

export const AttachStaticIpResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AttachStaticIpRequestSchema = t.Object(
  {
    staticIpName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'AttachStaticIpRequest' },
)

export const CloseInstancePublicPortsResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const PortSchema = t.Integer({ minimum: -1, maximum: 65535 })

export const NetworkProtocolSchema = t.UnionEnum(['tcp', 'all', 'udp', 'icmp'], {
  default: undefined,
})

export const StringListSchema = t.Array(StringSchema)

export const PortInfoSchema = t.Object(
  {
    fromPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    toPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([NetworkProtocolSchema, t.Unknown()])),
    cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ipv6Cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    cidrListAliases: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes ports to open on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  },
)

export const CloseInstancePublicPortsRequestSchema = t.Object(
  {
    portInfo: t.Intersect([PortInfoSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'CloseInstancePublicPortsRequest' },
)

export const CopySnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CopySnapshotRequestSchema = t.Object(
  {
    sourceSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    sourceResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    restoreDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    useLatestRestorableAutoSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    targetSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    sourceRegion: t.Intersect([RegionNameSchema, t.Unknown()]),
  },
  { title: 'CopySnapshotRequest' },
)

export const AccessTypeSchema = t.UnionEnum(['public', 'private'], { default: undefined })

export const AccessRulesSchema = t.Object(
  {
    getObject: t.Optional(t.Intersect([AccessTypeSchema, t.Unknown()])),
    allowPublicOverrides: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the anonymous access permissions for an Amazon Lightsail bucket and its objects.</p> <p>For more information about bucket access permissions, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-understanding-bucket-permissions">Understanding bucket permissions in Amazon Lightsail</a> in the </p> <p> <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const BucketNameSchema = t.String({
  pattern: '^[a-z0-9][a-z0-9-]{1,52}[a-z0-9]$',
  minLength: 3,
  maxLength: 54,
})

export const TagKeySchema = t.String()

export const TagValueSchema = t.String()

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a tag key and optional value assigned to an Amazon Lightsail resource.</p> <p>For more information about tags in Lightsail, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags">Amazon Lightsail Developer Guide</a>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const PartnerIdListSchema = t.Array(NonEmptyStringSchema, { maxItems: 10 })

export const ResourceReceivingAccessSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lightsail instance that has access to a Lightsail bucket.' },
)

export const AccessReceiverListSchema = t.Array(ResourceReceivingAccessSchema)

export const BucketStateSchema = t.Object(
  {
    code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the state of an Amazon Lightsail bucket.' },
)

export const BucketAccessLogPrefixSchema = t.String({
  pattern: "^[\\w/!.*')(-]+$",
  minLength: 1,
  maxLength: 100,
})

export const BucketAccessLogConfigSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    destination: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([BucketAccessLogPrefixSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the access log configuration for a bucket in the Amazon Lightsail object storage service.</p> <p>For more information about bucket access logs, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-bucket-access-logs">Logging bucket requests using access logging in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const BucketSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    accessRules: t.Optional(t.Intersect([AccessRulesSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    bundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    objectVersioning: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ableToUpdateBundle: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    readonlyAccessAccounts: t.Optional(t.Intersect([PartnerIdListSchema, t.Unknown()])),
    resourcesReceivingAccess: t.Optional(t.Intersect([AccessReceiverListSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([BucketStateSchema, t.Unknown()])),
    accessLogConfig: t.Optional(t.Intersect([BucketAccessLogConfigSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lightsail bucket.' },
)

export const CreateBucketResultSchema = t.Object({
  bucket: t.Optional(t.Intersect([BucketSchema, t.Unknown()])),
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateBucketRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bundleId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    enableObjectVersioning: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateBucketRequest' },
)

export const IAMAccessKeyIdSchema = t.String({
  pattern: '^[A-Z0-9]{20}$',
  minLength: 20,
  maxLength: 20,
})

export const StatusTypeSchema = t.UnionEnum(['Active', 'Inactive'], { default: undefined })

export const AccessKeyLastUsedSchema = t.Object(
  {
    lastUsedDate: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the last time an access key was used.</p> <note> <p>This object does not include data in the response of a <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action.</p> </note>',
  },
)

export const AccessKeySchema = t.Object(
  {
    accessKeyId: t.Optional(t.Intersect([IAMAccessKeyIdSchema, t.Unknown()])),
    secretAccessKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusTypeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    lastUsed: t.Optional(t.Intersect([AccessKeyLastUsedSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an access key for an Amazon Lightsail bucket.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html">CreateBucketAccessKey</a> action to create an access key for a specific bucket. For more information about access keys, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>',
  },
)

export const CreateBucketAccessKeyResultSchema = t.Object({
  accessKey: t.Optional(t.Intersect([AccessKeySchema, t.Unknown()])),
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateBucketAccessKeyRequestSchema = t.Object(
  { bucketName: t.Intersect([BucketNameSchema, t.Unknown()]) },
  { title: 'CreateBucketAccessKeyRequest' },
)

export const CertificateNameSchema = t.String()

export const DomainNameSchema = t.String()

export const CertificateStatusSchema = t.UnionEnum(
  [
    'PENDING_VALIDATION',
    'ISSUED',
    'INACTIVE',
    'EXPIRED',
    'VALIDATION_TIMED_OUT',
    'REVOKED',
    'FAILED',
  ],
  { default: undefined },
)

export const SerialNumberSchema = t.String()

export const SubjectAlternativeNameListSchema = t.Array(DomainNameSchema)

export const ResourceRecordSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "Describes the domain name system (DNS) records to add to your domain's DNS to validate it for an Amazon Lightsail certificate.",
  },
)

export const DnsRecordCreationStateCodeSchema = t.UnionEnum(['SUCCEEDED', 'STARTED', 'FAILED'], {
  default: undefined,
})

export const DnsRecordCreationStateSchema = t.Object(
  {
    code: t.Optional(t.Intersect([DnsRecordCreationStateCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the creation state of the canonical name (CNAME) records that are automatically added by Amazon Lightsail to the DNS of a domain to validate domain ownership for an SSL/TLS certificate.</p> <p>When you create an SSL/TLS certificate for a Lightsail resource, you must add a set of CNAME records to the DNS of the domains for the certificate to validate that you own the domains. Lightsail can automatically add the CNAME records to the DNS of the domain if the DNS zone for the domain exists within your Lightsail account. If automatic record addition fails, or if you manage the DNS of your domain using a third-party service, then you must manually add the CNAME records to the DNS of your domain. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/verify-tls-ssl-certificate-using-dns-cname-https">Verify an SSL/TLS certificate in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const CertificateDomainValidationStatusSchema = t.UnionEnum(
  ['PENDING_VALIDATION', 'FAILED', 'SUCCESS'],
  { default: undefined },
)

export const DomainValidationRecordSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    resourceRecord: t.Optional(t.Intersect([ResourceRecordSchema, t.Unknown()])),
    dnsRecordCreationState: t.Optional(t.Intersect([DnsRecordCreationStateSchema, t.Unknown()])),
    validationStatus: t.Optional(
      t.Intersect([CertificateDomainValidationStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the domain name system (DNS) records that you must add to the DNS of your registered domain to validate ownership for an Amazon Lightsail SSL/TLS certificate.',
  },
)

export const DomainValidationRecordListSchema = t.Array(DomainValidationRecordSchema)

export const RequestFailureReasonSchema = t.String()

export const InUseResourceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const KeyAlgorithmSchema = t.String()

export const IssuerCASchema = t.String()

export const EligibleToRenewSchema = t.String()

export const RenewalStatusSchema = t.UnionEnum(
  ['PendingAutoRenewal', 'PendingValidation', 'Success', 'Failed'],
  { default: undefined },
)

export const RenewalStatusReasonSchema = t.String()

export const RenewalSummarySchema = t.Object(
  {
    domainValidationRecords: t.Optional(
      t.Intersect([DomainValidationRecordListSchema, t.Unknown()]),
    ),
    renewalStatus: t.Optional(t.Intersect([RenewalStatusSchema, t.Unknown()])),
    renewalStatusReason: t.Optional(t.Intersect([RenewalStatusReasonSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the status of a SSL/TLS certificate renewal managed by Amazon Lightsail.',
  },
)

export const RevocationReasonSchema = t.String()

export const CertificateSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([CertificateNameSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
    serialNumber: t.Optional(t.Intersect([SerialNumberSchema, t.Unknown()])),
    subjectAlternativeNames: t.Optional(
      t.Intersect([SubjectAlternativeNameListSchema, t.Unknown()]),
    ),
    domainValidationRecords: t.Optional(
      t.Intersect([DomainValidationRecordListSchema, t.Unknown()]),
    ),
    requestFailureReason: t.Optional(t.Intersect([RequestFailureReasonSchema, t.Unknown()])),
    inUseResourceCount: t.Optional(t.Intersect([InUseResourceCountSchema, t.Unknown()])),
    keyAlgorithm: t.Optional(t.Intersect([KeyAlgorithmSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    issuedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    issuerCA: t.Optional(t.Intersect([IssuerCASchema, t.Unknown()])),
    notBefore: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    notAfter: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    eligibleToRenew: t.Optional(t.Intersect([EligibleToRenewSchema, t.Unknown()])),
    renewalSummary: t.Optional(t.Intersect([RenewalSummarySchema, t.Unknown()])),
    revokedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    revocationReason: t.Optional(t.Intersect([RevocationReasonSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the full details of an Amazon Lightsail SSL/TLS certificate.</p> <note> <p>To get a summary of a certificate, use the <code>GetCertificates</code> action and ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>',
  },
)

export const CertificateSummarySchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    certificateName: t.Optional(t.Intersect([CertificateNameSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    certificateDetail: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lightsail SSL/TLS certificate.' },
)

export const CreateCertificateResultSchema = t.Object({
  certificate: t.Optional(t.Intersect([CertificateSummarySchema, t.Unknown()])),
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateCertificateRequestSchema = t.Object(
  {
    certificateName: t.Intersect([CertificateNameSchema, t.Unknown()]),
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    subjectAlternativeNames: t.Optional(
      t.Intersect([SubjectAlternativeNameListSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateCertificateRequest' },
)

export const CreateCloudFormationStackResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const PortInfoSourceTypeSchema = t.UnionEnum(['DEFAULT', 'INSTANCE', 'NONE', 'CLOSED'], {
  default: undefined,
})

export const InstanceEntrySchema = t.Object(
  {
    sourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceType: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    portInfoSource: t.Intersect([PortInfoSourceTypeSchema, t.Unknown()]),
    userData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    availabilityZone: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the Amazon Elastic Compute Cloud instance and related resources to be created using the <code>create cloud formation stack</code> operation.',
  },
)

export const InstanceEntryListSchema = t.Array(InstanceEntrySchema)

export const CreateCloudFormationStackRequestSchema = t.Object(
  { instances: t.Intersect([InstanceEntryListSchema, t.Unknown()]) },
  { title: 'CreateCloudFormationStackRequest' },
)

export const CreateContactMethodResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ContactProtocolSchema = t.UnionEnum(['Email', 'SMS'], { default: undefined })

export const StringMax256Schema = t.String({ minLength: 1, maxLength: 256 })

export const CreateContactMethodRequestSchema = t.Object(
  {
    protocol: t.Intersect([ContactProtocolSchema, t.Unknown()]),
    contactEndpoint: t.Intersect([StringMax256Schema, t.Unknown()]),
  },
  { title: 'CreateContactMethodRequest' },
)

export const ContainerServiceNameSchema = t.String({
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 63,
})

export const ContainerServicePowerNameSchema = t.UnionEnum(
  ['nano', 'micro', 'small', 'medium', 'large', 'xlarge'],
  { default: undefined },
)

export const ContainerServiceStateSchema = t.UnionEnum(
  ['PENDING', 'READY', 'RUNNING', 'UPDATING', 'DELETING', 'DISABLED', 'DEPLOYING'],
  { default: undefined },
)

export const ContainerServiceStateDetailCodeSchema = t.UnionEnum(
  [
    'CREATING_SYSTEM_RESOURCES',
    'CREATING_NETWORK_INFRASTRUCTURE',
    'PROVISIONING_CERTIFICATE',
    'PROVISIONING_SERVICE',
    'CREATING_DEPLOYMENT',
    'EVALUATING_HEALTH_CHECK',
    'ACTIVATING_DEPLOYMENT',
    'CERTIFICATE_LIMIT_EXCEEDED',
    'UNKNOWN_ERROR',
  ],
  { default: undefined },
)

export const ContainerServiceStateDetailSchema = t.Object(
  {
    code: t.Optional(t.Intersect([ContainerServiceStateDetailCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the current state of a container service.' },
)

export const ContainerServiceScaleSchema = t.Integer({ minimum: 1, maximum: 20 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ContainerServiceDeploymentStateSchema = t.UnionEnum(
  ['ACTIVATING', 'ACTIVE', 'INACTIVE', 'FAILED'],
  { default: undefined },
)

export const EnvironmentSchema = t.Record(t.String(), StringSchema)

export const ContainerServiceProtocolSchema = t.UnionEnum(['HTTP', 'HTTPS', 'TCP', 'UDP'], {
  default: undefined,
})

export const PortMapSchema = t.Record(t.String(), ContainerServiceProtocolSchema)

export const ContainerSchema = t.Object(
  {
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
    ports: t.Optional(t.Intersect([PortMapSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the settings of a container that will be launched, or that is launched, to an Amazon Lightsail container service.',
  },
)

export const ContainerMapSchema = t.Record(t.String(), ContainerSchema)

export const ContainerServiceHealthCheckConfigSchema = t.Object(
  {
    healthyThreshold: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    unhealthyThreshold: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    timeoutSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    intervalSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    successCodes: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the health check configuration of an Amazon Lightsail container service.',
  },
)

export const ContainerServiceEndpointSchema = t.Object(
  {
    containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerPort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    healthCheck: t.Optional(t.Intersect([ContainerServiceHealthCheckConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the public endpoint configuration of a deployment of an Amazon Lightsail container service.',
  },
)

export const ContainerServiceDeploymentSchema = t.Object(
  {
    version: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ContainerServiceDeploymentStateSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([ContainerMapSchema, t.Unknown()])),
    publicEndpoint: t.Optional(t.Intersect([ContainerServiceEndpointSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  },
)

export const ContainerServicePublicDomainsListSchema = t.Array(StringSchema)

export const ContainerServicePublicDomainsSchema = t.Record(
  t.String(),
  ContainerServicePublicDomainsListSchema,
)

export const ContainerServiceECRImagePullerRoleSchema = t.Object(
  {
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the activation status of the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const PrivateRegistryAccessSchema = t.Object(
  {
    ecrImagePullerRole: t.Optional(
      t.Intersect([ContainerServiceECRImagePullerRoleSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes the configuration for an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const ContainerServiceSchema = t.Object(
  {
    containerServiceName: t.Optional(t.Intersect([ContainerServiceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    power: t.Optional(t.Intersect([ContainerServicePowerNameSchema, t.Unknown()])),
    powerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([ContainerServiceStateSchema, t.Unknown()])),
    stateDetail: t.Optional(t.Intersect([ContainerServiceStateDetailSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([ContainerServiceScaleSchema, t.Unknown()])),
    currentDeployment: t.Optional(t.Intersect([ContainerServiceDeploymentSchema, t.Unknown()])),
    nextDeployment: t.Optional(t.Intersect([ContainerServiceDeploymentSchema, t.Unknown()])),
    isDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    privateDomainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publicDomainNames: t.Optional(t.Intersect([ContainerServicePublicDomainsSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    privateRegistryAccess: t.Optional(t.Intersect([PrivateRegistryAccessSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lightsail container service.' },
)

export const CreateContainerServiceResultSchema = t.Object({
  containerService: t.Optional(t.Intersect([ContainerServiceSchema, t.Unknown()])),
})

export const EndpointRequestSchema = t.Object(
  {
    containerName: t.Intersect([StringSchema, t.Unknown()]),
    containerPort: t.Intersect([IntegerSchema, t.Unknown()]),
    healthCheck: t.Optional(t.Intersect([ContainerServiceHealthCheckConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the settings of a public endpoint for an Amazon Lightsail container service.',
  },
)

export const ContainerServiceDeploymentRequestSchema = t.Object(
  {
    containers: t.Optional(t.Intersect([ContainerMapSchema, t.Unknown()])),
    publicEndpoint: t.Optional(t.Intersect([EndpointRequestSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a container deployment configuration of an Amazon Lightsail container service.</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p>',
  },
)

export const ContainerServiceECRImagePullerRoleRequestSchema = t.Object(
  { isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      '<p>Describes a request to activate or deactivate the role that you can use to grant an Amazon Lightsail container service access to Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>When activated, Lightsail creates an Identity and Access Management (IAM) role for the specified Lightsail container service. You can use the ARN of the role to create a trust relationship between your Lightsail container service and an Amazon ECR private repository in your Amazon Web Services account. This allows your container service to pull images from Amazon ECR private repositories. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const PrivateRegistryAccessRequestSchema = t.Object(
  {
    ecrImagePullerRole: t.Optional(
      t.Intersect([ContainerServiceECRImagePullerRoleRequestSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes a request to configure an Amazon Lightsail container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const CreateContainerServiceRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    power: t.Intersect([ContainerServicePowerNameSchema, t.Unknown()]),
    scale: t.Intersect([ContainerServiceScaleSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    publicDomainNames: t.Optional(t.Intersect([ContainerServicePublicDomainsSchema, t.Unknown()])),
    deployment: t.Optional(t.Intersect([ContainerServiceDeploymentRequestSchema, t.Unknown()])),
    privateRegistryAccess: t.Optional(
      t.Intersect([PrivateRegistryAccessRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateContainerServiceRequest' },
)

export const CreateContainerServiceDeploymentResultSchema = t.Object({
  containerService: t.Optional(t.Intersect([ContainerServiceSchema, t.Unknown()])),
})

export const CreateContainerServiceDeploymentRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    containers: t.Optional(t.Intersect([ContainerMapSchema, t.Unknown()])),
    publicEndpoint: t.Optional(t.Intersect([EndpointRequestSchema, t.Unknown()])),
  },
  { title: 'CreateContainerServiceDeploymentRequest' },
)

export const ContainerServiceRegistryLoginSchema = t.Object(
  {
    username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expiresAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    registry: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the sign-in credentials for the container image registry of an Amazon Lightsail account.',
  },
)

export const CreateContainerServiceRegistryLoginResultSchema = t.Object({
  registryLogin: t.Optional(t.Intersect([ContainerServiceRegistryLoginSchema, t.Unknown()])),
})

export const CreateContainerServiceRegistryLoginRequestSchema = t.Object(
  {},
  { title: 'CreateContainerServiceRegistryLoginRequest' },
)

export const CreateDiskResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AddOnTypeSchema = t.UnionEnum(['AutoSnapshot', 'StopInstanceOnIdle'], {
  default: undefined,
})

export const TimeOfDaySchema = t.String({ pattern: '^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$' })

export const AutoSnapshotAddOnRequestSchema = t.Object(
  { snapshotTimeOfDay: t.Optional(t.Intersect([TimeOfDaySchema, t.Unknown()])) },
  {
    description:
      '<p>Describes a request to enable or modify the automatic snapshot add-on for an Amazon Lightsail instance or disk.</p> <p>When you modify the automatic snapshot time for a resource, it is typically effective immediately except under the following conditions:</p> <ul> <li> <p>If an automatic snapshot has been created for the current day, and you change the snapshot time to a later time of day, then the new snapshot time will be effective the following day. This ensures that two snapshots are not created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to an earlier time of day, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day.</p> </li> <li> <p>If an automatic snapshot has not yet been created for the current day, and you change the snapshot time to a time that is within 30 minutes from your current time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> <li> <p>If an automatic snapshot is scheduled to be created within 30 minutes from your current time and you change the snapshot time, then the new snapshot time will be effective the following day and a snapshot is automatically created at the previously set time for the current day. This ensures that a snapshot is created for the current day, because 30 minutes is required between your current time and the new snapshot time that you specify.</p> </li> </ul>',
  },
)

export const StopInstanceOnIdleRequestSchema = t.Object(
  {
    threshold: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a request to create or edit the <code>StopInstanceOnIdle</code> add-on.</p> <important> <p>This add-on only applies to Lightsail for Research resources.</p> </important>',
  },
)

export const AddOnRequestSchema = t.Object(
  {
    addOnType: t.Intersect([AddOnTypeSchema, t.Unknown()]),
    autoSnapshotAddOnRequest: t.Optional(
      t.Intersect([AutoSnapshotAddOnRequestSchema, t.Unknown()]),
    ),
    stopInstanceOnIdleRequest: t.Optional(
      t.Intersect([StopInstanceOnIdleRequestSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes a request to enable, modify, or disable an add-on for an Amazon Lightsail resource.</p> <note> <p>An additional cost may be associated with enabling add-ons. For more information, see the <a href="https://aws.amazon.com/lightsail/pricing/">Lightsail pricing page</a>.</p> </note>',
  },
)

export const AddOnRequestListSchema = t.Array(AddOnRequestSchema)

export const CreateDiskRequestSchema = t.Object(
  {
    diskName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    availabilityZone: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    sizeInGb: t.Intersect([IntegerSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnRequestListSchema, t.Unknown()])),
  },
  { title: 'CreateDiskRequest' },
)

export const CreateDiskFromSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateDiskFromSnapshotRequestSchema = t.Object(
  {
    diskName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    diskSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    availabilityZone: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    sizeInGb: t.Intersect([IntegerSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnRequestListSchema, t.Unknown()])),
    sourceDiskName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    restoreDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    useLatestRestorableAutoSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateDiskFromSnapshotRequest' },
)

export const CreateDiskSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateDiskSnapshotRequestSchema = t.Object(
  {
    diskName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    diskSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDiskSnapshotRequest' },
)

export const OriginProtocolPolicyEnumSchema = t.UnionEnum(['http-only', 'https-only'], {
  default: undefined,
})

export const OriginSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    regionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    protocolPolicy: t.Optional(t.Intersect([OriginProtocolPolicyEnumSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  },
)

export const BehaviorEnumSchema = t.UnionEnum(['dont-cache', 'cache'], { default: undefined })

export const CacheBehaviorSchema = t.Object(
  { behavior: t.Optional(t.Intersect([BehaviorEnumSchema, t.Unknown()])) },
  {
    description:
      'Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.',
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ForwardValuesSchema = t.UnionEnum(['none', 'allow-list', 'all'], {
  default: undefined,
})

export const CookieObjectSchema = t.Object(
  {
    option: t.Optional(t.Intersect([ForwardValuesSchema, t.Unknown()])),
    cookiesAllowList: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.</p> <p>For the cookies that you specify, your distribution caches separate versions of the specified content based on the cookie values in viewer requests.</p>',
  },
)

export const HeaderEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const HeaderForwardListSchema = t.Array(HeaderEnumSchema)

export const HeaderObjectSchema = t.Object(
  {
    option: t.Optional(t.Intersect([ForwardValuesSchema, t.Unknown()])),
    headersAllowList: t.Optional(t.Intersect([HeaderForwardListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the request headers that a Lightsail distribution bases caching on.</p> <p>For the headers that you specify, your distribution caches separate versions of the specified content based on the header values in viewer requests. For example, suppose viewer requests for <code>logo.jpg</code> contain a custom <code>product</code> header that has a value of either <code>acme</code> or <code>apex</code>, and you configure your distribution to cache your content based on values in the <code>product</code> header. Your distribution forwards the <code>product</code> header to the origin and caches the response from the origin once for each header value. </p>',
  },
)

export const QueryStringObjectSchema = t.Object(
  {
    option: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    queryStringsAllowList: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.</p> <p>For the query strings that you specify, your distribution caches separate versions of the specified content based on the query string values in viewer requests.</p>',
  },
)

export const CacheSettingsSchema = t.Object(
  {
    defaultTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    minimumTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    maximumTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    allowedHTTPMethods: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    cachedHTTPMethods: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    forwardedCookies: t.Optional(t.Intersect([CookieObjectSchema, t.Unknown()])),
    forwardedHeaders: t.Optional(t.Intersect([HeaderObjectSchema, t.Unknown()])),
    forwardedQueryStrings: t.Optional(t.Intersect([QueryStringObjectSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>These settings apply only to your distribution's <code>cacheBehaviors</code> (including the <code>defaultCacheBehavior</code>) that have a <code>behavior</code> of <code>cache</code>.</p>",
  },
)

export const CacheBehaviorPerPathSchema = t.Object(
  {
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    behavior: t.Optional(t.Intersect([BehaviorEnumSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A per-path cache behavior is used to override, or add an exception to, the default cache behavior of a distribution. For example, if the <code>cacheBehavior</code> is set to <code>cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will cache. Alternately, if the distribution's <code>cacheBehavior</code> is <code>dont-cache</code>, then a per-path cache behavior can be used to specify a directory, file, or file type that your distribution will not cache.</p>",
  },
)

export const CacheBehaviorListSchema = t.Array(CacheBehaviorPerPathSchema)

export const IpAddressTypeSchema = t.UnionEnum(['dualstack', 'ipv4'], { default: undefined })

export const LightsailDistributionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    alternativeDomainNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    bundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    origin: t.Optional(t.Intersect([OriginSchema, t.Unknown()])),
    originPublicDNS: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    defaultCacheBehavior: t.Optional(t.Intersect([CacheBehaviorSchema, t.Unknown()])),
    cacheBehaviorSettings: t.Optional(t.Intersect([CacheSettingsSchema, t.Unknown()])),
    cacheBehaviors: t.Optional(t.Intersect([CacheBehaviorListSchema, t.Unknown()])),
    ableToUpdateBundle: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describes an Amazon Lightsail content delivery network (CDN) distribution.' },
)

export const CreateDistributionResultSchema = t.Object({
  distribution: t.Optional(t.Intersect([LightsailDistributionSchema, t.Unknown()])),
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const InputOriginSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    regionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    protocolPolicy: t.Optional(t.Intersect([OriginProtocolPolicyEnumSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>An origin can be a Lightsail instance, bucket, or load balancer. A distribution pulls content from an origin, caches it, and serves it to viewers via a worldwide network of edge servers.</p>',
  },
)

export const CreateDistributionRequestSchema = t.Object(
  {
    distributionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    origin: t.Intersect([InputOriginSchema, t.Unknown()]),
    defaultCacheBehavior: t.Intersect([CacheBehaviorSchema, t.Unknown()]),
    cacheBehaviorSettings: t.Optional(t.Intersect([CacheSettingsSchema, t.Unknown()])),
    cacheBehaviors: t.Optional(t.Intersect([CacheBehaviorListSchema, t.Unknown()])),
    bundleId: t.Intersect([StringSchema, t.Unknown()]),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDistributionRequest' },
)

export const CreateDomainResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const CreateDomainRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDomainRequest' },
)

export const CreateDomainEntryResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DomainEntryTypeSchema = t.String()

export const DomainEntryOptionsSchema = t.Record(t.String(), StringSchema)

export const DomainEntrySchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    target: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isAlias: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DomainEntryTypeSchema, t.Unknown()])),
    options: t.Optional(t.Intersect([DomainEntryOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a domain recordset entry.' },
)

export const CreateDomainEntryRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    domainEntry: t.Intersect([DomainEntrySchema, t.Unknown()]),
  },
  { title: 'CreateDomainEntryRequest' },
)

export const StatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SensitiveNonEmptyStringSchema = t.String({ pattern: '.*\\S.*' })

export const SessionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([SensitiveNonEmptyStringSchema, t.Unknown()])),
    isPrimary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a web-based, remote graphical user interface (GUI), NICE DCV session. The session is used to access a virtual computer’s operating system or application.',
  },
)

export const SessionsSchema = t.Array(SessionSchema)

export const CreateGUISessionAccessDetailsResultSchema = t.Object({
  resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  percentageComplete: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  sessions: t.Optional(t.Intersect([SessionsSchema, t.Unknown()])),
})

export const CreateGUISessionAccessDetailsRequestSchema = t.Object(
  { resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'CreateGUISessionAccessDetailsRequest' },
)

export const CreateInstanceSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateInstanceSnapshotRequestSchema = t.Object(
  {
    instanceSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceSnapshotRequest' },
)

export const CreateInstancesResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateInstancesRequestSchema = t.Object(
  {
    instanceNames: t.Intersect([StringListSchema, t.Unknown()]),
    availabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    customImageName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    blueprintId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    bundleId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    userData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    keyPairName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnRequestListSchema, t.Unknown()])),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
  },
  { title: 'CreateInstancesRequest' },
)

export const CreateInstancesFromSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DiskMapSchema = t.Object(
  {
    originalDiskPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    newDiskName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { description: 'Describes a block storage disk mapping.' },
)

export const DiskMapListSchema = t.Array(DiskMapSchema)

export const AttachedDiskMapSchema = t.Record(t.String(), DiskMapListSchema)

export const CreateInstancesFromSnapshotRequestSchema = t.Object(
  {
    instanceNames: t.Intersect([StringListSchema, t.Unknown()]),
    attachedDiskMapping: t.Optional(t.Intersect([AttachedDiskMapSchema, t.Unknown()])),
    availabilityZone: t.Intersect([StringSchema, t.Unknown()]),
    instanceSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    bundleId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    userData: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    keyPairName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnRequestListSchema, t.Unknown()])),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    sourceInstanceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    restoreDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    useLatestRestorableAutoSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateInstancesFromSnapshotRequest' },
)

export const Base64Schema = t.String()

export const KeyPairSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    fingerprint: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
  },
  { description: 'Describes an SSH key pair.' },
)

export const CreateKeyPairResultSchema = t.Object({
  keyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
  publicKeyBase64: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
  privateKeyBase64: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const CreateKeyPairRequestSchema = t.Object(
  {
    keyPairName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateKeyPairRequest' },
)

export const CreateLoadBalancerResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DomainNameListSchema = t.Array(DomainNameSchema)

export const CreateLoadBalancerRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instancePort: t.Intersect([PortSchema, t.Unknown()]),
    healthCheckPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    certificateName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    certificateDomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    certificateAlternativeNames: t.Optional(t.Intersect([DomainNameListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    tlsPolicyName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateLoadBalancerRequest' },
)

export const CreateLoadBalancerTlsCertificateResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateLoadBalancerTlsCertificateRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    certificateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    certificateDomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    certificateAlternativeNames: t.Optional(t.Intersect([DomainNameListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLoadBalancerTlsCertificateRequest' },
)

export const CreateRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const SensitiveStringSchema = t.String()

export const CreateRelationalDatabaseRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    availabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    relationalDatabaseBlueprintId: t.Intersect([StringSchema, t.Unknown()]),
    relationalDatabaseBundleId: t.Intersect([StringSchema, t.Unknown()]),
    masterDatabaseName: t.Intersect([StringSchema, t.Unknown()]),
    masterUsername: t.Intersect([StringSchema, t.Unknown()]),
    masterUserPassword: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    preferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    preferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publiclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRelationalDatabaseRequest' },
)

export const CreateRelationalDatabaseFromSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateRelationalDatabaseFromSnapshotRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    availabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publiclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    relationalDatabaseSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    relationalDatabaseBundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceRelationalDatabaseName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    restoreTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    useLatestRestorableTime: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRelationalDatabaseFromSnapshotRequest' },
)

export const CreateRelationalDatabaseSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const CreateRelationalDatabaseSnapshotRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    relationalDatabaseSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRelationalDatabaseSnapshotRequest' },
)

export const DeleteAlarmResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteAlarmRequestSchema = t.Object(
  { alarmName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteAlarmRequest' },
)

export const DeleteAutoSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const AutoSnapshotDateSchema = t.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' })

export const DeleteAutoSnapshotRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    date: t.Intersect([AutoSnapshotDateSchema, t.Unknown()]),
  },
  { title: 'DeleteAutoSnapshotRequest' },
)

export const DeleteBucketResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteBucketRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    forceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteBucketRequest' },
)

export const DeleteBucketAccessKeyResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteBucketAccessKeyRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    accessKeyId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'DeleteBucketAccessKeyRequest' },
)

export const DeleteCertificateResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteCertificateRequestSchema = t.Object(
  { certificateName: t.Intersect([CertificateNameSchema, t.Unknown()]) },
  { title: 'DeleteCertificateRequest' },
)

export const DeleteContactMethodResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteContactMethodRequestSchema = t.Object(
  { protocol: t.Intersect([ContactProtocolSchema, t.Unknown()]) },
  { title: 'DeleteContactMethodRequest' },
)

export const DeleteContainerImageResultSchema = t.Object({})

export const DeleteContainerImageRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    image: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteContainerImageRequest' },
)

export const DeleteContainerServiceResultSchema = t.Object({})

export const DeleteContainerServiceRequestSchema = t.Object(
  { serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]) },
  { title: 'DeleteContainerServiceRequest' },
)

export const DeleteDiskResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteDiskRequestSchema = t.Object(
  {
    diskName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    forceDeleteAddOns: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteDiskRequest' },
)

export const DeleteDiskSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteDiskSnapshotRequestSchema = t.Object(
  { diskSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteDiskSnapshotRequest' },
)

export const DeleteDistributionResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DeleteDistributionRequestSchema = t.Object(
  { distributionName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])) },
  { title: 'DeleteDistributionRequest' },
)

export const DeleteDomainResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DeleteDomainRequestSchema = t.Object(
  { domainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'DeleteDomainRequest' },
)

export const DeleteDomainEntryResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DeleteDomainEntryRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    domainEntry: t.Intersect([DomainEntrySchema, t.Unknown()]),
  },
  { title: 'DeleteDomainEntryRequest' },
)

export const DeleteInstanceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteInstanceRequestSchema = t.Object(
  {
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    forceDeleteAddOns: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteInstanceRequest' },
)

export const DeleteInstanceSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteInstanceSnapshotRequestSchema = t.Object(
  { instanceSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteInstanceSnapshotRequest' },
)

export const DeleteKeyPairResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DeleteKeyPairRequestSchema = t.Object(
  {
    keyPairName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    expectedFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteKeyPairRequest' },
)

export const DeleteKnownHostKeysResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteKnownHostKeysRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteKnownHostKeysRequest' },
)

export const DeleteLoadBalancerResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteLoadBalancerRequestSchema = t.Object(
  { loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteLoadBalancerRequest' },
)

export const DeleteLoadBalancerTlsCertificateResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteLoadBalancerTlsCertificateRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    certificateName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteLoadBalancerTlsCertificateRequest' },
)

export const DeleteRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteRelationalDatabaseRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    skipFinalSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    finalRelationalDatabaseSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'DeleteRelationalDatabaseRequest' },
)

export const DeleteRelationalDatabaseSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DeleteRelationalDatabaseSnapshotRequestSchema = t.Object(
  { relationalDatabaseSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteRelationalDatabaseSnapshotRequest' },
)

export const DetachCertificateFromDistributionResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const DetachCertificateFromDistributionRequestSchema = t.Object(
  { distributionName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DetachCertificateFromDistributionRequest' },
)

export const DetachDiskResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DetachDiskRequestSchema = t.Object(
  { diskName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DetachDiskRequest' },
)

export const DetachInstancesFromLoadBalancerResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DetachInstancesFromLoadBalancerRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    instanceNames: t.Intersect([ResourceNameListSchema, t.Unknown()]),
  },
  { title: 'DetachInstancesFromLoadBalancerRequest' },
)

export const DetachStaticIpResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DetachStaticIpRequestSchema = t.Object(
  { staticIpName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DetachStaticIpRequest' },
)

export const DisableAddOnResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const DisableAddOnRequestSchema = t.Object(
  {
    addOnType: t.Intersect([AddOnTypeSchema, t.Unknown()]),
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'DisableAddOnRequest' },
)

export const DownloadDefaultKeyPairResultSchema = t.Object({
  publicKeyBase64: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
  privateKeyBase64: t.Optional(t.Intersect([Base64Schema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
})

export const DownloadDefaultKeyPairRequestSchema = t.Object(
  {},
  { title: 'DownloadDefaultKeyPairRequest' },
)

export const EnableAddOnResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const EnableAddOnRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    addOnRequest: t.Intersect([AddOnRequestSchema, t.Unknown()]),
  },
  { title: 'EnableAddOnRequest' },
)

export const ExportSnapshotResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ExportSnapshotRequestSchema = t.Object(
  { sourceSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'ExportSnapshotRequest' },
)

export const GetActiveNamesResultSchema = t.Object({
  activeNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetActiveNamesRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetActiveNamesRequest' },
)

export const ResourceArnSchema = t.String({
  pattern: '^arn:(aws[^:]*):([a-zA-Z0-9-]+):([a-z0-9-]+):([0-9]+):([a-zA-Z]+)/([a-zA-Z0-9-]+)$',
})

export const MonitoredResourceInfoSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes resource being monitored by an alarm.</p> <p>An alarm is a way to monitor your Amazon Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  },
)

export const ComparisonOperatorSchema = t.UnionEnum(
  [
    'GreaterThanOrEqualToThreshold',
    'GreaterThanThreshold',
    'LessThanThreshold',
    'LessThanOrEqualToThreshold',
  ],
  { default: undefined },
)

export const MetricPeriodSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const DoubleSchema = t.Number({ format: 'double' })

export const TreatMissingDataSchema = t.UnionEnum(
  ['breaching', 'notBreaching', 'ignore', 'missing'],
  { default: undefined },
)

export const MetricStatisticSchema = t.UnionEnum(
  ['Minimum', 'Maximum', 'Sum', 'Average', 'SampleCount'],
  { default: undefined },
)

export const MetricNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AlarmStateSchema = t.UnionEnum(['OK', 'ALARM', 'INSUFFICIENT_DATA'], {
  default: undefined,
})

export const MetricUnitSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ContactProtocolsListSchema = t.Array(ContactProtocolSchema)

export const NotificationTriggerListSchema = t.Array(AlarmStateSchema)

export const AlarmSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    monitoredResourceInfo: t.Optional(t.Intersect([MonitoredResourceInfoSchema, t.Unknown()])),
    comparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    evaluationPeriods: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    period: t.Optional(t.Intersect([MetricPeriodSchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    datapointsToAlarm: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    treatMissingData: t.Optional(t.Intersect([TreatMissingDataSchema, t.Unknown()])),
    statistic: t.Optional(t.Intersect([MetricStatisticSchema, t.Unknown()])),
    metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([AlarmStateSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
    contactProtocols: t.Optional(t.Intersect([ContactProtocolsListSchema, t.Unknown()])),
    notificationTriggers: t.Optional(t.Intersect([NotificationTriggerListSchema, t.Unknown()])),
    notificationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an alarm.</p> <p>An alarm is a way to monitor your Lightsail resource metrics. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms">Alarms in Amazon Lightsail</a>.</p>',
  },
)

export const AlarmsListSchema = t.Array(AlarmSchema)

export const GetAlarmsResultSchema = t.Object({
  alarms: t.Optional(t.Intersect([AlarmsListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetAlarmsRequestSchema = t.Object(
  {
    alarmName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    monitoredResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'GetAlarmsRequest' },
)

export const AutoSnapshotStatusSchema = t.UnionEnum(
  ['Success', 'Failed', 'InProgress', 'NotFound'],
  { default: undefined },
)

export const AttachedDiskSchema = t.Object(
  {
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a block storage disk that is attached to an instance, and is included in an automatic snapshot.',
  },
)

export const AttachedDiskListSchema = t.Array(AttachedDiskSchema)

export const AutoSnapshotDetailsSchema = t.Object(
  {
    date: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AutoSnapshotStatusSchema, t.Unknown()])),
    fromAttachedDisks: t.Optional(t.Intersect([AttachedDiskListSchema, t.Unknown()])),
  },
  { description: 'Describes an automatic snapshot.' },
)

export const AutoSnapshotDetailsListSchema = t.Array(AutoSnapshotDetailsSchema)

export const GetAutoSnapshotsResultSchema = t.Object({
  resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  autoSnapshots: t.Optional(t.Intersect([AutoSnapshotDetailsListSchema, t.Unknown()])),
})

export const GetAutoSnapshotsRequestSchema = t.Object(
  { resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetAutoSnapshotsRequest' },
)

export const BlueprintTypeSchema = t.UnionEnum(['os', 'app'], { default: undefined })

export const InstancePlatformSchema = t.UnionEnum(['LINUX_UNIX', 'WINDOWS'], { default: undefined })

export const AppCategorySchema = t.Literal('LfR')

export const BlueprintSchema = t.Object(
  {
    blueprintId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([BlueprintTypeSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    minPower: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    versionCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    productUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    licenseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([InstancePlatformSchema, t.Unknown()])),
    appCategory: t.Optional(t.Intersect([AppCategorySchema, t.Unknown()])),
  },
  { description: 'Describes a blueprint (a virtual private server image).' },
)

export const BlueprintListSchema = t.Array(BlueprintSchema)

export const GetBlueprintsResultSchema = t.Object({
  blueprints: t.Optional(t.Intersect([BlueprintListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetBlueprintsRequestSchema = t.Object(
  {
    includeInactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    appCategory: t.Optional(t.Intersect([AppCategorySchema, t.Unknown()])),
  },
  { title: 'GetBlueprintsRequest' },
)

export const AccessKeyListSchema = t.Array(AccessKeySchema)

export const GetBucketAccessKeysResultSchema = t.Object({
  accessKeys: t.Optional(t.Intersect([AccessKeyListSchema, t.Unknown()])),
})

export const GetBucketAccessKeysRequestSchema = t.Object(
  { bucketName: t.Intersect([BucketNameSchema, t.Unknown()]) },
  { title: 'GetBucketAccessKeysRequest' },
)

export const FloatSchema = t.Number({ format: 'float' })

export const BucketBundleSchema = t.Object(
  {
    bundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    price: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    storagePerMonthInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    transferPerMonthInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the specifications of a bundle that can be applied to an Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p>',
  },
)

export const BucketBundleListSchema = t.Array(BucketBundleSchema)

export const GetBucketBundlesResultSchema = t.Object({
  bundles: t.Optional(t.Intersect([BucketBundleListSchema, t.Unknown()])),
})

export const GetBucketBundlesRequestSchema = t.Object(
  { includeInactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'GetBucketBundlesRequest' },
)

export const BucketMetricNameSchema = t.UnionEnum(['BucketSizeBytes', 'NumberOfObjects'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const MetricDatapointSchema = t.Object(
  {
    average: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    maximum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    minimum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    sampleCount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    sum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  { description: 'Describes the metric data point.' },
)

export const MetricDatapointListSchema = t.Array(MetricDatapointSchema)

export const GetBucketMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([BucketMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const MetricStatisticListSchema = t.Array(MetricStatisticSchema)

export const GetBucketMetricDataRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    metricName: t.Intersect([BucketMetricNameSchema, t.Unknown()]),
    startTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    endTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
    unit: t.Intersect([MetricUnitSchema, t.Unknown()]),
  },
  { title: 'GetBucketMetricDataRequest' },
)

export const BucketListSchema = t.Array(BucketSchema)

export const AccountLevelBpaSyncStatusSchema = t.UnionEnum(
  ['InSync', 'Failed', 'NeverSynced', 'Defaulted'],
  { default: undefined },
)

export const BPAStatusMessageSchema = t.UnionEnum(
  ['DEFAULTED_FOR_SLR_MISSING', 'SYNC_ON_HOLD', 'DEFAULTED_FOR_SLR_MISSING_ON_HOLD', 'Unknown'],
  { default: undefined },
)

export const AccountLevelBpaSyncSchema = t.Object(
  {
    status: t.Optional(t.Intersect([AccountLevelBpaSyncStatusSchema, t.Unknown()])),
    lastSyncedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([BPAStatusMessageSchema, t.Unknown()])),
    bpaImpactsLightsail: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access (BPA) feature for your Lightsail buckets.</p> <p>The account-level BPA feature of Amazon S3 provides centralized controls to limit public access to all Amazon S3 buckets in an account. BPA can make all Amazon S3 buckets in an Amazon Web Services account private regardless of the individual bucket and object permissions that are configured. Lightsail buckets take into account the Amazon S3 account-level BPA configuration when allowing or denying public access. To do this, Lightsail periodically fetches the account-level BPA configuration from Amazon S3. When the account-level BPA status is <code>InSync</code>, the Amazon S3 account-level BPA configuration is synchronized and it applies to your Lightsail buckets. For more information about Amazon Simple Storage Service account-level BPA and how it affects Lightsail buckets, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-block-public-access-for-buckets">Block public access for buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const GetBucketsResultSchema = t.Object({
  buckets: t.Optional(t.Intersect([BucketListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  accountLevelBpaSync: t.Optional(t.Intersect([AccountLevelBpaSyncSchema, t.Unknown()])),
})

export const GetBucketsRequestSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    includeConnectedResources: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetBucketsRequest' },
)

export const InstancePlatformListSchema = t.Array(InstancePlatformSchema)

export const AppCategoryListSchema = t.Array(AppCategorySchema)

export const BundleSchema = t.Object(
  {
    price: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    cpuCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    diskSizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    bundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    power: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ramSizeInGb: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    transferPerMonthInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    supportedPlatforms: t.Optional(t.Intersect([InstancePlatformListSchema, t.Unknown()])),
    supportedAppCategories: t.Optional(t.Intersect([AppCategoryListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a bundle, which is a set of specs describing your virtual private server (or <i>instance</i>).',
  },
)

export const BundleListSchema = t.Array(BundleSchema)

export const GetBundlesResultSchema = t.Object({
  bundles: t.Optional(t.Intersect([BundleListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetBundlesRequestSchema = t.Object(
  {
    includeInactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    appCategory: t.Optional(t.Intersect([AppCategorySchema, t.Unknown()])),
  },
  { title: 'GetBundlesRequest' },
)

export const CertificateSummaryListSchema = t.Array(CertificateSummarySchema)

export const GetCertificatesResultSchema = t.Object({
  certificates: t.Optional(t.Intersect([CertificateSummaryListSchema, t.Unknown()])),
})

export const CertificateStatusListSchema = t.Array(CertificateStatusSchema)

export const IncludeCertificateDetailsSchema = t.Boolean()

export const GetCertificatesRequestSchema = t.Object(
  {
    certificateStatuses: t.Optional(t.Intersect([CertificateStatusListSchema, t.Unknown()])),
    includeCertificateDetails: t.Optional(
      t.Intersect([IncludeCertificateDetailsSchema, t.Unknown()]),
    ),
    certificateName: t.Optional(t.Intersect([CertificateNameSchema, t.Unknown()])),
  },
  { title: 'GetCertificatesRequest' },
)

export const RecordStateSchema = t.UnionEnum(['Started', 'Succeeded', 'Failed'], {
  default: undefined,
})

export const CloudFormationStackRecordSourceTypeSchema = t.Literal('ExportSnapshotRecord')

export const CloudFormationStackRecordSourceInfoSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([CloudFormationStackRecordSourceTypeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the source of a CloudFormation stack record (i.e., the export snapshot record).',
  },
)

export const CloudFormationStackRecordSourceInfoListSchema = t.Array(
  CloudFormationStackRecordSourceInfoSchema,
)

export const DestinationInfoSchema = t.Object(
  {
    id: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    service: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes the destination of a record.' },
)

export const CloudFormationStackRecordSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([RecordStateSchema, t.Unknown()])),
    sourceInfo: t.Optional(
      t.Intersect([CloudFormationStackRecordSourceInfoListSchema, t.Unknown()]),
    ),
    destinationInfo: t.Optional(t.Intersect([DestinationInfoSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a CloudFormation stack record created as a result of the <code>create cloud formation stack</code> action.</p> <p>A CloudFormation stack record provides information about the AWS CloudFormation stack used to create a new Amazon Elastic Compute Cloud instance from an exported Lightsail instance snapshot.</p>',
  },
)

export const CloudFormationStackRecordListSchema = t.Array(CloudFormationStackRecordSchema)

export const GetCloudFormationStackRecordsResultSchema = t.Object({
  cloudFormationStackRecords: t.Optional(
    t.Intersect([CloudFormationStackRecordListSchema, t.Unknown()]),
  ),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetCloudFormationStackRecordsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetCloudFormationStackRecordsRequest' },
)

export const ContactMethodStatusSchema = t.UnionEnum(['PendingVerification', 'Valid', 'Invalid'], {
  default: undefined,
})

export const ContactMethodSchema = t.Object(
  {
    contactEndpoint: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ContactMethodStatusSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([ContactProtocolSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a contact method.</p> <p>A contact method is a way to send you notifications. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications">Notifications in Amazon Lightsail</a>.</p>',
  },
)

export const ContactMethodsListSchema = t.Array(ContactMethodSchema)

export const GetContactMethodsResultSchema = t.Object({
  contactMethods: t.Optional(t.Intersect([ContactMethodsListSchema, t.Unknown()])),
})

export const GetContactMethodsRequestSchema = t.Object(
  { protocols: t.Optional(t.Intersect([ContactProtocolsListSchema, t.Unknown()])) },
  { title: 'GetContactMethodsRequest' },
)

export const ContainerServiceMetadataEntrySchema = t.Record(t.String(), StringSchema)

export const ContainerServiceMetadataEntryListSchema = t.Array(ContainerServiceMetadataEntrySchema)

export const GetContainerAPIMetadataResultSchema = t.Object({
  metadata: t.Optional(t.Intersect([ContainerServiceMetadataEntryListSchema, t.Unknown()])),
})

export const GetContainerAPIMetadataRequestSchema = t.Object(
  {},
  { title: 'GetContainerAPIMetadataRequest' },
)

export const ContainerImageSchema = t.Object(
  {
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    digest: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a container image that is registered to an Amazon Lightsail container service.',
  },
)

export const ContainerImageListSchema = t.Array(ContainerImageSchema)

export const GetContainerImagesResultSchema = t.Object({
  containerImages: t.Optional(t.Intersect([ContainerImageListSchema, t.Unknown()])),
})

export const GetContainerImagesRequestSchema = t.Object(
  { serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]) },
  { title: 'GetContainerImagesRequest' },
)

export const ContainerServiceLogEventSchema = t.Object(
  {
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the log events of a container of an Amazon Lightsail container service.',
  },
)

export const ContainerServiceLogEventListSchema = t.Array(ContainerServiceLogEventSchema)

export const GetContainerLogResultSchema = t.Object({
  logEvents: t.Optional(t.Intersect([ContainerServiceLogEventListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetContainerLogRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    containerName: t.Intersect([StringSchema, t.Unknown()]),
    startTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    filterPattern: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetContainerLogRequest' },
)

export const ContainerServiceDeploymentListSchema = t.Array(ContainerServiceDeploymentSchema)

export const GetContainerServiceDeploymentsResultSchema = t.Object({
  deployments: t.Optional(t.Intersect([ContainerServiceDeploymentListSchema, t.Unknown()])),
})

export const GetContainerServiceDeploymentsRequestSchema = t.Object(
  { serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]) },
  { title: 'GetContainerServiceDeploymentsRequest' },
)

export const ContainerServiceMetricNameSchema = t.UnionEnum(
  ['CPUUtilization', 'MemoryUtilization'],
  { default: undefined },
)

export const GetContainerServiceMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([ContainerServiceMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const GetContainerServiceMetricDataRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    metricName: t.Intersect([ContainerServiceMetricNameSchema, t.Unknown()]),
    startTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    endTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
  },
  { title: 'GetContainerServiceMetricDataRequest' },
)

export const ContainerServicePowerSchema = t.Object(
  {
    powerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    price: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    cpuCount: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    ramSizeInGb: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the powers that can be specified for an Amazon Lightsail container service.</p> <p>The power specifies the amount of RAM, the number of vCPUs, and the base price of the container service.</p>',
  },
)

export const ContainerServicePowerListSchema = t.Array(ContainerServicePowerSchema)

export const GetContainerServicePowersResultSchema = t.Object({
  powers: t.Optional(t.Intersect([ContainerServicePowerListSchema, t.Unknown()])),
})

export const GetContainerServicePowersRequestSchema = t.Object(
  {},
  { title: 'GetContainerServicePowersRequest' },
)

export const ContainerServiceListSchema = t.Array(ContainerServiceSchema)

export const ContainerServicesListResultSchema = t.Object({
  containerServices: t.Optional(t.Intersect([ContainerServiceListSchema, t.Unknown()])),
})

export const GetContainerServicesRequestSchema = t.Object(
  { serviceName: t.Optional(t.Intersect([ContainerServiceNameSchema, t.Unknown()])) },
  { title: 'GetContainerServicesRequest' },
)

export const PricingUnitSchema = t.UnionEnum(['GB', 'Hrs', 'GB-Mo', 'Bundles', 'Queries'], {
  default: undefined,
})

export const CurrencySchema = t.Literal('USD')

export const TimePeriodSchema = t.Object(
  {
    start: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    end: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  {
    description:
      'Sets the start date and end date for retrieving a cost estimate. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
  },
)

export const EstimateByTimeSchema = t.Object(
  {
    usageCost: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    pricingUnit: t.Optional(t.Intersect([PricingUnitSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    currency: t.Optional(t.Intersect([CurrencySchema, t.Unknown()])),
    timePeriod: t.Optional(t.Intersect([TimePeriodSchema, t.Unknown()])),
  },
  { description: "An estimate that's associated with a time period. " },
)

export const EstimatesByTimeSchema = t.Array(EstimateByTimeSchema)

export const CostEstimateSchema = t.Object(
  {
    usageType: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    resultsByTime: t.Optional(t.Intersect([EstimatesByTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the estimated cost for resources in your Lightsail for Research account.',
  },
)

export const CostEstimatesSchema = t.Array(CostEstimateSchema)

export const ResourceBudgetEstimateSchema = t.Object(
  {
    resourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    costEstimates: t.Optional(t.Intersect([CostEstimatesSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  { description: 'Describes the estimated cost or usage that a budget tracks.' },
)

export const ResourcesBudgetEstimateSchema = t.Array(ResourceBudgetEstimateSchema)

export const GetCostEstimateResultSchema = t.Object({
  resourcesBudgetEstimate: t.Optional(t.Intersect([ResourcesBudgetEstimateSchema, t.Unknown()])),
})

export const GetCostEstimateRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    startTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    endTime: t.Intersect([IsoDateSchema, t.Unknown()]),
  },
  { title: 'GetCostEstimateRequest' },
)

export const AddOnSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    snapshotTimeOfDay: t.Optional(t.Intersect([TimeOfDaySchema, t.Unknown()])),
    nextSnapshotTimeOfDay: t.Optional(t.Intersect([TimeOfDaySchema, t.Unknown()])),
    threshold: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    duration: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an add-on that is enabled for an Amazon Lightsail resource.' },
)

export const AddOnListSchema = t.Array(AddOnSchema)

export const DiskStateSchema = t.UnionEnum(['pending', 'error', 'available', 'in-use', 'unknown'], {
  default: undefined,
})

export const AutoMountStatusSchema = t.UnionEnum(['Failed', 'Pending', 'Mounted', 'NotMounted'], {
  default: undefined,
})

export const DiskSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnListSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isSystemDisk: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    iops: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([DiskStateSchema, t.Unknown()])),
    attachedTo: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    isAttached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    attachmentState: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    gbInUse: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    autoMountStatus: t.Optional(t.Intersect([AutoMountStatusSchema, t.Unknown()])),
  },
  { description: 'Describes a block storage disk.' },
)

export const GetDiskResultSchema = t.Object({
  disk: t.Optional(t.Intersect([DiskSchema, t.Unknown()])),
})

export const GetDiskRequestSchema = t.Object(
  { diskName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetDiskRequest' },
)

export const DiskSnapshotStateSchema = t.UnionEnum(['pending', 'completed', 'error', 'unknown'], {
  default: undefined,
})

export const DiskSnapshotSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([DiskSnapshotStateSchema, t.Unknown()])),
    progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromDiskName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    fromDiskArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    fromInstanceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    isFromAutoSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a block storage disk snapshot.' },
)

export const GetDiskSnapshotResultSchema = t.Object({
  diskSnapshot: t.Optional(t.Intersect([DiskSnapshotSchema, t.Unknown()])),
})

export const GetDiskSnapshotRequestSchema = t.Object(
  { diskSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetDiskSnapshotRequest' },
)

export const DiskSnapshotListSchema = t.Array(DiskSnapshotSchema)

export const GetDiskSnapshotsResultSchema = t.Object({
  diskSnapshots: t.Optional(t.Intersect([DiskSnapshotListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDiskSnapshotsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetDiskSnapshotsRequest' },
)

export const DiskListSchema = t.Array(DiskSchema)

export const GetDisksResultSchema = t.Object({
  disks: t.Optional(t.Intersect([DiskListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDisksRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetDisksRequest' },
)

export const DistributionBundleSchema = t.Object(
  {
    bundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    price: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    transferPerMonthInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes the specifications of a distribution bundle.' },
)

export const DistributionBundleListSchema = t.Array(DistributionBundleSchema)

export const GetDistributionBundlesResultSchema = t.Object({
  bundles: t.Optional(t.Intersect([DistributionBundleListSchema, t.Unknown()])),
})

export const GetDistributionBundlesRequestSchema = t.Object(
  {},
  { title: 'GetDistributionBundlesRequest' },
)

export const GetDistributionLatestCacheResetResultSchema = t.Object({
  status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  createTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
})

export const GetDistributionLatestCacheResetRequestSchema = t.Object(
  { distributionName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])) },
  { title: 'GetDistributionLatestCacheResetRequest' },
)

export const DistributionMetricNameSchema = t.UnionEnum(
  [
    'Requests',
    'BytesDownloaded',
    'BytesUploaded',
    'TotalErrorRate',
    'Http4xxErrorRate',
    'Http5xxErrorRate',
  ],
  { default: undefined },
)

export const GetDistributionMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([DistributionMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const GetDistributionMetricDataRequestSchema = t.Object(
  {
    distributionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metricName: t.Intersect([DistributionMetricNameSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    unit: t.Intersect([MetricUnitSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
  },
  { title: 'GetDistributionMetricDataRequest' },
)

export const DistributionListSchema = t.Array(LightsailDistributionSchema)

export const GetDistributionsResultSchema = t.Object({
  distributions: t.Optional(t.Intersect([DistributionListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDistributionsRequestSchema = t.Object(
  {
    distributionName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetDistributionsRequest' },
)

export const DomainEntryListSchema = t.Array(DomainEntrySchema)

export const NameServersUpdateStateCodeSchema = t.UnionEnum(
  ['SUCCEEDED', 'PENDING', 'FAILED', 'STARTED'],
  { default: undefined },
)

export const NameServersUpdateStateSchema = t.Object(
  {
    code: t.Optional(t.Intersect([NameServersUpdateStateCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the state of the name server records update made by Amazon Lightsail to an Amazon Route 53 registered domain.</p> <p>For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/understanding-dns-in-amazon-lightsail">DNS in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const R53HostedZoneDeletionStateCodeSchema = t.UnionEnum(
  ['SUCCEEDED', 'PENDING', 'FAILED', 'STARTED'],
  { default: undefined },
)

export const R53HostedZoneDeletionStateSchema = t.Object(
  {
    code: t.Optional(t.Intersect([R53HostedZoneDeletionStateCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the deletion state of an Amazon Route 53 hosted zone for a domain that is being automatically delegated to an Amazon Lightsail DNS zone.',
  },
)

export const RegisteredDomainDelegationInfoSchema = t.Object(
  {
    nameServersUpdateState: t.Optional(t.Intersect([NameServersUpdateStateSchema, t.Unknown()])),
    r53HostedZoneDeletionState: t.Optional(
      t.Intersect([R53HostedZoneDeletionStateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes the delegation state of an Amazon Route 53 registered domain to Amazon Lightsail.</p> <p>When you delegate an Amazon Route 53 registered domain to Lightsail, you can manage the DNS of the domain using a Lightsail DNS zone. You no longer use the Route 53 hosted zone to manage the DNS of the domain. To delegate the domain, Lightsail automatically updates the domain\'s name servers in Route 53 to the name servers of the Lightsail DNS zone. Then, Lightsail automatically deletes the Route 53 hosted zone for the domain.</p> <p>All of the following conditions must be true for automatic domain delegation to be successful:</p> <ul> <li> <p>The registered domain must be in the same Amazon Web Services account as the Lightsail account making the request.</p> </li> <li> <p>The user or entity making the request must have permission to manage domains in Route 53.</p> </li> <li> <p>The Route 53 hosted zone for the domain must be empty. It cannot contain DNS records other than start of authority (SOA) and name server records.</p> </li> </ul> <p>If automatic domain delegation fails, or if you manage the DNS of your domain using a service other than Route 53, then you must manually add the Lightsail DNS zone name servers to your domain in order to delegate management of its DNS to Lightsail. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-how-to-create-dns-entry">Creating a DNS zone to manage your domain’s records in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const DomainSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    domainEntries: t.Optional(t.Intersect([DomainEntryListSchema, t.Unknown()])),
    registeredDomainDelegationInfo: t.Optional(
      t.Intersect([RegisteredDomainDelegationInfoSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a domain where you are storing recordsets.' },
)

export const GetDomainResultSchema = t.Object({
  domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
})

export const GetDomainRequestSchema = t.Object(
  { domainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'GetDomainRequest' },
)

export const DomainListSchema = t.Array(DomainSchema)

export const GetDomainsResultSchema = t.Object({
  domains: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetDomainsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetDomainsRequest' },
)

export const ExportSnapshotRecordSourceTypeSchema = t.UnionEnum(
  ['InstanceSnapshot', 'DiskSnapshot'],
  { default: undefined },
)

export const DiskInfoSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    path: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isSystemDisk: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a disk.' },
)

export const DiskInfoListSchema = t.Array(DiskInfoSchema)

export const InstanceSnapshotInfoSchema = t.Object(
  {
    fromBundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromBlueprintId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromDiskInfo: t.Optional(t.Intersect([DiskInfoListSchema, t.Unknown()])),
  },
  { description: 'Describes an instance snapshot.' },
)

export const DiskSnapshotInfoSchema = t.Object(
  { sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'Describes a disk snapshot.' },
)

export const ExportSnapshotRecordSourceInfoSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ExportSnapshotRecordSourceTypeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromResourceName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromResourceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instanceSnapshotInfo: t.Optional(t.Intersect([InstanceSnapshotInfoSchema, t.Unknown()])),
    diskSnapshotInfo: t.Optional(t.Intersect([DiskSnapshotInfoSchema, t.Unknown()])),
  },
  { description: 'Describes the source of an export snapshot record.' },
)

export const ExportSnapshotRecordSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([RecordStateSchema, t.Unknown()])),
    sourceInfo: t.Optional(t.Intersect([ExportSnapshotRecordSourceInfoSchema, t.Unknown()])),
    destinationInfo: t.Optional(t.Intersect([DestinationInfoSchema, t.Unknown()])),
  },
  { description: 'Describes an export snapshot record.' },
)

export const ExportSnapshotRecordListSchema = t.Array(ExportSnapshotRecordSchema)

export const GetExportSnapshotRecordsResultSchema = t.Object({
  exportSnapshotRecords: t.Optional(t.Intersect([ExportSnapshotRecordListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetExportSnapshotRecordsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetExportSnapshotRecordsRequest' },
)

export const IpAddressSchema = t.String({ pattern: '([0-9]{1,3}\\.){3}[0-9]{1,3}' })

export const Ipv6AddressSchema = t.String({ pattern: '([A-F0-9]{1,4}:){7}[A-F0-9]{1,4}' })

export const Ipv6AddressListSchema = t.Array(Ipv6AddressSchema)

export const InstanceHardwareSchema = t.Object(
  {
    cpuCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    disks: t.Optional(t.Intersect([DiskListSchema, t.Unknown()])),
    ramSizeInGb: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Describes the hardware for the instance.' },
)

export const MonthlyTransferSchema = t.Object(
  { gbPerMonthAllocated: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'Describes the monthly data transfer in and out of your virtual private server (or <i>instance</i>).',
  },
)

export const PortAccessTypeSchema = t.UnionEnum(['Public', 'Private'], { default: undefined })

export const AccessDirectionSchema = t.UnionEnum(['inbound', 'outbound'], { default: undefined })

export const InstancePortInfoSchema = t.Object(
  {
    fromPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    toPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([NetworkProtocolSchema, t.Unknown()])),
    accessFrom: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accessType: t.Optional(t.Intersect([PortAccessTypeSchema, t.Unknown()])),
    commonName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accessDirection: t.Optional(t.Intersect([AccessDirectionSchema, t.Unknown()])),
    cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ipv6Cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    cidrListAliases: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Describes information about ports for an Amazon Lightsail instance.' },
)

export const InstancePortInfoListSchema = t.Array(InstancePortInfoSchema)

export const InstanceNetworkingSchema = t.Object(
  {
    monthlyTransfer: t.Optional(t.Intersect([MonthlyTransferSchema, t.Unknown()])),
    ports: t.Optional(t.Intersect([InstancePortInfoListSchema, t.Unknown()])),
  },
  { description: 'Describes monthly data transfer rates and port information for an instance.' },
)

export const InstanceStateSchema = t.Object(
  {
    code: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the virtual private server (or <i>instance</i>) status.' },
)

export const InstanceMetadataStateSchema = t.UnionEnum(['pending', 'applied'], {
  default: undefined,
})

export const HttpTokensSchema = t.UnionEnum(['optional', 'required'], { default: undefined })

export const HttpEndpointSchema = t.UnionEnum(['disabled', 'enabled'], { default: undefined })

export const HttpProtocolIpv6Schema = t.UnionEnum(['disabled', 'enabled'], { default: undefined })

export const InstanceMetadataOptionsSchema = t.Object(
  {
    state: t.Optional(t.Intersect([InstanceMetadataStateSchema, t.Unknown()])),
    httpTokens: t.Optional(t.Intersect([HttpTokensSchema, t.Unknown()])),
    httpEndpoint: t.Optional(t.Intersect([HttpEndpointSchema, t.Unknown()])),
    httpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    httpProtocolIpv6: t.Optional(t.Intersect([HttpProtocolIpv6Schema, t.Unknown()])),
  },
  { description: 'The metadata options for the instance.' },
)

export const InstanceSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    blueprintId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    blueprintName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    bundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    addOns: t.Optional(t.Intersect([AddOnListSchema, t.Unknown()])),
    isStaticIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    privateIpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    publicIpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    ipv6Addresses: t.Optional(t.Intersect([Ipv6AddressListSchema, t.Unknown()])),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    hardware: t.Optional(t.Intersect([InstanceHardwareSchema, t.Unknown()])),
    networking: t.Optional(t.Intersect([InstanceNetworkingSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
    username: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    sshKeyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    metadataOptions: t.Optional(t.Intersect([InstanceMetadataOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes an instance (a virtual private server).' },
)

export const GetInstanceResultSchema = t.Object({
  instance: t.Optional(t.Intersect([InstanceSchema, t.Unknown()])),
})

export const GetInstanceRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetInstanceRequest' },
)

export const PasswordDataSchema = t.Object(
  {
    ciphertext: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    keyPairName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  {
    description:
      'The password data for the Windows Server-based instance, including the ciphertext and the key pair name.',
  },
)

export const InstanceAccessProtocolSchema = t.UnionEnum(['ssh', 'rdp'], { default: undefined })

export const HostKeyAttributesSchema = t.Object(
  {
    algorithm: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    publicKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    witnessedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    fingerprintSHA1: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fingerprintSHA256: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    notValidBefore: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    notValidAfter: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  { description: 'Describes the public SSH host keys or the RDP certificate.' },
)

export const HostKeysListSchema = t.Array(HostKeyAttributesSchema)

export const InstanceAccessDetailsSchema = t.Object(
  {
    certKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expiresAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    ipAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    passwordData: t.Optional(t.Intersect([PasswordDataSchema, t.Unknown()])),
    privateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([InstanceAccessProtocolSchema, t.Unknown()])),
    instanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    username: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostKeys: t.Optional(t.Intersect([HostKeysListSchema, t.Unknown()])),
  },
  {
    description:
      'The parameters for gaining temporary access to one of your Amazon Lightsail instances.',
  },
)

export const GetInstanceAccessDetailsResultSchema = t.Object({
  accessDetails: t.Optional(t.Intersect([InstanceAccessDetailsSchema, t.Unknown()])),
})

export const GetInstanceAccessDetailsRequestSchema = t.Object(
  {
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    protocol: t.Optional(t.Intersect([InstanceAccessProtocolSchema, t.Unknown()])),
  },
  { title: 'GetInstanceAccessDetailsRequest' },
)

export const InstanceMetricNameSchema = t.UnionEnum(
  [
    'CPUUtilization',
    'NetworkIn',
    'NetworkOut',
    'StatusCheckFailed',
    'StatusCheckFailed_Instance',
    'StatusCheckFailed_System',
    'BurstCapacityTime',
    'BurstCapacityPercentage',
    'MetadataNoToken',
  ],
  { default: undefined },
)

export const GetInstanceMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([InstanceMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const GetInstanceMetricDataRequestSchema = t.Object(
  {
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metricName: t.Intersect([InstanceMetricNameSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    unit: t.Intersect([MetricUnitSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
  },
  { title: 'GetInstanceMetricDataRequest' },
)

export const PortStateSchema = t.UnionEnum(['open', 'closed'], { default: undefined })

export const InstancePortStateSchema = t.Object(
  {
    fromPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    toPort: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([NetworkProtocolSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([PortStateSchema, t.Unknown()])),
    cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ipv6Cidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    cidrListAliases: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes open ports on an instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.',
  },
)

export const InstancePortStateListSchema = t.Array(InstancePortStateSchema)

export const GetInstancePortStatesResultSchema = t.Object({
  portStates: t.Optional(t.Intersect([InstancePortStateListSchema, t.Unknown()])),
})

export const GetInstancePortStatesRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetInstancePortStatesRequest' },
)

export const InstanceSnapshotStateSchema = t.UnionEnum(['pending', 'error', 'available'], {
  default: undefined,
})

export const InstanceSnapshotSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([InstanceSnapshotStateSchema, t.Unknown()])),
    progress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromAttachedDisks: t.Optional(t.Intersect([DiskListSchema, t.Unknown()])),
    fromInstanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    fromInstanceArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromBlueprintId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromBundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isFromAutoSnapshot: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes an instance snapshot.' },
)

export const GetInstanceSnapshotResultSchema = t.Object({
  instanceSnapshot: t.Optional(t.Intersect([InstanceSnapshotSchema, t.Unknown()])),
})

export const GetInstanceSnapshotRequestSchema = t.Object(
  { instanceSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetInstanceSnapshotRequest' },
)

export const InstanceSnapshotListSchema = t.Array(InstanceSnapshotSchema)

export const GetInstanceSnapshotsResultSchema = t.Object({
  instanceSnapshots: t.Optional(t.Intersect([InstanceSnapshotListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetInstanceSnapshotsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetInstanceSnapshotsRequest' },
)

export const GetInstanceStateResultSchema = t.Object({
  state: t.Optional(t.Intersect([InstanceStateSchema, t.Unknown()])),
})

export const GetInstanceStateRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetInstanceStateRequest' },
)

export const InstanceListSchema = t.Array(InstanceSchema)

export const GetInstancesResultSchema = t.Object({
  instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetInstancesRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetInstancesRequest' },
)

export const GetKeyPairResultSchema = t.Object({
  keyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
})

export const GetKeyPairRequestSchema = t.Object(
  { keyPairName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetKeyPairRequest' },
)

export const KeyPairListSchema = t.Array(KeyPairSchema)

export const GetKeyPairsResultSchema = t.Object({
  keyPairs: t.Optional(t.Intersect([KeyPairListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetKeyPairsRequestSchema = t.Object(
  {
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    includeDefaultKeyPair: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetKeyPairsRequest' },
)

export const LoadBalancerStateSchema = t.UnionEnum(
  ['active', 'provisioning', 'active_impaired', 'failed', 'unknown'],
  { default: undefined },
)

export const LoadBalancerProtocolSchema = t.UnionEnum(['HTTP_HTTPS', 'HTTP'], {
  default: undefined,
})

export const PortListSchema = t.Array(PortSchema)

export const InstanceHealthStateSchema = t.UnionEnum(
  ['initial', 'healthy', 'unhealthy', 'unused', 'draining', 'unavailable'],
  { default: undefined },
)

export const InstanceHealthReasonSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const InstanceHealthSummarySchema = t.Object(
  {
    instanceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    instanceHealth: t.Optional(t.Intersect([InstanceHealthStateSchema, t.Unknown()])),
    instanceHealthReason: t.Optional(t.Intersect([InstanceHealthReasonSchema, t.Unknown()])),
  },
  { description: 'Describes information about the health of the instance.' },
)

export const InstanceHealthSummaryListSchema = t.Array(InstanceHealthSummarySchema)

export const LoadBalancerTlsCertificateSummarySchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    isAttached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides a summary of SSL/TLS certificate metadata.' },
)

export const LoadBalancerTlsCertificateSummaryListSchema = t.Array(
  LoadBalancerTlsCertificateSummarySchema,
)

export const LoadBalancerConfigurationOptionsSchema = t.Record(t.String(), StringSchema)

export const LoadBalancerSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    dnsName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([LoadBalancerStateSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([LoadBalancerProtocolSchema, t.Unknown()])),
    publicPorts: t.Optional(t.Intersect([PortListSchema, t.Unknown()])),
    healthCheckPath: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    instancePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    instanceHealthSummary: t.Optional(t.Intersect([InstanceHealthSummaryListSchema, t.Unknown()])),
    tlsCertificateSummaries: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateSummaryListSchema, t.Unknown()]),
    ),
    configurationOptions: t.Optional(
      t.Intersect([LoadBalancerConfigurationOptionsSchema, t.Unknown()]),
    ),
    ipAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    httpsRedirectionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    tlsPolicyName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { description: 'Describes a load balancer.' },
)

export const GetLoadBalancerResultSchema = t.Object({
  loadBalancer: t.Optional(t.Intersect([LoadBalancerSchema, t.Unknown()])),
})

export const GetLoadBalancerRequestSchema = t.Object(
  { loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetLoadBalancerRequest' },
)

export const LoadBalancerMetricNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const GetLoadBalancerMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([LoadBalancerMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const GetLoadBalancerMetricDataRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metricName: t.Intersect([LoadBalancerMetricNameSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    unit: t.Intersect([MetricUnitSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
  },
  { title: 'GetLoadBalancerMetricDataRequest' },
)

export const LoadBalancerTlsCertificateStatusSchema = t.UnionEnum(
  [
    'PENDING_VALIDATION',
    'ISSUED',
    'INACTIVE',
    'EXPIRED',
    'VALIDATION_TIMED_OUT',
    'REVOKED',
    'FAILED',
    'UNKNOWN',
  ],
  { default: undefined },
)

export const LoadBalancerTlsCertificateDomainStatusSchema = t.UnionEnum(
  ['PENDING_VALIDATION', 'FAILED', 'SUCCESS'],
  { default: undefined },
)

export const LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema = t.UnionEnum(
  ['SUCCEEDED', 'STARTED', 'FAILED'],
  { default: undefined },
)

export const LoadBalancerTlsCertificateDnsRecordCreationStateSchema = t.Object(
  {
    code: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDnsRecordCreationStateCodeSchema, t.Unknown()]),
    ),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object that describes the state of the canonical name (CNAME) records that are automatically added by Lightsail to the DNS of the domain to validate domain ownership.',
  },
)

export const LoadBalancerTlsCertificateDomainValidationRecordSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    validationStatus: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDomainStatusSchema, t.Unknown()]),
    ),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    dnsRecordCreationState: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDnsRecordCreationStateSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Describes the validation record of each domain name in the SSL/TLS certificate.',
  },
)

export const LoadBalancerTlsCertificateDomainValidationRecordListSchema = t.Array(
  LoadBalancerTlsCertificateDomainValidationRecordSchema,
)

export const LoadBalancerTlsCertificateFailureReasonSchema = t.UnionEnum(
  [
    'NO_AVAILABLE_CONTACTS',
    'ADDITIONAL_VERIFICATION_REQUIRED',
    'DOMAIN_NOT_ALLOWED',
    'INVALID_PUBLIC_DOMAIN',
    'OTHER',
  ],
  { default: undefined },
)

export const LoadBalancerTlsCertificateRenewalStatusSchema = t.UnionEnum(
  ['PENDING_AUTO_RENEWAL', 'PENDING_VALIDATION', 'SUCCESS', 'FAILED'],
  { default: undefined },
)

export const LoadBalancerTlsCertificateDomainValidationOptionSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    validationStatus: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDomainStatusSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about the domain names on an SSL/TLS certificate that you will use to validate domain ownership.',
  },
)

export const LoadBalancerTlsCertificateDomainValidationOptionListSchema = t.Array(
  LoadBalancerTlsCertificateDomainValidationOptionSchema,
)

export const LoadBalancerTlsCertificateRenewalSummarySchema = t.Object(
  {
    renewalStatus: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateRenewalStatusSchema, t.Unknown()]),
    ),
    domainValidationOptions: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDomainValidationOptionListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>Contains information about the status of Lightsail's managed renewal for the certificate.</p> <p>The renewal status of the certificate.</p> <p>The following renewal status are possible:</p> <ul> <li> <p> <b> <code>PendingAutoRenewal</code> </b> - Lightsail is attempting to automatically validate the domain names in the certificate. No further action is required. </p> </li> <li> <p> <b> <code>PendingValidation</code> </b> - Lightsail couldn't automatically validate one or more domain names in the certificate. You must take action to validate these domain names or the certificate won't be renewed. If you used DNS validation, check to make sure your certificate's domain validation records exist in your domain's DNS, and that your certificate remains in use.</p> </li> <li> <p> <b> <code>Success</code> </b> - All domain names in the certificate are validated, and Lightsail renewed the certificate. No further action is required. </p> </li> <li> <p> <b> <code>Failed</code> </b> - One or more domain names were not validated before the certificate expired, and Lightsail did not renew the certificate. You can request a new certificate using the <code>CreateCertificate</code> action.</p> </li> </ul>",
  },
)

export const LoadBalancerTlsCertificateRevocationReasonSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LoadBalancerTlsCertificateSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    loadBalancerName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    isAttached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([LoadBalancerTlsCertificateStatusSchema, t.Unknown()])),
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    domainValidationRecords: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateDomainValidationRecordListSchema, t.Unknown()]),
    ),
    failureReason: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateFailureReasonSchema, t.Unknown()]),
    ),
    issuedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    issuer: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    keyAlgorithm: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    notAfter: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    notBefore: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    renewalSummary: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateRenewalSummarySchema, t.Unknown()]),
    ),
    revocationReason: t.Optional(
      t.Intersect([LoadBalancerTlsCertificateRevocationReasonSchema, t.Unknown()]),
    ),
    revokedAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    serial: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    signatureAlgorithm: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    subject: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    subjectAlternativeNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes a load balancer SSL/TLS certificate.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p>',
  },
)

export const LoadBalancerTlsCertificateListSchema = t.Array(LoadBalancerTlsCertificateSchema)

export const GetLoadBalancerTlsCertificatesResultSchema = t.Object({
  tlsCertificates: t.Optional(t.Intersect([LoadBalancerTlsCertificateListSchema, t.Unknown()])),
})

export const GetLoadBalancerTlsCertificatesRequestSchema = t.Object(
  { loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetLoadBalancerTlsCertificatesRequest' },
)

export const LoadBalancerTlsPolicySchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    isDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    protocols: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ciphers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the TLS security policies that are available for Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>',
  },
)

export const LoadBalancerTlsPolicyListSchema = t.Array(LoadBalancerTlsPolicySchema)

export const GetLoadBalancerTlsPoliciesResultSchema = t.Object({
  tlsPolicies: t.Optional(t.Intersect([LoadBalancerTlsPolicyListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetLoadBalancerTlsPoliciesRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetLoadBalancerTlsPoliciesRequest' },
)

export const LoadBalancerListSchema = t.Array(LoadBalancerSchema)

export const GetLoadBalancersResultSchema = t.Object({
  loadBalancers: t.Optional(t.Intersect([LoadBalancerListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetLoadBalancersRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetLoadBalancersRequest' },
)

export const GetOperationResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const GetOperationRequestSchema = t.Object(
  { operationId: t.Intersect([NonEmptyStringSchema, t.Unknown()]) },
  { title: 'GetOperationRequest' },
)

export const GetOperationsResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetOperationsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetOperationsRequest' },
)

export const GetOperationsForResourceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
  nextPageCount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetOperationsForResourceRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetOperationsForResourceRequest' },
)

export const AvailabilityZoneSchema = t.Object(
  {
    zoneName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an Availability Zone. This is returned only as part of a <code>GetRegions</code> request.',
  },
)

export const AvailabilityZoneListSchema = t.Array(AvailabilityZoneSchema)

export const RegionSchema = t.Object(
  {
    continentCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    availabilityZones: t.Optional(t.Intersect([AvailabilityZoneListSchema, t.Unknown()])),
    relationalDatabaseAvailabilityZones: t.Optional(
      t.Intersect([AvailabilityZoneListSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the Amazon Web Services Region.' },
)

export const RegionListSchema = t.Array(RegionSchema)

export const GetRegionsResultSchema = t.Object({
  regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
})

export const GetRegionsRequestSchema = t.Object(
  {
    includeAvailabilityZones: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    includeRelationalDatabaseAvailabilityZones: t.Optional(
      t.Intersect([BooleanSchema, t.Unknown()]),
    ),
  },
  { title: 'GetRegionsRequest' },
)

export const RelationalDatabaseHardwareSchema = t.Object(
  {
    cpuCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    diskSizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ramSizeInGb: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  { description: 'Describes the hardware of a database.' },
)

export const PendingModifiedRelationalDatabaseValuesSchema = t.Object(
  {
    masterUserPassword: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    engineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    backupRetentionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a pending database value modification.' },
)

export const RelationalDatabaseEndpointSchema = t.Object(
  {
    port: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    address: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Describes an endpoint for a database.' },
)

export const PendingMaintenanceActionSchema = t.Object(
  {
    action: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    currentApplyDate: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  },
  { description: 'Describes a pending database maintenance action.' },
)

export const PendingMaintenanceActionListSchema = t.Array(PendingMaintenanceActionSchema)

export const RelationalDatabaseSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    relationalDatabaseBlueprintId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    relationalDatabaseBundleId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    masterDatabaseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hardware: t.Optional(t.Intersect([RelationalDatabaseHardwareSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    secondaryAvailabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    backupRetentionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pendingModifiedValues: t.Optional(
      t.Intersect([PendingModifiedRelationalDatabaseValuesSchema, t.Unknown()]),
    ),
    engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    engineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    latestRestorableTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    masterUsername: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    parameterApplyStatus: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    preferredBackupWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    preferredMaintenanceWindow: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    publiclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    masterEndpoint: t.Optional(t.Intersect([RelationalDatabaseEndpointSchema, t.Unknown()])),
    pendingMaintenanceActions: t.Optional(
      t.Intersect([PendingMaintenanceActionListSchema, t.Unknown()]),
    ),
    caCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a database.' },
)

export const GetRelationalDatabaseResultSchema = t.Object({
  relationalDatabase: t.Optional(t.Intersect([RelationalDatabaseSchema, t.Unknown()])),
})

export const GetRelationalDatabaseRequestSchema = t.Object(
  { relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetRelationalDatabaseRequest' },
)

export const RelationalDatabaseEngineSchema = t.Literal('mysql')

export const RelationalDatabaseBlueprintSchema = t.Object(
  {
    blueprintId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    engine: t.Optional(t.Intersect([RelationalDatabaseEngineSchema, t.Unknown()])),
    engineVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    engineDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    engineVersionDescription: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isEngineDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a database image, or blueprint. A blueprint describes the major engine version of a database.',
  },
)

export const RelationalDatabaseBlueprintListSchema = t.Array(RelationalDatabaseBlueprintSchema)

export const GetRelationalDatabaseBlueprintsResultSchema = t.Object({
  blueprints: t.Optional(t.Intersect([RelationalDatabaseBlueprintListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseBlueprintsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetRelationalDatabaseBlueprintsRequest' },
)

export const RelationalDatabaseBundleSchema = t.Object(
  {
    bundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    price: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    ramSizeInGb: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    diskSizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    transferPerMonthInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    cpuCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    isEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    isActive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a database bundle. A bundle describes the performance specifications of the database.',
  },
)

export const RelationalDatabaseBundleListSchema = t.Array(RelationalDatabaseBundleSchema)

export const GetRelationalDatabaseBundlesResultSchema = t.Object({
  bundles: t.Optional(t.Intersect([RelationalDatabaseBundleListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseBundlesRequestSchema = t.Object(
  {
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    includeInactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetRelationalDatabaseBundlesRequest' },
)

export const RelationalDatabaseEventSchema = t.Object(
  {
    resource: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eventCategories: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Describes an event for a database.' },
)

export const RelationalDatabaseEventListSchema = t.Array(RelationalDatabaseEventSchema)

export const GetRelationalDatabaseEventsResultSchema = t.Object({
  relationalDatabaseEvents: t.Optional(
    t.Intersect([RelationalDatabaseEventListSchema, t.Unknown()]),
  ),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseEventsRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    durationInMinutes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetRelationalDatabaseEventsRequest' },
)

export const LogEventSchema = t.Object(
  {
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a database log event.' },
)

export const LogEventListSchema = t.Array(LogEventSchema)

export const GetRelationalDatabaseLogEventsResultSchema = t.Object({
  resourceLogEvents: t.Optional(t.Intersect([LogEventListSchema, t.Unknown()])),
  nextBackwardToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  nextForwardToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseLogEventsRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    logStreamName: t.Intersect([StringSchema, t.Unknown()]),
    startTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    startFromHead: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetRelationalDatabaseLogEventsRequest' },
)

export const GetRelationalDatabaseLogStreamsResultSchema = t.Object({
  logStreams: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
})

export const GetRelationalDatabaseLogStreamsRequestSchema = t.Object(
  { relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetRelationalDatabaseLogStreamsRequest' },
)

export const GetRelationalDatabaseMasterUserPasswordResultSchema = t.Object({
  masterUserPassword: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
})

export const RelationalDatabasePasswordVersionSchema = t.UnionEnum(
  ['CURRENT', 'PREVIOUS', 'PENDING'],
  { default: undefined },
)

export const GetRelationalDatabaseMasterUserPasswordRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    passwordVersion: t.Optional(
      t.Intersect([RelationalDatabasePasswordVersionSchema, t.Unknown()]),
    ),
  },
  { title: 'GetRelationalDatabaseMasterUserPasswordRequest' },
)

export const RelationalDatabaseMetricNameSchema = t.UnionEnum(
  [
    'CPUUtilization',
    'DatabaseConnections',
    'DiskQueueDepth',
    'FreeStorageSpace',
    'NetworkReceiveThroughput',
    'NetworkTransmitThroughput',
  ],
  { default: undefined },
)

export const GetRelationalDatabaseMetricDataResultSchema = t.Object({
  metricName: t.Optional(t.Intersect([RelationalDatabaseMetricNameSchema, t.Unknown()])),
  metricData: t.Optional(t.Intersect([MetricDatapointListSchema, t.Unknown()])),
})

export const GetRelationalDatabaseMetricDataRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metricName: t.Intersect([RelationalDatabaseMetricNameSchema, t.Unknown()]),
    period: t.Intersect([MetricPeriodSchema, t.Unknown()]),
    startTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    endTime: t.Intersect([IsoDateSchema, t.Unknown()]),
    unit: t.Intersect([MetricUnitSchema, t.Unknown()]),
    statistics: t.Intersect([MetricStatisticListSchema, t.Unknown()]),
  },
  { title: 'GetRelationalDatabaseMetricDataRequest' },
)

export const RelationalDatabaseParameterSchema = t.Object(
  {
    allowedValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    applyMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    applyType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dataType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    isModifiable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    parameterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    parameterValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the parameters of a database.' },
)

export const RelationalDatabaseParameterListSchema = t.Array(RelationalDatabaseParameterSchema)

export const GetRelationalDatabaseParametersResultSchema = t.Object({
  parameters: t.Optional(t.Intersect([RelationalDatabaseParameterListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseParametersRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetRelationalDatabaseParametersRequest' },
)

export const RelationalDatabaseSnapshotSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    engine: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    engineVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    sizeInGb: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromRelationalDatabaseName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromRelationalDatabaseArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    fromRelationalDatabaseBundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fromRelationalDatabaseBlueprintId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a database snapshot.' },
)

export const GetRelationalDatabaseSnapshotResultSchema = t.Object({
  relationalDatabaseSnapshot: t.Optional(
    t.Intersect([RelationalDatabaseSnapshotSchema, t.Unknown()]),
  ),
})

export const GetRelationalDatabaseSnapshotRequestSchema = t.Object(
  { relationalDatabaseSnapshotName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetRelationalDatabaseSnapshotRequest' },
)

export const RelationalDatabaseSnapshotListSchema = t.Array(RelationalDatabaseSnapshotSchema)

export const GetRelationalDatabaseSnapshotsResultSchema = t.Object({
  relationalDatabaseSnapshots: t.Optional(
    t.Intersect([RelationalDatabaseSnapshotListSchema, t.Unknown()]),
  ),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabaseSnapshotsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetRelationalDatabaseSnapshotsRequest' },
)

export const RelationalDatabaseListSchema = t.Array(RelationalDatabaseSchema)

export const GetRelationalDatabasesResultSchema = t.Object({
  relationalDatabases: t.Optional(t.Intersect([RelationalDatabaseListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetRelationalDatabasesRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetRelationalDatabasesRequest' },
)

export const StaticIpSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    supportCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([ResourceLocationSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ipAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    attachedTo: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    isAttached: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a static IP.' },
)

export const GetStaticIpResultSchema = t.Object({
  staticIp: t.Optional(t.Intersect([StaticIpSchema, t.Unknown()])),
})

export const GetStaticIpRequestSchema = t.Object(
  { staticIpName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetStaticIpRequest' },
)

export const StaticIpListSchema = t.Array(StaticIpSchema)

export const GetStaticIpsResultSchema = t.Object({
  staticIps: t.Optional(t.Intersect([StaticIpListSchema, t.Unknown()])),
  nextPageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetStaticIpsRequestSchema = t.Object(
  { pageToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetStaticIpsRequest' },
)

export const ImportKeyPairResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const ImportKeyPairRequestSchema = t.Object(
  {
    keyPairName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    publicKeyBase64: t.Intersect([Base64Schema, t.Unknown()]),
  },
  { title: 'ImportKeyPairRequest' },
)

export const IsVpcPeeredResultSchema = t.Object({
  isPeered: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const IsVpcPeeredRequestSchema = t.Object({}, { title: 'IsVpcPeeredRequest' })

export const OpenInstancePublicPortsResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const OpenInstancePublicPortsRequestSchema = t.Object(
  {
    portInfo: t.Intersect([PortInfoSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'OpenInstancePublicPortsRequest' },
)

export const PeerVpcResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const PeerVpcRequestSchema = t.Object({}, { title: 'PeerVpcRequest' })

export const PutAlarmResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const PutAlarmRequestSchema = t.Object(
  {
    alarmName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    metricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    monitoredResourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    comparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    threshold: t.Intersect([DoubleSchema, t.Unknown()]),
    evaluationPeriods: t.Intersect([IntegerSchema, t.Unknown()]),
    datapointsToAlarm: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    treatMissingData: t.Optional(t.Intersect([TreatMissingDataSchema, t.Unknown()])),
    contactProtocols: t.Optional(t.Intersect([ContactProtocolsListSchema, t.Unknown()])),
    notificationTriggers: t.Optional(t.Intersect([NotificationTriggerListSchema, t.Unknown()])),
    notificationEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'PutAlarmRequest' },
)

export const PutInstancePublicPortsResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const PortInfoListSchema = t.Array(PortInfoSchema)

export const PutInstancePublicPortsRequestSchema = t.Object(
  {
    portInfos: t.Intersect([PortInfoListSchema, t.Unknown()]),
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
  },
  { title: 'PutInstancePublicPortsRequest' },
)

export const RebootInstanceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const RebootInstanceRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'RebootInstanceRequest' },
)

export const RebootRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const RebootRelationalDatabaseRequestSchema = t.Object(
  { relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'RebootRelationalDatabaseRequest' },
)

export const RegisterContainerImageResultSchema = t.Object({
  containerImage: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
})

export const ContainerLabelSchema = t.String({
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 53,
})

export const RegisterContainerImageRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    label: t.Intersect([ContainerLabelSchema, t.Unknown()]),
    digest: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RegisterContainerImageRequest' },
)

export const ReleaseStaticIpResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ReleaseStaticIpRequestSchema = t.Object(
  { staticIpName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'ReleaseStaticIpRequest' },
)

export const ResetDistributionCacheResultSchema = t.Object({
  status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  createTime: t.Optional(t.Intersect([IsoDateSchema, t.Unknown()])),
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const ResetDistributionCacheRequestSchema = t.Object(
  { distributionName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])) },
  { title: 'ResetDistributionCacheRequest' },
)

export const SendContactMethodVerificationResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ContactMethodVerificationProtocolSchema = t.Literal('Email')

export const SendContactMethodVerificationRequestSchema = t.Object(
  { protocol: t.Intersect([ContactMethodVerificationProtocolSchema, t.Unknown()]) },
  { title: 'SendContactMethodVerificationRequest' },
)

export const SetIpAddressTypeResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const SetIpAddressTypeRequestSchema = t.Object(
  {
    resourceType: t.Intersect([ResourceTypeSchema, t.Unknown()]),
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    ipAddressType: t.Intersect([IpAddressTypeSchema, t.Unknown()]),
  },
  { title: 'SetIpAddressTypeRequest' },
)

export const SetResourceAccessForBucketResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const ResourceBucketAccessSchema = t.UnionEnum(['allow', 'deny'], { default: undefined })

export const SetResourceAccessForBucketRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    access: t.Intersect([ResourceBucketAccessSchema, t.Unknown()]),
  },
  { title: 'SetResourceAccessForBucketRequest' },
)

export const StartGUISessionResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StartGUISessionRequestSchema = t.Object(
  { resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'StartGUISessionRequest' },
)

export const StartInstanceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StartInstanceRequestSchema = t.Object(
  { instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'StartInstanceRequest' },
)

export const StartRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StartRelationalDatabaseRequestSchema = t.Object(
  { relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'StartRelationalDatabaseRequest' },
)

export const StopGUISessionResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StopGUISessionRequestSchema = t.Object(
  { resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'StopGUISessionRequest' },
)

export const StopInstanceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StopInstanceRequestSchema = t.Object(
  {
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'StopInstanceRequest' },
)

export const StopRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const StopRelationalDatabaseRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    relationalDatabaseSnapshotName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'StopRelationalDatabaseRequest' },
)

export const TagResourceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const TagResourceRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    resourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TestAlarmResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const TestAlarmRequestSchema = t.Object(
  {
    alarmName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    state: t.Intersect([AlarmStateSchema, t.Unknown()]),
  },
  { title: 'TestAlarmRequest' },
)

export const UnpeerVpcResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const UnpeerVpcRequestSchema = t.Object({}, { title: 'UnpeerVpcRequest' })

export const UntagResourceResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    resourceArn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateBucketResultSchema = t.Object({
  bucket: t.Optional(t.Intersect([BucketSchema, t.Unknown()])),
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const UpdateBucketRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    accessRules: t.Optional(t.Intersect([AccessRulesSchema, t.Unknown()])),
    versioning: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    readonlyAccessAccounts: t.Optional(t.Intersect([PartnerIdListSchema, t.Unknown()])),
    accessLogConfig: t.Optional(t.Intersect([BucketAccessLogConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateBucketRequest' },
)

export const UpdateBucketBundleResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const UpdateBucketBundleRequestSchema = t.Object(
  {
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    bundleId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { title: 'UpdateBucketBundleRequest' },
)

export const UpdateContainerServiceResultSchema = t.Object({
  containerService: t.Optional(t.Intersect([ContainerServiceSchema, t.Unknown()])),
})

export const UpdateContainerServiceRequestSchema = t.Object(
  {
    serviceName: t.Intersect([ContainerServiceNameSchema, t.Unknown()]),
    power: t.Optional(t.Intersect([ContainerServicePowerNameSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([ContainerServiceScaleSchema, t.Unknown()])),
    isDisabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    publicDomainNames: t.Optional(t.Intersect([ContainerServicePublicDomainsSchema, t.Unknown()])),
    privateRegistryAccess: t.Optional(
      t.Intersect([PrivateRegistryAccessRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateContainerServiceRequest' },
)

export const UpdateDistributionResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const UpdateDistributionRequestSchema = t.Object(
  {
    distributionName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    origin: t.Optional(t.Intersect([InputOriginSchema, t.Unknown()])),
    defaultCacheBehavior: t.Optional(t.Intersect([CacheBehaviorSchema, t.Unknown()])),
    cacheBehaviorSettings: t.Optional(t.Intersect([CacheSettingsSchema, t.Unknown()])),
    cacheBehaviors: t.Optional(t.Intersect([CacheBehaviorListSchema, t.Unknown()])),
    isEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateDistributionRequest' },
)

export const UpdateDistributionBundleResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const UpdateDistributionBundleRequestSchema = t.Object(
  {
    distributionName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    bundleId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateDistributionBundleRequest' },
)

export const UpdateDomainEntryResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const UpdateDomainEntryRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    domainEntry: t.Intersect([DomainEntrySchema, t.Unknown()]),
  },
  { title: 'UpdateDomainEntryRequest' },
)

export const UpdateInstanceMetadataOptionsResultSchema = t.Object({
  operation: t.Optional(t.Intersect([OperationSchema, t.Unknown()])),
})

export const UpdateInstanceMetadataOptionsRequestSchema = t.Object(
  {
    instanceName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    httpTokens: t.Optional(t.Intersect([HttpTokensSchema, t.Unknown()])),
    httpEndpoint: t.Optional(t.Intersect([HttpEndpointSchema, t.Unknown()])),
    httpPutResponseHopLimit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    httpProtocolIpv6: t.Optional(t.Intersect([HttpProtocolIpv6Schema, t.Unknown()])),
  },
  { title: 'UpdateInstanceMetadataOptionsRequest' },
)

export const UpdateLoadBalancerAttributeResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const LoadBalancerAttributeNameSchema = t.UnionEnum(
  [
    'HealthCheckPath',
    'SessionStickinessEnabled',
    'SessionStickiness_LB_CookieDurationSeconds',
    'HttpsRedirectionEnabled',
    'TlsPolicyName',
  ],
  { default: undefined },
)

export const UpdateLoadBalancerAttributeRequestSchema = t.Object(
  {
    loadBalancerName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    attributeName: t.Intersect([LoadBalancerAttributeNameSchema, t.Unknown()]),
    attributeValue: t.Intersect([StringMax256Schema, t.Unknown()]),
  },
  { title: 'UpdateLoadBalancerAttributeRequest' },
)

export const UpdateRelationalDatabaseResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const UpdateRelationalDatabaseRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    masterUserPassword: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    rotateMasterUserPassword: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    preferredBackupWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    preferredMaintenanceWindow: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    enableBackupRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    disableBackupRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    publiclyAccessible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    applyImmediately: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    caCertificateIdentifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateRelationalDatabaseRequest' },
)

export const UpdateRelationalDatabaseParametersResultSchema = t.Object({
  operations: t.Optional(t.Intersect([OperationListSchema, t.Unknown()])),
})

export const UpdateRelationalDatabaseParametersRequestSchema = t.Object(
  {
    relationalDatabaseName: t.Intersect([ResourceNameSchema, t.Unknown()]),
    parameters: t.Intersect([RelationalDatabaseParameterListSchema, t.Unknown()]),
  },
  { title: 'UpdateRelationalDatabaseParametersRequest' },
)

export const ContainerNameSchema = t.String({
  pattern: '^[a-z0-9]{1,2}|[a-z0-9][a-z0-9-]+[a-z0-9]$',
  minLength: 1,
  maxLength: 53,
})

export const DomainEntryOptionsKeysSchema = t.String()
