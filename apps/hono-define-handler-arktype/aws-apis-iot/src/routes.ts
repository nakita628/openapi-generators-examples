import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const TransferAlreadyCompletedExceptionSchema = type('unknown')

export type TransferAlreadyCompletedException = typeof TransferAlreadyCompletedExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const AddThingToBillingGroupResponseSchema = type({})

export type AddThingToBillingGroupResponse = typeof AddThingToBillingGroupResponseSchema.infer

export const AddThingToThingGroupResponseSchema = type({})

export type AddThingToThingGroupResponse = typeof AddThingToThingGroupResponseSchema.infer

export const JobArnSchema = type('string')

export type JobArn = typeof JobArnSchema.infer

export const JobIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobId = typeof JobIdSchema.infer

export const JobDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type JobDescription = typeof JobDescriptionSchema.infer

export const AssociateTargetsWithJobResponseSchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('An ARN identifying the job.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
})

export type AssociateTargetsWithJobResponse = typeof AssociateTargetsWithJobResponseSchema.infer

export const TargetArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type TargetArn = typeof TargetArnSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AttachSecurityProfileResponseSchema = type({})

export type AttachSecurityProfileResponse = typeof AttachSecurityProfileResponseSchema.infer

export const VersionConflictExceptionSchema = type('unknown')

export type VersionConflictException = typeof VersionConflictExceptionSchema.infer

export const AttachThingPrincipalResponseSchema = type({}).describe(
  'The output from the AttachThingPrincipal operation.',
)

export type AttachThingPrincipalResponse = typeof AttachThingPrincipalResponseSchema.infer

export const CancelAuditMitigationActionsTaskResponseSchema = type({})

export type CancelAuditMitigationActionsTaskResponse =
  typeof CancelAuditMitigationActionsTaskResponseSchema.infer

export const CancelAuditTaskResponseSchema = type({})

export type CancelAuditTaskResponse = typeof CancelAuditTaskResponseSchema.infer

export const CancelDetectMitigationActionsTaskResponseSchema = type({})

export type CancelDetectMitigationActionsTaskResponse =
  typeof CancelDetectMitigationActionsTaskResponseSchema.infer

export const CancelJobResponseSchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('The job ARN.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
})

export type CancelJobResponse = typeof CancelJobResponseSchema.infer

export const DetailsValueSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type DetailsValue = typeof DetailsValueSchema.infer

export const InvalidStateTransitionExceptionSchema = type('unknown')

export type InvalidStateTransitionException = typeof InvalidStateTransitionExceptionSchema.infer

export const ClearDefaultAuthorizerResponseSchema = type({})

export type ClearDefaultAuthorizerResponse = typeof ClearDefaultAuthorizerResponseSchema.infer

export const ConfirmTopicRuleDestinationResponseSchema = type({})

export type ConfirmTopicRuleDestinationResponse =
  typeof ConfirmTopicRuleDestinationResponseSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const ConflictingResourceUpdateExceptionSchema = type('unknown')

export type ConflictingResourceUpdateException =
  typeof ConflictingResourceUpdateExceptionSchema.infer

export const CreateAuditSuppressionResponseSchema = type({})

export type CreateAuditSuppressionResponse = typeof CreateAuditSuppressionResponseSchema.infer

export const CertificateIdSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))

export type CertificateId = typeof CertificateIdSchema.infer

export const CognitoIdentityPoolIdSchema = type('string')

export type CognitoIdentityPoolId = typeof CognitoIdentityPoolIdSchema.infer

export const ClientIdSchema = type('string')

export type ClientId = typeof ClientIdSchema.infer

export const PolicyNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyVersionIdSchema = type('string').and(/[0-9]+/)

export type PolicyVersionId = typeof PolicyVersionIdSchema.infer

export const PolicyVersionIdentifierSchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
  'policyVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The ID of the version of the policy associated with the resource.'),
  ),
}).describe('Information about the version of the policy associated with the resource.')

export type PolicyVersionIdentifier = typeof PolicyVersionIdentifierSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const RoleAliasArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleAliasArn = typeof RoleAliasArnSchema.infer

export const IssuerCertificateSubjectSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type IssuerCertificateSubject = typeof IssuerCertificateSubjectSchema.infer

export const IssuerIdSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type IssuerId = typeof IssuerIdSchema.infer

export const IssuerCertificateSerialNumberSchema = type('string')
  .and(/[a-fA-F0-9:]+/)
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type IssuerCertificateSerialNumber = typeof IssuerCertificateSerialNumberSchema.infer

export const IssuerCertificateIdentifierSchema = type({
  'issuerCertificateSubject?': type(IssuerCertificateSubjectSchema).and(
    type('unknown').describe('The subject of the issuer certificate.'),
  ),
  'issuerId?': type(IssuerIdSchema).and(type('unknown').describe('The issuer ID.')),
  'issuerCertificateSerialNumber?': type(IssuerCertificateSerialNumberSchema).and(
    type('unknown').describe('The issuer certificate serial number.'),
  ),
}).describe('The certificate issuer indentifier.')

export type IssuerCertificateIdentifier = typeof IssuerCertificateIdentifierSchema.infer

export const CertificateArnSchema = type('string')

export type CertificateArn = typeof CertificateArnSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const AuthorizerNameSchema = type('string')
  .and(/[\w=,@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AuthorizerName = typeof AuthorizerNameSchema.infer

export const AuthorizerArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type AuthorizerArn = typeof AuthorizerArnSchema.infer

export const CreateAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe("The authorizer's name."),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
})

export type CreateAuthorizerResponse = typeof CreateAuthorizerResponseSchema.infer

export const KeyValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))

export type KeyValue = typeof KeyValueSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  'Value?': type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
}).describe('A set of key/value pairs that are used to manage the resource.')

export type Tag = typeof TagSchema.infer

export const BillingGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BillingGroupName = typeof BillingGroupNameSchema.infer

export const BillingGroupArnSchema = type('string')

export type BillingGroupArn = typeof BillingGroupArnSchema.infer

export const BillingGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BillingGroupId = typeof BillingGroupIdSchema.infer

export const CreateBillingGroupResponseSchema = type({
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe('The name you gave to the billing group.'),
  ),
  'billingGroupArn?': type(BillingGroupArnSchema).and(
    type('unknown').describe('The ARN of the billing group.'),
  ),
  'billingGroupId?': type(BillingGroupIdSchema).and(
    type('unknown').describe('The ID of the billing group.'),
  ),
})

export type CreateBillingGroupResponse = typeof CreateBillingGroupResponseSchema.infer

export const BillingGroupDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type BillingGroupDescription = typeof BillingGroupDescriptionSchema.infer

export const CertificatePemSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
  .describe('The PEM of a certificate.')

export type CertificatePem = typeof CertificatePemSchema.infer

export const CreateCertificateFromCsrResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the certificate. You can use the ARN as a principal for policy operations.',
    ),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'The ID of the certificate. Certificate management operations only take a certificateId.',
    ),
  ),
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
}).describe('The output from the CreateCertificateFromCsr operation.')

export type CreateCertificateFromCsrResponse = typeof CreateCertificateFromCsrResponseSchema.infer

export const MetricNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const CustomMetricArnSchema = type('string')

export type CustomMetricArn = typeof CustomMetricArnSchema.infer

export const CreateCustomMetricResponseSchema = type({
  'metricName?': type(MetricNameSchema).and(
    type('unknown').describe(' The name of the custom metric to be used in the metric report. '),
  ),
  'metricArn?': type(CustomMetricArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Number (ARN) of the custom metric. For example, <code>arn:<i>aws-partition</i>:iot:<i>region</i>:<i>accountId</i>:custommetric/<i>metricName</i> </code> ',
    ),
  ),
})

export type CreateCustomMetricResponse = typeof CreateCustomMetricResponseSchema.infer

export const DimensionNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DimensionName = typeof DimensionNameSchema.infer

export const DimensionArnSchema = type('string')

export type DimensionArn = typeof DimensionArnSchema.infer

export const CreateDimensionResponseSchema = type({
  'name?': type(DimensionNameSchema).and(
    type('unknown').describe('A unique identifier for the dimension.'),
  ),
  'arn?': type(DimensionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created dimension.'),
  ),
})

export type CreateDimensionResponse = typeof CreateDimensionResponseSchema.infer

export const DimensionStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DimensionStringValue = typeof DimensionStringValueSchema.infer

export const DomainConfigurationNameSchema = type('string')
  .and(/[\w.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DomainConfigurationName = typeof DomainConfigurationNameSchema.infer

export const DomainConfigurationArnSchema = type('string')

export type DomainConfigurationArn = typeof DomainConfigurationArnSchema.infer

export const CreateDomainConfigurationResponseSchema = type({
  'domainConfigurationName?': type(DomainConfigurationNameSchema).and(
    type('unknown').describe('The name of the domain configuration.'),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration.'),
  ),
})

export type CreateDomainConfigurationResponse = typeof CreateDomainConfigurationResponseSchema.infer

export const AcmCertificateArnSchema = type('string')
  .and(
    /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AcmCertificateArn = typeof AcmCertificateArnSchema.infer

export const AllowAuthorizerOverrideSchema = type('boolean')

export type AllowAuthorizerOverride = typeof AllowAuthorizerOverrideSchema.infer

export const CertificateValidationExceptionSchema = type('unknown')

export type CertificateValidationException = typeof CertificateValidationExceptionSchema.infer

export const ThingGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ThingGroupName = typeof ThingGroupNameSchema.infer

export const ThingGroupArnSchema = type('string')

export type ThingGroupArn = typeof ThingGroupArnSchema.infer

export const ThingGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ThingGroupId = typeof ThingGroupIdSchema.infer

export const IndexNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IndexName = typeof IndexNameSchema.infer

export const QueryStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type QueryString = typeof QueryStringSchema.infer

export const QueryVersionSchema = type('string')

export type QueryVersion = typeof QueryVersionSchema.infer

export const CreateDynamicThingGroupResponseSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The dynamic thing group name.'),
  ),
  'thingGroupArn?': type(ThingGroupArnSchema).and(
    type('unknown').describe('The dynamic thing group ARN.'),
  ),
  'thingGroupId?': type(ThingGroupIdSchema).and(
    type('unknown').describe('The dynamic thing group ID.'),
  ),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The dynamic thing group index name.'),
  ),
  'queryString?': type(QueryStringSchema).and(
    type('unknown').describe('The dynamic thing group search query string.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe('The dynamic thing group query version.'),
  ),
})

export type CreateDynamicThingGroupResponse = typeof CreateDynamicThingGroupResponseSchema.infer

export const ThingGroupDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type ThingGroupDescription = typeof ThingGroupDescriptionSchema.infer

export const AttributeValueSchema = type('string')
  .and(/[a-zA-Z0-9_.,@\/:#-]*/)
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributesSchema = type({ '[string]': AttributeValueSchema })

export type Attributes = typeof AttributesSchema.infer

export const FlagSchema = type('boolean')

export type Flag = typeof FlagSchema.infer

export const AttributePayloadSchema = type({
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
    ),
  ),
  'merge?': type(FlagSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
    ),
  ),
}).describe('The attribute payload.')

export type AttributePayload = typeof AttributePayloadSchema.infer

export const InvalidQueryExceptionSchema = type('unknown')

export type InvalidQueryException = typeof InvalidQueryExceptionSchema.infer

export const FleetMetricNameSchema = type('string')
  .and(/[a-zA-Z0-9_\-\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FleetMetricName = typeof FleetMetricNameSchema.infer

export const FleetMetricArnSchema = type('string')

export type FleetMetricArn = typeof FleetMetricArnSchema.infer

export const CreateFleetMetricResponseSchema = type({
  'metricName?': type(FleetMetricNameSchema).and(
    type('unknown').describe('The name of the fleet metric to create.'),
  ),
  'metricArn?': type(FleetMetricArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the new fleet metric.'),
  ),
})

export type CreateFleetMetricResponse = typeof CreateFleetMetricResponseSchema.infer

export const AggregationTypeNameSchema = type("'Statistics' | 'Percentiles' | 'Cardinality'")

export type AggregationTypeName = typeof AggregationTypeNameSchema.infer

export const AggregationTypeValueSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type AggregationTypeValue = typeof AggregationTypeValueSchema.infer

export const AggregationTypeValuesSchema = type(AggregationTypeValueSchema).array()

export type AggregationTypeValues = typeof AggregationTypeValuesSchema.infer

export const InvalidAggregationExceptionSchema = type('unknown')

export type InvalidAggregationException = typeof InvalidAggregationExceptionSchema.infer

export const IndexNotReadyExceptionSchema = type('unknown')

export type IndexNotReadyException = typeof IndexNotReadyExceptionSchema.infer

export const CreateJobResponseSchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('The job ARN.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job.'),
  ),
  'description?': type(JobDescriptionSchema).and(type('unknown').describe('The job description.')),
})

export type CreateJobResponse = typeof CreateJobResponseSchema.infer

export const ExpiresInSecSchema = type('number.integer >= 60 & number.integer <= 3600')

export type ExpiresInSec = typeof ExpiresInSecSchema.infer

export const MaxJobExecutionsPerMinSchema = type('number.integer >= 1')

export type MaxJobExecutionsPerMin = typeof MaxJobExecutionsPerMinSchema.infer

export const RolloutRatePerMinuteSchema = type('number.integer >= 1 & number.integer <= 1000')

export type RolloutRatePerMinute = typeof RolloutRatePerMinuteSchema.infer

export const IncrementFactorSchema = type('number >= 1.1 & number <= 5')

export type IncrementFactor = typeof IncrementFactorSchema.infer

export const NumberOfThingsSchema = type('number.integer >= 1')

export type NumberOfThings = typeof NumberOfThingsSchema.infer

export const RateIncreaseCriteriaSchema = type({
  'numberOfNotifiedThings?': type(NumberOfThingsSchema).and(
    type('unknown').describe(
      'The threshold for number of notified things that will initiate the increase in rate of rollout.',
    ),
  ),
  'numberOfSucceededThings?': type(NumberOfThingsSchema).and(
    type('unknown').describe(
      'The threshold for number of succeeded things that will initiate the increase in rate of rollout.',
    ),
  ),
}).describe(
  'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
)

export type RateIncreaseCriteria = typeof RateIncreaseCriteriaSchema.infer

export const ExponentialRolloutRateSchema = type({
  baseRatePerMinute: type(RolloutRatePerMinuteSchema).and(
    type('unknown').describe(
      'The minimum number of things that will be notified of a pending job, per minute at the start of job rollout. This parameter allows you to define the initial rate of rollout.',
    ),
  ),
  incrementFactor: type(IncrementFactorSchema).and(
    type('unknown').describe(
      '<p>The exponential factor to increase the rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
    ),
  ),
  rateIncreaseCriteria: type(RateIncreaseCriteriaSchema).and(
    type('unknown').describe('The criteria to initiate the increase in rate of rollout for a job.'),
  ),
}).describe('Allows you to create an exponential rate of rollout for a job.')

export type ExponentialRolloutRate = typeof ExponentialRolloutRateSchema.infer

export const JobExecutionFailureTypeSchema = type("'FAILED' | 'REJECTED' | 'TIMED_OUT' | 'ALL'")

export type JobExecutionFailureType = typeof JobExecutionFailureTypeSchema.infer

export const AbortActionSchema = type("'CANCEL'")

export type AbortAction = typeof AbortActionSchema.infer

export const AbortThresholdPercentageSchema = type('number <= 100')

export type AbortThresholdPercentage = typeof AbortThresholdPercentageSchema.infer

export const MinimumNumberOfExecutedThingsSchema = type('number.integer >= 1')

export type MinimumNumberOfExecutedThings = typeof MinimumNumberOfExecutedThingsSchema.infer

export const AbortCriteriaSchema = type({
  failureType: type(JobExecutionFailureTypeSchema).and(
    type('unknown').describe('The type of job execution failures that can initiate a job abort.'),
  ),
  action: type(AbortActionSchema).and(
    type('unknown').describe('The type of job action to take to initiate the job abort.'),
  ),
  thresholdPercentage: type(AbortThresholdPercentageSchema).and(
    type('unknown').describe(
      '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
    ),
  ),
  minNumberOfExecutedThings: type(MinimumNumberOfExecutedThingsSchema).and(
    type('unknown').describe(
      'The minimum number of things which must receive job execution notifications before the job can be aborted.',
    ),
  ),
}).describe('The criteria that determine when and how a job abort takes place.')

export type AbortCriteria = typeof AbortCriteriaSchema.infer

export const AbortCriteriaListSchema = type(type(AbortCriteriaSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AbortCriteriaList = typeof AbortCriteriaListSchema.infer

export const InProgressTimeoutInMinutesSchema = type('number.integer')

export type InProgressTimeoutInMinutes = typeof InProgressTimeoutInMinutesSchema.infer

export const RetryableFailureTypeSchema = type("'FAILED' | 'TIMED_OUT' | 'ALL'")

export type RetryableFailureType = typeof RetryableFailureTypeSchema.infer

export const NumberOfRetriesSchema = type('number.integer >= 0 & number.integer <= 10')

export type NumberOfRetries = typeof NumberOfRetriesSchema.infer

export const RetryCriteriaSchema = type({
  failureType: type(RetryableFailureTypeSchema).and(
    type('unknown').describe('The type of job execution failures that can initiate a job retry.'),
  ),
  numberOfRetries: type(NumberOfRetriesSchema).and(
    type('unknown').describe('The number of retries allowed for a failure type for the job.'),
  ),
}).describe(
  'The criteria that determines how many retries are allowed for each failure type for a job.',
)

export type RetryCriteria = typeof RetryCriteriaSchema.infer

export const RetryCriteriaListSchema = type(type(RetryCriteriaSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type RetryCriteriaList = typeof RetryCriteriaListSchema.infer

export const ParameterValueSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ParameterValue = typeof ParameterValueSchema.infer

export const StringDateTimeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type StringDateTime = typeof StringDateTimeSchema.infer

export const JobEndBehaviorSchema = type("'STOP_ROLLOUT' | 'CANCEL' | 'FORCE_CANCEL'")

export type JobEndBehavior = typeof JobEndBehaviorSchema.infer

export const CronExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CronExpression = typeof CronExpressionSchema.infer

export const DurationInMinutesSchema = type('number.integer >= 30 & number.integer <= 1430')

export type DurationInMinutes = typeof DurationInMinutesSchema.infer

export const MaintenanceWindowSchema = type({
  startTime: type(CronExpressionSchema).and(
    type('unknown').describe('Displays the start time of the next maintenance window.'),
  ),
  durationInMinutes: type(DurationInMinutesSchema).and(
    type('unknown').describe('Displays the duration of the next maintenance window.'),
  ),
}).describe(
  'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
)

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const MaintenanceWindowsSchema = type(MaintenanceWindowSchema).array()

export type MaintenanceWindows = typeof MaintenanceWindowsSchema.infer

export const JobTemplateArnSchema = type('string')
  .and(/^arn:[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type JobTemplateArn = typeof JobTemplateArnSchema.infer

export const JobTemplateIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type JobTemplateId = typeof JobTemplateIdSchema.infer

export const CreateJobTemplateResponseSchema = type({
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template.'),
  ),
  'jobTemplateId?': type(JobTemplateIdSchema).and(
    type('unknown').describe('The unique identifier of the job template.'),
  ),
})

export type CreateJobTemplateResponse = typeof CreateJobTemplateResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const PublicKeySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type PublicKey = typeof PublicKeySchema.infer

export const PrivateKeySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type PrivateKey = typeof PrivateKeySchema.infer

export const KeyPairSchema = type({
  'PublicKey?': type(PublicKeySchema).and(type('unknown').describe('The public key.')),
  'PrivateKey?': type(PrivateKeySchema).and(type('unknown').describe('The private key.')),
}).describe('Describes a key pair.')

export type KeyPair = typeof KeyPairSchema.infer

export const CreateKeysAndCertificateResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the certificate.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'The ID of the certificate. IoT issues a default subject name for the certificate (for example, IoT Certificate).',
    ),
  ),
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'keyPair?': type(KeyPairSchema).and(type('unknown').describe('The generated key pair.')),
}).describe('The output of the CreateKeysAndCertificate operation.')

export type CreateKeysAndCertificateResponse = typeof CreateKeysAndCertificateResponseSchema.infer

export const MitigationActionArnSchema = type('string')

export type MitigationActionArn = typeof MitigationActionArnSchema.infer

export const MitigationActionIdSchema = type('string')

export type MitigationActionId = typeof MitigationActionIdSchema.infer

export const CreateMitigationActionResponseSchema = type({
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The ARN for the new mitigation action.'),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for the new mitigation action.'),
  ),
})

export type CreateMitigationActionResponse = typeof CreateMitigationActionResponseSchema.infer

export const DeviceCertificateUpdateActionSchema = type("'DEACTIVATE'")

export type DeviceCertificateUpdateAction = typeof DeviceCertificateUpdateActionSchema.infer

export const UpdateDeviceCertificateParamsSchema = type({
  action: type(DeviceCertificateUpdateActionSchema).and(
    type('unknown').describe(
      'The action that you want to apply to the device certificate. The only supported value is <code>DEACTIVATE</code>.',
    ),
  ),
}).describe(
  'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
)

export type UpdateDeviceCertificateParams = typeof UpdateDeviceCertificateParamsSchema.infer

export const CACertificateUpdateActionSchema = type("'DEACTIVATE'")

export type CACertificateUpdateAction = typeof CACertificateUpdateActionSchema.infer

export const UpdateCACertificateParamsSchema = type({
  action: type(CACertificateUpdateActionSchema).and(
    type('unknown').describe(
      'The action that you want to apply to the CA certificate. The only supported value is <code>DEACTIVATE</code>.',
    ),
  ),
}).describe(
  'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
)

export type UpdateCACertificateParams = typeof UpdateCACertificateParamsSchema.infer

export const ThingGroupNamesSchema = type(type(ThingGroupNameSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type ThingGroupNames = typeof ThingGroupNamesSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const AddThingsToThingGroupParamsSchema = type({
  thingGroupNames: type(ThingGroupNamesSchema).and(
    type('unknown').describe(
      "The list of groups to which you want to add the things that triggered the mitigation action. You can add a thing to a maximum of 10 groups, but you can't add a thing to more than one group in the same hierarchy.",
    ),
  ),
  'overrideDynamicGroups?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Specifies if this mitigation action can move the things that triggered the mitigation action even if they are part of one or more dynamic thing groups.',
    ),
  ),
}).describe(
  'Parameters used when defining a mitigation action that move a set of things to a thing group.',
)

export type AddThingsToThingGroupParams = typeof AddThingsToThingGroupParamsSchema.infer

export const PolicyTemplateNameSchema = type("'BLANK_POLICY'")

export type PolicyTemplateName = typeof PolicyTemplateNameSchema.infer

export const ReplaceDefaultPolicyVersionParamsSchema = type({
  templateName: type(PolicyTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.',
    ),
  ),
}).describe(
  'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
)

export type ReplaceDefaultPolicyVersionParams = typeof ReplaceDefaultPolicyVersionParamsSchema.infer

export const LogLevelSchema = type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'")

export type LogLevel = typeof LogLevelSchema.infer

export const EnableIoTLoggingParamsSchema = type({
  roleArnForLogging: type(RoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the IAM role used for logging.'),
  ),
  logLevel: type(LogLevelSchema).and(
    type('unknown').describe('Specifies the type of information to be logged.'),
  ),
}).describe(
  'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
)

export type EnableIoTLoggingParams = typeof EnableIoTLoggingParamsSchema.infer

export const SnsTopicArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'),
)

export type SnsTopicArn = typeof SnsTopicArnSchema.infer

export const PublishFindingToSnsParamsSchema = type({
  topicArn: type(SnsTopicArnSchema).and(
    type('unknown').describe('The ARN of the topic to which you want to publish the findings.'),
  ),
}).describe(
  'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
)

export type PublishFindingToSnsParams = typeof PublishFindingToSnsParamsSchema.infer

export const OTAUpdateIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OTAUpdateId = typeof OTAUpdateIdSchema.infer

export const AwsIotJobIdSchema = type('string')

export type AwsIotJobId = typeof AwsIotJobIdSchema.infer

export const OTAUpdateArnSchema = type('string')

export type OTAUpdateArn = typeof OTAUpdateArnSchema.infer

export const AwsIotJobArnSchema = type('string')

export type AwsIotJobArn = typeof AwsIotJobArnSchema.infer

export const OTAUpdateStatusSchema = type(
  "'CREATE_PENDING' | 'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED'",
)

export type OTAUpdateStatus = typeof OTAUpdateStatusSchema.infer

export const CreateOTAUpdateResponseSchema = type({
  'otaUpdateId?': type(OTAUpdateIdSchema).and(type('unknown').describe('The OTA update ID.')),
  'awsIotJobId?': type(AwsIotJobIdSchema).and(
    type('unknown').describe('The IoT job ID associated with the OTA update.'),
  ),
  'otaUpdateArn?': type(OTAUpdateArnSchema).and(type('unknown').describe('The OTA update ARN.')),
  'awsIotJobArn?': type(AwsIotJobArnSchema).and(
    type('unknown').describe('The IoT job ARN associated with the OTA update.'),
  ),
  'otaUpdateStatus?': type(OTAUpdateStatusSchema).and(
    type('unknown').describe('The OTA update status.'),
  ),
})

export type CreateOTAUpdateResponse = typeof CreateOTAUpdateResponseSchema.infer

export const TargetSchema = type('string')

export type Target = typeof TargetSchema.infer

export const ProtocolSchema = type("'MQTT' | 'HTTP'")

export type Protocol = typeof ProtocolSchema.infer

export const MaximumPerMinuteSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaximumPerMinute = typeof MaximumPerMinuteSchema.infer

export const AwsJobRolloutRatePerMinuteSchema = type('number.integer >= 1 & number.integer <= 1000')

export type AwsJobRolloutRatePerMinute = typeof AwsJobRolloutRatePerMinuteSchema.infer

export const AwsJobRolloutIncrementFactorSchema = type('number')

export type AwsJobRolloutIncrementFactor = typeof AwsJobRolloutIncrementFactorSchema.infer

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = type('number.integer >= 1')

export type AwsJobRateIncreaseCriteriaNumberOfThings =
  typeof AwsJobRateIncreaseCriteriaNumberOfThingsSchema.infer

export const AwsJobRateIncreaseCriteriaSchema = type({
  'numberOfNotifiedThings?': type(AwsJobRateIncreaseCriteriaNumberOfThingsSchema).and(
    type('unknown').describe(
      'When this number of things have been notified, it will initiate an increase in the rollout rate.',
    ),
  ),
  'numberOfSucceededThings?': type(AwsJobRateIncreaseCriteriaNumberOfThingsSchema).and(
    type('unknown').describe(
      'When this number of things have succeeded in their job execution, it will initiate an increase in the rollout rate.',
    ),
  ),
}).describe('The criteria to initiate the increase in rate of rollout for a job.')

export type AwsJobRateIncreaseCriteria = typeof AwsJobRateIncreaseCriteriaSchema.infer

export const AwsJobExponentialRolloutRateSchema = type({
  baseRatePerMinute: type(AwsJobRolloutRatePerMinuteSchema).and(
    type('unknown').describe(
      'The minimum number of things that will be notified of a pending job, per minute, at the start of the job rollout. This is the initial rate of the rollout.',
    ),
  ),
  incrementFactor: type(AwsJobRolloutIncrementFactorSchema).and(
    type('unknown').describe(
      'The rate of increase for a job rollout. The number of things notified is multiplied by this factor.',
    ),
  ),
  rateIncreaseCriteria: type(AwsJobRateIncreaseCriteriaSchema).and(
    type('unknown').describe(
      '<p>The criteria to initiate the increase in rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
    ),
  ),
}).describe(
  'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
)

export type AwsJobExponentialRolloutRate = typeof AwsJobExponentialRolloutRateSchema.infer

export const ExpiresInSecondsSchema = type('number.integer')

export type ExpiresInSeconds = typeof ExpiresInSecondsSchema.infer

export const AwsJobAbortCriteriaFailureTypeSchema = type(
  "'FAILED' | 'REJECTED' | 'TIMED_OUT' | 'ALL'",
)

export type AwsJobAbortCriteriaFailureType = typeof AwsJobAbortCriteriaFailureTypeSchema.infer

export const AwsJobAbortCriteriaAbortActionSchema = type("'CANCEL'")

export type AwsJobAbortCriteriaAbortAction = typeof AwsJobAbortCriteriaAbortActionSchema.infer

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = type('number <= 100')

export type AwsJobAbortCriteriaAbortThresholdPercentage =
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema.infer

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = type('number.integer >= 1')

export type AwsJobAbortCriteriaMinimumNumberOfExecutedThings =
  typeof AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema.infer

export const AwsJobAbortCriteriaSchema = type({
  failureType: type(AwsJobAbortCriteriaFailureTypeSchema).and(
    type('unknown').describe('The type of job execution failures that can initiate a job abort.'),
  ),
  action: type(AwsJobAbortCriteriaAbortActionSchema).and(
    type('unknown').describe('The type of job action to take to initiate the job abort.'),
  ),
  thresholdPercentage: type(AwsJobAbortCriteriaAbortThresholdPercentageSchema).and(
    type('unknown').describe(
      '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
    ),
  ),
  minNumberOfExecutedThings: type(AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema).and(
    type('unknown').describe(
      'The minimum number of things which must receive job execution notifications before the job can be aborted.',
    ),
  ),
}).describe('The criteria that determine when and how a job abort takes place.')

export type AwsJobAbortCriteria = typeof AwsJobAbortCriteriaSchema.infer

export const AwsJobAbortCriteriaListSchema = type(type(AwsJobAbortCriteriaSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AwsJobAbortCriteriaList = typeof AwsJobAbortCriteriaListSchema.infer

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = type('number.integer')

export type AwsJobTimeoutInProgressTimeoutInMinutes =
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema.infer

export const FileNameSchema = type('string')

export type FileName = typeof FileNameSchema.infer

export const FileTypeSchema = type('number.integer >= 0 & number.integer <= 255')

export type FileType = typeof FileTypeSchema.infer

export const OTAUpdateFileVersionSchema = type('string')

export type OTAUpdateFileVersion = typeof OTAUpdateFileVersionSchema.infer

export const StreamIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StreamId = typeof StreamIdSchema.infer

export const FileIdSchema = type('number.integer >= 0 & number.integer <= 255')

export type FileId = typeof FileIdSchema.infer

export const StreamSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'fileId?': type(FileIdSchema).and(
    type('unknown').describe('The ID of a file associated with a stream.'),
  ),
}).describe('Describes a group of files that can be streamed.')

export type Stream = typeof StreamSchema.infer

export const S3BucketSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type S3Key = typeof S3KeySchema.infer

export const S3VersionSchema = type('string')

export type S3Version = typeof S3VersionSchema.infer

export const S3LocationSchema = type({
  'bucket?': type(S3BucketSchema).and(type('unknown').describe('The S3 bucket.')),
  'key?': type(S3KeySchema).and(type('unknown').describe('The S3 key.')),
  'version?': type(S3VersionSchema).and(type('unknown').describe('The S3 bucket version.')),
}).describe('The S3 location.')

export type S3Location = typeof S3LocationSchema.infer

export const FileLocationSchema = type({
  'stream?': type(StreamSchema).and(
    type('unknown').describe('The stream that contains the OTA update.'),
  ),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the updated firmware in S3.'),
  ),
}).describe('The location of the OTA update.')

export type FileLocation = typeof FileLocationSchema.infer

export const SigningJobIdSchema = type('string')

export type SigningJobId = typeof SigningJobIdSchema.infer

export const PlatformSchema = type('string')

export type Platform = typeof PlatformSchema.infer

export const CertificatePathOnDeviceSchema = type('string')

export type CertificatePathOnDevice = typeof CertificatePathOnDeviceSchema.infer

export const SigningProfileParameterSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(type('unknown').describe('Certificate ARN.')),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The hardware platform of your device.'),
  ),
  'certificatePathOnDevice?': type(CertificatePathOnDeviceSchema).and(
    type('unknown').describe('The location of the code-signing certificate on your device.'),
  ),
}).describe('Describes the code-signing profile.')

export type SigningProfileParameter = typeof SigningProfileParameterSchema.infer

export const SigningProfileNameSchema = type('string')

export type SigningProfileName = typeof SigningProfileNameSchema.infer

export const PrefixSchema = type('string')

export type Prefix = typeof PrefixSchema.infer

export const S3DestinationSchema = type({
  'bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The S3 bucket that contains the updated firmware.'),
  ),
  'prefix?': type(PrefixSchema).and(type('unknown').describe('The S3 prefix.')),
}).describe('Describes the location of updated firmware in S3.')

export type S3Destination = typeof S3DestinationSchema.infer

export const DestinationSchema = type({
  's3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe('Describes the location in S3 of the updated firmware.'),
  ),
}).describe('Describes the location of the updated firmware.')

export type Destination = typeof DestinationSchema.infer

export const StartSigningJobParameterSchema = type({
  'signingProfileParameter?': type(SigningProfileParameterSchema).and(
    type('unknown').describe('Describes the code-signing profile.'),
  ),
  'signingProfileName?': type(SigningProfileNameSchema).and(
    type('unknown').describe('The code-signing profile name.'),
  ),
  'destination?': type(DestinationSchema).and(
    type('unknown').describe('The location to write the code-signed file.'),
  ),
}).describe('Information required to start a signing job.')

export type StartSigningJobParameter = typeof StartSigningJobParameterSchema.infer

export const SignatureSchema = type('string')

export type Signature = typeof SignatureSchema.infer

export const CodeSigningSignatureSchema = type({
  'inlineDocument?': type(SignatureSchema).and(
    type('unknown').describe(
      'A base64 encoded binary representation of the code signing signature.',
    ),
  ),
}).describe('Describes the signature for a file.')

export type CodeSigningSignature = typeof CodeSigningSignatureSchema.infer

export const CertificateNameSchema = type('string')

export type CertificateName = typeof CertificateNameSchema.infer

export const InlineDocumentSchema = type('string')

export type InlineDocument = typeof InlineDocumentSchema.infer

export const CodeSigningCertificateChainSchema = type({
  'certificateName?': type(CertificateNameSchema).and(
    type('unknown').describe('The name of the certificate.'),
  ),
  'inlineDocument?': type(InlineDocumentSchema).and(
    type('unknown').describe(
      'A base64 encoded binary representation of the code signing certificate chain.',
    ),
  ),
}).describe('Describes the certificate chain being used when code signing a file.')

export type CodeSigningCertificateChain = typeof CodeSigningCertificateChainSchema.infer

export const HashAlgorithmSchema = type('string')

export type HashAlgorithm = typeof HashAlgorithmSchema.infer

export const SignatureAlgorithmSchema = type('string')

export type SignatureAlgorithm = typeof SignatureAlgorithmSchema.infer

export const CustomCodeSigningSchema = type({
  'signature?': type(CodeSigningSignatureSchema).and(
    type('unknown').describe('The signature for the file.'),
  ),
  'certificateChain?': type(CodeSigningCertificateChainSchema).and(
    type('unknown').describe('The certificate chain.'),
  ),
  'hashAlgorithm?': type(HashAlgorithmSchema).and(
    type('unknown').describe(
      'The hash algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>SHA256</code> or <code>SHA1</code>, so you can pass either of them based on which was used for generating the signature.',
    ),
  ),
  'signatureAlgorithm?': type(SignatureAlgorithmSchema).and(
    type('unknown').describe(
      'The signature algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>ECDSA</code> or <code>RSA</code>, so you can pass either of them based on which was used for generating the signature.',
    ),
  ),
}).describe('Describes a custom method used to code sign a file.')

export type CustomCodeSigning = typeof CustomCodeSigningSchema.infer

export const CodeSigningSchema = type({
  'awsSignerJobId?': type(SigningJobIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>AWSSignerJob</code> which was created to sign the file.',
    ),
  ),
  'startSigningJobParameter?': type(StartSigningJobParameterSchema).and(
    type('unknown').describe('Describes the code-signing job.'),
  ),
  'customCodeSigning?': type(CustomCodeSigningSchema).and(
    type('unknown').describe('A custom method for code signing a file.'),
  ),
}).describe('Describes the method to use when code signing a file.')

export type CodeSigning = typeof CodeSigningSchema.infer

export const ValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Value = typeof ValueSchema.infer

export const AttributesMapSchema = type({ '[string]': ValueSchema })

export type AttributesMap = typeof AttributesMapSchema.infer

export const OTAUpdateFileSchema = type({
  'fileName?': type(FileNameSchema).and(type('unknown').describe('The name of the file.')),
  'fileType?': type(FileTypeSchema).and(
    type('unknown').describe(
      'An integer value you can include in the job document to allow your devices to identify the type of file received from the cloud.',
    ),
  ),
  'fileVersion?': type(OTAUpdateFileVersionSchema).and(
    type('unknown').describe('The file version.'),
  ),
  'fileLocation?': type(FileLocationSchema).and(
    type('unknown').describe('The location of the updated firmware.'),
  ),
  'codeSigning?': type(CodeSigningSchema).and(
    type('unknown').describe('The code signing method of the file.'),
  ),
  'attributes?': type(AttributesMapSchema).and(
    type('unknown').describe('A list of name/attribute pairs.'),
  ),
}).describe('Describes a file to be associated with an OTA update.')

export type OTAUpdateFile = typeof OTAUpdateFileSchema.infer

export const PolicyArnSchema = type('string')

export type PolicyArn = typeof PolicyArnSchema.infer

export const PolicyDocumentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 404600 || ctx.mustBe('at most 404600 characters'))

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const CreatePolicyResponseSchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The JSON document that describes the policy.'),
  ),
  'policyVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The policy version ID.'),
  ),
}).describe('The output from the CreatePolicy operation.')

export type CreatePolicyResponse = typeof CreatePolicyResponseSchema.infer

export const MalformedPolicyExceptionSchema = type('unknown')

export type MalformedPolicyException = typeof MalformedPolicyExceptionSchema.infer

export const IsDefaultVersionSchema = type('boolean')

export type IsDefaultVersion = typeof IsDefaultVersionSchema.infer

export const CreatePolicyVersionResponseSchema = type({
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The JSON document that describes the policy.'),
  ),
  'policyVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The policy version ID.'),
  ),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe('Specifies whether the policy version is the default.'),
  ),
}).describe('The output of the CreatePolicyVersion operation.')

export type CreatePolicyVersionResponse = typeof CreatePolicyVersionResponseSchema.infer

export const VersionsLimitExceededExceptionSchema = type('unknown')

export type VersionsLimitExceededException = typeof VersionsLimitExceededExceptionSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateType = typeof DateTypeSchema.infer

export const CreateProvisioningClaimResponseSchema = type({
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate.'),
  ),
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The provisioning claim certificate.'),
  ),
  'keyPair?': type(KeyPairSchema).and(type('unknown').describe('The provisioning claim key pair.')),
  'expiration?': type(DateTypeSchema).and(
    type('unknown').describe('The provisioning claim expiration time.'),
  ),
})

export type CreateProvisioningClaimResponse = typeof CreateProvisioningClaimResponseSchema.infer

export const TemplateArnSchema = type('string')

export type TemplateArn = typeof TemplateArnSchema.infer

export const TemplateNameSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type TemplateName = typeof TemplateNameSchema.infer

export const TemplateVersionIdSchema = type('number.integer')

export type TemplateVersionId = typeof TemplateVersionIdSchema.infer

export const CreateProvisioningTemplateResponseSchema = type({
  'templateArn?': type(TemplateArnSchema).and(
    type('unknown').describe('The ARN that identifies the provisioning template.'),
  ),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
  'defaultVersionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The default version of the provisioning template.'),
  ),
})

export type CreateProvisioningTemplateResponse =
  typeof CreateProvisioningTemplateResponseSchema.infer

export const PayloadVersionSchema = type('string')
  .and(/^[0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type PayloadVersion = typeof PayloadVersionSchema.infer

export const CreateProvisioningTemplateVersionResponseSchema = type({
  'templateArn?': type(TemplateArnSchema).and(
    type('unknown').describe('The ARN that identifies the provisioning template.'),
  ),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
  'versionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The version of the provisioning template.'),
  ),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe(
      'True if the provisioning template version is the default version, otherwise false.',
    ),
  ),
})

export type CreateProvisioningTemplateVersionResponse =
  typeof CreateProvisioningTemplateVersionResponseSchema.infer

export const RoleAliasSchema = type('string')
  .and(/[\w=,@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RoleAlias = typeof RoleAliasSchema.infer

export const CreateRoleAliasResponseSchema = type({
  'roleAlias?': type(RoleAliasSchema).and(type('unknown').describe('The role alias.')),
  'roleAliasArn?': type(RoleAliasArnSchema).and(type('unknown').describe('The role alias ARN.')),
})

export type CreateRoleAliasResponse = typeof CreateRoleAliasResponseSchema.infer

export const ScheduledAuditArnSchema = type('string')

export type ScheduledAuditArn = typeof ScheduledAuditArnSchema.infer

export const CreateScheduledAuditResponseSchema = type({
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
})

export type CreateScheduledAuditResponse = typeof CreateScheduledAuditResponseSchema.infer

export const AuditCheckNameSchema = type('string').describe(
  'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
)

export type AuditCheckName = typeof AuditCheckNameSchema.infer

export const SecurityProfileNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SecurityProfileName = typeof SecurityProfileNameSchema.infer

export const SecurityProfileArnSchema = type('string')

export type SecurityProfileArn = typeof SecurityProfileArnSchema.infer

export const CreateSecurityProfileResponseSchema = type({
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name you gave to the security profile.'),
  ),
  'securityProfileArn?': type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
})

export type CreateSecurityProfileResponse = typeof CreateSecurityProfileResponseSchema.infer

export const BehaviorNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type BehaviorName = typeof BehaviorNameSchema.infer

export const BehaviorMetricSchema = type('string')

export type BehaviorMetric = typeof BehaviorMetricSchema.infer

export const DimensionValueOperatorSchema = type("'IN' | 'NOT_IN'")

export type DimensionValueOperator = typeof DimensionValueOperatorSchema.infer

export const MetricDimensionSchema = type({
  dimensionName: type(DimensionNameSchema).and(
    type('unknown').describe('A unique identifier for the dimension.'),
  ),
  'operator?': type(DimensionValueOperatorSchema).and(
    type('unknown').describe(
      "Defines how the <code>dimensionValues</code> of a dimension are interpreted. For example, for dimension type TOPIC_FILTER, the <code>IN</code> operator, a message will be counted only if its topic matches one of the topic filters. With <code>NOT_IN</code> operator, a message will be counted only if it doesn't match any of the topic filters. The operator is optional: if it's not provided (is <code>null</code>), it will be interpreted as <code>IN</code>.",
    ),
  ),
}).describe('The dimension of a metric.')

export type MetricDimension = typeof MetricDimensionSchema.infer

export const ComparisonOperatorSchema = type(
  "'less-than' | 'less-than-equals' | 'greater-than' | 'greater-than-equals' | 'in-cidr-set' | 'not-in-cidr-set' | 'in-port-set' | 'not-in-port-set' | 'in-set' | 'not-in-set'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const UnsignedLongSchema = type('number.integer >= 0')

export type UnsignedLong = typeof UnsignedLongSchema.infer

export const CidrSchema = type('string')
  .and(/[a-fA-F0-9:\.\/]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 43 || ctx.mustBe('at most 43 characters'))

export type Cidr = typeof CidrSchema.infer

export const CidrsSchema = type(CidrSchema).array()

export type Cidrs = typeof CidrsSchema.infer

export const PortSchema = type('number.integer >= 0 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const PortsSchema = type(PortSchema).array()

export type Ports = typeof PortsSchema.infer

export const NumberSchema = type('number')

export type Number = typeof NumberSchema.infer

export const NumberListSchema = type(NumberSchema).array()

export type NumberList = typeof NumberListSchema.infer

export const StringValueSchema = type('string')

export type StringValue = typeof StringValueSchema.infer

export const StringListSchema = type(StringValueSchema).array()

export type StringList = typeof StringListSchema.infer

export const MetricValueSchema = type({
  'count?': type(UnsignedLongSchema).and(
    type('unknown').describe(
      'If the <code>comparisonOperator</code> calls for a numeric value, use this to specify that numeric value to be compared with the <code>metric</code>.',
    ),
  ),
  'cidrs?': type(CidrsSchema).and(
    type('unknown').describe(
      'If the <code>comparisonOperator</code> calls for a set of CIDRs, use this to specify that set to be compared with the <code>metric</code>.',
    ),
  ),
  'ports?': type(PortsSchema).and(
    type('unknown').describe(
      'If the <code>comparisonOperator</code> calls for a set of ports, use this to specify that set to be compared with the <code>metric</code>.',
    ),
  ),
  'number?': type(NumberSchema).and(type('unknown').describe(' The numeral value of a metric. ')),
  'numbers?': type(NumberListSchema).and(
    type('unknown').describe(' The numeral values of a metric. '),
  ),
  'strings?': type(StringListSchema).and(
    type('unknown').describe(' The string values of a metric. '),
  ),
}).describe('The value to be compared with the <code>metric</code>.')

export type MetricValue = typeof MetricValueSchema.infer

export const DurationSecondsSchema = type('number.integer')

export type DurationSeconds = typeof DurationSecondsSchema.infer

export const ConsecutiveDatapointsToAlarmSchema = type('number.integer >= 1 & number.integer <= 10')

export type ConsecutiveDatapointsToAlarm = typeof ConsecutiveDatapointsToAlarmSchema.infer

export const ConsecutiveDatapointsToClearSchema = type('number.integer >= 1 & number.integer <= 10')

export type ConsecutiveDatapointsToClear = typeof ConsecutiveDatapointsToClearSchema.infer

export const EvaluationStatisticSchema = type('string').and(
  /(p0|p0\.1|p0\.01|p1|p10|p50|p90|p99|p99\.9|p99\.99|p100)/,
)

export type EvaluationStatistic = typeof EvaluationStatisticSchema.infer

export const StatisticalThresholdSchema = type({
  'statistic?': type(EvaluationStatisticSchema).and(
    type('unknown').describe(
      'The percentile that resolves to a threshold value by which compliance with a behavior is determined. Metrics are collected over the specified period (<code>durationSeconds</code>) from all reporting devices in your account and statistical ranks are calculated. Then, the measurements from a device are collected over the same period. If the accumulated measurements from the device fall above or below (<code>comparisonOperator</code>) the value associated with the percentile specified, then the device is considered to be in compliance with the behavior, otherwise a violation occurs.',
    ),
  ),
}).describe(
  'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
)

export type StatisticalThreshold = typeof StatisticalThresholdSchema.infer

export const ConfidenceLevelSchema = type("'LOW' | 'MEDIUM' | 'HIGH'")

export type ConfidenceLevel = typeof ConfidenceLevelSchema.infer

export const MachineLearningDetectionConfigSchema = type({
  confidenceLevel: type(ConfidenceLevelSchema).and(
    type('unknown').describe(
      ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
    ),
  ),
}).describe(' The configuration of an ML Detect Security Profile. ')

export type MachineLearningDetectionConfig = typeof MachineLearningDetectionConfigSchema.infer

export const BehaviorCriteriaSchema = type({
  'comparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      '<p>The operator that relates the thing measured (<code>metric</code>) to the criteria (containing a <code>value</code> or <code>statisticalThreshold</code>). Valid operators include:</p> <ul> <li> <p> <code>string-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>number-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>ip-address-list</code>: <code>in-cidr-set</code> and <code>not-in-cidr-set</code> </p> </li> <li> <p> <code>number</code>: <code>less-than</code>, <code>less-than-equals</code>, <code>greater-than</code>, and <code>greater-than-equals</code> </p> </li> </ul>',
    ),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value to be compared with the <code>metric</code>.'),
  ),
  'durationSeconds?': type(DurationSecondsSchema).and(
    type('unknown').describe(
      'Use this to specify the time duration over which the behavior is evaluated, for those criteria that have a time dimension (for example, <code>NUM_MESSAGES_SENT</code>). For a <code>statisticalThreshhold</code> metric comparison, measurements from all devices are accumulated over this time duration before being used to calculate percentiles, and later, measurements from an individual device are also accumulated over this time duration before being given a percentile rank. Cannot be used with list-based metric datatypes.',
    ),
  ),
  'consecutiveDatapointsToAlarm?': type(ConsecutiveDatapointsToAlarmSchema).and(
    type('unknown').describe(
      'If a device is in violation of the behavior for the specified number of consecutive datapoints, an alarm occurs. If not specified, the default is 1.',
    ),
  ),
  'consecutiveDatapointsToClear?': type(ConsecutiveDatapointsToClearSchema).and(
    type('unknown').describe(
      'If an alarm has occurred and the offending device is no longer in violation of the behavior for the specified number of consecutive datapoints, the alarm is cleared. If not specified, the default is 1.',
    ),
  ),
  'statisticalThreshold?': type(StatisticalThresholdSchema).and(
    type('unknown').describe(
      'A statistical ranking (percentile)that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
    ),
  ),
  'mlDetectionConfig?': type(MachineLearningDetectionConfigSchema).and(
    type('unknown').describe(' The configuration of an ML Detect '),
  ),
}).describe('The criteria by which the behavior is determined to be normal.')

export type BehaviorCriteria = typeof BehaviorCriteriaSchema.infer

export const SuppressAlertsSchema = type('boolean')

export type SuppressAlerts = typeof SuppressAlertsSchema.infer

export const BehaviorSchema = type({
  name: type(BehaviorNameSchema).and(
    type('unknown').describe("The name you've given to the behavior."),
  ),
  'metric?': type(BehaviorMetricSchema).and(
    type('unknown').describe('What is measured by the behavior.'),
  ),
  'metricDimension?': type(MetricDimensionSchema).and(
    type('unknown').describe(
      "The dimension for a metric in your behavior. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric to only MQTT topics where the name matches the pattern specified in the dimension. This can't be used with custom metrics.",
    ),
  ),
  'criteria?': type(BehaviorCriteriaSchema).and(
    type('unknown').describe(
      'The criteria that determine if a device is behaving normally in regard to the <code>metric</code>.',
    ),
  ),
  'suppressAlerts?': type(SuppressAlertsSchema).and(
    type('unknown').describe(' Suppresses alerts. '),
  ),
}).describe('A Device Defender security profile behavior.')

export type Behavior = typeof BehaviorSchema.infer

export const AlertTargetArnSchema = type('string')

export type AlertTargetArn = typeof AlertTargetArnSchema.infer

export const AlertTargetSchema = type({
  alertTargetArn: type(AlertTargetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the notification target to which alerts are sent.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to send alerts to the notification target.',
    ),
  ),
}).describe('A structure containing the alert target ARN and the role ARN.')

export type AlertTarget = typeof AlertTargetSchema.infer

export const MetricToRetainSchema = type({
  metric: type(BehaviorMetricSchema).and(
    type('unknown').describe('What is measured by the behavior.'),
  ),
  'metricDimension?': type(MetricDimensionSchema).and(
    type('unknown').describe("The dimension of a metric. This can't be used with custom metrics."),
  ),
}).describe('The metric you want to retain. Dimensions are optional.')

export type MetricToRetain = typeof MetricToRetainSchema.infer

export const StreamArnSchema = type('string')

export type StreamArn = typeof StreamArnSchema.infer

export const StreamDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type StreamDescription = typeof StreamDescriptionSchema.infer

export const StreamVersionSchema = type('number.integer >= 0 & number.integer <= 65535')

export type StreamVersion = typeof StreamVersionSchema.infer

export const CreateStreamResponseSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
  'streamVersion?': type(StreamVersionSchema).and(
    type('unknown').describe('The version of the stream.'),
  ),
})

export type CreateStreamResponse = typeof CreateStreamResponseSchema.infer

export const StreamFileSchema = type({
  'fileId?': type(FileIdSchema).and(type('unknown').describe('The file ID.')),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the file in S3.'),
  ),
}).describe('Represents a file to stream.')

export type StreamFile = typeof StreamFileSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ThingName = typeof ThingNameSchema.infer

export const ThingArnSchema = type('string')

export type ThingArn = typeof ThingArnSchema.infer

export const ThingIdSchema = type('string')

export type ThingId = typeof ThingIdSchema.infer

export const CreateThingResponseSchema = type({
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The name of the new thing.')),
  'thingArn?': type(ThingArnSchema).and(type('unknown').describe('The ARN of the new thing.')),
  'thingId?': type(ThingIdSchema).and(type('unknown').describe('The thing ID.')),
}).describe('The output of the CreateThing operation.')

export type CreateThingResponse = typeof CreateThingResponseSchema.infer

export const CreateThingGroupResponseSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The thing group name.'),
  ),
  'thingGroupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The thing group ARN.')),
  'thingGroupId?': type(ThingGroupIdSchema).and(type('unknown').describe('The thing group ID.')),
})

export type CreateThingGroupResponse = typeof CreateThingGroupResponseSchema.infer

export const ThingTypeNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ThingTypeName = typeof ThingTypeNameSchema.infer

export const ThingTypeArnSchema = type('string')

export type ThingTypeArn = typeof ThingTypeArnSchema.infer

export const ThingTypeIdSchema = type('string')

export type ThingTypeId = typeof ThingTypeIdSchema.infer

export const CreateThingTypeResponseSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type.'),
  ),
  'thingTypeArn?': type(ThingTypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the thing type.'),
  ),
  'thingTypeId?': type(ThingTypeIdSchema).and(type('unknown').describe('The thing type ID.')),
}).describe('The output of the CreateThingType operation.')

export type CreateThingTypeResponse = typeof CreateThingTypeResponseSchema.infer

export const ThingTypeDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type ThingTypeDescription = typeof ThingTypeDescriptionSchema.infer

export const AttributeNameSchema = type('string')
  .and(/[a-zA-Z0-9_.,@\/:#-]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AttributeName = typeof AttributeNameSchema.infer

export const SearchableAttributesSchema = type(AttributeNameSchema).array()

export type SearchableAttributes = typeof SearchableAttributesSchema.infer

export const SQLSchema = type('string')

export type SQL = typeof SQLSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const TableNameSchema = type('string')

export type TableName = typeof TableNameSchema.infer

export const AwsArnSchema = type('string')

export type AwsArn = typeof AwsArnSchema.infer

export const DynamoOperationSchema = type('string')

export type DynamoOperation = typeof DynamoOperationSchema.infer

export const HashKeyFieldSchema = type('string')

export type HashKeyField = typeof HashKeyFieldSchema.infer

export const HashKeyValueSchema = type('string')

export type HashKeyValue = typeof HashKeyValueSchema.infer

export const DynamoKeyTypeSchema = type("'STRING' | 'NUMBER'")

export type DynamoKeyType = typeof DynamoKeyTypeSchema.infer

export const RangeKeyFieldSchema = type('string')

export type RangeKeyField = typeof RangeKeyFieldSchema.infer

export const RangeKeyValueSchema = type('string')

export type RangeKeyValue = typeof RangeKeyValueSchema.infer

export const PayloadFieldSchema = type('string')

export type PayloadField = typeof PayloadFieldSchema.infer

export const DynamoDBActionSchema = type({
  tableName: type(TableNameSchema).and(type('unknown').describe('The name of the DynamoDB table.')),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access to the DynamoDB table.'),
  ),
  'operation?': type(DynamoOperationSchema).and(
    type('unknown').describe(
      'The type of operation to be performed. This follows the substitution template, so it can be <code>${operation}</code>, but the substitution must result in one of the following: <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code>.',
    ),
  ),
  hashKeyField: type(HashKeyFieldSchema).and(type('unknown').describe('The hash key name.')),
  hashKeyValue: type(HashKeyValueSchema).and(type('unknown').describe('The hash key value.')),
  'hashKeyType?': type(DynamoKeyTypeSchema).and(
    type('unknown').describe('The hash key type. Valid values are "STRING" or "NUMBER"'),
  ),
  'rangeKeyField?': type(RangeKeyFieldSchema).and(type('unknown').describe('The range key name.')),
  'rangeKeyValue?': type(RangeKeyValueSchema).and(type('unknown').describe('The range key value.')),
  'rangeKeyType?': type(DynamoKeyTypeSchema).and(
    type('unknown').describe('The range key type. Valid values are "STRING" or "NUMBER"'),
  ),
  'payloadField?': type(PayloadFieldSchema).and(
    type('unknown').describe('The action payload. This name can be customized.'),
  ),
}).describe(
  '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
)

export type DynamoDBAction = typeof DynamoDBActionSchema.infer

export const PutItemInputSchema = type({
  tableName: type(TableNameSchema).and(
    type('unknown').describe('The table where the message data will be written.'),
  ),
}).describe(
  'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
)

export type PutItemInput = typeof PutItemInputSchema.infer

export const DynamoDBv2ActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access to the DynamoDB table.'),
  ),
  putItem: type(PutItemInputSchema).and(
    type('unknown').describe(
      '<p>Specifies the DynamoDB table to which the message data will be written. For example:</p> <p> <code>{ "dynamoDBv2": { "roleArn": "aws:iam:12341251:my-role" "putItem": { "tableName": "my-table" } } }</code> </p> <p>Each attribute in the message payload will be written to a separate column in the DynamoDB database.</p>',
    ),
  ),
}).describe(
  "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
)

export type DynamoDBv2Action = typeof DynamoDBv2ActionSchema.infer

export const FunctionArnSchema = type('string')

export type FunctionArn = typeof FunctionArnSchema.infer

export const LambdaActionSchema = type({
  functionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The ARN of the Lambda function.'),
  ),
}).describe('Describes an action to invoke a Lambda function.')

export type LambdaAction = typeof LambdaActionSchema.infer

export const MessageFormatSchema = type("'RAW' | 'JSON'")

export type MessageFormat = typeof MessageFormatSchema.infer

export const SnsActionSchema = type({
  targetArn: type(AwsArnSchema).and(type('unknown').describe('The ARN of the SNS topic.')),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  'messageFormat?': type(MessageFormatSchema).and(
    type('unknown').describe(
      '(Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW". The default value of the attribute is "RAW". SNS uses this setting to determine if the payload should be parsed and relevant platform-specific bits of the payload should be extracted. To read more about SNS message formats, see <a href="https://docs.aws.amazon.com/sns/latest/dg/json-formats.html">https://docs.aws.amazon.com/sns/latest/dg/json-formats.html</a> refer to their official documentation.',
    ),
  ),
}).describe('Describes an action to publish to an Amazon SNS topic.')

export type SnsAction = typeof SnsActionSchema.infer

export const QueueUrlSchema = type('string')

export type QueueUrl = typeof QueueUrlSchema.infer

export const UseBase64Schema = type('boolean')

export type UseBase64 = typeof UseBase64Schema.infer

export const SqsActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  queueUrl: type(QueueUrlSchema).and(type('unknown').describe('The URL of the Amazon SQS queue.')),
  'useBase64?': type(UseBase64Schema).and(
    type('unknown').describe('Specifies whether to use Base64 encoding.'),
  ),
}).describe('Describes an action to publish data to an Amazon SQS queue.')

export type SqsAction = typeof SqsActionSchema.infer

export const StreamNameSchema = type('string')

export type StreamName = typeof StreamNameSchema.infer

export const PartitionKeySchema = type('string')

export type PartitionKey = typeof PartitionKeySchema.infer

export const KinesisActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that grants access to the Amazon Kinesis stream.',
    ),
  ),
  streamName: type(StreamNameSchema).and(
    type('unknown').describe('The name of the Amazon Kinesis stream.'),
  ),
  'partitionKey?': type(PartitionKeySchema).and(type('unknown').describe('The partition key.')),
}).describe('Describes an action to write data to an Amazon Kinesis stream.')

export type KinesisAction = typeof KinesisActionSchema.infer

export const TopicPatternSchema = type('string')

export type TopicPattern = typeof TopicPatternSchema.infer

export const QosSchema = type('number.integer >= 0 & number.integer <= 1')

export type Qos = typeof QosSchema.infer

export const PayloadFormatIndicatorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PayloadFormatIndicator = typeof PayloadFormatIndicatorSchema.infer

export const ContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ContentType = typeof ContentTypeSchema.infer

export const ResponseTopicSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ResponseTopic = typeof ResponseTopicSchema.infer

export const CorrelationDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CorrelationData = typeof CorrelationDataSchema.infer

export const MessageExpirySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MessageExpiry = typeof MessageExpirySchema.infer

export const UserPropertyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UserPropertyKey = typeof UserPropertyKeySchema.infer

export const UserPropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type UserPropertyValue = typeof UserPropertyValueSchema.infer

export const UserPropertySchema = type({
  key: type(UserPropertyKeySchema).and(
    type('unknown').describe('A key to be specified in <code>UserProperty</code>.'),
  ),
  value: type(UserPropertyValueSchema).and(
    type('unknown').describe('A value to be specified in <code>UserProperty</code>.'),
  ),
}).describe(
  'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
)

export type UserProperty = typeof UserPropertySchema.infer

export const UserPropertiesSchema = type(type(UserPropertySchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type UserProperties = typeof UserPropertiesSchema.infer

export const MqttHeadersSchema = type({
  'payloadFormatIndicator?': type(PayloadFormatIndicatorSchema).and(
    type('unknown').describe(
      '<p>An <code>Enum</code> string value that indicates whether the payload is formatted as UTF-8.</p> <p>Valid values are <code>UNSPECIFIED_BYTES</code> and <code>UTF8_DATA</code>.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901111"> Payload Format Indicator</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
    ),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      '<p>A UTF-8 encoded string that describes the content of the publishing message.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901118"> Content Type</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
    ),
  ),
  'responseTopic?': type(ResponseTopicSchema).and(
    type('unknown').describe(
      '<p>A UTF-8 encoded string that\'s used as the topic name for a response message. The response topic is used to describe the topic which the receiver should publish to as part of the request-response flow. The topic must not contain wildcard characters.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901114"> Response Topic</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
    ),
  ),
  'correlationData?': type(CorrelationDataSchema).and(
    type('unknown').describe(
      '<p>The base64-encoded binary data used by the sender of the request message to identify which request the response message is for when it\'s received.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901115"> Correlation Data</a> from the MQTT Version 5.0 specification.</p> <note> <p> This binary data must be based64-encoded. </p> </note> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
    ),
  ),
  'messageExpiry?': type(MessageExpirySchema).and(
    type('unknown').describe(
      '<p>A user-defined integer value that will persist a message at the message broker for a specified amount of time to ensure that the message will expire if it\'s no longer relevant to the subscriber. The value of <code>messageExpiry</code> represents the number of seconds before it expires. For more information about the limits of <code>messageExpiry</code>, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">Amazon Web Services IoT Core message broker and protocol limits and quotas </a> from the Amazon Web Services Reference Guide.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
    ),
  ),
  'userProperties?': type(UserPropertiesSchema).and(
    type('unknown').describe('An array of key-value pairs that you define in the MQTT5 header.'),
  ),
}).describe(
  'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
)

export type MqttHeaders = typeof MqttHeadersSchema.infer

export const RepublishActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  topic: type(TopicPatternSchema).and(type('unknown').describe('The name of the MQTT topic.')),
  'qos?': type(QosSchema).and(
    type('unknown').describe(
      'The Quality of Service (QoS) level to use when republishing messages. The default value is 0.',
    ),
  ),
  'headers?': type(MqttHeadersSchema).and(
    type('unknown').describe(
      'MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from the Amazon Web Services IoT Core Developer Guide.',
    ),
  ),
}).describe('Describes an action to republish to another topic.')

export type RepublishAction = typeof RepublishActionSchema.infer

export const BucketNameSchema = type('string')

export type BucketName = typeof BucketNameSchema.infer

export const KeySchema = type('string')

export type Key = typeof KeySchema.infer

export const CannedAccessControlListSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'aws-exec-read' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control' | 'log-delivery-write'",
)

export type CannedAccessControlList = typeof CannedAccessControlListSchema.infer

export const S3ActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  bucketName: type(BucketNameSchema).and(type('unknown').describe('The Amazon S3 bucket.')),
  key: type(KeySchema).and(
    type('unknown').describe(
      'The object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/list_amazons3.html">Actions, resources, and condition keys for Amazon S3</a>.',
    ),
  ),
  'cannedAcl?': type(CannedAccessControlListSchema).and(
    type('unknown').describe(
      'The Amazon S3 canned ACL that controls access to the object identified by the object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">S3 canned ACLs</a>.',
    ),
  ),
}).describe('Describes an action to write data to an Amazon S3 bucket.')

export type S3Action = typeof S3ActionSchema.infer

export const DeliveryStreamNameSchema = type('string')

export type DeliveryStreamName = typeof DeliveryStreamNameSchema.infer

export const FirehoseSeparatorSchema = type('string').and(/([\n\t])|(\r\n)|(,)/)

export type FirehoseSeparator = typeof FirehoseSeparatorSchema.infer

export const BatchModeSchema = type('boolean')

export type BatchMode = typeof BatchModeSchema.infer

export const FirehoseActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The IAM role that grants access to the Amazon Kinesis Firehose stream.',
    ),
  ),
  deliveryStreamName: type(DeliveryStreamNameSchema).and(
    type('unknown').describe('The delivery stream name.'),
  ),
  'separator?': type(FirehoseSeparatorSchema).and(
    type('unknown').describe(
      "A character separator that will be used to separate records written to the Firehose stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
    ),
  ),
  'batchMode?': type(BatchModeSchema).and(
    type('unknown').describe(
      '<p>Whether to deliver the Kinesis Data Firehose stream as a batch by using <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a>. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule\'s SQL statement evaluates to an Array, each Array element forms one record in the <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a> request. The resulting array can\'t have more than 500 records.</p>',
    ),
  ),
}).describe('Describes an action that writes data to an Amazon Kinesis Firehose stream.')

export type FirehoseAction = typeof FirehoseActionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const CloudwatchMetricActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The IAM role that allows access to the CloudWatch metric.'),
  ),
  metricNamespace: type(StringSchema).and(
    type('unknown').describe('The CloudWatch metric namespace name.'),
  ),
  metricName: type(StringSchema).and(type('unknown').describe('The CloudWatch metric name.')),
  metricValue: type(StringSchema).and(type('unknown').describe('The CloudWatch metric value.')),
  metricUnit: type(StringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#Unit">metric unit</a> supported by CloudWatch.',
    ),
  ),
  'metricTimestamp?': type(StringSchema).and(
    type('unknown').describe(
      'An optional <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#about_timestamp">Unix timestamp</a>.',
    ),
  ),
}).describe('Describes an action that captures a CloudWatch metric.')

export type CloudwatchMetricAction = typeof CloudwatchMetricActionSchema.infer

export const AlarmNameSchema = type('string')

export type AlarmName = typeof AlarmNameSchema.infer

export const StateReasonSchema = type('string')

export type StateReason = typeof StateReasonSchema.infer

export const StateValueSchema = type('string')

export type StateValue = typeof StateValueSchema.infer

export const CloudwatchAlarmActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The IAM role that allows access to the CloudWatch alarm.'),
  ),
  alarmName: type(AlarmNameSchema).and(type('unknown').describe('The CloudWatch alarm name.')),
  stateReason: type(StateReasonSchema).and(
    type('unknown').describe('The reason for the alarm change.'),
  ),
  stateValue: type(StateValueSchema).and(
    type('unknown').describe(
      'The value of the alarm state. Acceptable values are: OK, ALARM, INSUFFICIENT_DATA.',
    ),
  ),
}).describe('Describes an action that updates a CloudWatch alarm.')

export type CloudwatchAlarmAction = typeof CloudwatchAlarmActionSchema.infer

export const LogGroupNameSchema = type('string')

export type LogGroupName = typeof LogGroupNameSchema.infer

export const CloudwatchLogsActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The IAM role that allows access to the CloudWatch log.'),
  ),
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The CloudWatch log group to which the action sends data.'),
  ),
  'batchMode?': type(BatchModeSchema).and(
    type('unknown').describe(
      'Indicates whether batches of log records will be extracted and uploaded into CloudWatch. Values include <code>true</code> or <code>false</code> <i>(default)</i>.',
    ),
  ),
}).describe('Describes an action that sends data to CloudWatch Logs.')

export type CloudwatchLogsAction = typeof CloudwatchLogsActionSchema.infer

export const ElasticsearchEndpointSchema = type('string').and(/https?:\/\/.*/)

export type ElasticsearchEndpoint = typeof ElasticsearchEndpointSchema.infer

export const ElasticsearchIndexSchema = type('string')

export type ElasticsearchIndex = typeof ElasticsearchIndexSchema.infer

export const ElasticsearchTypeSchema = type('string')

export type ElasticsearchType = typeof ElasticsearchTypeSchema.infer

export const ElasticsearchIdSchema = type('string')

export type ElasticsearchId = typeof ElasticsearchIdSchema.infer

export const ElasticsearchActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The IAM role ARN that has access to OpenSearch.'),
  ),
  endpoint: type(ElasticsearchEndpointSchema).and(
    type('unknown').describe('The endpoint of your OpenSearch domain.'),
  ),
  index: type(ElasticsearchIndexSchema).and(
    type('unknown').describe('The index where you want to store your data.'),
  ),
  type: type(ElasticsearchTypeSchema).and(
    type('unknown').describe('The type of document you are storing.'),
  ),
  id: type(ElasticsearchIdSchema).and(
    type('unknown').describe('The unique identifier for the document you are storing.'),
  ),
}).describe(
  '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
)

export type ElasticsearchAction = typeof ElasticsearchActionSchema.infer

export const SalesforceTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 40 || ctx.mustBe('at least 40 characters'),
)

export type SalesforceToken = typeof SalesforceTokenSchema.infer

export const SalesforceEndpointSchema = type('string')
  .and(
    /https:\/\/ingestion-[a-zA-Z0-9]{1,12}\.[a-zA-Z0-9]+\.((sfdc-matrix\.net)|(sfdcnow\.com))\/streams\/\w{1,20}\/\w{1,20}\/event/,
  )
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type SalesforceEndpoint = typeof SalesforceEndpointSchema.infer

export const SalesforceActionSchema = type({
  token: type(SalesforceTokenSchema).and(
    type('unknown').describe(
      'The token used to authenticate access to the Salesforce IoT Cloud Input Stream. The token is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
    ),
  ),
  url: type(SalesforceEndpointSchema).and(
    type('unknown').describe(
      'The URL exposed by the Salesforce IoT Cloud Input Stream. The URL is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
    ),
  ),
}).describe('Describes an action to write a message to a Salesforce IoT Cloud Input Stream.')

export type SalesforceAction = typeof SalesforceActionSchema.infer

export const ChannelNameSchema = type('string')

export type ChannelName = typeof ChannelNameSchema.infer

export const IotAnalyticsActionSchema = type({
  'channelArn?': type(AwsArnSchema).and(
    type('unknown').describe(
      '(deprecated) The ARN of the IoT Analytics channel to which message data will be sent.',
    ),
  ),
  'channelName?': type(ChannelNameSchema).and(
    type('unknown').describe(
      'The name of the IoT Analytics channel to which message data will be sent.',
    ),
  ),
  'batchMode?': type(BatchModeSchema).and(
    type('unknown').describe(
      '<p>Whether to process the action as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is delivered as a separate message when passed by <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_BatchPutMessage.html"> <code>BatchPutMessage</code> </a> to the IoT Analytics channel. The resulting array can\'t have more than 100 messages.</p>',
    ),
  ),
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the role which has a policy that grants IoT Analytics permission to send message data via IoT Analytics (iotanalytics:BatchPutMessage).',
    ),
  ),
}).describe('Sends message data to an IoT Analytics channel.')

export type IotAnalyticsAction = typeof IotAnalyticsActionSchema.infer

export const InputNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type InputName = typeof InputNameSchema.infer

export const MessageIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type MessageId = typeof MessageIdSchema.infer

export const IotEventsActionSchema = type({
  inputName: type(InputNameSchema).and(
    type('unknown').describe('The name of the IoT Events input.'),
  ),
  'messageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the message. The default <code>messageId</code> is a new UUID value.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>--a new UUID value will be assigned.</p> <p>Assign a value to this property to ensure that only one input (message) with a given <code>messageId</code> will be processed by an IoT Events detector.</p>",
    ),
  ),
  'batchMode?': type(BatchModeSchema).and(
    type('unknown').describe(
      "<p>Whether to process the event actions as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>. </p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is treated as a separate message when it's sent to IoT Events by calling <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchPutMessage.html\"> <code>BatchPutMessage</code> </a>. The resulting array can't have more than 10 messages.</p>",
    ),
  ),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT permission to send an input to an IoT Events detector. ("Action":"iotevents:BatchPutMessage").',
    ),
  ),
}).describe('Sends an input to an IoT Events detector.')

export type IotEventsAction = typeof IotEventsActionSchema.infer

export const AssetPropertyEntryIdSchema = type('string')

export type AssetPropertyEntryId = typeof AssetPropertyEntryIdSchema.infer

export const AssetIdSchema = type('string')

export type AssetId = typeof AssetIdSchema.infer

export const AssetPropertyIdSchema = type('string')

export type AssetPropertyId = typeof AssetPropertyIdSchema.infer

export const AssetPropertyAliasSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AssetPropertyAlias = typeof AssetPropertyAliasSchema.infer

export const AssetPropertyStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AssetPropertyStringValue = typeof AssetPropertyStringValueSchema.infer

export const AssetPropertyIntegerValueSchema = type('string')

export type AssetPropertyIntegerValue = typeof AssetPropertyIntegerValueSchema.infer

export const AssetPropertyDoubleValueSchema = type('string')

export type AssetPropertyDoubleValue = typeof AssetPropertyDoubleValueSchema.infer

export const AssetPropertyBooleanValueSchema = type('string')

export type AssetPropertyBooleanValue = typeof AssetPropertyBooleanValueSchema.infer

export const AssetPropertyVariantSchema = type({
  'stringValue?': type(AssetPropertyStringValueSchema).and(
    type('unknown').describe(
      'Optional. The string value of the value entry. Accepts substitution templates.',
    ),
  ),
  'integerValue?': type(AssetPropertyIntegerValueSchema).and(
    type('unknown').describe(
      'Optional. A string that contains the integer value of the value entry. Accepts substitution templates.',
    ),
  ),
  'doubleValue?': type(AssetPropertyDoubleValueSchema).and(
    type('unknown').describe(
      'Optional. A string that contains the double value of the value entry. Accepts substitution templates.',
    ),
  ),
  'booleanValue?': type(AssetPropertyBooleanValueSchema).and(
    type('unknown').describe(
      'Optional. A string that contains the boolean value (<code>true</code> or <code>false</code>) of the value entry. Accepts substitution templates.',
    ),
  ),
}).describe('Contains an asset property value (of a single type).')

export type AssetPropertyVariant = typeof AssetPropertyVariantSchema.infer

export const AssetPropertyTimeInSecondsSchema = type('string')

export type AssetPropertyTimeInSeconds = typeof AssetPropertyTimeInSecondsSchema.infer

export const AssetPropertyOffsetInNanosSchema = type('string')

export type AssetPropertyOffsetInNanos = typeof AssetPropertyOffsetInNanosSchema.infer

export const AssetPropertyTimestampSchema = type({
  timeInSeconds: type(AssetPropertyTimeInSecondsSchema).and(
    type('unknown').describe(
      'A string that contains the time in seconds since epoch. Accepts substitution templates.',
    ),
  ),
  'offsetInNanos?': type(AssetPropertyOffsetInNanosSchema).and(
    type('unknown').describe(
      'Optional. A string that contains the nanosecond time offset. Accepts substitution templates.',
    ),
  ),
}).describe('An asset property timestamp entry containing the following information.')

export type AssetPropertyTimestamp = typeof AssetPropertyTimestampSchema.infer

export const AssetPropertyQualitySchema = type('string')

export type AssetPropertyQuality = typeof AssetPropertyQualitySchema.infer

export const AssetPropertyValueSchema = type({
  value: type(AssetPropertyVariantSchema).and(
    type('unknown').describe('The value of the asset property.'),
  ),
  timestamp: type(AssetPropertyTimestampSchema).and(
    type('unknown').describe('The asset property value timestamp.'),
  ),
  'quality?': type(AssetPropertyQualitySchema).and(
    type('unknown').describe(
      'Optional. A string that describes the quality of the value. Accepts substitution templates. Must be <code>GOOD</code>, <code>BAD</code>, or <code>UNCERTAIN</code>.',
    ),
  ),
}).describe('An asset property value entry containing the following information.')

export type AssetPropertyValue = typeof AssetPropertyValueSchema.infer

export const AssetPropertyValueListSchema = type(type(AssetPropertyValueSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AssetPropertyValueList = typeof AssetPropertyValueListSchema.infer

export const PutAssetPropertyValueEntrySchema = type({
  'entryId?': type(AssetPropertyEntryIdSchema).and(
    type('unknown').describe(
      'Optional. A unique identifier for this entry that you can define to better track which message caused an error in case of failure. Accepts substitution templates. Defaults to a new UUID.',
    ),
  ),
  'assetId?': type(AssetIdSchema).and(
    type('unknown').describe(
      'The ID of the IoT SiteWise asset. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
    ),
  ),
  'propertyId?': type(AssetPropertyIdSchema).and(
    type('unknown').describe(
      "The ID of the asset's property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.",
    ),
  ),
  'propertyAlias?': type(AssetPropertyAliasSchema).and(
    type('unknown').describe(
      'The name of the property alias associated with your asset property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
    ),
  ),
  propertyValues: type(AssetPropertyValueListSchema).and(
    type('unknown').describe(
      'A list of property values to insert that each contain timestamp, quality, and value (TQV) information.',
    ),
  ),
}).describe('An asset property value entry containing the following information.')

export type PutAssetPropertyValueEntry = typeof PutAssetPropertyValueEntrySchema.infer

export const PutAssetPropertyValueEntryListSchema = type(
  type(PutAssetPropertyValueEntrySchema).array(),
).and(type('unknown[] >= 1'))

export type PutAssetPropertyValueEntryList = typeof PutAssetPropertyValueEntryListSchema.infer

export const IotSiteWiseActionSchema = type({
  putAssetPropertyValueEntries: type(PutAssetPropertyValueEntryListSchema).and(
    type('unknown').describe('A list of asset property value entries.'),
  ),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT permission to send an asset property value to IoT SiteWise. (<code>"Action": "iotsitewise:BatchPutAssetPropertyValue"</code>). The trust policy can restrict access to specific asset hierarchy paths.',
    ),
  ),
}).describe(
  'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
)

export type IotSiteWiseAction = typeof IotSiteWiseActionSchema.infer

export const ExecutionNamePrefixSchema = type('string')

export type ExecutionNamePrefix = typeof ExecutionNamePrefixSchema.infer

export const StateMachineNameSchema = type('string')

export type StateMachineName = typeof StateMachineNameSchema.infer

export const StepFunctionsActionSchema = type({
  'executionNamePrefix?': type(ExecutionNamePrefixSchema).and(
    type('unknown').describe(
      '(Optional) A name will be given to the state machine execution consisting of this prefix followed by a UUID. Step Functions automatically creates a unique name for each state machine execution if one is not provided.',
    ),
  ),
  stateMachineName: type(StateMachineNameSchema).and(
    type('unknown').describe(
      'The name of the Step Functions state machine whose execution will be started.',
    ),
  ),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT permission to start execution of a state machine ("Action":"states:StartExecution").',
    ),
  ),
}).describe('Starts execution of a Step Functions state machine.')

export type StepFunctionsAction = typeof StepFunctionsActionSchema.infer

export const TimestreamDatabaseNameSchema = type('string')

export type TimestreamDatabaseName = typeof TimestreamDatabaseNameSchema.infer

export const TimestreamTableNameSchema = type('string')

export type TimestreamTableName = typeof TimestreamTableNameSchema.infer

export const TimestreamDimensionNameSchema = type('string')

export type TimestreamDimensionName = typeof TimestreamDimensionNameSchema.infer

export const TimestreamDimensionValueSchema = type('string')

export type TimestreamDimensionValue = typeof TimestreamDimensionValueSchema.infer

export const TimestreamDimensionSchema = type({
  name: type(TimestreamDimensionNameSchema).and(
    type('unknown').describe(
      '<p>The metadata dimension name. This is the name of the column in the Amazon Timestream database table record.</p> <p>Dimensions cannot be named: <code>measure_name</code>, <code>measure_value</code>, or <code>time</code>. These names are reserved. Dimension names cannot start with <code>ts_</code> or <code>measure_value</code> and they cannot contain the colon (<code>:</code>) character.</p>',
    ),
  ),
  value: type(TimestreamDimensionValueSchema).and(
    type('unknown').describe('The value to write in this column of the database record.'),
  ),
}).describe('Metadata attributes of the time series that are written in each measure record.')

export type TimestreamDimension = typeof TimestreamDimensionSchema.infer

export const TimestreamDimensionListSchema = type(type(TimestreamDimensionSchema).array()).and(
  type('1 <= unknown[] <= 128'),
)

export type TimestreamDimensionList = typeof TimestreamDimensionListSchema.infer

export const TimestreamTimestampValueSchema = type('string')

export type TimestreamTimestampValue = typeof TimestreamTimestampValueSchema.infer

export const TimestreamTimestampUnitSchema = type('string')

export type TimestreamTimestampUnit = typeof TimestreamTimestampUnitSchema.infer

export const TimestreamTimestampSchema = type({
  value: type(TimestreamTimestampValueSchema).and(
    type('unknown').describe('An expression that returns a long epoch time value.'),
  ),
  unit: type(TimestreamTimestampUnitSchema).and(
    type('unknown').describe(
      '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
    ),
  ),
}).describe(
  'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
)

export type TimestreamTimestamp = typeof TimestreamTimestampSchema.infer

export const TimestreamActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to write to the Amazon Timestream database table.',
    ),
  ),
  databaseName: type(TimestreamDatabaseNameSchema).and(
    type('unknown').describe('The name of an Amazon Timestream database.'),
  ),
  tableName: type(TimestreamTableNameSchema).and(
    type('unknown').describe(
      'The name of the database table into which to write the measure records.',
    ),
  ),
  dimensions: type(TimestreamDimensionListSchema).and(
    type('unknown').describe(
      'Metadata attributes of the time series that are written in each measure record.',
    ),
  ),
  'timestamp?': type(TimestreamTimestampSchema).and(
    type('unknown').describe(
      "<p>Specifies an application-defined value to replace the default value assigned to the Timestream record's timestamp in the <code>time</code> column.</p> <p>You can use this property to specify the value and the precision of the Timestream record's timestamp. You can specify a value from the message payload or a value computed by a substitution template.</p> <p>If omitted, the topic rule action assigns the timestamp, in milliseconds, at the time it processed the rule. </p>",
    ),
  ),
}).describe(
  'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
)

export type TimestreamAction = typeof TimestreamActionSchema.infer

export const UrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
)

export type Url = typeof UrlSchema.infer

export const HeaderKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HeaderKey = typeof HeaderKeySchema.infer

export const HeaderValueSchema = type('string')

export type HeaderValue = typeof HeaderValueSchema.infer

export const HttpActionHeaderSchema = type({
  key: type(HeaderKeySchema).and(type('unknown').describe('The HTTP header key.')),
  value: type(HeaderValueSchema).and(
    type('unknown').describe('The HTTP header value. Substitution templates are supported.'),
  ),
}).describe('The HTTP action header.')

export type HttpActionHeader = typeof HttpActionHeaderSchema.infer

export const HeaderListSchema = type(type(HttpActionHeaderSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type HeaderList = typeof HeaderListSchema.infer

export const SigningRegionSchema = type('string')

export type SigningRegion = typeof SigningRegionSchema.infer

export const ServiceNameSchema = type('string')

export type ServiceName = typeof ServiceNameSchema.infer

export const SigV4AuthorizationSchema = type({
  signingRegion: type(SigningRegionSchema).and(type('unknown').describe('The signing region.')),
  serviceName: type(ServiceNameSchema).and(
    type('unknown').describe('The service name to use while signing with Sig V4.'),
  ),
  roleArn: type(AwsArnSchema).and(type('unknown').describe('The ARN of the signing role.')),
}).describe(
  'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
)

export type SigV4Authorization = typeof SigV4AuthorizationSchema.infer

export const HttpAuthorizationSchema = type({
  'sigv4?': type(SigV4AuthorizationSchema).and(
    type('unknown').describe(
      'Use Sig V4 authorization. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.',
    ),
  ),
}).describe('The authorization method used to send messages.')

export type HttpAuthorization = typeof HttpAuthorizationSchema.infer

export const HttpActionSchema = type({
  url: type(UrlSchema).and(
    type('unknown').describe(
      'The endpoint URL. If substitution templates are used in the URL, you must also specify a <code>confirmationUrl</code>. If this is a new destination, a new <code>TopicRuleDestination</code> is created if possible.',
    ),
  ),
  'confirmationUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL to which IoT sends a confirmation message. The value of the confirmation URL must be a prefix of the endpoint URL. If you do not specify a confirmation URL IoT uses the endpoint URL as the confirmation URL. If you use substitution templates in the confirmationUrl, you must create and enable topic rule destinations that match each possible value of the substitution template before traffic is allowed to your endpoint URL.',
    ),
  ),
  'headers?': type(HeaderListSchema).and(
    type('unknown').describe('The HTTP headers to send with the message data.'),
  ),
  'auth?': type(HttpAuthorizationSchema).and(
    type('unknown').describe(
      'The authentication method to use when sending data to an HTTPS endpoint.',
    ),
  ),
}).describe('Send data to an HTTPS endpoint.')

export type HttpAction = typeof HttpActionSchema.infer

export const ClientPropertiesSchema = type({ '[string]': StringSchema })

export type ClientProperties = typeof ClientPropertiesSchema.infer

export const KafkaActionSchema = type({
  destinationArn: type(AwsArnSchema).and(
    type('unknown').describe("The ARN of Kafka action's VPC <code>TopicRuleDestination</code>."),
  ),
  topic: type(StringSchema).and(
    type('unknown').describe('The Kafka topic for messages to be sent to the Kafka broker.'),
  ),
  'key?': type(StringSchema).and(type('unknown').describe('The Kafka message key.')),
  'partition?': type(StringSchema).and(type('unknown').describe('The Kafka message partition.')),
  clientProperties: type(ClientPropertiesSchema).and(
    type('unknown').describe('Properties of the Apache Kafka producer client.'),
  ),
}).describe(
  'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
)

export type KafkaAction = typeof KafkaActionSchema.infer

export const OpenSearchActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The IAM role ARN that has access to OpenSearch.'),
  ),
  endpoint: type(ElasticsearchEndpointSchema).and(
    type('unknown').describe('The endpoint of your OpenSearch domain.'),
  ),
  index: type(ElasticsearchIndexSchema).and(
    type('unknown').describe('The OpenSearch index where you want to store your data.'),
  ),
  type: type(ElasticsearchTypeSchema).and(
    type('unknown').describe('The type of document you are storing.'),
  ),
  id: type(ElasticsearchIdSchema).and(
    type('unknown').describe('The unique identifier for the document you are storing.'),
  ),
}).describe('Describes an action that writes data to an Amazon OpenSearch Service domain.')

export type OpenSearchAction = typeof OpenSearchActionSchema.infer

export const LocationTimestampSchema = type({
  value: type(StringSchema).and(
    type('unknown').describe('An expression that returns a long epoch time value.'),
  ),
  'unit?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
    ),
  ),
}).describe(
  'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
)

export type LocationTimestamp = typeof LocationTimestampSchema.infer

export const LocationActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The IAM role that grants permission to write to the Amazon Location resource.',
    ),
  ),
  trackerName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the tracker resource in Amazon Location in which the location is updated.',
    ),
  ),
  deviceId: type(StringSchema).and(
    type('unknown').describe('The unique ID of the device providing the location data.'),
  ),
  'timestamp?': type(LocationTimestampSchema).and(
    type('unknown').describe(
      'The time that the location data was sampled. The default value is the time the MQTT message was processed.',
    ),
  ),
  latitude: type(StringSchema).and(
    type('unknown').describe(
      "A string that evaluates to a double value that represents the latitude of the device's location.",
    ),
  ),
  longitude: type(StringSchema).and(
    type('unknown').describe(
      "A string that evaluates to a double value that represents the longitude of the device's location.",
    ),
  ),
}).describe(
  'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
)

export type LocationAction = typeof LocationActionSchema.infer

export const ActionSchema = type({
  'dynamoDB?': type(DynamoDBActionSchema).and(
    type('unknown').describe('Write to a DynamoDB table.'),
  ),
  'dynamoDBv2?': type(DynamoDBv2ActionSchema).and(
    type('unknown').describe(
      'Write to a DynamoDB table. This is a new version of the DynamoDB action. It allows you to write each attribute in an MQTT message payload into a separate DynamoDB column.',
    ),
  ),
  'lambda?': type(LambdaActionSchema).and(type('unknown').describe('Invoke a Lambda function.')),
  'sns?': type(SnsActionSchema).and(type('unknown').describe('Publish to an Amazon SNS topic.')),
  'sqs?': type(SqsActionSchema).and(type('unknown').describe('Publish to an Amazon SQS queue.')),
  'kinesis?': type(KinesisActionSchema).and(
    type('unknown').describe('Write data to an Amazon Kinesis stream.'),
  ),
  'republish?': type(RepublishActionSchema).and(
    type('unknown').describe('Publish to another MQTT topic.'),
  ),
  's3?': type(S3ActionSchema).and(type('unknown').describe('Write to an Amazon S3 bucket.')),
  'firehose?': type(FirehoseActionSchema).and(
    type('unknown').describe('Write to an Amazon Kinesis Firehose stream.'),
  ),
  'cloudwatchMetric?': type(CloudwatchMetricActionSchema).and(
    type('unknown').describe('Capture a CloudWatch metric.'),
  ),
  'cloudwatchAlarm?': type(CloudwatchAlarmActionSchema).and(
    type('unknown').describe('Change the state of a CloudWatch alarm.'),
  ),
  'cloudwatchLogs?': type(CloudwatchLogsActionSchema).and(
    type('unknown').describe('Send data to CloudWatch Logs.'),
  ),
  'elasticsearch?': type(ElasticsearchActionSchema).and(
    type('unknown').describe(
      '<p>Write data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
    ),
  ),
  'salesforce?': type(SalesforceActionSchema).and(
    type('unknown').describe('Send a message to a Salesforce IoT Cloud Input Stream.'),
  ),
  'iotAnalytics?': type(IotAnalyticsActionSchema).and(
    type('unknown').describe('Sends message data to an IoT Analytics channel.'),
  ),
  'iotEvents?': type(IotEventsActionSchema).and(
    type('unknown').describe('Sends an input to an IoT Events detector.'),
  ),
  'iotSiteWise?': type(IotSiteWiseActionSchema).and(
    type('unknown').describe(
      'Sends data from the MQTT message that triggered the rule to IoT SiteWise asset properties.',
    ),
  ),
  'stepFunctions?': type(StepFunctionsActionSchema).and(
    type('unknown').describe('Starts execution of a Step Functions state machine.'),
  ),
  'timestream?': type(TimestreamActionSchema).and(
    type('unknown').describe(
      'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
    ),
  ),
  'http?': type(HttpActionSchema).and(type('unknown').describe('Send data to an HTTPS endpoint.')),
  'kafka?': type(KafkaActionSchema).and(
    type('unknown').describe(
      'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
    ),
  ),
  'openSearch?': type(OpenSearchActionSchema).and(
    type('unknown').describe('Write data to an Amazon OpenSearch Service domain.'),
  ),
  'location?': type(LocationActionSchema).and(
    type('unknown').describe(
      'The Amazon Location Service rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
    ),
  ),
}).describe('Describes the actions associated with a rule.')

export type Action = typeof ActionSchema.infer

export const ActionListSchema = type(type(ActionSchema).array()).and(type('0 <= unknown[] <= 10'))

export type ActionList = typeof ActionListSchema.infer

export const IsDisabledSchema = type('boolean')

export type IsDisabled = typeof IsDisabledSchema.infer

export const AwsIotSqlVersionSchema = type('string')

export type AwsIotSqlVersion = typeof AwsIotSqlVersionSchema.infer

export const SqlParseExceptionSchema = type('unknown')

export type SqlParseException = typeof SqlParseExceptionSchema.infer

export const TopicRuleDestinationStatusSchema = type(
  "'ENABLED' | 'IN_PROGRESS' | 'DISABLED' | 'ERROR' | 'DELETING'",
)

export type TopicRuleDestinationStatus = typeof TopicRuleDestinationStatusSchema.infer

export const CreatedAtDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedAtDate = typeof CreatedAtDateSchema.infer

export const LastUpdatedAtDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedAtDate = typeof LastUpdatedAtDateSchema.infer

export const HttpUrlDestinationPropertiesSchema = type({
  'confirmationUrl?': type(UrlSchema).and(
    type('unknown').describe('The URL used to confirm the HTTP topic rule destination URL.'),
  ),
}).describe('HTTP URL destination properties.')

export type HttpUrlDestinationProperties = typeof HttpUrlDestinationPropertiesSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdListSchema = type(SubnetIdSchema).array()

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const SecurityGroupIdSchema = type('string')

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupListSchema = type(SecurityGroupIdSchema).array()

export type SecurityGroupList = typeof SecurityGroupListSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const VpcDestinationPropertiesSchema = type({
  'subnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe('The subnet IDs of the VPC destination.'),
  ),
  'securityGroups?': type(SecurityGroupListSchema).and(
    type('unknown').describe('The security groups of the VPC destination.'),
  ),
  'vpcId?': type(VpcIdSchema).and(type('unknown').describe('The ID of the VPC.')),
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
    ),
  ),
}).describe('The properties of a virtual private cloud (VPC) destination.')

export type VpcDestinationProperties = typeof VpcDestinationPropertiesSchema.infer

export const TopicRuleDestinationSchema = type({
  'arn?': type(AwsArnSchema).and(type('unknown').describe('The topic rule destination URL.')),
  'status?': type(TopicRuleDestinationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtDateSchema).and(
    type('unknown').describe('The date and time when the topic rule destination was created.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtDateSchema).and(
    type('unknown').describe('The date and time when the topic rule destination was last updated.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe(
      'Additional details or reason why the topic rule destination is in the current status.',
    ),
  ),
  'httpUrlProperties?': type(HttpUrlDestinationPropertiesSchema).and(
    type('unknown').describe('Properties of the HTTP URL.'),
  ),
  'vpcProperties?': type(VpcDestinationPropertiesSchema).and(
    type('unknown').describe('Properties of the virtual private cloud (VPC) connection.'),
  ),
}).describe('A topic rule destination.')

export type TopicRuleDestination = typeof TopicRuleDestinationSchema.infer

export const CreateTopicRuleDestinationResponseSchema = type({
  'topicRuleDestination?': type(TopicRuleDestinationSchema).and(
    type('unknown').describe('The topic rule destination.'),
  ),
})

export type CreateTopicRuleDestinationResponse =
  typeof CreateTopicRuleDestinationResponseSchema.infer

export const HttpUrlDestinationConfigurationSchema = type({
  confirmationUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL IoT uses to confirm ownership of or access to the topic rule destination URL.',
    ),
  ),
}).describe("HTTP URL destination configuration used by the topic rule's HTTP action.")

export type HttpUrlDestinationConfiguration = typeof HttpUrlDestinationConfigurationSchema.infer

export const VpcDestinationConfigurationSchema = type({
  subnetIds: type(SubnetIdListSchema).and(
    type('unknown').describe('The subnet IDs of the VPC destination.'),
  ),
  'securityGroups?': type(SecurityGroupListSchema).and(
    type('unknown').describe('The security groups of the VPC destination.'),
  ),
  vpcId: type(VpcIdSchema).and(type('unknown').describe('The ID of the VPC.')),
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
    ),
  ),
}).describe('The configuration information for a virtual private cloud (VPC) destination.')

export type VpcDestinationConfiguration = typeof VpcDestinationConfigurationSchema.infer

export const DeleteAccountAuditConfigurationResponseSchema = type({})

export type DeleteAccountAuditConfigurationResponse =
  typeof DeleteAccountAuditConfigurationResponseSchema.infer

export const DeleteAuditSuppressionResponseSchema = type({})

export type DeleteAuditSuppressionResponse = typeof DeleteAuditSuppressionResponseSchema.infer

export const DeleteAuthorizerResponseSchema = type({})

export type DeleteAuthorizerResponse = typeof DeleteAuthorizerResponseSchema.infer

export const DeleteConflictExceptionSchema = type('unknown')

export type DeleteConflictException = typeof DeleteConflictExceptionSchema.infer

export const DeleteBillingGroupResponseSchema = type({})

export type DeleteBillingGroupResponse = typeof DeleteBillingGroupResponseSchema.infer

export const DeleteCACertificateResponseSchema = type({}).describe(
  'The output for the DeleteCACertificate operation.',
)

export type DeleteCACertificateResponse = typeof DeleteCACertificateResponseSchema.infer

export const CertificateStateExceptionSchema = type('unknown')

export type CertificateStateException = typeof CertificateStateExceptionSchema.infer

export const DeleteCustomMetricResponseSchema = type({})

export type DeleteCustomMetricResponse = typeof DeleteCustomMetricResponseSchema.infer

export const DeleteDimensionResponseSchema = type({})

export type DeleteDimensionResponse = typeof DeleteDimensionResponseSchema.infer

export const DeleteDomainConfigurationResponseSchema = type({})

export type DeleteDomainConfigurationResponse = typeof DeleteDomainConfigurationResponseSchema.infer

export const DeleteDynamicThingGroupResponseSchema = type({})

export type DeleteDynamicThingGroupResponse = typeof DeleteDynamicThingGroupResponseSchema.infer

export const DeleteMitigationActionResponseSchema = type({})

export type DeleteMitigationActionResponse = typeof DeleteMitigationActionResponseSchema.infer

export const DeleteOTAUpdateResponseSchema = type({})

export type DeleteOTAUpdateResponse = typeof DeleteOTAUpdateResponseSchema.infer

export const DeleteProvisioningTemplateResponseSchema = type({})

export type DeleteProvisioningTemplateResponse =
  typeof DeleteProvisioningTemplateResponseSchema.infer

export const DeleteProvisioningTemplateVersionResponseSchema = type({})

export type DeleteProvisioningTemplateVersionResponse =
  typeof DeleteProvisioningTemplateVersionResponseSchema.infer

export const DeleteRegistrationCodeResponseSchema = type({}).describe(
  'The output for the DeleteRegistrationCode operation.',
)

export type DeleteRegistrationCodeResponse = typeof DeleteRegistrationCodeResponseSchema.infer

export const DeleteRoleAliasResponseSchema = type({})

export type DeleteRoleAliasResponse = typeof DeleteRoleAliasResponseSchema.infer

export const DeleteScheduledAuditResponseSchema = type({})

export type DeleteScheduledAuditResponse = typeof DeleteScheduledAuditResponseSchema.infer

export const DeleteSecurityProfileResponseSchema = type({})

export type DeleteSecurityProfileResponse = typeof DeleteSecurityProfileResponseSchema.infer

export const DeleteStreamResponseSchema = type({})

export type DeleteStreamResponse = typeof DeleteStreamResponseSchema.infer

export const DeleteThingResponseSchema = type({}).describe(
  'The output of the DeleteThing operation.',
)

export type DeleteThingResponse = typeof DeleteThingResponseSchema.infer

export const DeleteThingGroupResponseSchema = type({})

export type DeleteThingGroupResponse = typeof DeleteThingGroupResponseSchema.infer

export const DeleteThingTypeResponseSchema = type({}).describe(
  'The output for the DeleteThingType operation.',
)

export type DeleteThingTypeResponse = typeof DeleteThingTypeResponseSchema.infer

export const DeleteTopicRuleDestinationResponseSchema = type({})

export type DeleteTopicRuleDestinationResponse =
  typeof DeleteTopicRuleDestinationResponseSchema.infer

export const DeprecateThingTypeResponseSchema = type({}).describe(
  'The output for the DeprecateThingType operation.',
)

export type DeprecateThingTypeResponse = typeof DeprecateThingTypeResponseSchema.infer

export const EnabledSchema = type('boolean')

export type Enabled = typeof EnabledSchema.infer

export const AuditNotificationTargetSchema = type({
  'targetArn?': type(TargetArnSchema).and(
    type('unknown').describe(
      'The ARN of the target (SNS topic) to which audit notifications are sent.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to send notifications to the target.',
    ),
  ),
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True if notifications to the target are enabled.'),
  ),
}).describe('Information about the targets to which audit notifications are sent.')

export type AuditNotificationTarget = typeof AuditNotificationTargetSchema.infer

export const AuditNotificationTargetConfigurationsSchema = type({
  '[string]': AuditNotificationTargetSchema,
})

export type AuditNotificationTargetConfigurations =
  typeof AuditNotificationTargetConfigurationsSchema.infer

export const AuditCheckConfigurationSchema = type({
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True if this audit check is enabled for this account.'),
  ),
}).describe('Which audit checks are enabled and disabled for this account.')

export type AuditCheckConfiguration = typeof AuditCheckConfigurationSchema.infer

export const AuditCheckConfigurationsSchema = type({ '[string]': AuditCheckConfigurationSchema })

export type AuditCheckConfigurations = typeof AuditCheckConfigurationsSchema.infer

export const DescribeAccountAuditConfigurationResponseSchema = type({
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required.</p>',
    ),
  ),
  'auditNotificationTargetConfigurations?': type(AuditNotificationTargetConfigurationsSchema).and(
    type('unknown').describe(
      'Information about the targets to which audit notifications are sent for this account.',
    ),
  ),
  'auditCheckConfigurations?': type(AuditCheckConfigurationsSchema).and(
    type('unknown').describe('Which audit checks are enabled and disabled for this account.'),
  ),
})

export type DescribeAccountAuditConfigurationResponse =
  typeof DescribeAccountAuditConfigurationResponseSchema.infer

export const FindingIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FindingId = typeof FindingIdSchema.infer

export const AuditTaskIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type AuditTaskId = typeof AuditTaskIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AuditFindingSeveritySchema = type("'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'")

export type AuditFindingSeverity = typeof AuditFindingSeveritySchema.infer

export const ResourceTypeSchema = type(
  "'DEVICE_CERTIFICATE' | 'CA_CERTIFICATE' | 'IOT_POLICY' | 'COGNITO_IDENTITY_POOL' | 'CLIENT_ID' | 'ACCOUNT_SETTINGS' | 'ROLE_ALIAS' | 'IAM_ROLE' | 'ISSUER_CERTIFICATE'",
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ResourceIdentifierSchema = type({
  'deviceCertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate attached to the resource.'),
  ),
  'caCertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The ID of the CA certificate used to authorize the certificate.'),
  ),
  'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
  ),
  'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
  'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
    type('unknown').describe('The version of the policy associated with the resource.'),
  ),
  'account?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The account with which the resource is associated.'),
  ),
  'iamRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
  ),
  'roleAliasArn?': type(RoleAliasArnSchema).and(
    type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
  ),
  'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
    type('unknown').describe('The issuer certificate identifier.'),
  ),
  'deviceCertificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the identified device certificate.'),
  ),
}).describe('Information that identifies the noncompliant resource.')

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema })

export type StringMap = typeof StringMapSchema.infer

export const NonCompliantResourceSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the noncompliant resource.'),
  ),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe('Information that identifies the noncompliant resource.'),
  ),
  'additionalInfo?': type(StringMapSchema).and(
    type('unknown').describe('Other information about the noncompliant resource.'),
  ),
}).describe('Information about the resource that was noncompliant with the audit check.')

export type NonCompliantResource = typeof NonCompliantResourceSchema.infer

export const RelatedResourceSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The type of resource.')),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe('Information that identifies the resource.'),
  ),
  'additionalInfo?': type(StringMapSchema).and(
    type('unknown').describe('Other information about the resource.'),
  ),
}).describe('Information about a related resource.')

export type RelatedResource = typeof RelatedResourceSchema.infer

export const RelatedResourcesSchema = type(RelatedResourceSchema).array()

export type RelatedResources = typeof RelatedResourcesSchema.infer

export const ReasonForNonComplianceSchema = type('string')

export type ReasonForNonCompliance = typeof ReasonForNonComplianceSchema.infer

export const ReasonForNonComplianceCodeSchema = type('string')

export type ReasonForNonComplianceCode = typeof ReasonForNonComplianceCodeSchema.infer

export const IsSuppressedSchema = type('boolean')

export type IsSuppressed = typeof IsSuppressedSchema.infer

export const AuditFindingSchema = type({
  'findingId?': type(FindingIdSchema).and(
    type('unknown').describe(
      'A unique identifier for this set of audit findings. This identifier is used to apply mitigation tasks to one or more sets of findings.',
    ),
  ),
  'taskId?': type(AuditTaskIdSchema).and(
    type('unknown').describe('The ID of the audit that generated this result (finding).'),
  ),
  'checkName?': type(AuditCheckNameSchema).and(
    type('unknown').describe('The audit check that generated this result.'),
  ),
  'taskStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the audit started.'),
  ),
  'findingTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the result (finding) was discovered.'),
  ),
  'severity?': type(AuditFindingSeveritySchema).and(
    type('unknown').describe('The severity of the result (finding).'),
  ),
  'nonCompliantResource?': type(NonCompliantResourceSchema).and(
    type('unknown').describe(
      'The resource that was found to be noncompliant with the audit check.',
    ),
  ),
  'relatedResources?': type(RelatedResourcesSchema).and(
    type('unknown').describe('The list of related resources.'),
  ),
  'reasonForNonCompliance?': type(ReasonForNonComplianceSchema).and(
    type('unknown').describe('The reason the resource was noncompliant.'),
  ),
  'reasonForNonComplianceCode?': type(ReasonForNonComplianceCodeSchema).and(
    type('unknown').describe(
      'A code that indicates the reason that the resource was noncompliant.',
    ),
  ),
  'isSuppressed?': type(IsSuppressedSchema).and(
    type('unknown').describe(
      ' Indicates whether the audit finding was suppressed or not during reporting. ',
    ),
  ),
}).describe('The findings (results) of the audit.')

export type AuditFinding = typeof AuditFindingSchema.infer

export const DescribeAuditFindingResponseSchema = type({ 'finding?': AuditFindingSchema })

export type DescribeAuditFindingResponse = typeof DescribeAuditFindingResponseSchema.infer

export const AuditMitigationActionsTaskStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
)

export type AuditMitigationActionsTaskStatus = typeof AuditMitigationActionsTaskStatusSchema.infer

export const TotalFindingsCountSchema = type('number.integer')

export type TotalFindingsCount = typeof TotalFindingsCountSchema.infer

export const FailedFindingsCountSchema = type('number.integer')

export type FailedFindingsCount = typeof FailedFindingsCountSchema.infer

export const SucceededFindingsCountSchema = type('number.integer')

export type SucceededFindingsCount = typeof SucceededFindingsCountSchema.infer

export const SkippedFindingsCountSchema = type('number.integer')

export type SkippedFindingsCount = typeof SkippedFindingsCountSchema.infer

export const CanceledFindingsCountSchema = type('number.integer')

export type CanceledFindingsCount = typeof CanceledFindingsCountSchema.infer

export const TaskStatisticsForAuditCheckSchema = type({
  'totalFindingsCount?': type(TotalFindingsCountSchema).and(
    type('unknown').describe('The total number of findings to which a task is being applied.'),
  ),
  'failedFindingsCount?': type(FailedFindingsCountSchema).and(
    type('unknown').describe(
      'The number of findings for which at least one of the actions failed when applied.',
    ),
  ),
  'succeededFindingsCount?': type(SucceededFindingsCountSchema).and(
    type('unknown').describe(
      'The number of findings for which all mitigation actions succeeded when applied.',
    ),
  ),
  'skippedFindingsCount?': type(SkippedFindingsCountSchema).and(
    type('unknown').describe(
      'The number of findings skipped because of filter conditions provided in the parameters to the command.',
    ),
  ),
  'canceledFindingsCount?': type(CanceledFindingsCountSchema).and(
    type('unknown').describe(
      'The number of findings to which the mitigation action task was canceled when applied.',
    ),
  ),
}).describe(
  'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
)

export type TaskStatisticsForAuditCheck = typeof TaskStatisticsForAuditCheckSchema.infer

export const AuditMitigationActionsTaskStatisticsSchema = type({
  '[string]': TaskStatisticsForAuditCheckSchema,
})

export type AuditMitigationActionsTaskStatistics =
  typeof AuditMitigationActionsTaskStatisticsSchema.infer

export const FindingIdsSchema = type(type(FindingIdSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type FindingIds = typeof FindingIdsSchema.infer

export const ReasonForNonComplianceCodesSchema = type(
  type(ReasonForNonComplianceCodeSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type ReasonForNonComplianceCodes = typeof ReasonForNonComplianceCodesSchema.infer

export const AuditCheckToReasonCodeFilterSchema = type({
  '[string]': ReasonForNonComplianceCodesSchema,
})

export type AuditCheckToReasonCodeFilter = typeof AuditCheckToReasonCodeFilterSchema.infer

export const AuditMitigationActionsTaskTargetSchema = type({
  'auditTaskId?': type(AuditTaskIdSchema).and(
    type('unknown').describe(
      'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
    ),
  ),
  'findingIds?': type(FindingIdsSchema).and(
    type('unknown').describe(
      'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
    ),
  ),
  'auditCheckToReasonCodeFilter?': type(AuditCheckToReasonCodeFilterSchema).and(
    type('unknown').describe(
      'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
    ),
  ),
}).describe(
  'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
)

export type AuditMitigationActionsTaskTarget = typeof AuditMitigationActionsTaskTargetSchema.infer

export const MitigationActionNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MitigationActionName = typeof MitigationActionNameSchema.infer

export const MitigationActionNameListSchema = type(type(MitigationActionNameSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type MitigationActionNameList = typeof MitigationActionNameListSchema.infer

export const AuditCheckToActionsMappingSchema = type({ '[string]': MitigationActionNameListSchema })

export type AuditCheckToActionsMapping = typeof AuditCheckToActionsMappingSchema.infer

export const MitigationActionParamsSchema = type({
  'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
    ),
  ),
  'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
    ),
  ),
  'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
    ),
  ),
  'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
    ),
  ),
  'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
    ),
  ),
  'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
    type('unknown').describe(
      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
    ),
  ),
}).describe(
  'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
)

export type MitigationActionParams = typeof MitigationActionParamsSchema.infer

export const MitigationActionSchema = type({
  'name?': type(MitigationActionNameSchema).and(
    type('unknown').describe('A user-friendly name for the mitigation action.'),
  ),
  'id?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for the mitigation action.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The IAM role ARN used to apply this mitigation action.'),
  ),
  'actionParams?': type(MitigationActionParamsSchema).and(
    type('unknown').describe(
      'The set of parameters for this mitigation action. The parameters vary, depending on the kind of action you apply.',
    ),
  ),
}).describe('Describes which changes should be applied as part of a mitigation action.')

export type MitigationAction = typeof MitigationActionSchema.infer

export const MitigationActionListSchema = type(MitigationActionSchema).array()

export type MitigationActionList = typeof MitigationActionListSchema.infer

export const DescribeAuditMitigationActionsTaskResponseSchema = type({
  'taskStatus?': type(AuditMitigationActionsTaskStatusSchema).and(
    type('unknown').describe('The current status of the task.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the task was started.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the task was completed or canceled.'),
  ),
  'taskStatistics?': type(AuditMitigationActionsTaskStatisticsSchema).and(
    type('unknown').describe(
      'Aggregate counts of the results when the mitigation tasks were applied to the findings for this audit mitigation actions task.',
    ),
  ),
  'target?': type(AuditMitigationActionsTaskTargetSchema).and(
    type('unknown').describe(
      'Identifies the findings to which the mitigation actions are applied. This can be by audit checks, by audit task, or a set of findings.',
    ),
  ),
  'auditCheckToActionsMapping?': type(AuditCheckToActionsMappingSchema).and(
    type('unknown').describe(
      'Specifies the mitigation actions that should be applied to specific audit checks.',
    ),
  ),
  'actionsDefinition?': type(MitigationActionListSchema).and(
    type('unknown').describe(
      'Specifies the mitigation actions and their parameters that are applied as part of this task.',
    ),
  ),
})

export type DescribeAuditMitigationActionsTaskResponse =
  typeof DescribeAuditMitigationActionsTaskResponseSchema.infer

export const SuppressIndefinitelySchema = type('boolean')

export type SuppressIndefinitely = typeof SuppressIndefinitelySchema.infer

export const AuditDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type AuditDescription = typeof AuditDescriptionSchema.infer

export const DescribeAuditSuppressionResponseSchema = type({
  'checkName?': AuditCheckNameSchema,
  'resourceIdentifier?': ResourceIdentifierSchema,
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe(' The epoch timestamp in seconds at which this suppression expires. '),
  ),
  'suppressIndefinitely?': type(SuppressIndefinitelySchema).and(
    type('unknown').describe(' Indicates whether a suppression should exist indefinitely or not. '),
  ),
  'description?': type(AuditDescriptionSchema).and(
    type('unknown').describe(' The description of the audit suppression. '),
  ),
})

export type DescribeAuditSuppressionResponse = typeof DescribeAuditSuppressionResponseSchema.infer

export const AuditTaskStatusSchema = type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'")

export type AuditTaskStatus = typeof AuditTaskStatusSchema.infer

export const AuditTaskTypeSchema = type("'ON_DEMAND_AUDIT_TASK' | 'SCHEDULED_AUDIT_TASK'")

export type AuditTaskType = typeof AuditTaskTypeSchema.infer

export const TotalChecksCountSchema = type('number.integer')

export type TotalChecksCount = typeof TotalChecksCountSchema.infer

export const InProgressChecksCountSchema = type('number.integer')

export type InProgressChecksCount = typeof InProgressChecksCountSchema.infer

export const WaitingForDataCollectionChecksCountSchema = type('number.integer')

export type WaitingForDataCollectionChecksCount =
  typeof WaitingForDataCollectionChecksCountSchema.infer

export const CompliantChecksCountSchema = type('number.integer')

export type CompliantChecksCount = typeof CompliantChecksCountSchema.infer

export const NonCompliantChecksCountSchema = type('number.integer')

export type NonCompliantChecksCount = typeof NonCompliantChecksCountSchema.infer

export const FailedChecksCountSchema = type('number.integer')

export type FailedChecksCount = typeof FailedChecksCountSchema.infer

export const CanceledChecksCountSchema = type('number.integer')

export type CanceledChecksCount = typeof CanceledChecksCountSchema.infer

export const TaskStatisticsSchema = type({
  'totalChecks?': type(TotalChecksCountSchema).and(
    type('unknown').describe('The number of checks in this audit.'),
  ),
  'inProgressChecks?': type(InProgressChecksCountSchema).and(
    type('unknown').describe('The number of checks in progress.'),
  ),
  'waitingForDataCollectionChecks?': type(WaitingForDataCollectionChecksCountSchema).and(
    type('unknown').describe('The number of checks waiting for data collection.'),
  ),
  'compliantChecks?': type(CompliantChecksCountSchema).and(
    type('unknown').describe('The number of checks that found compliant resources.'),
  ),
  'nonCompliantChecks?': type(NonCompliantChecksCountSchema).and(
    type('unknown').describe('The number of checks that found noncompliant resources.'),
  ),
  'failedChecks?': type(FailedChecksCountSchema).and(
    type('unknown').describe('The number of checks.'),
  ),
  'canceledChecks?': type(CanceledChecksCountSchema).and(
    type('unknown').describe(
      'The number of checks that did not run because the audit was canceled.',
    ),
  ),
}).describe('Statistics for the checks performed during the audit.')

export type TaskStatistics = typeof TaskStatisticsSchema.infer

export const ScheduledAuditNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ScheduledAuditName = typeof ScheduledAuditNameSchema.infer

export const AuditCheckRunStatusSchema = type(
  "'IN_PROGRESS' | 'WAITING_FOR_DATA_COLLECTION' | 'CANCELED' | 'COMPLETED_COMPLIANT' | 'COMPLETED_NON_COMPLIANT' | 'FAILED'",
)

export type AuditCheckRunStatus = typeof AuditCheckRunStatusSchema.infer

export const CheckCompliantSchema = type('boolean')

export type CheckCompliant = typeof CheckCompliantSchema.infer

export const TotalResourcesCountSchema = type('number.integer')

export type TotalResourcesCount = typeof TotalResourcesCountSchema.infer

export const NonCompliantResourcesCountSchema = type('number.integer')

export type NonCompliantResourcesCount = typeof NonCompliantResourcesCountSchema.infer

export const SuppressedNonCompliantResourcesCountSchema = type('number.integer')

export type SuppressedNonCompliantResourcesCount =
  typeof SuppressedNonCompliantResourcesCountSchema.infer

export const ErrorCodeSchema = type('string')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const AuditCheckDetailsSchema = type({
  'checkRunStatus?': type(AuditCheckRunStatusSchema).and(
    type('unknown').describe(
      'The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION", "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".',
    ),
  ),
  'checkCompliant?': type(CheckCompliantSchema).and(
    type('unknown').describe('True if the check is complete and found all resources compliant.'),
  ),
  'totalResourcesCount?': type(TotalResourcesCountSchema).and(
    type('unknown').describe('The number of resources on which the check was performed.'),
  ),
  'nonCompliantResourcesCount?': type(NonCompliantResourcesCountSchema).and(
    type('unknown').describe(
      'The number of resources that were found noncompliant during the check.',
    ),
  ),
  'suppressedNonCompliantResourcesCount?': type(SuppressedNonCompliantResourcesCountSchema).and(
    type('unknown').describe(
      ' Describes how many of the non-compliant resources created during the evaluation of an audit check were marked as suppressed. ',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The code of any error encountered when this check is performed during this audit. One of "INSUFFICIENT_PERMISSIONS" or "AUDIT_CHECK_DISABLED".',
    ),
  ),
  'message?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The message associated with any error encountered when this check is performed during this audit.',
    ),
  ),
}).describe('Information about the audit check.')

export type AuditCheckDetails = typeof AuditCheckDetailsSchema.infer

export const AuditDetailsSchema = type({ '[string]': AuditCheckDetailsSchema })

export type AuditDetails = typeof AuditDetailsSchema.infer

export const DescribeAuditTaskResponseSchema = type({
  'taskStatus?': type(AuditTaskStatusSchema).and(
    type('unknown').describe(
      'The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
    ),
  ),
  'taskType?': type(AuditTaskTypeSchema).and(
    type('unknown').describe(
      'The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
    ),
  ),
  'taskStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the audit started.'),
  ),
  'taskStatistics?': type(TaskStatisticsSchema).and(
    type('unknown').describe('Statistical information about the audit.'),
  ),
  'scheduledAuditName?': type(ScheduledAuditNameSchema).and(
    type('unknown').describe(
      'The name of the scheduled audit (only if the audit was a scheduled audit).',
    ),
  ),
  'auditDetails?': type(AuditDetailsSchema).and(
    type('unknown').describe('Detailed information about each check performed during this audit.'),
  ),
})

export type DescribeAuditTaskResponse = typeof DescribeAuditTaskResponseSchema.infer

export const AuthorizerFunctionArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuthorizerFunctionArn = typeof AuthorizerFunctionArnSchema.infer

export const TokenKeyNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TokenKeyName = typeof TokenKeyNameSchema.infer

export const PublicKeyMapSchema = type({ '[string]': KeyValueSchema })

export type PublicKeyMap = typeof PublicKeyMapSchema.infer

export const AuthorizerStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type AuthorizerStatus = typeof AuthorizerStatusSchema.infer

export const BooleanKeySchema = type('boolean')

export type BooleanKey = typeof BooleanKeySchema.infer

export const EnableCachingForHttpSchema = type('boolean')

export type EnableCachingForHttp = typeof EnableCachingForHttpSchema.infer

export const AuthorizerDescriptionSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
  'authorizerFunctionArn?': type(AuthorizerFunctionArnSchema).and(
    type('unknown').describe("The authorizer's Lambda function ARN."),
  ),
  'tokenKeyName?': type(TokenKeyNameSchema).and(
    type('unknown').describe('The key used to extract the token from the HTTP headers.'),
  ),
  'tokenSigningPublicKeys?': type(PublicKeyMapSchema).and(
    type('unknown').describe(
      'The public keys used to validate the token signature returned by your custom authentication service.',
    ),
  ),
  'status?': type(AuthorizerStatusSchema).and(
    type('unknown').describe('The status of the authorizer.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The UNIX timestamp of when the authorizer was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The UNIX timestamp of when the authorizer was last updated.'),
  ),
  'signingDisabled?': type(BooleanKeySchema).and(
    type('unknown').describe(
      'Specifies whether IoT validates the token signature in an authorization request.',
    ),
  ),
  'enableCachingForHttp?': type(EnableCachingForHttpSchema).and(
    type('unknown').describe(
      'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
    ),
  ),
}).describe('The authorizer description.')

export type AuthorizerDescription = typeof AuthorizerDescriptionSchema.infer

export const DescribeAuthorizerResponseSchema = type({
  'authorizerDescription?': type(AuthorizerDescriptionSchema).and(
    type('unknown').describe('The authorizer description.'),
  ),
})

export type DescribeAuthorizerResponse = typeof DescribeAuthorizerResponseSchema.infer

export const VersionSchema = type('number.integer')

export type Version = typeof VersionSchema.infer

export const BillingGroupPropertiesSchema = type({
  'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
    type('unknown').describe('The description of the billing group.'),
  ),
}).describe('The properties of a billing group.')

export type BillingGroupProperties = typeof BillingGroupPropertiesSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreationDate = typeof CreationDateSchema.infer

export const BillingGroupMetadataSchema = type({
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date the billing group was created.'),
  ),
}).describe('Additional information about the billing group.')

export type BillingGroupMetadata = typeof BillingGroupMetadataSchema.infer

export const DescribeBillingGroupResponseSchema = type({
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe('The name of the billing group.'),
  ),
  'billingGroupId?': type(BillingGroupIdSchema).and(
    type('unknown').describe('The ID of the billing group.'),
  ),
  'billingGroupArn?': type(BillingGroupArnSchema).and(
    type('unknown').describe('The ARN of the billing group.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the billing group.'),
  ),
  'billingGroupProperties?': type(BillingGroupPropertiesSchema).and(
    type('unknown').describe('The properties of the billing group.'),
  ),
  'billingGroupMetadata?': type(BillingGroupMetadataSchema).and(
    type('unknown').describe('Additional information about the billing group.'),
  ),
})

export type DescribeBillingGroupResponse = typeof DescribeBillingGroupResponseSchema.infer

export const CACertificateStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type CACertificateStatus = typeof CACertificateStatusSchema.infer

export const AutoRegistrationStatusSchema = type("'ENABLE' | 'DISABLE'")

export type AutoRegistrationStatus = typeof AutoRegistrationStatusSchema.infer

export const CustomerVersionSchema = type('number.integer >= 1')

export type CustomerVersion = typeof CustomerVersionSchema.infer

export const GenerationIdSchema = type('string')

export type GenerationId = typeof GenerationIdSchema.infer

export const CertificateValiditySchema = type({
  'notBefore?': type(DateTypeSchema).and(
    type('unknown').describe('The certificate is not valid before this date.'),
  ),
  'notAfter?': type(DateTypeSchema).and(
    type('unknown').describe('The certificate is not valid after this date.'),
  ),
}).describe('When the certificate is valid.')

export type CertificateValidity = typeof CertificateValiditySchema.infer

export const CertificateModeSchema = type("'DEFAULT' | 'SNI_ONLY'")

export type CertificateMode = typeof CertificateModeSchema.infer

export const CACertificateDescriptionSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The CA certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The CA certificate ID.'),
  ),
  'status?': type(CACertificateStatusSchema).and(
    type('unknown').describe('The status of a CA certificate.'),
  ),
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The CA certificate data, in PEM format.'),
  ),
  'ownedBy?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The owner of the CA certificate.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the CA certificate was created.'),
  ),
  'autoRegistrationStatus?': type(AutoRegistrationStatusSchema).and(
    type('unknown').describe(
      'Whether the CA certificate configured for auto registration of device certificates. Valid values are "ENABLE" and "DISABLE"',
    ),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the CA certificate was last modified.'),
  ),
  'customerVersion?': type(CustomerVersionSchema).and(
    type('unknown').describe('The customer version of the CA certificate.'),
  ),
  'generationId?': type(GenerationIdSchema).and(
    type('unknown').describe('The generation ID of the CA certificate.'),
  ),
  'validity?': type(CertificateValiditySchema).and(
    type('unknown').describe('When the CA certificate is valid.'),
  ),
  'certificateMode?': type(CertificateModeSchema).and(
    type('unknown').describe(
      '<p>The mode of the CA. </p> <p>All the device certificates that are registered using this CA will be registered in the same mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a>.</p>',
    ),
  ),
}).describe('Describes a CA certificate.')

export type CACertificateDescription = typeof CACertificateDescriptionSchema.infer

export const TemplateBodySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))

export type TemplateBody = typeof TemplateBodySchema.infer

export const RegistrationConfigSchema = type({
  'templateBody?': type(TemplateBodySchema).and(type('unknown').describe('The template body.')),
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
}).describe('The registration configuration.')

export type RegistrationConfig = typeof RegistrationConfigSchema.infer

export const DescribeCACertificateResponseSchema = type({
  'certificateDescription?': type(CACertificateDescriptionSchema).and(
    type('unknown').describe('The CA certificate description.'),
  ),
  'registrationConfig?': type(RegistrationConfigSchema).and(
    type('unknown').describe('Information about the registration configuration.'),
  ),
}).describe('The output from the DescribeCACertificate operation.')

export type DescribeCACertificateResponse = typeof DescribeCACertificateResponseSchema.infer

export const CertificateStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
)

export type CertificateStatus = typeof CertificateStatusSchema.infer

export const MessageSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Message = typeof MessageSchema.infer

export const TransferDataSchema = type({
  'transferMessage?': type(MessageSchema).and(type('unknown').describe('The transfer message.')),
  'rejectReason?': type(MessageSchema).and(
    type('unknown').describe('The reason why the transfer was rejected.'),
  ),
  'transferDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the transfer took place.'),
  ),
  'acceptDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the transfer was accepted.'),
  ),
  'rejectDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the transfer was rejected.'),
  ),
}).describe('Data used to transfer a certificate to an Amazon Web Services account.')

export type TransferData = typeof TransferDataSchema.infer

export const CertificateDescriptionSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the certificate.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The ID of the certificate.'),
  ),
  'caCertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'The certificate ID of the CA certificate used to sign this certificate.',
    ),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe('The status of the certificate.'),
  ),
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'ownedBy?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that owns the certificate.',
    ),
  ),
  'previousOwnedBy?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account of the previous owner of the certificate.',
    ),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time the certificate was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time the certificate was last modified.'),
  ),
  'customerVersion?': type(CustomerVersionSchema).and(
    type('unknown').describe('The customer version of the certificate.'),
  ),
  'transferData?': type(TransferDataSchema).and(type('unknown').describe('The transfer data.')),
  'generationId?': type(GenerationIdSchema).and(
    type('unknown').describe('The generation ID of the certificate.'),
  ),
  'validity?': type(CertificateValiditySchema).and(
    type('unknown').describe('When the certificate is valid.'),
  ),
  'certificateMode?': type(CertificateModeSchema).and(
    type('unknown').describe(
      '<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren\'t required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p> <p>For more information about the value for SNI extension, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/transport-security.html">Transport security in IoT</a>.</p>',
    ),
  ),
}).describe('Describes a certificate.')

export type CertificateDescription = typeof CertificateDescriptionSchema.infer

export const DescribeCertificateResponseSchema = type({
  'certificateDescription?': type(CertificateDescriptionSchema).and(
    type('unknown').describe('The description of the certificate.'),
  ),
}).describe('The output of the DescribeCertificate operation.')

export type DescribeCertificateResponse = typeof DescribeCertificateResponseSchema.infer

export const CustomMetricTypeSchema = type(
  "'string-list' | 'ip-address-list' | 'number-list' | 'number'",
)

export type CustomMetricType = typeof CustomMetricTypeSchema.infer

export const CustomMetricDisplayNameSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CustomMetricDisplayName = typeof CustomMetricDisplayNameSchema.infer

export const DescribeCustomMetricResponseSchema = type({
  'metricName?': type(MetricNameSchema).and(
    type('unknown').describe(' The name of the custom metric. '),
  ),
  'metricArn?': type(CustomMetricArnSchema).and(
    type('unknown').describe(' The Amazon Resource Number (ARN) of the custom metric. '),
  ),
  'metricType?': type(CustomMetricTypeSchema).and(
    type('unknown').describe(
      '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
    ),
  ),
  'displayName?': type(CustomMetricDisplayNameSchema).and(
    type('unknown').describe(
      " Field represents a friendly name in the console for the custom metric; doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The creation date of the custom metric in milliseconds since epoch. ',
    ),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time the custom metric was last modified in milliseconds since epoch. ',
    ),
  ),
})

export type DescribeCustomMetricResponse = typeof DescribeCustomMetricResponseSchema.infer

export const DescribeDefaultAuthorizerResponseSchema = type({
  'authorizerDescription?': type(AuthorizerDescriptionSchema).and(
    type('unknown').describe("The default authorizer's description."),
  ),
})

export type DescribeDefaultAuthorizerResponse = typeof DescribeDefaultAuthorizerResponseSchema.infer

export const MitigationActionsTaskIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MitigationActionsTaskId = typeof MitigationActionsTaskIdSchema.infer

export const DetectMitigationActionsTaskStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCESSFUL' | 'FAILED' | 'CANCELED'",
)

export type DetectMitigationActionsTaskStatus = typeof DetectMitigationActionsTaskStatusSchema.infer

export const ViolationIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ViolationId = typeof ViolationIdSchema.infer

export const TargetViolationIdsForDetectMitigationActionsSchema = type(
  type(ViolationIdSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type TargetViolationIdsForDetectMitigationActions =
  typeof TargetViolationIdsForDetectMitigationActionsSchema.infer

export const DetectMitigationActionsTaskTargetSchema = type({
  'violationIds?': type(TargetViolationIdsForDetectMitigationActionsSchema).and(
    type('unknown').describe(' The unique identifiers of the violations. '),
  ),
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe(' The name of the security profile. '),
  ),
  'behaviorName?': type(BehaviorNameSchema).and(
    type('unknown').describe(' The name of the behavior. '),
  ),
}).describe(' The target of a mitigation action task. ')

export type DetectMitigationActionsTaskTarget = typeof DetectMitigationActionsTaskTargetSchema.infer

export const ViolationEventOccurrenceRangeSchema = type({
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start date and time of a time period in which violation events occurred. ',
    ),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The end date and time of a time period in which violation events occurred. ',
    ),
  ),
}).describe(' Specifies the time period of which violation events occurred between. ')

export type ViolationEventOccurrenceRange = typeof ViolationEventOccurrenceRangeSchema.infer

export const PrimitiveBooleanSchema = type('boolean')

export type PrimitiveBoolean = typeof PrimitiveBooleanSchema.infer

export const GenericLongValueSchema = type('number.integer')

export type GenericLongValue = typeof GenericLongValueSchema.infer

export const DetectMitigationActionsTaskStatisticsSchema = type({
  'actionsExecuted?': type(GenericLongValueSchema).and(
    type('unknown').describe(' The actions that were performed. '),
  ),
  'actionsSkipped?': type(GenericLongValueSchema).and(
    type('unknown').describe(' The actions that were skipped. '),
  ),
  'actionsFailed?': type(GenericLongValueSchema).and(
    type('unknown').describe(' The actions that failed. '),
  ),
}).describe(' The statistics of a mitigation action task. ')

export type DetectMitigationActionsTaskStatistics =
  typeof DetectMitigationActionsTaskStatisticsSchema.infer

export const DetectMitigationActionsTaskSummarySchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(' The unique identifier of the task. '),
  ),
  'taskStatus?': type(DetectMitigationActionsTaskStatusSchema).and(
    type('unknown').describe(' The status of the task. '),
  ),
  'taskStartTime?': type(TimestampSchema).and(
    type('unknown').describe(' The date the task started. '),
  ),
  'taskEndTime?': type(TimestampSchema).and(type('unknown').describe(' The date the task ended. ')),
  'target?': type(DetectMitigationActionsTaskTargetSchema).and(
    type('unknown').describe(
      ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
    ),
  ),
  'violationEventOccurrenceRange?': type(ViolationEventOccurrenceRangeSchema).and(
    type('unknown').describe(
      ' Specifies the time period of which violation events occurred between. ',
    ),
  ),
  'onlyActiveViolationsIncluded?': type(PrimitiveBooleanSchema).and(
    type('unknown').describe(' Includes only active violations. '),
  ),
  'suppressedAlertsIncluded?': type(PrimitiveBooleanSchema).and(
    type('unknown').describe(' Includes suppressed alerts. '),
  ),
  'actionsDefinition?': type(MitigationActionListSchema).and(
    type('unknown').describe(' The definition of the actions. '),
  ),
  'taskStatistics?': type(DetectMitigationActionsTaskStatisticsSchema).and(
    type('unknown').describe(' The statistics of a mitigation action task. '),
  ),
}).describe(' The summary of the mitigation action tasks. ')

export type DetectMitigationActionsTaskSummary =
  typeof DetectMitigationActionsTaskSummarySchema.infer

export const DescribeDetectMitigationActionsTaskResponseSchema = type({
  'taskSummary?': type(DetectMitigationActionsTaskSummarySchema).and(
    type('unknown').describe(' The description of a task. '),
  ),
})

export type DescribeDetectMitigationActionsTaskResponse =
  typeof DescribeDetectMitigationActionsTaskResponseSchema.infer

export const DimensionTypeSchema = type("'TOPIC_FILTER'")

export type DimensionType = typeof DimensionTypeSchema.infer

export const DimensionStringValuesSchema = type(type(DimensionStringValueSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type DimensionStringValues = typeof DimensionStringValuesSchema.infer

export const DescribeDimensionResponseSchema = type({
  'name?': type(DimensionNameSchema).and(
    type('unknown').describe('The unique identifier for the dimension.'),
  ),
  'arn?': type(DimensionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the dimension.'),
  ),
  'type?': type(DimensionTypeSchema).and(type('unknown').describe('The type of the dimension.')),
  'stringValues?': type(DimensionStringValuesSchema).and(
    type('unknown').describe(
      'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dimension was created.'),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe('The date the dimension was last modified.'),
  ),
})

export type DescribeDimensionResponse = typeof DescribeDimensionResponseSchema.infer

export const ReservedDomainConfigurationNameSchema = type('string')
  .and(/[\w.:-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ReservedDomainConfigurationName = typeof ReservedDomainConfigurationNameSchema.infer

export const DomainNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const ServerCertificateStatusSchema = type("'INVALID' | 'VALID'")

export type ServerCertificateStatus = typeof ServerCertificateStatusSchema.infer

export const ServerCertificateStatusDetailSchema = type('string')

export type ServerCertificateStatusDetail = typeof ServerCertificateStatusDetailSchema.infer

export const ServerCertificateSummarySchema = type({
  'serverCertificateArn?': type(AcmCertificateArnSchema).and(
    type('unknown').describe('The ARN of the server certificate.'),
  ),
  'serverCertificateStatus?': type(ServerCertificateStatusSchema).and(
    type('unknown').describe('The status of the server certificate.'),
  ),
  'serverCertificateStatusDetail?': type(ServerCertificateStatusDetailSchema).and(
    type('unknown').describe('Details that explain the status of the server certificate.'),
  ),
}).describe('An object that contains information about a server certificate.')

export type ServerCertificateSummary = typeof ServerCertificateSummarySchema.infer

export const ServerCertificatesSchema = type(ServerCertificateSummarySchema).array()

export type ServerCertificates = typeof ServerCertificatesSchema.infer

export const AuthorizerConfigSchema = type({
  'defaultAuthorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The name of the authorization service for a domain configuration.'),
  ),
  'allowAuthorizerOverride?': type(AllowAuthorizerOverrideSchema).and(
    type('unknown').describe(
      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
    ),
  ),
}).describe('An object that specifies the authorization service for a domain.')

export type AuthorizerConfig = typeof AuthorizerConfigSchema.infer

export const DomainConfigurationStatusSchema = type("'ENABLED' | 'DISABLED'")

export type DomainConfigurationStatus = typeof DomainConfigurationStatusSchema.infer

export const ServiceTypeSchema = type("'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'")

export type ServiceType = typeof ServiceTypeSchema.infer

export const DomainTypeSchema = type("'ENDPOINT' | 'AWS_MANAGED' | 'CUSTOMER_MANAGED'")

export type DomainType = typeof DomainTypeSchema.infer

export const DescribeDomainConfigurationResponseSchema = type({
  'domainConfigurationName?': type(ReservedDomainConfigurationNameSchema).and(
    type('unknown').describe('The name of the domain configuration.'),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration.'),
  ),
  'domainName?': type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'serverCertificates?': type(ServerCertificatesSchema).and(
    type('unknown').describe(
      'A list containing summary information about the server certificate included in the domain configuration.',
    ),
  ),
  'authorizerConfig?': type(AuthorizerConfigSchema).and(
    type('unknown').describe('An object that specifies the authorization service for a domain.'),
  ),
  'domainConfigurationStatus?': type(DomainConfigurationStatusSchema).and(
    type('unknown').describe(
      'A Boolean value that specifies the current state of the domain configuration.',
    ),
  ),
  'serviceType?': type(ServiceTypeSchema).and(
    type('unknown').describe('The type of service delivered by the endpoint.'),
  ),
  'domainType?': type(DomainTypeSchema).and(type('unknown').describe('The type of the domain.')),
  'lastStatusChangeDate?': type(DateTypeSchema).and(
    type('unknown').describe(
      "The date and time the domain configuration's status was last changed.",
    ),
  ),
})

export type DescribeDomainConfigurationResponse =
  typeof DescribeDomainConfigurationResponseSchema.infer

export const EndpointAddressSchema = type('string')

export type EndpointAddress = typeof EndpointAddressSchema.infer

export const DescribeEndpointResponseSchema = type({
  'endpointAddress?': type(EndpointAddressSchema).and(
    type('unknown').describe(
      'The endpoint. The format of the endpoint is as follows: <i>identifier</i>.iot.<i>region</i>.amazonaws.com.',
    ),
  ),
}).describe('The output from the DescribeEndpoint operation.')

export type DescribeEndpointResponse = typeof DescribeEndpointResponseSchema.infer

export const ConfigurationSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe('True to enable the configuration.'),
  ),
}).describe('Configuration.')

export type Configuration = typeof ConfigurationSchema.infer

export const EventConfigurationsSchema = type({ '[string]': ConfigurationSchema })

export type EventConfigurations = typeof EventConfigurationsSchema.infer

export const LastModifiedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastModifiedDate = typeof LastModifiedDateSchema.infer

export const DescribeEventConfigurationsResponseSchema = type({
  'eventConfigurations?': type(EventConfigurationsSchema).and(
    type('unknown').describe('The event configurations.'),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The creation date of the event configuration.'),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe('The date the event configurations were last modified.'),
  ),
})

export type DescribeEventConfigurationsResponse =
  typeof DescribeEventConfigurationsResponseSchema.infer

export const AggregationTypeSchema = type({
  name: type(AggregationTypeNameSchema).and(
    type('unknown').describe('The name of the aggregation type.'),
  ),
  'values?': type(AggregationTypeValuesSchema).and(
    type('unknown').describe('A list of the values of aggregation types.'),
  ),
}).describe('The type of aggregation queries.')

export type AggregationType = typeof AggregationTypeSchema.infer

export const FleetMetricPeriodSchema = type('number.integer >= 60 & number.integer <= 86400')

export type FleetMetricPeriod = typeof FleetMetricPeriodSchema.infer

export const AggregationFieldSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AggregationField = typeof AggregationFieldSchema.infer

export const FleetMetricDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FleetMetricDescription = typeof FleetMetricDescriptionSchema.infer

export const FleetMetricUnitSchema = type.enumerated(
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

export type FleetMetricUnit = typeof FleetMetricUnitSchema.infer

export const DescribeFleetMetricResponseSchema = type({
  'metricName?': type(FleetMetricNameSchema).and(
    type('unknown').describe('The name of the fleet metric to describe.'),
  ),
  'queryString?': type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  'aggregationType?': type(AggregationTypeSchema).and(
    type('unknown').describe('The type of the aggregation query.'),
  ),
  'period?': type(FleetMetricPeriodSchema).and(
    type('unknown').describe(
      'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
    ),
  ),
  'aggregationField?': type(AggregationFieldSchema).and(
    type('unknown').describe('The field to aggregate.'),
  ),
  'description?': type(FleetMetricDescriptionSchema).and(
    type('unknown').describe('The fleet metric description.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(type('unknown').describe('The query version.')),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date when the fleet metric is created.'),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe('The date when the fleet metric is last modified.'),
  ),
  'unit?': type(FleetMetricUnitSchema).and(
    type('unknown').describe(
      'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
    ),
  ),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the fleet metric.')),
  'metricArn?': type(FleetMetricArnSchema).and(
    type('unknown').describe('The ARN of the fleet metric to describe.'),
  ),
})

export type DescribeFleetMetricResponse = typeof DescribeFleetMetricResponseSchema.infer

export const IndexStatusSchema = type("'ACTIVE' | 'BUILDING' | 'REBUILDING'")

export type IndexStatus = typeof IndexStatusSchema.infer

export const IndexSchemaSchema = type('string')

export type IndexSchema = typeof IndexSchemaSchema.infer

export const DescribeIndexResponseSchema = type({
  'indexName?': type(IndexNameSchema).and(type('unknown').describe('The index name.')),
  'indexStatus?': type(IndexStatusSchema).and(type('unknown').describe('The index status.')),
  'schema?': type(IndexSchemaSchema).and(
    type('unknown').describe(
      '<p>Contains a value that specifies the type of indexing performed. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains only registry data.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry data and shadow data.</p> </li> <li> <p>REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains registry data and thing connectivity status data.</p> </li> <li> <p>REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS - Your thing index contains registry data, shadow data, and thing connectivity status data.</p> </li> <li> <p>MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_GetIndexingConfiguration.html">GetIndexingConfiguration</a>.</p> </li> </ul>',
    ),
  ),
})

export type DescribeIndexResponse = typeof DescribeIndexResponseSchema.infer

export const JobDocumentSourceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))

export type JobDocumentSource = typeof JobDocumentSourceSchema.infer

export const TargetSelectionSchema = type("'CONTINUOUS' | 'SNAPSHOT'")

export type TargetSelection = typeof TargetSelectionSchema.infer

export const JobStatusSchema = type(
  "'IN_PROGRESS' | 'CANCELED' | 'COMPLETED' | 'DELETION_IN_PROGRESS' | 'SCHEDULED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const ForcedSchema = type('boolean')

export type Forced = typeof ForcedSchema.infer

export const ReasonCodeSchema = type('string')
  .and(/[\p{Upper}\p{Digit}_]+/u)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ReasonCode = typeof ReasonCodeSchema.infer

export const CommentSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type Comment = typeof CommentSchema.infer

export const JobTargetsSchema = type(type(TargetArnSchema).array()).and(type('unknown[] >= 1'))

export type JobTargets = typeof JobTargetsSchema.infer

export const PresignedUrlConfigSchema = type({
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
    ),
  ),
  'expiresInSec?': type(ExpiresInSecSchema).and(
    type('unknown').describe(
      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
    ),
  ),
}).describe('Configuration for pre-signed S3 URLs.')

export type PresignedUrlConfig = typeof PresignedUrlConfigSchema.infer

export const JobExecutionsRolloutConfigSchema = type({
  'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
    type('unknown').describe(
      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
    ),
  ),
  'exponentialRate?': type(ExponentialRolloutRateSchema).and(
    type('unknown').describe(
      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
    ),
  ),
}).describe('Allows you to create a staged rollout of a job.')

export type JobExecutionsRolloutConfig = typeof JobExecutionsRolloutConfigSchema.infer

export const AbortConfigSchema = type({
  criteriaList: type(AbortCriteriaListSchema).and(
    type('unknown').describe('The list of criteria that determine when and how to abort the job.'),
  ),
}).describe('The criteria that determine when and how a job abort takes place.')

export type AbortConfig = typeof AbortConfigSchema.infer

export const ProcessingTargetNameSchema = type('string')

export type ProcessingTargetName = typeof ProcessingTargetNameSchema.infer

export const ProcessingTargetNameListSchema = type(ProcessingTargetNameSchema).array()

export type ProcessingTargetNameList = typeof ProcessingTargetNameListSchema.infer

export const CanceledThingsSchema = type('number.integer')

export type CanceledThings = typeof CanceledThingsSchema.infer

export const SucceededThingsSchema = type('number.integer')

export type SucceededThings = typeof SucceededThingsSchema.infer

export const FailedThingsSchema = type('number.integer')

export type FailedThings = typeof FailedThingsSchema.infer

export const RejectedThingsSchema = type('number.integer')

export type RejectedThings = typeof RejectedThingsSchema.infer

export const QueuedThingsSchema = type('number.integer')

export type QueuedThings = typeof QueuedThingsSchema.infer

export const InProgressThingsSchema = type('number.integer')

export type InProgressThings = typeof InProgressThingsSchema.infer

export const RemovedThingsSchema = type('number.integer')

export type RemovedThings = typeof RemovedThingsSchema.infer

export const TimedOutThingsSchema = type('number.integer')

export type TimedOutThings = typeof TimedOutThingsSchema.infer

export const JobProcessDetailsSchema = type({
  'processingTargets?': type(ProcessingTargetNameListSchema).and(
    type('unknown').describe(
      'The target devices to which the job execution is being rolled out. This value will be null after the job execution has finished rolling out to all the target devices.',
    ),
  ),
  'numberOfCanceledThings?': type(CanceledThingsSchema).and(
    type('unknown').describe('The number of things that cancelled the job.'),
  ),
  'numberOfSucceededThings?': type(SucceededThingsSchema).and(
    type('unknown').describe('The number of things which successfully completed the job.'),
  ),
  'numberOfFailedThings?': type(FailedThingsSchema).and(
    type('unknown').describe('The number of things that failed executing the job.'),
  ),
  'numberOfRejectedThings?': type(RejectedThingsSchema).and(
    type('unknown').describe('The number of things that rejected the job.'),
  ),
  'numberOfQueuedThings?': type(QueuedThingsSchema).and(
    type('unknown').describe('The number of things that are awaiting execution of the job.'),
  ),
  'numberOfInProgressThings?': type(InProgressThingsSchema).and(
    type('unknown').describe('The number of things currently executing the job.'),
  ),
  'numberOfRemovedThings?': type(RemovedThingsSchema).and(
    type('unknown').describe(
      'The number of things that are no longer scheduled to execute the job because they have been deleted or have been removed from the group that was a target of the job.',
    ),
  ),
  'numberOfTimedOutThings?': type(TimedOutThingsSchema).and(
    type('unknown').describe(
      'The number of things whose job execution status is <code>TIMED_OUT</code>.',
    ),
  ),
}).describe('The job process details.')

export type JobProcessDetails = typeof JobProcessDetailsSchema.infer

export const TimeoutConfigSchema = type({
  'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
    type('unknown').describe(
      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
    ),
  ),
}).describe(
  'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
)

export type TimeoutConfig = typeof TimeoutConfigSchema.infer

export const NamespaceIdSchema = type('string').and(/[a-zA-Z0-9_-]+/)

export type NamespaceId = typeof NamespaceIdSchema.infer

export const JobExecutionsRetryConfigSchema = type({
  criteriaList: type(RetryCriteriaListSchema).and(
    type('unknown').describe(
      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
    ),
  ),
}).describe(
  'The configuration that determines how many retries are allowed for each failure type for a job.',
)

export type JobExecutionsRetryConfig = typeof JobExecutionsRetryConfigSchema.infer

export const ParameterMapSchema = type({ '[string]': ParameterValueSchema })

export type ParameterMap = typeof ParameterMapSchema.infer

export const BooleanWrapperObjectSchema = type('boolean')

export type BooleanWrapperObject = typeof BooleanWrapperObjectSchema.infer

export const SchedulingConfigSchema = type({
  'startTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
    ),
  ),
  'endTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
    ),
  ),
  'endBehavior?': type(JobEndBehaviorSchema).and(
    type('unknown').describe(
      'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
    ),
  ),
  'maintenanceWindows?': type(MaintenanceWindowsSchema).and(
    type('unknown').describe(
      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
    ),
  ),
}).describe(
  'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
)

export type SchedulingConfig = typeof SchedulingConfigSchema.infer

export const ScheduledJobRolloutSchema = type({
  'startTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      'Displays the start times of the next seven maintenance window occurrences.',
    ),
  ),
}).describe('Displays the next seven maintenance window occurrences and their start times.')

export type ScheduledJobRollout = typeof ScheduledJobRolloutSchema.infer

export const ScheduledJobRolloutListSchema = type(ScheduledJobRolloutSchema).array()

export type ScheduledJobRolloutList = typeof ScheduledJobRolloutListSchema.infer

export const JobSchema = type({
  'jobArn?': type(JobArnSchema).and(
    type('unknown').describe(
      'An ARN identifying the job with format "arn:aws:iot:region:account:job/jobId".',
    ),
  ),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'targetSelection?': type(TargetSelectionSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a device when the thing representing the device is added to a target group, even after the job was completed by all things originally in the group. </p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
    ),
  ),
  'status?': type(JobStatusSchema).and(
    type('unknown').describe(
      'The status of the job, one of <code>IN_PROGRESS</code>, <code>CANCELED</code>, <code>DELETION_IN_PROGRESS</code> or <code>COMPLETED</code>. ',
    ),
  ),
  'forceCanceled?': type(ForcedSchema).and(
    type('unknown').describe(
      'Will be <code>true</code> if the job was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
    ),
  ),
  'reasonCode?': type(ReasonCodeSchema).and(
    type('unknown').describe('If the job was updated, provides the reason code for the update.'),
  ),
  'comment?': type(CommentSchema).and(
    type('unknown').describe('If the job was updated, describes the reason for the update.'),
  ),
  'targets?': type(JobTargetsSchema).and(
    type('unknown').describe(
      'A list of IoT things and thing groups to which the job should be sent.',
    ),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
  'presignedUrlConfig?': type(PresignedUrlConfigSchema).and(
    type('unknown').describe('Configuration for pre-signed S3 URLs.'),
  ),
  'jobExecutionsRolloutConfig?': type(JobExecutionsRolloutConfigSchema).and(
    type('unknown').describe('Allows you to create a staged rollout of a job.'),
  ),
  'abortConfig?': type(AbortConfigSchema).and(
    type('unknown').describe('Configuration for criteria to abort the job.'),
  ),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time, in seconds since the epoch, when the job was created.'),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job was last updated.',
    ),
  ),
  'completedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time, in seconds since the epoch, when the job was completed.'),
  ),
  'jobProcessDetails?': type(JobProcessDetailsSchema).and(
    type('unknown').describe('Details about the job process.'),
  ),
  'timeoutConfig?': type(TimeoutConfigSchema).and(
    type('unknown').describe(
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
    ),
  ),
  'namespaceId?': type(NamespaceIdSchema).and(
    type('unknown').describe(
      '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
    ),
  ),
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template used to create the job.'),
  ),
  'jobExecutionsRetryConfig?': type(JobExecutionsRetryConfigSchema).and(
    type('unknown').describe('The configuration for the criteria to retry the job.'),
  ),
  'documentParameters?': type(ParameterMapSchema).and(
    type('unknown').describe(
      "<p>A key-value map that pairs the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
    ),
  ),
  'isConcurrent?': type(BooleanWrapperObjectSchema).and(
    type('unknown').describe(
      'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
    ),
  ),
  'schedulingConfig?': type(SchedulingConfigSchema).and(
    type('unknown').describe(
      'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
    ),
  ),
  'scheduledJobRollouts?': type(ScheduledJobRolloutListSchema).and(
    type('unknown').describe(
      'Displays the next seven maintenance window occurrences and their start times.',
    ),
  ),
}).describe('The <code>Job</code> object contains details about a job.')

export type Job = typeof JobSchema.infer

export const DescribeJobResponseSchema = type({
  'documentSource?': type(JobDocumentSourceSchema).and(
    type('unknown').describe('An S3 link to the job document.'),
  ),
  'job?': type(JobSchema).and(type('unknown').describe('Information about the job.')),
})

export type DescribeJobResponse = typeof DescribeJobResponseSchema.infer

export const JobExecutionStatusSchema = type(
  "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
)

export type JobExecutionStatus = typeof JobExecutionStatusSchema.infer

export const DetailsMapSchema = type({ '[string]': DetailsValueSchema })

export type DetailsMap = typeof DetailsMapSchema.infer

export const JobExecutionStatusDetailsSchema = type({
  'detailsMap?': type(DetailsMapSchema).and(type('unknown').describe('The job execution status.')),
}).describe('Details of the job execution status.')

export type JobExecutionStatusDetails = typeof JobExecutionStatusDetailsSchema.infer

export const ExecutionNumberSchema = type('number.integer')

export type ExecutionNumber = typeof ExecutionNumberSchema.infer

export const VersionNumberSchema = type('number.integer')

export type VersionNumber = typeof VersionNumberSchema.infer

export const ApproximateSecondsBeforeTimedOutSchema = type('number.integer')

export type ApproximateSecondsBeforeTimedOut = typeof ApproximateSecondsBeforeTimedOutSchema.infer

export const JobExecutionSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to the job when it was created.'),
  ),
  'status?': type(JobExecutionStatusSchema).and(
    type('unknown').describe(
      'The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED, or REJECTED).',
    ),
  ),
  'forceCanceled?': type(ForcedSchema).and(
    type('unknown').describe(
      'Will be <code>true</code> if the job execution was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
    ),
  ),
  'statusDetails?': type(JobExecutionStatusDetailsSchema).and(
    type('unknown').describe(
      'A collection of name/value pairs that describe the status of the job execution.',
    ),
  ),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing on which the job execution is running.'),
  ),
  'queuedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution was queued.',
    ),
  ),
  'startedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution started.',
    ),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution was last updated.',
    ),
  ),
  'executionNumber?': type(ExecutionNumberSchema).and(
    type('unknown').describe(
      'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used in commands which return or update job execution information. ',
    ),
  ),
  'versionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
    ),
  ),
  'approximateSecondsBeforeTimedOut?': type(ApproximateSecondsBeforeTimedOutSchema).and(
    type('unknown').describe(
      'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The actual job execution timeout can occur up to 60 seconds later than the estimated duration. This value will not be included if the job execution has reached a terminal status.',
    ),
  ),
}).describe('The job execution object represents the execution of a job on a particular device.')

export type JobExecution = typeof JobExecutionSchema.infer

export const DescribeJobExecutionResponseSchema = type({
  'execution?': type(JobExecutionSchema).and(
    type('unknown').describe('Information about the job execution.'),
  ),
})

export type DescribeJobExecutionResponse = typeof DescribeJobExecutionResponseSchema.infer

export const JobDocumentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
)

export type JobDocument = typeof JobDocumentSchema.infer

export const DescribeJobTemplateResponseSchema = type({
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template.'),
  ),
  'jobTemplateId?': type(JobTemplateIdSchema).and(
    type('unknown').describe('The unique identifier of the job template.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A description of the job template.'),
  ),
  'documentSource?': type(JobDocumentSourceSchema).and(
    type('unknown').describe('An S3 link to the job document.'),
  ),
  'document?': type(JobDocumentSchema).and(type('unknown').describe('The job document.')),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job template was created.',
    ),
  ),
  'presignedUrlConfig?': PresignedUrlConfigSchema,
  'jobExecutionsRolloutConfig?': JobExecutionsRolloutConfigSchema,
  'abortConfig?': AbortConfigSchema,
  'timeoutConfig?': TimeoutConfigSchema,
  'jobExecutionsRetryConfig?': type(JobExecutionsRetryConfigSchema).and(
    type('unknown').describe(
      'The configuration that determines how many retries are allowed for each failure type for a job.',
    ),
  ),
  'maintenanceWindows?': type(MaintenanceWindowsSchema).and(
    type('unknown').describe(
      'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
    ),
  ),
})

export type DescribeJobTemplateResponse = typeof DescribeJobTemplateResponseSchema.infer

export const ManagedJobTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ManagedJobTemplateName = typeof ManagedJobTemplateNameSchema.infer

export const ManagedTemplateVersionSchema = type('string').and(/^[1-9]+.[0-9]+/)

export type ManagedTemplateVersion = typeof ManagedTemplateVersionSchema.infer

export const EnvironmentSchema = type('string').and(/[^\p{C}]+/u)

export type Environment = typeof EnvironmentSchema.infer

export const EnvironmentsSchema = type(EnvironmentSchema).array()

export type Environments = typeof EnvironmentsSchema.infer

export const ParameterKeySchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ParameterKey = typeof ParameterKeySchema.infer

export const RegexSchema = type('string')

export type Regex = typeof RegexSchema.infer

export const ExampleSchema = type('string').and(/[^\p{C}]+/u)

export type Example = typeof ExampleSchema.infer

export const OptionalSchema = type('boolean')

export type Optional = typeof OptionalSchema.infer

export const DocumentParameterSchema = type({
  'key?': type(ParameterKeySchema).and(
    type('unknown').describe(
      'Key of the map field containing the patterns that need to be replaced in a managed template job document schema.',
    ),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe(
      'Description of the map field containing the patterns that need to be replaced in a managed template job document schema.',
    ),
  ),
  'regex?': type(RegexSchema).and(
    type('unknown').describe(
      'A regular expression of the patterns that need to be replaced in a managed template job document schema.',
    ),
  ),
  'example?': type(ExampleSchema).and(
    type('unknown').describe(
      'An example illustrating a pattern that need to be replaced in a managed template job document schema.',
    ),
  ),
  'optional?': type(OptionalSchema).and(
    type('unknown').describe(
      'Specifies whether a pattern that needs to be replaced in a managed template job document schema is optional or required.',
    ),
  ),
}).describe(
  "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
)

export type DocumentParameter = typeof DocumentParameterSchema.infer

export const DocumentParametersSchema = type(DocumentParameterSchema).array()

export type DocumentParameters = typeof DocumentParametersSchema.infer

export const DescribeManagedJobTemplateResponseSchema = type({
  'templateName?': type(ManagedJobTemplateNameSchema).and(
    type('unknown').describe(
      'The unique name of a managed template, such as <code>AWS-Reboot</code>.',
    ),
  ),
  'templateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) of the managed template.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('The unique description of a managed template.'),
  ),
  'templateVersion?': type(ManagedTemplateVersionSchema).and(
    type('unknown').describe('The version for a managed template.'),
  ),
  'environments?': type(EnvironmentsSchema).and(
    type('unknown').describe(
      'A list of environments that are supported with the managed job template.',
    ),
  ),
  'documentParameters?': type(DocumentParametersSchema).and(
    type('unknown').describe(
      "<p>A map of key-value pairs that you can use as guidance to specify the inputs for creating a job from a managed template.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
    ),
  ),
  'document?': type(JobDocumentSchema).and(
    type('unknown').describe('The document schema for a managed job template.'),
  ),
})

export type DescribeManagedJobTemplateResponse =
  typeof DescribeManagedJobTemplateResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const MitigationActionTypeSchema = type(
  "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
)

export type MitigationActionType = typeof MitigationActionTypeSchema.infer

export const DescribeMitigationActionResponseSchema = type({
  'actionName?': type(MitigationActionNameSchema).and(
    type('unknown').describe('The friendly name that uniquely identifies the mitigation action.'),
  ),
  'actionType?': type(MitigationActionTypeSchema).and(
    type('unknown').describe('The type of mitigation action.'),
  ),
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The ARN that identifies this migration action.'),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for this action.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role used to apply this action.'),
  ),
  'actionParams?': type(MitigationActionParamsSchema).and(
    type('unknown').describe(
      'Parameters that control how the mitigation action is applied, specific to the type of mitigation action.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the mitigation action was added to your Amazon Web Services accounts.',
    ),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the mitigation action was last changed.'),
  ),
})

export type DescribeMitigationActionResponse = typeof DescribeMitigationActionResponseSchema.infer

export const TemplateDescriptionSchema = type('string')
  .and(/[^\p{C}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type TemplateDescription = typeof TemplateDescriptionSchema.infer

export const ProvisioningHookSchema = type({
  'payloadVersion?': type(PayloadVersionSchema).and(
    type('unknown').describe(
      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
    ),
  ),
  targetArn: type(TargetArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
    ),
  ),
}).describe('Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.')

export type ProvisioningHook = typeof ProvisioningHookSchema.infer

export const TemplateTypeSchema = type("'FLEET_PROVISIONING' | 'JITP'")

export type TemplateType = typeof TemplateTypeSchema.infer

export const DescribeProvisioningTemplateResponseSchema = type({
  'templateArn?': type(TemplateArnSchema).and(
    type('unknown').describe('The ARN of the provisioning template.'),
  ),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
  'description?': type(TemplateDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning template.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template was last modified.'),
  ),
  'defaultVersionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The default fleet template version ID.'),
  ),
  'templateBody?': type(TemplateBodySchema).and(
    type('unknown').describe('The JSON formatted contents of the provisioning template.'),
  ),
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True if the provisioning template is enabled, otherwise false.'),
  ),
  'provisioningRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
    ),
  ),
  'preProvisioningHook?': type(ProvisioningHookSchema).and(
    type('unknown').describe('Gets information about a pre-provisioned hook.'),
  ),
  'type?': type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
    ),
  ),
})

export type DescribeProvisioningTemplateResponse =
  typeof DescribeProvisioningTemplateResponseSchema.infer

export const DescribeProvisioningTemplateVersionResponseSchema = type({
  'versionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The provisioning template version ID.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template version was created.'),
  ),
  'templateBody?': type(TemplateBodySchema).and(
    type('unknown').describe('The JSON formatted contents of the provisioning template version.'),
  ),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe('True if the provisioning template version is the default version.'),
  ),
})

export type DescribeProvisioningTemplateVersionResponse =
  typeof DescribeProvisioningTemplateVersionResponseSchema.infer

export const CredentialDurationSecondsSchema = type(
  'number.integer >= 900 & number.integer <= 43200',
)

export type CredentialDurationSeconds = typeof CredentialDurationSecondsSchema.infer

export const RoleAliasDescriptionSchema = type({
  'roleAlias?': type(RoleAliasSchema).and(type('unknown').describe('The role alias.')),
  'roleAliasArn?': type(RoleAliasArnSchema).and(
    type('unknown').describe('The ARN of the role alias.'),
  ),
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The role ARN.')),
  'owner?': type(AwsAccountIdSchema).and(type('unknown').describe('The role alias owner.')),
  'credentialDurationSeconds?': type(CredentialDurationSecondsSchema).and(
    type('unknown').describe('The number of seconds for which the credential is valid.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The UNIX timestamp of when the role alias was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The UNIX timestamp of when the role alias was last modified.'),
  ),
}).describe('Role alias description.')

export type RoleAliasDescription = typeof RoleAliasDescriptionSchema.infer

export const DescribeRoleAliasResponseSchema = type({
  'roleAliasDescription?': type(RoleAliasDescriptionSchema).and(
    type('unknown').describe('The role alias description.'),
  ),
})

export type DescribeRoleAliasResponse = typeof DescribeRoleAliasResponseSchema.infer

export const AuditFrequencySchema = type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'")

export type AuditFrequency = typeof AuditFrequencySchema.infer

export const DayOfMonthSchema = type('string').and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const DayOfWeekSchema = type("'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'")

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const TargetAuditCheckNamesSchema = type(AuditCheckNameSchema).array()

export type TargetAuditCheckNames = typeof TargetAuditCheckNamesSchema.infer

export const DescribeScheduledAuditResponseSchema = type({
  'frequency?': type(AuditFrequencySchema).and(
    type('unknown').describe(
      'How often the scheduled audit takes place, either one of <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
    ),
  ),
  'dayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month on which the scheduled audit takes place. This is will be <code>1</code> through <code>31</code> or <code>LAST</code>. If days <code>29</code>-<code>31</code> are specified, and the month does not have that many days, the audit takes place on the <code>LAST</code> day of the month.',
    ),
  ),
  'dayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week on which the scheduled audit takes place, either one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>.',
    ),
  ),
  'targetCheckNames?': type(TargetAuditCheckNamesSchema).and(
    type('unknown').describe(
      'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    ),
  ),
  'scheduledAuditName?': type(ScheduledAuditNameSchema).and(
    type('unknown').describe('The name of the scheduled audit.'),
  ),
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
})

export type DescribeScheduledAuditResponse = typeof DescribeScheduledAuditResponseSchema.infer

export const SecurityProfileDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type SecurityProfileDescription = typeof SecurityProfileDescriptionSchema.infer

export const BehaviorsSchema = type(type(BehaviorSchema).array()).and(type('unknown[] <= 100'))

export type Behaviors = typeof BehaviorsSchema.infer

export const AlertTargetsSchema = type({ '[string]': AlertTargetSchema })

export type AlertTargets = typeof AlertTargetsSchema.infer

export const AdditionalMetricsToRetainListSchema = type(BehaviorMetricSchema).array()

export type AdditionalMetricsToRetainList = typeof AdditionalMetricsToRetainListSchema.infer

export const AdditionalMetricsToRetainV2ListSchema = type(MetricToRetainSchema).array()

export type AdditionalMetricsToRetainV2List = typeof AdditionalMetricsToRetainV2ListSchema.infer

export const DescribeSecurityProfileResponseSchema = type({
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile.'),
  ),
  'securityProfileArn?': type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
  'securityProfileDescription?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe(
      'A description of the security profile (associated with the security profile when it was created or updated).',
    ),
  ),
  'behaviors?': type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
  'alertTargets?': type(AlertTargetsSchema).and(
    type('unknown').describe('Where the alerts are sent. (Alerts are always sent to the console.)'),
  ),
  'additionalMetricsToRetain?': type(AdditionalMetricsToRetainListSchema).and(
    type('unknown').describe(
      "<p> <i>Please use <a>DescribeSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
    ),
  ),
  'additionalMetricsToRetainV2?': type(AdditionalMetricsToRetainV2ListSchema).and(
    type('unknown').describe(
      "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here.",
    ),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      'The version of the security profile. A new version is generated whenever the security profile is updated.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The time the security profile was created.'),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe('The time the security profile was last modified.'),
  ),
})

export type DescribeSecurityProfileResponse = typeof DescribeSecurityProfileResponseSchema.infer

export const StreamFilesSchema = type(type(StreamFileSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type StreamFiles = typeof StreamFilesSchema.infer

export const StreamInfoSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'streamVersion?': type(StreamVersionSchema).and(type('unknown').describe('The stream version.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('The description of the stream.'),
  ),
  'files?': type(StreamFilesSchema).and(type('unknown').describe('The files to stream.')),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the stream was created.'),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the stream was last updated.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('An IAM role IoT assumes to access your S3 files.'),
  ),
}).describe('Information about a stream.')

export type StreamInfo = typeof StreamInfoSchema.infer

export const DescribeStreamResponseSchema = type({
  'streamInfo?': type(StreamInfoSchema).and(
    type('unknown').describe('Information about the stream.'),
  ),
})

export type DescribeStreamResponse = typeof DescribeStreamResponseSchema.infer

export const DescribeThingResponseSchema = type({
  'defaultClientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      "<p>The default MQTT client ID. For a typical device, the thing name is also used as the default MQTT client ID. Although we don’t require a mapping between a thing's registry name and its use of MQTT client IDs, certificates, or shadow state, we recommend that you choose a thing name and use it as the MQTT client ID for the registry and the Device Shadow service.</p> <p>This lets you better organize your IoT fleet without removing the flexibility of the underlying device certificate model or shadows.</p>",
    ),
  ),
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The name of the thing.')),
  'thingId?': type(ThingIdSchema).and(type('unknown').describe('The ID of the thing to describe.')),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to describe.'),
  ),
  'thingTypeName?': type(ThingTypeNameSchema).and(type('unknown').describe('The thing type name.')),
  'attributes?': type(AttributesSchema).and(type('unknown').describe('The thing attributes.')),
  'version?': type(VersionSchema).and(
    type('unknown').describe(
      '<p>The current version of the thing record in the registry.</p> <note> <p>To avoid unintentional changes to the information in the registry, you can pass the version information in the <code>expectedVersion</code> parameter of the <code>UpdateThing</code> and <code>DeleteThing</code> calls.</p> </note>',
    ),
  ),
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe('The name of the billing group the thing belongs to.'),
  ),
}).describe('The output from the DescribeThing operation.')

export type DescribeThingResponse = typeof DescribeThingResponseSchema.infer

export const ThingGroupPropertiesSchema = type({
  'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
    type('unknown').describe('The thing group description.'),
  ),
  'attributePayload?': type(AttributePayloadSchema).and(
    type('unknown').describe('The thing group attributes in JSON format.'),
  ),
}).describe('Thing group properties.')

export type ThingGroupProperties = typeof ThingGroupPropertiesSchema.infer

export const GroupNameAndArnSchema = type({
  'groupName?': type(ThingGroupNameSchema).and(type('unknown').describe('The group name.')),
  'groupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The group ARN.')),
}).describe('The name and ARN of a group.')

export type GroupNameAndArn = typeof GroupNameAndArnSchema.infer

export const ThingGroupNameAndArnListSchema = type(GroupNameAndArnSchema).array()

export type ThingGroupNameAndArnList = typeof ThingGroupNameAndArnListSchema.infer

export const ThingGroupMetadataSchema = type({
  'parentGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The parent thing group name.'),
  ),
  'rootToParentThingGroups?': type(ThingGroupNameAndArnListSchema).and(
    type('unknown').describe('The root parent thing group.'),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The UNIX timestamp of when the thing group was created.'),
  ),
}).describe('Thing group metadata.')

export type ThingGroupMetadata = typeof ThingGroupMetadataSchema.infer

export const DynamicGroupStatusSchema = type("'ACTIVE' | 'BUILDING' | 'REBUILDING'")

export type DynamicGroupStatus = typeof DynamicGroupStatusSchema.infer

export const DescribeThingGroupResponseSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The name of the thing group.'),
  ),
  'thingGroupId?': type(ThingGroupIdSchema).and(type('unknown').describe('The thing group ID.')),
  'thingGroupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The thing group ARN.')),
  'version?': type(VersionSchema).and(type('unknown').describe('The version of the thing group.')),
  'thingGroupProperties?': type(ThingGroupPropertiesSchema).and(
    type('unknown').describe('The thing group properties.'),
  ),
  'thingGroupMetadata?': type(ThingGroupMetadataSchema).and(
    type('unknown').describe('Thing group metadata.'),
  ),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The dynamic thing group index name.'),
  ),
  'queryString?': type(QueryStringSchema).and(
    type('unknown').describe('The dynamic thing group search query string.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe('The dynamic thing group query version.'),
  ),
  'status?': type(DynamicGroupStatusSchema).and(
    type('unknown').describe('The dynamic thing group status.'),
  ),
})

export type DescribeThingGroupResponse = typeof DescribeThingGroupResponseSchema.infer

export const TaskIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
)

export type TaskId = typeof TaskIdSchema.infer

export const RegistryS3BucketNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RegistryS3BucketName = typeof RegistryS3BucketNameSchema.infer

export const RegistryS3KeyNameSchema = type('string')
  .and(/[a-zA-Z0-9!_.*'()-\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RegistryS3KeyName = typeof RegistryS3KeyNameSchema.infer

export const StatusSchema = type(
  "'InProgress' | 'Completed' | 'Failed' | 'Cancelled' | 'Cancelling'",
)

export type Status = typeof StatusSchema.infer

export const CountSchema = type('number.integer')

export type Count = typeof CountSchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type Percentage = typeof PercentageSchema.infer

export const DescribeThingRegistrationTaskResponseSchema = type({
  'taskId?': type(TaskIdSchema).and(type('unknown').describe('The task ID.')),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The task creation date.'),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe('The date when the task was last modified.'),
  ),
  'templateBody?': type(TemplateBodySchema).and(type('unknown').describe("The task's template.")),
  'inputFileBucket?': type(RegistryS3BucketNameSchema).and(
    type('unknown').describe('The S3 bucket that contains the input file.'),
  ),
  'inputFileKey?': type(RegistryS3KeyNameSchema).and(
    type('unknown').describe('The input file key.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe('The role ARN that grants access to the input file bucket.'),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe('The status of the bulk thing provisioning task.'),
  ),
  'message?': type(ErrorMessageSchema).and(type('unknown').describe('The message.')),
  'successCount?': type(CountSchema).and(
    type('unknown').describe('The number of things successfully provisioned.'),
  ),
  'failureCount?': type(CountSchema).and(
    type('unknown').describe('The number of things that failed to be provisioned.'),
  ),
  'percentageProgress?': type(PercentageSchema).and(
    type('unknown').describe(
      'The progress of the bulk provisioning task expressed as a percentage.',
    ),
  ),
})

export type DescribeThingRegistrationTaskResponse =
  typeof DescribeThingRegistrationTaskResponseSchema.infer

export const ThingTypePropertiesSchema = type({
  'thingTypeDescription?': type(ThingTypeDescriptionSchema).and(
    type('unknown').describe('The description of the thing type.'),
  ),
  'searchableAttributes?': type(SearchableAttributesSchema).and(
    type('unknown').describe('A list of searchable thing attribute names.'),
  ),
}).describe(
  'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
)

export type ThingTypeProperties = typeof ThingTypePropertiesSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DeprecationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeprecationDate = typeof DeprecationDateSchema.infer

export const ThingTypeMetadataSchema = type({
  'deprecated?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the thing type is deprecated. If <b>true</b>, no new things could be associated with this type.',
    ),
  ),
  'deprecationDate?': type(DeprecationDateSchema).and(
    type('unknown').describe('The date and time when the thing type was deprecated.'),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date and time when the thing type was created.'),
  ),
}).describe(
  'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
)

export type ThingTypeMetadata = typeof ThingTypeMetadataSchema.infer

export const DescribeThingTypeResponseSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type.'),
  ),
  'thingTypeId?': type(ThingTypeIdSchema).and(type('unknown').describe('The thing type ID.')),
  'thingTypeArn?': type(ThingTypeArnSchema).and(type('unknown').describe('The thing type ARN.')),
  'thingTypeProperties?': type(ThingTypePropertiesSchema).and(
    type('unknown').describe(
      'The ThingTypeProperties contains information about the thing type including description, and a list of searchable thing attribute names.',
    ),
  ),
  'thingTypeMetadata?': type(ThingTypeMetadataSchema).and(
    type('unknown').describe(
      'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
    ),
  ),
}).describe('The output for the DescribeThingType operation.')

export type DescribeThingTypeResponse = typeof DescribeThingTypeResponseSchema.infer

export const DetachSecurityProfileResponseSchema = type({})

export type DetachSecurityProfileResponse = typeof DetachSecurityProfileResponseSchema.infer

export const DetachThingPrincipalResponseSchema = type({}).describe(
  'The output from the DetachThingPrincipal operation.',
)

export type DetachThingPrincipalResponse = typeof DetachThingPrincipalResponseSchema.infer

export const ModelStatusSchema = type("'PENDING_BUILD' | 'ACTIVE' | 'EXPIRED'")

export type ModelStatus = typeof ModelStatusSchema.infer

export const DataCollectionPercentageSchema = type('number >= 0 & number <= 100')

export type DataCollectionPercentage = typeof DataCollectionPercentageSchema.infer

export const BehaviorModelTrainingSummarySchema = type({
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe(' The name of the security profile. '),
  ),
  'behaviorName?': type(BehaviorNameSchema).and(
    type('unknown').describe(' The name of the behavior. '),
  ),
  'trainingDataCollectionStartDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date a training model started collecting data. '),
  ),
  'modelStatus?': type(ModelStatusSchema).and(
    type('unknown').describe(' The status of the behavior model. '),
  ),
  'datapointsCollectionPercentage?': type(DataCollectionPercentageSchema).and(
    type('unknown').describe(' The percentage of datapoints collected. '),
  ),
  'lastModelRefreshDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date the model was last refreshed. '),
  ),
}).describe(' The summary of an ML Detect behavior model. ')

export type BehaviorModelTrainingSummary = typeof BehaviorModelTrainingSummarySchema.infer

export const BehaviorModelTrainingSummariesSchema = type(BehaviorModelTrainingSummarySchema).array()

export type BehaviorModelTrainingSummaries = typeof BehaviorModelTrainingSummariesSchema.infer

export const NextTokenSchema = type('string')

export type NextToken = typeof NextTokenSchema.infer

export const GetBehaviorModelTrainingSummariesResponseSchema = type({
  'summaries?': type(BehaviorModelTrainingSummariesSchema).and(
    type('unknown').describe(
      ' A list of all ML Detect behaviors and their model status for a given Security Profile. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
    ),
  ),
})

export type GetBehaviorModelTrainingSummariesResponse =
  typeof GetBehaviorModelTrainingSummariesResponseSchema.infer

export const BucketKeyValueSchema = type('string')

export type BucketKeyValue = typeof BucketKeyValueSchema.infer

export const BucketSchema = type({
  'keyValue?': type(BucketKeyValueSchema).and(
    type('unknown').describe('The value counted for the particular bucket.'),
  ),
  'count?': type(CountSchema).and(
    type('unknown').describe(
      'The number of documents that have the value counted for the particular bucket.',
    ),
  ),
}).describe('A count of documents that meets a specific aggregation criteria.')

export type Bucket = typeof BucketSchema.infer

export const BucketsSchema = type(BucketSchema).array()

export type Buckets = typeof BucketsSchema.infer

export const GetBucketsAggregationResponseSchema = type({
  'totalCount?': type(CountSchema).and(
    type('unknown').describe('The total number of things that fit the query string criteria.'),
  ),
  'buckets?': type(BucketsSchema).and(
    type('unknown').describe(
      '<p>The main part of the response with a list of buckets. Each bucket contains a <code>keyValue</code> and a <code>count</code>.</p> <p> <code>keyValue</code>: The aggregation field value counted for the particular bucket.</p> <p> <code>count</code>: The number of documents that have that value.</p>',
    ),
  ),
})

export type GetBucketsAggregationResponse = typeof GetBucketsAggregationResponseSchema.infer

export const MaxBucketsSchema = type('number.integer >= 1 & number.integer <= 10000')

export type MaxBuckets = typeof MaxBucketsSchema.infer

export const TermsAggregationSchema = type({
  'maxBuckets?': type(MaxBucketsSchema).and(
    type('unknown').describe('The number of buckets to return in the response. Default to 10.'),
  ),
}).describe(
  'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
)

export type TermsAggregation = typeof TermsAggregationSchema.infer

export const GetCardinalityResponseSchema = type({
  'cardinality?': type(CountSchema).and(
    type('unknown').describe('The approximate count of unique values that match the query.'),
  ),
})

export type GetCardinalityResponse = typeof GetCardinalityResponseSchema.infer

export const EffectivePolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The IAM policy document.'),
  ),
}).describe('The policy that has the effect on the authorization results.')

export type EffectivePolicy = typeof EffectivePolicySchema.infer

export const EffectivePoliciesSchema = type(EffectivePolicySchema).array()

export type EffectivePolicies = typeof EffectivePoliciesSchema.infer

export const GetEffectivePoliciesResponseSchema = type({
  'effectivePolicies?': type(EffectivePoliciesSchema).and(
    type('unknown').describe('The effective policies.'),
  ),
})

export type GetEffectivePoliciesResponse = typeof GetEffectivePoliciesResponseSchema.infer

export const ThingIndexingModeSchema = type("'OFF' | 'REGISTRY' | 'REGISTRY_AND_SHADOW'")

export type ThingIndexingMode = typeof ThingIndexingModeSchema.infer

export const ThingConnectivityIndexingModeSchema = type("'OFF' | 'STATUS'")

export type ThingConnectivityIndexingMode = typeof ThingConnectivityIndexingModeSchema.infer

export const DeviceDefenderIndexingModeSchema = type("'OFF' | 'VIOLATIONS'")

export type DeviceDefenderIndexingMode = typeof DeviceDefenderIndexingModeSchema.infer

export const NamedShadowIndexingModeSchema = type("'OFF' | 'ON'")

export type NamedShadowIndexingMode = typeof NamedShadowIndexingModeSchema.infer

export const FieldNameSchema = type('string')

export type FieldName = typeof FieldNameSchema.infer

export const FieldTypeSchema = type("'Number' | 'String' | 'Boolean'")

export type FieldType = typeof FieldTypeSchema.infer

export const FieldSchema = type({
  'name?': type(FieldNameSchema).and(type('unknown').describe('The name of the field.')),
  'type?': type(FieldTypeSchema).and(type('unknown').describe('The data type of the field.')),
}).describe('Describes the name and data type at a field.')

export type Field = typeof FieldSchema.infer

export const FieldsSchema = type(FieldSchema).array()

export type Fields = typeof FieldsSchema.infer

export const ShadowNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ShadowName = typeof ShadowNameSchema.infer

export const NamedShadowNamesFilterSchema = type(ShadowNameSchema).array()

export type NamedShadowNamesFilter = typeof NamedShadowNamesFilterSchema.infer

export const IndexingFilterSchema = type({
  'namedShadowNames?': type(NamedShadowNamesFilterSchema).and(
    type('unknown').describe(
      'The shadow names that you select to index. The default maximum number of shadow names for indexing is 10. To increase the limit, see <a href="https://docs.aws.amazon.com/general/latest/gr/iot_device_management.html#fleet-indexing-limits">Amazon Web Services IoT Device Management Quotas</a> in the <i>Amazon Web Services General Reference</i>. ',
    ),
  ),
}).describe(
  'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
)

export type IndexingFilter = typeof IndexingFilterSchema.infer

export const ThingIndexingConfigurationSchema = type({
  thingIndexingMode: type(ThingIndexingModeSchema).and(
    type('unknown').describe(
      '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
    ),
  ),
  'thingConnectivityIndexingMode?': type(ThingConnectivityIndexingModeSchema).and(
    type('unknown').describe(
      '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
    ),
  ),
  'deviceDefenderIndexingMode?': type(DeviceDefenderIndexingModeSchema).and(
    type('unknown').describe(
      '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
    ),
  ),
  'namedShadowIndexingMode?': type(NamedShadowIndexingModeSchema).and(
    type('unknown').describe(
      '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
    ),
  ),
  'managedFields?': type(FieldsSchema).and(
    type('unknown').describe(
      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
    ),
  ),
  'customFields?': type(FieldsSchema).and(
    type('unknown').describe('Contains custom field names and their data type.'),
  ),
  'filter?': type(IndexingFilterSchema).and(
    type('unknown').describe(
      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
    ),
  ),
}).describe(
  'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
)

export type ThingIndexingConfiguration = typeof ThingIndexingConfigurationSchema.infer

export const ThingGroupIndexingModeSchema = type("'OFF' | 'ON'")

export type ThingGroupIndexingMode = typeof ThingGroupIndexingModeSchema.infer

export const ThingGroupIndexingConfigurationSchema = type({
  thingGroupIndexingMode: type(ThingGroupIndexingModeSchema).and(
    type('unknown').describe('Thing group indexing mode.'),
  ),
  'managedFields?': type(FieldsSchema).and(
    type('unknown').describe(
      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
    ),
  ),
  'customFields?': type(FieldsSchema).and(
    type('unknown').describe(
      '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
    ),
  ),
}).describe('Thing group indexing configuration.')

export type ThingGroupIndexingConfiguration = typeof ThingGroupIndexingConfigurationSchema.infer

export const GetIndexingConfigurationResponseSchema = type({
  'thingIndexingConfiguration?': type(ThingIndexingConfigurationSchema).and(
    type('unknown').describe('Thing indexing configuration.'),
  ),
  'thingGroupIndexingConfiguration?': type(ThingGroupIndexingConfigurationSchema).and(
    type('unknown').describe('The index configuration.'),
  ),
})

export type GetIndexingConfigurationResponse = typeof GetIndexingConfigurationResponseSchema.infer

export const GetJobDocumentResponseSchema = type({
  'document?': type(JobDocumentSchema).and(type('unknown').describe('The job document content.')),
})

export type GetJobDocumentResponse = typeof GetJobDocumentResponseSchema.infer

export const GetLoggingOptionsResponseSchema = type({
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The logging level.')),
}).describe('The output from the GetLoggingOptions operation.')

export type GetLoggingOptionsResponse = typeof GetLoggingOptionsResponseSchema.infer

export const OTAUpdateDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))

export type OTAUpdateDescription = typeof OTAUpdateDescriptionSchema.infer

export const TargetsSchema = type(type(TargetSchema).array()).and(type('unknown[] >= 1'))

export type Targets = typeof TargetsSchema.infer

export const ProtocolsSchema = type(type(ProtocolSchema).array()).and(type('1 <= unknown[] <= 2'))

export type Protocols = typeof ProtocolsSchema.infer

export const AwsJobExecutionsRolloutConfigSchema = type({
  'maximumPerMinute?': type(MaximumPerMinuteSchema).and(
    type('unknown').describe('The maximum number of OTA update job executions started per minute.'),
  ),
  'exponentialRate?': type(AwsJobExponentialRolloutRateSchema).and(
    type('unknown').describe(
      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
    ),
  ),
}).describe('Configuration for the rollout of OTA updates.')

export type AwsJobExecutionsRolloutConfig = typeof AwsJobExecutionsRolloutConfigSchema.infer

export const AwsJobPresignedUrlConfigSchema = type({
  'expiresInSec?': type(ExpiresInSecondsSchema).and(
    type('unknown').describe(
      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
    ),
  ),
}).describe(
  'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
)

export type AwsJobPresignedUrlConfig = typeof AwsJobPresignedUrlConfigSchema.infer

export const OTAUpdateFilesSchema = type(type(OTAUpdateFileSchema).array()).and(
  type('unknown[] >= 1'),
)

export type OTAUpdateFiles = typeof OTAUpdateFilesSchema.infer

export const CodeSchema = type('string')

export type Code = typeof CodeSchema.infer

export const OTAUpdateErrorMessageSchema = type('string')

export type OTAUpdateErrorMessage = typeof OTAUpdateErrorMessageSchema.infer

export const ErrorInfoSchema = type({
  'code?': type(CodeSchema).and(type('unknown').describe('The error code.')),
  'message?': type(OTAUpdateErrorMessageSchema).and(type('unknown').describe('The error message.')),
}).describe('Error information.')

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const AdditionalParameterMapSchema = type({ '[string]': ValueSchema })

export type AdditionalParameterMap = typeof AdditionalParameterMapSchema.infer

export const OTAUpdateInfoSchema = type({
  'otaUpdateId?': type(OTAUpdateIdSchema).and(type('unknown').describe('The OTA update ID.')),
  'otaUpdateArn?': type(OTAUpdateArnSchema).and(type('unknown').describe('The OTA update ARN.')),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the OTA update was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the OTA update was last updated.'),
  ),
  'description?': type(OTAUpdateDescriptionSchema).and(
    type('unknown').describe('A description of the OTA update.'),
  ),
  'targets?': type(TargetsSchema).and(type('unknown').describe('The targets of the OTA update.')),
  'protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
    ),
  ),
  'awsJobExecutionsRolloutConfig?': type(AwsJobExecutionsRolloutConfigSchema).and(
    type('unknown').describe('Configuration for the rollout of OTA updates.'),
  ),
  'awsJobPresignedUrlConfig?': type(AwsJobPresignedUrlConfigSchema).and(
    type('unknown').describe(
      'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
    ),
  ),
  'targetSelection?': type(TargetSelectionSchema).and(
    type('unknown').describe(
      'Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the OTA update (SNAPSHOT). If continuous, the OTA update may also be run on a thing when a change is detected in a target. For example, an OTA update will run on a thing when the thing is added to a target group, even after the OTA update was completed by all things originally in the group. ',
    ),
  ),
  'otaUpdateFiles?': type(OTAUpdateFilesSchema).and(
    type('unknown').describe('A list of files associated with the OTA update.'),
  ),
  'otaUpdateStatus?': type(OTAUpdateStatusSchema).and(
    type('unknown').describe('The status of the OTA update.'),
  ),
  'awsIotJobId?': type(AwsIotJobIdSchema).and(
    type('unknown').describe('The IoT job ID associated with the OTA update.'),
  ),
  'awsIotJobArn?': type(AwsIotJobArnSchema).and(
    type('unknown').describe('The IoT job ARN associated with the OTA update.'),
  ),
  'errorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe('Error information associated with the OTA update.'),
  ),
  'additionalParameters?': type(AdditionalParameterMapSchema).and(
    type('unknown').describe('A collection of name/value pairs'),
  ),
}).describe('Information about an OTA update.')

export type OTAUpdateInfo = typeof OTAUpdateInfoSchema.infer

export const GetOTAUpdateResponseSchema = type({
  'otaUpdateInfo?': type(OTAUpdateInfoSchema).and(type('unknown').describe('The OTA update info.')),
})

export type GetOTAUpdateResponse = typeof GetOTAUpdateResponseSchema.infer

export const PercentSchema = type('number >= 0 & number <= 100')

export type Percent = typeof PercentSchema.infer

export const PercentValueSchema = type('number')

export type PercentValue = typeof PercentValueSchema.infer

export const PercentPairSchema = type({
  'percent?': type(PercentSchema).and(type('unknown').describe('The percentile.')),
  'value?': type(PercentValueSchema).and(type('unknown').describe('The value of the percentile.')),
}).describe('Describes the percentile and percentile value.')

export type PercentPair = typeof PercentPairSchema.infer

export const PercentilesSchema = type(PercentPairSchema).array()

export type Percentiles = typeof PercentilesSchema.infer

export const GetPercentilesResponseSchema = type({
  'percentiles?': type(PercentilesSchema).and(
    type('unknown').describe('The percentile values of the aggregated fields.'),
  ),
})

export type GetPercentilesResponse = typeof GetPercentilesResponseSchema.infer

export const GetPolicyResponseSchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The JSON document that describes the policy.'),
  ),
  'defaultVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The default policy version ID.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the policy was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the policy was last modified.'),
  ),
  'generationId?': type(GenerationIdSchema).and(
    type('unknown').describe('The generation ID of the policy.'),
  ),
}).describe('The output from the GetPolicy operation.')

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const GetPolicyVersionResponseSchema = type({
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The JSON document that describes the policy.'),
  ),
  'policyVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The policy version ID.'),
  ),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe('Specifies whether the policy version is the default.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the policy was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the policy was last modified.'),
  ),
  'generationId?': type(GenerationIdSchema).and(
    type('unknown').describe('The generation ID of the policy version.'),
  ),
}).describe('The output from the GetPolicyVersion operation.')

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponseSchema.infer

export const RegistrationCodeSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))

export type RegistrationCode = typeof RegistrationCodeSchema.infer

export const GetRegistrationCodeResponseSchema = type({
  'registrationCode?': type(RegistrationCodeSchema).and(
    type('unknown').describe('The CA certificate registration code.'),
  ),
}).describe('The output from the GetRegistrationCode operation.')

export type GetRegistrationCodeResponse = typeof GetRegistrationCodeResponseSchema.infer

export const AverageSchema = type('number')

export type Average = typeof AverageSchema.infer

export const SumSchema = type('number')

export type Sum = typeof SumSchema.infer

export const MinimumSchema = type('number')

export type Minimum = typeof MinimumSchema.infer

export const MaximumSchema = type('number')

export type Maximum = typeof MaximumSchema.infer

export const SumOfSquaresSchema = type('number')

export type SumOfSquares = typeof SumOfSquaresSchema.infer

export const VarianceSchema = type('number')

export type Variance = typeof VarianceSchema.infer

export const StdDeviationSchema = type('number')

export type StdDeviation = typeof StdDeviationSchema.infer

export const StatisticsSchema = type({
  'count?': type(CountSchema).and(
    type('unknown').describe(
      'The count of things that match the query string criteria and contain a valid aggregation field value.',
    ),
  ),
  'average?': type(AverageSchema).and(
    type('unknown').describe('The average of the aggregated field values.'),
  ),
  'sum?': type(SumSchema).and(type('unknown').describe('The sum of the aggregated field values.')),
  'minimum?': type(MinimumSchema).and(
    type('unknown').describe('The minimum aggregated field value.'),
  ),
  'maximum?': type(MaximumSchema).and(
    type('unknown').describe('The maximum aggregated field value.'),
  ),
  'sumOfSquares?': type(SumOfSquaresSchema).and(
    type('unknown').describe('The sum of the squares of the aggregated field values.'),
  ),
  'variance?': type(VarianceSchema).and(
    type('unknown').describe('The variance of the aggregated field values.'),
  ),
  'stdDeviation?': type(StdDeviationSchema).and(
    type('unknown').describe('The standard deviation of the aggregated field values.'),
  ),
}).describe(
  'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
)

export type Statistics = typeof StatisticsSchema.infer

export const GetStatisticsResponseSchema = type({
  'statistics?': type(StatisticsSchema).and(
    type('unknown').describe(
      'The statistics returned by the Fleet Indexing service based on the query and aggregation field.',
    ),
  ),
})

export type GetStatisticsResponse = typeof GetStatisticsResponseSchema.infer

export const RuleArnSchema = type('string')

export type RuleArn = typeof RuleArnSchema.infer

export const RuleNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RuleName = typeof RuleNameSchema.infer

export const TopicRuleSchema = type({
  'ruleName?': type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'sql?': type(SQLSchema).and(
    type('unknown').describe(
      'The SQL statement used to query the topic. When using a SQL query with multiple lines, be sure to escape the newline characters.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the rule.'),
  ),
  'createdAt?': type(CreatedAtDateSchema).and(
    type('unknown').describe('The date and time the rule was created.'),
  ),
  'actions?': type(ActionListSchema).and(
    type('unknown').describe('The actions associated with the rule.'),
  ),
  'ruleDisabled?': type(IsDisabledSchema).and(
    type('unknown').describe('Specifies whether the rule is disabled.'),
  ),
  'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
    type('unknown').describe(
      'The version of the SQL rules engine to use when evaluating the rule.',
    ),
  ),
  'errorAction?': type(ActionSchema).and(
    type('unknown').describe('The action to perform when an error occurs.'),
  ),
}).describe('Describes a rule.')

export type TopicRule = typeof TopicRuleSchema.infer

export const GetTopicRuleResponseSchema = type({
  'ruleArn?': type(RuleArnSchema).and(type('unknown').describe('The rule ARN.')),
  'rule?': type(TopicRuleSchema).and(type('unknown').describe('The rule.')),
}).describe('The output from the GetTopicRule operation.')

export type GetTopicRuleResponse = typeof GetTopicRuleResponseSchema.infer

export const GetTopicRuleDestinationResponseSchema = type({
  'topicRuleDestination?': type(TopicRuleDestinationSchema).and(
    type('unknown').describe('The topic rule destination.'),
  ),
})

export type GetTopicRuleDestinationResponse = typeof GetTopicRuleDestinationResponseSchema.infer

export const DisableAllLogsSchema = type('boolean')

export type DisableAllLogs = typeof DisableAllLogsSchema.infer

export const GetV2LoggingOptionsResponseSchema = type({
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe('The IAM role ARN IoT uses to write to your CloudWatch logs.'),
  ),
  'defaultLogLevel?': type(LogLevelSchema).and(type('unknown').describe('The default log level.')),
  'disableAllLogs?': type(DisableAllLogsSchema).and(type('unknown').describe('Disables all logs.')),
})

export type GetV2LoggingOptionsResponse = typeof GetV2LoggingOptionsResponseSchema.infer

export const NotConfiguredExceptionSchema = type('unknown')

export type NotConfiguredException = typeof NotConfiguredExceptionSchema.infer

export const DeviceDefenderThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DeviceDefenderThingName = typeof DeviceDefenderThingNameSchema.infer

export const ViolationEventAdditionalInfoSchema = type({
  'confidenceLevel?': type(ConfidenceLevelSchema).and(
    type('unknown').describe(
      ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
    ),
  ),
}).describe(' The details of a violation event. ')

export type ViolationEventAdditionalInfo = typeof ViolationEventAdditionalInfoSchema.infer

export const VerificationStateSchema = type(
  "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
)

export type VerificationState = typeof VerificationStateSchema.infer

export const VerificationStateDescriptionSchema = type('string')
  .and(/[^\p{Cntrl}]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type VerificationStateDescription = typeof VerificationStateDescriptionSchema.infer

export const ActiveViolationSchema = type({
  'violationId?': type(ViolationIdSchema).and(
    type('unknown').describe('The ID of the active violation.'),
  ),
  'thingName?': type(DeviceDefenderThingNameSchema).and(
    type('unknown').describe('The name of the thing responsible for the active violation.'),
  ),
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The security profile with the behavior is in violation.'),
  ),
  'behavior?': type(BehaviorSchema).and(
    type('unknown').describe('The behavior that is being violated.'),
  ),
  'lastViolationValue?': type(MetricValueSchema).and(
    type('unknown').describe(
      'The value of the metric (the measurement) that caused the most recent violation.',
    ),
  ),
  'violationEventAdditionalInfo?': type(ViolationEventAdditionalInfoSchema).and(
    type('unknown').describe(' The details of a violation event. '),
  ),
  'verificationState?': type(VerificationStateSchema).and(
    type('unknown').describe('The verification state of the violation (detect alarm).'),
  ),
  'verificationStateDescription?': type(VerificationStateDescriptionSchema).and(
    type('unknown').describe('The description of the verification state of the violation.'),
  ),
  'lastViolationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the most recent violation occurred.'),
  ),
  'violationStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the violation started.'),
  ),
}).describe('Information about an active Device Defender security profile behavior violation.')

export type ActiveViolation = typeof ActiveViolationSchema.infer

export const ActiveViolationsSchema = type(ActiveViolationSchema).array()

export type ActiveViolations = typeof ActiveViolationsSchema.infer

export const ListActiveViolationsResponseSchema = type({
  'activeViolations?': type(ActiveViolationsSchema).and(
    type('unknown').describe('The list of active violations.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListActiveViolationsResponse = typeof ListActiveViolationsResponseSchema.infer

export const PolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
}).describe('Describes an IoT policy.')

export type Policy = typeof PolicySchema.infer

export const PoliciesSchema = type(PolicySchema).array()

export type Policies = typeof PoliciesSchema.infer

export const MarkerSchema = type('string')
  .and(/[A-Za-z0-9+\/]+={0,2}/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Marker = typeof MarkerSchema.infer

export const ListAttachedPoliciesResponseSchema = type({
  'policies?': type(PoliciesSchema).and(type('unknown').describe('The policies.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or ``null`` if there are no more results.',
    ),
  ),
})

export type ListAttachedPoliciesResponse = typeof ListAttachedPoliciesResponseSchema.infer

export const AuditFindingsSchema = type(AuditFindingSchema).array()

export type AuditFindings = typeof AuditFindingsSchema.infer

export const ListAuditFindingsResponseSchema = type({
  'findings?': type(AuditFindingsSchema).and(
    type('unknown').describe('The findings (results) of the audit.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListAuditFindingsResponse = typeof ListAuditFindingsResponseSchema.infer

export const AuditMitigationActionsExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'SKIPPED' | 'PENDING'",
)

export type AuditMitigationActionsExecutionStatus =
  typeof AuditMitigationActionsExecutionStatusSchema.infer

export const AuditMitigationActionExecutionMetadataSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the task that applies the mitigation action.',
    ),
  ),
  'findingId?': type(FindingIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the findings to which the task and associated mitigation action are applied.',
    ),
  ),
  'actionName?': type(MitigationActionNameSchema).and(
    type('unknown').describe(
      'The friendly name of the mitigation action being applied by the task.',
    ),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the mitigation action being applied by the task.',
    ),
  ),
  'status?': type(AuditMitigationActionsExecutionStatusSchema).and(
    type('unknown').describe('The current status of the task being executed.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the task was started.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the task was completed or canceled. Blank if the task is still running.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'If an error occurred, the code that indicates which type of error occurred.',
    ),
  ),
  'message?': type(ErrorMessageSchema).and(
    type('unknown').describe('If an error occurred, a message that describes the error.'),
  ),
}).describe(
  'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
)

export type AuditMitigationActionExecutionMetadata =
  typeof AuditMitigationActionExecutionMetadataSchema.infer

export const AuditMitigationActionExecutionMetadataListSchema = type(
  AuditMitigationActionExecutionMetadataSchema,
).array()

export type AuditMitigationActionExecutionMetadataList =
  typeof AuditMitigationActionExecutionMetadataListSchema.infer

export const ListAuditMitigationActionsExecutionsResponseSchema = type({
  'actionsExecutions?': type(AuditMitigationActionExecutionMetadataListSchema).and(
    type('unknown').describe(
      'A set of task execution results based on the input parameters. Details include the mitigation action applied, start time, and task status.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
})

export type ListAuditMitigationActionsExecutionsResponse =
  typeof ListAuditMitigationActionsExecutionsResponseSchema.infer

export const AuditMitigationActionsTaskMetadataSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe('The unique identifier for the task.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the audit mitigation actions task was started.'),
  ),
  'taskStatus?': type(AuditMitigationActionsTaskStatusSchema).and(
    type('unknown').describe('The current state of the audit mitigation actions task.'),
  ),
}).describe(
  'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
)

export type AuditMitigationActionsTaskMetadata =
  typeof AuditMitigationActionsTaskMetadataSchema.infer

export const AuditMitigationActionsTaskMetadataListSchema = type(
  AuditMitigationActionsTaskMetadataSchema,
).array()

export type AuditMitigationActionsTaskMetadataList =
  typeof AuditMitigationActionsTaskMetadataListSchema.infer

export const ListAuditMitigationActionsTasksResponseSchema = type({
  'tasks?': type(AuditMitigationActionsTaskMetadataListSchema).and(
    type('unknown').describe(
      'The collection of audit mitigation tasks that matched the filter criteria.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
})

export type ListAuditMitigationActionsTasksResponse =
  typeof ListAuditMitigationActionsTasksResponseSchema.infer

export const AuditSuppressionSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
    ),
  ),
  'suppressIndefinitely?': type(SuppressIndefinitelySchema).and(
    type('unknown').describe(' Indicates whether a suppression should exist indefinitely or not. '),
  ),
  'description?': type(AuditDescriptionSchema).and(
    type('unknown').describe(' The description of the audit suppression. '),
  ),
}).describe(' Filters out specific findings of a Device Defender audit. ')

export type AuditSuppression = typeof AuditSuppressionSchema.infer

export const AuditSuppressionListSchema = type(AuditSuppressionSchema).array()

export type AuditSuppressionList = typeof AuditSuppressionListSchema.infer

export const ListAuditSuppressionsResponseSchema = type({
  'suppressions?': type(AuditSuppressionListSchema).and(
    type('unknown').describe(' List of audit suppressions. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
    ),
  ),
})

export type ListAuditSuppressionsResponse = typeof ListAuditSuppressionsResponseSchema.infer

export const AuditTaskMetadataSchema = type({
  'taskId?': type(AuditTaskIdSchema).and(type('unknown').describe('The ID of this audit.')),
  'taskStatus?': type(AuditTaskStatusSchema).and(
    type('unknown').describe(
      'The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
    ),
  ),
  'taskType?': type(AuditTaskTypeSchema).and(
    type('unknown').describe(
      'The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
    ),
  ),
}).describe('The audits that were performed.')

export type AuditTaskMetadata = typeof AuditTaskMetadataSchema.infer

export const AuditTaskMetadataListSchema = type(AuditTaskMetadataSchema).array()

export type AuditTaskMetadataList = typeof AuditTaskMetadataListSchema.infer

export const ListAuditTasksResponseSchema = type({
  'tasks?': type(AuditTaskMetadataListSchema).and(
    type('unknown').describe('The audits that were performed during the specified time period.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListAuditTasksResponse = typeof ListAuditTasksResponseSchema.infer

export const AuthorizerSummarySchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
}).describe('The authorizer summary.')

export type AuthorizerSummary = typeof AuthorizerSummarySchema.infer

export const AuthorizersSchema = type(AuthorizerSummarySchema).array()

export type Authorizers = typeof AuthorizersSchema.infer

export const ListAuthorizersResponseSchema = type({
  'authorizers?': type(AuthorizersSchema).and(type('unknown').describe('The authorizers.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
})

export type ListAuthorizersResponse = typeof ListAuthorizersResponseSchema.infer

export const BillingGroupNameAndArnListSchema = type(GroupNameAndArnSchema).array()

export type BillingGroupNameAndArnList = typeof BillingGroupNameAndArnListSchema.infer

export const ListBillingGroupsResponseSchema = type({
  'billingGroups?': type(BillingGroupNameAndArnListSchema).and(
    type('unknown').describe('The list of billing groups.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListBillingGroupsResponse = typeof ListBillingGroupsResponseSchema.infer

export const CACertificateSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the CA certificate.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The ID of the CA certificate.'),
  ),
  'status?': type(CACertificateStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the CA certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
    ),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the CA certificate was created.'),
  ),
}).describe('A CA certificate.')

export type CACertificate = typeof CACertificateSchema.infer

export const CACertificatesSchema = type(CACertificateSchema).array()

export type CACertificates = typeof CACertificatesSchema.infer

export const ListCACertificatesResponseSchema = type({
  'certificates?': type(CACertificatesSchema).and(
    type('unknown').describe('The CA certificates registered in your Amazon Web Services account.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('The current position within the list of CA certificates.'),
  ),
}).describe('The output from the ListCACertificates operation.')

export type ListCACertificatesResponse = typeof ListCACertificatesResponseSchema.infer

export const CertificateSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the certificate.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.)',
    ),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
    ),
  ),
  'certificateMode?': type(CertificateModeSchema).and(
    type('unknown').describe(
      "<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren't required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p>",
    ),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time the certificate was created.'),
  ),
}).describe('Information about a certificate.')

export type Certificate = typeof CertificateSchema.infer

export const CertificatesSchema = type(CertificateSchema).array()

export type Certificates = typeof CertificatesSchema.infer

export const ListCertificatesResponseSchema = type({
  'certificates?': type(CertificatesSchema).and(
    type('unknown').describe('The descriptions of the certificates.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
}).describe('The output of the ListCertificates operation.')

export type ListCertificatesResponse = typeof ListCertificatesResponseSchema.infer

export const ListCertificatesByCAResponseSchema = type({
  'certificates?': type(CertificatesSchema).and(
    type('unknown').describe('The device certificates signed by the specified CA certificate.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
}).describe('The output of the ListCertificatesByCA operation.')

export type ListCertificatesByCAResponse = typeof ListCertificatesByCAResponseSchema.infer

export const MetricNamesSchema = type(MetricNameSchema).array()

export type MetricNames = typeof MetricNamesSchema.infer

export const ListCustomMetricsResponseSchema = type({
  'metricNames?': type(MetricNamesSchema).and(
    type('unknown').describe(' The name of the custom metric. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
    ),
  ),
})

export type ListCustomMetricsResponse = typeof ListCustomMetricsResponseSchema.infer

export const DetectMitigationActionExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCESSFUL' | 'FAILED' | 'SKIPPED'",
)

export type DetectMitigationActionExecutionStatus =
  typeof DetectMitigationActionExecutionStatusSchema.infer

export const DetectMitigationActionExecutionErrorCodeSchema = type('string')

export type DetectMitigationActionExecutionErrorCode =
  typeof DetectMitigationActionExecutionErrorCodeSchema.infer

export const DetectMitigationActionExecutionSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(' The unique identifier of the task. '),
  ),
  'violationId?': type(ViolationIdSchema).and(
    type('unknown').describe(' The unique identifier of the violation. '),
  ),
  'actionName?': type(MitigationActionNameSchema).and(
    type('unknown').describe(' The friendly name that uniquely identifies the mitigation action. '),
  ),
  'thingName?': type(DeviceDefenderThingNameSchema).and(
    type('unknown').describe(' The name of the thing. '),
  ),
  'executionStartDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date a mitigation action was started. '),
  ),
  'executionEndDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date a mitigation action ended. '),
  ),
  'status?': type(DetectMitigationActionExecutionStatusSchema).and(
    type('unknown').describe(' The status of a mitigation action. '),
  ),
  'errorCode?': type(DetectMitigationActionExecutionErrorCodeSchema).and(
    type('unknown').describe(' The error code of a mitigation action. '),
  ),
  'message?': type(ErrorMessageSchema).and(
    type('unknown').describe(' The message of a mitigation action. '),
  ),
}).describe(' Describes which mitigation actions should be executed. ')

export type DetectMitigationActionExecution = typeof DetectMitigationActionExecutionSchema.infer

export const DetectMitigationActionExecutionListSchema = type(
  DetectMitigationActionExecutionSchema,
).array()

export type DetectMitigationActionExecutionList =
  typeof DetectMitigationActionExecutionListSchema.infer

export const ListDetectMitigationActionsExecutionsResponseSchema = type({
  'actionsExecutions?': type(DetectMitigationActionExecutionListSchema).and(
    type('unknown').describe(' List of actions executions. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
    ),
  ),
})

export type ListDetectMitigationActionsExecutionsResponse =
  typeof ListDetectMitigationActionsExecutionsResponseSchema.infer

export const DetectMitigationActionsTaskSummaryListSchema = type(
  DetectMitigationActionsTaskSummarySchema,
).array()

export type DetectMitigationActionsTaskSummaryList =
  typeof DetectMitigationActionsTaskSummaryListSchema.infer

export const ListDetectMitigationActionsTasksResponseSchema = type({
  'tasks?': type(DetectMitigationActionsTaskSummaryListSchema).and(
    type('unknown').describe(
      ' The collection of ML Detect mitigation tasks that matched the filter criteria. ',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
    ),
  ),
})

export type ListDetectMitigationActionsTasksResponse =
  typeof ListDetectMitigationActionsTasksResponseSchema.infer

export const DimensionNamesSchema = type(DimensionNameSchema).array()

export type DimensionNames = typeof DimensionNamesSchema.infer

export const ListDimensionsResponseSchema = type({
  'dimensionNames?': type(DimensionNamesSchema).and(
    type('unknown').describe(
      'A list of the names of the defined dimensions. Use <code>DescribeDimension</code> to get details for a dimension.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListDimensionsResponse = typeof ListDimensionsResponseSchema.infer

export const DomainConfigurationSummarySchema = type({
  'domainConfigurationName?': type(ReservedDomainConfigurationNameSchema).and(
    type('unknown').describe(
      'The name of the domain configuration. This value must be unique to a region.',
    ),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration.'),
  ),
  'serviceType?': type(ServiceTypeSchema).and(
    type('unknown').describe('The type of service delivered by the endpoint.'),
  ),
}).describe(
  '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
)

export type DomainConfigurationSummary = typeof DomainConfigurationSummarySchema.infer

export const DomainConfigurationsSchema = type(DomainConfigurationSummarySchema).array()

export type DomainConfigurations = typeof DomainConfigurationsSchema.infer

export const ListDomainConfigurationsResponseSchema = type({
  'domainConfigurations?': type(DomainConfigurationsSchema).and(
    type('unknown').describe(
      "A list of objects that contain summary information about the user's domain configurations.",
    ),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
})

export type ListDomainConfigurationsResponse = typeof ListDomainConfigurationsResponseSchema.infer

export const FleetMetricNameAndArnSchema = type({
  'metricName?': type(FleetMetricNameSchema).and(
    type('unknown').describe('The fleet metric name.'),
  ),
  'metricArn?': type(FleetMetricArnSchema).and(type('unknown').describe('The fleet metric ARN.')),
}).describe('The name and ARN of a fleet metric.')

export type FleetMetricNameAndArn = typeof FleetMetricNameAndArnSchema.infer

export const FleetMetricNameAndArnListSchema = type(FleetMetricNameAndArnSchema).array()

export type FleetMetricNameAndArnList = typeof FleetMetricNameAndArnListSchema.infer

export const ListFleetMetricsResponseSchema = type({
  'fleetMetrics?': type(FleetMetricNameAndArnListSchema).and(
    type('unknown').describe('The list of fleet metrics objects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Will not be returned if the operation has returned all results.',
    ),
  ),
})

export type ListFleetMetricsResponse = typeof ListFleetMetricsResponseSchema.infer

export const IndexNamesListSchema = type(IndexNameSchema).array()

export type IndexNamesList = typeof IndexNamesListSchema.infer

export const ListIndicesResponseSchema = type({
  'indexNames?': type(IndexNamesListSchema).and(type('unknown').describe('The index names.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListIndicesResponse = typeof ListIndicesResponseSchema.infer

export const RetryAttemptSchema = type('number.integer')

export type RetryAttempt = typeof RetryAttemptSchema.infer

export const JobExecutionSummarySchema = type({
  'status?': type(JobExecutionStatusSchema).and(
    type('unknown').describe('The status of the job execution.'),
  ),
  'queuedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution was queued.',
    ),
  ),
  'startedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution started.',
    ),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job execution was last updated.',
    ),
  ),
  'executionNumber?': type(ExecutionNumberSchema).and(
    type('unknown').describe(
      'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used later in commands which return or update job execution information.',
    ),
  ),
  'retryAttempt?': type(RetryAttemptSchema).and(
    type('unknown').describe(
      'The number that indicates how many retry attempts have been completed for this job on this device.',
    ),
  ),
}).describe('The job execution summary.')

export type JobExecutionSummary = typeof JobExecutionSummarySchema.infer

export const JobExecutionSummaryForJobSchema = type({
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing on which the job execution is running.'),
  ),
  'jobExecutionSummary?': type(JobExecutionSummarySchema).and(
    type('unknown').describe('Contains a subset of information about a job execution.'),
  ),
}).describe('Contains a summary of information about job executions for a specific job.')

export type JobExecutionSummaryForJob = typeof JobExecutionSummaryForJobSchema.infer

export const JobExecutionSummaryForJobListSchema = type(JobExecutionSummaryForJobSchema).array()

export type JobExecutionSummaryForJobList = typeof JobExecutionSummaryForJobListSchema.infer

export const ListJobExecutionsForJobResponseSchema = type({
  'executionSummaries?': type(JobExecutionSummaryForJobListSchema).and(
    type('unknown').describe('A list of job execution summaries.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListJobExecutionsForJobResponse = typeof ListJobExecutionsForJobResponseSchema.infer

export const JobExecutionSummaryForThingSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'jobExecutionSummary?': type(JobExecutionSummarySchema).and(
    type('unknown').describe('Contains a subset of information about a job execution.'),
  ),
}).describe('The job execution summary for a thing.')

export type JobExecutionSummaryForThing = typeof JobExecutionSummaryForThingSchema.infer

export const JobExecutionSummaryForThingListSchema = type(JobExecutionSummaryForThingSchema).array()

export type JobExecutionSummaryForThingList = typeof JobExecutionSummaryForThingListSchema.infer

export const ListJobExecutionsForThingResponseSchema = type({
  'executionSummaries?': type(JobExecutionSummaryForThingListSchema).and(
    type('unknown').describe('A list of job execution summaries.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListJobExecutionsForThingResponse = typeof ListJobExecutionsForThingResponseSchema.infer

export const JobTemplateSummarySchema = type({
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template.'),
  ),
  'jobTemplateId?': type(JobTemplateIdSchema).and(
    type('unknown').describe('The unique identifier of the job template.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A description of the job template.'),
  ),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job template was created.',
    ),
  ),
}).describe('An object that contains information about the job template.')

export type JobTemplateSummary = typeof JobTemplateSummarySchema.infer

export const JobTemplateSummaryListSchema = type(JobTemplateSummarySchema).array()

export type JobTemplateSummaryList = typeof JobTemplateSummaryListSchema.infer

export const ListJobTemplatesResponseSchema = type({
  'jobTemplates?': type(JobTemplateSummaryListSchema).and(
    type('unknown').describe('A list of objects that contain information about the job templates.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListJobTemplatesResponse = typeof ListJobTemplatesResponseSchema.infer

export const JobSummarySchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('The job ARN.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'thingGroupId?': type(ThingGroupIdSchema).and(
    type('unknown').describe('The ID of the thing group.'),
  ),
  'targetSelection?': type(TargetSelectionSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
    ),
  ),
  'status?': type(JobStatusSchema).and(type('unknown').describe('The job summary status.')),
  'createdAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time, in seconds since the epoch, when the job was created.'),
  ),
  'lastUpdatedAt?': type(DateTypeSchema).and(
    type('unknown').describe(
      'The time, in seconds since the epoch, when the job was last updated.',
    ),
  ),
  'completedAt?': type(DateTypeSchema).and(
    type('unknown').describe('The time, in seconds since the epoch, when the job completed.'),
  ),
  'isConcurrent?': type(BooleanWrapperObjectSchema).and(
    type('unknown').describe(
      'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
    ),
  ),
}).describe('The job summary.')

export type JobSummary = typeof JobSummarySchema.infer

export const JobSummaryListSchema = type(JobSummarySchema).array()

export type JobSummaryList = typeof JobSummaryListSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSummaryListSchema).and(type('unknown').describe('A list of jobs.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const ManagedJobTemplateSummarySchema = type({
  'templateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for a managed template.'),
  ),
  'templateName?': type(ManagedJobTemplateNameSchema).and(
    type('unknown').describe('The unique Name for a managed template.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('The description for a managed template.'),
  ),
  'environments?': type(EnvironmentsSchema).and(
    type('unknown').describe(
      'A list of environments that are supported with the managed job template.',
    ),
  ),
  'templateVersion?': type(ManagedTemplateVersionSchema).and(
    type('unknown').describe('The version for a managed template.'),
  ),
}).describe('An object that contains information about the managed template.')

export type ManagedJobTemplateSummary = typeof ManagedJobTemplateSummarySchema.infer

export const ManagedJobTemplatesSummaryListSchema = type(ManagedJobTemplateSummarySchema).array()

export type ManagedJobTemplatesSummaryList = typeof ManagedJobTemplatesSummaryListSchema.infer

export const ListManagedJobTemplatesResponseSchema = type({
  'managedJobTemplates?': type(ManagedJobTemplatesSummaryListSchema).and(
    type('unknown').describe('A list of managed job templates that are returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
})

export type ListManagedJobTemplatesResponse = typeof ListManagedJobTemplatesResponseSchema.infer

export const MetricDatumSchema = type({
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time the metric value was reported.'),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value reported for the metric.'),
  ),
}).describe('A metric.')

export type MetricDatum = typeof MetricDatumSchema.infer

export const MetricDatumListSchema = type(MetricDatumSchema).array()

export type MetricDatumList = typeof MetricDatumListSchema.infer

export const ListMetricValuesResponseSchema = type({
  'metricDatumList?': type(MetricDatumListSchema).and(
    type('unknown').describe(
      'The data the thing reports for the metric during the specified time period.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListMetricValuesResponse = typeof ListMetricValuesResponseSchema.infer

export const MitigationActionIdentifierSchema = type({
  'actionName?': type(MitigationActionNameSchema).and(
    type('unknown').describe('The friendly name of the mitigation action.'),
  ),
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The IAM role ARN used to apply this mitigation action.'),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when this mitigation action was created.'),
  ),
}).describe(
  'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
)

export type MitigationActionIdentifier = typeof MitigationActionIdentifierSchema.infer

export const MitigationActionIdentifierListSchema = type(MitigationActionIdentifierSchema).array()

export type MitigationActionIdentifierList = typeof MitigationActionIdentifierListSchema.infer

export const ListMitigationActionsResponseSchema = type({
  'actionIdentifiers?': type(MitigationActionIdentifierListSchema).and(
    type('unknown').describe('A set of actions that matched the specified filter criteria.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
})

export type ListMitigationActionsResponse = typeof ListMitigationActionsResponseSchema.infer

export const OTAUpdateSummarySchema = type({
  'otaUpdateId?': type(OTAUpdateIdSchema).and(type('unknown').describe('The OTA update ID.')),
  'otaUpdateArn?': type(OTAUpdateArnSchema).and(type('unknown').describe('The OTA update ARN.')),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the OTA update was created.'),
  ),
}).describe('An OTA update summary.')

export type OTAUpdateSummary = typeof OTAUpdateSummarySchema.infer

export const OTAUpdatesSummarySchema = type(OTAUpdateSummarySchema).array()

export type OTAUpdatesSummary = typeof OTAUpdatesSummarySchema.infer

export const ListOTAUpdatesResponseSchema = type({
  'otaUpdates?': type(OTAUpdatesSummarySchema).and(
    type('unknown').describe('A list of OTA update jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to use to get the next set of results.'),
  ),
})

export type ListOTAUpdatesResponse = typeof ListOTAUpdatesResponseSchema.infer

export const OutgoingCertificateSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(type('unknown').describe('The certificate ID.')),
  'transferredTo?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account to which the transfer was made.'),
  ),
  'transferDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date the transfer was initiated.'),
  ),
  'transferMessage?': type(MessageSchema).and(type('unknown').describe('The transfer message.')),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The certificate creation date.'),
  ),
}).describe('A certificate that has been transferred but not yet accepted.')

export type OutgoingCertificate = typeof OutgoingCertificateSchema.infer

export const OutgoingCertificatesSchema = type(OutgoingCertificateSchema).array()

export type OutgoingCertificates = typeof OutgoingCertificatesSchema.infer

export const ListOutgoingCertificatesResponseSchema = type({
  'outgoingCertificates?': type(OutgoingCertificatesSchema).and(
    type('unknown').describe('The certificates that are being transferred but not yet accepted.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
}).describe('The output from the ListOutgoingCertificates operation.')

export type ListOutgoingCertificatesResponse = typeof ListOutgoingCertificatesResponseSchema.infer

export const ListPoliciesResponseSchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe('The descriptions of the policies.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
}).describe('The output from the ListPolicies operation.')

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const PrincipalArnSchema = type('string')

export type PrincipalArn = typeof PrincipalArnSchema.infer

export const PrincipalsSchema = type(PrincipalArnSchema).array()

export type Principals = typeof PrincipalsSchema.infer

export const ListPolicyPrincipalsResponseSchema = type({
  'principals?': type(PrincipalsSchema).and(
    type('unknown').describe('The descriptions of the principals.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
}).describe('The output from the ListPolicyPrincipals operation.')

export type ListPolicyPrincipalsResponse = typeof ListPolicyPrincipalsResponseSchema.infer

export const PolicyVersionSchema = type({
  'versionId?': type(PolicyVersionIdSchema).and(type('unknown').describe('The policy version ID.')),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe('Specifies whether the policy version is the default.'),
  ),
  'createDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time the policy was created.'),
  ),
}).describe('Describes a policy version.')

export type PolicyVersion = typeof PolicyVersionSchema.infer

export const PolicyVersionsSchema = type(PolicyVersionSchema).array()

export type PolicyVersions = typeof PolicyVersionsSchema.infer

export const ListPolicyVersionsResponseSchema = type({
  'policyVersions?': type(PolicyVersionsSchema).and(
    type('unknown').describe('The policy versions.'),
  ),
}).describe('The output from the ListPolicyVersions operation.')

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponseSchema.infer

export const ListPrincipalPoliciesResponseSchema = type({
  'policies?': type(PoliciesSchema).and(type('unknown').describe('The policies.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
}).describe('The output from the ListPrincipalPolicies operation.')

export type ListPrincipalPoliciesResponse = typeof ListPrincipalPoliciesResponseSchema.infer

export const ThingNameListSchema = type(ThingNameSchema).array()

export type ThingNameList = typeof ThingNameListSchema.infer

export const ListPrincipalThingsResponseSchema = type({
  'things?': type(ThingNameListSchema).and(type('unknown').describe('The things.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
}).describe('The output from the ListPrincipalThings operation.')

export type ListPrincipalThingsResponse = typeof ListPrincipalThingsResponseSchema.infer

export const ProvisioningTemplateVersionSummarySchema = type({
  'versionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The ID of the fleet provisioning template version.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template version was created'),
  ),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe(
      'True if the provisioning template version is the default version, otherwise false.',
    ),
  ),
}).describe('A summary of information about a fleet provision template version.')

export type ProvisioningTemplateVersionSummary =
  typeof ProvisioningTemplateVersionSummarySchema.infer

export const ProvisioningTemplateVersionListingSchema = type(
  ProvisioningTemplateVersionSummarySchema,
).array()

export type ProvisioningTemplateVersionListing =
  typeof ProvisioningTemplateVersionListingSchema.infer

export const ListProvisioningTemplateVersionsResponseSchema = type({
  'versions?': type(ProvisioningTemplateVersionListingSchema).and(
    type('unknown').describe('The list of provisioning template versions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to retrieve the next set of results.'),
  ),
})

export type ListProvisioningTemplateVersionsResponse =
  typeof ListProvisioningTemplateVersionsResponseSchema.infer

export const ProvisioningTemplateSummarySchema = type({
  'templateArn?': type(TemplateArnSchema).and(
    type('unknown').describe('The ARN of the provisioning template.'),
  ),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
  'description?': type(TemplateDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning template.'),
  ),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template summary was created.'),
  ),
  'lastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the provisioning template summary was last modified.'),
  ),
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True if the fleet provision template is enabled, otherwise false.'),
  ),
  'type?': type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
    ),
  ),
}).describe('A summary of information about a provisioning template.')

export type ProvisioningTemplateSummary = typeof ProvisioningTemplateSummarySchema.infer

export const ProvisioningTemplateListingSchema = type(ProvisioningTemplateSummarySchema).array()

export type ProvisioningTemplateListing = typeof ProvisioningTemplateListingSchema.infer

export const ListProvisioningTemplatesResponseSchema = type({
  'templates?': type(ProvisioningTemplateListingSchema).and(
    type('unknown').describe('A list of provisioning templates'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to retrieve the next set of results.'),
  ),
})

export type ListProvisioningTemplatesResponse = typeof ListProvisioningTemplatesResponseSchema.infer

export const ListRelatedResourcesForAuditFindingResponseSchema = type({
  'relatedResources?': type(RelatedResourcesSchema).and(
    type('unknown').describe('The related resources.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> for the first API call.',
    ),
  ),
})

export type ListRelatedResourcesForAuditFindingResponse =
  typeof ListRelatedResourcesForAuditFindingResponseSchema.infer

export const RoleAliasesSchema = type(RoleAliasSchema).array()

export type RoleAliases = typeof RoleAliasesSchema.infer

export const ListRoleAliasesResponseSchema = type({
  'roleAliases?': type(RoleAliasesSchema).and(type('unknown').describe('The role aliases.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
})

export type ListRoleAliasesResponse = typeof ListRoleAliasesResponseSchema.infer

export const ScheduledAuditMetadataSchema = type({
  'scheduledAuditName?': type(ScheduledAuditNameSchema).and(
    type('unknown').describe('The name of the scheduled audit.'),
  ),
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
  'frequency?': type(AuditFrequencySchema).and(
    type('unknown').describe('How often the scheduled audit occurs.'),
  ),
  'dayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month on which the scheduled audit is run (if the <code>frequency</code> is "MONTHLY"). If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
    ),
  ),
  'dayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week on which the scheduled audit is run (if the <code>frequency</code> is "WEEKLY" or "BIWEEKLY").',
    ),
  ),
}).describe('Information about the scheduled audit.')

export type ScheduledAuditMetadata = typeof ScheduledAuditMetadataSchema.infer

export const ScheduledAuditMetadataListSchema = type(ScheduledAuditMetadataSchema).array()

export type ScheduledAuditMetadataList = typeof ScheduledAuditMetadataListSchema.infer

export const ListScheduledAuditsResponseSchema = type({
  'scheduledAudits?': type(ScheduledAuditMetadataListSchema).and(
    type('unknown').describe('The list of scheduled audits.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListScheduledAuditsResponse = typeof ListScheduledAuditsResponseSchema.infer

export const SecurityProfileIdentifierSchema = type({
  name: type(SecurityProfileNameSchema).and(
    type('unknown').describe("The name you've given to the security profile."),
  ),
  arn: type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
}).describe('Identifying information for a Device Defender security profile.')

export type SecurityProfileIdentifier = typeof SecurityProfileIdentifierSchema.infer

export const SecurityProfileIdentifiersSchema = type(SecurityProfileIdentifierSchema).array()

export type SecurityProfileIdentifiers = typeof SecurityProfileIdentifiersSchema.infer

export const ListSecurityProfilesResponseSchema = type({
  'securityProfileIdentifiers?': type(SecurityProfileIdentifiersSchema).and(
    type('unknown').describe('A list of security profile identifiers (names and ARNs).'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListSecurityProfilesResponse = typeof ListSecurityProfilesResponseSchema.infer

export const SecurityProfileTargetArnSchema = type('string')

export type SecurityProfileTargetArn = typeof SecurityProfileTargetArnSchema.infer

export const SecurityProfileTargetSchema = type({
  arn: type(SecurityProfileTargetArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
}).describe('A target to which an alert is sent when a security profile behavior is violated.')

export type SecurityProfileTarget = typeof SecurityProfileTargetSchema.infer

export const SecurityProfileTargetMappingSchema = type({
  'securityProfileIdentifier?': type(SecurityProfileIdentifierSchema).and(
    type('unknown').describe('Information that identifies the security profile.'),
  ),
  'target?': type(SecurityProfileTargetSchema).and(
    type('unknown').describe(
      'Information about the target (thing group) associated with the security profile.',
    ),
  ),
}).describe('Information about a security profile and the target associated with it.')

export type SecurityProfileTargetMapping = typeof SecurityProfileTargetMappingSchema.infer

export const SecurityProfileTargetMappingsSchema = type(SecurityProfileTargetMappingSchema).array()

export type SecurityProfileTargetMappings = typeof SecurityProfileTargetMappingsSchema.infer

export const ListSecurityProfilesForTargetResponseSchema = type({
  'securityProfileTargetMappings?': type(SecurityProfileTargetMappingsSchema).and(
    type('unknown').describe('A list of security profiles and their associated targets.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListSecurityProfilesForTargetResponse =
  typeof ListSecurityProfilesForTargetResponseSchema.infer

export const StreamSummarySchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'streamVersion?': type(StreamVersionSchema).and(type('unknown').describe('The stream version.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
}).describe('A summary of a stream.')

export type StreamSummary = typeof StreamSummarySchema.infer

export const StreamsSummarySchema = type(StreamSummarySchema).array()

export type StreamsSummary = typeof StreamsSummarySchema.infer

export const ListStreamsResponseSchema = type({
  'streams?': type(StreamsSummarySchema).and(type('unknown').describe('A list of streams.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token used to get the next set of results.'),
  ),
})

export type ListStreamsResponse = typeof ListStreamsResponseSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags assigned to the resource.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PolicyTargetSchema = type('string')

export type PolicyTarget = typeof PolicyTargetSchema.infer

export const PolicyTargetsSchema = type(PolicyTargetSchema).array()

export type PolicyTargets = typeof PolicyTargetsSchema.infer

export const ListTargetsForPolicyResponseSchema = type({
  'targets?': type(PolicyTargetsSchema).and(type('unknown').describe('The policy targets.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
})

export type ListTargetsForPolicyResponse = typeof ListTargetsForPolicyResponseSchema.infer

export const SecurityProfileTargetsSchema = type(SecurityProfileTargetSchema).array()

export type SecurityProfileTargets = typeof SecurityProfileTargetsSchema.infer

export const ListTargetsForSecurityProfileResponseSchema = type({
  'securityProfileTargets?': type(SecurityProfileTargetsSchema).and(
    type('unknown').describe('The thing groups to which the security profile is attached.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListTargetsForSecurityProfileResponse =
  typeof ListTargetsForSecurityProfileResponseSchema.infer

export const ListThingGroupsResponseSchema = type({
  'thingGroups?': type(ThingGroupNameAndArnListSchema).and(
    type('unknown').describe('The thing groups.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
})

export type ListThingGroupsResponse = typeof ListThingGroupsResponseSchema.infer

export const ListThingGroupsForThingResponseSchema = type({
  'thingGroups?': type(ThingGroupNameAndArnListSchema).and(
    type('unknown').describe('The thing groups.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListThingGroupsForThingResponse = typeof ListThingGroupsForThingResponseSchema.infer

export const ListThingPrincipalsResponseSchema = type({
  'principals?': type(PrincipalsSchema).and(
    type('unknown').describe('The principals associated with the thing.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
}).describe('The output from the ListThingPrincipals operation.')

export type ListThingPrincipalsResponse = typeof ListThingPrincipalsResponseSchema.infer

export const S3FileUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
)

export type S3FileUrl = typeof S3FileUrlSchema.infer

export const S3FileUrlListSchema = type(S3FileUrlSchema).array()

export type S3FileUrlList = typeof S3FileUrlListSchema.infer

export const ReportTypeSchema = type("'ERRORS' | 'RESULTS'")

export type ReportType = typeof ReportTypeSchema.infer

export const ListThingRegistrationTaskReportsResponseSchema = type({
  'resourceLinks?': type(S3FileUrlListSchema).and(
    type('unknown').describe('Links to the task resources.'),
  ),
  'reportType?': type(ReportTypeSchema).and(type('unknown').describe('The type of task report.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListThingRegistrationTaskReportsResponse =
  typeof ListThingRegistrationTaskReportsResponseSchema.infer

export const TaskIdListSchema = type(TaskIdSchema).array()

export type TaskIdList = typeof TaskIdListSchema.infer

export const ListThingRegistrationTasksResponseSchema = type({
  'taskIds?': type(TaskIdListSchema).and(
    type('unknown').describe('A list of bulk thing provisioning task IDs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListThingRegistrationTasksResponse =
  typeof ListThingRegistrationTasksResponseSchema.infer

export const ThingTypeDefinitionSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type.'),
  ),
  'thingTypeArn?': type(ThingTypeArnSchema).and(type('unknown').describe('The thing type ARN.')),
  'thingTypeProperties?': type(ThingTypePropertiesSchema).and(
    type('unknown').describe('The ThingTypeProperties for the thing type.'),
  ),
  'thingTypeMetadata?': type(ThingTypeMetadataSchema).and(
    type('unknown').describe(
      'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
    ),
  ),
}).describe('The definition of the thing type, including thing type name and description.')

export type ThingTypeDefinition = typeof ThingTypeDefinitionSchema.infer

export const ThingTypeListSchema = type(ThingTypeDefinitionSchema).array()

export type ThingTypeList = typeof ThingTypeListSchema.infer

export const ListThingTypesResponseSchema = type({
  'thingTypes?': type(ThingTypeListSchema).and(type('unknown').describe('The thing types.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
}).describe('The output for the ListThingTypes operation.')

export type ListThingTypesResponse = typeof ListThingTypesResponseSchema.infer

export const ThingAttributeSchema = type({
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The name of the thing.')),
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe(
      'The name of the thing type, if the thing has been associated with a type.',
    ),
  ),
  'thingArn?': type(ThingArnSchema).and(type('unknown').describe('The thing ARN.')),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe('A list of thing attributes which are name-value pairs.'),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the thing record in the registry.'),
  ),
}).describe(
  'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
)

export type ThingAttribute = typeof ThingAttributeSchema.infer

export const ThingAttributeListSchema = type(ThingAttributeSchema).array()

export type ThingAttributeList = typeof ThingAttributeListSchema.infer

export const ListThingsResponseSchema = type({
  'things?': type(ThingAttributeListSchema).and(type('unknown').describe('The things.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
}).describe('The output from the ListThings operation.')

export type ListThingsResponse = typeof ListThingsResponseSchema.infer

export const ListThingsInBillingGroupResponseSchema = type({
  'things?': type(ThingNameListSchema).and(
    type('unknown').describe('A list of things in the billing group.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
})

export type ListThingsInBillingGroupResponse = typeof ListThingsInBillingGroupResponseSchema.infer

export const ListThingsInThingGroupResponseSchema = type({
  'things?': type(ThingNameListSchema).and(
    type('unknown').describe('The things in the specified thing group.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListThingsInThingGroupResponse = typeof ListThingsInThingGroupResponseSchema.infer

export const HttpUrlDestinationSummarySchema = type({
  'confirmationUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL used to confirm ownership of or access to the HTTP topic rule destination URL.',
    ),
  ),
}).describe('Information about an HTTP URL destination.')

export type HttpUrlDestinationSummary = typeof HttpUrlDestinationSummarySchema.infer

export const VpcDestinationSummarySchema = type({
  'subnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe('The subnet IDs of the VPC destination.'),
  ),
  'securityGroups?': type(SecurityGroupListSchema).and(
    type('unknown').describe('The security groups of the VPC destination.'),
  ),
  'vpcId?': type(VpcIdSchema).and(type('unknown').describe('The ID of the VPC.')),
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe(
      'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
    ),
  ),
}).describe('The summary of a virtual private cloud (VPC) destination.')

export type VpcDestinationSummary = typeof VpcDestinationSummarySchema.infer

export const TopicRuleDestinationSummarySchema = type({
  'arn?': type(AwsArnSchema).and(type('unknown').describe('The topic rule destination ARN.')),
  'status?': type(TopicRuleDestinationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
    ),
  ),
  'createdAt?': type(CreatedAtDateSchema).and(
    type('unknown').describe('The date and time when the topic rule destination was created.'),
  ),
  'lastUpdatedAt?': type(LastUpdatedAtDateSchema).and(
    type('unknown').describe('The date and time when the topic rule destination was last updated.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason the topic rule destination is in the current status.'),
  ),
  'httpUrlSummary?': type(HttpUrlDestinationSummarySchema).and(
    type('unknown').describe('Information about the HTTP URL.'),
  ),
  'vpcDestinationSummary?': type(VpcDestinationSummarySchema).and(
    type('unknown').describe('Information about the virtual private cloud (VPC) connection.'),
  ),
}).describe('Information about the topic rule destination.')

export type TopicRuleDestinationSummary = typeof TopicRuleDestinationSummarySchema.infer

export const TopicRuleDestinationSummariesSchema = type(TopicRuleDestinationSummarySchema).array()

export type TopicRuleDestinationSummaries = typeof TopicRuleDestinationSummariesSchema.infer

export const ListTopicRuleDestinationsResponseSchema = type({
  'destinationSummaries?': type(TopicRuleDestinationSummariesSchema).and(
    type('unknown').describe('Information about a topic rule destination.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListTopicRuleDestinationsResponse = typeof ListTopicRuleDestinationsResponseSchema.infer

export const TopicRuleListItemSchema = type({
  'ruleArn?': type(RuleArnSchema).and(type('unknown').describe('The rule ARN.')),
  'ruleName?': type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'topicPattern?': type(TopicPatternSchema).and(
    type('unknown').describe('The pattern for the topic names that apply.'),
  ),
  'createdAt?': type(CreatedAtDateSchema).and(
    type('unknown').describe('The date and time the rule was created.'),
  ),
  'ruleDisabled?': type(IsDisabledSchema).and(
    type('unknown').describe('Specifies whether the rule is disabled.'),
  ),
}).describe('Describes a rule.')

export type TopicRuleListItem = typeof TopicRuleListItemSchema.infer

export const TopicRuleListSchema = type(TopicRuleListItemSchema).array()

export type TopicRuleList = typeof TopicRuleListSchema.infer

export const ListTopicRulesResponseSchema = type({
  'rules?': type(TopicRuleListSchema).and(type('unknown').describe('The rules.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
}).describe('The output from the ListTopicRules operation.')

export type ListTopicRulesResponse = typeof ListTopicRulesResponseSchema.infer

export const LogTargetTypeSchema = type(
  "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
)

export type LogTargetType = typeof LogTargetTypeSchema.infer

export const LogTargetNameSchema = type('string')

export type LogTargetName = typeof LogTargetNameSchema.infer

export const LogTargetSchema = type({
  targetType: type(LogTargetTypeSchema).and(type('unknown').describe('The target type.')),
  'targetName?': type(LogTargetNameSchema).and(type('unknown').describe('The target name.')),
}).describe('A log target.')

export type LogTarget = typeof LogTargetSchema.infer

export const LogTargetConfigurationSchema = type({
  'logTarget?': type(LogTargetSchema).and(type('unknown').describe('A log target')),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The logging level.')),
}).describe('The target configuration.')

export type LogTargetConfiguration = typeof LogTargetConfigurationSchema.infer

export const LogTargetConfigurationsSchema = type(LogTargetConfigurationSchema).array()

export type LogTargetConfigurations = typeof LogTargetConfigurationsSchema.infer

export const ListV2LoggingLevelsResponseSchema = type({
  'logTargetConfigurations?': type(LogTargetConfigurationsSchema).and(
    type('unknown').describe('The logging configuration for a target.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})

export type ListV2LoggingLevelsResponse = typeof ListV2LoggingLevelsResponseSchema.infer

export const ViolationEventTypeSchema = type("'in-alarm' | 'alarm-cleared' | 'alarm-invalidated'")

export type ViolationEventType = typeof ViolationEventTypeSchema.infer

export const ViolationEventSchema = type({
  'violationId?': type(ViolationIdSchema).and(
    type('unknown').describe('The ID of the violation event.'),
  ),
  'thingName?': type(DeviceDefenderThingNameSchema).and(
    type('unknown').describe('The name of the thing responsible for the violation event.'),
  ),
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile whose behavior was violated.'),
  ),
  'behavior?': type(BehaviorSchema).and(
    type('unknown').describe('The behavior that was violated.'),
  ),
  'metricValue?': type(MetricValueSchema).and(
    type('unknown').describe('The value of the metric (the measurement).'),
  ),
  'violationEventAdditionalInfo?': type(ViolationEventAdditionalInfoSchema).and(
    type('unknown').describe(' The details of a violation event. '),
  ),
  'violationEventType?': type(ViolationEventTypeSchema).and(
    type('unknown').describe('The type of violation event.'),
  ),
  'verificationState?': type(VerificationStateSchema).and(
    type('unknown').describe('The verification state of the violation (detect alarm).'),
  ),
  'verificationStateDescription?': type(VerificationStateDescriptionSchema).and(
    type('unknown').describe('The description of the verification state of the violation.'),
  ),
  'violationEventTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the violation event occurred.'),
  ),
}).describe('Information about a Device Defender security profile behavior violation.')

export type ViolationEvent = typeof ViolationEventSchema.infer

export const ViolationEventsSchema = type(ViolationEventSchema).array()

export type ViolationEvents = typeof ViolationEventsSchema.infer

export const ListViolationEventsResponseSchema = type({
  'violationEvents?': type(ViolationEventsSchema).and(
    type('unknown').describe(
      'The security profile violation alerts issued for this account during the given time period, potentially filtered by security profile, behavior violated, or thing (device) violating.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListViolationEventsResponse = typeof ListViolationEventsResponseSchema.infer

export const PutVerificationStateOnViolationResponseSchema = type({})

export type PutVerificationStateOnViolationResponse =
  typeof PutVerificationStateOnViolationResponseSchema.infer

export const RegisterCACertificateResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The CA certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The CA certificate identifier.'),
  ),
}).describe('The output from the RegisterCACertificateResponse operation.')

export type RegisterCACertificateResponse = typeof RegisterCACertificateResponseSchema.infer

export const RegistrationCodeValidationExceptionSchema = type('unknown')

export type RegistrationCodeValidationException =
  typeof RegistrationCodeValidationExceptionSchema.infer

export const RegisterCertificateResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The certificate identifier.'),
  ),
}).describe('The output from the RegisterCertificate operation.')

export type RegisterCertificateResponse = typeof RegisterCertificateResponseSchema.infer

export const CertificateConflictExceptionSchema = type('unknown')

export type CertificateConflictException = typeof CertificateConflictExceptionSchema.infer

export const RegisterCertificateWithoutCAResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the registered certificate.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'The ID of the registered certificate. (The last part of the certificate ARN contains the certificate ID.',
    ),
  ),
})

export type RegisterCertificateWithoutCAResponse =
  typeof RegisterCertificateWithoutCAResponseSchema.infer

export const ResourceArnSchema = type('string')

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceArnsSchema = type({ '[string]': ResourceArnSchema })

export type ResourceArns = typeof ResourceArnsSchema.infer

export const RegisterThingResponseSchema = type({
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'resourceArns?': type(ResourceArnsSchema).and(
    type('unknown').describe('ARNs for the generated resources.'),
  ),
})

export type RegisterThingResponse = typeof RegisterThingResponseSchema.infer

export const ResourceRegistrationFailureExceptionSchema = type('unknown')

export type ResourceRegistrationFailureException =
  typeof ResourceRegistrationFailureExceptionSchema.infer

export const RemoveThingFromBillingGroupResponseSchema = type({})

export type RemoveThingFromBillingGroupResponse =
  typeof RemoveThingFromBillingGroupResponseSchema.infer

export const RemoveThingFromThingGroupResponseSchema = type({})

export type RemoveThingFromThingGroupResponse = typeof RemoveThingFromThingGroupResponseSchema.infer

export const ThingGroupNameListSchema = type(ThingGroupNameSchema).array()

export type ThingGroupNameList = typeof ThingGroupNameListSchema.infer

export const JsonDocumentSchema = type('string')

export type JsonDocument = typeof JsonDocumentSchema.infer

export const ConnectivityTimestampSchema = type('number.integer')

export type ConnectivityTimestamp = typeof ConnectivityTimestampSchema.infer

export const DisconnectReasonSchema = type('string')

export type DisconnectReason = typeof DisconnectReasonSchema.infer

export const ThingConnectivitySchema = type({
  'connected?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if the thing is connected to the Amazon Web Services IoT Core service; false if it is not connected.',
    ),
  ),
  'timestamp?': type(ConnectivityTimestampSchema).and(
    type('unknown').describe(
      'The epoch time (in milliseconds) when the thing last connected or disconnected. If the thing has been disconnected for approximately an hour, the time value might be missing.',
    ),
  ),
  'disconnectReason?': type(DisconnectReasonSchema).and(
    type('unknown').describe(
      'The reason why the client is disconnected. If the thing has been disconnected for approximately an hour, the <code>disconnectReason</code> value might be missing.',
    ),
  ),
}).describe('The connectivity status of the thing.')

export type ThingConnectivity = typeof ThingConnectivitySchema.infer

export const ThingDocumentSchema = type({
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The thing name.')),
  'thingId?': type(ThingIdSchema).and(type('unknown').describe('The thing ID.')),
  'thingTypeName?': type(ThingTypeNameSchema).and(type('unknown').describe('The thing type name.')),
  'thingGroupNames?': type(ThingGroupNameListSchema).and(
    type('unknown').describe('Thing group names.'),
  ),
  'attributes?': type(AttributesSchema).and(type('unknown').describe('The attributes.')),
  'shadow?': type(JsonDocumentSchema).and(
    type('unknown').describe(
      '<p>The unnamed shadow and named shadow.</p> <p>For more information about shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
    ),
  ),
  'deviceDefender?': type(JsonDocumentSchema).and(
    type('unknown').describe(
      '<p>Contains Device Defender data.</p> <p>For more information about Device Defender, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender.html">Device Defender</a>. </p>',
    ),
  ),
  'connectivity?': type(ThingConnectivitySchema).and(
    type('unknown').describe(
      'Indicates whether the thing is connected to the Amazon Web Services IoT Core service.',
    ),
  ),
}).describe('The thing search index document.')

export type ThingDocument = typeof ThingDocumentSchema.infer

export const ThingDocumentListSchema = type(ThingDocumentSchema).array()

export type ThingDocumentList = typeof ThingDocumentListSchema.infer

export const ThingGroupDocumentSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The thing group name.'),
  ),
  'thingGroupId?': type(ThingGroupIdSchema).and(type('unknown').describe('The thing group ID.')),
  'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
    type('unknown').describe('The thing group description.'),
  ),
  'attributes?': type(AttributesSchema).and(
    type('unknown').describe('The thing group attributes.'),
  ),
  'parentGroupNames?': type(ThingGroupNameListSchema).and(
    type('unknown').describe('Parent group names.'),
  ),
}).describe('The thing group search index document.')

export type ThingGroupDocument = typeof ThingGroupDocumentSchema.infer

export const ThingGroupDocumentListSchema = type(ThingGroupDocumentSchema).array()

export type ThingGroupDocumentList = typeof ThingGroupDocumentListSchema.infer

export const SearchIndexResponseSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
  'things?': type(ThingDocumentListSchema).and(
    type('unknown').describe('The things that match the search query.'),
  ),
  'thingGroups?': type(ThingGroupDocumentListSchema).and(
    type('unknown').describe('The thing groups that match the search query.'),
  ),
})

export type SearchIndexResponse = typeof SearchIndexResponseSchema.infer

export const SetDefaultAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
})

export type SetDefaultAuthorizerResponse = typeof SetDefaultAuthorizerResponseSchema.infer

export const StartAuditMitigationActionsTaskResponseSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the audit mitigation task. This matches the <code>taskId</code> that you specified in the request.',
    ),
  ),
})

export type StartAuditMitigationActionsTaskResponse =
  typeof StartAuditMitigationActionsTaskResponseSchema.infer

export const TaskAlreadyExistsExceptionSchema = type('unknown')

export type TaskAlreadyExistsException = typeof TaskAlreadyExistsExceptionSchema.infer

export const StartDetectMitigationActionsTaskResponseSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(' The unique identifier of the task. '),
  ),
})

export type StartDetectMitigationActionsTaskResponse =
  typeof StartDetectMitigationActionsTaskResponseSchema.infer

export const StartOnDemandAuditTaskResponseSchema = type({
  'taskId?': type(AuditTaskIdSchema).and(
    type('unknown').describe('The ID of the on-demand audit you started.'),
  ),
})

export type StartOnDemandAuditTaskResponse = typeof StartOnDemandAuditTaskResponseSchema.infer

export const StartThingRegistrationTaskResponseSchema = type({
  'taskId?': type(TaskIdSchema).and(
    type('unknown').describe('The bulk thing provisioning task ID.'),
  ),
})

export type StartThingRegistrationTaskResponse =
  typeof StartThingRegistrationTaskResponseSchema.infer

export const StopThingRegistrationTaskResponseSchema = type({})

export type StopThingRegistrationTaskResponse = typeof StopThingRegistrationTaskResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const ActionTypeSchema = type("'PUBLISH' | 'SUBSCRIBE' | 'RECEIVE' | 'CONNECT'")

export type ActionType = typeof ActionTypeSchema.infer

export const ResourceSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array()

export type Resources = typeof ResourcesSchema.infer

export const AuthInfoSchema = type({
  'actionType?': type(ActionTypeSchema).and(
    type('unknown').describe('The type of action for which the principal is being authorized.'),
  ),
  resources: type(ResourcesSchema).and(
    type('unknown').describe(
      'The resources for which the principal is being authorized to perform the specified action.',
    ),
  ),
}).describe('A collection of authorization information.')

export type AuthInfo = typeof AuthInfoSchema.infer

export const AllowedSchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe('A list of policies that allowed the authentication.'),
  ),
}).describe('Contains information that allowed the authorization.')

export type Allowed = typeof AllowedSchema.infer

export const ImplicitDenySchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe(
      "Policies that don't contain a matching allow or deny statement for the specified action on the specified resource. ",
    ),
  ),
}).describe(
  "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
)

export type ImplicitDeny = typeof ImplicitDenySchema.infer

export const ExplicitDenySchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe('The policies that denied the authorization.'),
  ),
}).describe('Information that explicitly denies authorization.')

export type ExplicitDeny = typeof ExplicitDenySchema.infer

export const DeniedSchema = type({
  'implicitDeny?': type(ImplicitDenySchema).and(
    type('unknown').describe(
      "Information that implicitly denies the authorization. When a policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
    ),
  ),
  'explicitDeny?': type(ExplicitDenySchema).and(
    type('unknown').describe('Information that explicitly denies the authorization. '),
  ),
}).describe('Contains information that denied the authorization.')

export type Denied = typeof DeniedSchema.infer

export const AuthDecisionSchema = type("'ALLOWED' | 'EXPLICIT_DENY' | 'IMPLICIT_DENY'")

export type AuthDecision = typeof AuthDecisionSchema.infer

export const MissingContextValueSchema = type('string')

export type MissingContextValue = typeof MissingContextValueSchema.infer

export const MissingContextValuesSchema = type(MissingContextValueSchema).array()

export type MissingContextValues = typeof MissingContextValuesSchema.infer

export const AuthResultSchema = type({
  'authInfo?': type(AuthInfoSchema).and(type('unknown').describe('Authorization information.')),
  'allowed?': type(AllowedSchema).and(
    type('unknown').describe('The policies and statements that allowed the specified action.'),
  ),
  'denied?': type(DeniedSchema).and(
    type('unknown').describe('The policies and statements that denied the specified action.'),
  ),
  'authDecision?': type(AuthDecisionSchema).and(
    type('unknown').describe(
      'The final authorization decision of this scenario. Multiple statements are taken into account when determining the authorization decision. An explicit deny statement can override multiple allow statements.',
    ),
  ),
  'missingContextValues?': type(MissingContextValuesSchema).and(
    type('unknown').describe('Contains any missing context values found while evaluating policy.'),
  ),
}).describe('The authorizer result.')

export type AuthResult = typeof AuthResultSchema.infer

export const AuthResultsSchema = type(AuthResultSchema).array()

export type AuthResults = typeof AuthResultsSchema.infer

export const TestAuthorizationResponseSchema = type({
  'authResults?': type(AuthResultsSchema).and(
    type('unknown').describe('The authentication results.'),
  ),
})

export type TestAuthorizationResponse = typeof TestAuthorizationResponseSchema.infer

export const IsAuthenticatedSchema = type('boolean')

export type IsAuthenticated = typeof IsAuthenticatedSchema.infer

export const PrincipalIdSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PrincipalId = typeof PrincipalIdSchema.infer

export const PolicyDocumentsSchema = type(PolicyDocumentSchema).array()

export type PolicyDocuments = typeof PolicyDocumentsSchema.infer

export const SecondsSchema = type('number.integer')

export type Seconds = typeof SecondsSchema.infer

export const TestInvokeAuthorizerResponseSchema = type({
  'isAuthenticated?': type(IsAuthenticatedSchema).and(
    type('unknown').describe('True if the token is authenticated, otherwise false.'),
  ),
  'principalId?': type(PrincipalIdSchema).and(type('unknown').describe('The principal ID.')),
  'policyDocuments?': type(PolicyDocumentsSchema).and(
    type('unknown').describe('IAM policy documents.'),
  ),
  'refreshAfterInSeconds?': type(SecondsSchema).and(
    type('unknown').describe(
      'The number of seconds after which the temporary credentials are refreshed.',
    ),
  ),
  'disconnectAfterInSeconds?': type(SecondsSchema).and(
    type('unknown').describe('The number of seconds after which the connection is terminated.'),
  ),
})

export type TestInvokeAuthorizerResponse = typeof TestInvokeAuthorizerResponseSchema.infer

export const HttpHeaderValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type HttpHeaderValue = typeof HttpHeaderValueSchema.infer

export const HttpHeadersSchema = type({ '[string]': HttpHeaderValueSchema })

export type HttpHeaders = typeof HttpHeadersSchema.infer

export const HttpQueryStringSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type HttpQueryString = typeof HttpQueryStringSchema.infer

export const MqttUsernameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type MqttUsername = typeof MqttUsernameSchema.infer

export const MqttPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type MqttPassword = typeof MqttPasswordSchema.infer

export const MqttClientIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type MqttClientId = typeof MqttClientIdSchema.infer

export const ServerNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type ServerName = typeof ServerNameSchema.infer

export const InvalidResponseExceptionSchema = type('unknown')

export type InvalidResponseException = typeof InvalidResponseExceptionSchema.infer

export const TransferCertificateResponseSchema = type({
  'transferredCertificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the certificate.'),
  ),
}).describe('The output from the TransferCertificate operation.')

export type TransferCertificateResponse = typeof TransferCertificateResponseSchema.infer

export const TransferConflictExceptionSchema = type('unknown')

export type TransferConflictException = typeof TransferConflictExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAccountAuditConfigurationResponseSchema = type({})

export type UpdateAccountAuditConfigurationResponse =
  typeof UpdateAccountAuditConfigurationResponseSchema.infer

export const UpdateAuditSuppressionResponseSchema = type({})

export type UpdateAuditSuppressionResponse = typeof UpdateAuditSuppressionResponseSchema.infer

export const UpdateAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
})

export type UpdateAuthorizerResponse = typeof UpdateAuthorizerResponseSchema.infer

export const UpdateBillingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The latest version of the billing group.'),
  ),
})

export type UpdateBillingGroupResponse = typeof UpdateBillingGroupResponseSchema.infer

export const UpdateCustomMetricResponseSchema = type({
  'metricName?': type(MetricNameSchema).and(
    type('unknown').describe(' The name of the custom metric. '),
  ),
  'metricArn?': type(CustomMetricArnSchema).and(
    type('unknown').describe(' The Amazon Resource Number (ARN) of the custom metric. '),
  ),
  'metricType?': type(CustomMetricTypeSchema).and(
    type('unknown').describe(
      '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
    ),
  ),
  'displayName?': type(CustomMetricDisplayNameSchema).and(
    type('unknown').describe(' A friendly name in the console for the custom metric '),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The creation date of the custom metric in milliseconds since epoch. ',
    ),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The time the custom metric was last modified in milliseconds since epoch. ',
    ),
  ),
})

export type UpdateCustomMetricResponse = typeof UpdateCustomMetricResponseSchema.infer

export const UpdateDimensionResponseSchema = type({
  'name?': type(DimensionNameSchema).and(
    type('unknown').describe('A unique identifier for the dimension.'),
  ),
  'arn?': type(DimensionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN)of the created dimension.'),
  ),
  'type?': type(DimensionTypeSchema).and(type('unknown').describe('The type of the dimension.')),
  'stringValues?': type(DimensionStringValuesSchema).and(
    type('unknown').describe(
      'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
    ),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in milliseconds since epoch, when the dimension was initially created.',
    ),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time, in milliseconds since epoch, when the dimension was most recently updated.',
    ),
  ),
})

export type UpdateDimensionResponse = typeof UpdateDimensionResponseSchema.infer

export const UpdateDomainConfigurationResponseSchema = type({
  'domainConfigurationName?': type(ReservedDomainConfigurationNameSchema).and(
    type('unknown').describe('The name of the domain configuration that was updated.'),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration that was updated.'),
  ),
})

export type UpdateDomainConfigurationResponse = typeof UpdateDomainConfigurationResponseSchema.infer

export const UpdateDynamicThingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(type('unknown').describe('The dynamic thing group version.')),
})

export type UpdateDynamicThingGroupResponse = typeof UpdateDynamicThingGroupResponseSchema.infer

export const UpdateEventConfigurationsResponseSchema = type({})

export type UpdateEventConfigurationsResponse = typeof UpdateEventConfigurationsResponseSchema.infer

export const UpdateIndexingConfigurationResponseSchema = type({})

export type UpdateIndexingConfigurationResponse =
  typeof UpdateIndexingConfigurationResponseSchema.infer

export const UpdateMitigationActionResponseSchema = type({
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The ARN for the new mitigation action.'),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for the mitigation action.'),
  ),
})

export type UpdateMitigationActionResponse = typeof UpdateMitigationActionResponseSchema.infer

export const UpdateProvisioningTemplateResponseSchema = type({})

export type UpdateProvisioningTemplateResponse =
  typeof UpdateProvisioningTemplateResponseSchema.infer

export const UpdateRoleAliasResponseSchema = type({
  'roleAlias?': type(RoleAliasSchema).and(type('unknown').describe('The role alias.')),
  'roleAliasArn?': type(RoleAliasArnSchema).and(type('unknown').describe('The role alias ARN.')),
})

export type UpdateRoleAliasResponse = typeof UpdateRoleAliasResponseSchema.infer

export const UpdateScheduledAuditResponseSchema = type({
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
})

export type UpdateScheduledAuditResponse = typeof UpdateScheduledAuditResponseSchema.infer

export const UpdateSecurityProfileResponseSchema = type({
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name of the security profile that was updated.'),
  ),
  'securityProfileArn?': type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile that was updated.'),
  ),
  'securityProfileDescription?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('The description of the security profile.'),
  ),
  'behaviors?': type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
  'alertTargets?': type(AlertTargetsSchema).and(
    type('unknown').describe('Where the alerts are sent. (Alerts are always sent to the console.)'),
  ),
  'additionalMetricsToRetain?': type(AdditionalMetricsToRetainListSchema).and(
    type('unknown').describe(
      "<p> <i>Please use <a>UpdateSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the security profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
    ),
  ),
  'additionalMetricsToRetainV2?': type(AdditionalMetricsToRetainV2ListSchema).and(
    type('unknown').describe(
      "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
    ),
  ),
  'version?': type(VersionSchema).and(
    type('unknown').describe('The updated version of the security profile.'),
  ),
  'creationDate?': type(TimestampSchema).and(
    type('unknown').describe('The time the security profile was created.'),
  ),
  'lastModifiedDate?': type(TimestampSchema).and(
    type('unknown').describe('The time the security profile was last modified.'),
  ),
})

export type UpdateSecurityProfileResponse = typeof UpdateSecurityProfileResponseSchema.infer

export const UpdateStreamResponseSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
  'streamVersion?': type(StreamVersionSchema).and(type('unknown').describe('The stream version.')),
})

export type UpdateStreamResponse = typeof UpdateStreamResponseSchema.infer

export const UpdateThingResponseSchema = type({}).describe(
  'The output from the UpdateThing operation.',
)

export type UpdateThingResponse = typeof UpdateThingResponseSchema.infer

export const UpdateThingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the updated thing group.'),
  ),
})

export type UpdateThingGroupResponse = typeof UpdateThingGroupResponseSchema.infer

export const UpdateThingGroupsForThingResponseSchema = type({})

export type UpdateThingGroupsForThingResponse = typeof UpdateThingGroupsForThingResponseSchema.infer

export const UpdateTopicRuleDestinationResponseSchema = type({})

export type UpdateTopicRuleDestinationResponse =
  typeof UpdateTopicRuleDestinationResponseSchema.infer

export const ValidSchema = type('boolean')

export type Valid = typeof ValidSchema.infer

export const ValidationErrorSchema = type({
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The description of an error found in the behaviors.'),
  ),
}).describe('Information about an error found in a behavior specification.')

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type(ValidationErrorSchema).array()

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ValidateSecurityProfileBehaviorsResponseSchema = type({
  'valid?': type(ValidSchema).and(type('unknown').describe('True if the behaviors were valid.')),
  'validationErrors?': type(ValidationErrorsSchema).and(
    type('unknown').describe('The list of any errors found in the behaviors.'),
  ),
})

export type ValidateSecurityProfileBehaviorsResponse =
  typeof ValidateSecurityProfileBehaviorsResponseSchema.infer

export const SetAsActiveSchema = type('boolean')

export type SetAsActive = typeof SetAsActiveSchema.infer

export const AcceptCertificateTransferRequestSchema = type({}).describe(
  'The input for the AcceptCertificateTransfer operation.',
)

export type AcceptCertificateTransferRequest = typeof AcceptCertificateTransferRequestSchema.infer

export const AddThingToBillingGroupRequestSchema = type({
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe(
      '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
    ),
  ),
  'billingGroupArn?': type(BillingGroupArnSchema).and(
    type('unknown').describe('The ARN of the billing group.'),
  ),
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to be added to the billing group.'),
  ),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to be added to the billing group.'),
  ),
})

export type AddThingToBillingGroupRequest = typeof AddThingToBillingGroupRequestSchema.infer

export const OverrideDynamicGroupsSchema = type('boolean')

export type OverrideDynamicGroups = typeof OverrideDynamicGroupsSchema.infer

export const AddThingToThingGroupRequestSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The name of the group to which you are adding a thing.'),
  ),
  'thingGroupArn?': type(ThingGroupArnSchema).and(
    type('unknown').describe('The ARN of the group to which you are adding a thing.'),
  ),
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to add to a group.'),
  ),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to add to a group.'),
  ),
  'overrideDynamicGroups?': type(OverrideDynamicGroupsSchema).and(
    type('unknown').describe(
      'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
    ),
  ),
})

export type AddThingToThingGroupRequest = typeof AddThingToThingGroupRequestSchema.infer

export const AlertTargetTypeSchema = type("'SNS'").describe(
  'The type of alert target: one of "SNS".',
)

export type AlertTargetType = typeof AlertTargetTypeSchema.infer

export const AllowAutoRegistrationSchema = type('boolean')

export type AllowAutoRegistration = typeof AllowAutoRegistrationSchema.infer

export const AscendingOrderSchema = type('boolean')

export type AscendingOrder = typeof AscendingOrderSchema.infer

export const AssociateTargetsWithJobRequestSchema = type({
  targets: type(JobTargetsSchema).and(
    type('unknown').describe('A list of thing group ARNs that define the targets of the job.'),
  ),
  'comment?': type(CommentSchema).and(
    type('unknown').describe(
      'An optional comment string describing why the job was associated with the targets.',
    ),
  ),
})

export type AssociateTargetsWithJobRequest = typeof AssociateTargetsWithJobRequestSchema.infer

export const AttachPolicyRequestSchema = type({
  target: type(PolicyTargetSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
    ),
  ),
})

export type AttachPolicyRequest = typeof AttachPolicyRequestSchema.infer

export const PrincipalSchema = type('string')

export type Principal = typeof PrincipalSchema.infer

export const AttachPrincipalPolicyRequestSchema = type({}).describe(
  'The input for the AttachPrincipalPolicy operation.',
)

export type AttachPrincipalPolicyRequest = typeof AttachPrincipalPolicyRequestSchema.infer

export const AttachSecurityProfileRequestSchema = type({})

export type AttachSecurityProfileRequest = typeof AttachSecurityProfileRequestSchema.infer

export const AttachThingPrincipalRequestSchema = type({}).describe(
  'The input for the AttachThingPrincipal operation.',
)

export type AttachThingPrincipalRequest = typeof AttachThingPrincipalRequestSchema.infer

export const AttributeKeySchema = type('string')

export type AttributeKey = typeof AttributeKeySchema.infer

export const AuditNotificationTypeSchema = type("'SNS'")

export type AuditNotificationType = typeof AuditNotificationTypeSchema.infer

export const AuthInfosSchema = type(type(AuthInfoSchema).array()).and(type('1 <= unknown[] <= 10'))

export type AuthInfos = typeof AuthInfosSchema.infer

export const AwsJobAbortConfigSchema = type({
  abortCriteriaList: type(AwsJobAbortCriteriaListSchema).and(
    type('unknown').describe('The list of criteria that determine when and how to abort the job.'),
  ),
}).describe('The criteria that determine when and how a job abort takes place.')

export type AwsJobAbortConfig = typeof AwsJobAbortConfigSchema.infer

export const AwsJobTimeoutConfigSchema = type({
  'inProgressTimeoutInMinutes?': type(AwsJobTimeoutInProgressTimeoutInMinutesSchema).and(
    type('unknown').describe(
      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
    ),
  ),
}).describe(
  'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
)

export type AwsJobTimeoutConfig = typeof AwsJobTimeoutConfigSchema.infer

export const BehaviorCriteriaTypeSchema = type("'STATIC' | 'STATISTICAL' | 'MACHINE_LEARNING'")

export type BehaviorCriteriaType = typeof BehaviorCriteriaTypeSchema.infer

export const BucketsAggregationTypeSchema = type({
  'termsAggregation?': type(TermsAggregationSchema).and(
    type('unknown').describe(
      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
    ),
  ),
}).describe('The type of bucketed aggregation performed.')

export type BucketsAggregationType = typeof BucketsAggregationTypeSchema.infer

export const CancelAuditMitigationActionsTaskRequestSchema = type({})

export type CancelAuditMitigationActionsTaskRequest =
  typeof CancelAuditMitigationActionsTaskRequestSchema.infer

export const CancelAuditTaskRequestSchema = type({})

export type CancelAuditTaskRequest = typeof CancelAuditTaskRequestSchema.infer

export const CancelCertificateTransferRequestSchema = type({}).describe(
  'The input for the CancelCertificateTransfer operation.',
)

export type CancelCertificateTransferRequest = typeof CancelCertificateTransferRequestSchema.infer

export const CancelDetectMitigationActionsTaskRequestSchema = type({})

export type CancelDetectMitigationActionsTaskRequest =
  typeof CancelDetectMitigationActionsTaskRequestSchema.infer

export const ForceFlagSchema = type('boolean')

export type ForceFlag = typeof ForceFlagSchema.infer

export const ExpectedVersionSchema = type('number.integer')

export type ExpectedVersion = typeof ExpectedVersionSchema.infer

export const CancelJobExecutionRequestSchema = type({
  'expectedVersion?': type(ExpectedVersionSchema).and(
    type('unknown').describe(
      '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
    ),
  ),
  'statusDetails?': type(DetailsMapSchema).and(
    type('unknown').describe(
      'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
    ),
  ),
})

export type CancelJobExecutionRequest = typeof CancelJobExecutionRequestSchema.infer

export const CancelJobRequestSchema = type({
  'reasonCode?': type(ReasonCodeSchema).and(
    type('unknown').describe(
      '(Optional)A reason code string that explains why the job was canceled.',
    ),
  ),
  'comment?': type(CommentSchema).and(
    type('unknown').describe('An optional comment string describing why the job was canceled.'),
  ),
})

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const CertificateSigningRequestSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type CertificateSigningRequest = typeof CertificateSigningRequestSchema.infer

export const ClearDefaultAuthorizerRequestSchema = type({})

export type ClearDefaultAuthorizerRequest = typeof ClearDefaultAuthorizerRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const ConfirmationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ConfirmationToken = typeof ConfirmationTokenSchema.infer

export const ConfirmTopicRuleDestinationRequestSchema = type({})

export type ConfirmTopicRuleDestinationRequest =
  typeof ConfirmTopicRuleDestinationRequestSchema.infer

export const CreateAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe(' The epoch timestamp in seconds at which this suppression expires. '),
  ),
  'suppressIndefinitely?': type(SuppressIndefinitelySchema).and(
    type('unknown').describe(' Indicates whether a suppression should exist indefinitely or not. '),
  ),
  'description?': type(AuditDescriptionSchema).and(
    type('unknown').describe(' The description of the audit suppression. '),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
    ),
  ),
})

export type CreateAuditSuppressionRequest = typeof CreateAuditSuppressionRequestSchema.infer

export const CreateAuthorizerRequestSchema = type({
  authorizerFunctionArn: type(AuthorizerFunctionArnSchema).and(
    type('unknown').describe("The ARN of the authorizer's Lambda function."),
  ),
  'tokenKeyName?': type(TokenKeyNameSchema).and(
    type('unknown').describe(
      'The name of the token key used to extract the token from the HTTP headers.',
    ),
  ),
  'tokenSigningPublicKeys?': type(PublicKeyMapSchema).and(
    type('unknown').describe(
      'The public keys used to verify the digital signature returned by your custom authentication service.',
    ),
  ),
  'status?': type(AuthorizerStatusSchema).and(
    type('unknown').describe('The status of the create authorizer request.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
  'signingDisabled?': type(BooleanKeySchema).and(
    type('unknown').describe(
      'Specifies whether IoT validates the token signature in an authorization request.',
    ),
  ),
  'enableCachingForHttp?': type(EnableCachingForHttpSchema).and(
    type('unknown').describe(
      '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
    ),
  ),
})

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequestSchema.infer

export const CreateBillingGroupRequestSchema = type({
  'billingGroupProperties?': type(BillingGroupPropertiesSchema).and(
    type('unknown').describe('The properties of the billing group.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the billing group.'),
  ),
})

export type CreateBillingGroupRequest = typeof CreateBillingGroupRequestSchema.infer

export const CreateCertificateFromCsrRequestSchema = type({
  certificateSigningRequest: type(CertificateSigningRequestSchema).and(
    type('unknown').describe('The certificate signing request (CSR).'),
  ),
}).describe('The input for the CreateCertificateFromCsr operation.')

export type CreateCertificateFromCsrRequest = typeof CreateCertificateFromCsrRequestSchema.infer

export const CreateCustomMetricRequestSchema = type({
  'displayName?': type(CustomMetricDisplayNameSchema).and(
    type('unknown').describe(
      " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
    ),
  ),
  metricType: type(CustomMetricTypeSchema).and(
    type('unknown').describe(
      '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(' Metadata that can be used to manage the custom metric. '),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
    ),
  ),
})

export type CreateCustomMetricRequest = typeof CreateCustomMetricRequestSchema.infer

export const CreateDimensionRequestSchema = type({
  type: type(DimensionTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
    ),
  ),
  stringValues: type(DimensionStringValuesSchema).and(
    type('unknown').describe(
      'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata that can be used to manage the dimension.'),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
    ),
  ),
})

export type CreateDimensionRequest = typeof CreateDimensionRequestSchema.infer

export const ServerCertificateArnsSchema = type(type(AcmCertificateArnSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type ServerCertificateArns = typeof ServerCertificateArnsSchema.infer

export const CreateDomainConfigurationRequestSchema = type({
  'domainName?': type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'serverCertificateArns?': type(ServerCertificateArnsSchema).and(
    type('unknown').describe(
      'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
    ),
  ),
  'validationCertificateArn?': type(AcmCertificateArnSchema).and(
    type('unknown').describe(
      'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
    ),
  ),
  'authorizerConfig?': type(AuthorizerConfigSchema).and(
    type('unknown').describe('An object that specifies the authorization service for a domain.'),
  ),
  'serviceType?': type(ServiceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
})

export type CreateDomainConfigurationRequest = typeof CreateDomainConfigurationRequestSchema.infer

export const CreateDynamicThingGroupRequestSchema = type({
  'thingGroupProperties?': type(ThingGroupPropertiesSchema).and(
    type('unknown').describe('The dynamic thing group properties.'),
  ),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe(
      '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
    ),
  ),
  queryString: type(QueryStringSchema).and(
    type('unknown').describe(
      '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
    ),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe(
      '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the dynamic thing group.'),
  ),
})

export type CreateDynamicThingGroupRequest = typeof CreateDynamicThingGroupRequestSchema.infer

export const CreateFleetMetricRequestSchema = type({
  queryString: type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  aggregationType: type(AggregationTypeSchema).and(
    type('unknown').describe('The type of the aggregation query.'),
  ),
  period: type(FleetMetricPeriodSchema).and(
    type('unknown').describe(
      'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
    ),
  ),
  aggregationField: type(AggregationFieldSchema).and(
    type('unknown').describe('The field to aggregate.'),
  ),
  'description?': type(FleetMetricDescriptionSchema).and(
    type('unknown').describe('The fleet metric description.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(type('unknown').describe('The query version.')),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  'unit?': type(FleetMetricUnitSchema).and(
    type('unknown').describe(
      'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata, which can be used to manage the fleet metric.'),
  ),
})

export type CreateFleetMetricRequest = typeof CreateFleetMetricRequestSchema.infer

export const CreateJobRequestSchema = type({
  targets: type(JobTargetsSchema).and(
    type('unknown').describe('A list of things and thing groups to which the job should be sent.'),
  ),
  'documentSource?': type(JobDocumentSourceSchema).and(
    type('unknown').describe(
      "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
    ),
  ),
  'document?': type(JobDocumentSchema).and(
    type('unknown').describe(
      "The job document. Required if you don't specify a value for <code>documentSource</code>.",
    ),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
  'presignedUrlConfig?': type(PresignedUrlConfigSchema).and(
    type('unknown').describe('Configuration information for pre-signed S3 URLs.'),
  ),
  'targetSelection?': type(TargetSelectionSchema).and(
    type('unknown').describe(
      '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
    ),
  ),
  'jobExecutionsRolloutConfig?': type(JobExecutionsRolloutConfigSchema).and(
    type('unknown').describe('Allows you to create a staged rollout of the job.'),
  ),
  'abortConfig?': type(AbortConfigSchema).and(
    type('unknown').describe('Allows you to create the criteria to abort a job.'),
  ),
  'timeoutConfig?': type(TimeoutConfigSchema).and(
    type('unknown').describe(
      'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the job.'),
  ),
  'namespaceId?': type(NamespaceIdSchema).and(
    type('unknown').describe(
      '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
    ),
  ),
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template used to create the job.'),
  ),
  'jobExecutionsRetryConfig?': type(JobExecutionsRetryConfigSchema).and(
    type('unknown').describe('Allows you to create the criteria to retry a job.'),
  ),
  'documentParameters?': type(ParameterMapSchema).and(
    type('unknown').describe(
      "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
    ),
  ),
  'schedulingConfig?': type(SchedulingConfigSchema).and(
    type('unknown').describe(
      'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
    ),
  ),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const CreateJobTemplateRequestSchema = type({
  'jobArn?': type(JobArnSchema).and(
    type('unknown').describe('The ARN of the job to use as the basis for the job template.'),
  ),
  'documentSource?': type(JobDocumentSourceSchema).and(
    type('unknown').describe(
      "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
    ),
  ),
  'document?': type(JobDocumentSchema).and(
    type('unknown').describe(
      "The job document. Required if you don't specify a value for <code>documentSource</code>.",
    ),
  ),
  description: type(JobDescriptionSchema).and(
    type('unknown').describe('A description of the job document.'),
  ),
  'presignedUrlConfig?': PresignedUrlConfigSchema,
  'jobExecutionsRolloutConfig?': JobExecutionsRolloutConfigSchema,
  'abortConfig?': AbortConfigSchema,
  'timeoutConfig?': TimeoutConfigSchema,
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata that can be used to manage the job template.'),
  ),
  'jobExecutionsRetryConfig?': type(JobExecutionsRetryConfigSchema).and(
    type('unknown').describe('Allows you to create the criteria to retry a job.'),
  ),
  'maintenanceWindows?': type(MaintenanceWindowsSchema).and(
    type('unknown').describe(
      'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
    ),
  ),
})

export type CreateJobTemplateRequest = typeof CreateJobTemplateRequestSchema.infer

export const CreateKeysAndCertificateRequestSchema = type({}).describe(
  '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
)

export type CreateKeysAndCertificateRequest = typeof CreateKeysAndCertificateRequestSchema.infer

export const CreateMitigationActionRequestSchema = type({
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that is used to apply the mitigation action.',
    ),
  ),
  actionParams: type(MitigationActionParamsSchema).and(
    type('unknown').describe('Defines the type of action and the parameters for that action.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata that can be used to manage the mitigation action.'),
  ),
})

export type CreateMitigationActionRequest = typeof CreateMitigationActionRequestSchema.infer

export const CreateOTAUpdateRequestSchema = type({
  'description?': type(OTAUpdateDescriptionSchema).and(
    type('unknown').describe('The description of the OTA update.'),
  ),
  targets: type(TargetsSchema).and(
    type('unknown').describe('The devices targeted to receive OTA updates.'),
  ),
  'protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
    ),
  ),
  'targetSelection?': type(TargetSelectionSchema).and(
    type('unknown').describe(
      'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
    ),
  ),
  'awsJobExecutionsRolloutConfig?': type(AwsJobExecutionsRolloutConfigSchema).and(
    type('unknown').describe('Configuration for the rollout of OTA updates.'),
  ),
  'awsJobPresignedUrlConfig?': type(AwsJobPresignedUrlConfigSchema).and(
    type('unknown').describe('Configuration information for pre-signed URLs.'),
  ),
  'awsJobAbortConfig?': type(AwsJobAbortConfigSchema).and(
    type('unknown').describe('The criteria that determine when and how a job abort takes place.'),
  ),
  'awsJobTimeoutConfig?': type(AwsJobTimeoutConfigSchema).and(
    type('unknown').describe(
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
    ),
  ),
  files: type(OTAUpdateFilesSchema).and(
    type('unknown').describe('The files to be streamed by the OTA update.'),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
    ),
  ),
  'additionalParameters?': type(AdditionalParameterMapSchema).and(
    type('unknown').describe(
      'A list of additional OTA update parameters which are name-value pairs.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage updates.'),
  ),
})

export type CreateOTAUpdateRequest = typeof CreateOTAUpdateRequestSchema.infer

export const CreatePolicyRequestSchema = type({
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
}).describe('The input for the CreatePolicy operation.')

export type CreatePolicyRequest = typeof CreatePolicyRequestSchema.infer

export const SetAsDefaultSchema = type('boolean')

export type SetAsDefault = typeof SetAsDefaultSchema.infer

export const CreatePolicyVersionRequestSchema = type({
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
    ),
  ),
}).describe('The input for the CreatePolicyVersion operation.')

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequestSchema.infer

export const CreateProvisioningClaimRequestSchema = type({})

export type CreateProvisioningClaimRequest = typeof CreateProvisioningClaimRequestSchema.infer

export const CreateProvisioningTemplateRequestSchema = type({
  templateName: type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
  'description?': type(TemplateDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning template.'),
  ),
  templateBody: type(TemplateBodySchema).and(
    type('unknown').describe('The JSON formatted contents of the provisioning template.'),
  ),
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True to enable the provisioning template, otherwise false.'),
  ),
  provisioningRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
    ),
  ),
  'preProvisioningHook?': type(ProvisioningHookSchema).and(
    type('unknown').describe(
      'Creates a pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
  'type?': type(TemplateTypeSchema).and(
    type('unknown').describe(
      'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
    ),
  ),
})

export type CreateProvisioningTemplateRequest = typeof CreateProvisioningTemplateRequestSchema.infer

export const CreateProvisioningTemplateVersionRequestSchema = type({
  templateBody: type(TemplateBodySchema).and(
    type('unknown').describe('The JSON formatted contents of the provisioning template.'),
  ),
})

export type CreateProvisioningTemplateVersionRequest =
  typeof CreateProvisioningTemplateVersionRequestSchema.infer

export const CreateRoleAliasRequestSchema = type({
  roleArn: type(RoleArnSchema).and(type('unknown').describe('The role ARN.')),
  'credentialDurationSeconds?': type(CredentialDurationSecondsSchema).and(
    type('unknown').describe(
      '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
})

export type CreateRoleAliasRequest = typeof CreateRoleAliasRequestSchema.infer

export const CreateScheduledAuditRequestSchema = type({
  frequency: type(AuditFrequencySchema).and(
    type('unknown').describe(
      'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
    ),
  ),
  'dayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
    ),
  ),
  'dayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
    ),
  ),
  targetCheckNames: type(TargetAuditCheckNamesSchema).and(
    type('unknown').describe(
      'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata that can be used to manage the scheduled audit.'),
  ),
})

export type CreateScheduledAuditRequest = typeof CreateScheduledAuditRequestSchema.infer

export const CreateSecurityProfileRequestSchema = type({
  'securityProfileDescription?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('A description of the security profile.'),
  ),
  'behaviors?': type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
  'alertTargets?': type(AlertTargetsSchema).and(
    type('unknown').describe(
      'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
    ),
  ),
  'additionalMetricsToRetain?': type(AdditionalMetricsToRetainListSchema).and(
    type('unknown').describe(
      "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
    ),
  ),
  'additionalMetricsToRetainV2?': type(AdditionalMetricsToRetainV2ListSchema).and(
    type('unknown').describe(
      "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata that can be used to manage the security profile.'),
  ),
})

export type CreateSecurityProfileRequest = typeof CreateSecurityProfileRequestSchema.infer

export const CreateStreamRequestSchema = type({
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
  files: type(StreamFilesSchema).and(type('unknown').describe('The files to stream.')),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role that allows the IoT service principal to access your S3 files.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage streams.'),
  ),
})

export type CreateStreamRequest = typeof CreateStreamRequestSchema.infer

export const CreateThingGroupRequestSchema = type({
  'parentGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The name of the parent thing group.'),
  ),
  'thingGroupProperties?': type(ThingGroupPropertiesSchema).and(
    type('unknown').describe('The thing group properties.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the thing group.'),
  ),
})

export type CreateThingGroupRequest = typeof CreateThingGroupRequestSchema.infer

export const CreateThingRequestSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type associated with the new thing.'),
  ),
  'attributePayload?': type(AttributePayloadSchema).and(
    type('unknown').describe(
      '<p>The attribute payload, which consists of up to three name/value pairs in a JSON document. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
    ),
  ),
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe('The name of the billing group the thing will be added to.'),
  ),
}).describe('The input for the CreateThing operation.')

export type CreateThingRequest = typeof CreateThingRequestSchema.infer

export const CreateThingTypeRequestSchema = type({
  'thingTypeProperties?': type(ThingTypePropertiesSchema).and(
    type('unknown').describe(
      'The ThingTypeProperties for the thing type to create. It contains information about the new thing type including a description, and a list of searchable thing attribute names.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the thing type.'),
  ),
}).describe('The input for the CreateThingType operation.')

export type CreateThingTypeRequest = typeof CreateThingTypeRequestSchema.infer

export const TopicRuleDestinationConfigurationSchema = type({
  'httpUrlConfiguration?': type(HttpUrlDestinationConfigurationSchema).and(
    type('unknown').describe('Configuration of the HTTP URL.'),
  ),
  'vpcConfiguration?': type(VpcDestinationConfigurationSchema).and(
    type('unknown').describe('Configuration of the virtual private cloud (VPC) connection.'),
  ),
}).describe('Configuration of the topic rule destination.')

export type TopicRuleDestinationConfiguration = typeof TopicRuleDestinationConfigurationSchema.infer

export const CreateTopicRuleDestinationRequestSchema = type({
  destinationConfiguration: type(TopicRuleDestinationConfigurationSchema).and(
    type('unknown').describe('The topic rule destination configuration.'),
  ),
})

export type CreateTopicRuleDestinationRequest = typeof CreateTopicRuleDestinationRequestSchema.infer

export const TopicRulePayloadSchema = type({
  sql: type(SQLSchema).and(
    type('unknown').describe(
      'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the rule.'),
  ),
  actions: type(ActionListSchema).and(
    type('unknown').describe('The actions associated with the rule.'),
  ),
  'ruleDisabled?': type(IsDisabledSchema).and(
    type('unknown').describe('Specifies whether the rule is disabled.'),
  ),
  'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
    type('unknown').describe(
      'The version of the SQL rules engine to use when evaluating the rule.',
    ),
  ),
  'errorAction?': type(ActionSchema).and(
    type('unknown').describe('The action to take when an error occurs.'),
  ),
}).describe('Describes a rule.')

export type TopicRulePayload = typeof TopicRulePayloadSchema.infer

export const CreateTopicRuleRequestSchema = type({
  topicRulePayload: type(TopicRulePayloadSchema).and(type('unknown').describe('The rule payload.')),
}).describe('The input for the CreateTopicRule operation.')

export type CreateTopicRuleRequest = typeof CreateTopicRuleRequestSchema.infer

export const DeleteScheduledAuditsSchema = type('boolean')

export type DeleteScheduledAudits = typeof DeleteScheduledAuditsSchema.infer

export const DeleteAccountAuditConfigurationRequestSchema = type({})

export type DeleteAccountAuditConfigurationRequest =
  typeof DeleteAccountAuditConfigurationRequestSchema.infer

export const DeleteAdditionalMetricsToRetainSchema = type('boolean')

export type DeleteAdditionalMetricsToRetain = typeof DeleteAdditionalMetricsToRetainSchema.infer

export const DeleteAlertTargetsSchema = type('boolean')

export type DeleteAlertTargets = typeof DeleteAlertTargetsSchema.infer

export const DeleteAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DeleteAuditSuppressionRequest = typeof DeleteAuditSuppressionRequestSchema.infer

export const DeleteAuthorizerRequestSchema = type({})

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequestSchema.infer

export const DeleteBehaviorsSchema = type('boolean')

export type DeleteBehaviors = typeof DeleteBehaviorsSchema.infer

export const OptionalVersionSchema = type('number.integer')

export type OptionalVersion = typeof OptionalVersionSchema.infer

export const DeleteBillingGroupRequestSchema = type({})

export type DeleteBillingGroupRequest = typeof DeleteBillingGroupRequestSchema.infer

export const DeleteCACertificateRequestSchema = type({}).describe(
  'Input for the DeleteCACertificate operation.',
)

export type DeleteCACertificateRequest = typeof DeleteCACertificateRequestSchema.infer

export const ForceDeleteSchema = type('boolean')

export type ForceDelete = typeof ForceDeleteSchema.infer

export const DeleteCertificateRequestSchema = type({}).describe(
  'The input for the DeleteCertificate operation.',
)

export type DeleteCertificateRequest = typeof DeleteCertificateRequestSchema.infer

export const DeleteCustomMetricRequestSchema = type({})

export type DeleteCustomMetricRequest = typeof DeleteCustomMetricRequestSchema.infer

export const DeleteDimensionRequestSchema = type({})

export type DeleteDimensionRequest = typeof DeleteDimensionRequestSchema.infer

export const DeleteDomainConfigurationRequestSchema = type({})

export type DeleteDomainConfigurationRequest = typeof DeleteDomainConfigurationRequestSchema.infer

export const DeleteDynamicThingGroupRequestSchema = type({})

export type DeleteDynamicThingGroupRequest = typeof DeleteDynamicThingGroupRequestSchema.infer

export const DeleteFleetMetricRequestSchema = type({})

export type DeleteFleetMetricRequest = typeof DeleteFleetMetricRequestSchema.infer

export const DeleteJobExecutionRequestSchema = type({})

export type DeleteJobExecutionRequest = typeof DeleteJobExecutionRequestSchema.infer

export const DeleteJobRequestSchema = type({})

export type DeleteJobRequest = typeof DeleteJobRequestSchema.infer

export const DeleteJobTemplateRequestSchema = type({})

export type DeleteJobTemplateRequest = typeof DeleteJobTemplateRequestSchema.infer

export const DeleteMitigationActionRequestSchema = type({})

export type DeleteMitigationActionRequest = typeof DeleteMitigationActionRequestSchema.infer

export const DeleteStreamSchema = type('boolean')

export type DeleteStream = typeof DeleteStreamSchema.infer

export const ForceDeleteAWSJobSchema = type('boolean')

export type ForceDeleteAWSJob = typeof ForceDeleteAWSJobSchema.infer

export const DeleteOTAUpdateRequestSchema = type({})

export type DeleteOTAUpdateRequest = typeof DeleteOTAUpdateRequestSchema.infer

export const DeletePolicyRequestSchema = type({}).describe(
  'The input for the DeletePolicy operation.',
)

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const DeletePolicyVersionRequestSchema = type({}).describe(
  'The input for the DeletePolicyVersion operation.',
)

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequestSchema.infer

export const DeleteProvisioningTemplateRequestSchema = type({})

export type DeleteProvisioningTemplateRequest = typeof DeleteProvisioningTemplateRequestSchema.infer

export const DeleteProvisioningTemplateVersionRequestSchema = type({})

export type DeleteProvisioningTemplateVersionRequest =
  typeof DeleteProvisioningTemplateVersionRequestSchema.infer

export const DeleteRegistrationCodeRequestSchema = type({}).describe(
  'The input for the DeleteRegistrationCode operation.',
)

export type DeleteRegistrationCodeRequest = typeof DeleteRegistrationCodeRequestSchema.infer

export const DeleteRoleAliasRequestSchema = type({})

export type DeleteRoleAliasRequest = typeof DeleteRoleAliasRequestSchema.infer

export const DeleteScheduledAuditRequestSchema = type({})

export type DeleteScheduledAuditRequest = typeof DeleteScheduledAuditRequestSchema.infer

export const DeleteSecurityProfileRequestSchema = type({})

export type DeleteSecurityProfileRequest = typeof DeleteSecurityProfileRequestSchema.infer

export const DeleteStreamRequestSchema = type({})

export type DeleteStreamRequest = typeof DeleteStreamRequestSchema.infer

export const DeleteThingGroupRequestSchema = type({})

export type DeleteThingGroupRequest = typeof DeleteThingGroupRequestSchema.infer

export const DeleteThingRequestSchema = type({}).describe(
  'The input for the DeleteThing operation.',
)

export type DeleteThingRequest = typeof DeleteThingRequestSchema.infer

export const DeleteThingTypeRequestSchema = type({}).describe(
  'The input for the DeleteThingType operation.',
)

export type DeleteThingTypeRequest = typeof DeleteThingTypeRequestSchema.infer

export const DeleteTopicRuleDestinationRequestSchema = type({})

export type DeleteTopicRuleDestinationRequest = typeof DeleteTopicRuleDestinationRequestSchema.infer

export const DeleteTopicRuleRequestSchema = type({}).describe(
  'The input for the DeleteTopicRule operation.',
)

export type DeleteTopicRuleRequest = typeof DeleteTopicRuleRequestSchema.infer

export const DeleteV2LoggingLevelRequestSchema = type({})

export type DeleteV2LoggingLevelRequest = typeof DeleteV2LoggingLevelRequestSchema.infer

export const UndoDeprecateSchema = type('boolean')

export type UndoDeprecate = typeof UndoDeprecateSchema.infer

export const DeprecateThingTypeRequestSchema = type({
  'undoDeprecate?': type(UndoDeprecateSchema).and(
    type('unknown').describe(
      'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
    ),
  ),
}).describe('The input for the DeprecateThingType operation.')

export type DeprecateThingTypeRequest = typeof DeprecateThingTypeRequestSchema.infer

export const DescribeAccountAuditConfigurationRequestSchema = type({})

export type DescribeAccountAuditConfigurationRequest =
  typeof DescribeAccountAuditConfigurationRequestSchema.infer

export const DescribeAuditFindingRequestSchema = type({})

export type DescribeAuditFindingRequest = typeof DescribeAuditFindingRequestSchema.infer

export const DescribeAuditMitigationActionsTaskRequestSchema = type({})

export type DescribeAuditMitigationActionsTaskRequest =
  typeof DescribeAuditMitigationActionsTaskRequestSchema.infer

export const DescribeAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DescribeAuditSuppressionRequest = typeof DescribeAuditSuppressionRequestSchema.infer

export const DescribeAuditTaskRequestSchema = type({})

export type DescribeAuditTaskRequest = typeof DescribeAuditTaskRequestSchema.infer

export const DescribeAuthorizerRequestSchema = type({})

export type DescribeAuthorizerRequest = typeof DescribeAuthorizerRequestSchema.infer

export const DescribeBillingGroupRequestSchema = type({})

export type DescribeBillingGroupRequest = typeof DescribeBillingGroupRequestSchema.infer

export const DescribeCACertificateRequestSchema = type({}).describe(
  'The input for the DescribeCACertificate operation.',
)

export type DescribeCACertificateRequest = typeof DescribeCACertificateRequestSchema.infer

export const DescribeCertificateRequestSchema = type({}).describe(
  'The input for the DescribeCertificate operation.',
)

export type DescribeCertificateRequest = typeof DescribeCertificateRequestSchema.infer

export const DescribeCustomMetricRequestSchema = type({})

export type DescribeCustomMetricRequest = typeof DescribeCustomMetricRequestSchema.infer

export const DescribeDefaultAuthorizerRequestSchema = type({})

export type DescribeDefaultAuthorizerRequest = typeof DescribeDefaultAuthorizerRequestSchema.infer

export const DescribeDetectMitigationActionsTaskRequestSchema = type({})

export type DescribeDetectMitigationActionsTaskRequest =
  typeof DescribeDetectMitigationActionsTaskRequestSchema.infer

export const DescribeDimensionRequestSchema = type({})

export type DescribeDimensionRequest = typeof DescribeDimensionRequestSchema.infer

export const DescribeDomainConfigurationRequestSchema = type({})

export type DescribeDomainConfigurationRequest =
  typeof DescribeDomainConfigurationRequestSchema.infer

export const EndpointTypeSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EndpointType = typeof EndpointTypeSchema.infer

export const DescribeEndpointRequestSchema = type({}).describe(
  'The input for the DescribeEndpoint operation.',
)

export type DescribeEndpointRequest = typeof DescribeEndpointRequestSchema.infer

export const DescribeEventConfigurationsRequestSchema = type({})

export type DescribeEventConfigurationsRequest =
  typeof DescribeEventConfigurationsRequestSchema.infer

export const DescribeFleetMetricRequestSchema = type({})

export type DescribeFleetMetricRequest = typeof DescribeFleetMetricRequestSchema.infer

export const DescribeIndexRequestSchema = type({})

export type DescribeIndexRequest = typeof DescribeIndexRequestSchema.infer

export const DescribeJobExecutionRequestSchema = type({})

export type DescribeJobExecutionRequest = typeof DescribeJobExecutionRequestSchema.infer

export const DescribeJobRequestSchema = type({})

export type DescribeJobRequest = typeof DescribeJobRequestSchema.infer

export const DescribeJobTemplateRequestSchema = type({})

export type DescribeJobTemplateRequest = typeof DescribeJobTemplateRequestSchema.infer

export const DescribeManagedJobTemplateRequestSchema = type({})

export type DescribeManagedJobTemplateRequest = typeof DescribeManagedJobTemplateRequestSchema.infer

export const DescribeMitigationActionRequestSchema = type({})

export type DescribeMitigationActionRequest = typeof DescribeMitigationActionRequestSchema.infer

export const DescribeProvisioningTemplateRequestSchema = type({})

export type DescribeProvisioningTemplateRequest =
  typeof DescribeProvisioningTemplateRequestSchema.infer

export const DescribeProvisioningTemplateVersionRequestSchema = type({})

export type DescribeProvisioningTemplateVersionRequest =
  typeof DescribeProvisioningTemplateVersionRequestSchema.infer

export const DescribeRoleAliasRequestSchema = type({})

export type DescribeRoleAliasRequest = typeof DescribeRoleAliasRequestSchema.infer

export const DescribeScheduledAuditRequestSchema = type({})

export type DescribeScheduledAuditRequest = typeof DescribeScheduledAuditRequestSchema.infer

export const DescribeSecurityProfileRequestSchema = type({})

export type DescribeSecurityProfileRequest = typeof DescribeSecurityProfileRequestSchema.infer

export const DescribeStreamRequestSchema = type({})

export type DescribeStreamRequest = typeof DescribeStreamRequestSchema.infer

export const DescribeThingGroupRequestSchema = type({})

export type DescribeThingGroupRequest = typeof DescribeThingGroupRequestSchema.infer

export const DescribeThingRegistrationTaskRequestSchema = type({})

export type DescribeThingRegistrationTaskRequest =
  typeof DescribeThingRegistrationTaskRequestSchema.infer

export const DescribeThingRequestSchema = type({}).describe(
  'The input for the DescribeThing operation.',
)

export type DescribeThingRequest = typeof DescribeThingRequestSchema.infer

export const DescribeThingTypeRequestSchema = type({}).describe(
  'The input for the DescribeThingType operation.',
)

export type DescribeThingTypeRequest = typeof DescribeThingTypeRequestSchema.infer

export const DetachPolicyRequestSchema = type({
  target: type(PolicyTargetSchema).and(
    type('unknown').describe('The target from which the policy will be detached.'),
  ),
})

export type DetachPolicyRequest = typeof DetachPolicyRequestSchema.infer

export const DetachPrincipalPolicyRequestSchema = type({}).describe(
  'The input for the DetachPrincipalPolicy operation.',
)

export type DetachPrincipalPolicyRequest = typeof DetachPrincipalPolicyRequestSchema.infer

export const DetachSecurityProfileRequestSchema = type({})

export type DetachSecurityProfileRequest = typeof DetachSecurityProfileRequestSchema.infer

export const DetachThingPrincipalRequestSchema = type({}).describe(
  'The input for the DetachThingPrincipal operation.',
)

export type DetachThingPrincipalRequest = typeof DetachThingPrincipalRequestSchema.infer

export const DetailsKeySchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DetailsKey = typeof DetailsKeySchema.infer

export const DetectMitigationActionsToExecuteListSchema = type(
  type(MitigationActionNameSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type DetectMitigationActionsToExecuteList =
  typeof DetectMitigationActionsToExecuteListSchema.infer

export const DisableTopicRuleRequestSchema = type({}).describe(
  'The input for the DisableTopicRuleRequest operation.',
)

export type DisableTopicRuleRequest = typeof DisableTopicRuleRequestSchema.infer

export const EnableTopicRuleRequestSchema = type({}).describe(
  'The input for the EnableTopicRuleRequest operation.',
)

export type EnableTopicRuleRequest = typeof EnableTopicRuleRequestSchema.infer

export const EventTypeSchema = type(
  "'THING' | 'THING_GROUP' | 'THING_TYPE' | 'THING_GROUP_MEMBERSHIP' | 'THING_GROUP_HIERARCHY' | 'THING_TYPE_ASSOCIATION' | 'JOB' | 'JOB_EXECUTION' | 'POLICY' | 'CERTIFICATE' | 'CA_CERTIFICATE'",
)

export type EventType = typeof EventTypeSchema.infer

export const TinyMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10')

export type TinyMaxResults = typeof TinyMaxResultsSchema.infer

export const GetBehaviorModelTrainingSummariesRequestSchema = type({})

export type GetBehaviorModelTrainingSummariesRequest =
  typeof GetBehaviorModelTrainingSummariesRequestSchema.infer

export const GetBucketsAggregationRequestSchema = type({
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  queryString: type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  aggregationField: type(AggregationFieldSchema).and(
    type('unknown').describe('The aggregation field.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe('The version of the query.'),
  ),
  bucketsAggregationType: type(BucketsAggregationTypeSchema).and(
    type('unknown').describe(
      'The basic control of the response shape and the bucket aggregation type to perform. ',
    ),
  ),
})

export type GetBucketsAggregationRequest = typeof GetBucketsAggregationRequestSchema.infer

export const GetCardinalityRequestSchema = type({
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  queryString: type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  'aggregationField?': type(AggregationFieldSchema).and(
    type('unknown').describe('The field to aggregate.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(type('unknown').describe('The query version.')),
})

export type GetCardinalityRequest = typeof GetCardinalityRequestSchema.infer

export const GetEffectivePoliciesRequestSchema = type({
  'principal?': type(PrincipalSchema).and(
    type('unknown').describe(
      'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
    ),
  ),
  'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
    type('unknown').describe('The Cognito identity pool ID.'),
  ),
})

export type GetEffectivePoliciesRequest = typeof GetEffectivePoliciesRequestSchema.infer

export const GetIndexingConfigurationRequestSchema = type({})

export type GetIndexingConfigurationRequest = typeof GetIndexingConfigurationRequestSchema.infer

export const GetJobDocumentRequestSchema = type({})

export type GetJobDocumentRequest = typeof GetJobDocumentRequestSchema.infer

export const GetLoggingOptionsRequestSchema = type({}).describe(
  'The input for the GetLoggingOptions operation.',
)

export type GetLoggingOptionsRequest = typeof GetLoggingOptionsRequestSchema.infer

export const GetOTAUpdateRequestSchema = type({})

export type GetOTAUpdateRequest = typeof GetOTAUpdateRequestSchema.infer

export const PercentListSchema = type(PercentSchema).array()

export type PercentList = typeof PercentListSchema.infer

export const GetPercentilesRequestSchema = type({
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  queryString: type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  'aggregationField?': type(AggregationFieldSchema).and(
    type('unknown').describe('The field to aggregate.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(type('unknown').describe('The query version.')),
  'percents?': type(PercentListSchema).and(
    type('unknown').describe('The percentile groups returned.'),
  ),
})

export type GetPercentilesRequest = typeof GetPercentilesRequestSchema.infer

export const GetPolicyRequestSchema = type({}).describe('The input for the GetPolicy operation.')

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const GetPolicyVersionRequestSchema = type({}).describe(
  'The input for the GetPolicyVersion operation.',
)

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequestSchema.infer

export const GetRegistrationCodeRequestSchema = type({}).describe(
  'The input to the GetRegistrationCode operation.',
)

export type GetRegistrationCodeRequest = typeof GetRegistrationCodeRequestSchema.infer

export const GetStatisticsRequestSchema = type({
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe(
      'The name of the index to search. The default value is <code>AWS_Things</code>.',
    ),
  ),
  queryString: type(QueryStringSchema).and(
    type('unknown').describe(
      'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
    ),
  ),
  'aggregationField?': type(AggregationFieldSchema).and(
    type('unknown').describe('The aggregation field name.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe('The version of the query used to search.'),
  ),
})

export type GetStatisticsRequest = typeof GetStatisticsRequestSchema.infer

export const GetTopicRuleDestinationRequestSchema = type({})

export type GetTopicRuleDestinationRequest = typeof GetTopicRuleDestinationRequestSchema.infer

export const GetTopicRuleRequestSchema = type({}).describe(
  'The input for the GetTopicRule operation.',
)

export type GetTopicRuleRequest = typeof GetTopicRuleRequestSchema.infer

export const GetV2LoggingOptionsRequestSchema = type({})

export type GetV2LoggingOptionsRequest = typeof GetV2LoggingOptionsRequestSchema.infer

export const HttpContextSchema = type({
  'headers?': type(HttpHeadersSchema).and(
    type('unknown').describe('The header keys and values in an HTTP authorization request.'),
  ),
  'queryString?': type(HttpQueryStringSchema).and(
    type('unknown').describe('The query string keys and values in an HTTP authorization request.'),
  ),
}).describe('Specifies the HTTP context to use for the test authorizer request.')

export type HttpContext = typeof HttpContextSchema.infer

export const HttpHeaderNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type HttpHeaderName = typeof HttpHeaderNameSchema.infer

export const KeyNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type KeyName = typeof KeyNameSchema.infer

export const LaserMaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type LaserMaxResults = typeof LaserMaxResultsSchema.infer

export const ListSuppressedAlertsSchema = type('boolean')

export type ListSuppressedAlerts = typeof ListSuppressedAlertsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListActiveViolationsRequestSchema = type({})

export type ListActiveViolationsRequest = typeof ListActiveViolationsRequestSchema.infer

export const RecursiveSchema = type('boolean')

export type Recursive = typeof RecursiveSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 250')

export type PageSize = typeof PageSizeSchema.infer

export const ListAttachedPoliciesRequestSchema = type({})

export type ListAttachedPoliciesRequest = typeof ListAttachedPoliciesRequestSchema.infer

export const ListSuppressedFindingsSchema = type('boolean')

export type ListSuppressedFindings = typeof ListSuppressedFindingsSchema.infer

export const ListAuditFindingsRequestSchema = type({
  'taskId?': type(AuditTaskIdSchema).and(
    type('unknown').describe(
      'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
    ),
  ),
  'checkName?': type(AuditCheckNameSchema).and(
    type('unknown').describe(
      'A filter to limit results to the findings for the specified audit check.',
    ),
  ),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe('Information identifying the noncompliant resource.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return at one time. The default is 25.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
    ),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
    ),
  ),
  'listSuppressedFindings?': type(ListSuppressedFindingsSchema).and(
    type('unknown').describe(
      " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
    ),
  ),
})

export type ListAuditFindingsRequest = typeof ListAuditFindingsRequestSchema.infer

export const ListAuditMitigationActionsExecutionsRequestSchema = type({})

export type ListAuditMitigationActionsExecutionsRequest =
  typeof ListAuditMitigationActionsExecutionsRequestSchema.infer

export const ListAuditMitigationActionsTasksRequestSchema = type({})

export type ListAuditMitigationActionsTasksRequest =
  typeof ListAuditMitigationActionsTasksRequestSchema.infer

export const ListAuditSuppressionsRequestSchema = type({
  'checkName?': AuditCheckNameSchema,
  'resourceIdentifier?': ResourceIdentifierSchema,
  'ascendingOrder?': type(AscendingOrderSchema).and(
    type('unknown').describe(
      " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The token for the next set of results. '),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      ' The maximum number of results to return at one time. The default is 25. ',
    ),
  ),
})

export type ListAuditSuppressionsRequest = typeof ListAuditSuppressionsRequestSchema.infer

export const ListAuditTasksRequestSchema = type({})

export type ListAuditTasksRequest = typeof ListAuditTasksRequestSchema.infer

export const ListAuthorizersRequestSchema = type({})

export type ListAuthorizersRequest = typeof ListAuthorizersRequestSchema.infer

export const RegistryMaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type RegistryMaxResults = typeof RegistryMaxResultsSchema.infer

export const ListBillingGroupsRequestSchema = type({})

export type ListBillingGroupsRequest = typeof ListBillingGroupsRequestSchema.infer

export const ListCACertificatesRequestSchema = type({}).describe(
  'Input for the ListCACertificates operation.',
)

export type ListCACertificatesRequest = typeof ListCACertificatesRequestSchema.infer

export const ListCertificatesByCARequestSchema = type({}).describe(
  'The input to the ListCertificatesByCA operation.',
)

export type ListCertificatesByCARequest = typeof ListCertificatesByCARequestSchema.infer

export const ListCertificatesRequestSchema = type({}).describe(
  'The input for the ListCertificates operation.',
)

export type ListCertificatesRequest = typeof ListCertificatesRequestSchema.infer

export const ListCustomMetricsRequestSchema = type({})

export type ListCustomMetricsRequest = typeof ListCustomMetricsRequestSchema.infer

export const ListDetectMitigationActionsExecutionsRequestSchema = type({})

export type ListDetectMitigationActionsExecutionsRequest =
  typeof ListDetectMitigationActionsExecutionsRequestSchema.infer

export const ListDetectMitigationActionsTasksRequestSchema = type({})

export type ListDetectMitigationActionsTasksRequest =
  typeof ListDetectMitigationActionsTasksRequestSchema.infer

export const ListDimensionsRequestSchema = type({})

export type ListDimensionsRequest = typeof ListDimensionsRequestSchema.infer

export const ListDomainConfigurationsRequestSchema = type({})

export type ListDomainConfigurationsRequest = typeof ListDomainConfigurationsRequestSchema.infer

export const ListFleetMetricsRequestSchema = type({})

export type ListFleetMetricsRequest = typeof ListFleetMetricsRequestSchema.infer

export const QueryMaxResultsSchema = type('number.integer >= 1 & number.integer <= 500')

export type QueryMaxResults = typeof QueryMaxResultsSchema.infer

export const ListIndicesRequestSchema = type({})

export type ListIndicesRequest = typeof ListIndicesRequestSchema.infer

export const ListJobExecutionsForJobRequestSchema = type({})

export type ListJobExecutionsForJobRequest = typeof ListJobExecutionsForJobRequestSchema.infer

export const ListJobExecutionsForThingRequestSchema = type({})

export type ListJobExecutionsForThingRequest = typeof ListJobExecutionsForThingRequestSchema.infer

export const ListJobTemplatesRequestSchema = type({})

export type ListJobTemplatesRequest = typeof ListJobTemplatesRequestSchema.infer

export const ListJobsRequestSchema = type({})

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ListManagedJobTemplatesRequestSchema = type({})

export type ListManagedJobTemplatesRequest = typeof ListManagedJobTemplatesRequestSchema.infer

export const ListMetricValuesRequestSchema = type({})

export type ListMetricValuesRequest = typeof ListMetricValuesRequestSchema.infer

export const ListMitigationActionsRequestSchema = type({})

export type ListMitigationActionsRequest = typeof ListMitigationActionsRequestSchema.infer

export const ListOTAUpdatesRequestSchema = type({})

export type ListOTAUpdatesRequest = typeof ListOTAUpdatesRequestSchema.infer

export const ListOutgoingCertificatesRequestSchema = type({}).describe(
  'The input to the ListOutgoingCertificates operation.',
)

export type ListOutgoingCertificatesRequest = typeof ListOutgoingCertificatesRequestSchema.infer

export const ListPoliciesRequestSchema = type({}).describe(
  'The input for the ListPolicies operation.',
)

export type ListPoliciesRequest = typeof ListPoliciesRequestSchema.infer

export const ListPolicyPrincipalsRequestSchema = type({}).describe(
  'The input for the ListPolicyPrincipals operation.',
)

export type ListPolicyPrincipalsRequest = typeof ListPolicyPrincipalsRequestSchema.infer

export const ListPolicyVersionsRequestSchema = type({}).describe(
  'The input for the ListPolicyVersions operation.',
)

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequestSchema.infer

export const ListPrincipalPoliciesRequestSchema = type({}).describe(
  'The input for the ListPrincipalPolicies operation.',
)

export type ListPrincipalPoliciesRequest = typeof ListPrincipalPoliciesRequestSchema.infer

export const ListPrincipalThingsRequestSchema = type({}).describe(
  'The input for the ListPrincipalThings operation.',
)

export type ListPrincipalThingsRequest = typeof ListPrincipalThingsRequestSchema.infer

export const ListProvisioningTemplateVersionsRequestSchema = type({})

export type ListProvisioningTemplateVersionsRequest =
  typeof ListProvisioningTemplateVersionsRequestSchema.infer

export const ListProvisioningTemplatesRequestSchema = type({})

export type ListProvisioningTemplatesRequest = typeof ListProvisioningTemplatesRequestSchema.infer

export const ListRelatedResourcesForAuditFindingRequestSchema = type({})

export type ListRelatedResourcesForAuditFindingRequest =
  typeof ListRelatedResourcesForAuditFindingRequestSchema.infer

export const ListRoleAliasesRequestSchema = type({})

export type ListRoleAliasesRequest = typeof ListRoleAliasesRequestSchema.infer

export const ListScheduledAuditsRequestSchema = type({})

export type ListScheduledAuditsRequest = typeof ListScheduledAuditsRequestSchema.infer

export const ListSecurityProfilesForTargetRequestSchema = type({})

export type ListSecurityProfilesForTargetRequest =
  typeof ListSecurityProfilesForTargetRequestSchema.infer

export const ListSecurityProfilesRequestSchema = type({})

export type ListSecurityProfilesRequest = typeof ListSecurityProfilesRequestSchema.infer

export const ListStreamsRequestSchema = type({})

export type ListStreamsRequest = typeof ListStreamsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTargetsForPolicyRequestSchema = type({})

export type ListTargetsForPolicyRequest = typeof ListTargetsForPolicyRequestSchema.infer

export const ListTargetsForSecurityProfileRequestSchema = type({})

export type ListTargetsForSecurityProfileRequest =
  typeof ListTargetsForSecurityProfileRequestSchema.infer

export const ListThingGroupsForThingRequestSchema = type({})

export type ListThingGroupsForThingRequest = typeof ListThingGroupsForThingRequestSchema.infer

export const RecursiveWithoutDefaultSchema = type('boolean')

export type RecursiveWithoutDefault = typeof RecursiveWithoutDefaultSchema.infer

export const ListThingGroupsRequestSchema = type({})

export type ListThingGroupsRequest = typeof ListThingGroupsRequestSchema.infer

export const ListThingPrincipalsRequestSchema = type({}).describe(
  'The input for the ListThingPrincipal operation.',
)

export type ListThingPrincipalsRequest = typeof ListThingPrincipalsRequestSchema.infer

export const ListThingRegistrationTaskReportsRequestSchema = type({})

export type ListThingRegistrationTaskReportsRequest =
  typeof ListThingRegistrationTaskReportsRequestSchema.infer

export const ListThingRegistrationTasksRequestSchema = type({})

export type ListThingRegistrationTasksRequest = typeof ListThingRegistrationTasksRequestSchema.infer

export const ListThingTypesRequestSchema = type({}).describe(
  'The input for the ListThingTypes operation.',
)

export type ListThingTypesRequest = typeof ListThingTypesRequestSchema.infer

export const ListThingsInBillingGroupRequestSchema = type({})

export type ListThingsInBillingGroupRequest = typeof ListThingsInBillingGroupRequestSchema.infer

export const ListThingsInThingGroupRequestSchema = type({})

export type ListThingsInThingGroupRequest = typeof ListThingsInThingGroupRequestSchema.infer

export const UsePrefixAttributeValueSchema = type('boolean')

export type UsePrefixAttributeValue = typeof UsePrefixAttributeValueSchema.infer

export const ListThingsRequestSchema = type({}).describe('The input for the ListThings operation.')

export type ListThingsRequest = typeof ListThingsRequestSchema.infer

export const TopicRuleDestinationMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type TopicRuleDestinationMaxResults = typeof TopicRuleDestinationMaxResultsSchema.infer

export const ListTopicRuleDestinationsRequestSchema = type({})

export type ListTopicRuleDestinationsRequest = typeof ListTopicRuleDestinationsRequestSchema.infer

export const TopicSchema = type('string')

export type Topic = typeof TopicSchema.infer

export const TopicRuleMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10000')

export type TopicRuleMaxResults = typeof TopicRuleMaxResultsSchema.infer

export const ListTopicRulesRequestSchema = type({}).describe(
  'The input for the ListTopicRules operation.',
)

export type ListTopicRulesRequest = typeof ListTopicRulesRequestSchema.infer

export const SkyfallMaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type SkyfallMaxResults = typeof SkyfallMaxResultsSchema.infer

export const ListV2LoggingLevelsRequestSchema = type({})

export type ListV2LoggingLevelsRequest = typeof ListV2LoggingLevelsRequestSchema.infer

export const ListViolationEventsRequestSchema = type({})

export type ListViolationEventsRequest = typeof ListViolationEventsRequestSchema.infer

export const LoggingOptionsPayloadSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
}).describe('Describes the logging options payload.')

export type LoggingOptionsPayload = typeof LoggingOptionsPayloadSchema.infer

export const MqttContextSchema = type({
  'username?': type(MqttUsernameSchema).and(
    type('unknown').describe(
      'The value of the <code>username</code> key in an MQTT authorization request.',
    ),
  ),
  'password?': type(MqttPasswordSchema).and(
    type('unknown').describe(
      'The value of the <code>password</code> key in an MQTT authorization request.',
    ),
  ),
  'clientId?': type(MqttClientIdSchema).and(
    type('unknown').describe(
      'The value of the <code>clientId</code> key in an MQTT authorization request.',
    ),
  ),
}).describe('Specifies the MQTT context to use for the test authorizer request')

export type MqttContext = typeof MqttContextSchema.infer

export const ParameterSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Parameter = typeof ParameterSchema.infer

export const ParametersSchema = type({ '[string]': ValueSchema })

export type Parameters = typeof ParametersSchema.infer

export const PolicyNamesSchema = type(PolicyNameSchema).array()

export type PolicyNames = typeof PolicyNamesSchema.infer

export const PutVerificationStateOnViolationRequestSchema = type({
  verificationState: type(VerificationStateSchema).and(
    type('unknown').describe('The verification state of the violation.'),
  ),
  'verificationStateDescription?': type(VerificationStateDescriptionSchema).and(
    type('unknown').describe(
      'The description of the verification state of the violation (detect alarm).',
    ),
  ),
})

export type PutVerificationStateOnViolationRequest =
  typeof PutVerificationStateOnViolationRequestSchema.infer

export const RegisterCACertificateRequestSchema = type({
  caCertificate: type(CertificatePemSchema).and(type('unknown').describe('The CA certificate.')),
  'verificationCertificate?': type(CertificatePemSchema).and(
    type('unknown').describe(
      'The private key verification certificate. If <code>certificateMode</code> is <code>SNI_ONLY</code>, the <code>verificationCertificate</code> field must be empty. If <code>certificateMode</code> is <code>DEFAULT</code> or not provided, the <code>verificationCertificate</code> field must not be empty. ',
    ),
  ),
  'registrationConfig?': type(RegistrationConfigSchema).and(
    type('unknown').describe('Information about the registration configuration.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
    ),
  ),
  'certificateMode?': type(CertificateModeSchema).and(
    type('unknown').describe(
      'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
    ),
  ),
}).describe('The input to the RegisterCACertificate operation.')

export type RegisterCACertificateRequest = typeof RegisterCACertificateRequestSchema.infer

export const SetAsActiveFlagSchema = type('boolean')

export type SetAsActiveFlag = typeof SetAsActiveFlagSchema.infer

export const RegisterCertificateRequestSchema = type({
  certificatePem: type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'caCertificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe(
      'The CA certificate used to sign the device certificate being registered.',
    ),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe(
      'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
    ),
  ),
}).describe('The input to the RegisterCertificate operation.')

export type RegisterCertificateRequest = typeof RegisterCertificateRequestSchema.infer

export const RegisterCertificateWithoutCARequestSchema = type({
  certificatePem: type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe('The status of the register certificate request.'),
  ),
})

export type RegisterCertificateWithoutCARequest =
  typeof RegisterCertificateWithoutCARequestSchema.infer

export const RegisterThingRequestSchema = type({
  templateBody: type(TemplateBodySchema).and(
    type('unknown').describe(
      'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
    ),
  ),
  'parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
    ),
  ),
})

export type RegisterThingRequest = typeof RegisterThingRequestSchema.infer

export const RejectCertificateTransferRequestSchema = type({
  'rejectReason?': type(MessageSchema).and(
    type('unknown').describe('The reason the certificate transfer was rejected.'),
  ),
}).describe('The input for the RejectCertificateTransfer operation.')

export type RejectCertificateTransferRequest = typeof RejectCertificateTransferRequestSchema.infer

export const RemoveAuthorizerConfigSchema = type('boolean')

export type RemoveAuthorizerConfig = typeof RemoveAuthorizerConfigSchema.infer

export const RemoveAutoRegistrationSchema = type('boolean')

export type RemoveAutoRegistration = typeof RemoveAutoRegistrationSchema.infer

export const RemoveHookSchema = type('boolean')

export type RemoveHook = typeof RemoveHookSchema.infer

export const RemoveThingFromBillingGroupRequestSchema = type({
  'billingGroupName?': type(BillingGroupNameSchema).and(
    type('unknown').describe('The name of the billing group.'),
  ),
  'billingGroupArn?': type(BillingGroupArnSchema).and(
    type('unknown').describe('The ARN of the billing group.'),
  ),
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to be removed from the billing group.'),
  ),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to be removed from the billing group.'),
  ),
})

export type RemoveThingFromBillingGroupRequest =
  typeof RemoveThingFromBillingGroupRequestSchema.infer

export const RemoveThingFromThingGroupRequestSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(type('unknown').describe('The group name.')),
  'thingGroupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The group ARN.')),
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The name of the thing to remove from the group.'),
  ),
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing to remove from the group.'),
  ),
})

export type RemoveThingFromThingGroupRequest = typeof RemoveThingFromThingGroupRequestSchema.infer

export const RemoveThingTypeSchema = type('boolean')

export type RemoveThingType = typeof RemoveThingTypeSchema.infer

export const ReplaceTopicRuleRequestSchema = type({
  topicRulePayload: type(TopicRulePayloadSchema).and(type('unknown').describe('The rule payload.')),
}).describe('The input for the ReplaceTopicRule operation.')

export type ReplaceTopicRuleRequest = typeof ReplaceTopicRuleRequestSchema.infer

export const ResourceLogicalIdSchema = type('string')

export type ResourceLogicalId = typeof ResourceLogicalIdSchema.infer

export const SearchIndexRequestSchema = type({
  'indexName?': type(IndexNameSchema).and(type('unknown').describe('The search index name.')),
  queryString: type(QueryStringSchema).and(
    type('unknown').describe(
      'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
  'maxResults?': type(QueryMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return at one time.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(type('unknown').describe('The query version.')),
})

export type SearchIndexRequest = typeof SearchIndexRequestSchema.infer

export const SetDefaultAuthorizerRequestSchema = type({
  authorizerName: type(AuthorizerNameSchema).and(type('unknown').describe('The authorizer name.')),
})

export type SetDefaultAuthorizerRequest = typeof SetDefaultAuthorizerRequestSchema.infer

export const SetDefaultPolicyVersionRequestSchema = type({}).describe(
  'The input for the SetDefaultPolicyVersion operation.',
)

export type SetDefaultPolicyVersionRequest = typeof SetDefaultPolicyVersionRequestSchema.infer

export const SetLoggingOptionsRequestSchema = type({
  loggingOptionsPayload: type(LoggingOptionsPayloadSchema).and(
    type('unknown').describe('The logging options payload.'),
  ),
}).describe('The input for the SetLoggingOptions operation.')

export type SetLoggingOptionsRequest = typeof SetLoggingOptionsRequestSchema.infer

export const SetV2LoggingLevelRequestSchema = type({
  logTarget: type(LogTargetSchema).and(type('unknown').describe('The log target.')),
  logLevel: type(LogLevelSchema).and(type('unknown').describe('The log level.')),
})

export type SetV2LoggingLevelRequest = typeof SetV2LoggingLevelRequestSchema.infer

export const SetV2LoggingOptionsRequestSchema = type({
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
  ),
  'defaultLogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('The default logging level.'),
  ),
  'disableAllLogs?': type(DisableAllLogsSchema).and(
    type('unknown').describe('If true all logs are disabled. The default is false.'),
  ),
})

export type SetV2LoggingOptionsRequest = typeof SetV2LoggingOptionsRequestSchema.infer

export const StartAuditMitigationActionsTaskRequestSchema = type({
  target: type(AuditMitigationActionsTaskTargetSchema).and(
    type('unknown').describe(
      'Specifies the audit findings to which the mitigation actions are applied. You can apply them to a type of audit check, to all findings from an audit, or to a specific set of findings.',
    ),
  ),
  auditCheckToActionsMapping: type(AuditCheckToActionsMappingSchema).and(
    type('unknown').describe(
      'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
    ),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
    ),
  ),
})

export type StartAuditMitigationActionsTaskRequest =
  typeof StartAuditMitigationActionsTaskRequestSchema.infer

export const StartDetectMitigationActionsTaskRequestSchema = type({
  target: type(DetectMitigationActionsTaskTargetSchema).and(
    type('unknown').describe(
      ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
    ),
  ),
  actions: type(DetectMitigationActionsToExecuteListSchema).and(
    type('unknown').describe(
      ' The actions to be performed when a device has unexpected behavior. ',
    ),
  ),
  'violationEventOccurrenceRange?': type(ViolationEventOccurrenceRangeSchema).and(
    type('unknown').describe(
      ' Specifies the time period of which violation events occurred between. ',
    ),
  ),
  'includeOnlyActiveViolations?': type(NullableBooleanSchema).and(
    type('unknown').describe(' Specifies to list only active violations. '),
  ),
  'includeSuppressedAlerts?': type(NullableBooleanSchema).and(
    type('unknown').describe(' Specifies to include suppressed alerts. '),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
    ),
  ),
})

export type StartDetectMitigationActionsTaskRequest =
  typeof StartDetectMitigationActionsTaskRequestSchema.infer

export const StartOnDemandAuditTaskRequestSchema = type({
  targetCheckNames: type(TargetAuditCheckNamesSchema).and(
    type('unknown').describe(
      'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
    ),
  ),
})

export type StartOnDemandAuditTaskRequest = typeof StartOnDemandAuditTaskRequestSchema.infer

export const StartThingRegistrationTaskRequestSchema = type({
  templateBody: type(TemplateBodySchema).and(
    type('unknown').describe('The provisioning template.'),
  ),
  inputFileBucket: type(RegistryS3BucketNameSchema).and(
    type('unknown').describe('The S3 bucket that contains the input file.'),
  ),
  inputFileKey: type(RegistryS3KeyNameSchema).and(
    type('unknown').describe(
      'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe('The IAM role ARN that grants permission the input file.'),
  ),
})

export type StartThingRegistrationTaskRequest = typeof StartThingRegistrationTaskRequestSchema.infer

export const StopThingRegistrationTaskRequestSchema = type({})

export type StopThingRegistrationTaskRequest = typeof StopThingRegistrationTaskRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  tags: type(TagListSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestAuthorizationRequestSchema = type({
  'principal?': type(PrincipalSchema).and(
    type('unknown').describe(
      'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
    ),
  ),
  'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
    type('unknown').describe('The Cognito identity pool ID.'),
  ),
  authInfos: type(AuthInfosSchema).and(
    type('unknown').describe(
      'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
    ),
  ),
  'policyNamesToAdd?': type(PolicyNamesSchema).and(
    type('unknown').describe(
      'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
    ),
  ),
  'policyNamesToSkip?': type(PolicyNamesSchema).and(
    type('unknown').describe(
      'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
    ),
  ),
})

export type TestAuthorizationRequest = typeof TestAuthorizationRequestSchema.infer

export const TokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6144 || ctx.mustBe('at most 6144 characters'))

export type Token = typeof TokenSchema.infer

export const TokenSignatureSchema = type('string')
  .and(/[A-Za-z0-9+\/]+={0,2}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2560 || ctx.mustBe('at most 2560 characters'))

export type TokenSignature = typeof TokenSignatureSchema.infer

export const TlsContextSchema = type({
  'serverName?': type(ServerNameSchema).and(
    type('unknown').describe(
      'The value of the <code>serverName</code> key in a TLS authorization request.',
    ),
  ),
}).describe('Specifies the TLS context to use for the test authorizer request.')

export type TlsContext = typeof TlsContextSchema.infer

export const TestInvokeAuthorizerRequestSchema = type({
  'token?': type(TokenSchema).and(
    type('unknown').describe('The token returned by your custom authentication service.'),
  ),
  'tokenSignature?': type(TokenSignatureSchema).and(
    type('unknown').describe(
      "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
    ),
  ),
  'httpContext?': type(HttpContextSchema).and(
    type('unknown').describe('Specifies a test HTTP authorization request.'),
  ),
  'mqttContext?': type(MqttContextSchema).and(
    type('unknown').describe('Specifies a test MQTT authorization request.'),
  ),
  'tlsContext?': type(TlsContextSchema).and(
    type('unknown').describe('Specifies a test TLS authorization request.'),
  ),
})

export type TestInvokeAuthorizerRequest = typeof TestInvokeAuthorizerRequestSchema.infer

export const ThingGroupListSchema = type(ThingGroupNameSchema).array()

export type ThingGroupList = typeof ThingGroupListSchema.infer

export const TransferCertificateRequestSchema = type({
  'transferMessage?': type(MessageSchema).and(type('unknown').describe('The transfer message.')),
}).describe('The input for the TransferCertificate operation.')

export type TransferCertificateRequest = typeof TransferCertificateRequestSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('A list of the keys of the tags to be removed from the resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccountAuditConfigurationRequestSchema = type({
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
    ),
  ),
  'auditNotificationTargetConfigurations?': type(AuditNotificationTargetConfigurationsSchema).and(
    type('unknown').describe(
      'Information about the targets to which audit notifications are sent.',
    ),
  ),
  'auditCheckConfigurations?': type(AuditCheckConfigurationsSchema).and(
    type('unknown').describe(
      "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
    ),
  ),
})

export type UpdateAccountAuditConfigurationRequest =
  typeof UpdateAccountAuditConfigurationRequestSchema.infer

export const UpdateAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  'expirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
    ),
  ),
  'suppressIndefinitely?': type(SuppressIndefinitelySchema).and(
    type('unknown').describe(' Indicates whether a suppression should exist indefinitely or not. '),
  ),
  'description?': type(AuditDescriptionSchema).and(
    type('unknown').describe(' The description of the audit suppression. '),
  ),
})

export type UpdateAuditSuppressionRequest = typeof UpdateAuditSuppressionRequestSchema.infer

export const UpdateAuthorizerRequestSchema = type({
  'authorizerFunctionArn?': type(AuthorizerFunctionArnSchema).and(
    type('unknown').describe("The ARN of the authorizer's Lambda function."),
  ),
  'tokenKeyName?': type(TokenKeyNameSchema).and(
    type('unknown').describe('The key used to extract the token from the HTTP headers. '),
  ),
  'tokenSigningPublicKeys?': type(PublicKeyMapSchema).and(
    type('unknown').describe('The public keys used to verify the token signature.'),
  ),
  'status?': type(AuthorizerStatusSchema).and(
    type('unknown').describe('The status of the update authorizer request.'),
  ),
  'enableCachingForHttp?': type(EnableCachingForHttpSchema).and(
    type('unknown').describe(
      'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
    ),
  ),
})

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequestSchema.infer

export const UpdateBillingGroupRequestSchema = type({
  billingGroupProperties: type(BillingGroupPropertiesSchema).and(
    type('unknown').describe('The properties of the billing group.'),
  ),
  'expectedVersion?': type(OptionalVersionSchema).and(
    type('unknown').describe(
      'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
    ),
  ),
})

export type UpdateBillingGroupRequest = typeof UpdateBillingGroupRequestSchema.infer

export const UpdateCACertificateRequestSchema = type({
  'registrationConfig?': type(RegistrationConfigSchema).and(
    type('unknown').describe('Information about the registration configuration.'),
  ),
  'removeAutoRegistration?': type(RemoveAutoRegistrationSchema).and(
    type('unknown').describe('If true, removes auto registration.'),
  ),
}).describe('The input to the UpdateCACertificate operation.')

export type UpdateCACertificateRequest = typeof UpdateCACertificateRequestSchema.infer

export const UpdateCertificateRequestSchema = type({}).describe(
  'The input for the UpdateCertificate operation.',
)

export type UpdateCertificateRequest = typeof UpdateCertificateRequestSchema.infer

export const UpdateCustomMetricRequestSchema = type({
  displayName: type(CustomMetricDisplayNameSchema).and(
    type('unknown').describe(
      " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
    ),
  ),
})

export type UpdateCustomMetricRequest = typeof UpdateCustomMetricRequestSchema.infer

export const UpdateDimensionRequestSchema = type({
  stringValues: type(DimensionStringValuesSchema).and(
    type('unknown').describe(
      'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
    ),
  ),
})

export type UpdateDimensionRequest = typeof UpdateDimensionRequestSchema.infer

export const UpdateDomainConfigurationRequestSchema = type({
  'authorizerConfig?': type(AuthorizerConfigSchema).and(
    type('unknown').describe('An object that specifies the authorization service for a domain.'),
  ),
  'domainConfigurationStatus?': type(DomainConfigurationStatusSchema).and(
    type('unknown').describe('The status to which the domain configuration should be updated.'),
  ),
  'removeAuthorizerConfig?': type(RemoveAuthorizerConfigSchema).and(
    type('unknown').describe('Removes the authorization configuration from a domain.'),
  ),
})

export type UpdateDomainConfigurationRequest = typeof UpdateDomainConfigurationRequestSchema.infer

export const UpdateDynamicThingGroupRequestSchema = type({
  thingGroupProperties: type(ThingGroupPropertiesSchema).and(
    type('unknown').describe('The dynamic thing group properties to update.'),
  ),
  'expectedVersion?': type(OptionalVersionSchema).and(
    type('unknown').describe('The expected version of the dynamic thing group to update.'),
  ),
  'indexName?': type(IndexNameSchema).and(
    type('unknown').describe(
      '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
    ),
  ),
  'queryString?': type(QueryStringSchema).and(
    type('unknown').describe('The dynamic thing group search query string to update.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe(
      '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
    ),
  ),
})

export type UpdateDynamicThingGroupRequest = typeof UpdateDynamicThingGroupRequestSchema.infer

export const UpdateEventConfigurationsRequestSchema = type({
  'eventConfigurations?': type(EventConfigurationsSchema).and(
    type('unknown').describe('The new event configuration values.'),
  ),
})

export type UpdateEventConfigurationsRequest = typeof UpdateEventConfigurationsRequestSchema.infer

export const UpdateFleetMetricRequestSchema = type({
  'queryString?': type(QueryStringSchema).and(type('unknown').describe('The search query string.')),
  'aggregationType?': type(AggregationTypeSchema).and(
    type('unknown').describe('The type of the aggregation query.'),
  ),
  'period?': type(FleetMetricPeriodSchema).and(
    type('unknown').describe(
      'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
    ),
  ),
  'aggregationField?': type(AggregationFieldSchema).and(
    type('unknown').describe('The field to aggregate.'),
  ),
  'description?': type(FleetMetricDescriptionSchema).and(
    type('unknown').describe('The description of the fleet metric.'),
  ),
  'queryVersion?': type(QueryVersionSchema).and(
    type('unknown').describe('The version of the query.'),
  ),
  indexName: type(IndexNameSchema).and(
    type('unknown').describe('The name of the index to search.'),
  ),
  'unit?': type(FleetMetricUnitSchema).and(
    type('unknown').describe(
      'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
    ),
  ),
  'expectedVersion?': type(OptionalVersionSchema).and(
    type('unknown').describe('The expected version of the fleet metric record in the registry.'),
  ),
})

export type UpdateFleetMetricRequest = typeof UpdateFleetMetricRequestSchema.infer

export const UpdateIndexingConfigurationRequestSchema = type({
  'thingIndexingConfiguration?': type(ThingIndexingConfigurationSchema).and(
    type('unknown').describe('Thing indexing configuration.'),
  ),
  'thingGroupIndexingConfiguration?': type(ThingGroupIndexingConfigurationSchema).and(
    type('unknown').describe('Thing group indexing configuration.'),
  ),
})

export type UpdateIndexingConfigurationRequest =
  typeof UpdateIndexingConfigurationRequestSchema.infer

export const UpdateJobRequestSchema = type({
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
  'presignedUrlConfig?': type(PresignedUrlConfigSchema).and(
    type('unknown').describe('Configuration information for pre-signed S3 URLs.'),
  ),
  'jobExecutionsRolloutConfig?': type(JobExecutionsRolloutConfigSchema).and(
    type('unknown').describe('Allows you to create a staged rollout of the job.'),
  ),
  'abortConfig?': type(AbortConfigSchema).and(
    type('unknown').describe('Allows you to create criteria to abort a job.'),
  ),
  'timeoutConfig?': type(TimeoutConfigSchema).and(
    type('unknown').describe(
      'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>. ',
    ),
  ),
  'jobExecutionsRetryConfig?': type(JobExecutionsRetryConfigSchema).and(
    type('unknown').describe('Allows you to create the criteria to retry a job.'),
  ),
})

export type UpdateJobRequest = typeof UpdateJobRequestSchema.infer

export const UpdateMitigationActionRequestSchema = type({
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that is used to apply the mitigation action.',
    ),
  ),
  'actionParams?': type(MitigationActionParamsSchema).and(
    type('unknown').describe('Defines the type of action and the parameters for that action.'),
  ),
})

export type UpdateMitigationActionRequest = typeof UpdateMitigationActionRequestSchema.infer

export const UpdateProvisioningTemplateRequestSchema = type({
  'description?': type(TemplateDescriptionSchema).and(
    type('unknown').describe('The description of the provisioning template.'),
  ),
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True to enable the provisioning template, otherwise false.'),
  ),
  'defaultVersionId?': type(TemplateVersionIdSchema).and(
    type('unknown').describe('The ID of the default provisioning template version.'),
  ),
  'provisioningRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
    ),
  ),
  'preProvisioningHook?': type(ProvisioningHookSchema).and(
    type('unknown').describe(
      'Updates the pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
    ),
  ),
  'removePreProvisioningHook?': type(RemoveHookSchema).and(
    type('unknown').describe('Removes pre-provisioning hook template.'),
  ),
})

export type UpdateProvisioningTemplateRequest = typeof UpdateProvisioningTemplateRequestSchema.infer

export const UpdateRoleAliasRequestSchema = type({
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The role ARN.')),
  'credentialDurationSeconds?': type(CredentialDurationSecondsSchema).and(
    type('unknown').describe(
      '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
    ),
  ),
})

export type UpdateRoleAliasRequest = typeof UpdateRoleAliasRequestSchema.infer

export const UpdateScheduledAuditRequestSchema = type({
  'frequency?': type(AuditFrequencySchema).and(
    type('unknown').describe(
      'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
    ),
  ),
  'dayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe(
      'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
    ),
  ),
  'dayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe(
      'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
    ),
  ),
  'targetCheckNames?': type(TargetAuditCheckNamesSchema).and(
    type('unknown').describe(
      'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
    ),
  ),
})

export type UpdateScheduledAuditRequest = typeof UpdateScheduledAuditRequestSchema.infer

export const UpdateSecurityProfileRequestSchema = type({
  'securityProfileDescription?': type(SecurityProfileDescriptionSchema).and(
    type('unknown').describe('A description of the security profile.'),
  ),
  'behaviors?': type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
  'alertTargets?': type(AlertTargetsSchema).and(
    type('unknown').describe('Where the alerts are sent. (Alerts are always sent to the console.)'),
  ),
  'additionalMetricsToRetain?': type(AdditionalMetricsToRetainListSchema).and(
    type('unknown').describe(
      "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
    ),
  ),
  'additionalMetricsToRetainV2?': type(AdditionalMetricsToRetainV2ListSchema).and(
    type('unknown').describe(
      "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
    ),
  ),
  'deleteBehaviors?': type(DeleteBehaviorsSchema).and(
    type('unknown').describe(
      'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
    ),
  ),
  'deleteAlertTargets?': type(DeleteAlertTargetsSchema).and(
    type('unknown').describe(
      'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
    ),
  ),
  'deleteAdditionalMetricsToRetain?': type(DeleteAdditionalMetricsToRetainSchema).and(
    type('unknown').describe(
      'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
    ),
  ),
})

export type UpdateSecurityProfileRequest = typeof UpdateSecurityProfileRequestSchema.infer

export const UpdateStreamRequestSchema = type({
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('The description of the stream.'),
  ),
  'files?': type(StreamFilesSchema).and(
    type('unknown').describe('The files associated with the stream.'),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role that allows the IoT service principal assumes to access your S3 files.',
    ),
  ),
})

export type UpdateStreamRequest = typeof UpdateStreamRequestSchema.infer

export const UpdateThingGroupRequestSchema = type({
  thingGroupProperties: type(ThingGroupPropertiesSchema).and(
    type('unknown').describe('The thing group properties.'),
  ),
  'expectedVersion?': type(OptionalVersionSchema).and(
    type('unknown').describe(
      'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
    ),
  ),
})

export type UpdateThingGroupRequest = typeof UpdateThingGroupRequestSchema.infer

export const UpdateThingGroupsForThingRequestSchema = type({
  'thingName?': type(ThingNameSchema).and(
    type('unknown').describe('The thing whose group memberships will be updated.'),
  ),
  'thingGroupsToAdd?': type(ThingGroupListSchema).and(
    type('unknown').describe('The groups to which the thing will be added.'),
  ),
  'thingGroupsToRemove?': type(ThingGroupListSchema).and(
    type('unknown').describe('The groups from which the thing will be removed.'),
  ),
  'overrideDynamicGroups?': type(OverrideDynamicGroupsSchema).and(
    type('unknown').describe(
      'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
    ),
  ),
})

export type UpdateThingGroupsForThingRequest = typeof UpdateThingGroupsForThingRequestSchema.infer

export const UpdateThingRequestSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type.'),
  ),
  'attributePayload?': type(AttributePayloadSchema).and(
    type('unknown').describe(
      '<p>A list of thing attributes, a JSON string containing name-value pairs. For example:</p> <p> <code>{\\"attributes\\":{\\"name1\\":\\"value2\\"}}</code> </p> <p>This data is used to add new attributes or update existing attributes.</p>',
    ),
  ),
  'expectedVersion?': type(OptionalVersionSchema).and(
    type('unknown').describe(
      'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
    ),
  ),
  'removeThingType?': type(RemoveThingTypeSchema).and(
    type('unknown').describe(
      'Remove a thing type association. If <b>true</b>, the association is removed.',
    ),
  ),
}).describe('The input for the UpdateThing operation.')

export type UpdateThingRequest = typeof UpdateThingRequestSchema.infer

export const UpdateTopicRuleDestinationRequestSchema = type({
  arn: type(AwsArnSchema).and(type('unknown').describe('The ARN of the topic rule destination.')),
  status: type(TopicRuleDestinationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
    ),
  ),
})

export type UpdateTopicRuleDestinationRequest = typeof UpdateTopicRuleDestinationRequestSchema.infer

export const ValidateSecurityProfileBehaviorsRequestSchema = type({
  behaviors: type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
})

export type ValidateSecurityProfileBehaviorsRequest =
  typeof ValidateSecurityProfileBehaviorsRequestSchema.infer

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

export const patchAcceptCertificateTransferCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const putBillingGroupsAddThingToBillingGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'billingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
        ),
      'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to be added to the billing group.'),
      'thingArn?': type('string').describe(
        'The ARN of the thing to be added to the billing group.',
      ),
    })['~standard'],
  },
  response: { '~standard': AddThingToBillingGroupResponseSchema['~standard'] },
})

export const getBillingGroupsBillingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeBillingGroupResponseSchema['~standard'] },
})

export const postBillingGroupsBillingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'billingGroupProperties?': type({
        'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
          type('unknown').describe('The description of the billing group.'),
        ),
      }).describe('The properties of a billing group.'),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the billing group.'),
    })['~standard'],
  },
  response: { '~standard': CreateBillingGroupResponseSchema['~standard'] },
})

export const deleteBillingGroupsBillingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteBillingGroupResponseSchema['~standard'] },
})

export const patchBillingGroupsBillingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      billingGroupProperties: type({
        'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
          type('unknown').describe('The description of the billing group.'),
        ),
      }).describe('The properties of a billing group.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateBillingGroupResponseSchema['~standard'] },
})

export const getBillingGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'namePrefixFilter?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBillingGroupsResponseSchema['~standard'] },
})

export const getBillingGroupsBillingGroupNameThingsHandler = defineHandler({
  param: {
    '~standard': type({
      billingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingsInBillingGroupResponseSchema['~standard'] },
})

export const putBillingGroupsRemoveThingFromBillingGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'billingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the billing group.'),
      'billingGroupArn?': type('string').describe('The ARN of the billing group.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to be removed from the billing group.'),
      'thingArn?': type('string').describe(
        'The ARN of the thing to be removed from the billing group.',
      ),
    })['~standard'],
  },
  response: { '~standard': RemoveThingFromBillingGroupResponseSchema['~standard'] },
})

export const putThingGroupsAddThingToThingGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the group to which you are adding a thing.'),
      'thingGroupArn?': type('string').describe(
        'The ARN of the group to which you are adding a thing.',
      ),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to add to a group.'),
      'thingArn?': type('string').describe('The ARN of the thing to add to a group.'),
      'overrideDynamicGroups?': type('boolean').describe(
        'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      ),
    })['~standard'],
  },
  response: { '~standard': AddThingToThingGroupResponseSchema['~standard'] },
})

export const getThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeThingGroupResponseSchema['~standard'] },
})

export const postThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'parentGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the parent thing group.'),
      'thingGroupProperties?': type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the thing group.'),
    })['~standard'],
  },
  response: { '~standard': CreateThingGroupResponseSchema['~standard'] },
})

export const deleteThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteThingGroupResponseSchema['~standard'] },
})

export const patchThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      thingGroupProperties: type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateThingGroupResponseSchema['~standard'] },
})

export const getThingGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'parentGroup?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'namePrefixFilter?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingGroupsResponseSchema['~standard'] },
})

export const getThingGroupsThingGroupNameThingsHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingsInThingGroupResponseSchema['~standard'] },
})

export const putThingGroupsRemoveThingFromThingGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The group name.'),
      'thingGroupArn?': type('string').describe('The group ARN.'),
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing to remove from the group.'),
      'thingArn?': type('string').describe('The ARN of the thing to remove from the group.'),
    })['~standard'],
  },
  response: { '~standard': RemoveThingFromThingGroupResponseSchema['~standard'] },
})

export const putThingGroupsUpdateThingGroupsForThingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The thing whose group memberships will be updated.'),
      'thingGroupsToAdd?': type(ThingGroupNameSchema)
        .array()
        .describe('The groups to which the thing will be added.'),
      'thingGroupsToRemove?': type(ThingGroupNameSchema)
        .array()
        .describe('The groups from which the thing will be removed.'),
      'overrideDynamicGroups?': type('boolean').describe(
        'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateThingGroupsForThingResponseSchema['~standard'] },
})

export const postJobsJobIdTargetsHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      targets: type(type(TargetArnSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of thing group ARNs that define the targets of the job.'),
      'comment?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe(
          'An optional comment string describing why the job was associated with the targets.',
        ),
    })['~standard'],
  },
  response: { '~standard': AssociateTargetsWithJobResponseSchema['~standard'] },
})

export const putJobsJobIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'reasonCode?': type('string')
        .and(/[\p{Upper}\p{Digit}_]+/u)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('(Optional)A reason code string that explains why the job was canceled.'),
      'comment?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('An optional comment string describing why the job was canceled.'),
    })['~standard'],
  },
  response: { '~standard': CancelJobResponseSchema['~standard'] },
})

export const getJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeJobResponseSchema['~standard'] },
})

export const putJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      targets: type(type(TargetArnSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of things and thing groups to which the job should be sent.'),
      'documentSource?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))
        .describe(
          "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        ),
      'document?': type('string')
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe(
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        ),
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A short text description of the job.'),
      'presignedUrlConfig?': type({
        'roleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
        'expiresInSec?': type(ExpiresInSecSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      }).describe('Configuration for pre-signed S3 URLs.'),
      'targetSelection?': type("'CONTINUOUS' | 'SNAPSHOT'").describe(
        '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
      ),
      'jobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
          type('unknown').describe(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
        'exponentialRate?': type(ExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      }).describe('Allows you to create a staged rollout of a job.'),
      'abortConfig?': type({
        'criteriaList?': type(AbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'timeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      'tags?': type(TagSchema).array().describe('Metadata which can be used to manage the job.'),
      'namespaceId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .describe(
          '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        ),
      'jobTemplateArn?': type('string')
        .and(/^arn:[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the job template used to create the job.'),
      'jobExecutionsRetryConfig?': type({
        'criteriaList?': type(RetryCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
          ),
        ),
      }).describe(
        'The configuration that determines how many retries are allowed for each failure type for a job.',
      ),
      'documentParameters?': type({ '[string]': ParameterValueSchema }).describe(
        "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
      ),
      'schedulingConfig?': type({
        'startTime?': type(StringDateTimeSchema).and(
          type('unknown').describe(
            'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
        'endTime?': type(StringDateTimeSchema).and(
          type('unknown').describe(
            'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
        'endBehavior?': type(JobEndBehaviorSchema).and(
          type('unknown').describe(
            'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
          ),
        ),
        'maintenanceWindows?': type(MaintenanceWindowsSchema).and(
          type('unknown').describe(
            'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
          ),
        ),
      }).describe(
        'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateJobResponseSchema['~standard'] },
})

export const deleteJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A short text description of the job.'),
      'presignedUrlConfig?': type({
        'roleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
        'expiresInSec?': type(ExpiresInSecSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      }).describe('Configuration for pre-signed S3 URLs.'),
      'jobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
          type('unknown').describe(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
        'exponentialRate?': type(ExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      }).describe('Allows you to create a staged rollout of a job.'),
      'abortConfig?': type({
        'criteriaList?': type(AbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'timeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      'jobExecutionsRetryConfig?': type({
        'criteriaList?': type(RetryCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
          ),
        ),
      }).describe(
        'The configuration that determines how many retries are allowed for each failure type for a job.',
      ),
    })['~standard'],
  },
})

export const getJobsJobIdJobDocumentHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetJobDocumentResponseSchema['~standard'] },
})

export const getJobsJobIdThingsHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'status?':
        "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobExecutionsForJobResponseSchema['~standard'] },
})

export const getJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'IN_PROGRESS' | 'CANCELED' | 'COMPLETED' | 'DELETION_IN_PROGRESS' | 'SCHEDULED'",
      'targetSelection?': "'CONTINUOUS' | 'SNAPSHOT'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingGroupId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const putTargetPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      target: type('string').describe(
        'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      ),
    })['~standard'],
  },
})

export const postTargetPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      target: type('string').describe('The target from which the policy will be detached.'),
    })['~standard'],
  },
})

export const putPrincipalPoliciesPolicyNameXAmznIotPrincipalHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-iot-principal': 'string',
    })['~standard'],
  },
})

export const deletePrincipalPoliciesPolicyNameXAmznIotPrincipalHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-iot-principal': 'string',
    })['~standard'],
  },
})

export const putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler =
  defineHandler({
    param: {
      '~standard': type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: { '~standard': type({ securityProfileTargetArn: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': AttachSecurityProfileResponseSchema['~standard'] },
  })

export const deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler =
  defineHandler({
    param: {
      '~standard': type({
        securityProfileName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: { '~standard': type({ securityProfileTargetArn: 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': DetachSecurityProfileResponseSchema['~standard'] },
  })

export const getSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      securityProfileName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeSecurityProfileResponseSchema['~standard'] },
})

export const postSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      securityProfileName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'securityProfileDescription?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A description of the security profile.'),
      'behaviors?': type(type(BehaviorSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      'alertTargets?': type({ '[string]': AlertTargetSchema }).describe(
        'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
      ),
      'additionalMetricsToRetain?': type(BehaviorMetricSchema)
        .array()
        .describe(
          "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
        ),
      'additionalMetricsToRetainV2?': type(MetricToRetainSchema)
        .array()
        .describe(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the security profile.'),
    })['~standard'],
  },
  response: { '~standard': CreateSecurityProfileResponseSchema['~standard'] },
})

export const deleteSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      securityProfileName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSecurityProfileResponseSchema['~standard'] },
})

export const patchSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: {
    '~standard': type({
      securityProfileName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'securityProfileDescription?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('A description of the security profile.'),
      'behaviors?': type(type(BehaviorSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
      'alertTargets?': type({ '[string]': AlertTargetSchema }).describe(
        'Where the alerts are sent. (Alerts are always sent to the console.)',
      ),
      'additionalMetricsToRetain?': type(BehaviorMetricSchema)
        .array()
        .describe(
          "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
        ),
      'additionalMetricsToRetainV2?': type(MetricToRetainSchema)
        .array()
        .describe(
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        ),
      'deleteBehaviors?': type('boolean').describe(
        'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
      ),
      'deleteAlertTargets?': type('boolean').describe(
        'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
      ),
      'deleteAdditionalMetricsToRetain?': type('boolean').describe(
        'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateSecurityProfileResponseSchema['~standard'] },
})

export const getSecurityProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'dimensionName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'metricName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSecurityProfilesResponseSchema['~standard'] },
})

export const getSecurityProfilesSecurityProfileNameTargetsHandler = defineHandler({
  param: {
    '~standard': type({
      securityProfileName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetsForSecurityProfileResponseSchema['~standard'] },
})

export const putThingsThingNamePrincipalsXAmznPrincipalHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-principal': 'string',
    })['~standard'],
  },
  response: { '~standard': AttachThingPrincipalResponseSchema['~standard'] },
})

export const deleteThingsThingNamePrincipalsXAmznPrincipalHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-principal': 'string',
    })['~standard'],
  },
  response: { '~standard': DetachThingPrincipalResponseSchema['~standard'] },
})

export const putThingsThingNameJobsJobIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'expectedVersion?': type('number.integer').describe(
        '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
      ),
      'statusDetails?': type({ '[string]': DetailsValueSchema }).describe(
        'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
      ),
    })['~standard'],
  },
})

export const getThingsThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeThingResponseSchema['~standard'] },
})

export const postThingsThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingTypeName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing type associated with the new thing.'),
      'attributePayload?': type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          ),
        ),
        'merge?': type(FlagSchema).and(
          type('unknown').describe(
            '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
          ),
        ),
      }).describe('The attribute payload.'),
      'billingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the billing group the thing will be added to.'),
    })['~standard'],
  },
  response: { '~standard': CreateThingResponseSchema['~standard'] },
})

export const deleteThingsThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteThingResponseSchema['~standard'] },
})

export const patchThingsThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingTypeName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the thing type.'),
      'attributePayload?': type({
        'attributes?': type(AttributesSchema).and(
          type('unknown').describe(
            '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          ),
        ),
        'merge?': type(FlagSchema).and(
          type('unknown').describe(
            '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
          ),
        ),
      }).describe('The attribute payload.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
      ),
      'removeThingType?': type('boolean').describe(
        'Remove a thing type association. If <b>true</b>, the association is removed.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateThingResponseSchema['~standard'] },
})

export const deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      executionNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getThingsThingNameJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'executionNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeJobExecutionResponseSchema['~standard'] },
})

export const getThingsThingNameJobsHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'status?':
        "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      'jobId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobExecutionsForThingResponseSchema['~standard'] },
})

export const getThingsThingNameThingGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingGroupsForThingResponseSchema['~standard'] },
})

export const getThingsThingNamePrincipalsHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingPrincipalsResponseSchema['~standard'] },
})

export const getThingsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'attributeName?': type('string')
        .and(/[a-zA-Z0-9_.,@\/:#-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'attributeValue?': type('string')
        .and(/[a-zA-Z0-9_.,@\/:#-]*/)
        .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters')),
      'thingTypeName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'usePrefixAttributeValue?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingsResponseSchema['~standard'] },
})

export const postThingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe(
          'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
        ),
      'parameters?': type({ '[string]': ValueSchema }).describe(
        'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
      ),
    })['~standard'],
  },
  response: { '~standard': RegisterThingResponseSchema['~standard'] },
})

export const putAuditMitigationactionsTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelAuditMitigationActionsTaskResponseSchema['~standard'] },
})

export const putAuditTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelAuditTaskResponseSchema['~standard'] },
})

export const postAuditSuppressionsCreateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      checkName: type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      resourceIdentifier: type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(' The epoch timestamp in seconds at which this suppression expires. '),
      'suppressIndefinitely?': type('boolean').describe(
        ' Indicates whether a suppression should exist indefinitely or not. ',
      ),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the audit suppression. '),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateAuditSuppressionResponseSchema['~standard'] },
})

export const getAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: {
    '~standard': type({
      scheduledAuditName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeScheduledAuditResponseSchema['~standard'] },
})

export const postAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: {
    '~standard': type({
      scheduledAuditName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      frequency: type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'").describe(
        'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      ),
      'dayOfMonth?': type('string')
        .and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
        .describe(
          'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        ),
      'dayOfWeek?': type("'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'").describe(
        'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
      ),
      targetCheckNames: type(AuditCheckNameSchema)
        .array()
        .describe(
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the scheduled audit.'),
    })['~standard'],
  },
  response: { '~standard': CreateScheduledAuditResponseSchema['~standard'] },
})

export const deleteAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: {
    '~standard': type({
      scheduledAuditName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteScheduledAuditResponseSchema['~standard'] },
})

export const patchAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: {
    '~standard': type({
      scheduledAuditName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'frequency?': type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'").describe(
        'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      ),
      'dayOfMonth?': type('string')
        .and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
        .describe(
          'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
        ),
      'dayOfWeek?': type("'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'").describe(
        'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
      ),
      'targetCheckNames?': type(AuditCheckNameSchema)
        .array()
        .describe(
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateScheduledAuditResponseSchema['~standard'] },
})

export const getAuditConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAccountAuditConfigurationResponseSchema['~standard'] },
})

export const deleteAuditConfigurationHandler = defineHandler({
  query: {
    '~standard': type({
      'deleteScheduledAudits?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAccountAuditConfigurationResponseSchema['~standard'] },
})

export const patchAuditConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
        ),
      'auditNotificationTargetConfigurations?': type({
        '[string]': AuditNotificationTargetSchema,
      }).describe('Information about the targets to which audit notifications are sent.'),
      'auditCheckConfigurations?': type({ '[string]': AuditCheckConfigurationSchema }).describe(
        "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAccountAuditConfigurationResponseSchema['~standard'] },
})

export const postAuditSuppressionsDeleteHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      checkName: type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      resourceIdentifier: type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
    })['~standard'],
  },
  response: { '~standard': DeleteAuditSuppressionResponseSchema['~standard'] },
})

export const getAuditFindingsFindingIdHandler = defineHandler({
  param: {
    '~standard': type({
      findingId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAuditFindingResponseSchema['~standard'] },
})

export const getAuditMitigationactionsTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAuditMitigationActionsTaskResponseSchema['~standard'] },
})

export const postAuditMitigationactionsTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      target: type({
        'auditTaskId?': type(AuditTaskIdSchema).and(
          type('unknown').describe(
            'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
          ),
        ),
        'findingIds?': type(FindingIdsSchema).and(
          type('unknown').describe(
            'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
          ),
        ),
        'auditCheckToReasonCodeFilter?': type(AuditCheckToReasonCodeFilterSchema).and(
          type('unknown').describe(
            'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
          ),
        ),
      }).describe(
        'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
      ),
      auditCheckToActionsMapping: type({ '[string]': MitigationActionNameListSchema }).describe(
        'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
      ),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
        ),
    })['~standard'],
  },
  response: { '~standard': StartAuditMitigationActionsTaskResponseSchema['~standard'] },
})

export const postAuditSuppressionsDescribeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      checkName: type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      resourceIdentifier: type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
    })['~standard'],
  },
  response: { '~standard': DescribeAuditSuppressionResponseSchema['~standard'] },
})

export const getAuditTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAuditTaskResponseSchema['~standard'] },
})

export const postAuditFindingsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'taskId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
        ),
      'checkName?': type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      'resourceIdentifier?': type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        'The maximum number of results to return at one time. The default is 25.',
      ),
      'nextToken?': type('string').describe('The token for the next set of results.'),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      ),
      'listSuppressedFindings?': type('boolean').describe(
        " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
      ),
    })['~standard'],
  },
  response: { '~standard': ListAuditFindingsResponseSchema['~standard'] },
})

export const getAuditMitigationactionsExecutionsTaskIdFindingIdHandler = defineHandler({
  query: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'actionStatus?':
        "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'SKIPPED' | 'PENDING'",
      findingId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAuditMitigationActionsExecutionsResponseSchema['~standard'] },
})

export const getAuditMitigationactionsTasksStartTimeEndTimeHandler = defineHandler({
  query: {
    '~standard': type({
      'auditTaskId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'findingId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'taskStatus?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAuditMitigationActionsTasksResponseSchema['~standard'] },
})

export const postAuditSuppressionsListHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'checkName?': type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      'resourceIdentifier?': type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
      'ascendingOrder?': type('boolean').describe(
        " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
      ),
      'nextToken?': type('string').describe(' The token for the next set of results. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        ' The maximum number of results to return at one time. The default is 25. ',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAuditSuppressionsResponseSchema['~standard'] },
})

export const getAuditTasksStartTimeEndTimeHandler = defineHandler({
  query: {
    '~standard': type({
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'taskType?': "'ON_DEMAND_AUDIT_TASK' | 'SCHEDULED_AUDIT_TASK'",
      'taskStatus?': "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAuditTasksResponseSchema['~standard'] },
})

export const getAuditRelatedResourcesFindingIdHandler = defineHandler({
  query: {
    '~standard': type({
      findingId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRelatedResourcesForAuditFindingResponseSchema['~standard'] },
})

export const getAuditScheduledauditsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListScheduledAuditsResponseSchema['~standard'] },
})

export const postAuditTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      targetCheckNames: type(AuditCheckNameSchema)
        .array()
        .describe(
          'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
        ),
    })['~standard'],
  },
  response: { '~standard': StartOnDemandAuditTaskResponseSchema['~standard'] },
})

export const patchAuditSuppressionsUpdateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      checkName: type('string').describe(
        'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      ),
      resourceIdentifier: type({
        'deviceCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe('The ID of the certificate attached to the resource.'),
        ),
        'caCertificateId?': type(CertificateIdSchema).and(
          type('unknown').describe(
            'The ID of the CA certificate used to authorize the certificate.',
          ),
        ),
        'cognitoIdentityPoolId?': type(CognitoIdentityPoolIdSchema).and(
          type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
        ),
        'clientId?': type(ClientIdSchema).and(type('unknown').describe('The client ID.')),
        'policyVersionIdentifier?': type(PolicyVersionIdentifierSchema).and(
          type('unknown').describe('The version of the policy associated with the resource.'),
        ),
        'account?': type(AwsAccountIdSchema).and(
          type('unknown').describe('The account with which the resource is associated.'),
        ),
        'iamRoleArn?': type(RoleArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that has overly permissive actions.'),
        ),
        'roleAliasArn?': type(RoleAliasArnSchema).and(
          type('unknown').describe('The ARN of the role alias that has overly permissive actions.'),
        ),
        'issuerCertificateIdentifier?': type(IssuerCertificateIdentifierSchema).and(
          type('unknown').describe('The issuer certificate identifier.'),
        ),
        'deviceCertificateArn?': type(CertificateArnSchema).and(
          type('unknown').describe('The ARN of the identified device certificate.'),
        ),
      }).describe('Information that identifies the noncompliant resource.'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
      ),
      'suppressIndefinitely?': type('boolean').describe(
        ' Indicates whether a suppression should exist indefinitely or not. ',
      ),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description of the audit suppression. '),
    })['~standard'],
  },
  response: { '~standard': UpdateAuditSuppressionResponseSchema['~standard'] },
})

export const patchCancelCertificateTransferCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const putDetectMitigationactionsTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelDetectMitigationActionsTaskResponseSchema['~standard'] },
})

export const getDetectMitigationactionsTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDetectMitigationActionsTaskResponseSchema['~standard'] },
})

export const putDetectMitigationactionsTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      target: type({
        'violationIds?': type(TargetViolationIdsForDetectMitigationActionsSchema).and(
          type('unknown').describe(' The unique identifiers of the violations. '),
        ),
        'securityProfileName?': type(SecurityProfileNameSchema).and(
          type('unknown').describe(' The name of the security profile. '),
        ),
        'behaviorName?': type(BehaviorNameSchema).and(
          type('unknown').describe(' The name of the behavior. '),
        ),
      }).describe(' The target of a mitigation action task. '),
      actions: type(type(MitigationActionNameSchema).array())
        .and(type('1 <= unknown[] <= 5'))
        .describe(' The actions to be performed when a device has unexpected behavior. '),
      'violationEventOccurrenceRange?': type({
        'startTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' The start date and time of a time period in which violation events occurred. ',
          ),
        ),
        'endTime?': type(TimestampSchema).and(
          type('unknown').describe(
            ' The end date and time of a time period in which violation events occurred. ',
          ),
        ),
      }).describe(' Specifies the time period of which violation events occurred between. '),
      'includeOnlyActiveViolations?': type('boolean').describe(
        ' Specifies to list only active violations. ',
      ),
      'includeSuppressedAlerts?': type('boolean').describe(
        ' Specifies to include suppressed alerts. ',
      ),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        ),
    })['~standard'],
  },
  response: { '~standard': StartDetectMitigationActionsTaskResponseSchema['~standard'] },
})

export const getDetectMitigationactionsExecutionsHandler = defineHandler({
  query: {
    '~standard': type({
      'taskId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'violationId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDetectMitigationActionsExecutionsResponseSchema['~standard'] },
})

export const getDetectMitigationactionsTasksStartTimeEndTimeHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDetectMitigationActionsTasksResponseSchema['~standard'] },
})

export const getDefaultAuthorizerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDefaultAuthorizerResponseSchema['~standard'] },
})

export const postDefaultAuthorizerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The authorizer name.'),
    })['~standard'],
  },
  response: { '~standard': SetDefaultAuthorizerResponseSchema['~standard'] },
})

export const deleteDefaultAuthorizerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClearDefaultAuthorizerResponseSchema['~standard'] },
})

export const getConfirmdestinationConfirmationTokenHandler = defineHandler({
  param: {
    '~standard': type({
      confirmationToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConfirmTopicRuleDestinationResponseSchema['~standard'] },
})

export const getAuthorizerAuthorizerNameHandler = defineHandler({
  param: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAuthorizerResponseSchema['~standard'] },
})

export const putAuthorizerAuthorizerNameHandler = defineHandler({
  param: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authorizerFunctionArn?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe("The ARN of the authorizer's Lambda function."),
      'tokenKeyName?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key used to extract the token from the HTTP headers. '),
      'tokenSigningPublicKeys?': type({ '[string]': KeyValueSchema }).describe(
        'The public keys used to verify the token signature.',
      ),
      'status?': type("'ACTIVE' | 'INACTIVE'").describe(
        'The status of the update authorizer request.',
      ),
      'enableCachingForHttp?': type('boolean').describe(
        'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAuthorizerResponseSchema['~standard'] },
})

export const postAuthorizerAuthorizerNameHandler = defineHandler({
  param: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      authorizerFunctionArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe("The ARN of the authorizer's Lambda function."),
      'tokenKeyName?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the token key used to extract the token from the HTTP headers.'),
      'tokenSigningPublicKeys?': type({ '[string]': KeyValueSchema }).describe(
        'The public keys used to verify the digital signature returned by your custom authentication service.',
      ),
      'status?': type("'ACTIVE' | 'INACTIVE'").describe(
        'The status of the create authorizer request.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'signingDisabled?': type('boolean').describe(
        'Specifies whether IoT validates the token signature in an authorization request.',
      ),
      'enableCachingForHttp?': type('boolean').describe(
        '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAuthorizerResponseSchema['~standard'] },
})

export const deleteAuthorizerAuthorizerNameHandler = defineHandler({
  param: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAuthorizerResponseSchema['~standard'] },
})

export const postAuthorizerAuthorizerNameTestHandler = defineHandler({
  param: {
    '~standard': type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'token?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6144 || ctx.mustBe('at most 6144 characters'))
        .describe('The token returned by your custom authentication service.'),
      'tokenSignature?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2560 || ctx.mustBe('at most 2560 characters'))
        .describe(
          "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
        ),
      'httpContext?': type({
        'headers?': type(HttpHeadersSchema).and(
          type('unknown').describe('The header keys and values in an HTTP authorization request.'),
        ),
        'queryString?': type(HttpQueryStringSchema).and(
          type('unknown').describe(
            'The query string keys and values in an HTTP authorization request.',
          ),
        ),
      }).describe('Specifies the HTTP context to use for the test authorizer request.'),
      'mqttContext?': type({
        'username?': type(MqttUsernameSchema).and(
          type('unknown').describe(
            'The value of the <code>username</code> key in an MQTT authorization request.',
          ),
        ),
        'password?': type(MqttPasswordSchema).and(
          type('unknown').describe(
            'The value of the <code>password</code> key in an MQTT authorization request.',
          ),
        ),
        'clientId?': type(MqttClientIdSchema).and(
          type('unknown').describe(
            'The value of the <code>clientId</code> key in an MQTT authorization request.',
          ),
        ),
      }).describe('Specifies the MQTT context to use for the test authorizer request'),
      'tlsContext?': type({
        'serverName?': type(ServerNameSchema).and(
          type('unknown').describe(
            'The value of the <code>serverName</code> key in a TLS authorization request.',
          ),
        ),
      }).describe('Specifies the TLS context to use for the test authorizer request.'),
    })['~standard'],
  },
  response: { '~standard': TestInvokeAuthorizerResponseSchema['~standard'] },
})

export const getCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificatesResponseSchema['~standard'] },
})

export const postCertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      certificateSigningRequest: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The certificate signing request (CSR).'),
    })['~standard'],
  },
  response: { '~standard': CreateCertificateFromCsrResponseSchema['~standard'] },
})

export const getCertificatesCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeCertificateResponseSchema['~standard'] },
})

export const deleteCertificatesCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const putCertificatesCertificateIdNewStatusHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      newStatus:
        "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getCustomMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeCustomMetricResponseSchema['~standard'] },
})

export const postCustomMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'displayName?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
        ),
      metricType: type("'string-list' | 'ip-address-list' | 'number-list' | 'number'").describe(
        '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(' Metadata that can be used to manage the custom metric. '),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateCustomMetricResponseSchema['~standard'] },
})

export const deleteCustomMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteCustomMetricResponseSchema['~standard'] },
})

export const patchCustomMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      displayName: type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateCustomMetricResponseSchema['~standard'] },
})

export const getDimensionsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDimensionResponseSchema['~standard'] },
})

export const postDimensionsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      type: type("'TOPIC_FILTER'").describe(
        'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      ),
      stringValues: type(type(DimensionStringValueSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the dimension.'),
      clientRequestToken: type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateDimensionResponseSchema['~standard'] },
})

export const deleteDimensionsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDimensionResponseSchema['~standard'] },
})

export const patchDimensionsNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      stringValues: type(type(DimensionStringValueSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateDimensionResponseSchema['~standard'] },
})

export const getDimensionsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDimensionsResponseSchema['~standard'] },
})

export const getDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: {
    '~standard': type({
      domainConfigurationName: type('string')
        .and(/[\w.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDomainConfigurationResponseSchema['~standard'] },
})

export const putDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: {
    '~standard': type({
      domainConfigurationName: type('string')
        .and(/[\w.:-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'authorizerConfig?': type({
        'defaultAuthorizerName?': type(AuthorizerNameSchema).and(
          type('unknown').describe(
            'The name of the authorization service for a domain configuration.',
          ),
        ),
        'allowAuthorizerOverride?': type(AllowAuthorizerOverrideSchema).and(
          type('unknown').describe(
            "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
          ),
        ),
      }).describe('An object that specifies the authorization service for a domain.'),
      'domainConfigurationStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The status to which the domain configuration should be updated.',
      ),
      'removeAuthorizerConfig?': type('boolean').describe(
        'Removes the authorization configuration from a domain.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDomainConfigurationResponseSchema['~standard'] },
})

export const postDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: {
    '~standard': type({
      domainConfigurationName: type('string')
        .and(/[\w.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'domainName?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
      'serverCertificateArns?': type(type(AcmCertificateArnSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
        ),
      'validationCertificateArn?': type('string')
        .and(
          /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
        ),
      'authorizerConfig?': type({
        'defaultAuthorizerName?': type(AuthorizerNameSchema).and(
          type('unknown').describe(
            'The name of the authorization service for a domain configuration.',
          ),
        ),
        'allowAuthorizerOverride?': type(AllowAuthorizerOverrideSchema).and(
          type('unknown').describe(
            "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
          ),
        ),
      }).describe('An object that specifies the authorization service for a domain.'),
      'serviceType?': type("'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'").describe(
        '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateDomainConfigurationResponseSchema['~standard'] },
})

export const deleteDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: {
    '~standard': type({
      domainConfigurationName: type('string')
        .and(/[\w.-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDomainConfigurationResponseSchema['~standard'] },
})

export const getDomainConfigurationsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'serviceType?': "'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDomainConfigurationsResponseSchema['~standard'] },
})

export const postDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingGroupProperties?': type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
        ),
      'queryVersion?': type('string').describe(
        '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the dynamic thing group.'),
    })['~standard'],
  },
  response: { '~standard': CreateDynamicThingGroupResponseSchema['~standard'] },
})

export const deleteDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDynamicThingGroupResponseSchema['~standard'] },
})

export const patchDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingGroupName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      thingGroupProperties: type({
        'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
          type('unknown').describe('The thing group description.'),
        ),
        'attributePayload?': type(AttributePayloadSchema).and(
          type('unknown').describe('The thing group attributes in JSON format.'),
        ),
      }).describe('Thing group properties.'),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the dynamic thing group to update.',
      ),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        ),
      'queryString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The dynamic thing group search query string to update.'),
      'queryVersion?': type('string').describe(
        '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDynamicThingGroupResponseSchema['~standard'] },
})

export const getFleetMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeFleetMetricResponseSchema['~standard'] },
})

export const putFleetMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      aggregationType: type({
        'name?': type(AggregationTypeNameSchema).and(
          type('unknown').describe('The name of the aggregation type.'),
        ),
        'values?': type(AggregationTypeValuesSchema).and(
          type('unknown').describe('A list of the values of aggregation types.'),
        ),
      }).describe('The type of aggregation queries.'),
      period: type('number.integer >= 60 & number.integer <= 86400').describe(
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      ),
      aggregationField: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The fleet metric description.'),
      'queryVersion?': type('string').describe('The query version.'),
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      'unit?': type
        .enumerated(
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
        .describe(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata, which can be used to manage the fleet metric.'),
    })['~standard'],
  },
  response: { '~standard': CreateFleetMetricResponseSchema['~standard'] },
})

export const deleteFleetMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'expectedVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchFleetMetricMetricNameHandler = defineHandler({
  param: {
    '~standard': type({
      metricName: type('string')
        .and(/[a-zA-Z0-9_\-\.]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'queryString?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      'aggregationType?': type({
        'name?': type(AggregationTypeNameSchema).and(
          type('unknown').describe('The name of the aggregation type.'),
        ),
        'values?': type(AggregationTypeValuesSchema).and(
          type('unknown').describe('A list of the values of aggregation types.'),
        ),
      }).describe('The type of aggregation queries.'),
      'period?': type('number.integer >= 60 & number.integer <= 86400').describe(
        'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      ),
      'aggregationField?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'description?': type('string')
        .and(/[\p{Graph}\x20]*/u)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the fleet metric.'),
      'queryVersion?': type('string').describe('The version of the query.'),
      indexName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      'unit?': type
        .enumerated(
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
        .describe(
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        ),
      'expectedVersion?': type('number.integer').describe(
        'The expected version of the fleet metric record in the registry.',
      ),
    })['~standard'],
  },
})

export const getJobTemplatesJobTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobTemplateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeJobTemplateResponseSchema['~standard'] },
})

export const putJobTemplatesJobTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobTemplateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'jobArn?': type('string').describe(
        'The ARN of the job to use as the basis for the job template.',
      ),
      'documentSource?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))
        .describe(
          "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        ),
      'document?': type('string')
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe(
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        ),
      description: type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A description of the job document.'),
      'presignedUrlConfig?': type({
        'roleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
        'expiresInSec?': type(ExpiresInSecSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      }).describe('Configuration for pre-signed S3 URLs.'),
      'jobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
          type('unknown').describe(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
        'exponentialRate?': type(ExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      }).describe('Allows you to create a staged rollout of a job.'),
      'abortConfig?': type({
        'criteriaList?': type(AbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'timeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the job template.'),
      'jobExecutionsRetryConfig?': type({
        'criteriaList?': type(RetryCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
          ),
        ),
      }).describe(
        'The configuration that determines how many retries are allowed for each failure type for a job.',
      ),
      'maintenanceWindows?': type(MaintenanceWindowSchema)
        .array()
        .describe(
          'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateJobTemplateResponseSchema['~standard'] },
})

export const deleteJobTemplatesJobTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobTemplateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getJobTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobTemplatesResponseSchema['~standard'] },
})

export const postKeysAndCertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateKeysAndCertificateResponseSchema['~standard'] },
})

export const getMitigationactionsActionsActionNameHandler = defineHandler({
  param: {
    '~standard': type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeMitigationActionResponseSchema['~standard'] },
})

export const postMitigationactionsActionsActionNameHandler = defineHandler({
  param: {
    '~standard': type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
      actionParams: type({
        'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          ),
        ),
        'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          ),
        ),
        'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          ),
        ),
        'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          ),
        ),
        'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          ),
        ),
        'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          ),
        ),
      }).describe(
        'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata that can be used to manage the mitigation action.'),
    })['~standard'],
  },
  response: { '~standard': CreateMitigationActionResponseSchema['~standard'] },
})

export const deleteMitigationactionsActionsActionNameHandler = defineHandler({
  param: {
    '~standard': type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteMitigationActionResponseSchema['~standard'] },
})

export const patchMitigationactionsActionsActionNameHandler = defineHandler({
  param: {
    '~standard': type({
      actionName: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the IAM role that is used to apply the mitigation action.'),
      'actionParams?': type({
        'updateDeviceCertificateParams?': type(UpdateDeviceCertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          ),
        ),
        'updateCACertificateParams?': type(UpdateCACertificateParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          ),
        ),
        'addThingsToThingGroupParams?': type(AddThingsToThingGroupParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          ),
        ),
        'replaceDefaultPolicyVersionParams?': type(ReplaceDefaultPolicyVersionParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          ),
        ),
        'enableIoTLoggingParams?': type(EnableIoTLoggingParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          ),
        ),
        'publishFindingToSnsParams?': type(PublishFindingToSnsParamsSchema).and(
          type('unknown').describe(
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          ),
        ),
      }).describe(
        'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateMitigationActionResponseSchema['~standard'] },
})

export const getMitigationactionsActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'actionType?':
        "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMitigationActionsResponseSchema['~standard'] },
})

export const getOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: {
    '~standard': type({
      otaUpdateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOTAUpdateResponseSchema['~standard'] },
})

export const postOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: {
    '~standard': type({
      otaUpdateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('The description of the OTA update.'),
      targets: type(type(TargetSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The devices targeted to receive OTA updates.'),
      'protocols?': type(type(ProtocolSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe(
          'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        ),
      'targetSelection?': type("'CONTINUOUS' | 'SNAPSHOT'").describe(
        'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
      ),
      'awsJobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaximumPerMinuteSchema).and(
          type('unknown').describe(
            'The maximum number of OTA update job executions started per minute.',
          ),
        ),
        'exponentialRate?': type(AwsJobExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
          ),
        ),
      }).describe('Configuration for the rollout of OTA updates.'),
      'awsJobPresignedUrlConfig?': type({
        'expiresInSec?': type(ExpiresInSecondsSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
          ),
        ),
      }).describe(
        'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
      ),
      'awsJobAbortConfig?': type({
        'abortCriteriaList?': type(AwsJobAbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'awsJobTimeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(AwsJobTimeoutInProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      files: type(type(OTAUpdateFileSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The files to be streamed by the OTA update.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
        ),
      'additionalParameters?': type({ '[string]': ValueSchema }).describe(
        'A list of additional OTA update parameters which are name-value pairs.',
      ),
      'tags?': type(TagSchema).array().describe('Metadata which can be used to manage updates.'),
    })['~standard'],
  },
  response: { '~standard': CreateOTAUpdateResponseSchema['~standard'] },
})

export const deleteOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: {
    '~standard': type({
      otaUpdateId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deleteStream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceDeleteAWSJob?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteOTAUpdateResponseSchema['~standard'] },
})

export const getOtaUpdatesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      'otaUpdateStatus?':
        "'CREATE_PENDING' | 'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOTAUpdatesResponseSchema['~standard'] },
})

export const getPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const postPoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      policyDocument: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 404600 || ctx.mustBe('at most 404600 characters'),
        )
        .describe(
          'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
        ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreatePolicyResponseSchema['~standard'] },
})

export const deletePoliciesPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getPoliciesPolicyNameVersionHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPolicyVersionsResponseSchema['~standard'] },
})

export const postPoliciesPolicyNameVersionHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'setAsDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      policyDocument: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 404600 || ctx.mustBe('at most 404600 characters'),
        )
        .describe(
          'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreatePolicyVersionResponseSchema['~standard'] },
})

export const getPoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      policyVersionId: type('string').and(/[0-9]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPolicyVersionResponseSchema['~standard'] },
})

export const deletePoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      policyVersionId: type('string').and(/[0-9]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchPoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      policyVersionId: type('string').and(/[0-9]+/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPoliciesResponseSchema['~standard'] },
})

export const postProvisioningTemplatesTemplateNameProvisioningClaimHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateProvisioningClaimResponseSchema['~standard'] },
})

export const getProvisioningTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProvisioningTemplatesResponseSchema['~standard'] },
})

export const postProvisioningTemplatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe('The name of the provisioning template.'),
      'description?': type('string')
        .and(/[^\p{C}]*/u)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the provisioning template.'),
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The JSON formatted contents of the provisioning template.'),
      'enabled?': type('boolean').describe(
        'True to enable the provisioning template, otherwise false.',
      ),
      provisioningRoleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      'preProvisioningHook?': type({
        'payloadVersion?': type(PayloadVersionSchema).and(
          type('unknown').describe(
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
        'targetArn?': type(TargetArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
      }).describe(
        'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'type?': type("'FLEET_PROVISIONING' | 'JITP'").describe(
        'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateProvisioningTemplateResponseSchema['~standard'] },
})

export const getProvisioningTemplatesTemplateNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProvisioningTemplateVersionsResponseSchema['~standard'] },
})

export const postProvisioningTemplatesTemplateNameVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'setAsDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The JSON formatted contents of the provisioning template.'),
    })['~standard'],
  },
  response: { '~standard': CreateProvisioningTemplateVersionResponseSchema['~standard'] },
})

export const getProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProvisioningTemplateResponseSchema['~standard'] },
})

export const deleteProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProvisioningTemplateResponseSchema['~standard'] },
})

export const patchProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[^\p{C}]*/u)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The description of the provisioning template.'),
      'enabled?': type('boolean').describe(
        'True to enable the provisioning template, otherwise false.',
      ),
      'defaultVersionId?': type('number.integer').describe(
        'The ID of the default provisioning template version.',
      ),
      'provisioningRoleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        ),
      'preProvisioningHook?': type({
        'payloadVersion?': type(PayloadVersionSchema).and(
          type('unknown').describe(
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
        'targetArn?': type(TargetArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          ),
        ),
      }).describe(
        'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      ),
      'removePreProvisioningHook?': type('boolean').describe(
        'Removes pre-provisioning hook template.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateProvisioningTemplateResponseSchema['~standard'] },
})

export const getProvisioningTemplatesTemplateNameVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      versionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProvisioningTemplateVersionResponseSchema['~standard'] },
})

export const deleteProvisioningTemplatesTemplateNameVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      versionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProvisioningTemplateVersionResponseSchema['~standard'] },
})

export const getRoleAliasesRoleAliasHandler = defineHandler({
  param: {
    '~standard': type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeRoleAliasResponseSchema['~standard'] },
})

export const putRoleAliasesRoleAliasHandler = defineHandler({
  param: {
    '~standard': type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The role ARN.'),
      'credentialDurationSeconds?': type(
        'number.integer >= 900 & number.integer <= 43200',
      ).describe(
        '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateRoleAliasResponseSchema['~standard'] },
})

export const postRoleAliasesRoleAliasHandler = defineHandler({
  param: {
    '~standard': type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The role ARN.'),
      'credentialDurationSeconds?': type(
        'number.integer >= 900 & number.integer <= 43200',
      ).describe(
        '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateRoleAliasResponseSchema['~standard'] },
})

export const deleteRoleAliasesRoleAliasHandler = defineHandler({
  param: {
    '~standard': type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteRoleAliasResponseSchema['~standard'] },
})

export const getRoleAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRoleAliasesResponseSchema['~standard'] },
})

export const getStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeStreamResponseSchema['~standard'] },
})

export const putStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('The description of the stream.'),
      'files?': type(type(StreamFileSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The files associated with the stream.'),
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'An IAM role that allows the IoT service principal assumes to access your S3 files.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateStreamResponseSchema['~standard'] },
})

export const postStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A description of the stream.'),
      files: type(type(StreamFileSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The files to stream.'),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('An IAM role that allows the IoT service principal to access your S3 files.'),
      'tags?': type(TagSchema).array().describe('Metadata which can be used to manage streams.'),
    })['~standard'],
  },
  response: { '~standard': CreateStreamResponseSchema['~standard'] },
})

export const deleteStreamsStreamIdHandler = defineHandler({
  param: {
    '~standard': type({
      streamId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteStreamResponseSchema['~standard'] },
})

export const getStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListStreamsResponseSchema['~standard'] },
})

export const getThingTypesThingTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeThingTypeResponseSchema['~standard'] },
})

export const postThingTypesThingTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingTypeProperties?': type({
        'thingTypeDescription?': type(ThingTypeDescriptionSchema).and(
          type('unknown').describe('The description of the thing type.'),
        ),
        'searchableAttributes?': type(SearchableAttributesSchema).and(
          type('unknown').describe('A list of searchable thing attribute names.'),
        ),
      }).describe(
        'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe('Metadata which can be used to manage the thing type.'),
    })['~standard'],
  },
  response: { '~standard': CreateThingTypeResponseSchema['~standard'] },
})

export const deleteThingTypesThingTypeNameHandler = defineHandler({
  param: {
    '~standard': type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteThingTypeResponseSchema['~standard'] },
})

export const postThingTypesThingTypeNameDeprecateHandler = defineHandler({
  param: {
    '~standard': type({
      thingTypeName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'undoDeprecate?': type('boolean').describe(
        'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeprecateThingTypeResponseSchema['~standard'] },
})

export const getThingTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'thingTypeName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingTypesResponseSchema['~standard'] },
})

export const getRulesRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTopicRuleResponseSchema['~standard'] },
})

export const postRulesRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-tagging?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      topicRulePayload: type({
        'sql?': type(SQLSchema).and(
          type('unknown').describe(
            'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
          ),
        ),
        'description?': type(DescriptionSchema).and(
          type('unknown').describe('The description of the rule.'),
        ),
        'actions?': type(ActionListSchema).and(
          type('unknown').describe('The actions associated with the rule.'),
        ),
        'ruleDisabled?': type(IsDisabledSchema).and(
          type('unknown').describe('Specifies whether the rule is disabled.'),
        ),
        'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
          type('unknown').describe(
            'The version of the SQL rules engine to use when evaluating the rule.',
          ),
        ),
        'errorAction?': type(ActionSchema).and(
          type('unknown').describe('The action to take when an error occurs.'),
        ),
      }).describe('Describes a rule.'),
    })['~standard'],
  },
})

export const deleteRulesRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const patchRulesRuleNameHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      topicRulePayload: type({
        'sql?': type(SQLSchema).and(
          type('unknown').describe(
            'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
          ),
        ),
        'description?': type(DescriptionSchema).and(
          type('unknown').describe('The description of the rule.'),
        ),
        'actions?': type(ActionListSchema).and(
          type('unknown').describe('The actions associated with the rule.'),
        ),
        'ruleDisabled?': type(IsDisabledSchema).and(
          type('unknown').describe('Specifies whether the rule is disabled.'),
        ),
        'awsIotSqlVersion?': type(AwsIotSqlVersionSchema).and(
          type('unknown').describe(
            'The version of the SQL rules engine to use when evaluating the rule.',
          ),
        ),
        'errorAction?': type(ActionSchema).and(
          type('unknown').describe('The action to take when an error occurs.'),
        ),
      }).describe('Describes a rule.'),
    })['~standard'],
  },
})

export const postRulesRuleNameDisableHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postRulesRuleNameEnableHandler = defineHandler({
  param: {
    '~standard': type({
      ruleName: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'topic?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'nextToken?': 'string',
      'ruleDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTopicRulesResponseSchema['~standard'] },
})

export const getDestinationsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTopicRuleDestinationsResponseSchema['~standard'] },
})

export const postDestinationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      destinationConfiguration: type({
        'httpUrlConfiguration?': type(HttpUrlDestinationConfigurationSchema).and(
          type('unknown').describe('Configuration of the HTTP URL.'),
        ),
        'vpcConfiguration?': type(VpcDestinationConfigurationSchema).and(
          type('unknown').describe('Configuration of the virtual private cloud (VPC) connection.'),
        ),
      }).describe('Configuration of the topic rule destination.'),
    })['~standard'],
  },
  response: { '~standard': CreateTopicRuleDestinationResponseSchema['~standard'] },
})

export const patchDestinationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      arn: type('string').describe('The ARN of the topic rule destination.'),
      status: type("'ENABLED' | 'IN_PROGRESS' | 'DISABLED' | 'ERROR' | 'DELETING'").describe(
        '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateTopicRuleDestinationResponseSchema['~standard'] },
})

export const getDestinationsArnHandler = defineHandler({
  param: { '~standard': type({ arn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTopicRuleDestinationResponseSchema['~standard'] },
})

export const deleteDestinationsArnHandler = defineHandler({
  param: { '~standard': type({ arn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteTopicRuleDestinationResponseSchema['~standard'] },
})

export const getCacertificateCaCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeCACertificateResponseSchema['~standard'] },
})

export const putCacertificateCaCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'newStatus?': "'ACTIVE' | 'INACTIVE'",
      'newAutoRegistrationStatus?': "'ENABLE' | 'DISABLE'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'registrationConfig?': type({
        'templateBody?': type(TemplateBodySchema).and(
          type('unknown').describe('The template body.'),
        ),
        'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
        'templateName?': type(TemplateNameSchema).and(
          type('unknown').describe('The name of the provisioning template.'),
        ),
      }).describe('The registration configuration.'),
      'removeAutoRegistration?': type('boolean').describe('If true, removes auto registration.'),
    })['~standard'],
  },
})

export const deleteCacertificateCaCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteCACertificateResponseSchema['~standard'] },
})

export const postCacertificateHandler = defineHandler({
  query: {
    '~standard': type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowAutoRegistration?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      caCertificate: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'verificationCertificate?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'registrationConfig?': type({
        'templateBody?': type(TemplateBodySchema).and(
          type('unknown').describe('The template body.'),
        ),
        'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
        'templateName?': type(TemplateNameSchema).and(
          type('unknown').describe('The name of the provisioning template.'),
        ),
      }).describe('The registration configuration.'),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'certificateMode?': type("'DEFAULT' | 'SNI_ONLY'").describe(
        'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
      ),
    })['~standard'],
  },
  response: { '~standard': RegisterCACertificateResponseSchema['~standard'] },
})

export const getRegistrationcodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetRegistrationCodeResponseSchema['~standard'] },
})

export const deleteRegistrationcodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteRegistrationCodeResponseSchema['~standard'] },
})

export const deleteV2LoggingLevelTargetTypeTargetNameHandler = defineHandler({
  query: {
    '~standard': type({
      targetType: "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
      targetName: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getEndpointHandler = defineHandler({
  query: {
    '~standard': type({
      'endpointType?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeEndpointResponseSchema['~standard'] },
})

export const getEventConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeEventConfigurationsResponseSchema['~standard'] },
})

export const patchEventConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'eventConfigurations?': type({ '[string]': ConfigurationSchema }).describe(
        'The new event configuration values.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateEventConfigurationsResponseSchema['~standard'] },
})

export const getIndicesIndexNameHandler = defineHandler({
  param: {
    '~standard': type({
      indexName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeIndexResponseSchema['~standard'] },
})

export const postIndicesBucketsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      aggregationField: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The aggregation field.'),
      'queryVersion?': type('string').describe('The version of the query.'),
      bucketsAggregationType: type({
        'termsAggregation?': type(TermsAggregationSchema).and(
          type('unknown').describe(
            'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
          ),
        ),
      }).describe('The type of bucketed aggregation performed.'),
    })['~standard'],
  },
  response: { '~standard': GetBucketsAggregationResponseSchema['~standard'] },
})

export const postIndicesCardinalityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      'aggregationField?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'queryVersion?': type('string').describe('The query version.'),
    })['~standard'],
  },
  response: { '~standard': GetCardinalityResponseSchema['~standard'] },
})

export const postIndicesPercentilesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search.'),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The search query string.'),
      'aggregationField?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The field to aggregate.'),
      'queryVersion?': type('string').describe('The query version.'),
      'percents?': type(PercentSchema).array().describe('The percentile groups returned.'),
    })['~standard'],
  },
  response: { '~standard': GetPercentilesResponseSchema['~standard'] },
})

export const postIndicesStatisticsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the index to search. The default value is <code>AWS_Things</code>.'),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
        ),
      'aggregationField?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The aggregation field name.'),
      'queryVersion?': type('string').describe('The version of the query used to search.'),
    })['~standard'],
  },
  response: { '~standard': GetStatisticsResponseSchema['~standard'] },
})

export const getIndicesHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListIndicesResponseSchema['~standard'] },
})

export const postIndicesSearchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'indexName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The search index name.'),
      queryString: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
        ),
      'nextToken?': type('string').describe(
        'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
        'The maximum number of results to return at one time.',
      ),
      'queryVersion?': type('string').describe('The query version.'),
    })['~standard'],
  },
  response: { '~standard': SearchIndexResponseSchema['~standard'] },
})

export const getManagedJobTemplatesTemplateNameHandler = defineHandler({
  param: {
    '~standard': type({
      templateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'templateVersion?': type('string').and(/^[1-9]+.[0-9]+/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeManagedJobTemplateResponseSchema['~standard'] },
})

export const getManagedJobTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'templateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListManagedJobTemplatesResponseSchema['~standard'] },
})

export const getThingRegistrationTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeThingRegistrationTaskResponseSchema['~standard'] },
})

export const getThingRegistrationTasksTaskIdReportsReportTypeHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      reportType: "'ERRORS' | 'RESULTS'",
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingRegistrationTaskReportsResponseSchema['~standard'] },
})

export const getThingRegistrationTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'status?': "'InProgress' | 'Completed' | 'Failed' | 'Cancelled' | 'Cancelling'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThingRegistrationTasksResponseSchema['~standard'] },
})

export const postThingRegistrationTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      templateBody: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
        .describe('The provisioning template.'),
      inputFileBucket: type('string')
        .and(/[a-zA-Z0-9._-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The S3 bucket that contains the input file.'),
      inputFileKey: type('string')
        .and(/[a-zA-Z0-9!_.*'()-\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
        ),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The IAM role ARN that grants permission the input file.'),
    })['~standard'],
  },
  response: { '~standard': StartThingRegistrationTaskResponseSchema['~standard'] },
})

export const putThingRegistrationTasksTaskIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': StopThingRegistrationTaskResponseSchema['~standard'] },
})

export const getBehaviorModelTrainingSummariesHandler = defineHandler({
  query: {
    '~standard': type({
      'securityProfileName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetBehaviorModelTrainingSummariesResponseSchema['~standard'] },
})

export const postEffectivePoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'thingName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'principal?': type('string').describe(
        'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      ),
      'cognitoIdentityPoolId?': type('string').describe('The Cognito identity pool ID.'),
    })['~standard'],
  },
  response: { '~standard': GetEffectivePoliciesResponseSchema['~standard'] },
})

export const getIndexingConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetIndexingConfigurationResponseSchema['~standard'] },
})

export const postIndexingConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'thingIndexingConfiguration?': type({
        'thingIndexingMode?': type(ThingIndexingModeSchema).and(
          type('unknown').describe(
            '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
          ),
        ),
        'thingConnectivityIndexingMode?': type(ThingConnectivityIndexingModeSchema).and(
          type('unknown').describe(
            '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
          ),
        ),
        'deviceDefenderIndexingMode?': type(DeviceDefenderIndexingModeSchema).and(
          type('unknown').describe(
            '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
          ),
        ),
        'namedShadowIndexingMode?': type(NamedShadowIndexingModeSchema).and(
          type('unknown').describe(
            '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
          ),
        ),
        'managedFields?': type(FieldsSchema).and(
          type('unknown').describe(
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
          ),
        ),
        'customFields?': type(FieldsSchema).and(
          type('unknown').describe('Contains custom field names and their data type.'),
        ),
        'filter?': type(IndexingFilterSchema).and(
          type('unknown').describe(
            'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
          ),
        ),
      }).describe(
        'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
      ),
      'thingGroupIndexingConfiguration?': type({
        'thingGroupIndexingMode?': type(ThingGroupIndexingModeSchema).and(
          type('unknown').describe('Thing group indexing mode.'),
        ),
        'managedFields?': type(FieldsSchema).and(
          type('unknown').describe(
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
          ),
        ),
        'customFields?': type(FieldsSchema).and(
          type('unknown').describe(
            '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
          ),
        ),
      }).describe('Thing group indexing configuration.'),
    })['~standard'],
  },
  response: { '~standard': UpdateIndexingConfigurationResponseSchema['~standard'] },
})

export const getLoggingOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLoggingOptionsResponseSchema['~standard'] },
})

export const postLoggingOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      loggingOptionsPayload: type({
        'roleArn?': type(AwsArnSchema).and(
          type('unknown').describe('The ARN of the IAM role that grants access.'),
        ),
        'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
      }).describe('Describes the logging options payload.'),
    })['~standard'],
  },
})

export const getV2LoggingOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetV2LoggingOptionsResponseSchema['~standard'] },
})

export const postV2LoggingOptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'roleArn?': type('string').describe(
        'The ARN of the role that allows IoT to write to Cloudwatch logs.',
      ),
      'defaultLogLevel?': type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
        'The default logging level.',
      ),
      'disableAllLogs?': type('boolean').describe(
        'If true all logs are disabled. The default is false.',
      ),
    })['~standard'],
  },
})

export const getActiveViolationsHandler = defineHandler({
  query: {
    '~standard': type({
      'thingName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'securityProfileName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'behaviorCriteriaType?': "'STATIC' | 'STATISTICAL' | 'MACHINE_LEARNING'",
      'listSuppressedAlerts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'verificationState?': "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListActiveViolationsResponseSchema['~standard'] },
})

export const postAttachedPoliciesTargetHandler = defineHandler({
  param: { '~standard': type({ target: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAttachedPoliciesResponseSchema['~standard'] },
})

export const getAuthorizersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': "'ACTIVE' | 'INACTIVE'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAuthorizersResponseSchema['~standard'] },
})

export const getCacertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'templateName?': type('string')
        .and(/^[0-9A-Za-z_-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCACertificatesResponseSchema['~standard'] },
})

export const getCertificatesByCaCaCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      caCertificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCertificatesByCAResponseSchema['~standard'] },
})

export const getCustomMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCustomMetricsResponseSchema['~standard'] },
})

export const getFleetMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFleetMetricsResponseSchema['~standard'] },
})

export const getMetricValuesThingNameMetricNameStartTimeEndTimeHandler = defineHandler({
  query: {
    '~standard': type({
      thingName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      metricName: 'string',
      'dimensionName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'dimensionValueOperator?': "'IN' | 'NOT_IN'",
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMetricValuesResponseSchema['~standard'] },
})

export const getCertificatesOutGoingHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOutgoingCertificatesResponseSchema['~standard'] },
})

export const getPolicyPrincipalsXAmznIotPolicyHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-iot-policy': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  response: { '~standard': ListPolicyPrincipalsResponseSchema['~standard'] },
})

export const getPrincipalPoliciesXAmznIotPrincipalHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-iot-principal': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrincipalPoliciesResponseSchema['~standard'] },
})

export const getPrincipalsThingsXAmznPrincipalHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amzn-principal': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPrincipalThingsResponseSchema['~standard'] },
})

export const getSecurityProfilesForTargetSecurityProfileTargetArnHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      securityProfileTargetArn: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSecurityProfilesForTargetResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  query: { '~standard': type({ resourceArn: 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postPolicyTargetsPolicyNameHandler = defineHandler({
  param: {
    '~standard': type({
      policyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetsForPolicyResponseSchema['~standard'] },
})

export const getV2LoggingLevelHandler = defineHandler({
  query: {
    '~standard': type({
      'targetType?': "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListV2LoggingLevelsResponseSchema['~standard'] },
})

export const postV2LoggingLevelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      logTarget: type({
        'targetType?': type(LogTargetTypeSchema).and(type('unknown').describe('The target type.')),
        'targetName?': type(LogTargetNameSchema).and(type('unknown').describe('The target name.')),
      }).describe('A log target.'),
      logLevel: type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe('The log level.'),
    })['~standard'],
  },
})

export const getViolationEventsStartTimeEndTimeHandler = defineHandler({
  query: {
    '~standard': type({
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'thingName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'securityProfileName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'behaviorCriteriaType?': "'STATIC' | 'STATISTICAL' | 'MACHINE_LEARNING'",
      'listSuppressedAlerts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'verificationState?': "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListViolationEventsResponseSchema['~standard'] },
})

export const postViolationsVerificationStateViolationIdHandler = defineHandler({
  param: {
    '~standard': type({
      violationId: type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      verificationState: type(
        "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
      ).describe('The verification state of the violation.'),
      'verificationStateDescription?': type('string')
        .and(/[^\p{Cntrl}]*/u)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the verification state of the violation (detect alarm).'),
    })['~standard'],
  },
  response: { '~standard': PutVerificationStateOnViolationResponseSchema['~standard'] },
})

export const postCertificateRegisterHandler = defineHandler({
  query: {
    '~standard': type({
      'setAsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      certificatePem: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'caCertificatePem?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'status?': type(
        "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
      ).describe(
        'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
      ),
    })['~standard'],
  },
  response: { '~standard': RegisterCertificateResponseSchema['~standard'] },
})

export const postCertificateRegisterNoCaHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      certificatePem: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The PEM of a certificate.'),
      'status?': type(
        "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
      ).describe('The status of the register certificate request.'),
    })['~standard'],
  },
  response: { '~standard': RegisterCertificateWithoutCAResponseSchema['~standard'] },
})

export const patchRejectCertificateTransferCertificateIdHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'rejectReason?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The reason the certificate transfer was rejected.'),
    })['~standard'],
  },
})

export const postTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArn: type('string').describe('The ARN of the resource.'),
      tags: type(TagSchema).array().describe('The new or modified tags for the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postTestAuthorizationHandler = defineHandler({
  query: { '~standard': type({ 'clientId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'principal?': type('string').describe(
        'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      ),
      'cognitoIdentityPoolId?': type('string').describe('The Cognito identity pool ID.'),
      authInfos: type(type(AuthInfoSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        ),
      'policyNamesToAdd?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        ),
      'policyNamesToSkip?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        ),
    })['~standard'],
  },
  response: { '~standard': TestAuthorizationResponseSchema['~standard'] },
})

export const patchTransferCertificateCertificateIdTargetAwsAccountHandler = defineHandler({
  param: {
    '~standard': type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      targetAwsAccount: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'transferMessage?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The transfer message.'),
    })['~standard'],
  },
  response: { '~standard': TransferCertificateResponseSchema['~standard'] },
})

export const postUntagHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArn: type('string').describe('The ARN of the resource.'),
      tagKeys: type(TagKeySchema)
        .array()
        .describe('A list of the keys of the tags to be removed from the resource.'),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postSecurityProfileBehaviorsValidateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      behaviors: type(type(BehaviorSchema).array())
        .and(type('unknown[] <= 100'))
        .describe(
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        ),
    })['~standard'],
  },
  response: { '~standard': ValidateSecurityProfileBehaviorsResponseSchema['~standard'] },
})
