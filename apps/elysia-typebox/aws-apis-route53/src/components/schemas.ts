import { t } from 'elysia'

export const ResourceIdSchema = t.String({ maxLength: 32 })

export const ChangeStatusSchema = t.UnionEnum(['PENDING', 'INSYNC'], { default: undefined })

export const TimeStampSchema = t.Date()

export const ResourceDescriptionSchema = t.String({ maxLength: 256 })

export const ChangeInfoSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Status: t.Intersect([ChangeStatusSchema, t.Unknown()]),
    SubmittedAt: t.Intersect([TimeStampSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that describes change information about changes made to your hosted zone.',
  },
)

export const ActivateKeySigningKeyResponseSchema = t.Object({ ChangeInfo: ChangeInfoSchema })

export const ConcurrentModificationSchema = t.Unknown()

export const NoSuchKeySigningKeySchema = t.Unknown()

export const InvalidKeySigningKeyStatusSchema = t.Unknown()

export const InvalidSigningStatusSchema = t.Unknown()

export const InvalidKMSArnSchema = t.Unknown()

export const InvalidInputSchema = t.Unknown()

export const AssociateVPCWithHostedZoneResponseSchema = t.Object(
  { ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]) },
  {
    example: {
      ChangeInfo: {
        Comment: '',
        Id: '/change/C3HC6WDB2UANE2',
        Status: 'INSYNC',
        SubmittedAt: '2017-01-31T01:36:41.958Z',
      },
    },
    description:
      'A complex type that contains the response information for the <code>AssociateVPCWithHostedZone</code> request.',
  },
)

export const VPCRegionSchema = t.UnionEnum(
  [
    'us-east-1',
    'us-east-2',
    'us-west-1',
    'us-west-2',
    'eu-west-1',
    'eu-west-2',
    'eu-west-3',
    'eu-central-1',
    'eu-central-2',
    'ap-east-1',
    'me-south-1',
    'us-gov-west-1',
    'us-gov-east-1',
    'us-iso-east-1',
    'us-iso-west-1',
    'us-isob-east-1',
    'me-central-1',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-southeast-3',
    'ap-south-1',
    'ap-south-2',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-northeast-3',
    'eu-north-1',
    'sa-east-1',
    'ca-central-1',
    'cn-north-1',
    'af-south-1',
    'eu-south-1',
    'eu-south-2',
    'ap-southeast-4',
    'il-central-1',
  ],
  { default: undefined },
)

export const VPCIdSchema = t.String({
  maxLength: 1024,
  description: '(Private hosted zones only) The ID of an Amazon VPC. ',
})

export const NoSuchHostedZoneSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const InvalidVPCIdSchema = t.Unknown()

export const PublicZoneVPCAssociationSchema = t.Unknown()

export const ConflictingDomainExistsSchema = t.Unknown()

export const LimitsExceededSchema = t.Unknown()

export const PriorRequestNotCompleteSchema = t.Unknown()

export const ChangeIdSchema = t.String({ minLength: 1, maxLength: 6500 })

export const ChangeCidrCollectionResponseSchema = t.Object({
  Id: t.Intersect([ChangeIdSchema, t.Unknown()]),
})

export const CidrLocationNameDefaultNotAllowedSchema = t.String({
  pattern: '[0-9A-Za-z_\\-]+',
  minLength: 1,
  maxLength: 16,
})

export const CidrCollectionChangeActionSchema = t.UnionEnum(['PUT', 'DELETE_IF_EXISTS'], {
  default: undefined,
})

export const CidrSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 50 })

export const CidrListSchema = t.Array(t.Intersect([CidrSchema, t.Unknown()]), {
  minItems: 1,
  maxItems: 1000,
})

export const CidrCollectionChangeSchema = t.Object(
  {
    LocationName: t.Intersect([CidrLocationNameDefaultNotAllowedSchema, t.Unknown()]),
    Action: t.Intersect([CidrCollectionChangeActionSchema, t.Unknown()]),
    CidrList: t.Intersect([CidrListSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains information about the CIDR collection change.' },
)

export const NoSuchCidrCollectionExceptionSchema = t.Unknown()

export const CidrCollectionVersionMismatchExceptionSchema = t.Unknown()

export const CidrBlockInUseExceptionSchema = t.Unknown()

export const ChangeResourceRecordSetsResponseSchema = t.Object(
  { ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]) },
  {
    example: {
      ChangeInfo: {
        Comment: 'Geolocation alias configuration for example.com',
        Id: '/change/C2682N5HXP0BZ4',
        Status: 'PENDING',
        SubmittedAt: '2017-02-10T01:36:41.958Z',
      },
    },
    description: 'A complex type containing the response for the request.',
  },
)

export const ChangeActionSchema = t.UnionEnum(['CREATE', 'DELETE', 'UPSERT'], {
  default: undefined,
})

export const DNSNameSchema = t.String({ maxLength: 1024 })

export const RRTypeSchema = t.UnionEnum(
  ['SOA', 'A', 'TXT', 'NS', 'CNAME', 'MX', 'NAPTR', 'PTR', 'SRV', 'SPF', 'AAAA', 'CAA', 'DS'],
  { default: undefined },
)

export const ResourceRecordSetIdentifierSchema = t.String({ minLength: 1, maxLength: 128 })

export const ResourceRecordSetWeightSchema = t.Integer({ minimum: 0, maximum: 255 })

export const ResourceRecordSetRegionSchema = t.UnionEnum(
  [
    'us-east-1',
    'us-east-2',
    'us-west-1',
    'us-west-2',
    'ca-central-1',
    'eu-west-1',
    'eu-west-2',
    'eu-west-3',
    'eu-central-1',
    'eu-central-2',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-southeast-3',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-northeast-3',
    'eu-north-1',
    'sa-east-1',
    'cn-north-1',
    'cn-northwest-1',
    'ap-east-1',
    'me-south-1',
    'me-central-1',
    'ap-south-1',
    'ap-south-2',
    'af-south-1',
    'eu-south-1',
    'eu-south-2',
    'ap-southeast-4',
    'il-central-1',
  ],
  { default: undefined },
)

export const GeoLocationContinentCodeSchema = t.String({ minLength: 2, maxLength: 2 })

export const GeoLocationCountryCodeSchema = t.String({ minLength: 1, maxLength: 2 })

export const GeoLocationSubdivisionCodeSchema = t.String({ minLength: 1, maxLength: 3 })

export const GeoLocationSchema = t.Object(
  {
    ContinentCode: t.Optional(t.Intersect([GeoLocationContinentCodeSchema, t.Unknown()])),
    CountryCode: t.Optional(t.Intersect([GeoLocationCountryCodeSchema, t.Unknown()])),
    SubdivisionCode: t.Optional(t.Intersect([GeoLocationSubdivisionCodeSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about a geographic location.' },
)

export const ResourceRecordSetFailoverSchema = t.UnionEnum(['PRIMARY', 'SECONDARY'], {
  default: undefined,
})

export const ResourceRecordSetMultiValueAnswerSchema = t.Boolean()

export const TTLSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const RDataSchema = t.String({ maxLength: 4000 })

export const ResourceRecordSchema = t.Object(
  { Value: t.Intersect([RDataSchema, t.Unknown()]) },
  {
    description:
      "<p>Information specific to the resource record.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecord</code>.</p> </note>",
  },
)

export const ResourceRecordsSchema = t.Array(t.Intersect([ResourceRecordSchema, t.Unknown()]), {
  minItems: 1,
})

export const AliasHealthEnabledSchema = t.Boolean()

export const AliasTargetSchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    DNSName: t.Intersect([DNSNameSchema, t.Unknown()]),
    EvaluateTargetHealth: t.Intersect([AliasHealthEnabledSchema, t.Unknown()]),
  },
  {
    description:
      '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.</p> <p>When creating resource record sets for a private hosted zone, note the following:</p> <ul> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a>.</p> </li> </ul>',
  },
)

export const HealthCheckIdSchema = t.String({ maxLength: 64 })

export const TrafficPolicyInstanceIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const UUIDSchema = t.String({ pattern: '[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}' })

export const CidrLocationNameDefaultAllowedSchema = t.String({
  pattern: '[0-9A-Za-z_\\-\\*]+',
  minLength: 1,
  maxLength: 16,
})

export const CidrRoutingConfigSchema = t.Object(
  {
    CollectionId: t.Intersect([UUIDSchema, t.Unknown()]),
    LocationName: t.Intersect([CidrLocationNameDefaultAllowedSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.</p> <p>A <code>LocationName</code> with an asterisk “*” can be used to create a default CIDR record. <code>CollectionId</code> is still required for default record.</p>',
  },
)

export const ResourceRecordSetSchema = t.Object(
  {
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    Type: t.Intersect([RRTypeSchema, t.Unknown()]),
    SetIdentifier: t.Optional(t.Intersect([ResourceRecordSetIdentifierSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([ResourceRecordSetWeightSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([ResourceRecordSetRegionSchema, t.Unknown()])),
    GeoLocation: t.Optional(t.Intersect([GeoLocationSchema, t.Unknown()])),
    Failover: t.Optional(t.Intersect([ResourceRecordSetFailoverSchema, t.Unknown()])),
    MultiValueAnswer: t.Optional(
      t.Intersect([ResourceRecordSetMultiValueAnswerSchema, t.Unknown()]),
    ),
    TTL: t.Optional(t.Intersect([TTLSchema, t.Unknown()])),
    ResourceRecords: t.Optional(t.Intersect([ResourceRecordsSchema, t.Unknown()])),
    AliasTarget: t.Optional(t.Intersect([AliasTargetSchema, t.Unknown()])),
    HealthCheckId: t.Optional(t.Intersect([HealthCheckIdSchema, t.Unknown()])),
    TrafficPolicyInstanceId: t.Optional(t.Intersect([TrafficPolicyInstanceIdSchema, t.Unknown()])),
    CidrRoutingConfig: t.Optional(CidrRoutingConfigSchema),
  },
  { description: 'Information about the resource record set to create or delete.' },
)

export const ChangeSchema = t.Object(
  {
    Action: t.Intersect([ChangeActionSchema, t.Unknown()]),
    ResourceRecordSet: t.Intersect([ResourceRecordSetSchema, t.Unknown()]),
  },
  { description: 'The information for each resource record set that you want to change.' },
)

export const ChangesSchema = t.Array(t.Intersect([ChangeSchema, t.Unknown()]), { minItems: 1 })

export const NoSuchHealthCheckSchema = t.Unknown()

export const InvalidChangeBatchSchema = t.Unknown()

export const ChangeTagsForResourceResponseSchema = t.Object(
  {},
  { example: {}, description: 'Empty response for the request.' },
)

export const TagKeySchema = t.String({ maxLength: 128 })

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.',
  },
)

export const ThrottlingExceptionSchema = t.Unknown()

export const ARNSchema = t.String({ pattern: '.*\\S.*', minLength: 20, maxLength: 2048 })

export const CollectionNameSchema = t.String({
  pattern: '[0-9A-Za-z_\\-]+',
  minLength: 1,
  maxLength: 64,
})

export const CollectionVersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const CidrCollectionSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([CollectionVersionSchema, t.Unknown()])),
  },
  { description: 'A complex type that identifies a CIDR collection.' },
)

export const CreateCidrCollectionResponseSchema = t.Object({
  Collection: t.Optional(t.Intersect([CidrCollectionSchema, t.Unknown()])),
})

export const CidrCollectionAlreadyExistsExceptionSchema = t.Unknown()

export const HealthCheckNonceSchema = t.String({ minLength: 1, maxLength: 64 })

export const ServicePrincipalSchema = t.String({ maxLength: 128 })

export const LinkedServiceSchema = t.Object(
  {
    ServicePrincipal: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      "If a health check or hosted zone was created by another service, <code>LinkedService</code> is a complex type that describes the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
  },
)

export const IPAddressSchema = t.String({
  pattern:
    '(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)',
  maxLength: 45,
})

export const PortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const HealthCheckTypeSchema = t.UnionEnum(
  [
    'HTTP',
    'HTTPS',
    'HTTP_STR_MATCH',
    'HTTPS_STR_MATCH',
    'TCP',
    'CALCULATED',
    'CLOUDWATCH_METRIC',
    'RECOVERY_CONTROL',
  ],
  { default: undefined },
)

export const ResourcePathSchema = t.String({ maxLength: 255 })

export const FullyQualifiedDomainNameSchema = t.String({ maxLength: 255 })

export const SearchStringSchema = t.String({ maxLength: 255 })

export const RequestIntervalSchema = t.Integer({ minimum: 10, maximum: 30 })

export const FailureThresholdSchema = t.Integer({ minimum: 1, maximum: 10 })

export const MeasureLatencySchema = t.Boolean()

export const InvertedSchema = t.Boolean()

export const DisabledSchema = t.Boolean()

export const HealthThresholdSchema = t.Integer({ minimum: 0, maximum: 256 })

export const ChildHealthCheckListSchema = t.Array(t.Intersect([HealthCheckIdSchema, t.Unknown()]), {
  maxItems: 256,
})

export const EnableSNISchema = t.Boolean()

export const HealthCheckRegionSchema = t.UnionEnum(
  [
    'us-east-1',
    'us-west-1',
    'us-west-2',
    'eu-west-1',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-northeast-1',
    'sa-east-1',
  ],
  { default: undefined },
)

export const HealthCheckRegionListSchema = t.Array(
  t.Intersect([HealthCheckRegionSchema, t.Unknown()]),
  { minItems: 3, maxItems: 64 },
)

export const CloudWatchRegionSchema = t.UnionEnum(
  [
    'us-east-1',
    'us-east-2',
    'us-west-1',
    'us-west-2',
    'ca-central-1',
    'eu-central-1',
    'eu-central-2',
    'eu-west-1',
    'eu-west-2',
    'eu-west-3',
    'ap-east-1',
    'me-south-1',
    'me-central-1',
    'ap-south-1',
    'ap-south-2',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-southeast-3',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-northeast-3',
    'eu-north-1',
    'sa-east-1',
    'cn-northwest-1',
    'cn-north-1',
    'af-south-1',
    'eu-south-1',
    'eu-south-2',
    'us-gov-west-1',
    'us-gov-east-1',
    'us-iso-east-1',
    'us-iso-west-1',
    'us-isob-east-1',
    'ap-southeast-4',
    'il-central-1',
  ],
  { default: undefined },
)

export const AlarmNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const AlarmIdentifierSchema = t.Object(
  {
    Region: t.Intersect([CloudWatchRegionSchema, t.Unknown()]),
    Name: t.Intersect([AlarmNameSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
  },
)

export const InsufficientDataHealthStatusSchema = t.UnionEnum(
  ['Healthy', 'Unhealthy', 'LastKnownStatus'],
  { default: undefined },
)

export const RoutingControlArnSchema = t.String({ minLength: 1, maxLength: 255 })

export const HealthCheckConfigSchema = t.Object(
  {
    IPAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    Type: t.Intersect([HealthCheckTypeSchema, t.Unknown()]),
    ResourcePath: t.Optional(t.Intersect([ResourcePathSchema, t.Unknown()])),
    FullyQualifiedDomainName: t.Optional(
      t.Intersect([FullyQualifiedDomainNameSchema, t.Unknown()]),
    ),
    SearchString: t.Optional(t.Intersect([SearchStringSchema, t.Unknown()])),
    RequestInterval: t.Optional(t.Intersect([RequestIntervalSchema, t.Unknown()])),
    FailureThreshold: t.Optional(t.Intersect([FailureThresholdSchema, t.Unknown()])),
    MeasureLatency: t.Optional(t.Intersect([MeasureLatencySchema, t.Unknown()])),
    Inverted: t.Optional(t.Intersect([InvertedSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([DisabledSchema, t.Unknown()])),
    HealthThreshold: t.Optional(t.Intersect([HealthThresholdSchema, t.Unknown()])),
    ChildHealthChecks: t.Optional(t.Intersect([ChildHealthCheckListSchema, t.Unknown()])),
    EnableSNI: t.Optional(t.Intersect([EnableSNISchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([HealthCheckRegionListSchema, t.Unknown()])),
    AlarmIdentifier: t.Optional(t.Intersect([AlarmIdentifierSchema, t.Unknown()])),
    InsufficientDataHealthStatus: t.Optional(
      t.Intersect([InsufficientDataHealthStatusSchema, t.Unknown()]),
    ),
    RoutingControlArn: t.Optional(t.Intersect([RoutingControlArnSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains information about the health check.' },
)

export const HealthCheckVersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const EvaluationPeriodsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ThresholdSchema = t.Number({ format: 'double' })

export const ComparisonOperatorSchema = t.UnionEnum(
  [
    'GreaterThanOrEqualToThreshold',
    'GreaterThanThreshold',
    'LessThanThreshold',
    'LessThanOrEqualToThreshold',
  ],
  { default: undefined },
)

export const PeriodSchema = t.Integer({ minimum: 60, maximum: 9007199254740991 })

export const MetricNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const NamespaceSchema = t.String({ minLength: 1, maxLength: 255 })

export const StatisticSchema = t.UnionEnum(
  ['Average', 'Sum', 'SampleCount', 'Maximum', 'Minimum'],
  { default: undefined },
)

export const DimensionFieldSchema = t.String({ minLength: 1, maxLength: 255 })

export const DimensionSchema = t.Object(
  {
    Name: t.Intersect([DimensionFieldSchema, t.Unknown()]),
    Value: t.Intersect([DimensionFieldSchema, t.Unknown()]),
  },
  {
    description:
      'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about one dimension.',
  },
)

export const DimensionListSchema = t.Array(t.Intersect([DimensionSchema, t.Unknown()]), {
  maxItems: 10,
})

export const CloudWatchAlarmConfigurationSchema = t.Object(
  {
    EvaluationPeriods: t.Intersect([EvaluationPeriodsSchema, t.Unknown()]),
    Threshold: t.Intersect([ThresholdSchema, t.Unknown()]),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    Period: t.Intersect([PeriodSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    Namespace: t.Intersect([NamespaceSchema, t.Unknown()]),
    Statistic: t.Intersect([StatisticSchema, t.Unknown()]),
    Dimensions: t.Optional(t.Intersect([DimensionListSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
  },
)

export const HealthCheckSchema = t.Object(
  {
    Id: t.Intersect([HealthCheckIdSchema, t.Unknown()]),
    CallerReference: t.Intersect([HealthCheckNonceSchema, t.Unknown()]),
    LinkedService: t.Optional(t.Intersect([LinkedServiceSchema, t.Unknown()])),
    HealthCheckConfig: t.Intersect([HealthCheckConfigSchema, t.Unknown()]),
    HealthCheckVersion: t.Intersect([HealthCheckVersionSchema, t.Unknown()]),
    CloudWatchAlarmConfiguration: t.Optional(
      t.Intersect([CloudWatchAlarmConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
  },
)

export const CreateHealthCheckResponseSchema = t.Object(
  { HealthCheck: t.Intersect([HealthCheckSchema, t.Unknown()]) },
  { description: 'A complex type containing the response information for the new health check.' },
)

export const TooManyHealthChecksSchema = t.Unknown()

export const HealthCheckAlreadyExistsSchema = t.Unknown()

export const NonceSchema = t.String({ minLength: 1, maxLength: 128 })

export const IsPrivateZoneSchema = t.Boolean()

export const HostedZoneConfigSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    PrivateZone: t.Optional(t.Intersect([IsPrivateZoneSchema, t.Unknown()])),
  },
  {
    description:
      "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the <code>HostedZoneConfig</code> and <code>Comment</code> elements.",
  },
)

export const HostedZoneRRSetCountSchema = t.Integer({ maximum: 9007199254740991 })

export const HostedZoneSchema = t.Object(
  {
    Id: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    CallerReference: t.Intersect([NonceSchema, t.Unknown()]),
    Config: t.Optional(t.Intersect([HostedZoneConfigSchema, t.Unknown()])),
    ResourceRecordSetCount: t.Optional(t.Intersect([HostedZoneRRSetCountSchema, t.Unknown()])),
    LinkedService: t.Optional(t.Intersect([LinkedServiceSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains general information about the hosted zone.' },
)

export const DelegationSetNameServersSchema = t.Array(t.Intersect([DNSNameSchema, t.Unknown()]), {
  minItems: 1,
})

export const DelegationSetSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    CallerReference: t.Optional(t.Intersect([NonceSchema, t.Unknown()])),
    NameServers: t.Intersect([DelegationSetNameServersSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that lists the name servers in a delegation set, as well as the <code>CallerReference</code> and the <code>ID</code> for the delegation set.',
  },
)

export const VPCSchema = t.Object(
  {
    VPCRegion: t.Optional(t.Intersect([VPCRegionSchema, t.Unknown()])),
    VPCId: t.Optional(VPCIdSchema),
  },
  {
    description:
      '<p>(Private hosted zones only) A complex type that contains information about an Amazon VPC.</p> <p>If you associate a private hosted zone with an Amazon VPC when you make a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a> request, the following parameters are also required.</p>',
  },
)

export const CreateHostedZoneResponseSchema = t.Object(
  {
    HostedZone: t.Intersect([HostedZoneSchema, t.Unknown()]),
    ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]),
    DelegationSet: t.Intersect([DelegationSetSchema, t.Unknown()]),
    VPC: t.Optional(t.Intersect([VPCSchema, t.Unknown()])),
  },
  { description: 'A complex type containing the response information for the hosted zone.' },
)

export const InvalidDomainNameSchema = t.Unknown()

export const HostedZoneAlreadyExistsSchema = t.Unknown()

export const TooManyHostedZonesSchema = t.Unknown()

export const DelegationSetNotAvailableSchema = t.Unknown()

export const NoSuchDelegationSetSchema = t.Unknown()

export const DelegationSetNotReusableSchema = t.Unknown()

export const SigningKeyNameSchema = t.String({ minLength: 3, maxLength: 128 })

export const SigningKeyStringSchema = t.String()

export const SigningKeyIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SigningKeyTagSchema = t.Integer({ minimum: 0, maximum: 65536 })

export const SigningKeyStatusSchema = t.String({ minLength: 5, maxLength: 150 })

export const SigningKeyStatusMessageSchema = t.String({ minLength: 0, maxLength: 512 })

export const KeySigningKeySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SigningKeyNameSchema, t.Unknown()])),
    KmsArn: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    Flag: t.Optional(t.Intersect([SigningKeyIntegerSchema, t.Unknown()])),
    SigningAlgorithmMnemonic: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    SigningAlgorithmType: t.Optional(t.Intersect([SigningKeyIntegerSchema, t.Unknown()])),
    DigestAlgorithmMnemonic: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    DigestAlgorithmType: t.Optional(t.Intersect([SigningKeyIntegerSchema, t.Unknown()])),
    KeyTag: t.Optional(t.Intersect([SigningKeyTagSchema, t.Unknown()])),
    DigestValue: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    DSRecord: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    DNSKEYRecord: t.Optional(t.Intersect([SigningKeyStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SigningKeyStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([SigningKeyStatusMessageSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  {
    description:
      'A key-signing key (KSK) is a complex type that represents a public/private key pair. The private key is used to generate a digital signature for the zone signing key (ZSK). The public key is stored in the DNS and is used to authenticate the ZSK. A KSK is always associated with a hosted zone; it cannot exist by itself.',
  },
)

export const CreateKeySigningKeyResponseSchema = t.Object({
  ChangeInfo: ChangeInfoSchema,
  KeySigningKey: t.Intersect([KeySigningKeySchema, t.Unknown()]),
})

export const InvalidArgumentSchema = t.Unknown()

export const InvalidKeySigningKeyNameSchema = t.Unknown()

export const KeySigningKeyAlreadyExistsSchema = t.Unknown()

export const TooManyKeySigningKeysSchema = t.Unknown()

export const QueryLoggingConfigIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const CloudWatchLogsLogGroupArnSchema = t.String()

export const QueryLoggingConfigSchema = t.Object(
  {
    Id: t.Intersect([QueryLoggingConfigIdSchema, t.Unknown()]),
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    CloudWatchLogsLogGroupArn: t.Intersect([CloudWatchLogsLogGroupArnSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about a configuration for DNS query logging.',
  },
)

export const CreateQueryLoggingConfigResponseSchema = t.Object({
  QueryLoggingConfig: t.Intersect([QueryLoggingConfigSchema, t.Unknown()]),
})

export const NoSuchCloudWatchLogsLogGroupSchema = t.Unknown()

export const QueryLoggingConfigAlreadyExistsSchema = t.Unknown()

export const InsufficientCloudWatchLogsResourcePolicySchema = t.Unknown()

export const CreateReusableDelegationSetResponseSchema = t.Object({
  DelegationSet: t.Intersect([DelegationSetSchema, t.Unknown()]),
})

export const DelegationSetAlreadyCreatedSchema = t.Unknown()

export const HostedZoneNotFoundSchema = t.Unknown()

export const DelegationSetAlreadyReusableSchema = t.Unknown()

export const TrafficPolicyIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const TrafficPolicyVersionSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const TrafficPolicyNameSchema = t.String({ maxLength: 512 })

export const TrafficPolicyDocumentSchema = t.String({ maxLength: 102400 })

export const TrafficPolicyCommentSchema = t.String({ maxLength: 1024 })

export const TrafficPolicySchema = t.Object(
  {
    Id: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    Version: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
    Name: t.Intersect([TrafficPolicyNameSchema, t.Unknown()]),
    Type: t.Intersect([RRTypeSchema, t.Unknown()]),
    Document: t.Intersect([TrafficPolicyDocumentSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([TrafficPolicyCommentSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains settings for a traffic policy.' },
)

export const CreateTrafficPolicyResponseSchema = t.Object(
  { TrafficPolicy: t.Intersect([TrafficPolicySchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicy</code> request.',
  },
)

export const TooManyTrafficPoliciesSchema = t.Unknown()

export const TrafficPolicyAlreadyExistsSchema = t.Unknown()

export const InvalidTrafficPolicyDocumentSchema = t.Unknown()

export const TrafficPolicyInstanceStateSchema = t.String()

export const MessageSchema = t.String({ maxLength: 1024 })

export const TrafficPolicyInstanceSchema = t.Object(
  {
    Id: t.Intersect([TrafficPolicyInstanceIdSchema, t.Unknown()]),
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    TTL: t.Intersect([TTLSchema, t.Unknown()]),
    State: t.Intersect([TrafficPolicyInstanceStateSchema, t.Unknown()]),
    Message: t.Intersect([MessageSchema, t.Unknown()]),
    TrafficPolicyId: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    TrafficPolicyVersion: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
    TrafficPolicyType: t.Intersect([RRTypeSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains settings for the new traffic policy instance.' },
)

export const CreateTrafficPolicyInstanceResponseSchema = t.Object(
  { TrafficPolicyInstance: t.Intersect([TrafficPolicyInstanceSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyInstance</code> request.',
  },
)

export const TooManyTrafficPolicyInstancesSchema = t.Unknown()

export const NoSuchTrafficPolicySchema = t.Unknown()

export const TrafficPolicyInstanceAlreadyExistsSchema = t.Unknown()

export const CreateTrafficPolicyVersionResponseSchema = t.Object(
  { TrafficPolicy: t.Intersect([TrafficPolicySchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyVersion</code> request.',
  },
)

export const TooManyTrafficPolicyVersionsForCurrentPolicySchema = t.Unknown()

export const CreateVPCAssociationAuthorizationResponseSchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    VPC: t.Intersect([VPCSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the response information from a <code>CreateVPCAssociationAuthorization</code> request.',
  },
)

export const TooManyVPCAssociationAuthorizationsSchema = t.Unknown()

export const DeactivateKeySigningKeyResponseSchema = t.Object({ ChangeInfo: ChangeInfoSchema })

export const KeySigningKeyInUseSchema = t.Unknown()

export const KeySigningKeyInParentDSRecordSchema = t.Unknown()

export const DeleteCidrCollectionResponseSchema = t.Object({})

export const CidrCollectionInUseExceptionSchema = t.Unknown()

export const DeleteHealthCheckResponseSchema = t.Object({}, { description: 'An empty element.' })

export const HealthCheckInUseSchema = t.Unknown()

export const DeleteHostedZoneResponseSchema = t.Object(
  { ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>DeleteHostedZone</code> request.',
  },
)

export const HostedZoneNotEmptySchema = t.Unknown()

export const DeleteKeySigningKeyResponseSchema = t.Object({ ChangeInfo: ChangeInfoSchema })

export const DeleteQueryLoggingConfigResponseSchema = t.Object({})

export const NoSuchQueryLoggingConfigSchema = t.Unknown()

export const DeleteReusableDelegationSetResponseSchema = t.Object(
  {},
  { description: 'An empty element.' },
)

export const DelegationSetInUseSchema = t.Unknown()

export const DeleteTrafficPolicyResponseSchema = t.Object({}, { description: 'An empty element.' })

export const TrafficPolicyInUseSchema = t.Unknown()

export const DeleteTrafficPolicyInstanceResponseSchema = t.Object(
  {},
  { description: 'An empty element.' },
)

export const NoSuchTrafficPolicyInstanceSchema = t.Unknown()

export const DeleteVPCAssociationAuthorizationResponseSchema = t.Object(
  {},
  { description: 'Empty response for the request.' },
)

export const VPCAssociationAuthorizationNotFoundSchema = t.Unknown()

export const DisableHostedZoneDNSSECResponseSchema = t.Object({ ChangeInfo: ChangeInfoSchema })

export const DNSSECNotFoundSchema = t.Unknown()

export const DisassociateVPCFromHostedZoneResponseSchema = t.Object(
  { ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response information for the disassociate request.',
  },
)

export const VPCAssociationNotFoundSchema = t.Unknown()

export const LastVPCAssociationSchema = t.Unknown()

export const EnableHostedZoneDNSSECResponseSchema = t.Object({ ChangeInfo: ChangeInfoSchema })

export const KeySigningKeyWithActiveStatusNotFoundSchema = t.Unknown()

export const HostedZonePartiallyDelegatedSchema = t.Unknown()

export const AccountLimitTypeSchema = t.UnionEnum(
  [
    'MAX_HEALTH_CHECKS_BY_OWNER',
    'MAX_HOSTED_ZONES_BY_OWNER',
    'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
    'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
    'MAX_TRAFFIC_POLICIES_BY_OWNER',
  ],
  { default: undefined },
)

export const LimitValueSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const AccountLimitSchema = t.Object(
  {
    Type: t.Intersect([AccountLimitTypeSchema, t.Unknown()]),
    Value: t.Intersect([LimitValueSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export const UsageCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const GetAccountLimitResponseSchema = t.Object(
  {
    Limit: t.Intersect([AccountLimitSchema, t.Unknown()]),
    Count: t.Intersect([UsageCountSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the requested limit. ' },
)

export const GetChangeResponseSchema = t.Object(
  { ChangeInfo: t.Intersect([ChangeInfoSchema, t.Unknown()]) },
  { description: 'A complex type that contains the <code>ChangeInfo</code> element.' },
)

export const NoSuchChangeSchema = t.Unknown()

export const IPAddressCidrSchema = t.String()

export const CheckerIpRangesSchema = t.Array(IPAddressCidrSchema)

export const GetCheckerIpRangesResponseSchema = t.Object(
  { CheckerIpRanges: t.Intersect([CheckerIpRangesSchema, t.Unknown()]) },
  { description: 'A complex type that contains the <code>CheckerIpRanges</code> element.' },
)

export const ServeSignatureSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DNSSECStatusSchema = t.Object(
  {
    ServeSignature: t.Optional(t.Intersect([ServeSignatureSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([SigningKeyStatusMessageSchema, t.Unknown()])),
  },
  { description: 'A string repesenting the status of DNSSEC signing.' },
)

export const KeySigningKeysSchema = t.Array(KeySigningKeySchema)

export const GetDNSSECResponseSchema = t.Object({
  Status: t.Intersect([DNSSECStatusSchema, t.Unknown()]),
  KeySigningKeys: t.Intersect([KeySigningKeysSchema, t.Unknown()]),
})

export const GeoLocationContinentNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const GeoLocationCountryNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const GeoLocationSubdivisionNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const GeoLocationDetailsSchema = t.Object(
  {
    ContinentCode: t.Optional(t.Intersect([GeoLocationContinentCodeSchema, t.Unknown()])),
    ContinentName: t.Optional(t.Intersect([GeoLocationContinentNameSchema, t.Unknown()])),
    CountryCode: t.Optional(t.Intersect([GeoLocationCountryCodeSchema, t.Unknown()])),
    CountryName: t.Optional(t.Intersect([GeoLocationCountryNameSchema, t.Unknown()])),
    SubdivisionCode: t.Optional(t.Intersect([GeoLocationSubdivisionCodeSchema, t.Unknown()])),
    SubdivisionName: t.Optional(t.Intersect([GeoLocationSubdivisionNameSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains the codes and full continent, country, and subdivision names for the specified <code>geolocation</code> code.',
  },
)

export const GetGeoLocationResponseSchema = t.Object(
  { GeoLocationDetails: t.Intersect([GeoLocationDetailsSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response information for the specified geolocation code.',
  },
)

export const NoSuchGeoLocationSchema = t.Unknown()

export const GetHealthCheckResponseSchema = t.Object(
  { HealthCheck: t.Intersect([HealthCheckSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  },
)

export const IncompatibleVersionSchema = t.Unknown()

export const HealthCheckCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetHealthCheckCountResponseSchema = t.Object(
  { HealthCheckCount: t.Intersect([HealthCheckCountSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>GetHealthCheckCount</code> request.',
  },
)

export const StatusSchema = t.String()

export const StatusReportSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    CheckedTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains the status that one Amazon Route 53 health checker reports and the time of the health check.',
  },
)

export const HealthCheckObservationSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([HealthCheckRegionSchema, t.Unknown()])),
    IPAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    StatusReport: t.Optional(t.Intersect([StatusReportSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker.',
  },
)

export const HealthCheckObservationsSchema = t.Array(
  t.Intersect([HealthCheckObservationSchema, t.Unknown()]),
)

export const GetHealthCheckLastFailureReasonResponseSchema = t.Object(
  { HealthCheckObservations: t.Intersect([HealthCheckObservationsSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>GetHealthCheckLastFailureReason</code> request.',
  },
)

export const GetHealthCheckStatusResponseSchema = t.Object(
  { HealthCheckObservations: t.Intersect([HealthCheckObservationsSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  },
)

export const VPCsSchema = t.Array(t.Intersect([VPCSchema, t.Unknown()]), {
  minItems: 1,
  description: '(Private hosted zones only) A list of <code>VPC</code> elements.',
})

export const GetHostedZoneResponseSchema = t.Object(
  {
    HostedZone: t.Intersect([HostedZoneSchema, t.Unknown()]),
    DelegationSet: t.Optional(t.Intersect([DelegationSetSchema, t.Unknown()])),
    VPCs: t.Optional(t.Intersect([VPCsSchema, t.Unknown()])),
  },
  {
    example: {
      DelegationSet: {
        NameServers: [
          'ns-2048.awsdns-64.com',
          'ns-2049.awsdns-65.net',
          'ns-2050.awsdns-66.org',
          'ns-2051.awsdns-67.co.uk',
        ],
      },
      HostedZone: {
        CallerReference: 'C741617D-04E4-F8DE-B9D7-0D150FC61C2E',
        Config: { PrivateZone: false },
        Id: '/hostedzone/Z3M3LMPEXAMPLE',
        Name: 'myawsbucket.com.',
        ResourceRecordSetCount: 8,
      },
    },
    description:
      'A complex type that contain the response to a <code>GetHostedZone</code> request.',
  },
)

export const HostedZoneCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetHostedZoneCountResponseSchema = t.Object(
  { HostedZoneCount: t.Intersect([HostedZoneCountSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to a <code>GetHostedZoneCount</code> request.',
  },
)

export const HostedZoneLimitTypeSchema = t.UnionEnum(
  ['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE'],
  { default: undefined },
)

export const HostedZoneLimitSchema = t.Object(
  {
    Type: t.Intersect([HostedZoneLimitTypeSchema, t.Unknown()]),
    Value: t.Intersect([LimitValueSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export const GetHostedZoneLimitResponseSchema = t.Object(
  {
    Limit: t.Intersect([HostedZoneLimitSchema, t.Unknown()]),
    Count: t.Intersect([UsageCountSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the requested limit. ' },
)

export const HostedZoneNotPrivateSchema = t.Unknown()

export const GetQueryLoggingConfigResponseSchema = t.Object({
  QueryLoggingConfig: t.Intersect([QueryLoggingConfigSchema, t.Unknown()]),
})

export const GetReusableDelegationSetResponseSchema = t.Object(
  { DelegationSet: t.Intersect([DelegationSetSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to the <code>GetReusableDelegationSet</code> request.',
  },
)

export const ReusableDelegationSetLimitTypeSchema = t.Literal(
  'MAX_ZONES_BY_REUSABLE_DELEGATION_SET',
)

export const ReusableDelegationSetLimitSchema = t.Object(
  {
    Type: t.Intersect([ReusableDelegationSetLimitTypeSchema, t.Unknown()]),
    Value: t.Intersect([LimitValueSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export const GetReusableDelegationSetLimitResponseSchema = t.Object(
  {
    Limit: t.Intersect([ReusableDelegationSetLimitSchema, t.Unknown()]),
    Count: t.Intersect([UsageCountSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the requested limit. ' },
)

export const GetTrafficPolicyResponseSchema = t.Object(
  { TrafficPolicy: t.Intersect([TrafficPolicySchema, t.Unknown()]) },
  { description: 'A complex type that contains the response information for the request.' },
)

export const GetTrafficPolicyInstanceResponseSchema = t.Object(
  { TrafficPolicyInstance: t.Intersect([TrafficPolicyInstanceSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export const TrafficPolicyInstanceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const GetTrafficPolicyInstanceCountResponseSchema = t.Object(
  { TrafficPolicyInstanceCount: t.Intersect([TrafficPolicyInstanceCountSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export const PaginationTokenSchema = t.String({ maxLength: 1024 })

export const CidrBlockSummarySchema = t.Object(
  {
    CidrBlock: t.Optional(t.Intersect([CidrSchema, t.Unknown()])),
    LocationName: t.Optional(t.Intersect([CidrLocationNameDefaultNotAllowedSchema, t.Unknown()])),
  },
  { description: 'A complex type that lists the CIDR blocks.' },
)

export const CidrBlockSummariesSchema = t.Array(CidrBlockSummarySchema)

export const ListCidrBlocksResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  CidrBlocks: t.Optional(t.Intersect([CidrBlockSummariesSchema, t.Unknown()])),
})

export const NoSuchCidrLocationExceptionSchema = t.Unknown()

export const CollectionSummarySchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CollectionNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([CollectionVersionSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that is an entry in an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CidrCollection.html">CidrCollection</a> array.',
  },
)

export const CollectionSummariesSchema = t.Array(CollectionSummarySchema)

export const ListCidrCollectionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  CidrCollections: t.Optional(t.Intersect([CollectionSummariesSchema, t.Unknown()])),
})

export const LocationSummarySchema = t.Object(
  { LocationName: t.Optional(t.Intersect([CidrLocationNameDefaultAllowedSchema, t.Unknown()])) },
  { description: 'A complex type that contains information about the CIDR location.' },
)

export const LocationSummariesSchema = t.Array(LocationSummarySchema)

export const ListCidrLocationsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  CidrLocations: t.Optional(t.Intersect([LocationSummariesSchema, t.Unknown()])),
})

export const GeoLocationDetailsListSchema = t.Array(
  t.Intersect([GeoLocationDetailsSchema, t.Unknown()]),
)

export const PageTruncatedSchema = t.Boolean()

export const PageMaxItemsSchema = t.String()

export const ListGeoLocationsResponseSchema = t.Object(
  {
    GeoLocationDetailsList: t.Intersect([GeoLocationDetailsListSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    NextContinentCode: t.Optional(t.Intersect([GeoLocationContinentCodeSchema, t.Unknown()])),
    NextCountryCode: t.Optional(t.Intersect([GeoLocationCountryCodeSchema, t.Unknown()])),
    NextSubdivisionCode: t.Optional(t.Intersect([GeoLocationSubdivisionCodeSchema, t.Unknown()])),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type containing the response information for the request.' },
)

export const HealthChecksSchema = t.Array(t.Intersect([HealthCheckSchema, t.Unknown()]))

export const PageMarkerSchema = t.String({ maxLength: 64 })

export const ListHealthChecksResponseSchema = t.Object(
  {
    HealthChecks: t.Intersect([HealthChecksSchema, t.Unknown()]),
    Marker: t.Intersect([PageMarkerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the response to a <code>ListHealthChecks</code> request.',
  },
)

export const HostedZonesSchema = t.Array(t.Intersect([HostedZoneSchema, t.Unknown()]))

export const ListHostedZonesResponseSchema = t.Object({
  HostedZones: t.Intersect([HostedZonesSchema, t.Unknown()]),
  Marker: t.Intersect([PageMarkerSchema, t.Unknown()]),
  IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
  NextMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
  MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
})

export const ListHostedZonesByNameResponseSchema = t.Object(
  {
    HostedZones: t.Intersect([HostedZonesSchema, t.Unknown()]),
    DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    NextDNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    NextHostedZoneId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const AWSAccountIDSchema = t.String()

export const HostedZoneOwningServiceSchema = t.String({ maxLength: 128 })

export const HostedZoneOwnerSchema = t.Object(
  {
    OwningAccount: t.Optional(t.Intersect([AWSAccountIDSchema, t.Unknown()])),
    OwningService: t.Optional(t.Intersect([HostedZoneOwningServiceSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that identifies a hosted zone that a specified Amazon VPC is associated with and the owner of the hosted zone. If there is a value for <code>OwningAccount</code>, there is no value for <code>OwningService</code>, and vice versa. ',
  },
)

export const HostedZoneSummarySchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    Owner: t.Intersect([HostedZoneOwnerSchema, t.Unknown()]),
  },
  {
    description:
      'In the response to a <code>ListHostedZonesByVPC</code> request, the <code>HostedZoneSummaries</code> element contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
  },
)

export const HostedZoneSummariesSchema = t.Array(
  t.Intersect([HostedZoneSummarySchema, t.Unknown()]),
)

export const ListHostedZonesByVPCResponseSchema = t.Object({
  HostedZoneSummaries: t.Intersect([HostedZoneSummariesSchema, t.Unknown()]),
  MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const InvalidPaginationTokenSchema = t.Unknown()

export const QueryLoggingConfigsSchema = t.Array(
  t.Intersect([QueryLoggingConfigSchema, t.Unknown()]),
)

export const ListQueryLoggingConfigsResponseSchema = t.Object({
  QueryLoggingConfigs: t.Intersect([QueryLoggingConfigsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ResourceRecordSetsSchema = t.Array(t.Intersect([ResourceRecordSetSchema, t.Unknown()]))

export const ListResourceRecordSetsResponseSchema = t.Object(
  {
    ResourceRecordSets: t.Intersect([ResourceRecordSetsSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    NextRecordName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    NextRecordType: t.Optional(t.Intersect([RRTypeSchema, t.Unknown()])),
    NextRecordIdentifier: t.Optional(t.Intersect([ResourceRecordSetIdentifierSchema, t.Unknown()])),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains list information for the resource record set.' },
)

export const DelegationSetsSchema = t.Array(t.Intersect([DelegationSetSchema, t.Unknown()]))

export const ListReusableDelegationSetsResponseSchema = t.Object(
  {
    DelegationSets: t.Intersect([DelegationSetsSchema, t.Unknown()]),
    Marker: t.Intersect([PageMarkerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about the reusable delegation sets that are associated with the current Amazon Web Services account.',
  },
)

export const TagResourceTypeSchema = t.UnionEnum(['healthcheck', 'hostedzone'], {
  default: undefined,
})

export const TagResourceIdSchema = t.String({ maxLength: 64 })

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]), {
  minItems: 1,
  maxItems: 10,
})

export const ResourceTagSetSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([TagResourceTypeSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([TagResourceIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'A complex type containing a resource and its associated tags.' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { ResourceTagSet: t.Intersect([ResourceTagSetSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  },
)

export const ResourceTagSetListSchema = t.Array(t.Intersect([ResourceTagSetSchema, t.Unknown()]))

export const ListTagsForResourcesResponseSchema = t.Object(
  { ResourceTagSets: t.Intersect([ResourceTagSetListSchema, t.Unknown()]) },
  { description: 'A complex type containing tags for the specified resources.' },
)

export const TrafficPolicySummarySchema = t.Object(
  {
    Id: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    Name: t.Intersect([TrafficPolicyNameSchema, t.Unknown()]),
    Type: t.Intersect([RRTypeSchema, t.Unknown()]),
    LatestVersion: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
    TrafficPolicyCount: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about the latest version of one traffic policy that is associated with the current Amazon Web Services account.',
  },
)

export const TrafficPolicySummariesSchema = t.Array(
  t.Intersect([TrafficPolicySummarySchema, t.Unknown()]),
)

export const ListTrafficPoliciesResponseSchema = t.Object(
  {
    TrafficPolicySummaries: t.Intersect([TrafficPolicySummariesSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    TrafficPolicyIdMarker: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const TrafficPolicyInstancesSchema = t.Array(
  t.Intersect([TrafficPolicyInstanceSchema, t.Unknown()]),
)

export const ListTrafficPolicyInstancesResponseSchema = t.Object(
  {
    TrafficPolicyInstances: t.Intersect([TrafficPolicyInstancesSchema, t.Unknown()]),
    HostedZoneIdMarker: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    TrafficPolicyInstanceNameMarker: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    TrafficPolicyInstanceTypeMarker: t.Optional(t.Intersect([RRTypeSchema, t.Unknown()])),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const ListTrafficPolicyInstancesByHostedZoneResponseSchema = t.Object(
  {
    TrafficPolicyInstances: t.Intersect([TrafficPolicyInstancesSchema, t.Unknown()]),
    TrafficPolicyInstanceNameMarker: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    TrafficPolicyInstanceTypeMarker: t.Optional(t.Intersect([RRTypeSchema, t.Unknown()])),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const ListTrafficPolicyInstancesByPolicyResponseSchema = t.Object(
  {
    TrafficPolicyInstances: t.Intersect([TrafficPolicyInstancesSchema, t.Unknown()]),
    HostedZoneIdMarker: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    TrafficPolicyInstanceNameMarker: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    TrafficPolicyInstanceTypeMarker: t.Optional(t.Intersect([RRTypeSchema, t.Unknown()])),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const TrafficPoliciesSchema = t.Array(t.Intersect([TrafficPolicySchema, t.Unknown()]))

export const TrafficPolicyVersionMarkerSchema = t.String({ maxLength: 4 })

export const ListTrafficPolicyVersionsResponseSchema = t.Object(
  {
    TrafficPolicies: t.Intersect([TrafficPoliciesSchema, t.Unknown()]),
    IsTruncated: t.Intersect([PageTruncatedSchema, t.Unknown()]),
    TrafficPolicyVersionMarker: t.Intersect([TrafficPolicyVersionMarkerSchema, t.Unknown()]),
    MaxItems: t.Intersect([PageMaxItemsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const ListVPCAssociationAuthorizationsResponseSchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    VPCs: t.Intersect([VPCsSchema, t.Unknown()]),
  },
  { description: 'A complex type that contains the response information for the request.' },
)

export const NameserverSchema = t.String({ minLength: 0, maxLength: 255 })

export const RecordDataEntrySchema = t.String({
  minLength: 0,
  maxLength: 512,
  description:
    '<p>A value that Amazon Route 53 returned for this resource record set. A <code>RecordDataEntry</code> element is one of the following:</p> <ul> <li> <p>For non-alias resource record sets, a <code>RecordDataEntry</code> element contains one value in the resource record set. If the resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> <li> <p>For multiple resource record sets that have the same name and type, which includes weighted, latency, geolocation, and failover, a <code>RecordDataEntry</code> element contains the value from the appropriate resource record set based on the request.</p> </li> <li> <p>For alias resource record sets that refer to Amazon Web Services resources other than another resource record set, the <code>RecordDataEntry</code> element contains an IP address or a domain name for the Amazon Web Services resource, depending on the type of resource.</p> </li> <li> <p>For alias resource record sets that refer to other resource record sets, a <code>RecordDataEntry</code> element contains one value from the referenced resource record set. If the referenced resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> </ul>',
})

export const RecordDataSchema = t.Array(t.Intersect([RecordDataEntrySchema, t.Unknown()]))

export const DNSRCodeSchema = t.String()

export const TransportProtocolSchema = t.String()

export const TestDNSAnswerResponseSchema = t.Object(
  {
    Nameserver: t.Intersect([NameserverSchema, t.Unknown()]),
    RecordName: t.Intersect([DNSNameSchema, t.Unknown()]),
    RecordType: t.Intersect([RRTypeSchema, t.Unknown()]),
    RecordData: t.Intersect([RecordDataSchema, t.Unknown()]),
    ResponseCode: t.Intersect([DNSRCodeSchema, t.Unknown()]),
    Protocol: t.Intersect([TransportProtocolSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains the response to a <code>TestDNSAnswer</code> request. ',
  },
)

export const UpdateHealthCheckResponseSchema = t.Object(
  { HealthCheck: t.Intersect([HealthCheckSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to the <code>UpdateHealthCheck</code> request.',
  },
)

export const ResettableElementNameSchema = t.UnionEnum(
  ['FullyQualifiedDomainName', 'Regions', 'ResourcePath', 'ChildHealthChecks'],
  { default: undefined },
)

export const HealthCheckVersionMismatchSchema = t.Unknown()

export const UpdateHostedZoneCommentResponseSchema = t.Object(
  { HostedZone: t.Intersect([HostedZoneSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
  },
)

export const UpdateTrafficPolicyCommentResponseSchema = t.Object(
  { TrafficPolicy: t.Intersect([TrafficPolicySchema, t.Unknown()]) },
  { description: 'A complex type that contains the response information for the traffic policy.' },
)

export const UpdateTrafficPolicyInstanceResponseSchema = t.Object(
  { TrafficPolicyInstance: t.Intersect([TrafficPolicyInstanceSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export const ConflictingTypesSchema = t.Unknown()

export const ActivateKeySigningKeyRequestSchema = t.Object(
  {},
  { title: 'ActivateKeySigningKeyRequest' },
)

export const AssociateVPCCommentSchema = t.String()

export const AssociateVPCWithHostedZoneRequestSchema = t.Object(
  {
    VPC: t.Intersect([VPCSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([AssociateVPCCommentSchema, t.Unknown()])),
  },
  {
    title: 'AssociateVPCWithHostedZoneRequest',
    description:
      'A complex type that contains information about the request to associate a VPC with a private hosted zone.',
  },
)

export const ChangeBatchSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    Changes: t.Intersect([ChangesSchema, t.Unknown()]),
  },
  { description: 'The information for a change request.' },
)

export const CidrCollectionChangesSchema = t.Array(CidrCollectionChangeSchema, {
  minItems: 1,
  maxItems: 1000,
})

export const ChangeCidrCollectionRequestSchema = t.Object(
  {
    CollectionVersion: t.Optional(t.Intersect([CollectionVersionSchema, t.Unknown()])),
    Changes: t.Intersect([CidrCollectionChangesSchema, t.Unknown()]),
  },
  { title: 'ChangeCidrCollectionRequest' },
)

export const ChangeResourceRecordSetsRequestSchema = t.Object(
  { ChangeBatch: t.Intersect([ChangeBatchSchema, t.Unknown()]) },
  {
    title: 'ChangeResourceRecordSetsRequest',
    description: 'A complex type that contains change information for the resource record set.',
  },
)

export const TagKeyListSchema = t.Array(t.Intersect([TagKeySchema, t.Unknown()]), {
  minItems: 1,
  maxItems: 10,
})

export const ChangeTagsForResourceRequestSchema = t.Object(
  {
    AddTags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    RemoveTagKeys: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])),
  },
  {
    title: 'ChangeTagsForResourceRequest',
    description:
      'A complex type that contains information about the tags that you want to add, edit, or delete.',
  },
)

export const CidrNonceSchema = t.String({ pattern: '\\p{ASCII}+', minLength: 1, maxLength: 64 })

export const CreateCidrCollectionRequestSchema = t.Object(
  {
    Name: t.Intersect([CollectionNameSchema, t.Unknown()]),
    CallerReference: t.Intersect([CidrNonceSchema, t.Unknown()]),
  },
  { title: 'CreateCidrCollectionRequest' },
)

export const ResourceURISchema = t.String({ maxLength: 1024 })

export const CreateHealthCheckRequestSchema = t.Object(
  {
    CallerReference: t.Intersect([HealthCheckNonceSchema, t.Unknown()]),
    HealthCheckConfig: t.Intersect([HealthCheckConfigSchema, t.Unknown()]),
  },
  {
    title: 'CreateHealthCheckRequest',
    description: 'A complex type that contains the health check request information.',
  },
)

export const CreateHostedZoneRequestSchema = t.Object(
  {
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    VPC: t.Optional(t.Intersect([VPCSchema, t.Unknown()])),
    CallerReference: t.Intersect([NonceSchema, t.Unknown()]),
    HostedZoneConfig: t.Optional(t.Intersect([HostedZoneConfigSchema, t.Unknown()])),
    DelegationSetId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  {
    title: 'CreateHostedZoneRequest',
    description:
      'A complex type that contains information about the request to create a public or private hosted zone.',
  },
)

export const CreateKeySigningKeyRequestSchema = t.Object(
  {
    CallerReference: t.Intersect([NonceSchema, t.Unknown()]),
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    KeyManagementServiceArn: t.Intersect([SigningKeyStringSchema, t.Unknown()]),
    Name: t.Intersect([SigningKeyNameSchema, t.Unknown()]),
    Status: t.Intersect([SigningKeyStatusSchema, t.Unknown()]),
  },
  { title: 'CreateKeySigningKeyRequest' },
)

export const CreateQueryLoggingConfigRequestSchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    CloudWatchLogsLogGroupArn: t.Intersect([CloudWatchLogsLogGroupArnSchema, t.Unknown()]),
  },
  { title: 'CreateQueryLoggingConfigRequest' },
)

export const CreateReusableDelegationSetRequestSchema = t.Object(
  {
    CallerReference: t.Intersect([NonceSchema, t.Unknown()]),
    HostedZoneId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  },
  { title: 'CreateReusableDelegationSetRequest' },
)

export const CreateTrafficPolicyInstanceRequestSchema = t.Object(
  {
    HostedZoneId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Intersect([DNSNameSchema, t.Unknown()]),
    TTL: t.Intersect([TTLSchema, t.Unknown()]),
    TrafficPolicyId: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    TrafficPolicyVersion: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
  },
  {
    title: 'CreateTrafficPolicyInstanceRequest',
    description:
      'A complex type that contains information about the resource record sets that you want to create based on a specified traffic policy.',
  },
)

export const CreateTrafficPolicyRequestSchema = t.Object(
  {
    Name: t.Intersect([TrafficPolicyNameSchema, t.Unknown()]),
    Document: t.Intersect([TrafficPolicyDocumentSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([TrafficPolicyCommentSchema, t.Unknown()])),
  },
  {
    title: 'CreateTrafficPolicyRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to create.',
  },
)

export const CreateTrafficPolicyVersionRequestSchema = t.Object(
  {
    Document: t.Intersect([TrafficPolicyDocumentSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([TrafficPolicyCommentSchema, t.Unknown()])),
  },
  {
    title: 'CreateTrafficPolicyVersionRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to create a new version for.',
  },
)

export const CreateVPCAssociationAuthorizationRequestSchema = t.Object(
  { VPC: t.Intersect([VPCSchema, t.Unknown()]) },
  {
    title: 'CreateVPCAssociationAuthorizationRequest',
    description:
      'A complex type that contains information about the request to authorize associating a VPC with your private hosted zone. Authorization is only required when a private hosted zone and a VPC were created by using different accounts.',
  },
)

export const DeactivateKeySigningKeyRequestSchema = t.Object(
  {},
  { title: 'DeactivateKeySigningKeyRequest' },
)

export const DeleteCidrCollectionRequestSchema = t.Object(
  {},
  { title: 'DeleteCidrCollectionRequest' },
)

export const DeleteHealthCheckRequestSchema = t.Object(
  {},
  { title: 'DeleteHealthCheckRequest', description: 'This action deletes a health check.' },
)

export const DeleteHostedZoneRequestSchema = t.Object(
  {},
  { title: 'DeleteHostedZoneRequest', description: 'A request to delete a hosted zone.' },
)

export const DeleteKeySigningKeyRequestSchema = t.Object(
  {},
  { title: 'DeleteKeySigningKeyRequest' },
)

export const DeleteQueryLoggingConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteQueryLoggingConfigRequest' },
)

export const DeleteReusableDelegationSetRequestSchema = t.Object(
  {},
  {
    title: 'DeleteReusableDelegationSetRequest',
    description: 'A request to delete a reusable delegation set.',
  },
)

export const DeleteTrafficPolicyInstanceRequestSchema = t.Object(
  {},
  {
    title: 'DeleteTrafficPolicyInstanceRequest',
    description: 'A request to delete a specified traffic policy instance.',
  },
)

export const DeleteTrafficPolicyRequestSchema = t.Object(
  {},
  {
    title: 'DeleteTrafficPolicyRequest',
    description: 'A request to delete a specified traffic policy version.',
  },
)

export const DeleteVPCAssociationAuthorizationRequestSchema = t.Object(
  { VPC: t.Intersect([VPCSchema, t.Unknown()]) },
  {
    title: 'DeleteVPCAssociationAuthorizationRequest',
    description:
      'A complex type that contains information about the request to remove authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account. ',
  },
)

export const DisableHostedZoneDNSSECRequestSchema = t.Object(
  {},
  { title: 'DisableHostedZoneDNSSECRequest' },
)

export const DisassociateVPCCommentSchema = t.String()

export const DisassociateVPCFromHostedZoneRequestSchema = t.Object(
  {
    VPC: t.Intersect([VPCSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([DisassociateVPCCommentSchema, t.Unknown()])),
  },
  {
    title: 'DisassociateVPCFromHostedZoneRequest',
    description:
      'A complex type that contains information about the VPC that you want to disassociate from a specified private hosted zone.',
  },
)

export const EnableHostedZoneDNSSECRequestSchema = t.Object(
  {},
  { title: 'EnableHostedZoneDNSSECRequest' },
)

export const GetAccountLimitRequestSchema = t.Object(
  {},
  {
    title: 'GetAccountLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export const GetChangeRequestSchema = t.Object(
  {},
  { title: 'GetChangeRequest', description: 'The input for a GetChange request.' },
)

export const GetCheckerIpRangesRequestSchema = t.Object(
  {},
  { title: 'GetCheckerIpRangesRequest', description: 'Empty request.' },
)

export const GetDNSSECRequestSchema = t.Object({}, { title: 'GetDNSSECRequest' })

export const GetGeoLocationRequestSchema = t.Object(
  {},
  {
    title: 'GetGeoLocationRequest',
    description:
      'A request for information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.',
  },
)

export const GetHealthCheckCountRequestSchema = t.Object(
  {},
  {
    title: 'GetHealthCheckCountRequest',
    description:
      'A request for the number of health checks that are associated with the current Amazon Web Services account.',
  },
)

export const GetHealthCheckLastFailureReasonRequestSchema = t.Object(
  {},
  {
    title: 'GetHealthCheckLastFailureReasonRequest',
    description: 'A request for the reason that a health check failed most recently.',
  },
)

export const GetHealthCheckRequestSchema = t.Object(
  {},
  {
    title: 'GetHealthCheckRequest',
    description: 'A request to get information about a specified health check. ',
  },
)

export const GetHealthCheckStatusRequestSchema = t.Object(
  {},
  {
    title: 'GetHealthCheckStatusRequest',
    description: 'A request to get the status for a health check.',
  },
)

export const GetHostedZoneCountRequestSchema = t.Object(
  {},
  {
    title: 'GetHostedZoneCountRequest',
    description:
      'A request to retrieve a count of all the hosted zones that are associated with the current Amazon Web Services account.',
  },
)

export const GetHostedZoneLimitRequestSchema = t.Object(
  {},
  {
    title: 'GetHostedZoneLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export const GetHostedZoneRequestSchema = t.Object(
  {},
  {
    title: 'GetHostedZoneRequest',
    description: 'A request to get information about a specified hosted zone. ',
  },
)

export const GetQueryLoggingConfigRequestSchema = t.Object(
  {},
  { title: 'GetQueryLoggingConfigRequest' },
)

export const GetReusableDelegationSetLimitRequestSchema = t.Object(
  {},
  {
    title: 'GetReusableDelegationSetLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export const GetReusableDelegationSetRequestSchema = t.Object(
  {},
  {
    title: 'GetReusableDelegationSetRequest',
    description: 'A request to get information about a specified reusable delegation set.',
  },
)

export const GetTrafficPolicyInstanceCountRequestSchema = t.Object(
  {},
  {
    title: 'GetTrafficPolicyInstanceCountRequest',
    description:
      'Request to get the number of traffic policy instances that are associated with the current Amazon Web Services account.',
  },
)

export const GetTrafficPolicyInstanceRequestSchema = t.Object(
  {},
  {
    title: 'GetTrafficPolicyInstanceRequest',
    description: 'Gets information about a specified traffic policy instance.',
  },
)

export const GetTrafficPolicyRequestSchema = t.Object(
  {},
  {
    title: 'GetTrafficPolicyRequest',
    description: 'Gets information about a specific traffic policy version.',
  },
)

export const MaxResultsSchema = t.String()

export const ListCidrBlocksRequestSchema = t.Object({}, { title: 'ListCidrBlocksRequest' })

export const ListCidrCollectionsRequestSchema = t.Object(
  {},
  { title: 'ListCidrCollectionsRequest' },
)

export const ListCidrLocationsRequestSchema = t.Object({}, { title: 'ListCidrLocationsRequest' })

export const ListGeoLocationsRequestSchema = t.Object(
  {},
  {
    title: 'ListGeoLocationsRequest',
    description:
      'A request to get a list of geographic locations that Amazon Route 53 supports for geolocation resource record sets. ',
  },
)

export const ListHealthChecksRequestSchema = t.Object(
  {},
  {
    title: 'ListHealthChecksRequest',
    description:
      'A request to retrieve a list of the health checks that are associated with the current Amazon Web Services account.',
  },
)

export const ListHostedZonesByNameRequestSchema = t.Object(
  {},
  {
    title: 'ListHostedZonesByNameRequest',
    description:
      'Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account in ASCII order by domain name. ',
  },
)

export const ListHostedZonesByVPCRequestSchema = t.Object(
  {},
  {
    title: 'ListHostedZonesByVPCRequest',
    description:
      'Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account created the hosted zones.',
  },
)

export const ListHostedZonesRequestSchema = t.Object(
  {},
  {
    title: 'ListHostedZonesRequest',
    description:
      'A request to retrieve a list of the public and private hosted zones that are associated with the current Amazon Web Services account.',
  },
)

export const ListQueryLoggingConfigsRequestSchema = t.Object(
  {},
  { title: 'ListQueryLoggingConfigsRequest' },
)

export const ListResourceRecordSetsRequestSchema = t.Object(
  {},
  {
    title: 'ListResourceRecordSetsRequest',
    description:
      'A request for the resource record sets that are associated with a specified hosted zone.',
  },
)

export const ListReusableDelegationSetsRequestSchema = t.Object(
  {},
  {
    title: 'ListReusableDelegationSetsRequest',
    description:
      'A request to get a list of the reusable delegation sets that are associated with the current Amazon Web Services account.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description:
      'A complex type containing information about a request for a list of the tags that are associated with an individual resource.',
  },
)

export const TagResourceIdListSchema = t.Array(t.Intersect([TagResourceIdSchema, t.Unknown()]), {
  minItems: 1,
  maxItems: 10,
})

export const ListTagsForResourcesRequestSchema = t.Object(
  { ResourceIds: t.Intersect([TagResourceIdListSchema, t.Unknown()]) },
  {
    title: 'ListTagsForResourcesRequest',
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  },
)

export const ListTrafficPoliciesRequestSchema = t.Object(
  {},
  {
    title: 'ListTrafficPoliciesRequest',
    description:
      'A complex type that contains the information about the request to list the traffic policies that are associated with the current Amazon Web Services account.',
  },
)

export const ListTrafficPolicyInstancesByHostedZoneRequestSchema = t.Object(
  {},
  {
    title: 'ListTrafficPolicyInstancesByHostedZoneRequest',
    description:
      'A request for the traffic policy instances that you created in a specified hosted zone.',
  },
)

export const ListTrafficPolicyInstancesByPolicyRequestSchema = t.Object(
  {},
  {
    title: 'ListTrafficPolicyInstancesByPolicyRequest',
    description:
      'A complex type that contains the information about the request to list your traffic policy instances.',
  },
)

export const ListTrafficPolicyInstancesRequestSchema = t.Object(
  {},
  {
    title: 'ListTrafficPolicyInstancesRequest',
    description:
      'A request to get information about the traffic policy instances that you created by using the current Amazon Web Services account.',
  },
)

export const ListTrafficPolicyVersionsRequestSchema = t.Object(
  {},
  {
    title: 'ListTrafficPolicyVersionsRequest',
    description:
      'A complex type that contains the information about the request to list your traffic policies.',
  },
)

export const ListVPCAssociationAuthorizationsRequestSchema = t.Object(
  {},
  {
    title: 'ListVPCAssociationAuthorizationsRequest',
    description:
      'A complex type that contains information about that can be associated with your hosted zone.',
  },
)

export const ResettableElementNameListSchema = t.Array(
  t.Intersect([ResettableElementNameSchema, t.Unknown()]),
  { maxItems: 64 },
)

export const SubnetMaskSchema = t.String({ minLength: 0, maxLength: 3 })

export const TestDNSAnswerRequestSchema = t.Object(
  {},
  {
    title: 'TestDNSAnswerRequest',
    description:
      'Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. ',
  },
)

export const UpdateHealthCheckRequestSchema = t.Object(
  {
    HealthCheckVersion: t.Optional(t.Intersect([HealthCheckVersionSchema, t.Unknown()])),
    IPAddress: t.Optional(t.Intersect([IPAddressSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortSchema, t.Unknown()])),
    ResourcePath: t.Optional(t.Intersect([ResourcePathSchema, t.Unknown()])),
    FullyQualifiedDomainName: t.Optional(
      t.Intersect([FullyQualifiedDomainNameSchema, t.Unknown()]),
    ),
    SearchString: t.Optional(t.Intersect([SearchStringSchema, t.Unknown()])),
    FailureThreshold: t.Optional(t.Intersect([FailureThresholdSchema, t.Unknown()])),
    Inverted: t.Optional(t.Intersect([InvertedSchema, t.Unknown()])),
    Disabled: t.Optional(t.Intersect([DisabledSchema, t.Unknown()])),
    HealthThreshold: t.Optional(t.Intersect([HealthThresholdSchema, t.Unknown()])),
    ChildHealthChecks: t.Optional(t.Intersect([ChildHealthCheckListSchema, t.Unknown()])),
    EnableSNI: t.Optional(t.Intersect([EnableSNISchema, t.Unknown()])),
    Regions: t.Optional(t.Intersect([HealthCheckRegionListSchema, t.Unknown()])),
    AlarmIdentifier: t.Optional(t.Intersect([AlarmIdentifierSchema, t.Unknown()])),
    InsufficientDataHealthStatus: t.Optional(
      t.Intersect([InsufficientDataHealthStatusSchema, t.Unknown()]),
    ),
    ResetElements: t.Optional(t.Intersect([ResettableElementNameListSchema, t.Unknown()])),
  },
  {
    title: 'UpdateHealthCheckRequest',
    description:
      'A complex type that contains information about a request to update a health check.',
  },
)

export const UpdateHostedZoneCommentRequestSchema = t.Object(
  { Comment: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])) },
  {
    title: 'UpdateHostedZoneCommentRequest',
    description: 'A request to update the comment for a hosted zone.',
  },
)

export const UpdateTrafficPolicyCommentRequestSchema = t.Object(
  { Comment: t.Intersect([TrafficPolicyCommentSchema, t.Unknown()]) },
  {
    title: 'UpdateTrafficPolicyCommentRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to update the comment for.',
  },
)

export const UpdateTrafficPolicyInstanceRequestSchema = t.Object(
  {
    TTL: t.Intersect([TTLSchema, t.Unknown()]),
    TrafficPolicyId: t.Intersect([TrafficPolicyIdSchema, t.Unknown()]),
    TrafficPolicyVersion: t.Intersect([TrafficPolicyVersionSchema, t.Unknown()]),
  },
  {
    title: 'UpdateTrafficPolicyInstanceRequest',
    description:
      'A complex type that contains information about the resource record sets that you want to update based on a specified traffic policy instance.',
  },
)
