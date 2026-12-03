import { t } from 'elysia'

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const TransferAlreadyCompletedExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const AddThingToBillingGroupResponseSchema = t.Object({})

export const AddThingToThingGroupResponseSchema = t.Object({})

export const JobArnSchema = t.String()

export const JobIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 })

export const JobDescriptionSchema = t.String({ pattern: '[^\\p{C}]+', maxLength: 2028 })

export const AssociateTargetsWithJobResponseSchema = t.Object({
  jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
})

export const TargetArnSchema = t.String({ maxLength: 2048 })

export const LimitExceededExceptionSchema = t.Unknown()

export const AttachSecurityProfileResponseSchema = t.Object({})

export const VersionConflictExceptionSchema = t.Unknown()

export const AttachThingPrincipalResponseSchema = t.Object(
  {},
  { description: 'The output from the AttachThingPrincipal operation.' },
)

export const CancelAuditMitigationActionsTaskResponseSchema = t.Object({})

export const CancelAuditTaskResponseSchema = t.Object({})

export const CancelDetectMitigationActionsTaskResponseSchema = t.Object({})

export const CancelJobResponseSchema = t.Object({
  jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
})

export const DetailsValueSchema = t.String({ pattern: '[^\\p{C}]+', minLength: 1 })

export const InvalidStateTransitionExceptionSchema = t.Unknown()

export const ClearDefaultAuthorizerResponseSchema = t.Object({})

export const ConfirmTopicRuleDestinationResponseSchema = t.Object({})

export const InternalExceptionSchema = t.Unknown()

export const ConflictingResourceUpdateExceptionSchema = t.Unknown()

export const CreateAuditSuppressionResponseSchema = t.Object({})

export const CertificateIdSchema = t.String({
  pattern: '(0x)?[a-fA-F0-9]+',
  minLength: 64,
  maxLength: 64,
})

export const CognitoIdentityPoolIdSchema = t.String()

export const ClientIdSchema = t.String()

export const PolicyNameSchema = t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })

export const PolicyVersionIdSchema = t.String({ pattern: '[0-9]+' })

export const PolicyVersionIdentifierSchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyVersionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
  },
  { description: 'Information about the version of the policy associated with the resource.' },
)

export const AwsAccountIdSchema = t.String({ pattern: '[0-9]+', minLength: 12, maxLength: 12 })

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const RoleAliasArnSchema = t.String({ minLength: 1, maxLength: 2048 })

export const IssuerCertificateSubjectSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1000,
})

export const IssuerIdSchema = t.String({ pattern: '(0x)?[a-fA-F0-9]+', maxLength: 64 })

export const IssuerCertificateSerialNumberSchema = t.String({
  pattern: '[a-fA-F0-9:]+',
  maxLength: 20,
})

export const IssuerCertificateIdentifierSchema = t.Object(
  {
    issuerCertificateSubject: t.Optional(
      t.Intersect([IssuerCertificateSubjectSchema, t.Unknown()]),
    ),
    issuerId: t.Optional(t.Intersect([IssuerIdSchema, t.Unknown()])),
    issuerCertificateSerialNumber: t.Optional(
      t.Intersect([IssuerCertificateSerialNumberSchema, t.Unknown()]),
    ),
  },
  { description: 'The certificate issuer indentifier.' },
)

export const CertificateArnSchema = t.String()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const AuthorizerNameSchema = t.String({
  pattern: '[\\w=,@-]+',
  minLength: 1,
  maxLength: 128,
})

export const AuthorizerArnSchema = t.String({ maxLength: 2048 })

export const CreateAuthorizerResponseSchema = t.Object({
  authorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
  authorizerArn: t.Optional(t.Intersect([AuthorizerArnSchema, t.Unknown()])),
})

export const KeyValueSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 5120 })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'A set of key/value pairs that are used to manage the resource.' },
)

export const BillingGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const BillingGroupArnSchema = t.String()

export const BillingGroupIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const CreateBillingGroupResponseSchema = t.Object({
  billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
  billingGroupArn: t.Optional(t.Intersect([BillingGroupArnSchema, t.Unknown()])),
  billingGroupId: t.Optional(t.Intersect([BillingGroupIdSchema, t.Unknown()])),
})

export const BillingGroupDescriptionSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export const CertificatePemSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 65536,
  description: 'The PEM of a certificate.',
})

export const CreateCertificateFromCsrResponseSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
  },
  { description: 'The output from the CreateCertificateFromCsr operation.' },
)

export const MetricNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const CustomMetricArnSchema = t.String()

export const CreateCustomMetricResponseSchema = t.Object({
  metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  metricArn: t.Optional(t.Intersect([CustomMetricArnSchema, t.Unknown()])),
})

export const DimensionNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const DimensionArnSchema = t.String()

export const CreateDimensionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([DimensionNameSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([DimensionArnSchema, t.Unknown()])),
})

export const DimensionStringValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const DomainConfigurationNameSchema = t.String({
  pattern: '[\\w.-]+',
  minLength: 1,
  maxLength: 128,
})

export const DomainConfigurationArnSchema = t.String()

export const CreateDomainConfigurationResponseSchema = t.Object({
  domainConfigurationName: t.Optional(t.Intersect([DomainConfigurationNameSchema, t.Unknown()])),
  domainConfigurationArn: t.Optional(t.Intersect([DomainConfigurationArnSchema, t.Unknown()])),
})

export const AcmCertificateArnSchema = t.String({
  pattern:
    'arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+',
  minLength: 1,
  maxLength: 2048,
})

export const AllowAuthorizerOverrideSchema = t.Boolean()

export const CertificateValidationExceptionSchema = t.Unknown()

export const ThingGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const ThingGroupArnSchema = t.String()

export const ThingGroupIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const IndexNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const QueryStringSchema = t.String({ minLength: 1 })

export const QueryVersionSchema = t.String()

export const CreateDynamicThingGroupResponseSchema = t.Object({
  thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
  thingGroupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
  thingGroupId: t.Optional(t.Intersect([ThingGroupIdSchema, t.Unknown()])),
  indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
  queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
})

export const ThingGroupDescriptionSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export const AttributeValueSchema = t.String({ pattern: '[a-zA-Z0-9_.,@/:#-]*', maxLength: 800 })

export const AttributesSchema = t.Record(t.String(), AttributeValueSchema)

export const FlagSchema = t.Boolean()

export const AttributePayloadSchema = t.Object(
  {
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    merge: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
  },
  { description: 'The attribute payload.' },
)

export const InvalidQueryExceptionSchema = t.Unknown()

export const FleetMetricNameSchema = t.String({
  pattern: '[a-zA-Z0-9_\\-\\.]+',
  minLength: 1,
  maxLength: 128,
})

export const FleetMetricArnSchema = t.String()

export const CreateFleetMetricResponseSchema = t.Object({
  metricName: t.Optional(t.Intersect([FleetMetricNameSchema, t.Unknown()])),
  metricArn: t.Optional(t.Intersect([FleetMetricArnSchema, t.Unknown()])),
})

export const AggregationTypeNameSchema = t.UnionEnum(['Statistics', 'Percentiles', 'Cardinality'], {
  default: undefined,
})

export const AggregationTypeValueSchema = t.String({
  pattern: '[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 12,
})

export const AggregationTypeValuesSchema = t.Array(AggregationTypeValueSchema)

export const InvalidAggregationExceptionSchema = t.Unknown()

export const IndexNotReadyExceptionSchema = t.Unknown()

export const CreateJobResponseSchema = t.Object({
  jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
  jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
})

export const ExpiresInSecSchema = t.Integer({ minimum: 60, maximum: 3600 })

export const MaxJobExecutionsPerMinSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RolloutRatePerMinuteSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const IncrementFactorSchema = t.Number({ format: 'double', minimum: 1.1, maximum: 5 })

export const NumberOfThingsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RateIncreaseCriteriaSchema = t.Object(
  {
    numberOfNotifiedThings: t.Optional(t.Intersect([NumberOfThingsSchema, t.Unknown()])),
    numberOfSucceededThings: t.Optional(t.Intersect([NumberOfThingsSchema, t.Unknown()])),
  },
  {
    description:
      'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
  },
)

export const ExponentialRolloutRateSchema = t.Object(
  {
    baseRatePerMinute: t.Intersect([RolloutRatePerMinuteSchema, t.Unknown()]),
    incrementFactor: t.Intersect([IncrementFactorSchema, t.Unknown()]),
    rateIncreaseCriteria: t.Intersect([RateIncreaseCriteriaSchema, t.Unknown()]),
  },
  { description: 'Allows you to create an exponential rate of rollout for a job.' },
)

export const JobExecutionFailureTypeSchema = t.UnionEnum(
  ['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'],
  { default: undefined },
)

export const AbortActionSchema = t.Literal('CANCEL')

export const AbortThresholdPercentageSchema = t.Number({ format: 'double', maximum: 100 })

export const MinimumNumberOfExecutedThingsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const AbortCriteriaSchema = t.Object(
  {
    failureType: t.Intersect([JobExecutionFailureTypeSchema, t.Unknown()]),
    action: t.Intersect([AbortActionSchema, t.Unknown()]),
    thresholdPercentage: t.Intersect([AbortThresholdPercentageSchema, t.Unknown()]),
    minNumberOfExecutedThings: t.Intersect([MinimumNumberOfExecutedThingsSchema, t.Unknown()]),
  },
  { description: 'The criteria that determine when and how a job abort takes place.' },
)

export const AbortCriteriaListSchema = t.Array(AbortCriteriaSchema, { minItems: 1 })

export const InProgressTimeoutInMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const RetryableFailureTypeSchema = t.UnionEnum(['FAILED', 'TIMED_OUT', 'ALL'], {
  default: undefined,
})

export const NumberOfRetriesSchema = t.Integer({ minimum: 0, maximum: 10 })

export const RetryCriteriaSchema = t.Object(
  {
    failureType: t.Intersect([RetryableFailureTypeSchema, t.Unknown()]),
    numberOfRetries: t.Intersect([NumberOfRetriesSchema, t.Unknown()]),
  },
  {
    description:
      'The criteria that determines how many retries are allowed for each failure type for a job.',
  },
)

export const RetryCriteriaListSchema = t.Array(RetryCriteriaSchema, { minItems: 1, maxItems: 2 })

export const ParameterValueSchema = t.String({
  pattern: '[^\\p{C}]+',
  minLength: 1,
  maxLength: 512,
})

export const StringDateTimeSchema = t.String({ minLength: 1, maxLength: 64 })

export const JobEndBehaviorSchema = t.UnionEnum(['STOP_ROLLOUT', 'CANCEL', 'FORCE_CANCEL'], {
  default: undefined,
})

export const CronExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const DurationInMinutesSchema = t.Integer({ minimum: 30, maximum: 1430 })

export const MaintenanceWindowSchema = t.Object(
  {
    startTime: t.Intersect([CronExpressionSchema, t.Unknown()]),
    durationInMinutes: t.Intersect([DurationInMinutesSchema, t.Unknown()]),
  },
  {
    description:
      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
  },
)

export const MaintenanceWindowsSchema = t.Array(MaintenanceWindowSchema)

export const JobTemplateArnSchema = t.String({
  pattern: '^arn:[!-~]+$',
  minLength: 1,
  maxLength: 1600,
})

export const JobTemplateIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const CreateJobTemplateResponseSchema = t.Object({
  jobTemplateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
  jobTemplateId: t.Optional(t.Intersect([JobTemplateIdSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const PublicKeySchema = t.String({ minLength: 1 })

export const PrivateKeySchema = t.String({ minLength: 1 })

export const KeyPairSchema = t.Object(
  {
    PublicKey: t.Optional(t.Intersect([PublicKeySchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([PrivateKeySchema, t.Unknown()])),
  },
  { description: 'Describes a key pair.' },
)

export const CreateKeysAndCertificateResponseSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
    keyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
  },
  { description: 'The output of the CreateKeysAndCertificate operation.' },
)

export const MitigationActionArnSchema = t.String()

export const MitigationActionIdSchema = t.String()

export const CreateMitigationActionResponseSchema = t.Object({
  actionArn: t.Optional(t.Intersect([MitigationActionArnSchema, t.Unknown()])),
  actionId: t.Optional(t.Intersect([MitigationActionIdSchema, t.Unknown()])),
})

export const DeviceCertificateUpdateActionSchema = t.Literal('DEACTIVATE')

export const UpdateDeviceCertificateParamsSchema = t.Object(
  { action: t.Intersect([DeviceCertificateUpdateActionSchema, t.Unknown()]) },
  {
    description:
      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
  },
)

export const CACertificateUpdateActionSchema = t.Literal('DEACTIVATE')

export const UpdateCACertificateParamsSchema = t.Object(
  { action: t.Intersect([CACertificateUpdateActionSchema, t.Unknown()]) },
  {
    description:
      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
  },
)

export const ThingGroupNamesSchema = t.Array(ThingGroupNameSchema, { minItems: 1, maxItems: 10 })

export const NullableBooleanSchema = t.Boolean()

export const AddThingsToThingGroupParamsSchema = t.Object(
  {
    thingGroupNames: t.Intersect([ThingGroupNamesSchema, t.Unknown()]),
    overrideDynamicGroups: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Parameters used when defining a mitigation action that move a set of things to a thing group.',
  },
)

export const PolicyTemplateNameSchema = t.Literal('BLANK_POLICY')

export const ReplaceDefaultPolicyVersionParamsSchema = t.Object(
  { templateName: t.Intersect([PolicyTemplateNameSchema, t.Unknown()]) },
  {
    description:
      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
  },
)

export const LogLevelSchema = t.UnionEnum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'], {
  default: undefined,
})

export const EnableIoTLoggingParamsSchema = t.Object(
  {
    roleArnForLogging: t.Intersect([RoleArnSchema, t.Unknown()]),
    logLevel: t.Intersect([LogLevelSchema, t.Unknown()]),
  },
  {
    description:
      'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
  },
)

export const SnsTopicArnSchema = t.String({ maxLength: 350 })

export const PublishFindingToSnsParamsSchema = t.Object(
  { topicArn: t.Intersect([SnsTopicArnSchema, t.Unknown()]) },
  {
    description:
      'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
  },
)

export const OTAUpdateIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export const AwsIotJobIdSchema = t.String()

export const OTAUpdateArnSchema = t.String()

export const AwsIotJobArnSchema = t.String()

export const OTAUpdateStatusSchema = t.UnionEnum(
  [
    'CREATE_PENDING',
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
  ],
  { default: undefined },
)

export const CreateOTAUpdateResponseSchema = t.Object({
  otaUpdateId: t.Optional(t.Intersect([OTAUpdateIdSchema, t.Unknown()])),
  awsIotJobId: t.Optional(t.Intersect([AwsIotJobIdSchema, t.Unknown()])),
  otaUpdateArn: t.Optional(t.Intersect([OTAUpdateArnSchema, t.Unknown()])),
  awsIotJobArn: t.Optional(t.Intersect([AwsIotJobArnSchema, t.Unknown()])),
  otaUpdateStatus: t.Optional(t.Intersect([OTAUpdateStatusSchema, t.Unknown()])),
})

export const TargetSchema = t.String()

export const ProtocolSchema = t.UnionEnum(['MQTT', 'HTTP'], { default: undefined })

export const MaximumPerMinuteSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const AwsJobRolloutRatePerMinuteSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const AwsJobRolloutIncrementFactorSchema = t.Number({ format: 'double' })

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const AwsJobRateIncreaseCriteriaSchema = t.Object(
  {
    numberOfNotifiedThings: t.Optional(
      t.Intersect([AwsJobRateIncreaseCriteriaNumberOfThingsSchema, t.Unknown()]),
    ),
    numberOfSucceededThings: t.Optional(
      t.Intersect([AwsJobRateIncreaseCriteriaNumberOfThingsSchema, t.Unknown()]),
    ),
  },
  { description: 'The criteria to initiate the increase in rate of rollout for a job.' },
)

export const AwsJobExponentialRolloutRateSchema = t.Object(
  {
    baseRatePerMinute: t.Intersect([AwsJobRolloutRatePerMinuteSchema, t.Unknown()]),
    incrementFactor: t.Intersect([AwsJobRolloutIncrementFactorSchema, t.Unknown()]),
    rateIncreaseCriteria: t.Intersect([AwsJobRateIncreaseCriteriaSchema, t.Unknown()]),
  },
  {
    description:
      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
  },
)

export const ExpiresInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const AwsJobAbortCriteriaFailureTypeSchema = t.UnionEnum(
  ['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'],
  { default: undefined },
)

export const AwsJobAbortCriteriaAbortActionSchema = t.Literal('CANCEL')

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = t.Number({
  format: 'double',
  maximum: 100,
})

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const AwsJobAbortCriteriaSchema = t.Object(
  {
    failureType: t.Intersect([AwsJobAbortCriteriaFailureTypeSchema, t.Unknown()]),
    action: t.Intersect([AwsJobAbortCriteriaAbortActionSchema, t.Unknown()]),
    thresholdPercentage: t.Intersect([
      AwsJobAbortCriteriaAbortThresholdPercentageSchema,
      t.Unknown(),
    ]),
    minNumberOfExecutedThings: t.Intersect([
      AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema,
      t.Unknown(),
    ]),
  },
  { description: 'The criteria that determine when and how a job abort takes place.' },
)

export const AwsJobAbortCriteriaListSchema = t.Array(AwsJobAbortCriteriaSchema, { minItems: 1 })

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = t.Integer({
  maximum: 9007199254740991,
})

export const FileNameSchema = t.String()

export const FileTypeSchema = t.Integer({ minimum: 0, maximum: 255 })

export const OTAUpdateFileVersionSchema = t.String()

export const StreamIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 })

export const FileIdSchema = t.Integer({ minimum: 0, maximum: 255 })

export const StreamSchema = t.Object(
  {
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    fileId: t.Optional(t.Intersect([FileIdSchema, t.Unknown()])),
  },
  { description: 'Describes a group of files that can be streamed.' },
)

export const S3BucketSchema = t.String({ minLength: 1 })

export const S3KeySchema = t.String({ minLength: 1 })

export const S3VersionSchema = t.String()

export const S3LocationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    version: t.Optional(t.Intersect([S3VersionSchema, t.Unknown()])),
  },
  { description: 'The S3 location.' },
)

export const FileLocationSchema = t.Object(
  {
    stream: t.Optional(t.Intersect([StreamSchema, t.Unknown()])),
    s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { description: 'The location of the OTA update.' },
)

export const SigningJobIdSchema = t.String()

export const PlatformSchema = t.String()

export const CertificatePathOnDeviceSchema = t.String()

export const SigningProfileParameterSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    certificatePathOnDevice: t.Optional(t.Intersect([CertificatePathOnDeviceSchema, t.Unknown()])),
  },
  { description: 'Describes the code-signing profile.' },
)

export const SigningProfileNameSchema = t.String()

export const PrefixSchema = t.String()

export const S3DestinationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
  },
  { description: 'Describes the location of updated firmware in S3.' },
)

export const DestinationSchema = t.Object(
  { s3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
  { description: 'Describes the location of the updated firmware.' },
)

export const StartSigningJobParameterSchema = t.Object(
  {
    signingProfileParameter: t.Optional(t.Intersect([SigningProfileParameterSchema, t.Unknown()])),
    signingProfileName: t.Optional(t.Intersect([SigningProfileNameSchema, t.Unknown()])),
    destination: t.Optional(t.Intersect([DestinationSchema, t.Unknown()])),
  },
  { description: 'Information required to start a signing job.' },
)

export const SignatureSchema = t.String()

export const CodeSigningSignatureSchema = t.Object(
  { inlineDocument: t.Optional(t.Intersect([SignatureSchema, t.Unknown()])) },
  { description: 'Describes the signature for a file.' },
)

export const CertificateNameSchema = t.String()

export const InlineDocumentSchema = t.String()

export const CodeSigningCertificateChainSchema = t.Object(
  {
    certificateName: t.Optional(t.Intersect([CertificateNameSchema, t.Unknown()])),
    inlineDocument: t.Optional(t.Intersect([InlineDocumentSchema, t.Unknown()])),
  },
  { description: 'Describes the certificate chain being used when code signing a file.' },
)

export const HashAlgorithmSchema = t.String()

export const SignatureAlgorithmSchema = t.String()

export const CustomCodeSigningSchema = t.Object(
  {
    signature: t.Optional(t.Intersect([CodeSigningSignatureSchema, t.Unknown()])),
    certificateChain: t.Optional(t.Intersect([CodeSigningCertificateChainSchema, t.Unknown()])),
    hashAlgorithm: t.Optional(t.Intersect([HashAlgorithmSchema, t.Unknown()])),
    signatureAlgorithm: t.Optional(t.Intersect([SignatureAlgorithmSchema, t.Unknown()])),
  },
  { description: 'Describes a custom method used to code sign a file.' },
)

export const CodeSigningSchema = t.Object(
  {
    awsSignerJobId: t.Optional(t.Intersect([SigningJobIdSchema, t.Unknown()])),
    startSigningJobParameter: t.Optional(
      t.Intersect([StartSigningJobParameterSchema, t.Unknown()]),
    ),
    customCodeSigning: t.Optional(t.Intersect([CustomCodeSigningSchema, t.Unknown()])),
  },
  { description: 'Describes the method to use when code signing a file.' },
)

export const ValueSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 4096 })

export const AttributesMapSchema = t.Record(t.String(), ValueSchema)

export const OTAUpdateFileSchema = t.Object(
  {
    fileName: t.Optional(t.Intersect([FileNameSchema, t.Unknown()])),
    fileType: t.Optional(t.Intersect([FileTypeSchema, t.Unknown()])),
    fileVersion: t.Optional(t.Intersect([OTAUpdateFileVersionSchema, t.Unknown()])),
    fileLocation: t.Optional(t.Intersect([FileLocationSchema, t.Unknown()])),
    codeSigning: t.Optional(t.Intersect([CodeSigningSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesMapSchema, t.Unknown()])),
  },
  { description: 'Describes a file to be associated with an OTA update.' },
)

export const PolicyArnSchema = t.String()

export const PolicyDocumentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 404600,
})

export const CreatePolicyResponseSchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    policyVersionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
  },
  { description: 'The output from the CreatePolicy operation.' },
)

export const MalformedPolicyExceptionSchema = t.Unknown()

export const IsDefaultVersionSchema = t.Boolean()

export const CreatePolicyVersionResponseSchema = t.Object(
  {
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    policyVersionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
    isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
  },
  { description: 'The output of the CreatePolicyVersion operation.' },
)

export const VersionsLimitExceededExceptionSchema = t.Unknown()

export const DateTypeSchema = t.Date()

export const CreateProvisioningClaimResponseSchema = t.Object({
  certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
  certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
  keyPair: t.Optional(t.Intersect([KeyPairSchema, t.Unknown()])),
  expiration: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
})

export const TemplateArnSchema = t.String()

export const TemplateNameSchema = t.String({
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 36,
})

export const TemplateVersionIdSchema = t.Integer({ maximum: 9007199254740991 })

export const CreateProvisioningTemplateResponseSchema = t.Object({
  templateArn: t.Optional(t.Intersect([TemplateArnSchema, t.Unknown()])),
  templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  defaultVersionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
})

export const PayloadVersionSchema = t.String({ pattern: '^[0-9-]+$', minLength: 10, maxLength: 32 })

export const CreateProvisioningTemplateVersionResponseSchema = t.Object({
  templateArn: t.Optional(t.Intersect([TemplateArnSchema, t.Unknown()])),
  templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  versionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
  isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
})

export const RoleAliasSchema = t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 })

export const CreateRoleAliasResponseSchema = t.Object({
  roleAlias: t.Optional(t.Intersect([RoleAliasSchema, t.Unknown()])),
  roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
})

export const ScheduledAuditArnSchema = t.String()

export const CreateScheduledAuditResponseSchema = t.Object({
  scheduledAuditArn: t.Optional(t.Intersect([ScheduledAuditArnSchema, t.Unknown()])),
})

export const AuditCheckNameSchema = t.String({
  description:
    'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
})

export const SecurityProfileNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const SecurityProfileArnSchema = t.String()

export const CreateSecurityProfileResponseSchema = t.Object({
  securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
  securityProfileArn: t.Optional(t.Intersect([SecurityProfileArnSchema, t.Unknown()])),
})

export const BehaviorNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const BehaviorMetricSchema = t.String()

export const DimensionValueOperatorSchema = t.UnionEnum(['IN', 'NOT_IN'], { default: undefined })

export const MetricDimensionSchema = t.Object(
  {
    dimensionName: t.Intersect([DimensionNameSchema, t.Unknown()]),
    operator: t.Optional(t.Intersect([DimensionValueOperatorSchema, t.Unknown()])),
  },
  { description: 'The dimension of a metric.' },
)

export const ComparisonOperatorSchema = t.UnionEnum(
  [
    'less-than',
    'less-than-equals',
    'greater-than',
    'greater-than-equals',
    'in-cidr-set',
    'not-in-cidr-set',
    'in-port-set',
    'not-in-port-set',
    'in-set',
    'not-in-set',
  ],
  { default: undefined },
)

export const UnsignedLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CidrSchema = t.String({ pattern: '[a-fA-F0-9:\\.\\/]+', minLength: 2, maxLength: 43 })

export const CidrsSchema = t.Array(CidrSchema)

export const PortSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const PortsSchema = t.Array(PortSchema)

export const NumberSchema = t.Number({ format: 'double' })

export const NumberListSchema = t.Array(NumberSchema)

export const StringValueSchema = t.String()

export const StringListSchema = t.Array(StringValueSchema)

export const MetricValueSchema = t.Object(
  {
    count: t.Optional(t.Intersect([UnsignedLongSchema, t.Unknown()])),
    cidrs: t.Optional(t.Intersect([CidrsSchema, t.Unknown()])),
    ports: t.Optional(t.Intersect([PortsSchema, t.Unknown()])),
    number: t.Optional(t.Intersect([NumberSchema, t.Unknown()])),
    numbers: t.Optional(t.Intersect([NumberListSchema, t.Unknown()])),
    strings: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'The value to be compared with the <code>metric</code>.' },
)

export const DurationSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const ConsecutiveDatapointsToAlarmSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ConsecutiveDatapointsToClearSchema = t.Integer({ minimum: 1, maximum: 10 })

export const EvaluationStatisticSchema = t.String({
  pattern: '(p0|p0\\.1|p0\\.01|p1|p10|p50|p90|p99|p99\\.9|p99\\.99|p100)',
})

export const StatisticalThresholdSchema = t.Object(
  { statistic: t.Optional(t.Intersect([EvaluationStatisticSchema, t.Unknown()])) },
  {
    description:
      'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
  },
)

export const ConfidenceLevelSchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], { default: undefined })

export const MachineLearningDetectionConfigSchema = t.Object(
  { confidenceLevel: t.Intersect([ConfidenceLevelSchema, t.Unknown()]) },
  { description: ' The configuration of an ML Detect Security Profile. ' },
)

export const BehaviorCriteriaSchema = t.Object(
  {
    comparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    durationSeconds: t.Optional(t.Intersect([DurationSecondsSchema, t.Unknown()])),
    consecutiveDatapointsToAlarm: t.Optional(
      t.Intersect([ConsecutiveDatapointsToAlarmSchema, t.Unknown()]),
    ),
    consecutiveDatapointsToClear: t.Optional(
      t.Intersect([ConsecutiveDatapointsToClearSchema, t.Unknown()]),
    ),
    statisticalThreshold: t.Optional(t.Intersect([StatisticalThresholdSchema, t.Unknown()])),
    mlDetectionConfig: t.Optional(t.Intersect([MachineLearningDetectionConfigSchema, t.Unknown()])),
  },
  { description: 'The criteria by which the behavior is determined to be normal.' },
)

export const SuppressAlertsSchema = t.Boolean()

export const BehaviorSchema = t.Object(
  {
    name: t.Intersect([BehaviorNameSchema, t.Unknown()]),
    metric: t.Optional(t.Intersect([BehaviorMetricSchema, t.Unknown()])),
    metricDimension: t.Optional(t.Intersect([MetricDimensionSchema, t.Unknown()])),
    criteria: t.Optional(t.Intersect([BehaviorCriteriaSchema, t.Unknown()])),
    suppressAlerts: t.Optional(t.Intersect([SuppressAlertsSchema, t.Unknown()])),
  },
  { description: 'A Device Defender security profile behavior.' },
)

export const AlertTargetArnSchema = t.String()

export const AlertTargetSchema = t.Object(
  {
    alertTargetArn: t.Intersect([AlertTargetArnSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { description: 'A structure containing the alert target ARN and the role ARN.' },
)

export const MetricToRetainSchema = t.Object(
  {
    metric: t.Intersect([BehaviorMetricSchema, t.Unknown()]),
    metricDimension: t.Optional(t.Intersect([MetricDimensionSchema, t.Unknown()])),
  },
  { description: 'The metric you want to retain. Dimensions are optional.' },
)

export const StreamArnSchema = t.String()

export const StreamDescriptionSchema = t.String({ pattern: '[^\\p{C}]+', maxLength: 2028 })

export const StreamVersionSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const CreateStreamResponseSchema = t.Object({
  streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
  streamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
  streamVersion: t.Optional(t.Intersect([StreamVersionSchema, t.Unknown()])),
})

export const StreamFileSchema = t.Object(
  {
    fileId: t.Optional(t.Intersect([FileIdSchema, t.Unknown()])),
    s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { description: 'Represents a file to stream.' },
)

export const ThingNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const ThingArnSchema = t.String()

export const ThingIdSchema = t.String()

export const CreateThingResponseSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    thingId: t.Optional(t.Intersect([ThingIdSchema, t.Unknown()])),
  },
  { description: 'The output of the CreateThing operation.' },
)

export const CreateThingGroupResponseSchema = t.Object({
  thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
  thingGroupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
  thingGroupId: t.Optional(t.Intersect([ThingGroupIdSchema, t.Unknown()])),
})

export const ThingTypeNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const ThingTypeArnSchema = t.String()

export const ThingTypeIdSchema = t.String()

export const CreateThingTypeResponseSchema = t.Object(
  {
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    thingTypeArn: t.Optional(t.Intersect([ThingTypeArnSchema, t.Unknown()])),
    thingTypeId: t.Optional(t.Intersect([ThingTypeIdSchema, t.Unknown()])),
  },
  { description: 'The output of the CreateThingType operation.' },
)

export const ThingTypeDescriptionSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export const AttributeNameSchema = t.String({ pattern: '[a-zA-Z0-9_.,@/:#-]+', maxLength: 128 })

export const SearchableAttributesSchema = t.Array(AttributeNameSchema)

export const SQLSchema = t.String()

export const DescriptionSchema = t.String()

export const TableNameSchema = t.String()

export const AwsArnSchema = t.String()

export const DynamoOperationSchema = t.String()

export const HashKeyFieldSchema = t.String()

export const HashKeyValueSchema = t.String()

export const DynamoKeyTypeSchema = t.UnionEnum(['STRING', 'NUMBER'], { default: undefined })

export const RangeKeyFieldSchema = t.String()

export const RangeKeyValueSchema = t.String()

export const PayloadFieldSchema = t.String()

export const DynamoDBActionSchema = t.Object(
  {
    tableName: t.Intersect([TableNameSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    operation: t.Optional(t.Intersect([DynamoOperationSchema, t.Unknown()])),
    hashKeyField: t.Intersect([HashKeyFieldSchema, t.Unknown()]),
    hashKeyValue: t.Intersect([HashKeyValueSchema, t.Unknown()]),
    hashKeyType: t.Optional(t.Intersect([DynamoKeyTypeSchema, t.Unknown()])),
    rangeKeyField: t.Optional(t.Intersect([RangeKeyFieldSchema, t.Unknown()])),
    rangeKeyValue: t.Optional(t.Intersect([RangeKeyValueSchema, t.Unknown()])),
    rangeKeyType: t.Optional(t.Intersect([DynamoKeyTypeSchema, t.Unknown()])),
    payloadField: t.Optional(t.Intersect([PayloadFieldSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
  },
)

export const PutItemInputSchema = t.Object(
  { tableName: t.Intersect([TableNameSchema, t.Unknown()]) },
  {
    description:
      'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
  },
)

export const DynamoDBv2ActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    putItem: t.Intersect([PutItemInputSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
  },
)

export const FunctionArnSchema = t.String()

export const LambdaActionSchema = t.Object(
  { functionArn: t.Intersect([FunctionArnSchema, t.Unknown()]) },
  { description: 'Describes an action to invoke a Lambda function.' },
)

export const MessageFormatSchema = t.UnionEnum(['RAW', 'JSON'], { default: undefined })

export const SnsActionSchema = t.Object(
  {
    targetArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    messageFormat: t.Optional(t.Intersect([MessageFormatSchema, t.Unknown()])),
  },
  { description: 'Describes an action to publish to an Amazon SNS topic.' },
)

export const QueueUrlSchema = t.String()

export const UseBase64Schema = t.Boolean()

export const SqsActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    queueUrl: t.Intersect([QueueUrlSchema, t.Unknown()]),
    useBase64: t.Optional(t.Intersect([UseBase64Schema, t.Unknown()])),
  },
  { description: 'Describes an action to publish data to an Amazon SQS queue.' },
)

export const StreamNameSchema = t.String()

export const PartitionKeySchema = t.String()

export const KinesisActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    streamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    partitionKey: t.Optional(t.Intersect([PartitionKeySchema, t.Unknown()])),
  },
  { description: 'Describes an action to write data to an Amazon Kinesis stream.' },
)

export const TopicPatternSchema = t.String()

export const QosSchema = t.Integer({ minimum: 0, maximum: 1 })

export const PayloadFormatIndicatorSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ContentTypeSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ResponseTopicSchema = t.String({ minLength: 0, maxLength: 1024 })

export const CorrelationDataSchema = t.String({ minLength: 0, maxLength: 1024 })

export const MessageExpirySchema = t.String({ minLength: 0, maxLength: 1024 })

export const UserPropertyKeySchema = t.String({ minLength: 0, maxLength: 1024 })

export const UserPropertyValueSchema = t.String({ minLength: 0, maxLength: 1024 })

export const UserPropertySchema = t.Object(
  {
    key: t.Intersect([UserPropertyKeySchema, t.Unknown()]),
    value: t.Intersect([UserPropertyValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
  },
)

export const UserPropertiesSchema = t.Array(UserPropertySchema, { minItems: 1, maxItems: 100 })

export const MqttHeadersSchema = t.Object(
  {
    payloadFormatIndicator: t.Optional(t.Intersect([PayloadFormatIndicatorSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    responseTopic: t.Optional(t.Intersect([ResponseTopicSchema, t.Unknown()])),
    correlationData: t.Optional(t.Intersect([CorrelationDataSchema, t.Unknown()])),
    messageExpiry: t.Optional(t.Intersect([MessageExpirySchema, t.Unknown()])),
    userProperties: t.Optional(t.Intersect([UserPropertiesSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
  },
)

export const RepublishActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    topic: t.Intersect([TopicPatternSchema, t.Unknown()]),
    qos: t.Optional(t.Intersect([QosSchema, t.Unknown()])),
    headers: t.Optional(t.Intersect([MqttHeadersSchema, t.Unknown()])),
  },
  { description: 'Describes an action to republish to another topic.' },
)

export const BucketNameSchema = t.String()

export const KeySchema = t.String()

export const CannedAccessControlListSchema = t.UnionEnum(
  [
    'private',
    'public-read',
    'public-read-write',
    'aws-exec-read',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
    'log-delivery-write',
  ],
  { default: undefined },
)

export const S3ActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    bucketName: t.Intersect([BucketNameSchema, t.Unknown()]),
    key: t.Intersect([KeySchema, t.Unknown()]),
    cannedAcl: t.Optional(t.Intersect([CannedAccessControlListSchema, t.Unknown()])),
  },
  { description: 'Describes an action to write data to an Amazon S3 bucket.' },
)

export const DeliveryStreamNameSchema = t.String()

export const FirehoseSeparatorSchema = t.String({ pattern: '([\\n\\t])|(\\r\\n)|(,)' })

export const BatchModeSchema = t.Boolean()

export const FirehoseActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    deliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    separator: t.Optional(t.Intersect([FirehoseSeparatorSchema, t.Unknown()])),
    batchMode: t.Optional(t.Intersect([BatchModeSchema, t.Unknown()])),
  },
  { description: 'Describes an action that writes data to an Amazon Kinesis Firehose stream.' },
)

export const StringSchema = t.String()

export const CloudwatchMetricActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    metricNamespace: t.Intersect([StringSchema, t.Unknown()]),
    metricName: t.Intersect([StringSchema, t.Unknown()]),
    metricValue: t.Intersect([StringSchema, t.Unknown()]),
    metricUnit: t.Intersect([StringSchema, t.Unknown()]),
    metricTimestamp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an action that captures a CloudWatch metric.' },
)

export const AlarmNameSchema = t.String()

export const StateReasonSchema = t.String()

export const StateValueSchema = t.String()

export const CloudwatchAlarmActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    alarmName: t.Intersect([AlarmNameSchema, t.Unknown()]),
    stateReason: t.Intersect([StateReasonSchema, t.Unknown()]),
    stateValue: t.Intersect([StateValueSchema, t.Unknown()]),
  },
  { description: 'Describes an action that updates a CloudWatch alarm.' },
)

export const LogGroupNameSchema = t.String()

export const CloudwatchLogsActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    logGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
    batchMode: t.Optional(t.Intersect([BatchModeSchema, t.Unknown()])),
  },
  { description: 'Describes an action that sends data to CloudWatch Logs.' },
)

export const ElasticsearchEndpointSchema = t.String({ pattern: 'https?://.*' })

export const ElasticsearchIndexSchema = t.String()

export const ElasticsearchTypeSchema = t.String()

export const ElasticsearchIdSchema = t.String()

export const ElasticsearchActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    endpoint: t.Intersect([ElasticsearchEndpointSchema, t.Unknown()]),
    index: t.Intersect([ElasticsearchIndexSchema, t.Unknown()]),
    type: t.Intersect([ElasticsearchTypeSchema, t.Unknown()]),
    id: t.Intersect([ElasticsearchIdSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
  },
)

export const SalesforceTokenSchema = t.String({ minLength: 40 })

export const SalesforceEndpointSchema = t.String({
  pattern:
    'https://ingestion-[a-zA-Z0-9]{1,12}\\.[a-zA-Z0-9]+\\.((sfdc-matrix\\.net)|(sfdcnow\\.com))/streams/\\w{1,20}/\\w{1,20}/event',
  maxLength: 2000,
})

export const SalesforceActionSchema = t.Object(
  {
    token: t.Intersect([SalesforceTokenSchema, t.Unknown()]),
    url: t.Intersect([SalesforceEndpointSchema, t.Unknown()]),
  },
  { description: 'Describes an action to write a message to a Salesforce IoT Cloud Input Stream.' },
)

export const ChannelNameSchema = t.String()

export const IotAnalyticsActionSchema = t.Object(
  {
    channelArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
    channelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    batchMode: t.Optional(t.Intersect([BatchModeSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
  },
  { description: 'Sends message data to an IoT Analytics channel.' },
)

export const InputNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const MessageIdSchema = t.String({ maxLength: 128 })

export const IotEventsActionSchema = t.Object(
  {
    inputName: t.Intersect([InputNameSchema, t.Unknown()]),
    messageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    batchMode: t.Optional(t.Intersect([BatchModeSchema, t.Unknown()])),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
  },
  { description: 'Sends an input to an IoT Events detector.' },
)

export const AssetPropertyEntryIdSchema = t.String()

export const AssetIdSchema = t.String()

export const AssetPropertyIdSchema = t.String()

export const AssetPropertyAliasSchema = t.String({ minLength: 1 })

export const AssetPropertyStringValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const AssetPropertyIntegerValueSchema = t.String()

export const AssetPropertyDoubleValueSchema = t.String()

export const AssetPropertyBooleanValueSchema = t.String()

export const AssetPropertyVariantSchema = t.Object(
  {
    stringValue: t.Optional(t.Intersect([AssetPropertyStringValueSchema, t.Unknown()])),
    integerValue: t.Optional(t.Intersect([AssetPropertyIntegerValueSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([AssetPropertyDoubleValueSchema, t.Unknown()])),
    booleanValue: t.Optional(t.Intersect([AssetPropertyBooleanValueSchema, t.Unknown()])),
  },
  { description: 'Contains an asset property value (of a single type).' },
)

export const AssetPropertyTimeInSecondsSchema = t.String()

export const AssetPropertyOffsetInNanosSchema = t.String()

export const AssetPropertyTimestampSchema = t.Object(
  {
    timeInSeconds: t.Intersect([AssetPropertyTimeInSecondsSchema, t.Unknown()]),
    offsetInNanos: t.Optional(t.Intersect([AssetPropertyOffsetInNanosSchema, t.Unknown()])),
  },
  { description: 'An asset property timestamp entry containing the following information.' },
)

export const AssetPropertyQualitySchema = t.String()

export const AssetPropertyValueSchema = t.Object(
  {
    value: t.Intersect([AssetPropertyVariantSchema, t.Unknown()]),
    timestamp: t.Intersect([AssetPropertyTimestampSchema, t.Unknown()]),
    quality: t.Optional(t.Intersect([AssetPropertyQualitySchema, t.Unknown()])),
  },
  { description: 'An asset property value entry containing the following information.' },
)

export const AssetPropertyValueListSchema = t.Array(AssetPropertyValueSchema, { minItems: 1 })

export const PutAssetPropertyValueEntrySchema = t.Object(
  {
    entryId: t.Optional(t.Intersect([AssetPropertyEntryIdSchema, t.Unknown()])),
    assetId: t.Optional(t.Intersect([AssetIdSchema, t.Unknown()])),
    propertyId: t.Optional(t.Intersect([AssetPropertyIdSchema, t.Unknown()])),
    propertyAlias: t.Optional(t.Intersect([AssetPropertyAliasSchema, t.Unknown()])),
    propertyValues: t.Intersect([AssetPropertyValueListSchema, t.Unknown()]),
  },
  { description: 'An asset property value entry containing the following information.' },
)

export const PutAssetPropertyValueEntryListSchema = t.Array(PutAssetPropertyValueEntrySchema, {
  minItems: 1,
})

export const IotSiteWiseActionSchema = t.Object(
  {
    putAssetPropertyValueEntries: t.Intersect([PutAssetPropertyValueEntryListSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
  },
  {
    description:
      'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
  },
)

export const ExecutionNamePrefixSchema = t.String()

export const StateMachineNameSchema = t.String()

export const StepFunctionsActionSchema = t.Object(
  {
    executionNamePrefix: t.Optional(t.Intersect([ExecutionNamePrefixSchema, t.Unknown()])),
    stateMachineName: t.Intersect([StateMachineNameSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
  },
  { description: 'Starts execution of a Step Functions state machine.' },
)

export const TimestreamDatabaseNameSchema = t.String()

export const TimestreamTableNameSchema = t.String()

export const TimestreamDimensionNameSchema = t.String()

export const TimestreamDimensionValueSchema = t.String()

export const TimestreamDimensionSchema = t.Object(
  {
    name: t.Intersect([TimestreamDimensionNameSchema, t.Unknown()]),
    value: t.Intersect([TimestreamDimensionValueSchema, t.Unknown()]),
  },
  {
    description: 'Metadata attributes of the time series that are written in each measure record.',
  },
)

export const TimestreamDimensionListSchema = t.Array(TimestreamDimensionSchema, {
  minItems: 1,
  maxItems: 128,
})

export const TimestreamTimestampValueSchema = t.String()

export const TimestreamTimestampUnitSchema = t.String()

export const TimestreamTimestampSchema = t.Object(
  {
    value: t.Intersect([TimestreamTimestampValueSchema, t.Unknown()]),
    unit: t.Intersect([TimestreamTimestampUnitSchema, t.Unknown()]),
  },
  {
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  },
)

export const TimestreamActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    databaseName: t.Intersect([TimestreamDatabaseNameSchema, t.Unknown()]),
    tableName: t.Intersect([TimestreamTableNameSchema, t.Unknown()]),
    dimensions: t.Intersect([TimestreamDimensionListSchema, t.Unknown()]),
    timestamp: t.Optional(t.Intersect([TimestreamTimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
  },
)

export const UrlSchema = t.String({ maxLength: 2000 })

export const HeaderKeySchema = t.String({ minLength: 1, maxLength: 256 })

export const HeaderValueSchema = t.String()

export const HttpActionHeaderSchema = t.Object(
  {
    key: t.Intersect([HeaderKeySchema, t.Unknown()]),
    value: t.Intersect([HeaderValueSchema, t.Unknown()]),
  },
  { description: 'The HTTP action header.' },
)

export const HeaderListSchema = t.Array(HttpActionHeaderSchema, { minItems: 0, maxItems: 100 })

export const SigningRegionSchema = t.String()

export const ServiceNameSchema = t.String()

export const SigV4AuthorizationSchema = t.Object(
  {
    signingRegion: t.Intersect([SigningRegionSchema, t.Unknown()]),
    serviceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
  },
  {
    description:
      'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
  },
)

export const HttpAuthorizationSchema = t.Object(
  { sigv4: t.Optional(t.Intersect([SigV4AuthorizationSchema, t.Unknown()])) },
  { description: 'The authorization method used to send messages.' },
)

export const HttpActionSchema = t.Object(
  {
    url: t.Intersect([UrlSchema, t.Unknown()]),
    confirmationUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    headers: t.Optional(t.Intersect([HeaderListSchema, t.Unknown()])),
    auth: t.Optional(t.Intersect([HttpAuthorizationSchema, t.Unknown()])),
  },
  { description: 'Send data to an HTTPS endpoint.' },
)

export const ClientPropertiesSchema = t.Record(t.String(), StringSchema)

export const KafkaActionSchema = t.Object(
  {
    destinationArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    topic: t.Intersect([StringSchema, t.Unknown()]),
    key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    partition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clientProperties: t.Intersect([ClientPropertiesSchema, t.Unknown()]),
  },
  {
    description:
      'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
  },
)

export const OpenSearchActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    endpoint: t.Intersect([ElasticsearchEndpointSchema, t.Unknown()]),
    index: t.Intersect([ElasticsearchIndexSchema, t.Unknown()]),
    type: t.Intersect([ElasticsearchTypeSchema, t.Unknown()]),
    id: t.Intersect([ElasticsearchIdSchema, t.Unknown()]),
  },
  { description: 'Describes an action that writes data to an Amazon OpenSearch Service domain.' },
)

export const LocationTimestampSchema = t.Object(
  {
    value: t.Intersect([StringSchema, t.Unknown()]),
    unit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  },
)

export const LocationActionSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    trackerName: t.Intersect([StringSchema, t.Unknown()]),
    deviceId: t.Intersect([StringSchema, t.Unknown()]),
    timestamp: t.Optional(t.Intersect([LocationTimestampSchema, t.Unknown()])),
    latitude: t.Intersect([StringSchema, t.Unknown()]),
    longitude: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
  },
)

export const ActionSchema = t.Object(
  {
    dynamoDB: t.Optional(t.Intersect([DynamoDBActionSchema, t.Unknown()])),
    dynamoDBv2: t.Optional(t.Intersect([DynamoDBv2ActionSchema, t.Unknown()])),
    lambda: t.Optional(t.Intersect([LambdaActionSchema, t.Unknown()])),
    sns: t.Optional(t.Intersect([SnsActionSchema, t.Unknown()])),
    sqs: t.Optional(t.Intersect([SqsActionSchema, t.Unknown()])),
    kinesis: t.Optional(t.Intersect([KinesisActionSchema, t.Unknown()])),
    republish: t.Optional(t.Intersect([RepublishActionSchema, t.Unknown()])),
    s3: t.Optional(t.Intersect([S3ActionSchema, t.Unknown()])),
    firehose: t.Optional(t.Intersect([FirehoseActionSchema, t.Unknown()])),
    cloudwatchMetric: t.Optional(t.Intersect([CloudwatchMetricActionSchema, t.Unknown()])),
    cloudwatchAlarm: t.Optional(t.Intersect([CloudwatchAlarmActionSchema, t.Unknown()])),
    cloudwatchLogs: t.Optional(t.Intersect([CloudwatchLogsActionSchema, t.Unknown()])),
    elasticsearch: t.Optional(t.Intersect([ElasticsearchActionSchema, t.Unknown()])),
    salesforce: t.Optional(t.Intersect([SalesforceActionSchema, t.Unknown()])),
    iotAnalytics: t.Optional(t.Intersect([IotAnalyticsActionSchema, t.Unknown()])),
    iotEvents: t.Optional(t.Intersect([IotEventsActionSchema, t.Unknown()])),
    iotSiteWise: t.Optional(t.Intersect([IotSiteWiseActionSchema, t.Unknown()])),
    stepFunctions: t.Optional(t.Intersect([StepFunctionsActionSchema, t.Unknown()])),
    timestream: t.Optional(t.Intersect([TimestreamActionSchema, t.Unknown()])),
    http: t.Optional(t.Intersect([HttpActionSchema, t.Unknown()])),
    kafka: t.Optional(t.Intersect([KafkaActionSchema, t.Unknown()])),
    openSearch: t.Optional(t.Intersect([OpenSearchActionSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationActionSchema, t.Unknown()])),
  },
  { description: 'Describes the actions associated with a rule.' },
)

export const ActionListSchema = t.Array(ActionSchema, { minItems: 0, maxItems: 10 })

export const IsDisabledSchema = t.Boolean()

export const AwsIotSqlVersionSchema = t.String()

export const SqlParseExceptionSchema = t.Unknown()

export const TopicRuleDestinationStatusSchema = t.UnionEnum(
  ['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING'],
  { default: undefined },
)

export const CreatedAtDateSchema = t.Date()

export const LastUpdatedAtDateSchema = t.Date()

export const HttpUrlDestinationPropertiesSchema = t.Object(
  { confirmationUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])) },
  { description: 'HTTP URL destination properties.' },
)

export const SubnetIdSchema = t.String()

export const SubnetIdListSchema = t.Array(SubnetIdSchema)

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupListSchema = t.Array(SecurityGroupIdSchema)

export const VpcIdSchema = t.String()

export const VpcDestinationPropertiesSchema = t.Object(
  {
    subnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
    securityGroups: t.Optional(t.Intersect([SecurityGroupListSchema, t.Unknown()])),
    vpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
  },
  { description: 'The properties of a virtual private cloud (VPC) destination.' },
)

export const TopicRuleDestinationSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TopicRuleDestinationStatusSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtDateSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtDateSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    httpUrlProperties: t.Optional(t.Intersect([HttpUrlDestinationPropertiesSchema, t.Unknown()])),
    vpcProperties: t.Optional(t.Intersect([VpcDestinationPropertiesSchema, t.Unknown()])),
  },
  { description: 'A topic rule destination.' },
)

export const CreateTopicRuleDestinationResponseSchema = t.Object({
  topicRuleDestination: t.Optional(t.Intersect([TopicRuleDestinationSchema, t.Unknown()])),
})

export const HttpUrlDestinationConfigurationSchema = t.Object(
  { confirmationUrl: t.Intersect([UrlSchema, t.Unknown()]) },
  { description: "HTTP URL destination configuration used by the topic rule's HTTP action." },
)

export const VpcDestinationConfigurationSchema = t.Object(
  {
    subnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    securityGroups: t.Optional(t.Intersect([SecurityGroupListSchema, t.Unknown()])),
    vpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
  },
  { description: 'The configuration information for a virtual private cloud (VPC) destination.' },
)

export const DeleteAccountAuditConfigurationResponseSchema = t.Object({})

export const DeleteAuditSuppressionResponseSchema = t.Object({})

export const DeleteAuthorizerResponseSchema = t.Object({})

export const DeleteConflictExceptionSchema = t.Unknown()

export const DeleteBillingGroupResponseSchema = t.Object({})

export const DeleteCACertificateResponseSchema = t.Object(
  {},
  { description: 'The output for the DeleteCACertificate operation.' },
)

export const CertificateStateExceptionSchema = t.Unknown()

export const DeleteCustomMetricResponseSchema = t.Object({})

export const DeleteDimensionResponseSchema = t.Object({})

export const DeleteDomainConfigurationResponseSchema = t.Object({})

export const DeleteDynamicThingGroupResponseSchema = t.Object({})

export const DeleteMitigationActionResponseSchema = t.Object({})

export const DeleteOTAUpdateResponseSchema = t.Object({})

export const DeleteProvisioningTemplateResponseSchema = t.Object({})

export const DeleteProvisioningTemplateVersionResponseSchema = t.Object({})

export const DeleteRegistrationCodeResponseSchema = t.Object(
  {},
  { description: 'The output for the DeleteRegistrationCode operation.' },
)

export const DeleteRoleAliasResponseSchema = t.Object({})

export const DeleteScheduledAuditResponseSchema = t.Object({})

export const DeleteSecurityProfileResponseSchema = t.Object({})

export const DeleteStreamResponseSchema = t.Object({})

export const DeleteThingResponseSchema = t.Object(
  {},
  { description: 'The output of the DeleteThing operation.' },
)

export const DeleteThingGroupResponseSchema = t.Object({})

export const DeleteThingTypeResponseSchema = t.Object(
  {},
  { description: 'The output for the DeleteThingType operation.' },
)

export const DeleteTopicRuleDestinationResponseSchema = t.Object({})

export const DeprecateThingTypeResponseSchema = t.Object(
  {},
  { description: 'The output for the DeprecateThingType operation.' },
)

export const EnabledSchema = t.Boolean()

export const AuditNotificationTargetSchema = t.Object(
  {
    targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
  },
  { description: 'Information about the targets to which audit notifications are sent.' },
)

export const AuditNotificationTargetConfigurationsSchema = t.Record(
  t.String(),
  AuditNotificationTargetSchema,
)

export const AuditCheckConfigurationSchema = t.Object(
  { enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  { description: 'Which audit checks are enabled and disabled for this account.' },
)

export const AuditCheckConfigurationsSchema = t.Record(t.String(), AuditCheckConfigurationSchema)

export const DescribeAccountAuditConfigurationResponseSchema = t.Object({
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  auditNotificationTargetConfigurations: t.Optional(
    t.Intersect([AuditNotificationTargetConfigurationsSchema, t.Unknown()]),
  ),
  auditCheckConfigurations: t.Optional(t.Intersect([AuditCheckConfigurationsSchema, t.Unknown()])),
})

export const FindingIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 })

export const AuditTaskIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 40,
})

export const TimestampSchema = t.Date()

export const AuditFindingSeveritySchema = t.UnionEnum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
  default: undefined,
})

export const ResourceTypeSchema = t.UnionEnum(
  [
    'DEVICE_CERTIFICATE',
    'CA_CERTIFICATE',
    'IOT_POLICY',
    'COGNITO_IDENTITY_POOL',
    'CLIENT_ID',
    'ACCOUNT_SETTINGS',
    'ROLE_ALIAS',
    'IAM_ROLE',
    'ISSUER_CERTIFICATE',
  ],
  { default: undefined },
)

export const ResourceIdentifierSchema = t.Object(
  {
    deviceCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
    clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    policyVersionIdentifier: t.Optional(t.Intersect([PolicyVersionIdentifierSchema, t.Unknown()])),
    account: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    iamRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
    issuerCertificateIdentifier: t.Optional(
      t.Intersect([IssuerCertificateIdentifierSchema, t.Unknown()]),
    ),
    deviceCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
  },
  { description: 'Information that identifies the noncompliant resource.' },
)

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const NonCompliantResourceSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
    additionalInfo: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { description: 'Information about the resource that was noncompliant with the audit check.' },
)

export const RelatedResourceSchema = t.Object(
  {
    resourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    resourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
    additionalInfo: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  { description: 'Information about a related resource.' },
)

export const RelatedResourcesSchema = t.Array(RelatedResourceSchema)

export const ReasonForNonComplianceSchema = t.String()

export const ReasonForNonComplianceCodeSchema = t.String()

export const IsSuppressedSchema = t.Boolean()

export const AuditFindingSchema = t.Object(
  {
    findingId: t.Optional(t.Intersect([FindingIdSchema, t.Unknown()])),
    taskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
    checkName: t.Optional(t.Intersect([AuditCheckNameSchema, t.Unknown()])),
    taskStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    findingTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    severity: t.Optional(t.Intersect([AuditFindingSeveritySchema, t.Unknown()])),
    nonCompliantResource: t.Optional(t.Intersect([NonCompliantResourceSchema, t.Unknown()])),
    relatedResources: t.Optional(t.Intersect([RelatedResourcesSchema, t.Unknown()])),
    reasonForNonCompliance: t.Optional(t.Intersect([ReasonForNonComplianceSchema, t.Unknown()])),
    reasonForNonComplianceCode: t.Optional(
      t.Intersect([ReasonForNonComplianceCodeSchema, t.Unknown()]),
    ),
    isSuppressed: t.Optional(t.Intersect([IsSuppressedSchema, t.Unknown()])),
  },
  { description: 'The findings (results) of the audit.' },
)

export const DescribeAuditFindingResponseSchema = t.Object({
  finding: t.Optional(AuditFindingSchema),
})

export const AuditMitigationActionsTaskStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'],
  { default: undefined },
)

export const TotalFindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FailedFindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SucceededFindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SkippedFindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CanceledFindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const TaskStatisticsForAuditCheckSchema = t.Object(
  {
    totalFindingsCount: t.Optional(t.Intersect([TotalFindingsCountSchema, t.Unknown()])),
    failedFindingsCount: t.Optional(t.Intersect([FailedFindingsCountSchema, t.Unknown()])),
    succeededFindingsCount: t.Optional(t.Intersect([SucceededFindingsCountSchema, t.Unknown()])),
    skippedFindingsCount: t.Optional(t.Intersect([SkippedFindingsCountSchema, t.Unknown()])),
    canceledFindingsCount: t.Optional(t.Intersect([CanceledFindingsCountSchema, t.Unknown()])),
  },
  {
    description:
      'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
  },
)

export const AuditMitigationActionsTaskStatisticsSchema = t.Record(
  t.String(),
  TaskStatisticsForAuditCheckSchema,
)

export const FindingIdsSchema = t.Array(FindingIdSchema, { minItems: 1, maxItems: 25 })

export const ReasonForNonComplianceCodesSchema = t.Array(ReasonForNonComplianceCodeSchema, {
  minItems: 1,
  maxItems: 25,
})

export const AuditCheckToReasonCodeFilterSchema = t.Record(
  t.String(),
  ReasonForNonComplianceCodesSchema,
)

export const AuditMitigationActionsTaskTargetSchema = t.Object(
  {
    auditTaskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
    findingIds: t.Optional(t.Intersect([FindingIdsSchema, t.Unknown()])),
    auditCheckToReasonCodeFilter: t.Optional(
      t.Intersect([AuditCheckToReasonCodeFilterSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
  },
)

export const MitigationActionNameSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', maxLength: 128 })

export const MitigationActionNameListSchema = t.Array(MitigationActionNameSchema, {
  minItems: 1,
  maxItems: 5,
})

export const AuditCheckToActionsMappingSchema = t.Record(t.String(), MitigationActionNameListSchema)

export const MitigationActionParamsSchema = t.Object(
  {
    updateDeviceCertificateParams: t.Optional(
      t.Intersect([UpdateDeviceCertificateParamsSchema, t.Unknown()]),
    ),
    updateCACertificateParams: t.Optional(
      t.Intersect([UpdateCACertificateParamsSchema, t.Unknown()]),
    ),
    addThingsToThingGroupParams: t.Optional(
      t.Intersect([AddThingsToThingGroupParamsSchema, t.Unknown()]),
    ),
    replaceDefaultPolicyVersionParams: t.Optional(
      t.Intersect([ReplaceDefaultPolicyVersionParamsSchema, t.Unknown()]),
    ),
    enableIoTLoggingParams: t.Optional(t.Intersect([EnableIoTLoggingParamsSchema, t.Unknown()])),
    publishFindingToSnsParams: t.Optional(
      t.Intersect([PublishFindingToSnsParamsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
  },
)

export const MitigationActionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([MitigationActionNameSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([MitigationActionIdSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    actionParams: t.Optional(t.Intersect([MitigationActionParamsSchema, t.Unknown()])),
  },
  { description: 'Describes which changes should be applied as part of a mitigation action.' },
)

export const MitigationActionListSchema = t.Array(MitigationActionSchema)

export const DescribeAuditMitigationActionsTaskResponseSchema = t.Object({
  taskStatus: t.Optional(t.Intersect([AuditMitigationActionsTaskStatusSchema, t.Unknown()])),
  startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  taskStatistics: t.Optional(
    t.Intersect([AuditMitigationActionsTaskStatisticsSchema, t.Unknown()]),
  ),
  target: t.Optional(t.Intersect([AuditMitigationActionsTaskTargetSchema, t.Unknown()])),
  auditCheckToActionsMapping: t.Optional(
    t.Intersect([AuditCheckToActionsMappingSchema, t.Unknown()]),
  ),
  actionsDefinition: t.Optional(t.Intersect([MitigationActionListSchema, t.Unknown()])),
})

export const SuppressIndefinitelySchema = t.Boolean()

export const AuditDescriptionSchema = t.String({ pattern: '[\\p{Graph}\\x20]*', maxLength: 1000 })

export const DescribeAuditSuppressionResponseSchema = t.Object({
  checkName: t.Optional(AuditCheckNameSchema),
  resourceIdentifier: t.Optional(ResourceIdentifierSchema),
  expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  suppressIndefinitely: t.Optional(t.Intersect([SuppressIndefinitelySchema, t.Unknown()])),
  description: t.Optional(t.Intersect([AuditDescriptionSchema, t.Unknown()])),
})

export const AuditTaskStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'],
  { default: undefined },
)

export const AuditTaskTypeSchema = t.UnionEnum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'], {
  default: undefined,
})

export const TotalChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const InProgressChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const WaitingForDataCollectionChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CompliantChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const NonCompliantChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FailedChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const CanceledChecksCountSchema = t.Integer({ maximum: 9007199254740991 })

export const TaskStatisticsSchema = t.Object(
  {
    totalChecks: t.Optional(t.Intersect([TotalChecksCountSchema, t.Unknown()])),
    inProgressChecks: t.Optional(t.Intersect([InProgressChecksCountSchema, t.Unknown()])),
    waitingForDataCollectionChecks: t.Optional(
      t.Intersect([WaitingForDataCollectionChecksCountSchema, t.Unknown()]),
    ),
    compliantChecks: t.Optional(t.Intersect([CompliantChecksCountSchema, t.Unknown()])),
    nonCompliantChecks: t.Optional(t.Intersect([NonCompliantChecksCountSchema, t.Unknown()])),
    failedChecks: t.Optional(t.Intersect([FailedChecksCountSchema, t.Unknown()])),
    canceledChecks: t.Optional(t.Intersect([CanceledChecksCountSchema, t.Unknown()])),
  },
  { description: 'Statistics for the checks performed during the audit.' },
)

export const ScheduledAuditNameSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export const AuditCheckRunStatusSchema = t.UnionEnum(
  [
    'IN_PROGRESS',
    'WAITING_FOR_DATA_COLLECTION',
    'CANCELED',
    'COMPLETED_COMPLIANT',
    'COMPLETED_NON_COMPLIANT',
    'FAILED',
  ],
  { default: undefined },
)

export const CheckCompliantSchema = t.Boolean()

export const TotalResourcesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const NonCompliantResourcesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SuppressedNonCompliantResourcesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String({ maxLength: 2048 })

export const AuditCheckDetailsSchema = t.Object(
  {
    checkRunStatus: t.Optional(t.Intersect([AuditCheckRunStatusSchema, t.Unknown()])),
    checkCompliant: t.Optional(t.Intersect([CheckCompliantSchema, t.Unknown()])),
    totalResourcesCount: t.Optional(t.Intersect([TotalResourcesCountSchema, t.Unknown()])),
    nonCompliantResourcesCount: t.Optional(
      t.Intersect([NonCompliantResourcesCountSchema, t.Unknown()]),
    ),
    suppressedNonCompliantResourcesCount: t.Optional(
      t.Intersect([SuppressedNonCompliantResourcesCountSchema, t.Unknown()]),
    ),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Information about the audit check.' },
)

export const AuditDetailsSchema = t.Record(t.String(), AuditCheckDetailsSchema)

export const DescribeAuditTaskResponseSchema = t.Object({
  taskStatus: t.Optional(t.Intersect([AuditTaskStatusSchema, t.Unknown()])),
  taskType: t.Optional(t.Intersect([AuditTaskTypeSchema, t.Unknown()])),
  taskStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  taskStatistics: t.Optional(t.Intersect([TaskStatisticsSchema, t.Unknown()])),
  scheduledAuditName: t.Optional(t.Intersect([ScheduledAuditNameSchema, t.Unknown()])),
  auditDetails: t.Optional(t.Intersect([AuditDetailsSchema, t.Unknown()])),
})

export const AuthorizerFunctionArnSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 2048 })

export const TokenKeyNameSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export const PublicKeyMapSchema = t.Record(t.String(), KeyValueSchema)

export const AuthorizerStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const BooleanKeySchema = t.Boolean()

export const EnableCachingForHttpSchema = t.Boolean()

export const AuthorizerDescriptionSchema = t.Object(
  {
    authorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
    authorizerArn: t.Optional(t.Intersect([AuthorizerArnSchema, t.Unknown()])),
    authorizerFunctionArn: t.Optional(t.Intersect([AuthorizerFunctionArnSchema, t.Unknown()])),
    tokenKeyName: t.Optional(t.Intersect([TokenKeyNameSchema, t.Unknown()])),
    tokenSigningPublicKeys: t.Optional(t.Intersect([PublicKeyMapSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AuthorizerStatusSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    signingDisabled: t.Optional(t.Intersect([BooleanKeySchema, t.Unknown()])),
    enableCachingForHttp: t.Optional(t.Intersect([EnableCachingForHttpSchema, t.Unknown()])),
  },
  { description: 'The authorizer description.' },
)

export const DescribeAuthorizerResponseSchema = t.Object({
  authorizerDescription: t.Optional(t.Intersect([AuthorizerDescriptionSchema, t.Unknown()])),
})

export const VersionSchema = t.Integer({ maximum: 9007199254740991 })

export const BillingGroupPropertiesSchema = t.Object(
  {
    billingGroupDescription: t.Optional(t.Intersect([BillingGroupDescriptionSchema, t.Unknown()])),
  },
  { description: 'The properties of a billing group.' },
)

export const CreationDateSchema = t.Date()

export const BillingGroupMetadataSchema = t.Object(
  { creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])) },
  { description: 'Additional information about the billing group.' },
)

export const DescribeBillingGroupResponseSchema = t.Object({
  billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
  billingGroupId: t.Optional(t.Intersect([BillingGroupIdSchema, t.Unknown()])),
  billingGroupArn: t.Optional(t.Intersect([BillingGroupArnSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  billingGroupProperties: t.Optional(t.Intersect([BillingGroupPropertiesSchema, t.Unknown()])),
  billingGroupMetadata: t.Optional(t.Intersect([BillingGroupMetadataSchema, t.Unknown()])),
})

export const CACertificateStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const AutoRegistrationStatusSchema = t.UnionEnum(['ENABLE', 'DISABLE'], {
  default: undefined,
})

export const CustomerVersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GenerationIdSchema = t.String()

export const CertificateValiditySchema = t.Object(
  {
    notBefore: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    notAfter: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'When the certificate is valid.' },
)

export const CertificateModeSchema = t.UnionEnum(['DEFAULT', 'SNI_ONLY'], { default: undefined })

export const CACertificateDescriptionSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CACertificateStatusSchema, t.Unknown()])),
    certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
    ownedBy: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    autoRegistrationStatus: t.Optional(t.Intersect([AutoRegistrationStatusSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    customerVersion: t.Optional(t.Intersect([CustomerVersionSchema, t.Unknown()])),
    generationId: t.Optional(t.Intersect([GenerationIdSchema, t.Unknown()])),
    validity: t.Optional(t.Intersect([CertificateValiditySchema, t.Unknown()])),
    certificateMode: t.Optional(t.Intersect([CertificateModeSchema, t.Unknown()])),
  },
  { description: 'Describes a CA certificate.' },
)

export const TemplateBodySchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 10240 })

export const RegistrationConfigSchema = t.Object(
  {
    templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  },
  { description: 'The registration configuration.' },
)

export const DescribeCACertificateResponseSchema = t.Object(
  {
    certificateDescription: t.Optional(t.Intersect([CACertificateDescriptionSchema, t.Unknown()])),
    registrationConfig: t.Optional(t.Intersect([RegistrationConfigSchema, t.Unknown()])),
  },
  { description: 'The output from the DescribeCACertificate operation.' },
)

export const CertificateStatusSchema = t.UnionEnum(
  ['ACTIVE', 'INACTIVE', 'REVOKED', 'PENDING_TRANSFER', 'REGISTER_INACTIVE', 'PENDING_ACTIVATION'],
  { default: undefined },
)

export const MessageSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 128 })

export const TransferDataSchema = t.Object(
  {
    transferMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    rejectReason: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    transferDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    acceptDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    rejectDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Data used to transfer a certificate to an Amazon Web Services account.' },
)

export const CertificateDescriptionSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    caCertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
    certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
    ownedBy: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    previousOwnedBy: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    customerVersion: t.Optional(t.Intersect([CustomerVersionSchema, t.Unknown()])),
    transferData: t.Optional(t.Intersect([TransferDataSchema, t.Unknown()])),
    generationId: t.Optional(t.Intersect([GenerationIdSchema, t.Unknown()])),
    validity: t.Optional(t.Intersect([CertificateValiditySchema, t.Unknown()])),
    certificateMode: t.Optional(t.Intersect([CertificateModeSchema, t.Unknown()])),
  },
  { description: 'Describes a certificate.' },
)

export const DescribeCertificateResponseSchema = t.Object(
  { certificateDescription: t.Optional(t.Intersect([CertificateDescriptionSchema, t.Unknown()])) },
  { description: 'The output of the DescribeCertificate operation.' },
)

export const CustomMetricTypeSchema = t.UnionEnum(
  ['string-list', 'ip-address-list', 'number-list', 'number'],
  { default: undefined },
)

export const CustomMetricDisplayNameSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 128,
})

export const DescribeCustomMetricResponseSchema = t.Object({
  metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  metricArn: t.Optional(t.Intersect([CustomMetricArnSchema, t.Unknown()])),
  metricType: t.Optional(t.Intersect([CustomMetricTypeSchema, t.Unknown()])),
  displayName: t.Optional(t.Intersect([CustomMetricDisplayNameSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeDefaultAuthorizerResponseSchema = t.Object({
  authorizerDescription: t.Optional(t.Intersect([AuthorizerDescriptionSchema, t.Unknown()])),
})

export const MitigationActionsTaskIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export const DetectMitigationActionsTaskStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'CANCELED'],
  { default: undefined },
)

export const ViolationIdSchema = t.String({
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const TargetViolationIdsForDetectMitigationActionsSchema = t.Array(ViolationIdSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DetectMitigationActionsTaskTargetSchema = t.Object(
  {
    violationIds: t.Optional(
      t.Intersect([TargetViolationIdsForDetectMitigationActionsSchema, t.Unknown()]),
    ),
    securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    behaviorName: t.Optional(t.Intersect([BehaviorNameSchema, t.Unknown()])),
  },
  { description: ' The target of a mitigation action task. ' },
)

export const ViolationEventOccurrenceRangeSchema = t.Object(
  {
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: ' Specifies the time period of which violation events occurred between. ' },
)

export const PrimitiveBooleanSchema = t.Boolean()

export const GenericLongValueSchema = t.Integer({ maximum: 9007199254740991 })

export const DetectMitigationActionsTaskStatisticsSchema = t.Object(
  {
    actionsExecuted: t.Optional(t.Intersect([GenericLongValueSchema, t.Unknown()])),
    actionsSkipped: t.Optional(t.Intersect([GenericLongValueSchema, t.Unknown()])),
    actionsFailed: t.Optional(t.Intersect([GenericLongValueSchema, t.Unknown()])),
  },
  { description: ' The statistics of a mitigation action task. ' },
)

export const DetectMitigationActionsTaskSummarySchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
    taskStatus: t.Optional(t.Intersect([DetectMitigationActionsTaskStatusSchema, t.Unknown()])),
    taskStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    taskEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    target: t.Optional(t.Intersect([DetectMitigationActionsTaskTargetSchema, t.Unknown()])),
    violationEventOccurrenceRange: t.Optional(
      t.Intersect([ViolationEventOccurrenceRangeSchema, t.Unknown()]),
    ),
    onlyActiveViolationsIncluded: t.Optional(t.Intersect([PrimitiveBooleanSchema, t.Unknown()])),
    suppressedAlertsIncluded: t.Optional(t.Intersect([PrimitiveBooleanSchema, t.Unknown()])),
    actionsDefinition: t.Optional(t.Intersect([MitigationActionListSchema, t.Unknown()])),
    taskStatistics: t.Optional(
      t.Intersect([DetectMitigationActionsTaskStatisticsSchema, t.Unknown()]),
    ),
  },
  { description: ' The summary of the mitigation action tasks. ' },
)

export const DescribeDetectMitigationActionsTaskResponseSchema = t.Object({
  taskSummary: t.Optional(t.Intersect([DetectMitigationActionsTaskSummarySchema, t.Unknown()])),
})

export const DimensionTypeSchema = t.Literal('TOPIC_FILTER')

export const DimensionStringValuesSchema = t.Array(DimensionStringValueSchema, {
  minItems: 1,
  maxItems: 100,
})

export const DescribeDimensionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([DimensionNameSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([DimensionArnSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([DimensionTypeSchema, t.Unknown()])),
  stringValues: t.Optional(t.Intersect([DimensionStringValuesSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ReservedDomainConfigurationNameSchema = t.String({
  pattern: '[\\w.:-]+',
  minLength: 1,
  maxLength: 128,
})

export const DomainNameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 253 })

export const ServerCertificateStatusSchema = t.UnionEnum(['INVALID', 'VALID'], {
  default: undefined,
})

export const ServerCertificateStatusDetailSchema = t.String()

export const ServerCertificateSummarySchema = t.Object(
  {
    serverCertificateArn: t.Optional(t.Intersect([AcmCertificateArnSchema, t.Unknown()])),
    serverCertificateStatus: t.Optional(t.Intersect([ServerCertificateStatusSchema, t.Unknown()])),
    serverCertificateStatusDetail: t.Optional(
      t.Intersect([ServerCertificateStatusDetailSchema, t.Unknown()]),
    ),
  },
  { description: 'An object that contains information about a server certificate.' },
)

export const ServerCertificatesSchema = t.Array(ServerCertificateSummarySchema)

export const AuthorizerConfigSchema = t.Object(
  {
    defaultAuthorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
    allowAuthorizerOverride: t.Optional(t.Intersect([AllowAuthorizerOverrideSchema, t.Unknown()])),
  },
  { description: 'An object that specifies the authorization service for a domain.' },
)

export const DomainConfigurationStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ServiceTypeSchema = t.UnionEnum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'], {
  default: undefined,
})

export const DomainTypeSchema = t.UnionEnum(['ENDPOINT', 'AWS_MANAGED', 'CUSTOMER_MANAGED'], {
  default: undefined,
})

export const DescribeDomainConfigurationResponseSchema = t.Object({
  domainConfigurationName: t.Optional(
    t.Intersect([ReservedDomainConfigurationNameSchema, t.Unknown()]),
  ),
  domainConfigurationArn: t.Optional(t.Intersect([DomainConfigurationArnSchema, t.Unknown()])),
  domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  serverCertificates: t.Optional(t.Intersect([ServerCertificatesSchema, t.Unknown()])),
  authorizerConfig: t.Optional(t.Intersect([AuthorizerConfigSchema, t.Unknown()])),
  domainConfigurationStatus: t.Optional(
    t.Intersect([DomainConfigurationStatusSchema, t.Unknown()]),
  ),
  serviceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
  domainType: t.Optional(t.Intersect([DomainTypeSchema, t.Unknown()])),
  lastStatusChangeDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
})

export const EndpointAddressSchema = t.String()

export const DescribeEndpointResponseSchema = t.Object(
  { endpointAddress: t.Optional(t.Intersect([EndpointAddressSchema, t.Unknown()])) },
  { description: 'The output from the DescribeEndpoint operation.' },
)

export const ConfigurationSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])) },
  { description: 'Configuration.' },
)

export const EventConfigurationsSchema = t.Record(t.String(), ConfigurationSchema)

export const LastModifiedDateSchema = t.Date()

export const DescribeEventConfigurationsResponseSchema = t.Object({
  eventConfigurations: t.Optional(t.Intersect([EventConfigurationsSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
})

export const AggregationTypeSchema = t.Object(
  {
    name: t.Intersect([AggregationTypeNameSchema, t.Unknown()]),
    values: t.Optional(t.Intersect([AggregationTypeValuesSchema, t.Unknown()])),
  },
  { description: 'The type of aggregation queries.' },
)

export const FleetMetricPeriodSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const AggregationFieldSchema = t.String({ minLength: 1 })

export const FleetMetricDescriptionSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1024,
})

export const FleetMetricUnitSchema = t.UnionEnum(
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

export const DescribeFleetMetricResponseSchema = t.Object({
  metricName: t.Optional(t.Intersect([FleetMetricNameSchema, t.Unknown()])),
  queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
  aggregationType: t.Optional(t.Intersect([AggregationTypeSchema, t.Unknown()])),
  period: t.Optional(t.Intersect([FleetMetricPeriodSchema, t.Unknown()])),
  aggregationField: t.Optional(t.Intersect([AggregationFieldSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([FleetMetricDescriptionSchema, t.Unknown()])),
  queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
  unit: t.Optional(t.Intersect([FleetMetricUnitSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  metricArn: t.Optional(t.Intersect([FleetMetricArnSchema, t.Unknown()])),
})

export const IndexStatusSchema = t.UnionEnum(['ACTIVE', 'BUILDING', 'REBUILDING'], {
  default: undefined,
})

export const IndexSchemaSchema = t.String()

export const DescribeIndexResponseSchema = t.Object({
  indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  indexStatus: t.Optional(t.Intersect([IndexStatusSchema, t.Unknown()])),
  schema: t.Optional(t.Intersect([IndexSchemaSchema, t.Unknown()])),
})

export const JobDocumentSourceSchema = t.String({ minLength: 1, maxLength: 1350 })

export const TargetSelectionSchema = t.UnionEnum(['CONTINUOUS', 'SNAPSHOT'], { default: undefined })

export const JobStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'],
  { default: undefined },
)

export const ForcedSchema = t.Boolean()

export const ReasonCodeSchema = t.String({ pattern: '[\\p{Upper}\\p{Digit}_]+', maxLength: 128 })

export const CommentSchema = t.String({ pattern: '[^\\p{C}]+', maxLength: 2028 })

export const JobTargetsSchema = t.Array(TargetArnSchema, { minItems: 1 })

export const PresignedUrlConfigSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    expiresInSec: t.Optional(t.Intersect([ExpiresInSecSchema, t.Unknown()])),
  },
  { description: 'Configuration for pre-signed S3 URLs.' },
)

export const JobExecutionsRolloutConfigSchema = t.Object(
  {
    maximumPerMinute: t.Optional(t.Intersect([MaxJobExecutionsPerMinSchema, t.Unknown()])),
    exponentialRate: t.Optional(t.Intersect([ExponentialRolloutRateSchema, t.Unknown()])),
  },
  { description: 'Allows you to create a staged rollout of a job.' },
)

export const AbortConfigSchema = t.Object(
  { criteriaList: t.Intersect([AbortCriteriaListSchema, t.Unknown()]) },
  { description: 'The criteria that determine when and how a job abort takes place.' },
)

export const ProcessingTargetNameSchema = t.String()

export const ProcessingTargetNameListSchema = t.Array(ProcessingTargetNameSchema)

export const CanceledThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const SucceededThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const FailedThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const RejectedThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const QueuedThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const InProgressThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const RemovedThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimedOutThingsSchema = t.Integer({ maximum: 9007199254740991 })

export const JobProcessDetailsSchema = t.Object(
  {
    processingTargets: t.Optional(t.Intersect([ProcessingTargetNameListSchema, t.Unknown()])),
    numberOfCanceledThings: t.Optional(t.Intersect([CanceledThingsSchema, t.Unknown()])),
    numberOfSucceededThings: t.Optional(t.Intersect([SucceededThingsSchema, t.Unknown()])),
    numberOfFailedThings: t.Optional(t.Intersect([FailedThingsSchema, t.Unknown()])),
    numberOfRejectedThings: t.Optional(t.Intersect([RejectedThingsSchema, t.Unknown()])),
    numberOfQueuedThings: t.Optional(t.Intersect([QueuedThingsSchema, t.Unknown()])),
    numberOfInProgressThings: t.Optional(t.Intersect([InProgressThingsSchema, t.Unknown()])),
    numberOfRemovedThings: t.Optional(t.Intersect([RemovedThingsSchema, t.Unknown()])),
    numberOfTimedOutThings: t.Optional(t.Intersect([TimedOutThingsSchema, t.Unknown()])),
  },
  { description: 'The job process details.' },
)

export const TimeoutConfigSchema = t.Object(
  {
    inProgressTimeoutInMinutes: t.Optional(
      t.Intersect([InProgressTimeoutInMinutesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  },
)

export const NamespaceIdSchema = t.String({ pattern: '[a-zA-Z0-9_-]+' })

export const JobExecutionsRetryConfigSchema = t.Object(
  { criteriaList: t.Intersect([RetryCriteriaListSchema, t.Unknown()]) },
  {
    description:
      'The configuration that determines how many retries are allowed for each failure type for a job.',
  },
)

export const ParameterMapSchema = t.Record(t.String(), ParameterValueSchema)

export const BooleanWrapperObjectSchema = t.Boolean()

export const SchedulingConfigSchema = t.Object(
  {
    startTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])),
    endBehavior: t.Optional(t.Intersect([JobEndBehaviorSchema, t.Unknown()])),
    maintenanceWindows: t.Optional(t.Intersect([MaintenanceWindowsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
  },
)

export const ScheduledJobRolloutSchema = t.Object(
  { startTime: t.Optional(t.Intersect([StringDateTimeSchema, t.Unknown()])) },
  { description: 'Displays the next seven maintenance window occurrences and their start times.' },
)

export const ScheduledJobRolloutListSchema = t.Array(ScheduledJobRolloutSchema)

export const JobSchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    targetSelection: t.Optional(t.Intersect([TargetSelectionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    forceCanceled: t.Optional(t.Intersect([ForcedSchema, t.Unknown()])),
    reasonCode: t.Optional(t.Intersect([ReasonCodeSchema, t.Unknown()])),
    comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([JobTargetsSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    presignedUrlConfig: t.Optional(t.Intersect([PresignedUrlConfigSchema, t.Unknown()])),
    jobExecutionsRolloutConfig: t.Optional(
      t.Intersect([JobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    abortConfig: t.Optional(t.Intersect([AbortConfigSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    completedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    jobProcessDetails: t.Optional(t.Intersect([JobProcessDetailsSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([TimeoutConfigSchema, t.Unknown()])),
    namespaceId: t.Optional(t.Intersect([NamespaceIdSchema, t.Unknown()])),
    jobTemplateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
    jobExecutionsRetryConfig: t.Optional(
      t.Intersect([JobExecutionsRetryConfigSchema, t.Unknown()]),
    ),
    documentParameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
    isConcurrent: t.Optional(t.Intersect([BooleanWrapperObjectSchema, t.Unknown()])),
    schedulingConfig: t.Optional(t.Intersect([SchedulingConfigSchema, t.Unknown()])),
    scheduledJobRollouts: t.Optional(t.Intersect([ScheduledJobRolloutListSchema, t.Unknown()])),
  },
  { description: 'The <code>Job</code> object contains details about a job.' },
)

export const DescribeJobResponseSchema = t.Object({
  documentSource: t.Optional(t.Intersect([JobDocumentSourceSchema, t.Unknown()])),
  job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const JobExecutionStatusSchema = t.UnionEnum(
  ['QUEUED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'TIMED_OUT', 'REJECTED', 'REMOVED', 'CANCELED'],
  { default: undefined },
)

export const DetailsMapSchema = t.Record(t.String(), DetailsValueSchema)

export const JobExecutionStatusDetailsSchema = t.Object(
  { detailsMap: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])) },
  { description: 'Details of the job execution status.' },
)

export const ExecutionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const VersionNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const ApproximateSecondsBeforeTimedOutSchema = t.Integer({ maximum: 9007199254740991 })

export const JobExecutionSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobExecutionStatusSchema, t.Unknown()])),
    forceCanceled: t.Optional(t.Intersect([ForcedSchema, t.Unknown()])),
    statusDetails: t.Optional(t.Intersect([JobExecutionStatusDetailsSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    queuedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    executionNumber: t.Optional(t.Intersect([ExecutionNumberSchema, t.Unknown()])),
    versionNumber: t.Optional(t.Intersect([VersionNumberSchema, t.Unknown()])),
    approximateSecondsBeforeTimedOut: t.Optional(
      t.Intersect([ApproximateSecondsBeforeTimedOutSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The job execution object represents the execution of a job on a particular device.',
  },
)

export const DescribeJobExecutionResponseSchema = t.Object({
  execution: t.Optional(t.Intersect([JobExecutionSchema, t.Unknown()])),
})

export const JobDocumentSchema = t.String({ maxLength: 32768 })

export const DescribeJobTemplateResponseSchema = t.Object({
  jobTemplateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
  jobTemplateId: t.Optional(t.Intersect([JobTemplateIdSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
  documentSource: t.Optional(t.Intersect([JobDocumentSourceSchema, t.Unknown()])),
  document: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
  createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  presignedUrlConfig: t.Optional(PresignedUrlConfigSchema),
  jobExecutionsRolloutConfig: t.Optional(JobExecutionsRolloutConfigSchema),
  abortConfig: t.Optional(AbortConfigSchema),
  timeoutConfig: t.Optional(TimeoutConfigSchema),
  jobExecutionsRetryConfig: t.Optional(t.Intersect([JobExecutionsRetryConfigSchema, t.Unknown()])),
  maintenanceWindows: t.Optional(t.Intersect([MaintenanceWindowsSchema, t.Unknown()])),
})

export const ManagedJobTemplateNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const ManagedTemplateVersionSchema = t.String({ pattern: '^[1-9]+.[0-9]+' })

export const EnvironmentSchema = t.String({ pattern: '[^\\p{C}]+' })

export const EnvironmentsSchema = t.Array(EnvironmentSchema)

export const ParameterKeySchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export const RegexSchema = t.String()

export const ExampleSchema = t.String({ pattern: '[^\\p{C}]+' })

export const OptionalSchema = t.Boolean()

export const DocumentParameterSchema = t.Object(
  {
    key: t.Optional(t.Intersect([ParameterKeySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    regex: t.Optional(t.Intersect([RegexSchema, t.Unknown()])),
    example: t.Optional(t.Intersect([ExampleSchema, t.Unknown()])),
    optional: t.Optional(t.Intersect([OptionalSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
  },
)

export const DocumentParametersSchema = t.Array(DocumentParameterSchema)

export const DescribeManagedJobTemplateResponseSchema = t.Object({
  templateName: t.Optional(t.Intersect([ManagedJobTemplateNameSchema, t.Unknown()])),
  templateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
  templateVersion: t.Optional(t.Intersect([ManagedTemplateVersionSchema, t.Unknown()])),
  environments: t.Optional(t.Intersect([EnvironmentsSchema, t.Unknown()])),
  documentParameters: t.Optional(t.Intersect([DocumentParametersSchema, t.Unknown()])),
  document: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
})

export const InternalServerExceptionSchema = t.Unknown()

export const MitigationActionTypeSchema = t.UnionEnum(
  [
    'UPDATE_DEVICE_CERTIFICATE',
    'UPDATE_CA_CERTIFICATE',
    'ADD_THINGS_TO_THING_GROUP',
    'REPLACE_DEFAULT_POLICY_VERSION',
    'ENABLE_IOT_LOGGING',
    'PUBLISH_FINDING_TO_SNS',
  ],
  { default: undefined },
)

export const DescribeMitigationActionResponseSchema = t.Object({
  actionName: t.Optional(t.Intersect([MitigationActionNameSchema, t.Unknown()])),
  actionType: t.Optional(t.Intersect([MitigationActionTypeSchema, t.Unknown()])),
  actionArn: t.Optional(t.Intersect([MitigationActionArnSchema, t.Unknown()])),
  actionId: t.Optional(t.Intersect([MitigationActionIdSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  actionParams: t.Optional(t.Intersect([MitigationActionParamsSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const TemplateDescriptionSchema = t.String({
  pattern: '[^\\p{C}]*',
  minLength: 0,
  maxLength: 500,
})

export const ProvisioningHookSchema = t.Object(
  {
    payloadVersion: t.Optional(t.Intersect([PayloadVersionSchema, t.Unknown()])),
    targetArn: t.Intersect([TargetArnSchema, t.Unknown()]),
  },
  {
    description: 'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
  },
)

export const TemplateTypeSchema = t.UnionEnum(['FLEET_PROVISIONING', 'JITP'], {
  default: undefined,
})

export const DescribeProvisioningTemplateResponseSchema = t.Object({
  templateArn: t.Optional(t.Intersect([TemplateArnSchema, t.Unknown()])),
  templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([TemplateDescriptionSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  defaultVersionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
  templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
  enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
  provisioningRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  preProvisioningHook: t.Optional(t.Intersect([ProvisioningHookSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([TemplateTypeSchema, t.Unknown()])),
})

export const DescribeProvisioningTemplateVersionResponseSchema = t.Object({
  versionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
  isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
})

export const CredentialDurationSecondsSchema = t.Integer({ minimum: 900, maximum: 43200 })

export const RoleAliasDescriptionSchema = t.Object(
  {
    roleAlias: t.Optional(t.Intersect([RoleAliasSchema, t.Unknown()])),
    roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    credentialDurationSeconds: t.Optional(
      t.Intersect([CredentialDurationSecondsSchema, t.Unknown()]),
    ),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Role alias description.' },
)

export const DescribeRoleAliasResponseSchema = t.Object({
  roleAliasDescription: t.Optional(t.Intersect([RoleAliasDescriptionSchema, t.Unknown()])),
})

export const AuditFrequencySchema = t.UnionEnum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'], {
  default: undefined,
})

export const DayOfMonthSchema = t.String({ pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$' })

export const DayOfWeekSchema = t.UnionEnum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], {
  default: undefined,
})

export const TargetAuditCheckNamesSchema = t.Array(AuditCheckNameSchema)

export const DescribeScheduledAuditResponseSchema = t.Object({
  frequency: t.Optional(t.Intersect([AuditFrequencySchema, t.Unknown()])),
  dayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
  dayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
  targetCheckNames: t.Optional(t.Intersect([TargetAuditCheckNamesSchema, t.Unknown()])),
  scheduledAuditName: t.Optional(t.Intersect([ScheduledAuditNameSchema, t.Unknown()])),
  scheduledAuditArn: t.Optional(t.Intersect([ScheduledAuditArnSchema, t.Unknown()])),
})

export const SecurityProfileDescriptionSchema = t.String({
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1000,
})

export const BehaviorsSchema = t.Array(BehaviorSchema, { maxItems: 100 })

export const AlertTargetsSchema = t.Record(t.String(), AlertTargetSchema)

export const AdditionalMetricsToRetainListSchema = t.Array(BehaviorMetricSchema)

export const AdditionalMetricsToRetainV2ListSchema = t.Array(MetricToRetainSchema)

export const DescribeSecurityProfileResponseSchema = t.Object({
  securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
  securityProfileArn: t.Optional(t.Intersect([SecurityProfileArnSchema, t.Unknown()])),
  securityProfileDescription: t.Optional(
    t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()]),
  ),
  behaviors: t.Optional(t.Intersect([BehaviorsSchema, t.Unknown()])),
  alertTargets: t.Optional(t.Intersect([AlertTargetsSchema, t.Unknown()])),
  additionalMetricsToRetain: t.Optional(
    t.Intersect([AdditionalMetricsToRetainListSchema, t.Unknown()]),
  ),
  additionalMetricsToRetainV2: t.Optional(
    t.Intersect([AdditionalMetricsToRetainV2ListSchema, t.Unknown()]),
  ),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const StreamFilesSchema = t.Array(StreamFileSchema, { minItems: 1, maxItems: 50 })

export const StreamInfoSchema = t.Object(
  {
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    streamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    streamVersion: t.Optional(t.Intersect([StreamVersionSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
    files: t.Optional(t.Intersect([StreamFilesSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Information about a stream.' },
)

export const DescribeStreamResponseSchema = t.Object({
  streamInfo: t.Optional(t.Intersect([StreamInfoSchema, t.Unknown()])),
})

export const DescribeThingResponseSchema = t.Object(
  {
    defaultClientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingId: t.Optional(t.Intersect([ThingIdSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
  },
  { description: 'The output from the DescribeThing operation.' },
)

export const ThingGroupPropertiesSchema = t.Object(
  {
    thingGroupDescription: t.Optional(t.Intersect([ThingGroupDescriptionSchema, t.Unknown()])),
    attributePayload: t.Optional(t.Intersect([AttributePayloadSchema, t.Unknown()])),
  },
  { description: 'Thing group properties.' },
)

export const GroupNameAndArnSchema = t.Object(
  {
    groupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    groupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
  },
  { description: 'The name and ARN of a group.' },
)

export const ThingGroupNameAndArnListSchema = t.Array(GroupNameAndArnSchema)

export const ThingGroupMetadataSchema = t.Object(
  {
    parentGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    rootToParentThingGroups: t.Optional(t.Intersect([ThingGroupNameAndArnListSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  },
  { description: 'Thing group metadata.' },
)

export const DynamicGroupStatusSchema = t.UnionEnum(['ACTIVE', 'BUILDING', 'REBUILDING'], {
  default: undefined,
})

export const DescribeThingGroupResponseSchema = t.Object({
  thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
  thingGroupId: t.Optional(t.Intersect([ThingGroupIdSchema, t.Unknown()])),
  thingGroupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  thingGroupProperties: t.Optional(t.Intersect([ThingGroupPropertiesSchema, t.Unknown()])),
  thingGroupMetadata: t.Optional(t.Intersect([ThingGroupMetadataSchema, t.Unknown()])),
  indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
  queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
  queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([DynamicGroupStatusSchema, t.Unknown()])),
})

export const TaskIdSchema = t.String({ maxLength: 40 })

export const RegistryS3BucketNameSchema = t.String({
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 3,
  maxLength: 256,
})

export const RegistryS3KeyNameSchema = t.String({
  pattern: "[a-zA-Z0-9!_.*'()-\\/]+",
  minLength: 1,
  maxLength: 1024,
})

export const StatusSchema = t.UnionEnum(
  ['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'],
  { default: undefined },
)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeThingRegistrationTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([TaskIdSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([LastModifiedDateSchema, t.Unknown()])),
  templateBody: t.Optional(t.Intersect([TemplateBodySchema, t.Unknown()])),
  inputFileBucket: t.Optional(t.Intersect([RegistryS3BucketNameSchema, t.Unknown()])),
  inputFileKey: t.Optional(t.Intersect([RegistryS3KeyNameSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  successCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  failureCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  percentageProgress: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
})

export const ThingTypePropertiesSchema = t.Object(
  {
    thingTypeDescription: t.Optional(t.Intersect([ThingTypeDescriptionSchema, t.Unknown()])),
    searchableAttributes: t.Optional(t.Intersect([SearchableAttributesSchema, t.Unknown()])),
  },
  {
    description:
      'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
  },
)

export const BooleanSchema = t.Boolean()

export const DeprecationDateSchema = t.Date()

export const ThingTypeMetadataSchema = t.Object(
  {
    deprecated: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    deprecationDate: t.Optional(t.Intersect([DeprecationDateSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([CreationDateSchema, t.Unknown()])),
  },
  {
    description:
      'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
  },
)

export const DescribeThingTypeResponseSchema = t.Object(
  {
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    thingTypeId: t.Optional(t.Intersect([ThingTypeIdSchema, t.Unknown()])),
    thingTypeArn: t.Optional(t.Intersect([ThingTypeArnSchema, t.Unknown()])),
    thingTypeProperties: t.Optional(t.Intersect([ThingTypePropertiesSchema, t.Unknown()])),
    thingTypeMetadata: t.Optional(t.Intersect([ThingTypeMetadataSchema, t.Unknown()])),
  },
  { description: 'The output for the DescribeThingType operation.' },
)

export const DetachSecurityProfileResponseSchema = t.Object({})

export const DetachThingPrincipalResponseSchema = t.Object(
  {},
  { description: 'The output from the DetachThingPrincipal operation.' },
)

export const ModelStatusSchema = t.UnionEnum(['PENDING_BUILD', 'ACTIVE', 'EXPIRED'], {
  default: undefined,
})

export const DataCollectionPercentageSchema = t.Number({
  format: 'double',
  minimum: 0,
  maximum: 100,
})

export const BehaviorModelTrainingSummarySchema = t.Object(
  {
    securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    behaviorName: t.Optional(t.Intersect([BehaviorNameSchema, t.Unknown()])),
    trainingDataCollectionStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    modelStatus: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    datapointsCollectionPercentage: t.Optional(
      t.Intersect([DataCollectionPercentageSchema, t.Unknown()]),
    ),
    lastModelRefreshDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: ' The summary of an ML Detect behavior model. ' },
)

export const BehaviorModelTrainingSummariesSchema = t.Array(BehaviorModelTrainingSummarySchema)

export const NextTokenSchema = t.String()

export const GetBehaviorModelTrainingSummariesResponseSchema = t.Object({
  summaries: t.Optional(t.Intersect([BehaviorModelTrainingSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const BucketKeyValueSchema = t.String()

export const BucketSchema = t.Object(
  {
    keyValue: t.Optional(t.Intersect([BucketKeyValueSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  },
  { description: 'A count of documents that meets a specific aggregation criteria.' },
)

export const BucketsSchema = t.Array(BucketSchema)

export const GetBucketsAggregationResponseSchema = t.Object({
  totalCount: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  buckets: t.Optional(t.Intersect([BucketsSchema, t.Unknown()])),
})

export const MaxBucketsSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const TermsAggregationSchema = t.Object(
  { maxBuckets: t.Optional(t.Intersect([MaxBucketsSchema, t.Unknown()])) },
  {
    description:
      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
  },
)

export const GetCardinalityResponseSchema = t.Object({
  cardinality: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
})

export const EffectivePolicySchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
  },
  { description: 'The policy that has the effect on the authorization results.' },
)

export const EffectivePoliciesSchema = t.Array(EffectivePolicySchema)

export const GetEffectivePoliciesResponseSchema = t.Object({
  effectivePolicies: t.Optional(t.Intersect([EffectivePoliciesSchema, t.Unknown()])),
})

export const ThingIndexingModeSchema = t.UnionEnum(['OFF', 'REGISTRY', 'REGISTRY_AND_SHADOW'], {
  default: undefined,
})

export const ThingConnectivityIndexingModeSchema = t.UnionEnum(['OFF', 'STATUS'], {
  default: undefined,
})

export const DeviceDefenderIndexingModeSchema = t.UnionEnum(['OFF', 'VIOLATIONS'], {
  default: undefined,
})

export const NamedShadowIndexingModeSchema = t.UnionEnum(['OFF', 'ON'], { default: undefined })

export const FieldNameSchema = t.String()

export const FieldTypeSchema = t.UnionEnum(['Number', 'String', 'Boolean'], { default: undefined })

export const FieldSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FieldNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([FieldTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the name and data type at a field.' },
)

export const FieldsSchema = t.Array(FieldSchema)

export const ShadowNameSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 64,
})

export const NamedShadowNamesFilterSchema = t.Array(ShadowNameSchema)

export const IndexingFilterSchema = t.Object(
  { namedShadowNames: t.Optional(t.Intersect([NamedShadowNamesFilterSchema, t.Unknown()])) },
  {
    description:
      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
  },
)

export const ThingIndexingConfigurationSchema = t.Object(
  {
    thingIndexingMode: t.Intersect([ThingIndexingModeSchema, t.Unknown()]),
    thingConnectivityIndexingMode: t.Optional(
      t.Intersect([ThingConnectivityIndexingModeSchema, t.Unknown()]),
    ),
    deviceDefenderIndexingMode: t.Optional(
      t.Intersect([DeviceDefenderIndexingModeSchema, t.Unknown()]),
    ),
    namedShadowIndexingMode: t.Optional(t.Intersect([NamedShadowIndexingModeSchema, t.Unknown()])),
    managedFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
    customFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([IndexingFilterSchema, t.Unknown()])),
  },
  {
    description:
      'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
  },
)

export const ThingGroupIndexingModeSchema = t.UnionEnum(['OFF', 'ON'], { default: undefined })

export const ThingGroupIndexingConfigurationSchema = t.Object(
  {
    thingGroupIndexingMode: t.Intersect([ThingGroupIndexingModeSchema, t.Unknown()]),
    managedFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
    customFields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
  },
  { description: 'Thing group indexing configuration.' },
)

export const GetIndexingConfigurationResponseSchema = t.Object({
  thingIndexingConfiguration: t.Optional(
    t.Intersect([ThingIndexingConfigurationSchema, t.Unknown()]),
  ),
  thingGroupIndexingConfiguration: t.Optional(
    t.Intersect([ThingGroupIndexingConfigurationSchema, t.Unknown()]),
  ),
})

export const GetJobDocumentResponseSchema = t.Object({
  document: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
})

export const GetLoggingOptionsResponseSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
    logLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  { description: 'The output from the GetLoggingOptions operation.' },
)

export const OTAUpdateDescriptionSchema = t.String({ pattern: '[^\\p{C}]+', maxLength: 2028 })

export const TargetsSchema = t.Array(TargetSchema, { minItems: 1 })

export const ProtocolsSchema = t.Array(ProtocolSchema, { minItems: 1, maxItems: 2 })

export const AwsJobExecutionsRolloutConfigSchema = t.Object(
  {
    maximumPerMinute: t.Optional(t.Intersect([MaximumPerMinuteSchema, t.Unknown()])),
    exponentialRate: t.Optional(t.Intersect([AwsJobExponentialRolloutRateSchema, t.Unknown()])),
  },
  { description: 'Configuration for the rollout of OTA updates.' },
)

export const AwsJobPresignedUrlConfigSchema = t.Object(
  { expiresInSec: t.Optional(t.Intersect([ExpiresInSecondsSchema, t.Unknown()])) },
  {
    description:
      'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
  },
)

export const OTAUpdateFilesSchema = t.Array(OTAUpdateFileSchema, { minItems: 1 })

export const CodeSchema = t.String()

export const OTAUpdateErrorMessageSchema = t.String()

export const ErrorInfoSchema = t.Object(
  {
    code: t.Optional(t.Intersect([CodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([OTAUpdateErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Error information.' },
)

export const AdditionalParameterMapSchema = t.Record(t.String(), ValueSchema)

export const OTAUpdateInfoSchema = t.Object(
  {
    otaUpdateId: t.Optional(t.Intersect([OTAUpdateIdSchema, t.Unknown()])),
    otaUpdateArn: t.Optional(t.Intersect([OTAUpdateArnSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([OTAUpdateDescriptionSchema, t.Unknown()])),
    targets: t.Optional(t.Intersect([TargetsSchema, t.Unknown()])),
    protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
    awsJobExecutionsRolloutConfig: t.Optional(
      t.Intersect([AwsJobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    awsJobPresignedUrlConfig: t.Optional(
      t.Intersect([AwsJobPresignedUrlConfigSchema, t.Unknown()]),
    ),
    targetSelection: t.Optional(t.Intersect([TargetSelectionSchema, t.Unknown()])),
    otaUpdateFiles: t.Optional(t.Intersect([OTAUpdateFilesSchema, t.Unknown()])),
    otaUpdateStatus: t.Optional(t.Intersect([OTAUpdateStatusSchema, t.Unknown()])),
    awsIotJobId: t.Optional(t.Intersect([AwsIotJobIdSchema, t.Unknown()])),
    awsIotJobArn: t.Optional(t.Intersect([AwsIotJobArnSchema, t.Unknown()])),
    errorInfo: t.Optional(t.Intersect([ErrorInfoSchema, t.Unknown()])),
    additionalParameters: t.Optional(t.Intersect([AdditionalParameterMapSchema, t.Unknown()])),
  },
  { description: 'Information about an OTA update.' },
)

export const GetOTAUpdateResponseSchema = t.Object({
  otaUpdateInfo: t.Optional(t.Intersect([OTAUpdateInfoSchema, t.Unknown()])),
})

export const PercentSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const PercentValueSchema = t.Number({ format: 'double' })

export const PercentPairSchema = t.Object(
  {
    percent: t.Optional(t.Intersect([PercentSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([PercentValueSchema, t.Unknown()])),
  },
  { description: 'Describes the percentile and percentile value.' },
)

export const PercentilesSchema = t.Array(PercentPairSchema)

export const GetPercentilesResponseSchema = t.Object({
  percentiles: t.Optional(t.Intersect([PercentilesSchema, t.Unknown()])),
})

export const GetPolicyResponseSchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    defaultVersionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    generationId: t.Optional(t.Intersect([GenerationIdSchema, t.Unknown()])),
  },
  { description: 'The output from the GetPolicy operation.' },
)

export const GetPolicyVersionResponseSchema = t.Object(
  {
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    policyVersionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
    isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    generationId: t.Optional(t.Intersect([GenerationIdSchema, t.Unknown()])),
  },
  { description: 'The output from the GetPolicyVersion operation.' },
)

export const RegistrationCodeSchema = t.String({
  pattern: '(0x)?[a-fA-F0-9]+',
  minLength: 64,
  maxLength: 64,
})

export const GetRegistrationCodeResponseSchema = t.Object(
  { registrationCode: t.Optional(t.Intersect([RegistrationCodeSchema, t.Unknown()])) },
  { description: 'The output from the GetRegistrationCode operation.' },
)

export const AverageSchema = t.Number({ format: 'double' })

export const SumSchema = t.Number({ format: 'double' })

export const MinimumSchema = t.Number({ format: 'double' })

export const MaximumSchema = t.Number({ format: 'double' })

export const SumOfSquaresSchema = t.Number({ format: 'double' })

export const VarianceSchema = t.Number({ format: 'double' })

export const StdDeviationSchema = t.Number({ format: 'double' })

export const StatisticsSchema = t.Object(
  {
    count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
    average: t.Optional(t.Intersect([AverageSchema, t.Unknown()])),
    sum: t.Optional(t.Intersect([SumSchema, t.Unknown()])),
    minimum: t.Optional(t.Intersect([MinimumSchema, t.Unknown()])),
    maximum: t.Optional(t.Intersect([MaximumSchema, t.Unknown()])),
    sumOfSquares: t.Optional(t.Intersect([SumOfSquaresSchema, t.Unknown()])),
    variance: t.Optional(t.Intersect([VarianceSchema, t.Unknown()])),
    stdDeviation: t.Optional(t.Intersect([StdDeviationSchema, t.Unknown()])),
  },
  {
    description:
      'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
  },
)

export const GetStatisticsResponseSchema = t.Object({
  statistics: t.Optional(t.Intersect([StatisticsSchema, t.Unknown()])),
})

export const RuleArnSchema = t.String()

export const RuleNameSchema = t.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1, maxLength: 128 })

export const TopicRuleSchema = t.Object(
  {
    ruleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    sql: t.Optional(t.Intersect([SQLSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtDateSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    ruleDisabled: t.Optional(t.Intersect([IsDisabledSchema, t.Unknown()])),
    awsIotSqlVersion: t.Optional(t.Intersect([AwsIotSqlVersionSchema, t.Unknown()])),
    errorAction: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  },
  { description: 'Describes a rule.' },
)

export const GetTopicRuleResponseSchema = t.Object(
  {
    ruleArn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
    rule: t.Optional(t.Intersect([TopicRuleSchema, t.Unknown()])),
  },
  { description: 'The output from the GetTopicRule operation.' },
)

export const GetTopicRuleDestinationResponseSchema = t.Object({
  topicRuleDestination: t.Optional(t.Intersect([TopicRuleDestinationSchema, t.Unknown()])),
})

export const DisableAllLogsSchema = t.Boolean()

export const GetV2LoggingOptionsResponseSchema = t.Object({
  roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
  defaultLogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  disableAllLogs: t.Optional(t.Intersect([DisableAllLogsSchema, t.Unknown()])),
})

export const NotConfiguredExceptionSchema = t.Unknown()

export const DeviceDefenderThingNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const ViolationEventAdditionalInfoSchema = t.Object(
  { confidenceLevel: t.Optional(t.Intersect([ConfidenceLevelSchema, t.Unknown()])) },
  { description: ' The details of a violation event. ' },
)

export const VerificationStateSchema = t.UnionEnum(
  ['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'],
  { default: undefined },
)

export const VerificationStateDescriptionSchema = t.String({
  pattern: '[^\\p{Cntrl}]*',
  maxLength: 1000,
})

export const ActiveViolationSchema = t.Object(
  {
    violationId: t.Optional(t.Intersect([ViolationIdSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([DeviceDefenderThingNameSchema, t.Unknown()])),
    securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    behavior: t.Optional(t.Intersect([BehaviorSchema, t.Unknown()])),
    lastViolationValue: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    violationEventAdditionalInfo: t.Optional(
      t.Intersect([ViolationEventAdditionalInfoSchema, t.Unknown()]),
    ),
    verificationState: t.Optional(t.Intersect([VerificationStateSchema, t.Unknown()])),
    verificationStateDescription: t.Optional(
      t.Intersect([VerificationStateDescriptionSchema, t.Unknown()]),
    ),
    lastViolationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    violationStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description: 'Information about an active Device Defender security profile behavior violation.',
  },
)

export const ActiveViolationsSchema = t.Array(ActiveViolationSchema)

export const ListActiveViolationsResponseSchema = t.Object({
  activeViolations: t.Optional(t.Intersect([ActiveViolationsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PolicySchema = t.Object(
  {
    policyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    policyArn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
  },
  { description: 'Describes an IoT policy.' },
)

export const PoliciesSchema = t.Array(PolicySchema)

export const MarkerSchema = t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })

export const ListAttachedPoliciesResponseSchema = t.Object({
  policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
  nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const AuditFindingsSchema = t.Array(AuditFindingSchema)

export const ListAuditFindingsResponseSchema = t.Object({
  findings: t.Optional(t.Intersect([AuditFindingsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AuditMitigationActionsExecutionStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'],
  { default: undefined },
)

export const AuditMitigationActionExecutionMetadataSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
    findingId: t.Optional(t.Intersect([FindingIdSchema, t.Unknown()])),
    actionName: t.Optional(t.Intersect([MitigationActionNameSchema, t.Unknown()])),
    actionId: t.Optional(t.Intersect([MitigationActionIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AuditMitigationActionsExecutionStatusSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
  },
)

export const AuditMitigationActionExecutionMetadataListSchema = t.Array(
  AuditMitigationActionExecutionMetadataSchema,
)

export const ListAuditMitigationActionsExecutionsResponseSchema = t.Object({
  actionsExecutions: t.Optional(
    t.Intersect([AuditMitigationActionExecutionMetadataListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AuditMitigationActionsTaskMetadataSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    taskStatus: t.Optional(t.Intersect([AuditMitigationActionsTaskStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
  },
)

export const AuditMitigationActionsTaskMetadataListSchema = t.Array(
  AuditMitigationActionsTaskMetadataSchema,
)

export const ListAuditMitigationActionsTasksResponseSchema = t.Object({
  tasks: t.Optional(t.Intersect([AuditMitigationActionsTaskMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AuditSuppressionSchema = t.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    suppressIndefinitely: t.Optional(t.Intersect([SuppressIndefinitelySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AuditDescriptionSchema, t.Unknown()])),
  },
  { description: ' Filters out specific findings of a Device Defender audit. ' },
)

export const AuditSuppressionListSchema = t.Array(AuditSuppressionSchema)

export const ListAuditSuppressionsResponseSchema = t.Object({
  suppressions: t.Optional(t.Intersect([AuditSuppressionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AuditTaskMetadataSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
    taskStatus: t.Optional(t.Intersect([AuditTaskStatusSchema, t.Unknown()])),
    taskType: t.Optional(t.Intersect([AuditTaskTypeSchema, t.Unknown()])),
  },
  { description: 'The audits that were performed.' },
)

export const AuditTaskMetadataListSchema = t.Array(AuditTaskMetadataSchema)

export const ListAuditTasksResponseSchema = t.Object({
  tasks: t.Optional(t.Intersect([AuditTaskMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AuthorizerSummarySchema = t.Object(
  {
    authorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
    authorizerArn: t.Optional(t.Intersect([AuthorizerArnSchema, t.Unknown()])),
  },
  { description: 'The authorizer summary.' },
)

export const AuthorizersSchema = t.Array(AuthorizerSummarySchema)

export const ListAuthorizersResponseSchema = t.Object({
  authorizers: t.Optional(t.Intersect([AuthorizersSchema, t.Unknown()])),
  nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const BillingGroupNameAndArnListSchema = t.Array(GroupNameAndArnSchema)

export const ListBillingGroupsResponseSchema = t.Object({
  billingGroups: t.Optional(t.Intersect([BillingGroupNameAndArnListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const CACertificateSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CACertificateStatusSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A CA certificate.' },
)

export const CACertificatesSchema = t.Array(CACertificateSchema)

export const ListCACertificatesResponseSchema = t.Object(
  {
    certificates: t.Optional(t.Intersect([CACertificatesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output from the ListCACertificates operation.' },
)

export const CertificateSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
    certificateMode: t.Optional(t.Intersect([CertificateModeSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Information about a certificate.' },
)

export const CertificatesSchema = t.Array(CertificateSchema)

export const ListCertificatesResponseSchema = t.Object(
  {
    certificates: t.Optional(t.Intersect([CertificatesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output of the ListCertificates operation.' },
)

export const ListCertificatesByCAResponseSchema = t.Object(
  {
    certificates: t.Optional(t.Intersect([CertificatesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output of the ListCertificatesByCA operation.' },
)

export const MetricNamesSchema = t.Array(MetricNameSchema)

export const ListCustomMetricsResponseSchema = t.Object({
  metricNames: t.Optional(t.Intersect([MetricNamesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DetectMitigationActionExecutionStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'SKIPPED'],
  { default: undefined },
)

export const DetectMitigationActionExecutionErrorCodeSchema = t.String()

export const DetectMitigationActionExecutionSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
    violationId: t.Optional(t.Intersect([ViolationIdSchema, t.Unknown()])),
    actionName: t.Optional(t.Intersect([MitigationActionNameSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([DeviceDefenderThingNameSchema, t.Unknown()])),
    executionStartDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    executionEndDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DetectMitigationActionExecutionStatusSchema, t.Unknown()])),
    errorCode: t.Optional(
      t.Intersect([DetectMitigationActionExecutionErrorCodeSchema, t.Unknown()]),
    ),
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: ' Describes which mitigation actions should be executed. ' },
)

export const DetectMitigationActionExecutionListSchema = t.Array(
  DetectMitigationActionExecutionSchema,
)

export const ListDetectMitigationActionsExecutionsResponseSchema = t.Object({
  actionsExecutions: t.Optional(
    t.Intersect([DetectMitigationActionExecutionListSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DetectMitigationActionsTaskSummaryListSchema = t.Array(
  DetectMitigationActionsTaskSummarySchema,
)

export const ListDetectMitigationActionsTasksResponseSchema = t.Object({
  tasks: t.Optional(t.Intersect([DetectMitigationActionsTaskSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DimensionNamesSchema = t.Array(DimensionNameSchema)

export const ListDimensionsResponseSchema = t.Object({
  dimensionNames: t.Optional(t.Intersect([DimensionNamesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DomainConfigurationSummarySchema = t.Object(
  {
    domainConfigurationName: t.Optional(
      t.Intersect([ReservedDomainConfigurationNameSchema, t.Unknown()]),
    ),
    domainConfigurationArn: t.Optional(t.Intersect([DomainConfigurationArnSchema, t.Unknown()])),
    serviceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
  },
)

export const DomainConfigurationsSchema = t.Array(DomainConfigurationSummarySchema)

export const ListDomainConfigurationsResponseSchema = t.Object({
  domainConfigurations: t.Optional(t.Intersect([DomainConfigurationsSchema, t.Unknown()])),
  nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const FleetMetricNameAndArnSchema = t.Object(
  {
    metricName: t.Optional(t.Intersect([FleetMetricNameSchema, t.Unknown()])),
    metricArn: t.Optional(t.Intersect([FleetMetricArnSchema, t.Unknown()])),
  },
  { description: 'The name and ARN of a fleet metric.' },
)

export const FleetMetricNameAndArnListSchema = t.Array(FleetMetricNameAndArnSchema)

export const ListFleetMetricsResponseSchema = t.Object({
  fleetMetrics: t.Optional(t.Intersect([FleetMetricNameAndArnListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const IndexNamesListSchema = t.Array(IndexNameSchema)

export const ListIndicesResponseSchema = t.Object({
  indexNames: t.Optional(t.Intersect([IndexNamesListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RetryAttemptSchema = t.Integer({ maximum: 9007199254740991 })

export const JobExecutionSummarySchema = t.Object(
  {
    status: t.Optional(t.Intersect([JobExecutionStatusSchema, t.Unknown()])),
    queuedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    executionNumber: t.Optional(t.Intersect([ExecutionNumberSchema, t.Unknown()])),
    retryAttempt: t.Optional(t.Intersect([RetryAttemptSchema, t.Unknown()])),
  },
  { description: 'The job execution summary.' },
)

export const JobExecutionSummaryForJobSchema = t.Object(
  {
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    jobExecutionSummary: t.Optional(t.Intersect([JobExecutionSummarySchema, t.Unknown()])),
  },
  { description: 'Contains a summary of information about job executions for a specific job.' },
)

export const JobExecutionSummaryForJobListSchema = t.Array(JobExecutionSummaryForJobSchema)

export const ListJobExecutionsForJobResponseSchema = t.Object({
  executionSummaries: t.Optional(t.Intersect([JobExecutionSummaryForJobListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobExecutionSummaryForThingSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    jobExecutionSummary: t.Optional(t.Intersect([JobExecutionSummarySchema, t.Unknown()])),
  },
  { description: 'The job execution summary for a thing.' },
)

export const JobExecutionSummaryForThingListSchema = t.Array(JobExecutionSummaryForThingSchema)

export const ListJobExecutionsForThingResponseSchema = t.Object({
  executionSummaries: t.Optional(t.Intersect([JobExecutionSummaryForThingListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobTemplateSummarySchema = t.Object(
  {
    jobTemplateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
    jobTemplateId: t.Optional(t.Intersect([JobTemplateIdSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about the job template.' },
)

export const JobTemplateSummaryListSchema = t.Array(JobTemplateSummarySchema)

export const ListJobTemplatesResponseSchema = t.Object({
  jobTemplates: t.Optional(t.Intersect([JobTemplateSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobSummarySchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    thingGroupId: t.Optional(t.Intersect([ThingGroupIdSchema, t.Unknown()])),
    targetSelection: t.Optional(t.Intersect([TargetSelectionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    completedAt: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    isConcurrent: t.Optional(t.Intersect([BooleanWrapperObjectSchema, t.Unknown()])),
  },
  { description: 'The job summary.' },
)

export const JobSummaryListSchema = t.Array(JobSummarySchema)

export const ListJobsResponseSchema = t.Object({
  jobs: t.Optional(t.Intersect([JobSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ManagedJobTemplateSummarySchema = t.Object(
  {
    templateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
    templateName: t.Optional(t.Intersect([ManagedJobTemplateNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    environments: t.Optional(t.Intersect([EnvironmentsSchema, t.Unknown()])),
    templateVersion: t.Optional(t.Intersect([ManagedTemplateVersionSchema, t.Unknown()])),
  },
  { description: 'An object that contains information about the managed template.' },
)

export const ManagedJobTemplatesSummaryListSchema = t.Array(ManagedJobTemplateSummarySchema)

export const ListManagedJobTemplatesResponseSchema = t.Object({
  managedJobTemplates: t.Optional(t.Intersect([ManagedJobTemplatesSummaryListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MetricDatumSchema = t.Object(
  {
    timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  },
  { description: 'A metric.' },
)

export const MetricDatumListSchema = t.Array(MetricDatumSchema)

export const ListMetricValuesResponseSchema = t.Object({
  metricDatumList: t.Optional(t.Intersect([MetricDatumListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MitigationActionIdentifierSchema = t.Object(
  {
    actionName: t.Optional(t.Intersect([MitigationActionNameSchema, t.Unknown()])),
    actionArn: t.Optional(t.Intersect([MitigationActionArnSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
  },
)

export const MitigationActionIdentifierListSchema = t.Array(MitigationActionIdentifierSchema)

export const ListMitigationActionsResponseSchema = t.Object({
  actionIdentifiers: t.Optional(t.Intersect([MitigationActionIdentifierListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OTAUpdateSummarySchema = t.Object(
  {
    otaUpdateId: t.Optional(t.Intersect([OTAUpdateIdSchema, t.Unknown()])),
    otaUpdateArn: t.Optional(t.Intersect([OTAUpdateArnSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'An OTA update summary.' },
)

export const OTAUpdatesSummarySchema = t.Array(OTAUpdateSummarySchema)

export const ListOTAUpdatesResponseSchema = t.Object({
  otaUpdates: t.Optional(t.Intersect([OTAUpdatesSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const OutgoingCertificateSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    transferredTo: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    transferDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    transferMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A certificate that has been transferred but not yet accepted.' },
)

export const OutgoingCertificatesSchema = t.Array(OutgoingCertificateSchema)

export const ListOutgoingCertificatesResponseSchema = t.Object(
  {
    outgoingCertificates: t.Optional(t.Intersect([OutgoingCertificatesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output from the ListOutgoingCertificates operation.' },
)

export const ListPoliciesResponseSchema = t.Object(
  {
    policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output from the ListPolicies operation.' },
)

export const PrincipalArnSchema = t.String()

export const PrincipalsSchema = t.Array(PrincipalArnSchema)

export const ListPolicyPrincipalsResponseSchema = t.Object(
  {
    principals: t.Optional(t.Intersect([PrincipalsSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output from the ListPolicyPrincipals operation.' },
)

export const PolicyVersionSchema = t.Object(
  {
    versionId: t.Optional(t.Intersect([PolicyVersionIdSchema, t.Unknown()])),
    isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
    createDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Describes a policy version.' },
)

export const PolicyVersionsSchema = t.Array(PolicyVersionSchema)

export const ListPolicyVersionsResponseSchema = t.Object(
  { policyVersions: t.Optional(t.Intersect([PolicyVersionsSchema, t.Unknown()])) },
  { description: 'The output from the ListPolicyVersions operation.' },
)

export const ListPrincipalPoliciesResponseSchema = t.Object(
  {
    policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
    nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { description: 'The output from the ListPrincipalPolicies operation.' },
)

export const ThingNameListSchema = t.Array(ThingNameSchema)

export const ListPrincipalThingsResponseSchema = t.Object(
  {
    things: t.Optional(t.Intersect([ThingNameListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output from the ListPrincipalThings operation.' },
)

export const ProvisioningTemplateVersionSummarySchema = t.Object(
  {
    versionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    isDefaultVersion: t.Optional(t.Intersect([IsDefaultVersionSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a fleet provision template version.' },
)

export const ProvisioningTemplateVersionListingSchema = t.Array(
  ProvisioningTemplateVersionSummarySchema,
)

export const ListProvisioningTemplateVersionsResponseSchema = t.Object({
  versions: t.Optional(t.Intersect([ProvisioningTemplateVersionListingSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ProvisioningTemplateSummarySchema = t.Object(
  {
    templateArn: t.Optional(t.Intersect([TemplateArnSchema, t.Unknown()])),
    templateName: t.Optional(t.Intersect([TemplateNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([TemplateDescriptionSchema, t.Unknown()])),
    creationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    lastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TemplateTypeSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a provisioning template.' },
)

export const ProvisioningTemplateListingSchema = t.Array(ProvisioningTemplateSummarySchema)

export const ListProvisioningTemplatesResponseSchema = t.Object({
  templates: t.Optional(t.Intersect([ProvisioningTemplateListingSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListRelatedResourcesForAuditFindingResponseSchema = t.Object({
  relatedResources: t.Optional(t.Intersect([RelatedResourcesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RoleAliasesSchema = t.Array(RoleAliasSchema)

export const ListRoleAliasesResponseSchema = t.Object({
  roleAliases: t.Optional(t.Intersect([RoleAliasesSchema, t.Unknown()])),
  nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const ScheduledAuditMetadataSchema = t.Object(
  {
    scheduledAuditName: t.Optional(t.Intersect([ScheduledAuditNameSchema, t.Unknown()])),
    scheduledAuditArn: t.Optional(t.Intersect([ScheduledAuditArnSchema, t.Unknown()])),
    frequency: t.Optional(t.Intersect([AuditFrequencySchema, t.Unknown()])),
    dayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
    dayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
  },
  { description: 'Information about the scheduled audit.' },
)

export const ScheduledAuditMetadataListSchema = t.Array(ScheduledAuditMetadataSchema)

export const ListScheduledAuditsResponseSchema = t.Object({
  scheduledAudits: t.Optional(t.Intersect([ScheduledAuditMetadataListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SecurityProfileIdentifierSchema = t.Object(
  {
    name: t.Intersect([SecurityProfileNameSchema, t.Unknown()]),
    arn: t.Intersect([SecurityProfileArnSchema, t.Unknown()]),
  },
  { description: 'Identifying information for a Device Defender security profile.' },
)

export const SecurityProfileIdentifiersSchema = t.Array(SecurityProfileIdentifierSchema)

export const ListSecurityProfilesResponseSchema = t.Object({
  securityProfileIdentifiers: t.Optional(
    t.Intersect([SecurityProfileIdentifiersSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const SecurityProfileTargetArnSchema = t.String()

export const SecurityProfileTargetSchema = t.Object(
  { arn: t.Intersect([SecurityProfileTargetArnSchema, t.Unknown()]) },
  {
    description: 'A target to which an alert is sent when a security profile behavior is violated.',
  },
)

export const SecurityProfileTargetMappingSchema = t.Object(
  {
    securityProfileIdentifier: t.Optional(
      t.Intersect([SecurityProfileIdentifierSchema, t.Unknown()]),
    ),
    target: t.Optional(t.Intersect([SecurityProfileTargetSchema, t.Unknown()])),
  },
  { description: 'Information about a security profile and the target associated with it.' },
)

export const SecurityProfileTargetMappingsSchema = t.Array(SecurityProfileTargetMappingSchema)

export const ListSecurityProfilesForTargetResponseSchema = t.Object({
  securityProfileTargetMappings: t.Optional(
    t.Intersect([SecurityProfileTargetMappingsSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const StreamSummarySchema = t.Object(
  {
    streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
    streamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
    streamVersion: t.Optional(t.Intersect([StreamVersionSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
  },
  { description: 'A summary of a stream.' },
)

export const StreamsSummarySchema = t.Array(StreamSummarySchema)

export const ListStreamsResponseSchema = t.Object({
  streams: t.Optional(t.Intersect([StreamsSummarySchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PolicyTargetSchema = t.String()

export const PolicyTargetsSchema = t.Array(PolicyTargetSchema)

export const ListTargetsForPolicyResponseSchema = t.Object({
  targets: t.Optional(t.Intersect([PolicyTargetsSchema, t.Unknown()])),
  nextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const SecurityProfileTargetsSchema = t.Array(SecurityProfileTargetSchema)

export const ListTargetsForSecurityProfileResponseSchema = t.Object({
  securityProfileTargets: t.Optional(t.Intersect([SecurityProfileTargetsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListThingGroupsResponseSchema = t.Object({
  thingGroups: t.Optional(t.Intersect([ThingGroupNameAndArnListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListThingGroupsForThingResponseSchema = t.Object({
  thingGroups: t.Optional(t.Intersect([ThingGroupNameAndArnListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListThingPrincipalsResponseSchema = t.Object(
  {
    principals: t.Optional(t.Intersect([PrincipalsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output from the ListThingPrincipals operation.' },
)

export const S3FileUrlSchema = t.String({ maxLength: 65535 })

export const S3FileUrlListSchema = t.Array(S3FileUrlSchema)

export const ReportTypeSchema = t.UnionEnum(['ERRORS', 'RESULTS'], { default: undefined })

export const ListThingRegistrationTaskReportsResponseSchema = t.Object({
  resourceLinks: t.Optional(t.Intersect([S3FileUrlListSchema, t.Unknown()])),
  reportType: t.Optional(t.Intersect([ReportTypeSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TaskIdListSchema = t.Array(TaskIdSchema)

export const ListThingRegistrationTasksResponseSchema = t.Object({
  taskIds: t.Optional(t.Intersect([TaskIdListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ThingTypeDefinitionSchema = t.Object(
  {
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    thingTypeArn: t.Optional(t.Intersect([ThingTypeArnSchema, t.Unknown()])),
    thingTypeProperties: t.Optional(t.Intersect([ThingTypePropertiesSchema, t.Unknown()])),
    thingTypeMetadata: t.Optional(t.Intersect([ThingTypeMetadataSchema, t.Unknown()])),
  },
  { description: 'The definition of the thing type, including thing type name and description.' },
)

export const ThingTypeListSchema = t.Array(ThingTypeDefinitionSchema)

export const ListThingTypesResponseSchema = t.Object(
  {
    thingTypes: t.Optional(t.Intersect([ThingTypeListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output for the ListThingTypes operation.' },
)

export const ThingAttributeSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  {
    description:
      'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
  },
)

export const ThingAttributeListSchema = t.Array(ThingAttributeSchema)

export const ListThingsResponseSchema = t.Object(
  {
    things: t.Optional(t.Intersect([ThingAttributeListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output from the ListThings operation.' },
)

export const ListThingsInBillingGroupResponseSchema = t.Object({
  things: t.Optional(t.Intersect([ThingNameListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListThingsInThingGroupResponseSchema = t.Object({
  things: t.Optional(t.Intersect([ThingNameListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HttpUrlDestinationSummarySchema = t.Object(
  { confirmationUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])) },
  { description: 'Information about an HTTP URL destination.' },
)

export const VpcDestinationSummarySchema = t.Object(
  {
    subnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
    securityGroups: t.Optional(t.Intersect([SecurityGroupListSchema, t.Unknown()])),
    vpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
  },
  { description: 'The summary of a virtual private cloud (VPC) destination.' },
)

export const TopicRuleDestinationSummarySchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TopicRuleDestinationStatusSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtDateSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([LastUpdatedAtDateSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    httpUrlSummary: t.Optional(t.Intersect([HttpUrlDestinationSummarySchema, t.Unknown()])),
    vpcDestinationSummary: t.Optional(t.Intersect([VpcDestinationSummarySchema, t.Unknown()])),
  },
  { description: 'Information about the topic rule destination.' },
)

export const TopicRuleDestinationSummariesSchema = t.Array(TopicRuleDestinationSummarySchema)

export const ListTopicRuleDestinationsResponseSchema = t.Object({
  destinationSummaries: t.Optional(t.Intersect([TopicRuleDestinationSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TopicRuleListItemSchema = t.Object(
  {
    ruleArn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
    ruleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    topicPattern: t.Optional(t.Intersect([TopicPatternSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([CreatedAtDateSchema, t.Unknown()])),
    ruleDisabled: t.Optional(t.Intersect([IsDisabledSchema, t.Unknown()])),
  },
  { description: 'Describes a rule.' },
)

export const TopicRuleListSchema = t.Array(TopicRuleListItemSchema)

export const ListTopicRulesResponseSchema = t.Object(
  {
    rules: t.Optional(t.Intersect([TopicRuleListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The output from the ListTopicRules operation.' },
)

export const LogTargetTypeSchema = t.UnionEnum(
  ['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'],
  { default: undefined },
)

export const LogTargetNameSchema = t.String()

export const LogTargetSchema = t.Object(
  {
    targetType: t.Intersect([LogTargetTypeSchema, t.Unknown()]),
    targetName: t.Optional(t.Intersect([LogTargetNameSchema, t.Unknown()])),
  },
  { description: 'A log target.' },
)

export const LogTargetConfigurationSchema = t.Object(
  {
    logTarget: t.Optional(t.Intersect([LogTargetSchema, t.Unknown()])),
    logLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  { description: 'The target configuration.' },
)

export const LogTargetConfigurationsSchema = t.Array(LogTargetConfigurationSchema)

export const ListV2LoggingLevelsResponseSchema = t.Object({
  logTargetConfigurations: t.Optional(t.Intersect([LogTargetConfigurationsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ViolationEventTypeSchema = t.UnionEnum(
  ['in-alarm', 'alarm-cleared', 'alarm-invalidated'],
  { default: undefined },
)

export const ViolationEventSchema = t.Object(
  {
    violationId: t.Optional(t.Intersect([ViolationIdSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([DeviceDefenderThingNameSchema, t.Unknown()])),
    securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
    behavior: t.Optional(t.Intersect([BehaviorSchema, t.Unknown()])),
    metricValue: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
    violationEventAdditionalInfo: t.Optional(
      t.Intersect([ViolationEventAdditionalInfoSchema, t.Unknown()]),
    ),
    violationEventType: t.Optional(t.Intersect([ViolationEventTypeSchema, t.Unknown()])),
    verificationState: t.Optional(t.Intersect([VerificationStateSchema, t.Unknown()])),
    verificationStateDescription: t.Optional(
      t.Intersect([VerificationStateDescriptionSchema, t.Unknown()]),
    ),
    violationEventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about a Device Defender security profile behavior violation.' },
)

export const ViolationEventsSchema = t.Array(ViolationEventSchema)

export const ListViolationEventsResponseSchema = t.Object({
  violationEvents: t.Optional(t.Intersect([ViolationEventsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PutVerificationStateOnViolationResponseSchema = t.Object({})

export const RegisterCACertificateResponseSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
  },
  { description: 'The output from the RegisterCACertificateResponse operation.' },
)

export const RegistrationCodeValidationExceptionSchema = t.Unknown()

export const RegisterCertificateResponseSchema = t.Object(
  {
    certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
    certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
  },
  { description: 'The output from the RegisterCertificate operation.' },
)

export const CertificateConflictExceptionSchema = t.Unknown()

export const RegisterCertificateWithoutCAResponseSchema = t.Object({
  certificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])),
  certificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String()

export const ResourceArnsSchema = t.Record(t.String(), ResourceArnSchema)

export const RegisterThingResponseSchema = t.Object({
  certificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
  resourceArns: t.Optional(t.Intersect([ResourceArnsSchema, t.Unknown()])),
})

export const ResourceRegistrationFailureExceptionSchema = t.Unknown()

export const RemoveThingFromBillingGroupResponseSchema = t.Object({})

export const RemoveThingFromThingGroupResponseSchema = t.Object({})

export const ThingGroupNameListSchema = t.Array(ThingGroupNameSchema)

export const JsonDocumentSchema = t.String()

export const ConnectivityTimestampSchema = t.Integer({ maximum: 9007199254740991 })

export const DisconnectReasonSchema = t.String()

export const ThingConnectivitySchema = t.Object(
  {
    connected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    timestamp: t.Optional(t.Intersect([ConnectivityTimestampSchema, t.Unknown()])),
    disconnectReason: t.Optional(t.Intersect([DisconnectReasonSchema, t.Unknown()])),
  },
  { description: 'The connectivity status of the thing.' },
)

export const ThingDocumentSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingId: t.Optional(t.Intersect([ThingIdSchema, t.Unknown()])),
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    thingGroupNames: t.Optional(t.Intersect([ThingGroupNameListSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    shadow: t.Optional(t.Intersect([JsonDocumentSchema, t.Unknown()])),
    deviceDefender: t.Optional(t.Intersect([JsonDocumentSchema, t.Unknown()])),
    connectivity: t.Optional(t.Intersect([ThingConnectivitySchema, t.Unknown()])),
  },
  { description: 'The thing search index document.' },
)

export const ThingDocumentListSchema = t.Array(ThingDocumentSchema)

export const ThingGroupDocumentSchema = t.Object(
  {
    thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    thingGroupId: t.Optional(t.Intersect([ThingGroupIdSchema, t.Unknown()])),
    thingGroupDescription: t.Optional(t.Intersect([ThingGroupDescriptionSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    parentGroupNames: t.Optional(t.Intersect([ThingGroupNameListSchema, t.Unknown()])),
  },
  { description: 'The thing group search index document.' },
)

export const ThingGroupDocumentListSchema = t.Array(ThingGroupDocumentSchema)

export const SearchIndexResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  things: t.Optional(t.Intersect([ThingDocumentListSchema, t.Unknown()])),
  thingGroups: t.Optional(t.Intersect([ThingGroupDocumentListSchema, t.Unknown()])),
})

export const SetDefaultAuthorizerResponseSchema = t.Object({
  authorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
  authorizerArn: t.Optional(t.Intersect([AuthorizerArnSchema, t.Unknown()])),
})

export const StartAuditMitigationActionsTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
})

export const TaskAlreadyExistsExceptionSchema = t.Unknown()

export const StartDetectMitigationActionsTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([MitigationActionsTaskIdSchema, t.Unknown()])),
})

export const StartOnDemandAuditTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
})

export const StartThingRegistrationTaskResponseSchema = t.Object({
  taskId: t.Optional(t.Intersect([TaskIdSchema, t.Unknown()])),
})

export const StopThingRegistrationTaskResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const ActionTypeSchema = t.UnionEnum(['PUBLISH', 'SUBSCRIBE', 'RECEIVE', 'CONNECT'], {
  default: undefined,
})

export const ResourceSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 2048 })

export const ResourcesSchema = t.Array(ResourceSchema)

export const AuthInfoSchema = t.Object(
  {
    actionType: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    resources: t.Intersect([ResourcesSchema, t.Unknown()]),
  },
  { description: 'A collection of authorization information.' },
)

export const AllowedSchema = t.Object(
  { policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])) },
  { description: 'Contains information that allowed the authorization.' },
)

export const ImplicitDenySchema = t.Object(
  { policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])) },
  {
    description:
      "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
  },
)

export const ExplicitDenySchema = t.Object(
  { policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])) },
  { description: 'Information that explicitly denies authorization.' },
)

export const DeniedSchema = t.Object(
  {
    implicitDeny: t.Optional(t.Intersect([ImplicitDenySchema, t.Unknown()])),
    explicitDeny: t.Optional(t.Intersect([ExplicitDenySchema, t.Unknown()])),
  },
  { description: 'Contains information that denied the authorization.' },
)

export const AuthDecisionSchema = t.UnionEnum(['ALLOWED', 'EXPLICIT_DENY', 'IMPLICIT_DENY'], {
  default: undefined,
})

export const MissingContextValueSchema = t.String()

export const MissingContextValuesSchema = t.Array(MissingContextValueSchema)

export const AuthResultSchema = t.Object(
  {
    authInfo: t.Optional(t.Intersect([AuthInfoSchema, t.Unknown()])),
    allowed: t.Optional(t.Intersect([AllowedSchema, t.Unknown()])),
    denied: t.Optional(t.Intersect([DeniedSchema, t.Unknown()])),
    authDecision: t.Optional(t.Intersect([AuthDecisionSchema, t.Unknown()])),
    missingContextValues: t.Optional(t.Intersect([MissingContextValuesSchema, t.Unknown()])),
  },
  { description: 'The authorizer result.' },
)

export const AuthResultsSchema = t.Array(AuthResultSchema)

export const TestAuthorizationResponseSchema = t.Object({
  authResults: t.Optional(t.Intersect([AuthResultsSchema, t.Unknown()])),
})

export const IsAuthenticatedSchema = t.Boolean()

export const PrincipalIdSchema = t.String({ pattern: '[a-zA-Z0-9]+', minLength: 1, maxLength: 128 })

export const PolicyDocumentsSchema = t.Array(PolicyDocumentSchema)

export const SecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TestInvokeAuthorizerResponseSchema = t.Object({
  isAuthenticated: t.Optional(t.Intersect([IsAuthenticatedSchema, t.Unknown()])),
  principalId: t.Optional(t.Intersect([PrincipalIdSchema, t.Unknown()])),
  policyDocuments: t.Optional(t.Intersect([PolicyDocumentsSchema, t.Unknown()])),
  refreshAfterInSeconds: t.Optional(t.Intersect([SecondsSchema, t.Unknown()])),
  disconnectAfterInSeconds: t.Optional(t.Intersect([SecondsSchema, t.Unknown()])),
})

export const HttpHeaderValueSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 8192,
})

export const HttpHeadersSchema = t.Record(t.String(), HttpHeaderValueSchema)

export const HttpQueryStringSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export const MqttUsernameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 65535 })

export const MqttPasswordSchema = t.String({ minLength: 1, maxLength: 65535 })

export const MqttClientIdSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 65535 })

export const ServerNameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 253 })

export const InvalidResponseExceptionSchema = t.Unknown()

export const TransferCertificateResponseSchema = t.Object(
  { transferredCertificateArn: t.Optional(t.Intersect([CertificateArnSchema, t.Unknown()])) },
  { description: 'The output from the TransferCertificate operation.' },
)

export const TransferConflictExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const UpdateAccountAuditConfigurationResponseSchema = t.Object({})

export const UpdateAuditSuppressionResponseSchema = t.Object({})

export const UpdateAuthorizerResponseSchema = t.Object({
  authorizerName: t.Optional(t.Intersect([AuthorizerNameSchema, t.Unknown()])),
  authorizerArn: t.Optional(t.Intersect([AuthorizerArnSchema, t.Unknown()])),
})

export const UpdateBillingGroupResponseSchema = t.Object({
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const UpdateCustomMetricResponseSchema = t.Object({
  metricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  metricArn: t.Optional(t.Intersect([CustomMetricArnSchema, t.Unknown()])),
  metricType: t.Optional(t.Intersect([CustomMetricTypeSchema, t.Unknown()])),
  displayName: t.Optional(t.Intersect([CustomMetricDisplayNameSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateDimensionResponseSchema = t.Object({
  name: t.Optional(t.Intersect([DimensionNameSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([DimensionArnSchema, t.Unknown()])),
  type: t.Optional(t.Intersect([DimensionTypeSchema, t.Unknown()])),
  stringValues: t.Optional(t.Intersect([DimensionStringValuesSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateDomainConfigurationResponseSchema = t.Object({
  domainConfigurationName: t.Optional(
    t.Intersect([ReservedDomainConfigurationNameSchema, t.Unknown()]),
  ),
  domainConfigurationArn: t.Optional(t.Intersect([DomainConfigurationArnSchema, t.Unknown()])),
})

export const UpdateDynamicThingGroupResponseSchema = t.Object({
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const UpdateEventConfigurationsResponseSchema = t.Object({})

export const UpdateIndexingConfigurationResponseSchema = t.Object({})

export const UpdateMitigationActionResponseSchema = t.Object({
  actionArn: t.Optional(t.Intersect([MitigationActionArnSchema, t.Unknown()])),
  actionId: t.Optional(t.Intersect([MitigationActionIdSchema, t.Unknown()])),
})

export const UpdateProvisioningTemplateResponseSchema = t.Object({})

export const UpdateRoleAliasResponseSchema = t.Object({
  roleAlias: t.Optional(t.Intersect([RoleAliasSchema, t.Unknown()])),
  roleAliasArn: t.Optional(t.Intersect([RoleAliasArnSchema, t.Unknown()])),
})

export const UpdateScheduledAuditResponseSchema = t.Object({
  scheduledAuditArn: t.Optional(t.Intersect([ScheduledAuditArnSchema, t.Unknown()])),
})

export const UpdateSecurityProfileResponseSchema = t.Object({
  securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
  securityProfileArn: t.Optional(t.Intersect([SecurityProfileArnSchema, t.Unknown()])),
  securityProfileDescription: t.Optional(
    t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()]),
  ),
  behaviors: t.Optional(t.Intersect([BehaviorsSchema, t.Unknown()])),
  alertTargets: t.Optional(t.Intersect([AlertTargetsSchema, t.Unknown()])),
  additionalMetricsToRetain: t.Optional(
    t.Intersect([AdditionalMetricsToRetainListSchema, t.Unknown()]),
  ),
  additionalMetricsToRetainV2: t.Optional(
    t.Intersect([AdditionalMetricsToRetainV2ListSchema, t.Unknown()]),
  ),
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  creationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  lastModifiedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateStreamResponseSchema = t.Object({
  streamId: t.Optional(t.Intersect([StreamIdSchema, t.Unknown()])),
  streamArn: t.Optional(t.Intersect([StreamArnSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
  streamVersion: t.Optional(t.Intersect([StreamVersionSchema, t.Unknown()])),
})

export const UpdateThingResponseSchema = t.Object(
  {},
  { description: 'The output from the UpdateThing operation.' },
)

export const UpdateThingGroupResponseSchema = t.Object({
  version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
})

export const UpdateThingGroupsForThingResponseSchema = t.Object({})

export const UpdateTopicRuleDestinationResponseSchema = t.Object({})

export const ValidSchema = t.Boolean()

export const ValidationErrorSchema = t.Object(
  { errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  { description: 'Information about an error found in a behavior specification.' },
)

export const ValidationErrorsSchema = t.Array(ValidationErrorSchema)

export const ValidateSecurityProfileBehaviorsResponseSchema = t.Object({
  valid: t.Optional(t.Intersect([ValidSchema, t.Unknown()])),
  validationErrors: t.Optional(t.Intersect([ValidationErrorsSchema, t.Unknown()])),
})

export const SetAsActiveSchema = t.Boolean()

export const AcceptCertificateTransferRequestSchema = t.Object(
  {},
  {
    title: 'AcceptCertificateTransferRequest',
    description: 'The input for the AcceptCertificateTransfer operation.',
  },
)

export const AddThingToBillingGroupRequestSchema = t.Object(
  {
    billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
    billingGroupArn: t.Optional(t.Intersect([BillingGroupArnSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
  },
  { title: 'AddThingToBillingGroupRequest' },
)

export const OverrideDynamicGroupsSchema = t.Boolean()

export const AddThingToThingGroupRequestSchema = t.Object(
  {
    thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    thingGroupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
    overrideDynamicGroups: t.Optional(t.Intersect([OverrideDynamicGroupsSchema, t.Unknown()])),
  },
  { title: 'AddThingToThingGroupRequest' },
)

export const AlertTargetTypeSchema = t.Literal('SNS', {
  description: 'The type of alert target: one of "SNS".',
})

export const AllowAutoRegistrationSchema = t.Boolean()

export const AscendingOrderSchema = t.Boolean()

export const AssociateTargetsWithJobRequestSchema = t.Object(
  {
    targets: t.Intersect([JobTargetsSchema, t.Unknown()]),
    comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
  },
  { title: 'AssociateTargetsWithJobRequest' },
)

export const AttachPolicyRequestSchema = t.Object(
  { target: t.Intersect([PolicyTargetSchema, t.Unknown()]) },
  { title: 'AttachPolicyRequest' },
)

export const PrincipalSchema = t.String()

export const AttachPrincipalPolicyRequestSchema = t.Object(
  {},
  {
    title: 'AttachPrincipalPolicyRequest',
    description: 'The input for the AttachPrincipalPolicy operation.',
  },
)

export const AttachSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'AttachSecurityProfileRequest' },
)

export const AttachThingPrincipalRequestSchema = t.Object(
  {},
  {
    title: 'AttachThingPrincipalRequest',
    description: 'The input for the AttachThingPrincipal operation.',
  },
)

export const AttributeKeySchema = t.String()

export const AuditNotificationTypeSchema = t.Literal('SNS')

export const AuthInfosSchema = t.Array(AuthInfoSchema, { minItems: 1, maxItems: 10 })

export const AwsJobAbortConfigSchema = t.Object(
  { abortCriteriaList: t.Intersect([AwsJobAbortCriteriaListSchema, t.Unknown()]) },
  { description: 'The criteria that determine when and how a job abort takes place.' },
)

export const AwsJobTimeoutConfigSchema = t.Object(
  {
    inProgressTimeoutInMinutes: t.Optional(
      t.Intersect([AwsJobTimeoutInProgressTimeoutInMinutesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  },
)

export const BehaviorCriteriaTypeSchema = t.UnionEnum(
  ['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'],
  { default: undefined },
)

export const BucketsAggregationTypeSchema = t.Object(
  { termsAggregation: t.Optional(t.Intersect([TermsAggregationSchema, t.Unknown()])) },
  { description: 'The type of bucketed aggregation performed.' },
)

export const CancelAuditMitigationActionsTaskRequestSchema = t.Object(
  {},
  { title: 'CancelAuditMitigationActionsTaskRequest' },
)

export const CancelAuditTaskRequestSchema = t.Object({}, { title: 'CancelAuditTaskRequest' })

export const CancelCertificateTransferRequestSchema = t.Object(
  {},
  {
    title: 'CancelCertificateTransferRequest',
    description: 'The input for the CancelCertificateTransfer operation.',
  },
)

export const CancelDetectMitigationActionsTaskRequestSchema = t.Object(
  {},
  { title: 'CancelDetectMitigationActionsTaskRequest' },
)

export const ForceFlagSchema = t.Boolean()

export const ExpectedVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const CancelJobExecutionRequestSchema = t.Object(
  {
    expectedVersion: t.Optional(t.Intersect([ExpectedVersionSchema, t.Unknown()])),
    statusDetails: t.Optional(t.Intersect([DetailsMapSchema, t.Unknown()])),
  },
  { title: 'CancelJobExecutionRequest' },
)

export const CancelJobRequestSchema = t.Object(
  {
    reasonCode: t.Optional(t.Intersect([ReasonCodeSchema, t.Unknown()])),
    comment: t.Optional(t.Intersect([CommentSchema, t.Unknown()])),
  },
  { title: 'CancelJobRequest' },
)

export const CertificateSigningRequestSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export const ClearDefaultAuthorizerRequestSchema = t.Object(
  {},
  { title: 'ClearDefaultAuthorizerRequest' },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const ConfirmationTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ConfirmTopicRuleDestinationRequestSchema = t.Object(
  {},
  { title: 'ConfirmTopicRuleDestinationRequest' },
)

export const CreateAuditSuppressionRequestSchema = t.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    suppressIndefinitely: t.Optional(t.Intersect([SuppressIndefinitelySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AuditDescriptionSchema, t.Unknown()])),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'CreateAuditSuppressionRequest' },
)

export const CreateAuthorizerRequestSchema = t.Object(
  {
    authorizerFunctionArn: t.Intersect([AuthorizerFunctionArnSchema, t.Unknown()]),
    tokenKeyName: t.Optional(t.Intersect([TokenKeyNameSchema, t.Unknown()])),
    tokenSigningPublicKeys: t.Optional(t.Intersect([PublicKeyMapSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AuthorizerStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    signingDisabled: t.Optional(t.Intersect([BooleanKeySchema, t.Unknown()])),
    enableCachingForHttp: t.Optional(t.Intersect([EnableCachingForHttpSchema, t.Unknown()])),
  },
  { title: 'CreateAuthorizerRequest' },
)

export const CreateBillingGroupRequestSchema = t.Object(
  {
    billingGroupProperties: t.Optional(t.Intersect([BillingGroupPropertiesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateBillingGroupRequest' },
)

export const CreateCertificateFromCsrRequestSchema = t.Object(
  { certificateSigningRequest: t.Intersect([CertificateSigningRequestSchema, t.Unknown()]) },
  {
    title: 'CreateCertificateFromCsrRequest',
    description: 'The input for the CreateCertificateFromCsr operation.',
  },
)

export const CreateCustomMetricRequestSchema = t.Object(
  {
    displayName: t.Optional(t.Intersect([CustomMetricDisplayNameSchema, t.Unknown()])),
    metricType: t.Intersect([CustomMetricTypeSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'CreateCustomMetricRequest' },
)

export const CreateDimensionRequestSchema = t.Object(
  {
    type: t.Intersect([DimensionTypeSchema, t.Unknown()]),
    stringValues: t.Intersect([DimensionStringValuesSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'CreateDimensionRequest' },
)

export const ServerCertificateArnsSchema = t.Array(AcmCertificateArnSchema, {
  minItems: 0,
  maxItems: 1,
})

export const CreateDomainConfigurationRequestSchema = t.Object(
  {
    domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    serverCertificateArns: t.Optional(t.Intersect([ServerCertificateArnsSchema, t.Unknown()])),
    validationCertificateArn: t.Optional(t.Intersect([AcmCertificateArnSchema, t.Unknown()])),
    authorizerConfig: t.Optional(t.Intersect([AuthorizerConfigSchema, t.Unknown()])),
    serviceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDomainConfigurationRequest' },
)

export const CreateDynamicThingGroupRequestSchema = t.Object(
  {
    thingGroupProperties: t.Optional(t.Intersect([ThingGroupPropertiesSchema, t.Unknown()])),
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDynamicThingGroupRequest' },
)

export const CreateFleetMetricRequestSchema = t.Object(
  {
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    aggregationType: t.Intersect([AggregationTypeSchema, t.Unknown()]),
    period: t.Intersect([FleetMetricPeriodSchema, t.Unknown()]),
    aggregationField: t.Intersect([AggregationFieldSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([FleetMetricDescriptionSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([FleetMetricUnitSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateFleetMetricRequest' },
)

export const CreateJobRequestSchema = t.Object(
  {
    targets: t.Intersect([JobTargetsSchema, t.Unknown()]),
    documentSource: t.Optional(t.Intersect([JobDocumentSourceSchema, t.Unknown()])),
    document: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    presignedUrlConfig: t.Optional(t.Intersect([PresignedUrlConfigSchema, t.Unknown()])),
    targetSelection: t.Optional(t.Intersect([TargetSelectionSchema, t.Unknown()])),
    jobExecutionsRolloutConfig: t.Optional(
      t.Intersect([JobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    abortConfig: t.Optional(t.Intersect([AbortConfigSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([TimeoutConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    namespaceId: t.Optional(t.Intersect([NamespaceIdSchema, t.Unknown()])),
    jobTemplateArn: t.Optional(t.Intersect([JobTemplateArnSchema, t.Unknown()])),
    jobExecutionsRetryConfig: t.Optional(
      t.Intersect([JobExecutionsRetryConfigSchema, t.Unknown()]),
    ),
    documentParameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
    schedulingConfig: t.Optional(t.Intersect([SchedulingConfigSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const CreateJobTemplateRequestSchema = t.Object(
  {
    jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
    documentSource: t.Optional(t.Intersect([JobDocumentSourceSchema, t.Unknown()])),
    document: t.Optional(t.Intersect([JobDocumentSchema, t.Unknown()])),
    description: t.Intersect([JobDescriptionSchema, t.Unknown()]),
    presignedUrlConfig: t.Optional(PresignedUrlConfigSchema),
    jobExecutionsRolloutConfig: t.Optional(JobExecutionsRolloutConfigSchema),
    abortConfig: t.Optional(AbortConfigSchema),
    timeoutConfig: t.Optional(TimeoutConfigSchema),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    jobExecutionsRetryConfig: t.Optional(
      t.Intersect([JobExecutionsRetryConfigSchema, t.Unknown()]),
    ),
    maintenanceWindows: t.Optional(t.Intersect([MaintenanceWindowsSchema, t.Unknown()])),
  },
  { title: 'CreateJobTemplateRequest' },
)

export const CreateKeysAndCertificateRequestSchema = t.Object(
  {},
  {
    title: 'CreateKeysAndCertificateRequest',
    description:
      '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  },
)

export const CreateMitigationActionRequestSchema = t.Object(
  {
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    actionParams: t.Intersect([MitigationActionParamsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMitigationActionRequest' },
)

export const CreateOTAUpdateRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([OTAUpdateDescriptionSchema, t.Unknown()])),
    targets: t.Intersect([TargetsSchema, t.Unknown()]),
    protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
    targetSelection: t.Optional(t.Intersect([TargetSelectionSchema, t.Unknown()])),
    awsJobExecutionsRolloutConfig: t.Optional(
      t.Intersect([AwsJobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    awsJobPresignedUrlConfig: t.Optional(
      t.Intersect([AwsJobPresignedUrlConfigSchema, t.Unknown()]),
    ),
    awsJobAbortConfig: t.Optional(t.Intersect([AwsJobAbortConfigSchema, t.Unknown()])),
    awsJobTimeoutConfig: t.Optional(t.Intersect([AwsJobTimeoutConfigSchema, t.Unknown()])),
    files: t.Intersect([OTAUpdateFilesSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    additionalParameters: t.Optional(t.Intersect([AdditionalParameterMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateOTAUpdateRequest' },
)

export const CreatePolicyRequestSchema = t.Object(
  {
    policyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePolicyRequest', description: 'The input for the CreatePolicy operation.' },
)

export const SetAsDefaultSchema = t.Boolean()

export const CreatePolicyVersionRequestSchema = t.Object(
  { policyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]) },
  {
    title: 'CreatePolicyVersionRequest',
    description: 'The input for the CreatePolicyVersion operation.',
  },
)

export const CreateProvisioningClaimRequestSchema = t.Object(
  {},
  { title: 'CreateProvisioningClaimRequest' },
)

export const CreateProvisioningTemplateRequestSchema = t.Object(
  {
    templateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([TemplateDescriptionSchema, t.Unknown()])),
    templateBody: t.Intersect([TemplateBodySchema, t.Unknown()]),
    enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    provisioningRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    preProvisioningHook: t.Optional(t.Intersect([ProvisioningHookSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TemplateTypeSchema, t.Unknown()])),
  },
  { title: 'CreateProvisioningTemplateRequest' },
)

export const CreateProvisioningTemplateVersionRequestSchema = t.Object(
  { templateBody: t.Intersect([TemplateBodySchema, t.Unknown()]) },
  { title: 'CreateProvisioningTemplateVersionRequest' },
)

export const CreateRoleAliasRequestSchema = t.Object(
  {
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    credentialDurationSeconds: t.Optional(
      t.Intersect([CredentialDurationSecondsSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateRoleAliasRequest' },
)

export const CreateScheduledAuditRequestSchema = t.Object(
  {
    frequency: t.Intersect([AuditFrequencySchema, t.Unknown()]),
    dayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
    dayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    targetCheckNames: t.Intersect([TargetAuditCheckNamesSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateScheduledAuditRequest' },
)

export const CreateSecurityProfileRequestSchema = t.Object(
  {
    securityProfileDescription: t.Optional(
      t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()]),
    ),
    behaviors: t.Optional(t.Intersect([BehaviorsSchema, t.Unknown()])),
    alertTargets: t.Optional(t.Intersect([AlertTargetsSchema, t.Unknown()])),
    additionalMetricsToRetain: t.Optional(
      t.Intersect([AdditionalMetricsToRetainListSchema, t.Unknown()]),
    ),
    additionalMetricsToRetainV2: t.Optional(
      t.Intersect([AdditionalMetricsToRetainV2ListSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateSecurityProfileRequest' },
)

export const CreateStreamRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
    files: t.Intersect([StreamFilesSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateStreamRequest' },
)

export const CreateThingGroupRequestSchema = t.Object(
  {
    parentGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    thingGroupProperties: t.Optional(t.Intersect([ThingGroupPropertiesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateThingGroupRequest' },
)

export const CreateThingRequestSchema = t.Object(
  {
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    attributePayload: t.Optional(t.Intersect([AttributePayloadSchema, t.Unknown()])),
    billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
  },
  { title: 'CreateThingRequest', description: 'The input for the CreateThing operation.' },
)

export const CreateThingTypeRequestSchema = t.Object(
  {
    thingTypeProperties: t.Optional(t.Intersect([ThingTypePropertiesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateThingTypeRequest', description: 'The input for the CreateThingType operation.' },
)

export const TopicRuleDestinationConfigurationSchema = t.Object(
  {
    httpUrlConfiguration: t.Optional(
      t.Intersect([HttpUrlDestinationConfigurationSchema, t.Unknown()]),
    ),
    vpcConfiguration: t.Optional(t.Intersect([VpcDestinationConfigurationSchema, t.Unknown()])),
  },
  { description: 'Configuration of the topic rule destination.' },
)

export const CreateTopicRuleDestinationRequestSchema = t.Object(
  { destinationConfiguration: t.Intersect([TopicRuleDestinationConfigurationSchema, t.Unknown()]) },
  { title: 'CreateTopicRuleDestinationRequest' },
)

export const TopicRulePayloadSchema = t.Object(
  {
    sql: t.Intersect([SQLSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    actions: t.Intersect([ActionListSchema, t.Unknown()]),
    ruleDisabled: t.Optional(t.Intersect([IsDisabledSchema, t.Unknown()])),
    awsIotSqlVersion: t.Optional(t.Intersect([AwsIotSqlVersionSchema, t.Unknown()])),
    errorAction: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
  },
  { description: 'Describes a rule.' },
)

export const CreateTopicRuleRequestSchema = t.Object(
  { topicRulePayload: t.Intersect([TopicRulePayloadSchema, t.Unknown()]) },
  { title: 'CreateTopicRuleRequest', description: 'The input for the CreateTopicRule operation.' },
)

export const DeleteScheduledAuditsSchema = t.Boolean()

export const DeleteAccountAuditConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteAccountAuditConfigurationRequest' },
)

export const DeleteAdditionalMetricsToRetainSchema = t.Boolean()

export const DeleteAlertTargetsSchema = t.Boolean()

export const DeleteAuditSuppressionRequestSchema = t.Object(
  { checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema },
  { title: 'DeleteAuditSuppressionRequest' },
)

export const DeleteAuthorizerRequestSchema = t.Object({}, { title: 'DeleteAuthorizerRequest' })

export const DeleteBehaviorsSchema = t.Boolean()

export const OptionalVersionSchema = t.Integer({ maximum: 9007199254740991 })

export const DeleteBillingGroupRequestSchema = t.Object({}, { title: 'DeleteBillingGroupRequest' })

export const DeleteCACertificateRequestSchema = t.Object(
  {},
  {
    title: 'DeleteCACertificateRequest',
    description: 'Input for the DeleteCACertificate operation.',
  },
)

export const ForceDeleteSchema = t.Boolean()

export const DeleteCertificateRequestSchema = t.Object(
  {},
  {
    title: 'DeleteCertificateRequest',
    description: 'The input for the DeleteCertificate operation.',
  },
)

export const DeleteCustomMetricRequestSchema = t.Object({}, { title: 'DeleteCustomMetricRequest' })

export const DeleteDimensionRequestSchema = t.Object({}, { title: 'DeleteDimensionRequest' })

export const DeleteDomainConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteDomainConfigurationRequest' },
)

export const DeleteDynamicThingGroupRequestSchema = t.Object(
  {},
  { title: 'DeleteDynamicThingGroupRequest' },
)

export const DeleteFleetMetricRequestSchema = t.Object({}, { title: 'DeleteFleetMetricRequest' })

export const DeleteJobExecutionRequestSchema = t.Object({}, { title: 'DeleteJobExecutionRequest' })

export const DeleteJobRequestSchema = t.Object({}, { title: 'DeleteJobRequest' })

export const DeleteJobTemplateRequestSchema = t.Object({}, { title: 'DeleteJobTemplateRequest' })

export const DeleteMitigationActionRequestSchema = t.Object(
  {},
  { title: 'DeleteMitigationActionRequest' },
)

export const DeleteStreamSchema = t.Boolean()

export const ForceDeleteAWSJobSchema = t.Boolean()

export const DeleteOTAUpdateRequestSchema = t.Object({}, { title: 'DeleteOTAUpdateRequest' })

export const DeletePolicyRequestSchema = t.Object(
  {},
  { title: 'DeletePolicyRequest', description: 'The input for the DeletePolicy operation.' },
)

export const DeletePolicyVersionRequestSchema = t.Object(
  {},
  {
    title: 'DeletePolicyVersionRequest',
    description: 'The input for the DeletePolicyVersion operation.',
  },
)

export const DeleteProvisioningTemplateRequestSchema = t.Object(
  {},
  { title: 'DeleteProvisioningTemplateRequest' },
)

export const DeleteProvisioningTemplateVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteProvisioningTemplateVersionRequest' },
)

export const DeleteRegistrationCodeRequestSchema = t.Object(
  {},
  {
    title: 'DeleteRegistrationCodeRequest',
    description: 'The input for the DeleteRegistrationCode operation.',
  },
)

export const DeleteRoleAliasRequestSchema = t.Object({}, { title: 'DeleteRoleAliasRequest' })

export const DeleteScheduledAuditRequestSchema = t.Object(
  {},
  { title: 'DeleteScheduledAuditRequest' },
)

export const DeleteSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteSecurityProfileRequest' },
)

export const DeleteStreamRequestSchema = t.Object({}, { title: 'DeleteStreamRequest' })

export const DeleteThingGroupRequestSchema = t.Object({}, { title: 'DeleteThingGroupRequest' })

export const DeleteThingRequestSchema = t.Object(
  {},
  { title: 'DeleteThingRequest', description: 'The input for the DeleteThing operation.' },
)

export const DeleteThingTypeRequestSchema = t.Object(
  {},
  { title: 'DeleteThingTypeRequest', description: 'The input for the DeleteThingType operation.' },
)

export const DeleteTopicRuleDestinationRequestSchema = t.Object(
  {},
  { title: 'DeleteTopicRuleDestinationRequest' },
)

export const DeleteTopicRuleRequestSchema = t.Object(
  {},
  { title: 'DeleteTopicRuleRequest', description: 'The input for the DeleteTopicRule operation.' },
)

export const DeleteV2LoggingLevelRequestSchema = t.Object(
  {},
  { title: 'DeleteV2LoggingLevelRequest' },
)

export const UndoDeprecateSchema = t.Boolean()

export const DeprecateThingTypeRequestSchema = t.Object(
  { undoDeprecate: t.Optional(t.Intersect([UndoDeprecateSchema, t.Unknown()])) },
  {
    title: 'DeprecateThingTypeRequest',
    description: 'The input for the DeprecateThingType operation.',
  },
)

export const DescribeAccountAuditConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeAccountAuditConfigurationRequest' },
)

export const DescribeAuditFindingRequestSchema = t.Object(
  {},
  { title: 'DescribeAuditFindingRequest' },
)

export const DescribeAuditMitigationActionsTaskRequestSchema = t.Object(
  {},
  { title: 'DescribeAuditMitigationActionsTaskRequest' },
)

export const DescribeAuditSuppressionRequestSchema = t.Object(
  { checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema },
  { title: 'DescribeAuditSuppressionRequest' },
)

export const DescribeAuditTaskRequestSchema = t.Object({}, { title: 'DescribeAuditTaskRequest' })

export const DescribeAuthorizerRequestSchema = t.Object({}, { title: 'DescribeAuthorizerRequest' })

export const DescribeBillingGroupRequestSchema = t.Object(
  {},
  { title: 'DescribeBillingGroupRequest' },
)

export const DescribeCACertificateRequestSchema = t.Object(
  {},
  {
    title: 'DescribeCACertificateRequest',
    description: 'The input for the DescribeCACertificate operation.',
  },
)

export const DescribeCertificateRequestSchema = t.Object(
  {},
  {
    title: 'DescribeCertificateRequest',
    description: 'The input for the DescribeCertificate operation.',
  },
)

export const DescribeCustomMetricRequestSchema = t.Object(
  {},
  { title: 'DescribeCustomMetricRequest' },
)

export const DescribeDefaultAuthorizerRequestSchema = t.Object(
  {},
  { title: 'DescribeDefaultAuthorizerRequest' },
)

export const DescribeDetectMitigationActionsTaskRequestSchema = t.Object(
  {},
  { title: 'DescribeDetectMitigationActionsTaskRequest' },
)

export const DescribeDimensionRequestSchema = t.Object({}, { title: 'DescribeDimensionRequest' })

export const DescribeDomainConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeDomainConfigurationRequest' },
)

export const EndpointTypeSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 128 })

export const DescribeEndpointRequestSchema = t.Object(
  {},
  {
    title: 'DescribeEndpointRequest',
    description: 'The input for the DescribeEndpoint operation.',
  },
)

export const DescribeEventConfigurationsRequestSchema = t.Object(
  {},
  { title: 'DescribeEventConfigurationsRequest' },
)

export const DescribeFleetMetricRequestSchema = t.Object(
  {},
  { title: 'DescribeFleetMetricRequest' },
)

export const DescribeIndexRequestSchema = t.Object({}, { title: 'DescribeIndexRequest' })

export const DescribeJobExecutionRequestSchema = t.Object(
  {},
  { title: 'DescribeJobExecutionRequest' },
)

export const DescribeJobRequestSchema = t.Object({}, { title: 'DescribeJobRequest' })

export const DescribeJobTemplateRequestSchema = t.Object(
  {},
  { title: 'DescribeJobTemplateRequest' },
)

export const DescribeManagedJobTemplateRequestSchema = t.Object(
  {},
  { title: 'DescribeManagedJobTemplateRequest' },
)

export const DescribeMitigationActionRequestSchema = t.Object(
  {},
  { title: 'DescribeMitigationActionRequest' },
)

export const DescribeProvisioningTemplateRequestSchema = t.Object(
  {},
  { title: 'DescribeProvisioningTemplateRequest' },
)

export const DescribeProvisioningTemplateVersionRequestSchema = t.Object(
  {},
  { title: 'DescribeProvisioningTemplateVersionRequest' },
)

export const DescribeRoleAliasRequestSchema = t.Object({}, { title: 'DescribeRoleAliasRequest' })

export const DescribeScheduledAuditRequestSchema = t.Object(
  {},
  { title: 'DescribeScheduledAuditRequest' },
)

export const DescribeSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'DescribeSecurityProfileRequest' },
)

export const DescribeStreamRequestSchema = t.Object({}, { title: 'DescribeStreamRequest' })

export const DescribeThingGroupRequestSchema = t.Object({}, { title: 'DescribeThingGroupRequest' })

export const DescribeThingRegistrationTaskRequestSchema = t.Object(
  {},
  { title: 'DescribeThingRegistrationTaskRequest' },
)

export const DescribeThingRequestSchema = t.Object(
  {},
  { title: 'DescribeThingRequest', description: 'The input for the DescribeThing operation.' },
)

export const DescribeThingTypeRequestSchema = t.Object(
  {},
  {
    title: 'DescribeThingTypeRequest',
    description: 'The input for the DescribeThingType operation.',
  },
)

export const DetachPolicyRequestSchema = t.Object(
  { target: t.Intersect([PolicyTargetSchema, t.Unknown()]) },
  { title: 'DetachPolicyRequest' },
)

export const DetachPrincipalPolicyRequestSchema = t.Object(
  {},
  {
    title: 'DetachPrincipalPolicyRequest',
    description: 'The input for the DetachPrincipalPolicy operation.',
  },
)

export const DetachSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'DetachSecurityProfileRequest' },
)

export const DetachThingPrincipalRequestSchema = t.Object(
  {},
  {
    title: 'DetachThingPrincipalRequest',
    description: 'The input for the DetachThingPrincipal operation.',
  },
)

export const DetailsKeySchema = t.String({
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export const DetectMitigationActionsToExecuteListSchema = t.Array(MitigationActionNameSchema, {
  minItems: 1,
  maxItems: 5,
})

export const DisableTopicRuleRequestSchema = t.Object(
  {},
  {
    title: 'DisableTopicRuleRequest',
    description: 'The input for the DisableTopicRuleRequest operation.',
  },
)

export const EnableTopicRuleRequestSchema = t.Object(
  {},
  {
    title: 'EnableTopicRuleRequest',
    description: 'The input for the EnableTopicRuleRequest operation.',
  },
)

export const EventTypeSchema = t.UnionEnum(
  [
    'THING',
    'THING_GROUP',
    'THING_TYPE',
    'THING_GROUP_MEMBERSHIP',
    'THING_GROUP_HIERARCHY',
    'THING_TYPE_ASSOCIATION',
    'JOB',
    'JOB_EXECUTION',
    'POLICY',
    'CERTIFICATE',
    'CA_CERTIFICATE',
  ],
  { default: undefined },
)

export const TinyMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const GetBehaviorModelTrainingSummariesRequestSchema = t.Object(
  {},
  { title: 'GetBehaviorModelTrainingSummariesRequest' },
)

export const GetBucketsAggregationRequestSchema = t.Object(
  {
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    aggregationField: t.Intersect([AggregationFieldSchema, t.Unknown()]),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
    bucketsAggregationType: t.Intersect([BucketsAggregationTypeSchema, t.Unknown()]),
  },
  { title: 'GetBucketsAggregationRequest' },
)

export const GetCardinalityRequestSchema = t.Object(
  {
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    aggregationField: t.Optional(t.Intersect([AggregationFieldSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  },
  { title: 'GetCardinalityRequest' },
)

export const GetEffectivePoliciesRequestSchema = t.Object(
  {
    principal: t.Optional(t.Intersect([PrincipalSchema, t.Unknown()])),
    cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
  },
  { title: 'GetEffectivePoliciesRequest' },
)

export const GetIndexingConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetIndexingConfigurationRequest' },
)

export const GetJobDocumentRequestSchema = t.Object({}, { title: 'GetJobDocumentRequest' })

export const GetLoggingOptionsRequestSchema = t.Object(
  {},
  {
    title: 'GetLoggingOptionsRequest',
    description: 'The input for the GetLoggingOptions operation.',
  },
)

export const GetOTAUpdateRequestSchema = t.Object({}, { title: 'GetOTAUpdateRequest' })

export const PercentListSchema = t.Array(PercentSchema)

export const GetPercentilesRequestSchema = t.Object(
  {
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    aggregationField: t.Optional(t.Intersect([AggregationFieldSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
    percents: t.Optional(t.Intersect([PercentListSchema, t.Unknown()])),
  },
  { title: 'GetPercentilesRequest' },
)

export const GetPolicyRequestSchema = t.Object(
  {},
  { title: 'GetPolicyRequest', description: 'The input for the GetPolicy operation.' },
)

export const GetPolicyVersionRequestSchema = t.Object(
  {},
  {
    title: 'GetPolicyVersionRequest',
    description: 'The input for the GetPolicyVersion operation.',
  },
)

export const GetRegistrationCodeRequestSchema = t.Object(
  {},
  {
    title: 'GetRegistrationCodeRequest',
    description: 'The input to the GetRegistrationCode operation.',
  },
)

export const GetStatisticsRequestSchema = t.Object(
  {
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    aggregationField: t.Optional(t.Intersect([AggregationFieldSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  },
  { title: 'GetStatisticsRequest' },
)

export const GetTopicRuleDestinationRequestSchema = t.Object(
  {},
  { title: 'GetTopicRuleDestinationRequest' },
)

export const GetTopicRuleRequestSchema = t.Object(
  {},
  { title: 'GetTopicRuleRequest', description: 'The input for the GetTopicRule operation.' },
)

export const GetV2LoggingOptionsRequestSchema = t.Object(
  {},
  { title: 'GetV2LoggingOptionsRequest' },
)

export const HttpContextSchema = t.Object(
  {
    headers: t.Optional(t.Intersect([HttpHeadersSchema, t.Unknown()])),
    queryString: t.Optional(t.Intersect([HttpQueryStringSchema, t.Unknown()])),
  },
  { description: 'Specifies the HTTP context to use for the test authorizer request.' },
)

export const HttpHeaderNameSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 8192,
})

export const KeyNameSchema = t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 })

export const LaserMaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListSuppressedAlertsSchema = t.Boolean()

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListActiveViolationsRequestSchema = t.Object(
  {},
  { title: 'ListActiveViolationsRequest' },
)

export const RecursiveSchema = t.Boolean()

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListAttachedPoliciesRequestSchema = t.Object(
  {},
  { title: 'ListAttachedPoliciesRequest' },
)

export const ListSuppressedFindingsSchema = t.Boolean()

export const ListAuditFindingsRequestSchema = t.Object(
  {
    taskId: t.Optional(t.Intersect([AuditTaskIdSchema, t.Unknown()])),
    checkName: t.Optional(t.Intersect([AuditCheckNameSchema, t.Unknown()])),
    resourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    listSuppressedFindings: t.Optional(t.Intersect([ListSuppressedFindingsSchema, t.Unknown()])),
  },
  { title: 'ListAuditFindingsRequest' },
)

export const ListAuditMitigationActionsExecutionsRequestSchema = t.Object(
  {},
  { title: 'ListAuditMitigationActionsExecutionsRequest' },
)

export const ListAuditMitigationActionsTasksRequestSchema = t.Object(
  {},
  { title: 'ListAuditMitigationActionsTasksRequest' },
)

export const ListAuditSuppressionsRequestSchema = t.Object(
  {
    checkName: t.Optional(AuditCheckNameSchema),
    resourceIdentifier: t.Optional(ResourceIdentifierSchema),
    ascendingOrder: t.Optional(t.Intersect([AscendingOrderSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAuditSuppressionsRequest' },
)

export const ListAuditTasksRequestSchema = t.Object({}, { title: 'ListAuditTasksRequest' })

export const ListAuthorizersRequestSchema = t.Object({}, { title: 'ListAuthorizersRequest' })

export const RegistryMaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListBillingGroupsRequestSchema = t.Object({}, { title: 'ListBillingGroupsRequest' })

export const ListCACertificatesRequestSchema = t.Object(
  {},
  {
    title: 'ListCACertificatesRequest',
    description: 'Input for the ListCACertificates operation.',
  },
)

export const ListCertificatesByCARequestSchema = t.Object(
  {},
  {
    title: 'ListCertificatesByCARequest',
    description: 'The input to the ListCertificatesByCA operation.',
  },
)

export const ListCertificatesRequestSchema = t.Object(
  {},
  {
    title: 'ListCertificatesRequest',
    description: 'The input for the ListCertificates operation.',
  },
)

export const ListCustomMetricsRequestSchema = t.Object({}, { title: 'ListCustomMetricsRequest' })

export const ListDetectMitigationActionsExecutionsRequestSchema = t.Object(
  {},
  { title: 'ListDetectMitigationActionsExecutionsRequest' },
)

export const ListDetectMitigationActionsTasksRequestSchema = t.Object(
  {},
  { title: 'ListDetectMitigationActionsTasksRequest' },
)

export const ListDimensionsRequestSchema = t.Object({}, { title: 'ListDimensionsRequest' })

export const ListDomainConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListDomainConfigurationsRequest' },
)

export const ListFleetMetricsRequestSchema = t.Object({}, { title: 'ListFleetMetricsRequest' })

export const QueryMaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListIndicesRequestSchema = t.Object({}, { title: 'ListIndicesRequest' })

export const ListJobExecutionsForJobRequestSchema = t.Object(
  {},
  { title: 'ListJobExecutionsForJobRequest' },
)

export const ListJobExecutionsForThingRequestSchema = t.Object(
  {},
  { title: 'ListJobExecutionsForThingRequest' },
)

export const ListJobTemplatesRequestSchema = t.Object({}, { title: 'ListJobTemplatesRequest' })

export const ListJobsRequestSchema = t.Object({}, { title: 'ListJobsRequest' })

export const ListManagedJobTemplatesRequestSchema = t.Object(
  {},
  { title: 'ListManagedJobTemplatesRequest' },
)

export const ListMetricValuesRequestSchema = t.Object({}, { title: 'ListMetricValuesRequest' })

export const ListMitigationActionsRequestSchema = t.Object(
  {},
  { title: 'ListMitigationActionsRequest' },
)

export const ListOTAUpdatesRequestSchema = t.Object({}, { title: 'ListOTAUpdatesRequest' })

export const ListOutgoingCertificatesRequestSchema = t.Object(
  {},
  {
    title: 'ListOutgoingCertificatesRequest',
    description: 'The input to the ListOutgoingCertificates operation.',
  },
)

export const ListPoliciesRequestSchema = t.Object(
  {},
  { title: 'ListPoliciesRequest', description: 'The input for the ListPolicies operation.' },
)

export const ListPolicyPrincipalsRequestSchema = t.Object(
  {},
  {
    title: 'ListPolicyPrincipalsRequest',
    description: 'The input for the ListPolicyPrincipals operation.',
  },
)

export const ListPolicyVersionsRequestSchema = t.Object(
  {},
  {
    title: 'ListPolicyVersionsRequest',
    description: 'The input for the ListPolicyVersions operation.',
  },
)

export const ListPrincipalPoliciesRequestSchema = t.Object(
  {},
  {
    title: 'ListPrincipalPoliciesRequest',
    description: 'The input for the ListPrincipalPolicies operation.',
  },
)

export const ListPrincipalThingsRequestSchema = t.Object(
  {},
  {
    title: 'ListPrincipalThingsRequest',
    description: 'The input for the ListPrincipalThings operation.',
  },
)

export const ListProvisioningTemplateVersionsRequestSchema = t.Object(
  {},
  { title: 'ListProvisioningTemplateVersionsRequest' },
)

export const ListProvisioningTemplatesRequestSchema = t.Object(
  {},
  { title: 'ListProvisioningTemplatesRequest' },
)

export const ListRelatedResourcesForAuditFindingRequestSchema = t.Object(
  {},
  { title: 'ListRelatedResourcesForAuditFindingRequest' },
)

export const ListRoleAliasesRequestSchema = t.Object({}, { title: 'ListRoleAliasesRequest' })

export const ListScheduledAuditsRequestSchema = t.Object(
  {},
  { title: 'ListScheduledAuditsRequest' },
)

export const ListSecurityProfilesForTargetRequestSchema = t.Object(
  {},
  { title: 'ListSecurityProfilesForTargetRequest' },
)

export const ListSecurityProfilesRequestSchema = t.Object(
  {},
  { title: 'ListSecurityProfilesRequest' },
)

export const ListStreamsRequestSchema = t.Object({}, { title: 'ListStreamsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListTargetsForPolicyRequestSchema = t.Object(
  {},
  { title: 'ListTargetsForPolicyRequest' },
)

export const ListTargetsForSecurityProfileRequestSchema = t.Object(
  {},
  { title: 'ListTargetsForSecurityProfileRequest' },
)

export const ListThingGroupsForThingRequestSchema = t.Object(
  {},
  { title: 'ListThingGroupsForThingRequest' },
)

export const RecursiveWithoutDefaultSchema = t.Boolean()

export const ListThingGroupsRequestSchema = t.Object({}, { title: 'ListThingGroupsRequest' })

export const ListThingPrincipalsRequestSchema = t.Object(
  {},
  {
    title: 'ListThingPrincipalsRequest',
    description: 'The input for the ListThingPrincipal operation.',
  },
)

export const ListThingRegistrationTaskReportsRequestSchema = t.Object(
  {},
  { title: 'ListThingRegistrationTaskReportsRequest' },
)

export const ListThingRegistrationTasksRequestSchema = t.Object(
  {},
  { title: 'ListThingRegistrationTasksRequest' },
)

export const ListThingTypesRequestSchema = t.Object(
  {},
  { title: 'ListThingTypesRequest', description: 'The input for the ListThingTypes operation.' },
)

export const ListThingsInBillingGroupRequestSchema = t.Object(
  {},
  { title: 'ListThingsInBillingGroupRequest' },
)

export const ListThingsInThingGroupRequestSchema = t.Object(
  {},
  { title: 'ListThingsInThingGroupRequest' },
)

export const UsePrefixAttributeValueSchema = t.Boolean()

export const ListThingsRequestSchema = t.Object(
  {},
  { title: 'ListThingsRequest', description: 'The input for the ListThings operation.' },
)

export const TopicRuleDestinationMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListTopicRuleDestinationsRequestSchema = t.Object(
  {},
  { title: 'ListTopicRuleDestinationsRequest' },
)

export const TopicSchema = t.String()

export const TopicRuleMaxResultsSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListTopicRulesRequestSchema = t.Object(
  {},
  { title: 'ListTopicRulesRequest', description: 'The input for the ListTopicRules operation.' },
)

export const SkyfallMaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListV2LoggingLevelsRequestSchema = t.Object(
  {},
  { title: 'ListV2LoggingLevelsRequest' },
)

export const ListViolationEventsRequestSchema = t.Object(
  {},
  { title: 'ListViolationEventsRequest' },
)

export const LoggingOptionsPayloadSchema = t.Object(
  {
    roleArn: t.Intersect([AwsArnSchema, t.Unknown()]),
    logLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  { description: 'Describes the logging options payload.' },
)

export const MqttContextSchema = t.Object(
  {
    username: t.Optional(t.Intersect([MqttUsernameSchema, t.Unknown()])),
    password: t.Optional(t.Intersect([MqttPasswordSchema, t.Unknown()])),
    clientId: t.Optional(t.Intersect([MqttClientIdSchema, t.Unknown()])),
  },
  { description: 'Specifies the MQTT context to use for the test authorizer request' },
)

export const ParameterSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })

export const ParametersSchema = t.Record(t.String(), ValueSchema)

export const PolicyNamesSchema = t.Array(PolicyNameSchema)

export const PutVerificationStateOnViolationRequestSchema = t.Object(
  {
    verificationState: t.Intersect([VerificationStateSchema, t.Unknown()]),
    verificationStateDescription: t.Optional(
      t.Intersect([VerificationStateDescriptionSchema, t.Unknown()]),
    ),
  },
  { title: 'PutVerificationStateOnViolationRequest' },
)

export const RegisterCACertificateRequestSchema = t.Object(
  {
    caCertificate: t.Intersect([CertificatePemSchema, t.Unknown()]),
    verificationCertificate: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
    registrationConfig: t.Optional(t.Intersect([RegistrationConfigSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    certificateMode: t.Optional(t.Intersect([CertificateModeSchema, t.Unknown()])),
  },
  {
    title: 'RegisterCACertificateRequest',
    description: 'The input to the RegisterCACertificate operation.',
  },
)

export const SetAsActiveFlagSchema = t.Boolean()

export const RegisterCertificateRequestSchema = t.Object(
  {
    certificatePem: t.Intersect([CertificatePemSchema, t.Unknown()]),
    caCertificatePem: t.Optional(t.Intersect([CertificatePemSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
  },
  {
    title: 'RegisterCertificateRequest',
    description: 'The input to the RegisterCertificate operation.',
  },
)

export const RegisterCertificateWithoutCARequestSchema = t.Object(
  {
    certificatePem: t.Intersect([CertificatePemSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([CertificateStatusSchema, t.Unknown()])),
  },
  { title: 'RegisterCertificateWithoutCARequest' },
)

export const RegisterThingRequestSchema = t.Object(
  {
    templateBody: t.Intersect([TemplateBodySchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([ParametersSchema, t.Unknown()])),
  },
  { title: 'RegisterThingRequest' },
)

export const RejectCertificateTransferRequestSchema = t.Object(
  { rejectReason: t.Optional(t.Intersect([MessageSchema, t.Unknown()])) },
  {
    title: 'RejectCertificateTransferRequest',
    description: 'The input for the RejectCertificateTransfer operation.',
  },
)

export const RemoveAuthorizerConfigSchema = t.Boolean()

export const RemoveAutoRegistrationSchema = t.Boolean()

export const RemoveHookSchema = t.Boolean()

export const RemoveThingFromBillingGroupRequestSchema = t.Object(
  {
    billingGroupName: t.Optional(t.Intersect([BillingGroupNameSchema, t.Unknown()])),
    billingGroupArn: t.Optional(t.Intersect([BillingGroupArnSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
  },
  { title: 'RemoveThingFromBillingGroupRequest' },
)

export const RemoveThingFromThingGroupRequestSchema = t.Object(
  {
    thingGroupName: t.Optional(t.Intersect([ThingGroupNameSchema, t.Unknown()])),
    thingGroupArn: t.Optional(t.Intersect([ThingGroupArnSchema, t.Unknown()])),
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingArn: t.Optional(t.Intersect([ThingArnSchema, t.Unknown()])),
  },
  { title: 'RemoveThingFromThingGroupRequest' },
)

export const RemoveThingTypeSchema = t.Boolean()

export const ReplaceTopicRuleRequestSchema = t.Object(
  { topicRulePayload: t.Intersect([TopicRulePayloadSchema, t.Unknown()]) },
  {
    title: 'ReplaceTopicRuleRequest',
    description: 'The input for the ReplaceTopicRule operation.',
  },
)

export const ResourceLogicalIdSchema = t.String()

export const SearchIndexRequestSchema = t.Object(
  {
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([QueryMaxResultsSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  },
  { title: 'SearchIndexRequest' },
)

export const SetDefaultAuthorizerRequestSchema = t.Object(
  { authorizerName: t.Intersect([AuthorizerNameSchema, t.Unknown()]) },
  { title: 'SetDefaultAuthorizerRequest' },
)

export const SetDefaultPolicyVersionRequestSchema = t.Object(
  {},
  {
    title: 'SetDefaultPolicyVersionRequest',
    description: 'The input for the SetDefaultPolicyVersion operation.',
  },
)

export const SetLoggingOptionsRequestSchema = t.Object(
  { loggingOptionsPayload: t.Intersect([LoggingOptionsPayloadSchema, t.Unknown()]) },
  {
    title: 'SetLoggingOptionsRequest',
    description: 'The input for the SetLoggingOptions operation.',
  },
)

export const SetV2LoggingLevelRequestSchema = t.Object(
  {
    logTarget: t.Intersect([LogTargetSchema, t.Unknown()]),
    logLevel: t.Intersect([LogLevelSchema, t.Unknown()]),
  },
  { title: 'SetV2LoggingLevelRequest' },
)

export const SetV2LoggingOptionsRequestSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([AwsArnSchema, t.Unknown()])),
    defaultLogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    disableAllLogs: t.Optional(t.Intersect([DisableAllLogsSchema, t.Unknown()])),
  },
  { title: 'SetV2LoggingOptionsRequest' },
)

export const StartAuditMitigationActionsTaskRequestSchema = t.Object(
  {
    target: t.Intersect([AuditMitigationActionsTaskTargetSchema, t.Unknown()]),
    auditCheckToActionsMapping: t.Intersect([AuditCheckToActionsMappingSchema, t.Unknown()]),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'StartAuditMitigationActionsTaskRequest' },
)

export const StartDetectMitigationActionsTaskRequestSchema = t.Object(
  {
    target: t.Intersect([DetectMitigationActionsTaskTargetSchema, t.Unknown()]),
    actions: t.Intersect([DetectMitigationActionsToExecuteListSchema, t.Unknown()]),
    violationEventOccurrenceRange: t.Optional(
      t.Intersect([ViolationEventOccurrenceRangeSchema, t.Unknown()]),
    ),
    includeOnlyActiveViolations: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    includeSuppressedAlerts: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'StartDetectMitigationActionsTaskRequest' },
)

export const StartOnDemandAuditTaskRequestSchema = t.Object(
  { targetCheckNames: t.Intersect([TargetAuditCheckNamesSchema, t.Unknown()]) },
  { title: 'StartOnDemandAuditTaskRequest' },
)

export const StartThingRegistrationTaskRequestSchema = t.Object(
  {
    templateBody: t.Intersect([TemplateBodySchema, t.Unknown()]),
    inputFileBucket: t.Intersect([RegistryS3BucketNameSchema, t.Unknown()]),
    inputFileKey: t.Intersect([RegistryS3KeyNameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { title: 'StartThingRegistrationTaskRequest' },
)

export const StopThingRegistrationTaskRequestSchema = t.Object(
  {},
  { title: 'StopThingRegistrationTaskRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TestAuthorizationRequestSchema = t.Object(
  {
    principal: t.Optional(t.Intersect([PrincipalSchema, t.Unknown()])),
    cognitoIdentityPoolId: t.Optional(t.Intersect([CognitoIdentityPoolIdSchema, t.Unknown()])),
    authInfos: t.Intersect([AuthInfosSchema, t.Unknown()]),
    policyNamesToAdd: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
    policyNamesToSkip: t.Optional(t.Intersect([PolicyNamesSchema, t.Unknown()])),
  },
  { title: 'TestAuthorizationRequest' },
)

export const TokenSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 6144 })

export const TokenSignatureSchema = t.String({
  pattern: '[A-Za-z0-9+/]+={0,2}',
  minLength: 1,
  maxLength: 2560,
})

export const TlsContextSchema = t.Object(
  { serverName: t.Optional(t.Intersect([ServerNameSchema, t.Unknown()])) },
  { description: 'Specifies the TLS context to use for the test authorizer request.' },
)

export const TestInvokeAuthorizerRequestSchema = t.Object(
  {
    token: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    tokenSignature: t.Optional(t.Intersect([TokenSignatureSchema, t.Unknown()])),
    httpContext: t.Optional(t.Intersect([HttpContextSchema, t.Unknown()])),
    mqttContext: t.Optional(t.Intersect([MqttContextSchema, t.Unknown()])),
    tlsContext: t.Optional(t.Intersect([TlsContextSchema, t.Unknown()])),
  },
  { title: 'TestInvokeAuthorizerRequest' },
)

export const ThingGroupListSchema = t.Array(ThingGroupNameSchema)

export const TransferCertificateRequestSchema = t.Object(
  { transferMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])) },
  {
    title: 'TransferCertificateRequest',
    description: 'The input for the TransferCertificate operation.',
  },
)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAccountAuditConfigurationRequestSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    auditNotificationTargetConfigurations: t.Optional(
      t.Intersect([AuditNotificationTargetConfigurationsSchema, t.Unknown()]),
    ),
    auditCheckConfigurations: t.Optional(
      t.Intersect([AuditCheckConfigurationsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateAccountAuditConfigurationRequest' },
)

export const UpdateAuditSuppressionRequestSchema = t.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    suppressIndefinitely: t.Optional(t.Intersect([SuppressIndefinitelySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([AuditDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateAuditSuppressionRequest' },
)

export const UpdateAuthorizerRequestSchema = t.Object(
  {
    authorizerFunctionArn: t.Optional(t.Intersect([AuthorizerFunctionArnSchema, t.Unknown()])),
    tokenKeyName: t.Optional(t.Intersect([TokenKeyNameSchema, t.Unknown()])),
    tokenSigningPublicKeys: t.Optional(t.Intersect([PublicKeyMapSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AuthorizerStatusSchema, t.Unknown()])),
    enableCachingForHttp: t.Optional(t.Intersect([EnableCachingForHttpSchema, t.Unknown()])),
  },
  { title: 'UpdateAuthorizerRequest' },
)

export const UpdateBillingGroupRequestSchema = t.Object(
  {
    billingGroupProperties: t.Intersect([BillingGroupPropertiesSchema, t.Unknown()]),
    expectedVersion: t.Optional(t.Intersect([OptionalVersionSchema, t.Unknown()])),
  },
  { title: 'UpdateBillingGroupRequest' },
)

export const UpdateCACertificateRequestSchema = t.Object(
  {
    registrationConfig: t.Optional(t.Intersect([RegistrationConfigSchema, t.Unknown()])),
    removeAutoRegistration: t.Optional(t.Intersect([RemoveAutoRegistrationSchema, t.Unknown()])),
  },
  {
    title: 'UpdateCACertificateRequest',
    description: 'The input to the UpdateCACertificate operation.',
  },
)

export const UpdateCertificateRequestSchema = t.Object(
  {},
  {
    title: 'UpdateCertificateRequest',
    description: 'The input for the UpdateCertificate operation.',
  },
)

export const UpdateCustomMetricRequestSchema = t.Object(
  { displayName: t.Intersect([CustomMetricDisplayNameSchema, t.Unknown()]) },
  { title: 'UpdateCustomMetricRequest' },
)

export const UpdateDimensionRequestSchema = t.Object(
  { stringValues: t.Intersect([DimensionStringValuesSchema, t.Unknown()]) },
  { title: 'UpdateDimensionRequest' },
)

export const UpdateDomainConfigurationRequestSchema = t.Object(
  {
    authorizerConfig: t.Optional(t.Intersect([AuthorizerConfigSchema, t.Unknown()])),
    domainConfigurationStatus: t.Optional(
      t.Intersect([DomainConfigurationStatusSchema, t.Unknown()]),
    ),
    removeAuthorizerConfig: t.Optional(t.Intersect([RemoveAuthorizerConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateDomainConfigurationRequest' },
)

export const UpdateDynamicThingGroupRequestSchema = t.Object(
  {
    thingGroupProperties: t.Intersect([ThingGroupPropertiesSchema, t.Unknown()]),
    expectedVersion: t.Optional(t.Intersect([OptionalVersionSchema, t.Unknown()])),
    indexName: t.Optional(t.Intersect([IndexNameSchema, t.Unknown()])),
    queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
  },
  { title: 'UpdateDynamicThingGroupRequest' },
)

export const UpdateEventConfigurationsRequestSchema = t.Object(
  { eventConfigurations: t.Optional(t.Intersect([EventConfigurationsSchema, t.Unknown()])) },
  { title: 'UpdateEventConfigurationsRequest' },
)

export const UpdateFleetMetricRequestSchema = t.Object(
  {
    queryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    aggregationType: t.Optional(t.Intersect([AggregationTypeSchema, t.Unknown()])),
    period: t.Optional(t.Intersect([FleetMetricPeriodSchema, t.Unknown()])),
    aggregationField: t.Optional(t.Intersect([AggregationFieldSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([FleetMetricDescriptionSchema, t.Unknown()])),
    queryVersion: t.Optional(t.Intersect([QueryVersionSchema, t.Unknown()])),
    indexName: t.Intersect([IndexNameSchema, t.Unknown()]),
    unit: t.Optional(t.Intersect([FleetMetricUnitSchema, t.Unknown()])),
    expectedVersion: t.Optional(t.Intersect([OptionalVersionSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetMetricRequest' },
)

export const UpdateIndexingConfigurationRequestSchema = t.Object(
  {
    thingIndexingConfiguration: t.Optional(
      t.Intersect([ThingIndexingConfigurationSchema, t.Unknown()]),
    ),
    thingGroupIndexingConfiguration: t.Optional(
      t.Intersect([ThingGroupIndexingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateIndexingConfigurationRequest' },
)

export const UpdateJobRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([JobDescriptionSchema, t.Unknown()])),
    presignedUrlConfig: t.Optional(t.Intersect([PresignedUrlConfigSchema, t.Unknown()])),
    jobExecutionsRolloutConfig: t.Optional(
      t.Intersect([JobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    abortConfig: t.Optional(t.Intersect([AbortConfigSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([TimeoutConfigSchema, t.Unknown()])),
    jobExecutionsRetryConfig: t.Optional(
      t.Intersect([JobExecutionsRetryConfigSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateJobRequest' },
)

export const UpdateMitigationActionRequestSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    actionParams: t.Optional(t.Intersect([MitigationActionParamsSchema, t.Unknown()])),
  },
  { title: 'UpdateMitigationActionRequest' },
)

export const UpdateProvisioningTemplateRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([TemplateDescriptionSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([EnabledSchema, t.Unknown()])),
    defaultVersionId: t.Optional(t.Intersect([TemplateVersionIdSchema, t.Unknown()])),
    provisioningRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    preProvisioningHook: t.Optional(t.Intersect([ProvisioningHookSchema, t.Unknown()])),
    removePreProvisioningHook: t.Optional(t.Intersect([RemoveHookSchema, t.Unknown()])),
  },
  { title: 'UpdateProvisioningTemplateRequest' },
)

export const UpdateRoleAliasRequestSchema = t.Object(
  {
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    credentialDurationSeconds: t.Optional(
      t.Intersect([CredentialDurationSecondsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateRoleAliasRequest' },
)

export const UpdateScheduledAuditRequestSchema = t.Object(
  {
    frequency: t.Optional(t.Intersect([AuditFrequencySchema, t.Unknown()])),
    dayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
    dayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    targetCheckNames: t.Optional(t.Intersect([TargetAuditCheckNamesSchema, t.Unknown()])),
  },
  { title: 'UpdateScheduledAuditRequest' },
)

export const UpdateSecurityProfileRequestSchema = t.Object(
  {
    securityProfileDescription: t.Optional(
      t.Intersect([SecurityProfileDescriptionSchema, t.Unknown()]),
    ),
    behaviors: t.Optional(t.Intersect([BehaviorsSchema, t.Unknown()])),
    alertTargets: t.Optional(t.Intersect([AlertTargetsSchema, t.Unknown()])),
    additionalMetricsToRetain: t.Optional(
      t.Intersect([AdditionalMetricsToRetainListSchema, t.Unknown()]),
    ),
    additionalMetricsToRetainV2: t.Optional(
      t.Intersect([AdditionalMetricsToRetainV2ListSchema, t.Unknown()]),
    ),
    deleteBehaviors: t.Optional(t.Intersect([DeleteBehaviorsSchema, t.Unknown()])),
    deleteAlertTargets: t.Optional(t.Intersect([DeleteAlertTargetsSchema, t.Unknown()])),
    deleteAdditionalMetricsToRetain: t.Optional(
      t.Intersect([DeleteAdditionalMetricsToRetainSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSecurityProfileRequest' },
)

export const UpdateStreamRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StreamDescriptionSchema, t.Unknown()])),
    files: t.Optional(t.Intersect([StreamFilesSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateStreamRequest' },
)

export const UpdateThingGroupRequestSchema = t.Object(
  {
    thingGroupProperties: t.Intersect([ThingGroupPropertiesSchema, t.Unknown()]),
    expectedVersion: t.Optional(t.Intersect([OptionalVersionSchema, t.Unknown()])),
  },
  { title: 'UpdateThingGroupRequest' },
)

export const UpdateThingGroupsForThingRequestSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([ThingNameSchema, t.Unknown()])),
    thingGroupsToAdd: t.Optional(t.Intersect([ThingGroupListSchema, t.Unknown()])),
    thingGroupsToRemove: t.Optional(t.Intersect([ThingGroupListSchema, t.Unknown()])),
    overrideDynamicGroups: t.Optional(t.Intersect([OverrideDynamicGroupsSchema, t.Unknown()])),
  },
  { title: 'UpdateThingGroupsForThingRequest' },
)

export const UpdateThingRequestSchema = t.Object(
  {
    thingTypeName: t.Optional(t.Intersect([ThingTypeNameSchema, t.Unknown()])),
    attributePayload: t.Optional(t.Intersect([AttributePayloadSchema, t.Unknown()])),
    expectedVersion: t.Optional(t.Intersect([OptionalVersionSchema, t.Unknown()])),
    removeThingType: t.Optional(t.Intersect([RemoveThingTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateThingRequest', description: 'The input for the UpdateThing operation.' },
)

export const UpdateTopicRuleDestinationRequestSchema = t.Object(
  {
    arn: t.Intersect([AwsArnSchema, t.Unknown()]),
    status: t.Intersect([TopicRuleDestinationStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateTopicRuleDestinationRequest' },
)

export const ValidateSecurityProfileBehaviorsRequestSchema = t.Object(
  { behaviors: t.Intersect([BehaviorsSchema, t.Unknown()]) },
  { title: 'ValidateSecurityProfileBehaviorsRequest' },
)
