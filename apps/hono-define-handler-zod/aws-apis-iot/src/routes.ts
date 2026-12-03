import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const TransferAlreadyCompletedExceptionSchema = z.any()

export type TransferAlreadyCompletedException = z.infer<
  typeof TransferAlreadyCompletedExceptionSchema
>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const AddThingToBillingGroupResponseSchema = z.object({})

export type AddThingToBillingGroupResponse = z.infer<typeof AddThingToBillingGroupResponseSchema>

export const AddThingToThingGroupResponseSchema = z.object({})

export type AddThingToThingGroupResponse = z.infer<typeof AddThingToThingGroupResponseSchema>

export const JobArnSchema = z.string()

export type JobArn = z.infer<typeof JobArnSchema>

export const JobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type JobId = z.infer<typeof JobIdSchema>

export const JobDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)

export type JobDescription = z.infer<typeof JobDescriptionSchema>

export const AssociateTargetsWithJobResponseSchema = z.object({
  jobArn: z
    .intersection(JobArnSchema, z.any().meta({ description: 'An ARN identifying the job.' }))
    .exactOptional(),
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'A short text description of the job.' }),
    )
    .exactOptional(),
})

export type AssociateTargetsWithJobResponse = z.infer<typeof AssociateTargetsWithJobResponseSchema>

export const TargetArnSchema = z.string().max(2048)

export type TargetArn = z.infer<typeof TargetArnSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AttachSecurityProfileResponseSchema = z.object({})

export type AttachSecurityProfileResponse = z.infer<typeof AttachSecurityProfileResponseSchema>

export const VersionConflictExceptionSchema = z.any()

export type VersionConflictException = z.infer<typeof VersionConflictExceptionSchema>

export const AttachThingPrincipalResponseSchema = z
  .object({})
  .meta({ description: 'The output from the AttachThingPrincipal operation.' })

export type AttachThingPrincipalResponse = z.infer<typeof AttachThingPrincipalResponseSchema>

export const CancelAuditMitigationActionsTaskResponseSchema = z.object({})

export type CancelAuditMitigationActionsTaskResponse = z.infer<
  typeof CancelAuditMitigationActionsTaskResponseSchema
>

export const CancelAuditTaskResponseSchema = z.object({})

export type CancelAuditTaskResponse = z.infer<typeof CancelAuditTaskResponseSchema>

export const CancelDetectMitigationActionsTaskResponseSchema = z.object({})

export type CancelDetectMitigationActionsTaskResponse = z.infer<
  typeof CancelDetectMitigationActionsTaskResponseSchema
>

export const CancelJobResponseSchema = z.object({
  jobArn: z
    .intersection(JobArnSchema, z.any().meta({ description: 'The job ARN.' }))
    .exactOptional(),
  jobId: z
    .intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'A short text description of the job.' }),
    )
    .exactOptional(),
})

export type CancelJobResponse = z.infer<typeof CancelJobResponseSchema>

export const DetailsValueSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .min(1)

export type DetailsValue = z.infer<typeof DetailsValueSchema>

export const InvalidStateTransitionExceptionSchema = z.any()

export type InvalidStateTransitionException = z.infer<typeof InvalidStateTransitionExceptionSchema>

export const ClearDefaultAuthorizerResponseSchema = z.object({})

export type ClearDefaultAuthorizerResponse = z.infer<typeof ClearDefaultAuthorizerResponseSchema>

export const ConfirmTopicRuleDestinationResponseSchema = z.object({})

export type ConfirmTopicRuleDestinationResponse = z.infer<
  typeof ConfirmTopicRuleDestinationResponseSchema
>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const ConflictingResourceUpdateExceptionSchema = z.any()

export type ConflictingResourceUpdateException = z.infer<
  typeof ConflictingResourceUpdateExceptionSchema
>

export const CreateAuditSuppressionResponseSchema = z.object({})

export type CreateAuditSuppressionResponse = z.infer<typeof CreateAuditSuppressionResponseSchema>

export const CertificateIdSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .length(64)

export type CertificateId = z.infer<typeof CertificateIdSchema>

export const CognitoIdentityPoolIdSchema = z.string()

export type CognitoIdentityPoolId = z.infer<typeof CognitoIdentityPoolIdSchema>

export const ClientIdSchema = z.string()

export type ClientId = z.infer<typeof ClientIdSchema>

export const PolicyNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyVersionIdSchema = z.string().regex(/[0-9]+/)

export type PolicyVersionId = z.infer<typeof PolicyVersionIdSchema>

export const PolicyVersionIdentifierSchema = z
  .object({
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The name of the policy.' }))
      .exactOptional(),
    policyVersionId: z
      .intersection(
        PolicyVersionIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the version of the policy associated with the resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the version of the policy associated with the resource.',
  })

export type PolicyVersionIdentifier = z.infer<typeof PolicyVersionIdentifierSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .length(12)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const RoleAliasArnSchema = z.string().min(1).max(2048)

export type RoleAliasArn = z.infer<typeof RoleAliasArnSchema>

export const IssuerCertificateSubjectSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)

export type IssuerCertificateSubject = z.infer<typeof IssuerCertificateSubjectSchema>

export const IssuerIdSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .max(64)

export type IssuerId = z.infer<typeof IssuerIdSchema>

export const IssuerCertificateSerialNumberSchema = z
  .string()
  .regex(/[a-fA-F0-9:]+/)
  .max(20)

export type IssuerCertificateSerialNumber = z.infer<typeof IssuerCertificateSerialNumberSchema>

export const IssuerCertificateIdentifierSchema = z
  .object({
    issuerCertificateSubject: z
      .intersection(
        IssuerCertificateSubjectSchema,
        z.any().meta({ description: 'The subject of the issuer certificate.' }),
      )
      .exactOptional(),
    issuerId: z
      .intersection(IssuerIdSchema, z.any().meta({ description: 'The issuer ID.' }))
      .exactOptional(),
    issuerCertificateSerialNumber: z
      .intersection(
        IssuerCertificateSerialNumberSchema,
        z.any().meta({ description: 'The issuer certificate serial number.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The certificate issuer indentifier.' })

export type IssuerCertificateIdentifier = z.infer<typeof IssuerCertificateIdentifierSchema>

export const CertificateArnSchema = z.string()

export type CertificateArn = z.infer<typeof CertificateArnSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const AuthorizerNameSchema = z
  .string()
  .regex(/[\w=,@-]+/)
  .min(1)
  .max(128)

export type AuthorizerName = z.infer<typeof AuthorizerNameSchema>

export const AuthorizerArnSchema = z.string().max(2048)

export type AuthorizerArn = z.infer<typeof AuthorizerArnSchema>

export const CreateAuthorizerResponseSchema = z.object({
  authorizerName: z
    .intersection(AuthorizerNameSchema, z.any().meta({ description: "The authorizer's name." }))
    .exactOptional(),
  authorizerArn: z
    .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
    .exactOptional(),
})

export type CreateAuthorizerResponse = z.infer<typeof CreateAuthorizerResponseSchema>

export const KeyValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(5120)

export type KeyValue = z.infer<typeof KeyValueSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: "The tag's value." }))
      .exactOptional(),
  })
  .meta({ description: 'A set of key/value pairs that are used to manage the resource.' })

export type Tag = z.infer<typeof TagSchema>

export const BillingGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type BillingGroupName = z.infer<typeof BillingGroupNameSchema>

export const BillingGroupArnSchema = z.string()

export type BillingGroupArn = z.infer<typeof BillingGroupArnSchema>

export const BillingGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)

export type BillingGroupId = z.infer<typeof BillingGroupIdSchema>

export const CreateBillingGroupResponseSchema = z.object({
  billingGroupName: z
    .intersection(
      BillingGroupNameSchema,
      z.any().meta({ description: 'The name you gave to the billing group.' }),
    )
    .exactOptional(),
  billingGroupArn: z
    .intersection(
      BillingGroupArnSchema,
      z.any().meta({ description: 'The ARN of the billing group.' }),
    )
    .exactOptional(),
  billingGroupId: z
    .intersection(
      BillingGroupIdSchema,
      z.any().meta({ description: 'The ID of the billing group.' }),
    )
    .exactOptional(),
})

export type CreateBillingGroupResponse = z.infer<typeof CreateBillingGroupResponseSchema>

export const BillingGroupDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)

export type BillingGroupDescription = z.infer<typeof BillingGroupDescriptionSchema>

export const CertificatePemSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65536)
  .meta({ description: 'The PEM of a certificate.' })

export type CertificatePem = z.infer<typeof CertificatePemSchema>

export const CreateCertificateFromCsrResponseSchema = z
  .object({
    certificateArn: z
      .intersection(
        CertificateArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the certificate. You can use the ARN as a principal for policy operations.',
          }),
      )
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the certificate. Certificate management operations only take a certificateId.',
          }),
      )
      .exactOptional(),
    certificatePem: z
      .intersection(
        CertificatePemSchema,
        z.any().meta({ description: 'The certificate data, in PEM format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the CreateCertificateFromCsr operation.' })

export type CreateCertificateFromCsrResponse = z.infer<
  typeof CreateCertificateFromCsrResponseSchema
>

export const MetricNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type MetricName = z.infer<typeof MetricNameSchema>

export const CustomMetricArnSchema = z.string()

export type CustomMetricArn = z.infer<typeof CustomMetricArnSchema>

export const CreateCustomMetricResponseSchema = z.object({
  metricName: z
    .intersection(
      MetricNameSchema,
      z
        .any()
        .meta({ description: ' The name of the custom metric to be used in the metric report. ' }),
    )
    .exactOptional(),
  metricArn: z
    .intersection(
      CustomMetricArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Number (ARN) of the custom metric. For example, <code>arn:<i>aws-partition</i>:iot:<i>region</i>:<i>accountId</i>:custommetric/<i>metricName</i> </code> ',
        }),
    )
    .exactOptional(),
})

export type CreateCustomMetricResponse = z.infer<typeof CreateCustomMetricResponseSchema>

export const DimensionNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type DimensionName = z.infer<typeof DimensionNameSchema>

export const DimensionArnSchema = z.string()

export type DimensionArn = z.infer<typeof DimensionArnSchema>

export const CreateDimensionResponseSchema = z.object({
  name: z
    .intersection(
      DimensionNameSchema,
      z.any().meta({ description: 'A unique identifier for the dimension.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      DimensionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the created dimension.' }),
    )
    .exactOptional(),
})

export type CreateDimensionResponse = z.infer<typeof CreateDimensionResponseSchema>

export const DimensionStringValueSchema = z.string().min(1).max(256)

export type DimensionStringValue = z.infer<typeof DimensionStringValueSchema>

export const DomainConfigurationNameSchema = z
  .string()
  .regex(/[\w.-]+/)
  .min(1)
  .max(128)

export type DomainConfigurationName = z.infer<typeof DomainConfigurationNameSchema>

export const DomainConfigurationArnSchema = z.string()

export type DomainConfigurationArn = z.infer<typeof DomainConfigurationArnSchema>

export const CreateDomainConfigurationResponseSchema = z.object({
  domainConfigurationName: z
    .intersection(
      DomainConfigurationNameSchema,
      z.any().meta({ description: 'The name of the domain configuration.' }),
    )
    .exactOptional(),
  domainConfigurationArn: z
    .intersection(
      DomainConfigurationArnSchema,
      z.any().meta({ description: 'The ARN of the domain configuration.' }),
    )
    .exactOptional(),
})

export type CreateDomainConfigurationResponse = z.infer<
  typeof CreateDomainConfigurationResponseSchema
>

export const AcmCertificateArnSchema = z
  .string()
  .regex(
    /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
  )
  .min(1)
  .max(2048)

export type AcmCertificateArn = z.infer<typeof AcmCertificateArnSchema>

export const AllowAuthorizerOverrideSchema = z.boolean()

export type AllowAuthorizerOverride = z.infer<typeof AllowAuthorizerOverrideSchema>

export const CertificateValidationExceptionSchema = z.any()

export type CertificateValidationException = z.infer<typeof CertificateValidationExceptionSchema>

export const ThingGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingGroupName = z.infer<typeof ThingGroupNameSchema>

export const ThingGroupArnSchema = z.string()

export type ThingGroupArn = z.infer<typeof ThingGroupArnSchema>

export const ThingGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)

export type ThingGroupId = z.infer<typeof ThingGroupIdSchema>

export const IndexNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type IndexName = z.infer<typeof IndexNameSchema>

export const QueryStringSchema = z.string().min(1)

export type QueryString = z.infer<typeof QueryStringSchema>

export const QueryVersionSchema = z.string()

export type QueryVersion = z.infer<typeof QueryVersionSchema>

export const CreateDynamicThingGroupResponseSchema = z.object({
  thingGroupName: z
    .intersection(
      ThingGroupNameSchema,
      z.any().meta({ description: 'The dynamic thing group name.' }),
    )
    .exactOptional(),
  thingGroupArn: z
    .intersection(
      ThingGroupArnSchema,
      z.any().meta({ description: 'The dynamic thing group ARN.' }),
    )
    .exactOptional(),
  thingGroupId: z
    .intersection(ThingGroupIdSchema, z.any().meta({ description: 'The dynamic thing group ID.' }))
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The dynamic thing group index name.' }),
    )
    .exactOptional(),
  queryString: z
    .intersection(
      QueryStringSchema,
      z.any().meta({ description: 'The dynamic thing group search query string.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(
      QueryVersionSchema,
      z.any().meta({ description: 'The dynamic thing group query version.' }),
    )
    .exactOptional(),
})

export type CreateDynamicThingGroupResponse = z.infer<typeof CreateDynamicThingGroupResponseSchema>

export const ThingGroupDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)

export type ThingGroupDescription = z.infer<typeof ThingGroupDescriptionSchema>

export const AttributeValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.,@\/:#-]*/)
  .max(800)

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributesSchema = z.record(z.string(), AttributeValueSchema)

export type Attributes = z.infer<typeof AttributesSchema>

export const FlagSchema = z.boolean()

export type Flag = z.infer<typeof FlagSchema>

export const AttributePayloadSchema = z
  .object({
    attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          }),
      )
      .exactOptional(),
    merge: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The attribute payload.' })

export type AttributePayload = z.infer<typeof AttributePayloadSchema>

export const InvalidQueryExceptionSchema = z.any()

export type InvalidQueryException = z.infer<typeof InvalidQueryExceptionSchema>

export const FleetMetricNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-\.]+/)
  .min(1)
  .max(128)

export type FleetMetricName = z.infer<typeof FleetMetricNameSchema>

export const FleetMetricArnSchema = z.string()

export type FleetMetricArn = z.infer<typeof FleetMetricArnSchema>

export const CreateFleetMetricResponseSchema = z.object({
  metricName: z
    .intersection(
      FleetMetricNameSchema,
      z.any().meta({ description: 'The name of the fleet metric to create.' }),
    )
    .exactOptional(),
  metricArn: z
    .intersection(
      FleetMetricArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the new fleet metric.' }),
    )
    .exactOptional(),
})

export type CreateFleetMetricResponse = z.infer<typeof CreateFleetMetricResponseSchema>

export const AggregationTypeNameSchema = z.enum(['Statistics', 'Percentiles', 'Cardinality'])

export type AggregationTypeName = z.infer<typeof AggregationTypeNameSchema>

export const AggregationTypeValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(12)

export type AggregationTypeValue = z.infer<typeof AggregationTypeValueSchema>

export const AggregationTypeValuesSchema = z.array(AggregationTypeValueSchema)

export type AggregationTypeValues = z.infer<typeof AggregationTypeValuesSchema>

export const InvalidAggregationExceptionSchema = z.any()

export type InvalidAggregationException = z.infer<typeof InvalidAggregationExceptionSchema>

export const IndexNotReadyExceptionSchema = z.any()

export type IndexNotReadyException = z.infer<typeof IndexNotReadyExceptionSchema>

export const CreateJobResponseSchema = z.object({
  jobArn: z
    .intersection(JobArnSchema, z.any().meta({ description: 'The job ARN.' }))
    .exactOptional(),
  jobId: z
    .intersection(
      JobIdSchema,
      z.any().meta({ description: 'The unique identifier you assigned to this job.' }),
    )
    .exactOptional(),
  description: z
    .intersection(JobDescriptionSchema, z.any().meta({ description: 'The job description.' }))
    .exactOptional(),
})

export type CreateJobResponse = z.infer<typeof CreateJobResponseSchema>

export const ExpiresInSecSchema = z.int().min(60).max(3600)

export type ExpiresInSec = z.infer<typeof ExpiresInSecSchema>

export const MaxJobExecutionsPerMinSchema = z.int().min(1)

export type MaxJobExecutionsPerMin = z.infer<typeof MaxJobExecutionsPerMinSchema>

export const RolloutRatePerMinuteSchema = z.int().min(1).max(1000)

export type RolloutRatePerMinute = z.infer<typeof RolloutRatePerMinuteSchema>

export const IncrementFactorSchema = z.number().min(1.1).max(5)

export type IncrementFactor = z.infer<typeof IncrementFactorSchema>

export const NumberOfThingsSchema = z.int().min(1)

export type NumberOfThings = z.infer<typeof NumberOfThingsSchema>

export const RateIncreaseCriteriaSchema = z
  .object({
    numberOfNotifiedThings: z
      .intersection(
        NumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'The threshold for number of notified things that will initiate the increase in rate of rollout.',
          }),
      )
      .exactOptional(),
    numberOfSucceededThings: z
      .intersection(
        NumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'The threshold for number of succeeded things that will initiate the increase in rate of rollout.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
  })

export type RateIncreaseCriteria = z.infer<typeof RateIncreaseCriteriaSchema>

export const ExponentialRolloutRateSchema = z
  .object({
    baseRatePerMinute: z.intersection(
      RolloutRatePerMinuteSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of things that will be notified of a pending job, per minute at the start of job rollout. This parameter allows you to define the initial rate of rollout.',
        }),
    ),
    incrementFactor: z.intersection(
      IncrementFactorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The exponential factor to increase the rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
        }),
    ),
    rateIncreaseCriteria: z.intersection(
      RateIncreaseCriteriaSchema,
      z
        .any()
        .meta({
          description: 'The criteria to initiate the increase in rate of rollout for a job.',
        }),
    ),
  })
  .meta({ description: 'Allows you to create an exponential rate of rollout for a job.' })

export type ExponentialRolloutRate = z.infer<typeof ExponentialRolloutRateSchema>

export const JobExecutionFailureTypeSchema = z.enum(['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'])

export type JobExecutionFailureType = z.infer<typeof JobExecutionFailureTypeSchema>

export const AbortActionSchema = z.literal('CANCEL')

export type AbortAction = z.infer<typeof AbortActionSchema>

export const AbortThresholdPercentageSchema = z.number().max(100)

export type AbortThresholdPercentage = z.infer<typeof AbortThresholdPercentageSchema>

export const MinimumNumberOfExecutedThingsSchema = z.int().min(1)

export type MinimumNumberOfExecutedThings = z.infer<typeof MinimumNumberOfExecutedThingsSchema>

export const AbortCriteriaSchema = z
  .object({
    failureType: z.intersection(
      JobExecutionFailureTypeSchema,
      z
        .any()
        .meta({ description: 'The type of job execution failures that can initiate a job abort.' }),
    ),
    action: z.intersection(
      AbortActionSchema,
      z.any().meta({ description: 'The type of job action to take to initiate the job abort.' }),
    ),
    thresholdPercentage: z.intersection(
      AbortThresholdPercentageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
        }),
    ),
    minNumberOfExecutedThings: z.intersection(
      MinimumNumberOfExecutedThingsSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of things which must receive job execution notifications before the job can be aborted.',
        }),
    ),
  })
  .meta({ description: 'The criteria that determine when and how a job abort takes place.' })

export type AbortCriteria = z.infer<typeof AbortCriteriaSchema>

export const AbortCriteriaListSchema = z.array(AbortCriteriaSchema).min(1)

export type AbortCriteriaList = z.infer<typeof AbortCriteriaListSchema>

export const InProgressTimeoutInMinutesSchema = z.int()

export type InProgressTimeoutInMinutes = z.infer<typeof InProgressTimeoutInMinutesSchema>

export const RetryableFailureTypeSchema = z.enum(['FAILED', 'TIMED_OUT', 'ALL'])

export type RetryableFailureType = z.infer<typeof RetryableFailureTypeSchema>

export const NumberOfRetriesSchema = z.int().min(0).max(10)

export type NumberOfRetries = z.infer<typeof NumberOfRetriesSchema>

export const RetryCriteriaSchema = z
  .object({
    failureType: z.intersection(
      RetryableFailureTypeSchema,
      z
        .any()
        .meta({ description: 'The type of job execution failures that can initiate a job retry.' }),
    ),
    numberOfRetries: z.intersection(
      NumberOfRetriesSchema,
      z
        .any()
        .meta({ description: 'The number of retries allowed for a failure type for the job.' }),
    ),
  })
  .meta({
    description:
      'The criteria that determines how many retries are allowed for each failure type for a job.',
  })

export type RetryCriteria = z.infer<typeof RetryCriteriaSchema>

export const RetryCriteriaListSchema = z.array(RetryCriteriaSchema).min(1).max(2)

export type RetryCriteriaList = z.infer<typeof RetryCriteriaListSchema>

export const ParameterValueSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .min(1)
  .max(512)

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const StringDateTimeSchema = z.string().min(1).max(64)

export type StringDateTime = z.infer<typeof StringDateTimeSchema>

export const JobEndBehaviorSchema = z.enum(['STOP_ROLLOUT', 'CANCEL', 'FORCE_CANCEL'])

export type JobEndBehavior = z.infer<typeof JobEndBehaviorSchema>

export const CronExpressionSchema = z.string().min(1).max(256)

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const DurationInMinutesSchema = z.int().min(30).max(1430)

export type DurationInMinutes = z.infer<typeof DurationInMinutesSchema>

export const MaintenanceWindowSchema = z
  .object({
    startTime: z.intersection(
      CronExpressionSchema,
      z.any().meta({ description: 'Displays the start time of the next maintenance window.' }),
    ),
    durationInMinutes: z.intersection(
      DurationInMinutesSchema,
      z.any().meta({ description: 'Displays the duration of the next maintenance window.' }),
    ),
  })
  .meta({
    description:
      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const MaintenanceWindowsSchema = z.array(MaintenanceWindowSchema)

export type MaintenanceWindows = z.infer<typeof MaintenanceWindowsSchema>

export const JobTemplateArnSchema = z
  .string()
  .regex(/^arn:[!-~]+$/)
  .min(1)
  .max(1600)

export type JobTemplateArn = z.infer<typeof JobTemplateArnSchema>

export const JobTemplateIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)

export type JobTemplateId = z.infer<typeof JobTemplateIdSchema>

export const CreateJobTemplateResponseSchema = z.object({
  jobTemplateArn: z
    .intersection(
      JobTemplateArnSchema,
      z.any().meta({ description: 'The ARN of the job template.' }),
    )
    .exactOptional(),
  jobTemplateId: z
    .intersection(
      JobTemplateIdSchema,
      z.any().meta({ description: 'The unique identifier of the job template.' }),
    )
    .exactOptional(),
})

export type CreateJobTemplateResponse = z.infer<typeof CreateJobTemplateResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const PublicKeySchema = z.string().min(1)

export type PublicKey = z.infer<typeof PublicKeySchema>

export const PrivateKeySchema = z.string().min(1)

export type PrivateKey = z.infer<typeof PrivateKeySchema>

export const KeyPairSchema = z
  .object({
    PublicKey: z
      .intersection(PublicKeySchema, z.any().meta({ description: 'The public key.' }))
      .exactOptional(),
    PrivateKey: z
      .intersection(PrivateKeySchema, z.any().meta({ description: 'The private key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a key pair.' })

export type KeyPair = z.infer<typeof KeyPairSchema>

export const CreateKeysAndCertificateResponseSchema = z
  .object({
    certificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the certificate.' }),
      )
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the certificate. IoT issues a default subject name for the certificate (for example, IoT Certificate).',
          }),
      )
      .exactOptional(),
    certificatePem: z
      .intersection(
        CertificatePemSchema,
        z.any().meta({ description: 'The certificate data, in PEM format.' }),
      )
      .exactOptional(),
    keyPair: z
      .intersection(KeyPairSchema, z.any().meta({ description: 'The generated key pair.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output of the CreateKeysAndCertificate operation.' })

export type CreateKeysAndCertificateResponse = z.infer<
  typeof CreateKeysAndCertificateResponseSchema
>

export const MitigationActionArnSchema = z.string()

export type MitigationActionArn = z.infer<typeof MitigationActionArnSchema>

export const MitigationActionIdSchema = z.string()

export type MitigationActionId = z.infer<typeof MitigationActionIdSchema>

export const CreateMitigationActionResponseSchema = z.object({
  actionArn: z
    .intersection(
      MitigationActionArnSchema,
      z.any().meta({ description: 'The ARN for the new mitigation action.' }),
    )
    .exactOptional(),
  actionId: z
    .intersection(
      MitigationActionIdSchema,
      z.any().meta({ description: 'A unique identifier for the new mitigation action.' }),
    )
    .exactOptional(),
})

export type CreateMitigationActionResponse = z.infer<typeof CreateMitigationActionResponseSchema>

export const DeviceCertificateUpdateActionSchema = z.literal('DEACTIVATE')

export type DeviceCertificateUpdateAction = z.infer<typeof DeviceCertificateUpdateActionSchema>

export const UpdateDeviceCertificateParamsSchema = z
  .object({
    action: z.intersection(
      DeviceCertificateUpdateActionSchema,
      z
        .any()
        .meta({
          description:
            'The action that you want to apply to the device certificate. The only supported value is <code>DEACTIVATE</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
  })

export type UpdateDeviceCertificateParams = z.infer<typeof UpdateDeviceCertificateParamsSchema>

export const CACertificateUpdateActionSchema = z.literal('DEACTIVATE')

export type CACertificateUpdateAction = z.infer<typeof CACertificateUpdateActionSchema>

export const UpdateCACertificateParamsSchema = z
  .object({
    action: z.intersection(
      CACertificateUpdateActionSchema,
      z
        .any()
        .meta({
          description:
            'The action that you want to apply to the CA certificate. The only supported value is <code>DEACTIVATE</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
  })

export type UpdateCACertificateParams = z.infer<typeof UpdateCACertificateParamsSchema>

export const ThingGroupNamesSchema = z.array(ThingGroupNameSchema).min(1).max(10)

export type ThingGroupNames = z.infer<typeof ThingGroupNamesSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const AddThingsToThingGroupParamsSchema = z
  .object({
    thingGroupNames: z.intersection(
      ThingGroupNamesSchema,
      z
        .any()
        .meta({
          description:
            "The list of groups to which you want to add the things that triggered the mitigation action. You can add a thing to a maximum of 10 groups, but you can't add a thing to more than one group in the same hierarchy.",
        }),
    ),
    overrideDynamicGroups: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies if this mitigation action can move the things that triggered the mitigation action even if they are part of one or more dynamic thing groups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters used when defining a mitigation action that move a set of things to a thing group.',
  })

export type AddThingsToThingGroupParams = z.infer<typeof AddThingsToThingGroupParamsSchema>

export const PolicyTemplateNameSchema = z.literal('BLANK_POLICY')

export type PolicyTemplateName = z.infer<typeof PolicyTemplateNameSchema>

export const ReplaceDefaultPolicyVersionParamsSchema = z
  .object({
    templateName: z.intersection(
      PolicyTemplateNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
  })

export type ReplaceDefaultPolicyVersionParams = z.infer<
  typeof ReplaceDefaultPolicyVersionParamsSchema
>

export const LogLevelSchema = z.enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const EnableIoTLoggingParamsSchema = z
  .object({
    roleArnForLogging: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the IAM role used for logging.' }),
    ),
    logLevel: z.intersection(
      LogLevelSchema,
      z.any().meta({ description: 'Specifies the type of information to be logged.' }),
    ),
  })
  .meta({
    description:
      'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
  })

export type EnableIoTLoggingParams = z.infer<typeof EnableIoTLoggingParamsSchema>

export const SnsTopicArnSchema = z.string().max(350)

export type SnsTopicArn = z.infer<typeof SnsTopicArnSchema>

export const PublishFindingToSnsParamsSchema = z
  .object({
    topicArn: z.intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the topic to which you want to publish the findings.' }),
    ),
  })
  .meta({
    description:
      'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
  })

export type PublishFindingToSnsParams = z.infer<typeof PublishFindingToSnsParamsSchema>

export const OTAUpdateIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type OTAUpdateId = z.infer<typeof OTAUpdateIdSchema>

export const AwsIotJobIdSchema = z.string()

export type AwsIotJobId = z.infer<typeof AwsIotJobIdSchema>

export const OTAUpdateArnSchema = z.string()

export type OTAUpdateArn = z.infer<typeof OTAUpdateArnSchema>

export const AwsIotJobArnSchema = z.string()

export type AwsIotJobArn = z.infer<typeof AwsIotJobArnSchema>

export const OTAUpdateStatusSchema = z.enum([
  'CREATE_PENDING',
  'CREATE_IN_PROGRESS',
  'CREATE_COMPLETE',
  'CREATE_FAILED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
])

export type OTAUpdateStatus = z.infer<typeof OTAUpdateStatusSchema>

export const CreateOTAUpdateResponseSchema = z.object({
  otaUpdateId: z
    .intersection(OTAUpdateIdSchema, z.any().meta({ description: 'The OTA update ID.' }))
    .exactOptional(),
  awsIotJobId: z
    .intersection(
      AwsIotJobIdSchema,
      z.any().meta({ description: 'The IoT job ID associated with the OTA update.' }),
    )
    .exactOptional(),
  otaUpdateArn: z
    .intersection(OTAUpdateArnSchema, z.any().meta({ description: 'The OTA update ARN.' }))
    .exactOptional(),
  awsIotJobArn: z
    .intersection(
      AwsIotJobArnSchema,
      z.any().meta({ description: 'The IoT job ARN associated with the OTA update.' }),
    )
    .exactOptional(),
  otaUpdateStatus: z
    .intersection(OTAUpdateStatusSchema, z.any().meta({ description: 'The OTA update status.' }))
    .exactOptional(),
})

export type CreateOTAUpdateResponse = z.infer<typeof CreateOTAUpdateResponseSchema>

export const TargetSchema = z.string()

export type Target = z.infer<typeof TargetSchema>

export const ProtocolSchema = z.enum(['MQTT', 'HTTP'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const MaximumPerMinuteSchema = z.int().min(1).max(1000)

export type MaximumPerMinute = z.infer<typeof MaximumPerMinuteSchema>

export const AwsJobRolloutRatePerMinuteSchema = z.int().min(1).max(1000)

export type AwsJobRolloutRatePerMinute = z.infer<typeof AwsJobRolloutRatePerMinuteSchema>

export const AwsJobRolloutIncrementFactorSchema = z.number()

export type AwsJobRolloutIncrementFactor = z.infer<typeof AwsJobRolloutIncrementFactorSchema>

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = z.int().min(1)

export type AwsJobRateIncreaseCriteriaNumberOfThings = z.infer<
  typeof AwsJobRateIncreaseCriteriaNumberOfThingsSchema
>

export const AwsJobRateIncreaseCriteriaSchema = z
  .object({
    numberOfNotifiedThings: z
      .intersection(
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'When this number of things have been notified, it will initiate an increase in the rollout rate.',
          }),
      )
      .exactOptional(),
    numberOfSucceededThings: z
      .intersection(
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'When this number of things have succeeded in their job execution, it will initiate an increase in the rollout rate.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The criteria to initiate the increase in rate of rollout for a job.' })

export type AwsJobRateIncreaseCriteria = z.infer<typeof AwsJobRateIncreaseCriteriaSchema>

export const AwsJobExponentialRolloutRateSchema = z
  .object({
    baseRatePerMinute: z.intersection(
      AwsJobRolloutRatePerMinuteSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of things that will be notified of a pending job, per minute, at the start of the job rollout. This is the initial rate of the rollout.',
        }),
    ),
    incrementFactor: z.intersection(
      AwsJobRolloutIncrementFactorSchema,
      z
        .any()
        .meta({
          description:
            'The rate of increase for a job rollout. The number of things notified is multiplied by this factor.',
        }),
    ),
    rateIncreaseCriteria: z.intersection(
      AwsJobRateIncreaseCriteriaSchema,
      z
        .any()
        .meta({
          description:
            '<p>The criteria to initiate the increase in rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
        }),
    ),
  })
  .meta({
    description:
      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
  })

export type AwsJobExponentialRolloutRate = z.infer<typeof AwsJobExponentialRolloutRateSchema>

export const ExpiresInSecondsSchema = z.int()

export type ExpiresInSeconds = z.infer<typeof ExpiresInSecondsSchema>

export const AwsJobAbortCriteriaFailureTypeSchema = z.enum([
  'FAILED',
  'REJECTED',
  'TIMED_OUT',
  'ALL',
])

export type AwsJobAbortCriteriaFailureType = z.infer<typeof AwsJobAbortCriteriaFailureTypeSchema>

export const AwsJobAbortCriteriaAbortActionSchema = z.literal('CANCEL')

export type AwsJobAbortCriteriaAbortAction = z.infer<typeof AwsJobAbortCriteriaAbortActionSchema>

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = z.number().max(100)

export type AwsJobAbortCriteriaAbortThresholdPercentage = z.infer<
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema
>

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = z.int().min(1)

export type AwsJobAbortCriteriaMinimumNumberOfExecutedThings = z.infer<
  typeof AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema
>

export const AwsJobAbortCriteriaSchema = z
  .object({
    failureType: z.intersection(
      AwsJobAbortCriteriaFailureTypeSchema,
      z
        .any()
        .meta({ description: 'The type of job execution failures that can initiate a job abort.' }),
    ),
    action: z.intersection(
      AwsJobAbortCriteriaAbortActionSchema,
      z.any().meta({ description: 'The type of job action to take to initiate the job abort.' }),
    ),
    thresholdPercentage: z.intersection(
      AwsJobAbortCriteriaAbortThresholdPercentageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
        }),
    ),
    minNumberOfExecutedThings: z.intersection(
      AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of things which must receive job execution notifications before the job can be aborted.',
        }),
    ),
  })
  .meta({ description: 'The criteria that determine when and how a job abort takes place.' })

export type AwsJobAbortCriteria = z.infer<typeof AwsJobAbortCriteriaSchema>

export const AwsJobAbortCriteriaListSchema = z.array(AwsJobAbortCriteriaSchema).min(1)

export type AwsJobAbortCriteriaList = z.infer<typeof AwsJobAbortCriteriaListSchema>

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = z.int()

export type AwsJobTimeoutInProgressTimeoutInMinutes = z.infer<
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema
>

export const FileNameSchema = z.string()

export type FileName = z.infer<typeof FileNameSchema>

export const FileTypeSchema = z.int().min(0).max(255)

export type FileType = z.infer<typeof FileTypeSchema>

export const OTAUpdateFileVersionSchema = z.string()

export type OTAUpdateFileVersion = z.infer<typeof OTAUpdateFileVersionSchema>

export const StreamIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type StreamId = z.infer<typeof StreamIdSchema>

export const FileIdSchema = z.int().min(0).max(255)

export type FileId = z.infer<typeof FileIdSchema>

export const StreamSchema = z
  .object({
    streamId: z
      .intersection(StreamIdSchema, z.any().meta({ description: 'The stream ID.' }))
      .exactOptional(),
    fileId: z
      .intersection(
        FileIdSchema,
        z.any().meta({ description: 'The ID of a file associated with a stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a group of files that can be streamed.' })

export type Stream = z.infer<typeof StreamSchema>

export const S3BucketSchema = z.string().min(1)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3VersionSchema = z.string()

export type S3Version = z.infer<typeof S3VersionSchema>

export const S3LocationSchema = z
  .object({
    bucket: z
      .intersection(S3BucketSchema, z.any().meta({ description: 'The S3 bucket.' }))
      .exactOptional(),
    key: z.intersection(S3KeySchema, z.any().meta({ description: 'The S3 key.' })).exactOptional(),
    version: z
      .intersection(S3VersionSchema, z.any().meta({ description: 'The S3 bucket version.' }))
      .exactOptional(),
  })
  .meta({ description: 'The S3 location.' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const FileLocationSchema = z
  .object({
    stream: z
      .intersection(
        StreamSchema,
        z.any().meta({ description: 'The stream that contains the OTA update.' }),
      )
      .exactOptional(),
    s3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The location of the updated firmware in S3.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The location of the OTA update.' })

export type FileLocation = z.infer<typeof FileLocationSchema>

export const SigningJobIdSchema = z.string()

export type SigningJobId = z.infer<typeof SigningJobIdSchema>

export const PlatformSchema = z.string()

export type Platform = z.infer<typeof PlatformSchema>

export const CertificatePathOnDeviceSchema = z.string()

export type CertificatePathOnDevice = z.infer<typeof CertificatePathOnDeviceSchema>

export const SigningProfileParameterSchema = z
  .object({
    certificateArn: z
      .intersection(CertificateArnSchema, z.any().meta({ description: 'Certificate ARN.' }))
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z.any().meta({ description: 'The hardware platform of your device.' }),
      )
      .exactOptional(),
    certificatePathOnDevice: z
      .intersection(
        CertificatePathOnDeviceSchema,
        z
          .any()
          .meta({ description: 'The location of the code-signing certificate on your device.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the code-signing profile.' })

export type SigningProfileParameter = z.infer<typeof SigningProfileParameterSchema>

export const SigningProfileNameSchema = z.string()

export type SigningProfileName = z.infer<typeof SigningProfileNameSchema>

export const PrefixSchema = z.string()

export type Prefix = z.infer<typeof PrefixSchema>

export const S3DestinationSchema = z
  .object({
    bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'The S3 bucket that contains the updated firmware.' }),
      )
      .exactOptional(),
    prefix: z
      .intersection(PrefixSchema, z.any().meta({ description: 'The S3 prefix.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the location of updated firmware in S3.' })

export type S3Destination = z.infer<typeof S3DestinationSchema>

export const DestinationSchema = z
  .object({
    s3Destination: z
      .intersection(
        S3DestinationSchema,
        z.any().meta({ description: 'Describes the location in S3 of the updated firmware.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the location of the updated firmware.' })

export type Destination = z.infer<typeof DestinationSchema>

export const StartSigningJobParameterSchema = z
  .object({
    signingProfileParameter: z
      .intersection(
        SigningProfileParameterSchema,
        z.any().meta({ description: 'Describes the code-signing profile.' }),
      )
      .exactOptional(),
    signingProfileName: z
      .intersection(
        SigningProfileNameSchema,
        z.any().meta({ description: 'The code-signing profile name.' }),
      )
      .exactOptional(),
    destination: z
      .intersection(
        DestinationSchema,
        z.any().meta({ description: 'The location to write the code-signed file.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information required to start a signing job.' })

export type StartSigningJobParameter = z.infer<typeof StartSigningJobParameterSchema>

export const SignatureSchema = z.string()

export type Signature = z.infer<typeof SignatureSchema>

export const CodeSigningSignatureSchema = z
  .object({
    inlineDocument: z
      .intersection(
        SignatureSchema,
        z
          .any()
          .meta({
            description: 'A base64 encoded binary representation of the code signing signature.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the signature for a file.' })

export type CodeSigningSignature = z.infer<typeof CodeSigningSignatureSchema>

export const CertificateNameSchema = z.string()

export type CertificateName = z.infer<typeof CertificateNameSchema>

export const InlineDocumentSchema = z.string()

export type InlineDocument = z.infer<typeof InlineDocumentSchema>

export const CodeSigningCertificateChainSchema = z
  .object({
    certificateName: z
      .intersection(
        CertificateNameSchema,
        z.any().meta({ description: 'The name of the certificate.' }),
      )
      .exactOptional(),
    inlineDocument: z
      .intersection(
        InlineDocumentSchema,
        z
          .any()
          .meta({
            description:
              'A base64 encoded binary representation of the code signing certificate chain.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the certificate chain being used when code signing a file.' })

export type CodeSigningCertificateChain = z.infer<typeof CodeSigningCertificateChainSchema>

export const HashAlgorithmSchema = z.string()

export type HashAlgorithm = z.infer<typeof HashAlgorithmSchema>

export const SignatureAlgorithmSchema = z.string()

export type SignatureAlgorithm = z.infer<typeof SignatureAlgorithmSchema>

export const CustomCodeSigningSchema = z
  .object({
    signature: z
      .intersection(
        CodeSigningSignatureSchema,
        z.any().meta({ description: 'The signature for the file.' }),
      )
      .exactOptional(),
    certificateChain: z
      .intersection(
        CodeSigningCertificateChainSchema,
        z.any().meta({ description: 'The certificate chain.' }),
      )
      .exactOptional(),
    hashAlgorithm: z
      .intersection(
        HashAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'The hash algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>SHA256</code> or <code>SHA1</code>, so you can pass either of them based on which was used for generating the signature.',
          }),
      )
      .exactOptional(),
    signatureAlgorithm: z
      .intersection(
        SignatureAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'The signature algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>ECDSA</code> or <code>RSA</code>, so you can pass either of them based on which was used for generating the signature.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a custom method used to code sign a file.' })

export type CustomCodeSigning = z.infer<typeof CustomCodeSigningSchema>

export const CodeSigningSchema = z
  .object({
    awsSignerJobId: z
      .intersection(
        SigningJobIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the <code>AWSSignerJob</code> which was created to sign the file.',
          }),
      )
      .exactOptional(),
    startSigningJobParameter: z
      .intersection(
        StartSigningJobParameterSchema,
        z.any().meta({ description: 'Describes the code-signing job.' }),
      )
      .exactOptional(),
    customCodeSigning: z
      .intersection(
        CustomCodeSigningSchema,
        z.any().meta({ description: 'A custom method for code signing a file.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the method to use when code signing a file.' })

export type CodeSigning = z.infer<typeof CodeSigningSchema>

export const ValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(4096)

export type Value = z.infer<typeof ValueSchema>

export const AttributesMapSchema = z.record(z.string(), ValueSchema)

export type AttributesMap = z.infer<typeof AttributesMapSchema>

export const OTAUpdateFileSchema = z
  .object({
    fileName: z
      .intersection(FileNameSchema, z.any().meta({ description: 'The name of the file.' }))
      .exactOptional(),
    fileType: z
      .intersection(
        FileTypeSchema,
        z
          .any()
          .meta({
            description:
              'An integer value you can include in the job document to allow your devices to identify the type of file received from the cloud.',
          }),
      )
      .exactOptional(),
    fileVersion: z
      .intersection(OTAUpdateFileVersionSchema, z.any().meta({ description: 'The file version.' }))
      .exactOptional(),
    fileLocation: z
      .intersection(
        FileLocationSchema,
        z.any().meta({ description: 'The location of the updated firmware.' }),
      )
      .exactOptional(),
    codeSigning: z
      .intersection(
        CodeSigningSchema,
        z.any().meta({ description: 'The code signing method of the file.' }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        AttributesMapSchema,
        z.any().meta({ description: 'A list of name/attribute pairs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a file to be associated with an OTA update.' })

export type OTAUpdateFile = z.infer<typeof OTAUpdateFileSchema>

export const PolicyArnSchema = z.string()

export type PolicyArn = z.infer<typeof PolicyArnSchema>

export const PolicyDocumentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(404600)

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const CreatePolicyResponseSchema = z
  .object({
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The policy name.' }))
      .exactOptional(),
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
    policyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'The JSON document that describes the policy.' }),
      )
      .exactOptional(),
    policyVersionId: z
      .intersection(PolicyVersionIdSchema, z.any().meta({ description: 'The policy version ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output from the CreatePolicy operation.' })

export type CreatePolicyResponse = z.infer<typeof CreatePolicyResponseSchema>

export const MalformedPolicyExceptionSchema = z.any()

export type MalformedPolicyException = z.infer<typeof MalformedPolicyExceptionSchema>

export const IsDefaultVersionSchema = z.boolean()

export type IsDefaultVersion = z.infer<typeof IsDefaultVersionSchema>

export const CreatePolicyVersionResponseSchema = z
  .object({
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
    policyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'The JSON document that describes the policy.' }),
      )
      .exactOptional(),
    policyVersionId: z
      .intersection(PolicyVersionIdSchema, z.any().meta({ description: 'The policy version ID.' }))
      .exactOptional(),
    isDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z.any().meta({ description: 'Specifies whether the policy version is the default.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output of the CreatePolicyVersion operation.' })

export type CreatePolicyVersionResponse = z.infer<typeof CreatePolicyVersionResponseSchema>

export const VersionsLimitExceededExceptionSchema = z.any()

export type VersionsLimitExceededException = z.infer<typeof VersionsLimitExceededExceptionSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true })

export type DateType = z.infer<typeof DateTypeSchema>

export const CreateProvisioningClaimResponseSchema = z.object({
  certificateId: z
    .intersection(CertificateIdSchema, z.any().meta({ description: 'The ID of the certificate.' }))
    .exactOptional(),
  certificatePem: z
    .intersection(
      CertificatePemSchema,
      z.any().meta({ description: 'The provisioning claim certificate.' }),
    )
    .exactOptional(),
  keyPair: z
    .intersection(KeyPairSchema, z.any().meta({ description: 'The provisioning claim key pair.' }))
    .exactOptional(),
  expiration: z
    .intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The provisioning claim expiration time.' }),
    )
    .exactOptional(),
})

export type CreateProvisioningClaimResponse = z.infer<typeof CreateProvisioningClaimResponseSchema>

export const TemplateArnSchema = z.string()

export type TemplateArn = z.infer<typeof TemplateArnSchema>

export const TemplateNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(36)

export type TemplateName = z.infer<typeof TemplateNameSchema>

export const TemplateVersionIdSchema = z.int()

export type TemplateVersionId = z.infer<typeof TemplateVersionIdSchema>

export const CreateProvisioningTemplateResponseSchema = z.object({
  templateArn: z
    .intersection(
      TemplateArnSchema,
      z.any().meta({ description: 'The ARN that identifies the provisioning template.' }),
    )
    .exactOptional(),
  templateName: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the provisioning template.' }),
    )
    .exactOptional(),
  defaultVersionId: z
    .intersection(
      TemplateVersionIdSchema,
      z.any().meta({ description: 'The default version of the provisioning template.' }),
    )
    .exactOptional(),
})

export type CreateProvisioningTemplateResponse = z.infer<
  typeof CreateProvisioningTemplateResponseSchema
>

export const PayloadVersionSchema = z
  .string()
  .regex(/^[0-9-]+$/)
  .min(10)
  .max(32)

export type PayloadVersion = z.infer<typeof PayloadVersionSchema>

export const CreateProvisioningTemplateVersionResponseSchema = z.object({
  templateArn: z
    .intersection(
      TemplateArnSchema,
      z.any().meta({ description: 'The ARN that identifies the provisioning template.' }),
    )
    .exactOptional(),
  templateName: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the provisioning template.' }),
    )
    .exactOptional(),
  versionId: z
    .intersection(
      TemplateVersionIdSchema,
      z.any().meta({ description: 'The version of the provisioning template.' }),
    )
    .exactOptional(),
  isDefaultVersion: z
    .intersection(
      IsDefaultVersionSchema,
      z
        .any()
        .meta({
          description:
            'True if the provisioning template version is the default version, otherwise false.',
        }),
    )
    .exactOptional(),
})

export type CreateProvisioningTemplateVersionResponse = z.infer<
  typeof CreateProvisioningTemplateVersionResponseSchema
>

export const RoleAliasSchema = z
  .string()
  .regex(/[\w=,@-]+/)
  .min(1)
  .max(128)

export type RoleAlias = z.infer<typeof RoleAliasSchema>

export const CreateRoleAliasResponseSchema = z.object({
  roleAlias: z
    .intersection(RoleAliasSchema, z.any().meta({ description: 'The role alias.' }))
    .exactOptional(),
  roleAliasArn: z
    .intersection(RoleAliasArnSchema, z.any().meta({ description: 'The role alias ARN.' }))
    .exactOptional(),
})

export type CreateRoleAliasResponse = z.infer<typeof CreateRoleAliasResponseSchema>

export const ScheduledAuditArnSchema = z.string()

export type ScheduledAuditArn = z.infer<typeof ScheduledAuditArnSchema>

export const CreateScheduledAuditResponseSchema = z.object({
  scheduledAuditArn: z
    .intersection(
      ScheduledAuditArnSchema,
      z.any().meta({ description: 'The ARN of the scheduled audit.' }),
    )
    .exactOptional(),
})

export type CreateScheduledAuditResponse = z.infer<typeof CreateScheduledAuditResponseSchema>

export const AuditCheckNameSchema = z
  .string()
  .meta({
    description:
      'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
  })

export type AuditCheckName = z.infer<typeof AuditCheckNameSchema>

export const SecurityProfileNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type SecurityProfileName = z.infer<typeof SecurityProfileNameSchema>

export const SecurityProfileArnSchema = z.string()

export type SecurityProfileArn = z.infer<typeof SecurityProfileArnSchema>

export const CreateSecurityProfileResponseSchema = z.object({
  securityProfileName: z
    .intersection(
      SecurityProfileNameSchema,
      z.any().meta({ description: 'The name you gave to the security profile.' }),
    )
    .exactOptional(),
  securityProfileArn: z
    .intersection(
      SecurityProfileArnSchema,
      z.any().meta({ description: 'The ARN of the security profile.' }),
    )
    .exactOptional(),
})

export type CreateSecurityProfileResponse = z.infer<typeof CreateSecurityProfileResponseSchema>

export const BehaviorNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type BehaviorName = z.infer<typeof BehaviorNameSchema>

export const BehaviorMetricSchema = z.string()

export type BehaviorMetric = z.infer<typeof BehaviorMetricSchema>

export const DimensionValueOperatorSchema = z.enum(['IN', 'NOT_IN'])

export type DimensionValueOperator = z.infer<typeof DimensionValueOperatorSchema>

export const MetricDimensionSchema = z
  .object({
    dimensionName: z.intersection(
      DimensionNameSchema,
      z.any().meta({ description: 'A unique identifier for the dimension.' }),
    ),
    operator: z
      .intersection(
        DimensionValueOperatorSchema,
        z
          .any()
          .meta({
            description:
              "Defines how the <code>dimensionValues</code> of a dimension are interpreted. For example, for dimension type TOPIC_FILTER, the <code>IN</code> operator, a message will be counted only if its topic matches one of the topic filters. With <code>NOT_IN</code> operator, a message will be counted only if it doesn't match any of the topic filters. The operator is optional: if it's not provided (is <code>null</code>), it will be interpreted as <code>IN</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension of a metric.' })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const ComparisonOperatorSchema = z.enum([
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
])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const UnsignedLongSchema = z.int().min(0)

export type UnsignedLong = z.infer<typeof UnsignedLongSchema>

export const CidrSchema = z
  .string()
  .regex(/[a-fA-F0-9:\.\/]+/)
  .min(2)
  .max(43)

export type Cidr = z.infer<typeof CidrSchema>

export const CidrsSchema = z.array(CidrSchema)

export type Cidrs = z.infer<typeof CidrsSchema>

export const PortSchema = z.int().min(0).max(65535)

export type Port = z.infer<typeof PortSchema>

export const PortsSchema = z.array(PortSchema)

export type Ports = z.infer<typeof PortsSchema>

export const NumberSchema = z.number()

export type Number = z.infer<typeof NumberSchema>

export const NumberListSchema = z.array(NumberSchema)

export type NumberList = z.infer<typeof NumberListSchema>

export const StringValueSchema = z.string()

export type StringValue = z.infer<typeof StringValueSchema>

export const StringListSchema = z.array(StringValueSchema)

export type StringList = z.infer<typeof StringListSchema>

export const MetricValueSchema = z
  .object({
    count: z
      .intersection(
        UnsignedLongSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>comparisonOperator</code> calls for a numeric value, use this to specify that numeric value to be compared with the <code>metric</code>.',
          }),
      )
      .exactOptional(),
    cidrs: z
      .intersection(
        CidrsSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>comparisonOperator</code> calls for a set of CIDRs, use this to specify that set to be compared with the <code>metric</code>.',
          }),
      )
      .exactOptional(),
    ports: z
      .intersection(
        PortsSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>comparisonOperator</code> calls for a set of ports, use this to specify that set to be compared with the <code>metric</code>.',
          }),
      )
      .exactOptional(),
    number: z
      .intersection(NumberSchema, z.any().meta({ description: ' The numeral value of a metric. ' }))
      .exactOptional(),
    numbers: z
      .intersection(
        NumberListSchema,
        z.any().meta({ description: ' The numeral values of a metric. ' }),
      )
      .exactOptional(),
    strings: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: ' The string values of a metric. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The value to be compared with the <code>metric</code>.' })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const DurationSecondsSchema = z.int()

export type DurationSeconds = z.infer<typeof DurationSecondsSchema>

export const ConsecutiveDatapointsToAlarmSchema = z.int().min(1).max(10)

export type ConsecutiveDatapointsToAlarm = z.infer<typeof ConsecutiveDatapointsToAlarmSchema>

export const ConsecutiveDatapointsToClearSchema = z.int().min(1).max(10)

export type ConsecutiveDatapointsToClear = z.infer<typeof ConsecutiveDatapointsToClearSchema>

export const EvaluationStatisticSchema = z
  .string()
  .regex(/(p0|p0\.1|p0\.01|p1|p10|p50|p90|p99|p99\.9|p99\.99|p100)/)

export type EvaluationStatistic = z.infer<typeof EvaluationStatisticSchema>

export const StatisticalThresholdSchema = z
  .object({
    statistic: z
      .intersection(
        EvaluationStatisticSchema,
        z
          .any()
          .meta({
            description:
              'The percentile that resolves to a threshold value by which compliance with a behavior is determined. Metrics are collected over the specified period (<code>durationSeconds</code>) from all reporting devices in your account and statistical ranks are calculated. Then, the measurements from a device are collected over the same period. If the accumulated measurements from the device fall above or below (<code>comparisonOperator</code>) the value associated with the percentile specified, then the device is considered to be in compliance with the behavior, otherwise a violation occurs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
  })

export type StatisticalThreshold = z.infer<typeof StatisticalThresholdSchema>

export const ConfidenceLevelSchema = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export type ConfidenceLevel = z.infer<typeof ConfidenceLevelSchema>

export const MachineLearningDetectionConfigSchema = z
  .object({
    confidenceLevel: z.intersection(
      ConfidenceLevelSchema,
      z
        .any()
        .meta({
          description:
            ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
        }),
    ),
  })
  .meta({ description: ' The configuration of an ML Detect Security Profile. ' })

export type MachineLearningDetectionConfig = z.infer<typeof MachineLearningDetectionConfigSchema>

export const BehaviorCriteriaSchema = z
  .object({
    comparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The operator that relates the thing measured (<code>metric</code>) to the criteria (containing a <code>value</code> or <code>statisticalThreshold</code>). Valid operators include:</p> <ul> <li> <p> <code>string-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>number-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>ip-address-list</code>: <code>in-cidr-set</code> and <code>not-in-cidr-set</code> </p> </li> <li> <p> <code>number</code>: <code>less-than</code>, <code>less-than-equals</code>, <code>greater-than</code>, and <code>greater-than-equals</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value to be compared with the <code>metric</code>.' }),
      )
      .exactOptional(),
    durationSeconds: z
      .intersection(
        DurationSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Use this to specify the time duration over which the behavior is evaluated, for those criteria that have a time dimension (for example, <code>NUM_MESSAGES_SENT</code>). For a <code>statisticalThreshhold</code> metric comparison, measurements from all devices are accumulated over this time duration before being used to calculate percentiles, and later, measurements from an individual device are also accumulated over this time duration before being given a percentile rank. Cannot be used with list-based metric datatypes.',
          }),
      )
      .exactOptional(),
    consecutiveDatapointsToAlarm: z
      .intersection(
        ConsecutiveDatapointsToAlarmSchema,
        z
          .any()
          .meta({
            description:
              'If a device is in violation of the behavior for the specified number of consecutive datapoints, an alarm occurs. If not specified, the default is 1.',
          }),
      )
      .exactOptional(),
    consecutiveDatapointsToClear: z
      .intersection(
        ConsecutiveDatapointsToClearSchema,
        z
          .any()
          .meta({
            description:
              'If an alarm has occurred and the offending device is no longer in violation of the behavior for the specified number of consecutive datapoints, the alarm is cleared. If not specified, the default is 1.',
          }),
      )
      .exactOptional(),
    statisticalThreshold: z
      .intersection(
        StatisticalThresholdSchema,
        z
          .any()
          .meta({
            description:
              'A statistical ranking (percentile)that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
          }),
      )
      .exactOptional(),
    mlDetectionConfig: z
      .intersection(
        MachineLearningDetectionConfigSchema,
        z.any().meta({ description: ' The configuration of an ML Detect ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The criteria by which the behavior is determined to be normal.' })

export type BehaviorCriteria = z.infer<typeof BehaviorCriteriaSchema>

export const SuppressAlertsSchema = z.boolean()

export type SuppressAlerts = z.infer<typeof SuppressAlertsSchema>

export const BehaviorSchema = z
  .object({
    name: z.intersection(
      BehaviorNameSchema,
      z.any().meta({ description: "The name you've given to the behavior." }),
    ),
    metric: z
      .intersection(
        BehaviorMetricSchema,
        z.any().meta({ description: 'What is measured by the behavior.' }),
      )
      .exactOptional(),
    metricDimension: z
      .intersection(
        MetricDimensionSchema,
        z
          .any()
          .meta({
            description:
              "The dimension for a metric in your behavior. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric to only MQTT topics where the name matches the pattern specified in the dimension. This can't be used with custom metrics.",
          }),
      )
      .exactOptional(),
    criteria: z
      .intersection(
        BehaviorCriteriaSchema,
        z
          .any()
          .meta({
            description:
              'The criteria that determine if a device is behaving normally in regard to the <code>metric</code>.',
          }),
      )
      .exactOptional(),
    suppressAlerts: z
      .intersection(SuppressAlertsSchema, z.any().meta({ description: ' Suppresses alerts. ' }))
      .exactOptional(),
  })
  .meta({ description: 'A Device Defender security profile behavior.' })

export type Behavior = z.infer<typeof BehaviorSchema>

export const AlertTargetArnSchema = z.string()

export type AlertTargetArn = z.infer<typeof AlertTargetArnSchema>

export const AlertTargetSchema = z
  .object({
    alertTargetArn: z.intersection(
      AlertTargetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the notification target to which alerts are sent.',
        }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to send alerts to the notification target.',
        }),
    ),
  })
  .meta({ description: 'A structure containing the alert target ARN and the role ARN.' })

export type AlertTarget = z.infer<typeof AlertTargetSchema>

export const MetricToRetainSchema = z
  .object({
    metric: z.intersection(
      BehaviorMetricSchema,
      z.any().meta({ description: 'What is measured by the behavior.' }),
    ),
    metricDimension: z
      .intersection(
        MetricDimensionSchema,
        z
          .any()
          .meta({
            description: "The dimension of a metric. This can't be used with custom metrics.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The metric you want to retain. Dimensions are optional.' })

export type MetricToRetain = z.infer<typeof MetricToRetainSchema>

export const StreamArnSchema = z.string()

export type StreamArn = z.infer<typeof StreamArnSchema>

export const StreamDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)

export type StreamDescription = z.infer<typeof StreamDescriptionSchema>

export const StreamVersionSchema = z.int().min(0).max(65535)

export type StreamVersion = z.infer<typeof StreamVersionSchema>

export const CreateStreamResponseSchema = z.object({
  streamId: z
    .intersection(StreamIdSchema, z.any().meta({ description: 'The stream ID.' }))
    .exactOptional(),
  streamArn: z
    .intersection(StreamArnSchema, z.any().meta({ description: 'The stream ARN.' }))
    .exactOptional(),
  description: z
    .intersection(
      StreamDescriptionSchema,
      z.any().meta({ description: 'A description of the stream.' }),
    )
    .exactOptional(),
  streamVersion: z
    .intersection(StreamVersionSchema, z.any().meta({ description: 'The version of the stream.' }))
    .exactOptional(),
})

export type CreateStreamResponse = z.infer<typeof CreateStreamResponseSchema>

export const StreamFileSchema = z
  .object({
    fileId: z
      .intersection(FileIdSchema, z.any().meta({ description: 'The file ID.' }))
      .exactOptional(),
    s3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The location of the file in S3.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a file to stream.' })

export type StreamFile = z.infer<typeof StreamFileSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingName = z.infer<typeof ThingNameSchema>

export const ThingArnSchema = z.string()

export type ThingArn = z.infer<typeof ThingArnSchema>

export const ThingIdSchema = z.string()

export type ThingId = z.infer<typeof ThingIdSchema>

export const CreateThingResponseSchema = z
  .object({
    thingName: z
      .intersection(ThingNameSchema, z.any().meta({ description: 'The name of the new thing.' }))
      .exactOptional(),
    thingArn: z
      .intersection(ThingArnSchema, z.any().meta({ description: 'The ARN of the new thing.' }))
      .exactOptional(),
    thingId: z
      .intersection(ThingIdSchema, z.any().meta({ description: 'The thing ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output of the CreateThing operation.' })

export type CreateThingResponse = z.infer<typeof CreateThingResponseSchema>

export const CreateThingGroupResponseSchema = z.object({
  thingGroupName: z
    .intersection(ThingGroupNameSchema, z.any().meta({ description: 'The thing group name.' }))
    .exactOptional(),
  thingGroupArn: z
    .intersection(ThingGroupArnSchema, z.any().meta({ description: 'The thing group ARN.' }))
    .exactOptional(),
  thingGroupId: z
    .intersection(ThingGroupIdSchema, z.any().meta({ description: 'The thing group ID.' }))
    .exactOptional(),
})

export type CreateThingGroupResponse = z.infer<typeof CreateThingGroupResponseSchema>

export const ThingTypeNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type ThingTypeName = z.infer<typeof ThingTypeNameSchema>

export const ThingTypeArnSchema = z.string()

export type ThingTypeArn = z.infer<typeof ThingTypeArnSchema>

export const ThingTypeIdSchema = z.string()

export type ThingTypeId = z.infer<typeof ThingTypeIdSchema>

export const CreateThingTypeResponseSchema = z
  .object({
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z.any().meta({ description: 'The name of the thing type.' }),
      )
      .exactOptional(),
    thingTypeArn: z
      .intersection(
        ThingTypeArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the thing type.' }),
      )
      .exactOptional(),
    thingTypeId: z
      .intersection(ThingTypeIdSchema, z.any().meta({ description: 'The thing type ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output of the CreateThingType operation.' })

export type CreateThingTypeResponse = z.infer<typeof CreateThingTypeResponseSchema>

export const ThingTypeDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)

export type ThingTypeDescription = z.infer<typeof ThingTypeDescriptionSchema>

export const AttributeNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.,@\/:#-]+/)
  .max(128)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const SearchableAttributesSchema = z.array(AttributeNameSchema)

export type SearchableAttributes = z.infer<typeof SearchableAttributesSchema>

export const SQLSchema = z.string()

export type SQL = z.infer<typeof SQLSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const TableNameSchema = z.string()

export type TableName = z.infer<typeof TableNameSchema>

export const AwsArnSchema = z.string()

export type AwsArn = z.infer<typeof AwsArnSchema>

export const DynamoOperationSchema = z.string()

export type DynamoOperation = z.infer<typeof DynamoOperationSchema>

export const HashKeyFieldSchema = z.string()

export type HashKeyField = z.infer<typeof HashKeyFieldSchema>

export const HashKeyValueSchema = z.string()

export type HashKeyValue = z.infer<typeof HashKeyValueSchema>

export const DynamoKeyTypeSchema = z.enum(['STRING', 'NUMBER'])

export type DynamoKeyType = z.infer<typeof DynamoKeyTypeSchema>

export const RangeKeyFieldSchema = z.string()

export type RangeKeyField = z.infer<typeof RangeKeyFieldSchema>

export const RangeKeyValueSchema = z.string()

export type RangeKeyValue = z.infer<typeof RangeKeyValueSchema>

export const PayloadFieldSchema = z.string()

export type PayloadField = z.infer<typeof PayloadFieldSchema>

export const DynamoDBActionSchema = z
  .object({
    tableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of the DynamoDB table.' }),
    ),
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the IAM role that grants access to the DynamoDB table.' }),
    ),
    operation: z
      .intersection(
        DynamoOperationSchema,
        z
          .any()
          .meta({
            description:
              'The type of operation to be performed. This follows the substitution template, so it can be <code>${operation}</code>, but the substitution must result in one of the following: <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code>.',
          }),
      )
      .exactOptional(),
    hashKeyField: z.intersection(
      HashKeyFieldSchema,
      z.any().meta({ description: 'The hash key name.' }),
    ),
    hashKeyValue: z.intersection(
      HashKeyValueSchema,
      z.any().meta({ description: 'The hash key value.' }),
    ),
    hashKeyType: z
      .intersection(
        DynamoKeyTypeSchema,
        z.any().meta({ description: 'The hash key type. Valid values are "STRING" or "NUMBER"' }),
      )
      .exactOptional(),
    rangeKeyField: z
      .intersection(RangeKeyFieldSchema, z.any().meta({ description: 'The range key name.' }))
      .exactOptional(),
    rangeKeyValue: z
      .intersection(RangeKeyValueSchema, z.any().meta({ description: 'The range key value.' }))
      .exactOptional(),
    rangeKeyType: z
      .intersection(
        DynamoKeyTypeSchema,
        z.any().meta({ description: 'The range key type. Valid values are "STRING" or "NUMBER"' }),
      )
      .exactOptional(),
    payloadField: z
      .intersection(
        PayloadFieldSchema,
        z.any().meta({ description: 'The action payload. This name can be customized.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
  })

export type DynamoDBAction = z.infer<typeof DynamoDBActionSchema>

export const PutItemInputSchema = z
  .object({
    tableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The table where the message data will be written.' }),
    ),
  })
  .meta({
    description:
      'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
  })

export type PutItemInput = z.infer<typeof PutItemInputSchema>

export const DynamoDBv2ActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the IAM role that grants access to the DynamoDB table.' }),
    ),
    putItem: z.intersection(
      PutItemInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the DynamoDB table to which the message data will be written. For example:</p> <p> <code>{ "dynamoDBv2": { "roleArn": "aws:iam:12341251:my-role" "putItem": { "tableName": "my-table" } } }</code> </p> <p>Each attribute in the message payload will be written to a separate column in the DynamoDB database.</p>',
        }),
    ),
  })
  .meta({
    description:
      "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
  })

export type DynamoDBv2Action = z.infer<typeof DynamoDBv2ActionSchema>

export const FunctionArnSchema = z.string()

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const LambdaActionSchema = z
  .object({
    functionArn: z.intersection(
      FunctionArnSchema,
      z.any().meta({ description: 'The ARN of the Lambda function.' }),
    ),
  })
  .meta({ description: 'Describes an action to invoke a Lambda function.' })

export type LambdaAction = z.infer<typeof LambdaActionSchema>

export const MessageFormatSchema = z.enum(['RAW', 'JSON'])

export type MessageFormat = z.infer<typeof MessageFormatSchema>

export const SnsActionSchema = z
  .object({
    targetArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the SNS topic.' }),
    ),
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
    ),
    messageFormat: z
      .intersection(
        MessageFormatSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW". The default value of the attribute is "RAW". SNS uses this setting to determine if the payload should be parsed and relevant platform-specific bits of the payload should be extracted. To read more about SNS message formats, see <a href="https://docs.aws.amazon.com/sns/latest/dg/json-formats.html">https://docs.aws.amazon.com/sns/latest/dg/json-formats.html</a> refer to their official documentation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action to publish to an Amazon SNS topic.' })

export type SnsAction = z.infer<typeof SnsActionSchema>

export const QueueUrlSchema = z.string()

export type QueueUrl = z.infer<typeof QueueUrlSchema>

export const UseBase64Schema = z.boolean()

export type UseBase64 = z.infer<typeof UseBase64Schema>

export const SqsActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
    ),
    queueUrl: z.intersection(
      QueueUrlSchema,
      z.any().meta({ description: 'The URL of the Amazon SQS queue.' }),
    ),
    useBase64: z
      .intersection(
        UseBase64Schema,
        z.any().meta({ description: 'Specifies whether to use Base64 encoding.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action to publish data to an Amazon SQS queue.' })

export type SqsAction = z.infer<typeof SqsActionSchema>

export const StreamNameSchema = z.string()

export type StreamName = z.infer<typeof StreamNameSchema>

export const PartitionKeySchema = z.string()

export type PartitionKey = z.infer<typeof PartitionKeySchema>

export const KinesisActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the IAM role that grants access to the Amazon Kinesis stream.',
        }),
    ),
    streamName: z.intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the Amazon Kinesis stream.' }),
    ),
    partitionKey: z
      .intersection(PartitionKeySchema, z.any().meta({ description: 'The partition key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an action to write data to an Amazon Kinesis stream.' })

export type KinesisAction = z.infer<typeof KinesisActionSchema>

export const TopicPatternSchema = z.string()

export type TopicPattern = z.infer<typeof TopicPatternSchema>

export const QosSchema = z.int().min(0).max(1)

export type Qos = z.infer<typeof QosSchema>

export const PayloadFormatIndicatorSchema = z.string().min(0).max(1024)

export type PayloadFormatIndicator = z.infer<typeof PayloadFormatIndicatorSchema>

export const ContentTypeSchema = z.string().min(0).max(1024)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const ResponseTopicSchema = z.string().min(0).max(1024)

export type ResponseTopic = z.infer<typeof ResponseTopicSchema>

export const CorrelationDataSchema = z.string().min(0).max(1024)

export type CorrelationData = z.infer<typeof CorrelationDataSchema>

export const MessageExpirySchema = z.string().min(0).max(1024)

export type MessageExpiry = z.infer<typeof MessageExpirySchema>

export const UserPropertyKeySchema = z.string().min(0).max(1024)

export type UserPropertyKey = z.infer<typeof UserPropertyKeySchema>

export const UserPropertyValueSchema = z.string().min(0).max(1024)

export type UserPropertyValue = z.infer<typeof UserPropertyValueSchema>

export const UserPropertySchema = z
  .object({
    key: z.intersection(
      UserPropertyKeySchema,
      z.any().meta({ description: 'A key to be specified in <code>UserProperty</code>.' }),
    ),
    value: z.intersection(
      UserPropertyValueSchema,
      z.any().meta({ description: 'A value to be specified in <code>UserProperty</code>.' }),
    ),
  })
  .meta({
    description:
      'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
  })

export type UserProperty = z.infer<typeof UserPropertySchema>

export const UserPropertiesSchema = z.array(UserPropertySchema).min(1).max(100)

export type UserProperties = z.infer<typeof UserPropertiesSchema>

export const MqttHeadersSchema = z
  .object({
    payloadFormatIndicator: z
      .intersection(
        PayloadFormatIndicatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>An <code>Enum</code> string value that indicates whether the payload is formatted as UTF-8.</p> <p>Valid values are <code>UNSPECIFIED_BYTES</code> and <code>UTF8_DATA</code>.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901111"> Payload Format Indicator</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          }),
      )
      .exactOptional(),
    contentType: z
      .intersection(
        ContentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A UTF-8 encoded string that describes the content of the publishing message.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901118"> Content Type</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          }),
      )
      .exactOptional(),
    responseTopic: z
      .intersection(
        ResponseTopicSchema,
        z
          .any()
          .meta({
            description:
              '<p>A UTF-8 encoded string that\'s used as the topic name for a response message. The response topic is used to describe the topic which the receiver should publish to as part of the request-response flow. The topic must not contain wildcard characters.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901114"> Response Topic</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          }),
      )
      .exactOptional(),
    correlationData: z
      .intersection(
        CorrelationDataSchema,
        z
          .any()
          .meta({
            description:
              '<p>The base64-encoded binary data used by the sender of the request message to identify which request the response message is for when it\'s received.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901115"> Correlation Data</a> from the MQTT Version 5.0 specification.</p> <note> <p> This binary data must be based64-encoded. </p> </note> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          }),
      )
      .exactOptional(),
    messageExpiry: z
      .intersection(
        MessageExpirySchema,
        z
          .any()
          .meta({
            description:
              '<p>A user-defined integer value that will persist a message at the message broker for a specified amount of time to ensure that the message will expire if it\'s no longer relevant to the subscriber. The value of <code>messageExpiry</code> represents the number of seconds before it expires. For more information about the limits of <code>messageExpiry</code>, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">Amazon Web Services IoT Core message broker and protocol limits and quotas </a> from the Amazon Web Services Reference Guide.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
          }),
      )
      .exactOptional(),
    userProperties: z
      .intersection(
        UserPropertiesSchema,
        z
          .any()
          .meta({
            description: 'An array of key-value pairs that you define in the MQTT5 header.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
  })

export type MqttHeaders = z.infer<typeof MqttHeadersSchema>

export const RepublishActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
    ),
    topic: z.intersection(
      TopicPatternSchema,
      z.any().meta({ description: 'The name of the MQTT topic.' }),
    ),
    qos: z
      .intersection(
        QosSchema,
        z
          .any()
          .meta({
            description:
              'The Quality of Service (QoS) level to use when republishing messages. The default value is 0.',
          }),
      )
      .exactOptional(),
    headers: z
      .intersection(
        MqttHeadersSchema,
        z
          .any()
          .meta({
            description:
              'MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from the Amazon Web Services IoT Core Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action to republish to another topic.' })

export type RepublishAction = z.infer<typeof RepublishActionSchema>

export const BucketNameSchema = z.string()

export type BucketName = z.infer<typeof BucketNameSchema>

export const KeySchema = z.string()

export type Key = z.infer<typeof KeySchema>

export const CannedAccessControlListSchema = z.enum([
  'private',
  'public-read',
  'public-read-write',
  'aws-exec-read',
  'authenticated-read',
  'bucket-owner-read',
  'bucket-owner-full-control',
  'log-delivery-write',
])

export type CannedAccessControlList = z.infer<typeof CannedAccessControlListSchema>

export const S3ActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
    ),
    bucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The Amazon S3 bucket.' }),
    ),
    key: z.intersection(
      KeySchema,
      z
        .any()
        .meta({
          description:
            'The object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/list_amazons3.html">Actions, resources, and condition keys for Amazon S3</a>.',
        }),
    ),
    cannedAcl: z
      .intersection(
        CannedAccessControlListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 canned ACL that controls access to the object identified by the object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">S3 canned ACLs</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action to write data to an Amazon S3 bucket.' })

export type S3Action = z.infer<typeof S3ActionSchema>

export const DeliveryStreamNameSchema = z.string()

export type DeliveryStreamName = z.infer<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = z.string().regex(/([\n\t])|(\r\n)|(,)/)

export type FirehoseSeparator = z.infer<typeof FirehoseSeparatorSchema>

export const BatchModeSchema = z.boolean()

export type BatchMode = z.infer<typeof BatchModeSchema>

export const FirehoseActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description: 'The IAM role that grants access to the Amazon Kinesis Firehose stream.',
        }),
    ),
    deliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The delivery stream name.' }),
    ),
    separator: z
      .intersection(
        FirehoseSeparatorSchema,
        z
          .any()
          .meta({
            description:
              "A character separator that will be used to separate records written to the Firehose stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
          }),
      )
      .exactOptional(),
    batchMode: z
      .intersection(
        BatchModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to deliver the Kinesis Data Firehose stream as a batch by using <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a>. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule\'s SQL statement evaluates to an Array, each Array element forms one record in the <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a> request. The resulting array can\'t have more than 500 records.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an action that writes data to an Amazon Kinesis Firehose stream.',
  })

export type FirehoseAction = z.infer<typeof FirehoseActionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const CloudwatchMetricActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role that allows access to the CloudWatch metric.' }),
    ),
    metricNamespace: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The CloudWatch metric namespace name.' }),
    ),
    metricName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The CloudWatch metric name.' }),
    ),
    metricValue: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The CloudWatch metric value.' }),
    ),
    metricUnit: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#Unit">metric unit</a> supported by CloudWatch.',
        }),
    ),
    metricTimestamp: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#about_timestamp">Unix timestamp</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action that captures a CloudWatch metric.' })

export type CloudwatchMetricAction = z.infer<typeof CloudwatchMetricActionSchema>

export const AlarmNameSchema = z.string()

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const StateReasonSchema = z.string()

export type StateReason = z.infer<typeof StateReasonSchema>

export const StateValueSchema = z.string()

export type StateValue = z.infer<typeof StateValueSchema>

export const CloudwatchAlarmActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role that allows access to the CloudWatch alarm.' }),
    ),
    alarmName: z.intersection(
      AlarmNameSchema,
      z.any().meta({ description: 'The CloudWatch alarm name.' }),
    ),
    stateReason: z.intersection(
      StateReasonSchema,
      z.any().meta({ description: 'The reason for the alarm change.' }),
    ),
    stateValue: z.intersection(
      StateValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the alarm state. Acceptable values are: OK, ALARM, INSUFFICIENT_DATA.',
        }),
    ),
  })
  .meta({ description: 'Describes an action that updates a CloudWatch alarm.' })

export type CloudwatchAlarmAction = z.infer<typeof CloudwatchAlarmActionSchema>

export const LogGroupNameSchema = z.string()

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const CloudwatchLogsActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role that allows access to the CloudWatch log.' }),
    ),
    logGroupName: z.intersection(
      LogGroupNameSchema,
      z.any().meta({ description: 'The CloudWatch log group to which the action sends data.' }),
    ),
    batchMode: z
      .intersection(
        BatchModeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether batches of log records will be extracted and uploaded into CloudWatch. Values include <code>true</code> or <code>false</code> <i>(default)</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an action that sends data to CloudWatch Logs.' })

export type CloudwatchLogsAction = z.infer<typeof CloudwatchLogsActionSchema>

export const ElasticsearchEndpointSchema = z.string().regex(/https?:\/\/.*/)

export type ElasticsearchEndpoint = z.infer<typeof ElasticsearchEndpointSchema>

export const ElasticsearchIndexSchema = z.string()

export type ElasticsearchIndex = z.infer<typeof ElasticsearchIndexSchema>

export const ElasticsearchTypeSchema = z.string()

export type ElasticsearchType = z.infer<typeof ElasticsearchTypeSchema>

export const ElasticsearchIdSchema = z.string()

export type ElasticsearchId = z.infer<typeof ElasticsearchIdSchema>

export const ElasticsearchActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role ARN that has access to OpenSearch.' }),
    ),
    endpoint: z.intersection(
      ElasticsearchEndpointSchema,
      z.any().meta({ description: 'The endpoint of your OpenSearch domain.' }),
    ),
    index: z.intersection(
      ElasticsearchIndexSchema,
      z.any().meta({ description: 'The index where you want to store your data.' }),
    ),
    type: z.intersection(
      ElasticsearchTypeSchema,
      z.any().meta({ description: 'The type of document you are storing.' }),
    ),
    id: z.intersection(
      ElasticsearchIdSchema,
      z.any().meta({ description: 'The unique identifier for the document you are storing.' }),
    ),
  })
  .meta({
    description:
      '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
  })

export type ElasticsearchAction = z.infer<typeof ElasticsearchActionSchema>

export const SalesforceTokenSchema = z.string().min(40)

export type SalesforceToken = z.infer<typeof SalesforceTokenSchema>

export const SalesforceEndpointSchema = z
  .string()
  .regex(
    /https:\/\/ingestion-[a-zA-Z0-9]{1,12}\.[a-zA-Z0-9]+\.((sfdc-matrix\.net)|(sfdcnow\.com))\/streams\/\w{1,20}\/\w{1,20}\/event/,
  )
  .max(2000)

export type SalesforceEndpoint = z.infer<typeof SalesforceEndpointSchema>

export const SalesforceActionSchema = z
  .object({
    token: z.intersection(
      SalesforceTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to authenticate access to the Salesforce IoT Cloud Input Stream. The token is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
        }),
    ),
    url: z.intersection(
      SalesforceEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The URL exposed by the Salesforce IoT Cloud Input Stream. The URL is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
        }),
    ),
  })
  .meta({
    description: 'Describes an action to write a message to a Salesforce IoT Cloud Input Stream.',
  })

export type SalesforceAction = z.infer<typeof SalesforceActionSchema>

export const ChannelNameSchema = z.string()

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const IotAnalyticsActionSchema = z
  .object({
    channelArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({
            description:
              '(deprecated) The ARN of the IoT Analytics channel to which message data will be sent.',
          }),
      )
      .exactOptional(),
    channelName: z
      .intersection(
        ChannelNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the IoT Analytics channel to which message data will be sent.',
          }),
      )
      .exactOptional(),
    batchMode: z
      .intersection(
        BatchModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether to process the action as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is delivered as a separate message when passed by <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_BatchPutMessage.html"> <code>BatchPutMessage</code> </a> to the IoT Analytics channel. The resulting array can\'t have more than 100 messages.</p>',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role which has a policy that grants IoT Analytics permission to send message data via IoT Analytics (iotanalytics:BatchPutMessage).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Sends message data to an IoT Analytics channel.' })

export type IotAnalyticsAction = z.infer<typeof IotAnalyticsActionSchema>

export const InputNameSchema = z.string().min(1).max(128)

export type InputName = z.infer<typeof InputNameSchema>

export const MessageIdSchema = z.string().max(128)

export type MessageId = z.infer<typeof MessageIdSchema>

export const IotEventsActionSchema = z
  .object({
    inputName: z.intersection(
      InputNameSchema,
      z.any().meta({ description: 'The name of the IoT Events input.' }),
    ),
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the message. The default <code>messageId</code> is a new UUID value.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>--a new UUID value will be assigned.</p> <p>Assign a value to this property to ensure that only one input (message) with a given <code>messageId</code> will be processed by an IoT Events detector.</p>",
          }),
      )
      .exactOptional(),
    batchMode: z
      .intersection(
        BatchModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Whether to process the event actions as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>. </p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is treated as a separate message when it's sent to IoT Events by calling <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchPutMessage.html\"> <code>BatchPutMessage</code> </a>. The resulting array can't have more than 10 messages.</p>",
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT permission to send an input to an IoT Events detector. ("Action":"iotevents:BatchPutMessage").',
        }),
    ),
  })
  .meta({ description: 'Sends an input to an IoT Events detector.' })

export type IotEventsAction = z.infer<typeof IotEventsActionSchema>

export const AssetPropertyEntryIdSchema = z.string()

export type AssetPropertyEntryId = z.infer<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = z.string()

export type AssetId = z.infer<typeof AssetIdSchema>

export const AssetPropertyIdSchema = z.string()

export type AssetPropertyId = z.infer<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = z.string().min(1)

export type AssetPropertyAlias = z.infer<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = z.string().min(1).max(1024)

export type AssetPropertyStringValue = z.infer<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = z.string()

export type AssetPropertyIntegerValue = z.infer<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = z.string()

export type AssetPropertyDoubleValue = z.infer<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = z.string()

export type AssetPropertyBooleanValue = z.infer<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = z
  .object({
    stringValue: z
      .intersection(
        AssetPropertyStringValueSchema,
        z
          .any()
          .meta({
            description:
              'Optional. The string value of the value entry. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
    integerValue: z
      .intersection(
        AssetPropertyIntegerValueSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A string that contains the integer value of the value entry. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
    doubleValue: z
      .intersection(
        AssetPropertyDoubleValueSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A string that contains the double value of the value entry. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
    booleanValue: z
      .intersection(
        AssetPropertyBooleanValueSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A string that contains the boolean value (<code>true</code> or <code>false</code>) of the value entry. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains an asset property value (of a single type).' })

export type AssetPropertyVariant = z.infer<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = z.string()

export type AssetPropertyTimeInSeconds = z.infer<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = z.string()

export type AssetPropertyOffsetInNanos = z.infer<typeof AssetPropertyOffsetInNanosSchema>

export const AssetPropertyTimestampSchema = z
  .object({
    timeInSeconds: z.intersection(
      AssetPropertyTimeInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'A string that contains the time in seconds since epoch. Accepts substitution templates.',
        }),
    ),
    offsetInNanos: z
      .intersection(
        AssetPropertyOffsetInNanosSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A string that contains the nanosecond time offset. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An asset property timestamp entry containing the following information.' })

export type AssetPropertyTimestamp = z.infer<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = z.string()

export type AssetPropertyQuality = z.infer<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = z
  .object({
    value: z.intersection(
      AssetPropertyVariantSchema,
      z.any().meta({ description: 'The value of the asset property.' }),
    ),
    timestamp: z.intersection(
      AssetPropertyTimestampSchema,
      z.any().meta({ description: 'The asset property value timestamp.' }),
    ),
    quality: z
      .intersection(
        AssetPropertyQualitySchema,
        z
          .any()
          .meta({
            description:
              'Optional. A string that describes the quality of the value. Accepts substitution templates. Must be <code>GOOD</code>, <code>BAD</code>, or <code>UNCERTAIN</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An asset property value entry containing the following information.' })

export type AssetPropertyValue = z.infer<typeof AssetPropertyValueSchema>

export const AssetPropertyValueListSchema = z.array(AssetPropertyValueSchema).min(1)

export type AssetPropertyValueList = z.infer<typeof AssetPropertyValueListSchema>

export const PutAssetPropertyValueEntrySchema = z
  .object({
    entryId: z
      .intersection(
        AssetPropertyEntryIdSchema,
        z
          .any()
          .meta({
            description:
              'Optional. A unique identifier for this entry that you can define to better track which message caused an error in case of failure. Accepts substitution templates. Defaults to a new UUID.',
          }),
      )
      .exactOptional(),
    assetId: z
      .intersection(
        AssetIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the IoT SiteWise asset. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
    propertyId: z
      .intersection(
        AssetPropertyIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the asset's property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.",
          }),
      )
      .exactOptional(),
    propertyAlias: z
      .intersection(
        AssetPropertyAliasSchema,
        z
          .any()
          .meta({
            description:
              'The name of the property alias associated with your asset property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
          }),
      )
      .exactOptional(),
    propertyValues: z.intersection(
      AssetPropertyValueListSchema,
      z
        .any()
        .meta({
          description:
            'A list of property values to insert that each contain timestamp, quality, and value (TQV) information.',
        }),
    ),
  })
  .meta({ description: 'An asset property value entry containing the following information.' })

export type PutAssetPropertyValueEntry = z.infer<typeof PutAssetPropertyValueEntrySchema>

export const PutAssetPropertyValueEntryListSchema = z.array(PutAssetPropertyValueEntrySchema).min(1)

export type PutAssetPropertyValueEntryList = z.infer<typeof PutAssetPropertyValueEntryListSchema>

export const IotSiteWiseActionSchema = z
  .object({
    putAssetPropertyValueEntries: z.intersection(
      PutAssetPropertyValueEntryListSchema,
      z.any().meta({ description: 'A list of asset property value entries.' }),
    ),
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT permission to send an asset property value to IoT SiteWise. (<code>"Action": "iotsitewise:BatchPutAssetPropertyValue"</code>). The trust policy can restrict access to specific asset hierarchy paths.',
        }),
    ),
  })
  .meta({
    description:
      'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
  })

export type IotSiteWiseAction = z.infer<typeof IotSiteWiseActionSchema>

export const ExecutionNamePrefixSchema = z.string()

export type ExecutionNamePrefix = z.infer<typeof ExecutionNamePrefixSchema>

export const StateMachineNameSchema = z.string()

export type StateMachineName = z.infer<typeof StateMachineNameSchema>

export const StepFunctionsActionSchema = z
  .object({
    executionNamePrefix: z
      .intersection(
        ExecutionNamePrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) A name will be given to the state machine execution consisting of this prefix followed by a UUID. Step Functions automatically creates a unique name for each state machine execution if one is not provided.',
          }),
      )
      .exactOptional(),
    stateMachineName: z.intersection(
      StateMachineNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Step Functions state machine whose execution will be started.',
        }),
    ),
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT permission to start execution of a state machine ("Action":"states:StartExecution").',
        }),
    ),
  })
  .meta({ description: 'Starts execution of a Step Functions state machine.' })

export type StepFunctionsAction = z.infer<typeof StepFunctionsActionSchema>

export const TimestreamDatabaseNameSchema = z.string()

export type TimestreamDatabaseName = z.infer<typeof TimestreamDatabaseNameSchema>

export const TimestreamTableNameSchema = z.string()

export type TimestreamTableName = z.infer<typeof TimestreamTableNameSchema>

export const TimestreamDimensionNameSchema = z.string()

export type TimestreamDimensionName = z.infer<typeof TimestreamDimensionNameSchema>

export const TimestreamDimensionValueSchema = z.string()

export type TimestreamDimensionValue = z.infer<typeof TimestreamDimensionValueSchema>

export const TimestreamDimensionSchema = z
  .object({
    name: z.intersection(
      TimestreamDimensionNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The metadata dimension name. This is the name of the column in the Amazon Timestream database table record.</p> <p>Dimensions cannot be named: <code>measure_name</code>, <code>measure_value</code>, or <code>time</code>. These names are reserved. Dimension names cannot start with <code>ts_</code> or <code>measure_value</code> and they cannot contain the colon (<code>:</code>) character.</p>',
        }),
    ),
    value: z.intersection(
      TimestreamDimensionValueSchema,
      z.any().meta({ description: 'The value to write in this column of the database record.' }),
    ),
  })
  .meta({
    description: 'Metadata attributes of the time series that are written in each measure record.',
  })

export type TimestreamDimension = z.infer<typeof TimestreamDimensionSchema>

export const TimestreamDimensionListSchema = z.array(TimestreamDimensionSchema).min(1).max(128)

export type TimestreamDimensionList = z.infer<typeof TimestreamDimensionListSchema>

export const TimestreamTimestampValueSchema = z.string()

export type TimestreamTimestampValue = z.infer<typeof TimestreamTimestampValueSchema>

export const TimestreamTimestampUnitSchema = z.string()

export type TimestreamTimestampUnit = z.infer<typeof TimestreamTimestampUnitSchema>

export const TimestreamTimestampSchema = z
  .object({
    value: z.intersection(
      TimestreamTimestampValueSchema,
      z.any().meta({ description: 'An expression that returns a long epoch time value.' }),
    ),
    unit: z.intersection(
      TimestreamTimestampUnitSchema,
      z
        .any()
        .meta({
          description:
            '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  })

export type TimestreamTimestamp = z.infer<typeof TimestreamTimestampSchema>

export const TimestreamActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to write to the Amazon Timestream database table.',
        }),
    ),
    databaseName: z.intersection(
      TimestreamDatabaseNameSchema,
      z.any().meta({ description: 'The name of an Amazon Timestream database.' }),
    ),
    tableName: z.intersection(
      TimestreamTableNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the database table into which to write the measure records.',
        }),
    ),
    dimensions: z.intersection(
      TimestreamDimensionListSchema,
      z
        .any()
        .meta({
          description:
            'Metadata attributes of the time series that are written in each measure record.',
        }),
    ),
    timestamp: z
      .intersection(
        TimestreamTimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies an application-defined value to replace the default value assigned to the Timestream record's timestamp in the <code>time</code> column.</p> <p>You can use this property to specify the value and the precision of the Timestream record's timestamp. You can specify a value from the message payload or a value computed by a substitution template.</p> <p>If omitted, the topic rule action assigns the timestamp, in milliseconds, at the time it processed the rule. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
  })

export type TimestreamAction = z.infer<typeof TimestreamActionSchema>

export const UrlSchema = z.string().max(2000)

export type Url = z.infer<typeof UrlSchema>

export const HeaderKeySchema = z.string().min(1).max(256)

export type HeaderKey = z.infer<typeof HeaderKeySchema>

export const HeaderValueSchema = z.string()

export type HeaderValue = z.infer<typeof HeaderValueSchema>

export const HttpActionHeaderSchema = z
  .object({
    key: z.intersection(HeaderKeySchema, z.any().meta({ description: 'The HTTP header key.' })),
    value: z.intersection(
      HeaderValueSchema,
      z.any().meta({ description: 'The HTTP header value. Substitution templates are supported.' }),
    ),
  })
  .meta({ description: 'The HTTP action header.' })

export type HttpActionHeader = z.infer<typeof HttpActionHeaderSchema>

export const HeaderListSchema = z.array(HttpActionHeaderSchema).min(0).max(100)

export type HeaderList = z.infer<typeof HeaderListSchema>

export const SigningRegionSchema = z.string()

export type SigningRegion = z.infer<typeof SigningRegionSchema>

export const ServiceNameSchema = z.string()

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const SigV4AuthorizationSchema = z
  .object({
    signingRegion: z.intersection(
      SigningRegionSchema,
      z.any().meta({ description: 'The signing region.' }),
    ),
    serviceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The service name to use while signing with Sig V4.' }),
    ),
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the signing role.' }),
    ),
  })
  .meta({
    description:
      'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
  })

export type SigV4Authorization = z.infer<typeof SigV4AuthorizationSchema>

export const HttpAuthorizationSchema = z
  .object({
    sigv4: z
      .intersection(
        SigV4AuthorizationSchema,
        z
          .any()
          .meta({
            description:
              'Use Sig V4 authorization. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authorization method used to send messages.' })

export type HttpAuthorization = z.infer<typeof HttpAuthorizationSchema>

export const HttpActionSchema = z
  .object({
    url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The endpoint URL. If substitution templates are used in the URL, you must also specify a <code>confirmationUrl</code>. If this is a new destination, a new <code>TopicRuleDestination</code> is created if possible.',
        }),
    ),
    confirmationUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL to which IoT sends a confirmation message. The value of the confirmation URL must be a prefix of the endpoint URL. If you do not specify a confirmation URL IoT uses the endpoint URL as the confirmation URL. If you use substitution templates in the confirmationUrl, you must create and enable topic rule destinations that match each possible value of the substitution template before traffic is allowed to your endpoint URL.',
          }),
      )
      .exactOptional(),
    headers: z
      .intersection(
        HeaderListSchema,
        z.any().meta({ description: 'The HTTP headers to send with the message data.' }),
      )
      .exactOptional(),
    auth: z
      .intersection(
        HttpAuthorizationSchema,
        z
          .any()
          .meta({
            description: 'The authentication method to use when sending data to an HTTPS endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Send data to an HTTPS endpoint.' })

export type HttpAction = z.infer<typeof HttpActionSchema>

export const ClientPropertiesSchema = z.record(z.string(), StringSchema)

export type ClientProperties = z.infer<typeof ClientPropertiesSchema>

export const KafkaActionSchema = z
  .object({
    destinationArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({ description: "The ARN of Kafka action's VPC <code>TopicRuleDestination</code>." }),
    ),
    topic: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Kafka topic for messages to be sent to the Kafka broker.' }),
    ),
    key: z
      .intersection(StringSchema, z.any().meta({ description: 'The Kafka message key.' }))
      .exactOptional(),
    partition: z
      .intersection(StringSchema, z.any().meta({ description: 'The Kafka message partition.' }))
      .exactOptional(),
    clientProperties: z.intersection(
      ClientPropertiesSchema,
      z.any().meta({ description: 'Properties of the Apache Kafka producer client.' }),
    ),
  })
  .meta({
    description:
      'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
  })

export type KafkaAction = z.infer<typeof KafkaActionSchema>

export const OpenSearchActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role ARN that has access to OpenSearch.' }),
    ),
    endpoint: z.intersection(
      ElasticsearchEndpointSchema,
      z.any().meta({ description: 'The endpoint of your OpenSearch domain.' }),
    ),
    index: z.intersection(
      ElasticsearchIndexSchema,
      z.any().meta({ description: 'The OpenSearch index where you want to store your data.' }),
    ),
    type: z.intersection(
      ElasticsearchTypeSchema,
      z.any().meta({ description: 'The type of document you are storing.' }),
    ),
    id: z.intersection(
      ElasticsearchIdSchema,
      z.any().meta({ description: 'The unique identifier for the document you are storing.' }),
    ),
  })
  .meta({
    description: 'Describes an action that writes data to an Amazon OpenSearch Service domain.',
  })

export type OpenSearchAction = z.infer<typeof OpenSearchActionSchema>

export const LocationTimestampSchema = z
  .object({
    value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'An expression that returns a long epoch time value.' }),
    ),
    unit: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  })

export type LocationTimestamp = z.infer<typeof LocationTimestampSchema>

export const LocationActionSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role that grants permission to write to the Amazon Location resource.',
        }),
    ),
    trackerName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the tracker resource in Amazon Location in which the location is updated.',
        }),
    ),
    deviceId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID of the device providing the location data.' }),
    ),
    timestamp: z
      .intersection(
        LocationTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the location data was sampled. The default value is the time the MQTT message was processed.',
          }),
      )
      .exactOptional(),
    latitude: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A string that evaluates to a double value that represents the latitude of the device's location.",
        }),
    ),
    longitude: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A string that evaluates to a double value that represents the longitude of the device's location.",
        }),
    ),
  })
  .meta({
    description:
      'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
  })

export type LocationAction = z.infer<typeof LocationActionSchema>

export const ActionSchema = z
  .object({
    dynamoDB: z
      .intersection(
        DynamoDBActionSchema,
        z.any().meta({ description: 'Write to a DynamoDB table.' }),
      )
      .exactOptional(),
    dynamoDBv2: z
      .intersection(
        DynamoDBv2ActionSchema,
        z
          .any()
          .meta({
            description:
              'Write to a DynamoDB table. This is a new version of the DynamoDB action. It allows you to write each attribute in an MQTT message payload into a separate DynamoDB column.',
          }),
      )
      .exactOptional(),
    lambda: z
      .intersection(LambdaActionSchema, z.any().meta({ description: 'Invoke a Lambda function.' }))
      .exactOptional(),
    sns: z
      .intersection(
        SnsActionSchema,
        z.any().meta({ description: 'Publish to an Amazon SNS topic.' }),
      )
      .exactOptional(),
    sqs: z
      .intersection(
        SqsActionSchema,
        z.any().meta({ description: 'Publish to an Amazon SQS queue.' }),
      )
      .exactOptional(),
    kinesis: z
      .intersection(
        KinesisActionSchema,
        z.any().meta({ description: 'Write data to an Amazon Kinesis stream.' }),
      )
      .exactOptional(),
    republish: z
      .intersection(
        RepublishActionSchema,
        z.any().meta({ description: 'Publish to another MQTT topic.' }),
      )
      .exactOptional(),
    s3: z
      .intersection(S3ActionSchema, z.any().meta({ description: 'Write to an Amazon S3 bucket.' }))
      .exactOptional(),
    firehose: z
      .intersection(
        FirehoseActionSchema,
        z.any().meta({ description: 'Write to an Amazon Kinesis Firehose stream.' }),
      )
      .exactOptional(),
    cloudwatchMetric: z
      .intersection(
        CloudwatchMetricActionSchema,
        z.any().meta({ description: 'Capture a CloudWatch metric.' }),
      )
      .exactOptional(),
    cloudwatchAlarm: z
      .intersection(
        CloudwatchAlarmActionSchema,
        z.any().meta({ description: 'Change the state of a CloudWatch alarm.' }),
      )
      .exactOptional(),
    cloudwatchLogs: z
      .intersection(
        CloudwatchLogsActionSchema,
        z.any().meta({ description: 'Send data to CloudWatch Logs.' }),
      )
      .exactOptional(),
    elasticsearch: z
      .intersection(
        ElasticsearchActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Write data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
          }),
      )
      .exactOptional(),
    salesforce: z
      .intersection(
        SalesforceActionSchema,
        z.any().meta({ description: 'Send a message to a Salesforce IoT Cloud Input Stream.' }),
      )
      .exactOptional(),
    iotAnalytics: z
      .intersection(
        IotAnalyticsActionSchema,
        z.any().meta({ description: 'Sends message data to an IoT Analytics channel.' }),
      )
      .exactOptional(),
    iotEvents: z
      .intersection(
        IotEventsActionSchema,
        z.any().meta({ description: 'Sends an input to an IoT Events detector.' }),
      )
      .exactOptional(),
    iotSiteWise: z
      .intersection(
        IotSiteWiseActionSchema,
        z
          .any()
          .meta({
            description:
              'Sends data from the MQTT message that triggered the rule to IoT SiteWise asset properties.',
          }),
      )
      .exactOptional(),
    stepFunctions: z
      .intersection(
        StepFunctionsActionSchema,
        z.any().meta({ description: 'Starts execution of a Step Functions state machine.' }),
      )
      .exactOptional(),
    timestream: z
      .intersection(
        TimestreamActionSchema,
        z
          .any()
          .meta({
            description:
              'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
          }),
      )
      .exactOptional(),
    http: z
      .intersection(
        HttpActionSchema,
        z.any().meta({ description: 'Send data to an HTTPS endpoint.' }),
      )
      .exactOptional(),
    kafka: z
      .intersection(
        KafkaActionSchema,
        z
          .any()
          .meta({
            description:
              'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
          }),
      )
      .exactOptional(),
    openSearch: z
      .intersection(
        OpenSearchActionSchema,
        z.any().meta({ description: 'Write data to an Amazon OpenSearch Service domain.' }),
      )
      .exactOptional(),
    location: z
      .intersection(
        LocationActionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Location Service rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the actions associated with a rule.' })

export type Action = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema).min(0).max(10)

export type ActionList = z.infer<typeof ActionListSchema>

export const IsDisabledSchema = z.boolean()

export type IsDisabled = z.infer<typeof IsDisabledSchema>

export const AwsIotSqlVersionSchema = z.string()

export type AwsIotSqlVersion = z.infer<typeof AwsIotSqlVersionSchema>

export const SqlParseExceptionSchema = z.any()

export type SqlParseException = z.infer<typeof SqlParseExceptionSchema>

export const TopicRuleDestinationStatusSchema = z.enum([
  'ENABLED',
  'IN_PROGRESS',
  'DISABLED',
  'ERROR',
  'DELETING',
])

export type TopicRuleDestinationStatus = z.infer<typeof TopicRuleDestinationStatusSchema>

export const CreatedAtDateSchema = z.iso.datetime({ offset: true })

export type CreatedAtDate = z.infer<typeof CreatedAtDateSchema>

export const LastUpdatedAtDateSchema = z.iso.datetime({ offset: true })

export type LastUpdatedAtDate = z.infer<typeof LastUpdatedAtDateSchema>

export const HttpUrlDestinationPropertiesSchema = z
  .object({
    confirmationUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({ description: 'The URL used to confirm the HTTP topic rule destination URL.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'HTTP URL destination properties.' })

export type HttpUrlDestinationProperties = z.infer<typeof HttpUrlDestinationPropertiesSchema>

export const SubnetIdSchema = z.string()

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdListSchema = z.array(SubnetIdSchema)

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = z.string()

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = z.array(SecurityGroupIdSchema)

export type SecurityGroupList = z.infer<typeof SecurityGroupListSchema>

export const VpcIdSchema = z.string()

export type VpcId = z.infer<typeof VpcIdSchema>

export const VpcDestinationPropertiesSchema = z
  .object({
    subnetIds: z
      .intersection(
        SubnetIdListSchema,
        z.any().meta({ description: 'The subnet IDs of the VPC destination.' }),
      )
      .exactOptional(),
    securityGroups: z
      .intersection(
        SecurityGroupListSchema,
        z.any().meta({ description: 'The security groups of the VPC destination.' }),
      )
      .exactOptional(),
    vpcId: z
      .intersection(VpcIdSchema, z.any().meta({ description: 'The ID of the VPC.' }))
      .exactOptional(),
    roleArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties of a virtual private cloud (VPC) destination.' })

export type VpcDestinationProperties = z.infer<typeof VpcDestinationPropertiesSchema>

export const TopicRuleDestinationSchema = z
  .object({
    arn: z
      .intersection(AwsArnSchema, z.any().meta({ description: 'The topic rule destination URL.' }))
      .exactOptional(),
    status: z
      .intersection(
        TopicRuleDestinationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtDateSchema,
        z
          .any()
          .meta({ description: 'The date and time when the topic rule destination was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtDateSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the topic rule destination was last updated.',
          }),
      )
      .exactOptional(),
    statusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Additional details or reason why the topic rule destination is in the current status.',
          }),
      )
      .exactOptional(),
    httpUrlProperties: z
      .intersection(
        HttpUrlDestinationPropertiesSchema,
        z.any().meta({ description: 'Properties of the HTTP URL.' }),
      )
      .exactOptional(),
    vpcProperties: z
      .intersection(
        VpcDestinationPropertiesSchema,
        z.any().meta({ description: 'Properties of the virtual private cloud (VPC) connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A topic rule destination.' })

export type TopicRuleDestination = z.infer<typeof TopicRuleDestinationSchema>

export const CreateTopicRuleDestinationResponseSchema = z.object({
  topicRuleDestination: z
    .intersection(
      TopicRuleDestinationSchema,
      z.any().meta({ description: 'The topic rule destination.' }),
    )
    .exactOptional(),
})

export type CreateTopicRuleDestinationResponse = z.infer<
  typeof CreateTopicRuleDestinationResponseSchema
>

export const HttpUrlDestinationConfigurationSchema = z
  .object({
    confirmationUrl: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL IoT uses to confirm ownership of or access to the topic rule destination URL.',
        }),
    ),
  })
  .meta({ description: "HTTP URL destination configuration used by the topic rule's HTTP action." })

export type HttpUrlDestinationConfiguration = z.infer<typeof HttpUrlDestinationConfigurationSchema>

export const VpcDestinationConfigurationSchema = z
  .object({
    subnetIds: z.intersection(
      SubnetIdListSchema,
      z.any().meta({ description: 'The subnet IDs of the VPC destination.' }),
    ),
    securityGroups: z
      .intersection(
        SecurityGroupListSchema,
        z.any().meta({ description: 'The security groups of the VPC destination.' }),
      )
      .exactOptional(),
    vpcId: z.intersection(VpcIdSchema, z.any().meta({ description: 'The ID of the VPC.' })),
    roleArn: z.intersection(
      AwsArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
        }),
    ),
  })
  .meta({
    description: 'The configuration information for a virtual private cloud (VPC) destination.',
  })

export type VpcDestinationConfiguration = z.infer<typeof VpcDestinationConfigurationSchema>

export const DeleteAccountAuditConfigurationResponseSchema = z.object({})

export type DeleteAccountAuditConfigurationResponse = z.infer<
  typeof DeleteAccountAuditConfigurationResponseSchema
>

export const DeleteAuditSuppressionResponseSchema = z.object({})

export type DeleteAuditSuppressionResponse = z.infer<typeof DeleteAuditSuppressionResponseSchema>

export const DeleteAuthorizerResponseSchema = z.object({})

export type DeleteAuthorizerResponse = z.infer<typeof DeleteAuthorizerResponseSchema>

export const DeleteConflictExceptionSchema = z.any()

export type DeleteConflictException = z.infer<typeof DeleteConflictExceptionSchema>

export const DeleteBillingGroupResponseSchema = z.object({})

export type DeleteBillingGroupResponse = z.infer<typeof DeleteBillingGroupResponseSchema>

export const DeleteCACertificateResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteCACertificate operation.' })

export type DeleteCACertificateResponse = z.infer<typeof DeleteCACertificateResponseSchema>

export const CertificateStateExceptionSchema = z.any()

export type CertificateStateException = z.infer<typeof CertificateStateExceptionSchema>

export const DeleteCustomMetricResponseSchema = z.object({})

export type DeleteCustomMetricResponse = z.infer<typeof DeleteCustomMetricResponseSchema>

export const DeleteDimensionResponseSchema = z.object({})

export type DeleteDimensionResponse = z.infer<typeof DeleteDimensionResponseSchema>

export const DeleteDomainConfigurationResponseSchema = z.object({})

export type DeleteDomainConfigurationResponse = z.infer<
  typeof DeleteDomainConfigurationResponseSchema
>

export const DeleteDynamicThingGroupResponseSchema = z.object({})

export type DeleteDynamicThingGroupResponse = z.infer<typeof DeleteDynamicThingGroupResponseSchema>

export const DeleteMitigationActionResponseSchema = z.object({})

export type DeleteMitigationActionResponse = z.infer<typeof DeleteMitigationActionResponseSchema>

export const DeleteOTAUpdateResponseSchema = z.object({})

export type DeleteOTAUpdateResponse = z.infer<typeof DeleteOTAUpdateResponseSchema>

export const DeleteProvisioningTemplateResponseSchema = z.object({})

export type DeleteProvisioningTemplateResponse = z.infer<
  typeof DeleteProvisioningTemplateResponseSchema
>

export const DeleteProvisioningTemplateVersionResponseSchema = z.object({})

export type DeleteProvisioningTemplateVersionResponse = z.infer<
  typeof DeleteProvisioningTemplateVersionResponseSchema
>

export const DeleteRegistrationCodeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteRegistrationCode operation.' })

export type DeleteRegistrationCodeResponse = z.infer<typeof DeleteRegistrationCodeResponseSchema>

export const DeleteRoleAliasResponseSchema = z.object({})

export type DeleteRoleAliasResponse = z.infer<typeof DeleteRoleAliasResponseSchema>

export const DeleteScheduledAuditResponseSchema = z.object({})

export type DeleteScheduledAuditResponse = z.infer<typeof DeleteScheduledAuditResponseSchema>

export const DeleteSecurityProfileResponseSchema = z.object({})

export type DeleteSecurityProfileResponse = z.infer<typeof DeleteSecurityProfileResponseSchema>

export const DeleteStreamResponseSchema = z.object({})

export type DeleteStreamResponse = z.infer<typeof DeleteStreamResponseSchema>

export const DeleteThingResponseSchema = z
  .object({})
  .meta({ description: 'The output of the DeleteThing operation.' })

export type DeleteThingResponse = z.infer<typeof DeleteThingResponseSchema>

export const DeleteThingGroupResponseSchema = z.object({})

export type DeleteThingGroupResponse = z.infer<typeof DeleteThingGroupResponseSchema>

export const DeleteThingTypeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteThingType operation.' })

export type DeleteThingTypeResponse = z.infer<typeof DeleteThingTypeResponseSchema>

export const DeleteTopicRuleDestinationResponseSchema = z.object({})

export type DeleteTopicRuleDestinationResponse = z.infer<
  typeof DeleteTopicRuleDestinationResponseSchema
>

export const DeprecateThingTypeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeprecateThingType operation.' })

export type DeprecateThingTypeResponse = z.infer<typeof DeprecateThingTypeResponseSchema>

export const EnabledSchema = z.boolean()

export type Enabled = z.infer<typeof EnabledSchema>

export const AuditNotificationTargetSchema = z
  .object({
    targetArn: z
      .intersection(
        TargetArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the target (SNS topic) to which audit notifications are sent.',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that grants permission to send notifications to the target.',
          }),
      )
      .exactOptional(),
    enabled: z
      .intersection(
        EnabledSchema,
        z.any().meta({ description: 'True if notifications to the target are enabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the targets to which audit notifications are sent.' })

export type AuditNotificationTarget = z.infer<typeof AuditNotificationTargetSchema>

export const AuditNotificationTargetConfigurationsSchema = z.record(
  z.string(),
  AuditNotificationTargetSchema,
)

export type AuditNotificationTargetConfigurations = z.infer<
  typeof AuditNotificationTargetConfigurationsSchema
>

export const AuditCheckConfigurationSchema = z
  .object({
    enabled: z
      .intersection(
        EnabledSchema,
        z.any().meta({ description: 'True if this audit check is enabled for this account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Which audit checks are enabled and disabled for this account.' })

export type AuditCheckConfiguration = z.infer<typeof AuditCheckConfigurationSchema>

export const AuditCheckConfigurationsSchema = z.record(z.string(), AuditCheckConfigurationSchema)

export type AuditCheckConfigurations = z.infer<typeof AuditCheckConfigurationsSchema>

export const DescribeAccountAuditConfigurationResponseSchema = z.object({
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required.</p>',
        }),
    )
    .exactOptional(),
  auditNotificationTargetConfigurations: z
    .intersection(
      AuditNotificationTargetConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Information about the targets to which audit notifications are sent for this account.',
        }),
    )
    .exactOptional(),
  auditCheckConfigurations: z
    .intersection(
      AuditCheckConfigurationsSchema,
      z
        .any()
        .meta({ description: 'Which audit checks are enabled and disabled for this account.' }),
    )
    .exactOptional(),
})

export type DescribeAccountAuditConfigurationResponse = z.infer<
  typeof DescribeAccountAuditConfigurationResponseSchema
>

export const FindingIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type FindingId = z.infer<typeof FindingIdSchema>

export const AuditTaskIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(40)

export type AuditTaskId = z.infer<typeof AuditTaskIdSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AuditFindingSeveritySchema = z.enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])

export type AuditFindingSeverity = z.infer<typeof AuditFindingSeveritySchema>

export const ResourceTypeSchema = z.enum([
  'DEVICE_CERTIFICATE',
  'CA_CERTIFICATE',
  'IOT_POLICY',
  'COGNITO_IDENTITY_POOL',
  'CLIENT_ID',
  'ACCOUNT_SETTINGS',
  'ROLE_ALIAS',
  'IAM_ROLE',
  'ISSUER_CERTIFICATE',
])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = z
  .object({
    deviceCertificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
      )
      .exactOptional(),
    caCertificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the CA certificate used to authorize the certificate.' }),
      )
      .exactOptional(),
    cognitoIdentityPoolId: z
      .intersection(
        CognitoIdentityPoolIdSchema,
        z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
      )
      .exactOptional(),
    clientId: z
      .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
      .exactOptional(),
    policyVersionIdentifier: z
      .intersection(
        PolicyVersionIdentifierSchema,
        z.any().meta({ description: 'The version of the policy associated with the resource.' }),
      )
      .exactOptional(),
    account: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The account with which the resource is associated.' }),
      )
      .exactOptional(),
    iamRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
      )
      .exactOptional(),
    roleAliasArn: z
      .intersection(
        RoleAliasArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the role alias that has overly permissive actions.' }),
      )
      .exactOptional(),
    issuerCertificateIdentifier: z
      .intersection(
        IssuerCertificateIdentifierSchema,
        z.any().meta({ description: 'The issuer certificate identifier.' }),
      )
      .exactOptional(),
    deviceCertificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the identified device certificate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information that identifies the noncompliant resource.' })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const StringMapSchema = z.record(z.string(), StringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const NonCompliantResourceSchema = z
  .object({
    resourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the noncompliant resource.' }),
      )
      .exactOptional(),
    resourceIdentifier: z
      .intersection(
        ResourceIdentifierSchema,
        z.any().meta({ description: 'Information that identifies the noncompliant resource.' }),
      )
      .exactOptional(),
    additionalInfo: z
      .intersection(
        StringMapSchema,
        z.any().meta({ description: 'Other information about the noncompliant resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the resource that was noncompliant with the audit check.',
  })

export type NonCompliantResource = z.infer<typeof NonCompliantResourceSchema>

export const RelatedResourceSchema = z
  .object({
    resourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    resourceIdentifier: z
      .intersection(
        ResourceIdentifierSchema,
        z.any().meta({ description: 'Information that identifies the resource.' }),
      )
      .exactOptional(),
    additionalInfo: z
      .intersection(
        StringMapSchema,
        z.any().meta({ description: 'Other information about the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a related resource.' })

export type RelatedResource = z.infer<typeof RelatedResourceSchema>

export const RelatedResourcesSchema = z.array(RelatedResourceSchema)

export type RelatedResources = z.infer<typeof RelatedResourcesSchema>

export const ReasonForNonComplianceSchema = z.string()

export type ReasonForNonCompliance = z.infer<typeof ReasonForNonComplianceSchema>

export const ReasonForNonComplianceCodeSchema = z.string()

export type ReasonForNonComplianceCode = z.infer<typeof ReasonForNonComplianceCodeSchema>

export const IsSuppressedSchema = z.boolean()

export type IsSuppressed = z.infer<typeof IsSuppressedSchema>

export const AuditFindingSchema = z
  .object({
    findingId: z
      .intersection(
        FindingIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for this set of audit findings. This identifier is used to apply mitigation tasks to one or more sets of findings.',
          }),
      )
      .exactOptional(),
    taskId: z
      .intersection(
        AuditTaskIdSchema,
        z.any().meta({ description: 'The ID of the audit that generated this result (finding).' }),
      )
      .exactOptional(),
    checkName: z
      .intersection(
        AuditCheckNameSchema,
        z.any().meta({ description: 'The audit check that generated this result.' }),
      )
      .exactOptional(),
    taskStartTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The time the audit started.' }))
      .exactOptional(),
    findingTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the result (finding) was discovered.' }),
      )
      .exactOptional(),
    severity: z
      .intersection(
        AuditFindingSeveritySchema,
        z.any().meta({ description: 'The severity of the result (finding).' }),
      )
      .exactOptional(),
    nonCompliantResource: z
      .intersection(
        NonCompliantResourceSchema,
        z
          .any()
          .meta({
            description: 'The resource that was found to be noncompliant with the audit check.',
          }),
      )
      .exactOptional(),
    relatedResources: z
      .intersection(
        RelatedResourcesSchema,
        z.any().meta({ description: 'The list of related resources.' }),
      )
      .exactOptional(),
    reasonForNonCompliance: z
      .intersection(
        ReasonForNonComplianceSchema,
        z.any().meta({ description: 'The reason the resource was noncompliant.' }),
      )
      .exactOptional(),
    reasonForNonComplianceCode: z
      .intersection(
        ReasonForNonComplianceCodeSchema,
        z
          .any()
          .meta({
            description: 'A code that indicates the reason that the resource was noncompliant.',
          }),
      )
      .exactOptional(),
    isSuppressed: z
      .intersection(
        IsSuppressedSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether the audit finding was suppressed or not during reporting. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The findings (results) of the audit.' })

export type AuditFinding = z.infer<typeof AuditFindingSchema>

export const DescribeAuditFindingResponseSchema = z.object({
  finding: AuditFindingSchema.exactOptional(),
})

export type DescribeAuditFindingResponse = z.infer<typeof DescribeAuditFindingResponseSchema>

export const AuditMitigationActionsTaskStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'CANCELED',
])

export type AuditMitigationActionsTaskStatus = z.infer<
  typeof AuditMitigationActionsTaskStatusSchema
>

export const TotalFindingsCountSchema = z.int()

export type TotalFindingsCount = z.infer<typeof TotalFindingsCountSchema>

export const FailedFindingsCountSchema = z.int()

export type FailedFindingsCount = z.infer<typeof FailedFindingsCountSchema>

export const SucceededFindingsCountSchema = z.int()

export type SucceededFindingsCount = z.infer<typeof SucceededFindingsCountSchema>

export const SkippedFindingsCountSchema = z.int()

export type SkippedFindingsCount = z.infer<typeof SkippedFindingsCountSchema>

export const CanceledFindingsCountSchema = z.int()

export type CanceledFindingsCount = z.infer<typeof CanceledFindingsCountSchema>

export const TaskStatisticsForAuditCheckSchema = z
  .object({
    totalFindingsCount: z
      .intersection(
        TotalFindingsCountSchema,
        z
          .any()
          .meta({ description: 'The total number of findings to which a task is being applied.' }),
      )
      .exactOptional(),
    failedFindingsCount: z
      .intersection(
        FailedFindingsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of findings for which at least one of the actions failed when applied.',
          }),
      )
      .exactOptional(),
    succeededFindingsCount: z
      .intersection(
        SucceededFindingsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of findings for which all mitigation actions succeeded when applied.',
          }),
      )
      .exactOptional(),
    skippedFindingsCount: z
      .intersection(
        SkippedFindingsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of findings skipped because of filter conditions provided in the parameters to the command.',
          }),
      )
      .exactOptional(),
    canceledFindingsCount: z
      .intersection(
        CanceledFindingsCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of findings to which the mitigation action task was canceled when applied.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
  })

export type TaskStatisticsForAuditCheck = z.infer<typeof TaskStatisticsForAuditCheckSchema>

export const AuditMitigationActionsTaskStatisticsSchema = z.record(
  z.string(),
  TaskStatisticsForAuditCheckSchema,
)

export type AuditMitigationActionsTaskStatistics = z.infer<
  typeof AuditMitigationActionsTaskStatisticsSchema
>

export const FindingIdsSchema = z.array(FindingIdSchema).min(1).max(25)

export type FindingIds = z.infer<typeof FindingIdsSchema>

export const ReasonForNonComplianceCodesSchema = z
  .array(ReasonForNonComplianceCodeSchema)
  .min(1)
  .max(25)

export type ReasonForNonComplianceCodes = z.infer<typeof ReasonForNonComplianceCodesSchema>

export const AuditCheckToReasonCodeFilterSchema = z.record(
  z.string(),
  ReasonForNonComplianceCodesSchema,
)

export type AuditCheckToReasonCodeFilter = z.infer<typeof AuditCheckToReasonCodeFilterSchema>

export const AuditMitigationActionsTaskTargetSchema = z
  .object({
    auditTaskId: z
      .intersection(
        AuditTaskIdSchema,
        z
          .any()
          .meta({
            description:
              'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
          }),
      )
      .exactOptional(),
    findingIds: z
      .intersection(
        FindingIdsSchema,
        z
          .any()
          .meta({
            description:
              'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
          }),
      )
      .exactOptional(),
    auditCheckToReasonCodeFilter: z
      .intersection(
        AuditCheckToReasonCodeFilterSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
  })

export type AuditMitigationActionsTaskTarget = z.infer<
  typeof AuditMitigationActionsTaskTargetSchema
>

export const MitigationActionNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .max(128)

export type MitigationActionName = z.infer<typeof MitigationActionNameSchema>

export const MitigationActionNameListSchema = z.array(MitigationActionNameSchema).min(1).max(5)

export type MitigationActionNameList = z.infer<typeof MitigationActionNameListSchema>

export const AuditCheckToActionsMappingSchema = z.record(z.string(), MitigationActionNameListSchema)

export type AuditCheckToActionsMapping = z.infer<typeof AuditCheckToActionsMappingSchema>

export const MitigationActionParamsSchema = z
  .object({
    updateDeviceCertificateParams: z
      .intersection(
        UpdateDeviceCertificateParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
          }),
      )
      .exactOptional(),
    updateCACertificateParams: z
      .intersection(
        UpdateCACertificateParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
          }),
      )
      .exactOptional(),
    addThingsToThingGroupParams: z
      .intersection(
        AddThingsToThingGroupParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
          }),
      )
      .exactOptional(),
    replaceDefaultPolicyVersionParams: z
      .intersection(
        ReplaceDefaultPolicyVersionParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
          }),
      )
      .exactOptional(),
    enableIoTLoggingParams: z
      .intersection(
        EnableIoTLoggingParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
          }),
      )
      .exactOptional(),
    publishFindingToSnsParams: z
      .intersection(
        PublishFindingToSnsParamsSchema,
        z
          .any()
          .meta({
            description:
              'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
  })

export type MitigationActionParams = z.infer<typeof MitigationActionParamsSchema>

export const MitigationActionSchema = z
  .object({
    name: z
      .intersection(
        MitigationActionNameSchema,
        z.any().meta({ description: 'A user-friendly name for the mitigation action.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        MitigationActionIdSchema,
        z.any().meta({ description: 'A unique identifier for the mitigation action.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The IAM role ARN used to apply this mitigation action.' }),
      )
      .exactOptional(),
    actionParams: z
      .intersection(
        MitigationActionParamsSchema,
        z
          .any()
          .meta({
            description:
              'The set of parameters for this mitigation action. The parameters vary, depending on the kind of action you apply.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes which changes should be applied as part of a mitigation action.',
  })

export type MitigationAction = z.infer<typeof MitigationActionSchema>

export const MitigationActionListSchema = z.array(MitigationActionSchema)

export type MitigationActionList = z.infer<typeof MitigationActionListSchema>

export const DescribeAuditMitigationActionsTaskResponseSchema = z.object({
  taskStatus: z
    .intersection(
      AuditMitigationActionsTaskStatusSchema,
      z.any().meta({ description: 'The current status of the task.' }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the task was started.' }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the task was completed or canceled.' }),
    )
    .exactOptional(),
  taskStatistics: z
    .intersection(
      AuditMitigationActionsTaskStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Aggregate counts of the results when the mitigation tasks were applied to the findings for this audit mitigation actions task.',
        }),
    )
    .exactOptional(),
  target: z
    .intersection(
      AuditMitigationActionsTaskTargetSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the findings to which the mitigation actions are applied. This can be by audit checks, by audit task, or a set of findings.',
        }),
    )
    .exactOptional(),
  auditCheckToActionsMapping: z
    .intersection(
      AuditCheckToActionsMappingSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the mitigation actions that should be applied to specific audit checks.',
        }),
    )
    .exactOptional(),
  actionsDefinition: z
    .intersection(
      MitigationActionListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the mitigation actions and their parameters that are applied as part of this task.',
        }),
    )
    .exactOptional(),
})

export type DescribeAuditMitigationActionsTaskResponse = z.infer<
  typeof DescribeAuditMitigationActionsTaskResponseSchema
>

export const SuppressIndefinitelySchema = z.boolean()

export type SuppressIndefinitely = z.infer<typeof SuppressIndefinitelySchema>

export const AuditDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)

export type AuditDescription = z.infer<typeof AuditDescriptionSchema>

export const DescribeAuditSuppressionResponseSchema = z.object({
  checkName: AuditCheckNameSchema.exactOptional(),
  resourceIdentifier: ResourceIdentifierSchema.exactOptional(),
  expirationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: ' The epoch timestamp in seconds at which this suppression expires. ',
        }),
    )
    .exactOptional(),
  suppressIndefinitely: z
    .intersection(
      SuppressIndefinitelySchema,
      z
        .any()
        .meta({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      AuditDescriptionSchema,
      z.any().meta({ description: ' The description of the audit suppression. ' }),
    )
    .exactOptional(),
})

export type DescribeAuditSuppressionResponse = z.infer<
  typeof DescribeAuditSuppressionResponseSchema
>

export const AuditTaskStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])

export type AuditTaskStatus = z.infer<typeof AuditTaskStatusSchema>

export const AuditTaskTypeSchema = z.enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'])

export type AuditTaskType = z.infer<typeof AuditTaskTypeSchema>

export const TotalChecksCountSchema = z.int()

export type TotalChecksCount = z.infer<typeof TotalChecksCountSchema>

export const InProgressChecksCountSchema = z.int()

export type InProgressChecksCount = z.infer<typeof InProgressChecksCountSchema>

export const WaitingForDataCollectionChecksCountSchema = z.int()

export type WaitingForDataCollectionChecksCount = z.infer<
  typeof WaitingForDataCollectionChecksCountSchema
>

export const CompliantChecksCountSchema = z.int()

export type CompliantChecksCount = z.infer<typeof CompliantChecksCountSchema>

export const NonCompliantChecksCountSchema = z.int()

export type NonCompliantChecksCount = z.infer<typeof NonCompliantChecksCountSchema>

export const FailedChecksCountSchema = z.int()

export type FailedChecksCount = z.infer<typeof FailedChecksCountSchema>

export const CanceledChecksCountSchema = z.int()

export type CanceledChecksCount = z.infer<typeof CanceledChecksCountSchema>

export const TaskStatisticsSchema = z
  .object({
    totalChecks: z
      .intersection(
        TotalChecksCountSchema,
        z.any().meta({ description: 'The number of checks in this audit.' }),
      )
      .exactOptional(),
    inProgressChecks: z
      .intersection(
        InProgressChecksCountSchema,
        z.any().meta({ description: 'The number of checks in progress.' }),
      )
      .exactOptional(),
    waitingForDataCollectionChecks: z
      .intersection(
        WaitingForDataCollectionChecksCountSchema,
        z.any().meta({ description: 'The number of checks waiting for data collection.' }),
      )
      .exactOptional(),
    compliantChecks: z
      .intersection(
        CompliantChecksCountSchema,
        z.any().meta({ description: 'The number of checks that found compliant resources.' }),
      )
      .exactOptional(),
    nonCompliantChecks: z
      .intersection(
        NonCompliantChecksCountSchema,
        z.any().meta({ description: 'The number of checks that found noncompliant resources.' }),
      )
      .exactOptional(),
    failedChecks: z
      .intersection(FailedChecksCountSchema, z.any().meta({ description: 'The number of checks.' }))
      .exactOptional(),
    canceledChecks: z
      .intersection(
        CanceledChecksCountSchema,
        z
          .any()
          .meta({
            description: 'The number of checks that did not run because the audit was canceled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics for the checks performed during the audit.' })

export type TaskStatistics = z.infer<typeof TaskStatisticsSchema>

export const ScheduledAuditNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type ScheduledAuditName = z.infer<typeof ScheduledAuditNameSchema>

export const AuditCheckRunStatusSchema = z.enum([
  'IN_PROGRESS',
  'WAITING_FOR_DATA_COLLECTION',
  'CANCELED',
  'COMPLETED_COMPLIANT',
  'COMPLETED_NON_COMPLIANT',
  'FAILED',
])

export type AuditCheckRunStatus = z.infer<typeof AuditCheckRunStatusSchema>

export const CheckCompliantSchema = z.boolean()

export type CheckCompliant = z.infer<typeof CheckCompliantSchema>

export const TotalResourcesCountSchema = z.int()

export type TotalResourcesCount = z.infer<typeof TotalResourcesCountSchema>

export const NonCompliantResourcesCountSchema = z.int()

export type NonCompliantResourcesCount = z.infer<typeof NonCompliantResourcesCountSchema>

export const SuppressedNonCompliantResourcesCountSchema = z.int()

export type SuppressedNonCompliantResourcesCount = z.infer<
  typeof SuppressedNonCompliantResourcesCountSchema
>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().max(2048)

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const AuditCheckDetailsSchema = z
  .object({
    checkRunStatus: z
      .intersection(
        AuditCheckRunStatusSchema,
        z
          .any()
          .meta({
            description:
              'The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION", "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".',
          }),
      )
      .exactOptional(),
    checkCompliant: z
      .intersection(
        CheckCompliantSchema,
        z
          .any()
          .meta({
            description: 'True if the check is complete and found all resources compliant.',
          }),
      )
      .exactOptional(),
    totalResourcesCount: z
      .intersection(
        TotalResourcesCountSchema,
        z.any().meta({ description: 'The number of resources on which the check was performed.' }),
      )
      .exactOptional(),
    nonCompliantResourcesCount: z
      .intersection(
        NonCompliantResourcesCountSchema,
        z
          .any()
          .meta({
            description: 'The number of resources that were found noncompliant during the check.',
          }),
      )
      .exactOptional(),
    suppressedNonCompliantResourcesCount: z
      .intersection(
        SuppressedNonCompliantResourcesCountSchema,
        z
          .any()
          .meta({
            description:
              ' Describes how many of the non-compliant resources created during the evaluation of an audit check were marked as suppressed. ',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code of any error encountered when this check is performed during this audit. One of "INSUFFICIENT_PERMISSIONS" or "AUDIT_CHECK_DISABLED".',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The message associated with any error encountered when this check is performed during this audit.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the audit check.' })

export type AuditCheckDetails = z.infer<typeof AuditCheckDetailsSchema>

export const AuditDetailsSchema = z.record(z.string(), AuditCheckDetailsSchema)

export type AuditDetails = z.infer<typeof AuditDetailsSchema>

export const DescribeAuditTaskResponseSchema = z.object({
  taskStatus: z
    .intersection(
      AuditTaskStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
        }),
    )
    .exactOptional(),
  taskType: z
    .intersection(
      AuditTaskTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
        }),
    )
    .exactOptional(),
  taskStartTime: z
    .intersection(TimestampSchema, z.any().meta({ description: 'The time the audit started.' }))
    .exactOptional(),
  taskStatistics: z
    .intersection(
      TaskStatisticsSchema,
      z.any().meta({ description: 'Statistical information about the audit.' }),
    )
    .exactOptional(),
  scheduledAuditName: z
    .intersection(
      ScheduledAuditNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the scheduled audit (only if the audit was a scheduled audit).',
        }),
    )
    .exactOptional(),
  auditDetails: z
    .intersection(
      AuditDetailsSchema,
      z
        .any()
        .meta({
          description: 'Detailed information about each check performed during this audit.',
        }),
    )
    .exactOptional(),
})

export type DescribeAuditTaskResponse = z.infer<typeof DescribeAuditTaskResponseSchema>

export const AuthorizerFunctionArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(2048)

export type AuthorizerFunctionArn = z.infer<typeof AuthorizerFunctionArnSchema>

export const TokenKeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type TokenKeyName = z.infer<typeof TokenKeyNameSchema>

export const PublicKeyMapSchema = z.record(z.string(), KeyValueSchema)

export type PublicKeyMap = z.infer<typeof PublicKeyMapSchema>

export const AuthorizerStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type AuthorizerStatus = z.infer<typeof AuthorizerStatusSchema>

export const BooleanKeySchema = z.boolean()

export type BooleanKey = z.infer<typeof BooleanKeySchema>

export const EnableCachingForHttpSchema = z.boolean()

export type EnableCachingForHttp = z.infer<typeof EnableCachingForHttpSchema>

export const AuthorizerDescriptionSchema = z
  .object({
    authorizerName: z
      .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
      .exactOptional(),
    authorizerArn: z
      .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
      .exactOptional(),
    authorizerFunctionArn: z
      .intersection(
        AuthorizerFunctionArnSchema,
        z.any().meta({ description: "The authorizer's Lambda function ARN." }),
      )
      .exactOptional(),
    tokenKeyName: z
      .intersection(
        TokenKeyNameSchema,
        z.any().meta({ description: 'The key used to extract the token from the HTTP headers.' }),
      )
      .exactOptional(),
    tokenSigningPublicKeys: z
      .intersection(
        PublicKeyMapSchema,
        z
          .any()
          .meta({
            description:
              'The public keys used to validate the token signature returned by your custom authentication service.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AuthorizerStatusSchema,
        z.any().meta({ description: 'The status of the authorizer.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The UNIX timestamp of when the authorizer was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The UNIX timestamp of when the authorizer was last updated.' }),
      )
      .exactOptional(),
    signingDisabled: z
      .intersection(
        BooleanKeySchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether IoT validates the token signature in an authorization request.',
          }),
      )
      .exactOptional(),
    enableCachingForHttp: z
      .intersection(
        EnableCachingForHttpSchema,
        z
          .any()
          .meta({
            description:
              'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authorizer description.' })

export type AuthorizerDescription = z.infer<typeof AuthorizerDescriptionSchema>

export const DescribeAuthorizerResponseSchema = z.object({
  authorizerDescription: z
    .intersection(
      AuthorizerDescriptionSchema,
      z.any().meta({ description: 'The authorizer description.' }),
    )
    .exactOptional(),
})

export type DescribeAuthorizerResponse = z.infer<typeof DescribeAuthorizerResponseSchema>

export const VersionSchema = z.int()

export type Version = z.infer<typeof VersionSchema>

export const BillingGroupPropertiesSchema = z
  .object({
    billingGroupDescription: z
      .intersection(
        BillingGroupDescriptionSchema,
        z.any().meta({ description: 'The description of the billing group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties of a billing group.' })

export type BillingGroupProperties = z.infer<typeof BillingGroupPropertiesSchema>

export const CreationDateSchema = z.iso.datetime({ offset: true })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const BillingGroupMetadataSchema = z
  .object({
    creationDate: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The date the billing group was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional information about the billing group.' })

export type BillingGroupMetadata = z.infer<typeof BillingGroupMetadataSchema>

export const DescribeBillingGroupResponseSchema = z.object({
  billingGroupName: z
    .intersection(
      BillingGroupNameSchema,
      z.any().meta({ description: 'The name of the billing group.' }),
    )
    .exactOptional(),
  billingGroupId: z
    .intersection(
      BillingGroupIdSchema,
      z.any().meta({ description: 'The ID of the billing group.' }),
    )
    .exactOptional(),
  billingGroupArn: z
    .intersection(
      BillingGroupArnSchema,
      z.any().meta({ description: 'The ARN of the billing group.' }),
    )
    .exactOptional(),
  version: z
    .intersection(VersionSchema, z.any().meta({ description: 'The version of the billing group.' }))
    .exactOptional(),
  billingGroupProperties: z
    .intersection(
      BillingGroupPropertiesSchema,
      z.any().meta({ description: 'The properties of the billing group.' }),
    )
    .exactOptional(),
  billingGroupMetadata: z
    .intersection(
      BillingGroupMetadataSchema,
      z.any().meta({ description: 'Additional information about the billing group.' }),
    )
    .exactOptional(),
})

export type DescribeBillingGroupResponse = z.infer<typeof DescribeBillingGroupResponseSchema>

export const CACertificateStatusSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type CACertificateStatus = z.infer<typeof CACertificateStatusSchema>

export const AutoRegistrationStatusSchema = z.enum(['ENABLE', 'DISABLE'])

export type AutoRegistrationStatus = z.infer<typeof AutoRegistrationStatusSchema>

export const CustomerVersionSchema = z.int().min(1)

export type CustomerVersion = z.infer<typeof CustomerVersionSchema>

export const GenerationIdSchema = z.string()

export type GenerationId = z.infer<typeof GenerationIdSchema>

export const CertificateValiditySchema = z
  .object({
    notBefore: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The certificate is not valid before this date.' }),
      )
      .exactOptional(),
    notAfter: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The certificate is not valid after this date.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'When the certificate is valid.' })

export type CertificateValidity = z.infer<typeof CertificateValiditySchema>

export const CertificateModeSchema = z.enum(['DEFAULT', 'SNI_ONLY'])

export type CertificateMode = z.infer<typeof CertificateModeSchema>

export const CACertificateDescriptionSchema = z
  .object({
    certificateArn: z
      .intersection(CertificateArnSchema, z.any().meta({ description: 'The CA certificate ARN.' }))
      .exactOptional(),
    certificateId: z
      .intersection(CertificateIdSchema, z.any().meta({ description: 'The CA certificate ID.' }))
      .exactOptional(),
    status: z
      .intersection(
        CACertificateStatusSchema,
        z.any().meta({ description: 'The status of a CA certificate.' }),
      )
      .exactOptional(),
    certificatePem: z
      .intersection(
        CertificatePemSchema,
        z.any().meta({ description: 'The CA certificate data, in PEM format.' }),
      )
      .exactOptional(),
    ownedBy: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The owner of the CA certificate.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the CA certificate was created.' }),
      )
      .exactOptional(),
    autoRegistrationStatus: z
      .intersection(
        AutoRegistrationStatusSchema,
        z
          .any()
          .meta({
            description:
              'Whether the CA certificate configured for auto registration of device certificates. Valid values are "ENABLE" and "DISABLE"',
          }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the CA certificate was last modified.' }),
      )
      .exactOptional(),
    customerVersion: z
      .intersection(
        CustomerVersionSchema,
        z.any().meta({ description: 'The customer version of the CA certificate.' }),
      )
      .exactOptional(),
    generationId: z
      .intersection(
        GenerationIdSchema,
        z.any().meta({ description: 'The generation ID of the CA certificate.' }),
      )
      .exactOptional(),
    validity: z
      .intersection(
        CertificateValiditySchema,
        z.any().meta({ description: 'When the CA certificate is valid.' }),
      )
      .exactOptional(),
    certificateMode: z
      .intersection(
        CertificateModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The mode of the CA. </p> <p>All the device certificates that are registered using this CA will be registered in the same mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a CA certificate.' })

export type CACertificateDescription = z.infer<typeof CACertificateDescriptionSchema>

export const TemplateBodySchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10240)

export type TemplateBody = z.infer<typeof TemplateBodySchema>

export const RegistrationConfigSchema = z
  .object({
    templateBody: z
      .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
      .exactOptional(),
    roleArn: z
      .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
      .exactOptional(),
    templateName: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'The name of the provisioning template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The registration configuration.' })

export type RegistrationConfig = z.infer<typeof RegistrationConfigSchema>

export const DescribeCACertificateResponseSchema = z
  .object({
    certificateDescription: z
      .intersection(
        CACertificateDescriptionSchema,
        z.any().meta({ description: 'The CA certificate description.' }),
      )
      .exactOptional(),
    registrationConfig: z
      .intersection(
        RegistrationConfigSchema,
        z.any().meta({ description: 'Information about the registration configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the DescribeCACertificate operation.' })

export type DescribeCACertificateResponse = z.infer<typeof DescribeCACertificateResponseSchema>

export const CertificateStatusSchema = z.enum([
  'ACTIVE',
  'INACTIVE',
  'REVOKED',
  'PENDING_TRANSFER',
  'REGISTER_INACTIVE',
  'PENDING_ACTIVATION',
])

export type CertificateStatus = z.infer<typeof CertificateStatusSchema>

export const MessageSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(128)

export type Message = z.infer<typeof MessageSchema>

export const TransferDataSchema = z
  .object({
    transferMessage: z
      .intersection(MessageSchema, z.any().meta({ description: 'The transfer message.' }))
      .exactOptional(),
    rejectReason: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The reason why the transfer was rejected.' }),
      )
      .exactOptional(),
    transferDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the transfer took place.' }),
      )
      .exactOptional(),
    acceptDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the transfer was accepted.' }),
      )
      .exactOptional(),
    rejectDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the transfer was rejected.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data used to transfer a certificate to an Amazon Web Services account.' })

export type TransferData = z.infer<typeof TransferDataSchema>

export const CertificateDescriptionSchema = z
  .object({
    certificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the certificate.' }),
      )
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The ID of the certificate.' }),
      )
      .exactOptional(),
    caCertificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description: 'The certificate ID of the CA certificate used to sign this certificate.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CertificateStatusSchema,
        z.any().meta({ description: 'The status of the certificate.' }),
      )
      .exactOptional(),
    certificatePem: z
      .intersection(
        CertificatePemSchema,
        z.any().meta({ description: 'The certificate data, in PEM format.' }),
      )
      .exactOptional(),
    ownedBy: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the certificate.',
          }),
      )
      .exactOptional(),
    previousOwnedBy: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services account of the previous owner of the certificate.',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time the certificate was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time the certificate was last modified.' }),
      )
      .exactOptional(),
    customerVersion: z
      .intersection(
        CustomerVersionSchema,
        z.any().meta({ description: 'The customer version of the certificate.' }),
      )
      .exactOptional(),
    transferData: z
      .intersection(TransferDataSchema, z.any().meta({ description: 'The transfer data.' }))
      .exactOptional(),
    generationId: z
      .intersection(
        GenerationIdSchema,
        z.any().meta({ description: 'The generation ID of the certificate.' }),
      )
      .exactOptional(),
    validity: z
      .intersection(
        CertificateValiditySchema,
        z.any().meta({ description: 'When the certificate is valid.' }),
      )
      .exactOptional(),
    certificateMode: z
      .intersection(
        CertificateModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren\'t required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p> <p>For more information about the value for SNI extension, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/transport-security.html">Transport security in IoT</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a certificate.' })

export type CertificateDescription = z.infer<typeof CertificateDescriptionSchema>

export const DescribeCertificateResponseSchema = z
  .object({
    certificateDescription: z
      .intersection(
        CertificateDescriptionSchema,
        z.any().meta({ description: 'The description of the certificate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output of the DescribeCertificate operation.' })

export type DescribeCertificateResponse = z.infer<typeof DescribeCertificateResponseSchema>

export const CustomMetricTypeSchema = z.enum([
  'string-list',
  'ip-address-list',
  'number-list',
  'number',
])

export type CustomMetricType = z.infer<typeof CustomMetricTypeSchema>

export const CustomMetricDisplayNameSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(128)

export type CustomMetricDisplayName = z.infer<typeof CustomMetricDisplayNameSchema>

export const DescribeCustomMetricResponseSchema = z.object({
  metricName: z
    .intersection(
      MetricNameSchema,
      z.any().meta({ description: ' The name of the custom metric. ' }),
    )
    .exactOptional(),
  metricArn: z
    .intersection(
      CustomMetricArnSchema,
      z.any().meta({ description: ' The Amazon Resource Number (ARN) of the custom metric. ' }),
    )
    .exactOptional(),
  metricType: z
    .intersection(
      CustomMetricTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      CustomMetricDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            " Field represents a friendly name in the console for the custom metric; doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: ' The creation date of the custom metric in milliseconds since epoch. ',
        }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The time the custom metric was last modified in milliseconds since epoch. ',
        }),
    )
    .exactOptional(),
})

export type DescribeCustomMetricResponse = z.infer<typeof DescribeCustomMetricResponseSchema>

export const DescribeDefaultAuthorizerResponseSchema = z.object({
  authorizerDescription: z
    .intersection(
      AuthorizerDescriptionSchema,
      z.any().meta({ description: "The default authorizer's description." }),
    )
    .exactOptional(),
})

export type DescribeDefaultAuthorizerResponse = z.infer<
  typeof DescribeDefaultAuthorizerResponseSchema
>

export const MitigationActionsTaskIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type MitigationActionsTaskId = z.infer<typeof MitigationActionsTaskIdSchema>

export const DetectMitigationActionsTaskStatusSchema = z.enum([
  'IN_PROGRESS',
  'SUCCESSFUL',
  'FAILED',
  'CANCELED',
])

export type DetectMitigationActionsTaskStatus = z.infer<
  typeof DetectMitigationActionsTaskStatusSchema
>

export const ViolationIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)

export type ViolationId = z.infer<typeof ViolationIdSchema>

export const TargetViolationIdsForDetectMitigationActionsSchema = z
  .array(ViolationIdSchema)
  .min(1)
  .max(25)

export type TargetViolationIdsForDetectMitigationActions = z.infer<
  typeof TargetViolationIdsForDetectMitigationActionsSchema
>

export const DetectMitigationActionsTaskTargetSchema = z
  .object({
    violationIds: z
      .intersection(
        TargetViolationIdsForDetectMitigationActionsSchema,
        z.any().meta({ description: ' The unique identifiers of the violations. ' }),
      )
      .exactOptional(),
    securityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: ' The name of the security profile. ' }),
      )
      .exactOptional(),
    behaviorName: z
      .intersection(
        BehaviorNameSchema,
        z.any().meta({ description: ' The name of the behavior. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The target of a mitigation action task. ' })

export type DetectMitigationActionsTaskTarget = z.infer<
  typeof DetectMitigationActionsTaskTargetSchema
>

export const ViolationEventOccurrenceRangeSchema = z
  .object({
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The start date and time of a time period in which violation events occurred. ',
        }),
    ),
    endTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The end date and time of a time period in which violation events occurred. ',
        }),
    ),
  })
  .meta({ description: ' Specifies the time period of which violation events occurred between. ' })

export type ViolationEventOccurrenceRange = z.infer<typeof ViolationEventOccurrenceRangeSchema>

export const PrimitiveBooleanSchema = z.boolean()

export type PrimitiveBoolean = z.infer<typeof PrimitiveBooleanSchema>

export const GenericLongValueSchema = z.int()

export type GenericLongValue = z.infer<typeof GenericLongValueSchema>

export const DetectMitigationActionsTaskStatisticsSchema = z
  .object({
    actionsExecuted: z
      .intersection(
        GenericLongValueSchema,
        z.any().meta({ description: ' The actions that were performed. ' }),
      )
      .exactOptional(),
    actionsSkipped: z
      .intersection(
        GenericLongValueSchema,
        z.any().meta({ description: ' The actions that were skipped. ' }),
      )
      .exactOptional(),
    actionsFailed: z
      .intersection(
        GenericLongValueSchema,
        z.any().meta({ description: ' The actions that failed. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The statistics of a mitigation action task. ' })

export type DetectMitigationActionsTaskStatistics = z.infer<
  typeof DetectMitigationActionsTaskStatisticsSchema
>

export const DetectMitigationActionsTaskSummarySchema = z
  .object({
    taskId: z
      .intersection(
        MitigationActionsTaskIdSchema,
        z.any().meta({ description: ' The unique identifier of the task. ' }),
      )
      .exactOptional(),
    taskStatus: z
      .intersection(
        DetectMitigationActionsTaskStatusSchema,
        z.any().meta({ description: ' The status of the task. ' }),
      )
      .exactOptional(),
    taskStartTime: z
      .intersection(TimestampSchema, z.any().meta({ description: ' The date the task started. ' }))
      .exactOptional(),
    taskEndTime: z
      .intersection(TimestampSchema, z.any().meta({ description: ' The date the task ended. ' }))
      .exactOptional(),
    target: z
      .intersection(
        DetectMitigationActionsTaskTargetSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
          }),
      )
      .exactOptional(),
    violationEventOccurrenceRange: z
      .intersection(
        ViolationEventOccurrenceRangeSchema,
        z
          .any()
          .meta({
            description: ' Specifies the time period of which violation events occurred between. ',
          }),
      )
      .exactOptional(),
    onlyActiveViolationsIncluded: z
      .intersection(
        PrimitiveBooleanSchema,
        z.any().meta({ description: ' Includes only active violations. ' }),
      )
      .exactOptional(),
    suppressedAlertsIncluded: z
      .intersection(
        PrimitiveBooleanSchema,
        z.any().meta({ description: ' Includes suppressed alerts. ' }),
      )
      .exactOptional(),
    actionsDefinition: z
      .intersection(
        MitigationActionListSchema,
        z.any().meta({ description: ' The definition of the actions. ' }),
      )
      .exactOptional(),
    taskStatistics: z
      .intersection(
        DetectMitigationActionsTaskStatisticsSchema,
        z.any().meta({ description: ' The statistics of a mitigation action task. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The summary of the mitigation action tasks. ' })

export type DetectMitigationActionsTaskSummary = z.infer<
  typeof DetectMitigationActionsTaskSummarySchema
>

export const DescribeDetectMitigationActionsTaskResponseSchema = z.object({
  taskSummary: z
    .intersection(
      DetectMitigationActionsTaskSummarySchema,
      z.any().meta({ description: ' The description of a task. ' }),
    )
    .exactOptional(),
})

export type DescribeDetectMitigationActionsTaskResponse = z.infer<
  typeof DescribeDetectMitigationActionsTaskResponseSchema
>

export const DimensionTypeSchema = z.literal('TOPIC_FILTER')

export type DimensionType = z.infer<typeof DimensionTypeSchema>

export const DimensionStringValuesSchema = z.array(DimensionStringValueSchema).min(1).max(100)

export type DimensionStringValues = z.infer<typeof DimensionStringValuesSchema>

export const DescribeDimensionResponseSchema = z.object({
  name: z
    .intersection(
      DimensionNameSchema,
      z.any().meta({ description: 'The unique identifier for the dimension.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      DimensionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the dimension.' }),
    )
    .exactOptional(),
  type: z
    .intersection(DimensionTypeSchema, z.any().meta({ description: 'The type of the dimension.' }))
    .exactOptional(),
  stringValues: z
    .intersection(
      DimensionStringValuesSchema,
      z
        .any()
        .meta({
          description:
            'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the dimension was created.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date the dimension was last modified.' }),
    )
    .exactOptional(),
})

export type DescribeDimensionResponse = z.infer<typeof DescribeDimensionResponseSchema>

export const ReservedDomainConfigurationNameSchema = z
  .string()
  .regex(/[\w.:-]+/)
  .min(1)
  .max(128)

export type ReservedDomainConfigurationName = z.infer<typeof ReservedDomainConfigurationNameSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(253)

export type DomainName = z.infer<typeof DomainNameSchema>

export const ServerCertificateStatusSchema = z.enum(['INVALID', 'VALID'])

export type ServerCertificateStatus = z.infer<typeof ServerCertificateStatusSchema>

export const ServerCertificateStatusDetailSchema = z.string()

export type ServerCertificateStatusDetail = z.infer<typeof ServerCertificateStatusDetailSchema>

export const ServerCertificateSummarySchema = z
  .object({
    serverCertificateArn: z
      .intersection(
        AcmCertificateArnSchema,
        z.any().meta({ description: 'The ARN of the server certificate.' }),
      )
      .exactOptional(),
    serverCertificateStatus: z
      .intersection(
        ServerCertificateStatusSchema,
        z.any().meta({ description: 'The status of the server certificate.' }),
      )
      .exactOptional(),
    serverCertificateStatusDetail: z
      .intersection(
        ServerCertificateStatusDetailSchema,
        z.any().meta({ description: 'Details that explain the status of the server certificate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about a server certificate.' })

export type ServerCertificateSummary = z.infer<typeof ServerCertificateSummarySchema>

export const ServerCertificatesSchema = z.array(ServerCertificateSummarySchema)

export type ServerCertificates = z.infer<typeof ServerCertificatesSchema>

export const AuthorizerConfigSchema = z
  .object({
    defaultAuthorizerName: z
      .intersection(
        AuthorizerNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the authorization service for a domain configuration.',
          }),
      )
      .exactOptional(),
    allowAuthorizerOverride: z
      .intersection(
        AllowAuthorizerOverrideSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that specifies the authorization service for a domain.' })

export type AuthorizerConfig = z.infer<typeof AuthorizerConfigSchema>

export const DomainConfigurationStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type DomainConfigurationStatus = z.infer<typeof DomainConfigurationStatusSchema>

export const ServiceTypeSchema = z.enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const DomainTypeSchema = z.enum(['ENDPOINT', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])

export type DomainType = z.infer<typeof DomainTypeSchema>

export const DescribeDomainConfigurationResponseSchema = z.object({
  domainConfigurationName: z
    .intersection(
      ReservedDomainConfigurationNameSchema,
      z.any().meta({ description: 'The name of the domain configuration.' }),
    )
    .exactOptional(),
  domainConfigurationArn: z
    .intersection(
      DomainConfigurationArnSchema,
      z.any().meta({ description: 'The ARN of the domain configuration.' }),
    )
    .exactOptional(),
  domainName: z
    .intersection(DomainNameSchema, z.any().meta({ description: 'The name of the domain.' }))
    .exactOptional(),
  serverCertificates: z
    .intersection(
      ServerCertificatesSchema,
      z
        .any()
        .meta({
          description:
            'A list containing summary information about the server certificate included in the domain configuration.',
        }),
    )
    .exactOptional(),
  authorizerConfig: z
    .intersection(
      AuthorizerConfigSchema,
      z
        .any()
        .meta({ description: 'An object that specifies the authorization service for a domain.' }),
    )
    .exactOptional(),
  domainConfigurationStatus: z
    .intersection(
      DomainConfigurationStatusSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that specifies the current state of the domain configuration.',
        }),
    )
    .exactOptional(),
  serviceType: z
    .intersection(
      ServiceTypeSchema,
      z.any().meta({ description: 'The type of service delivered by the endpoint.' }),
    )
    .exactOptional(),
  domainType: z
    .intersection(DomainTypeSchema, z.any().meta({ description: 'The type of the domain.' }))
    .exactOptional(),
  lastStatusChangeDate: z
    .intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description: "The date and time the domain configuration's status was last changed.",
        }),
    )
    .exactOptional(),
})

export type DescribeDomainConfigurationResponse = z.infer<
  typeof DescribeDomainConfigurationResponseSchema
>

export const EndpointAddressSchema = z.string()

export type EndpointAddress = z.infer<typeof EndpointAddressSchema>

export const DescribeEndpointResponseSchema = z
  .object({
    endpointAddress: z
      .intersection(
        EndpointAddressSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint. The format of the endpoint is as follows: <i>identifier</i>.iot.<i>region</i>.amazonaws.com.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the DescribeEndpoint operation.' })

export type DescribeEndpointResponse = z.infer<typeof DescribeEndpointResponseSchema>

export const ConfigurationSchema = z
  .object({
    Enabled: z
      .intersection(
        EnabledSchema,
        z.any().meta({ description: 'True to enable the configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration.' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const EventConfigurationsSchema = z.record(z.string(), ConfigurationSchema)

export type EventConfigurations = z.infer<typeof EventConfigurationsSchema>

export const LastModifiedDateSchema = z.iso.datetime({ offset: true })

export type LastModifiedDate = z.infer<typeof LastModifiedDateSchema>

export const DescribeEventConfigurationsResponseSchema = z.object({
  eventConfigurations: z
    .intersection(
      EventConfigurationsSchema,
      z.any().meta({ description: 'The event configurations.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      CreationDateSchema,
      z.any().meta({ description: 'The creation date of the event configuration.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      LastModifiedDateSchema,
      z.any().meta({ description: 'The date the event configurations were last modified.' }),
    )
    .exactOptional(),
})

export type DescribeEventConfigurationsResponse = z.infer<
  typeof DescribeEventConfigurationsResponseSchema
>

export const AggregationTypeSchema = z
  .object({
    name: z.intersection(
      AggregationTypeNameSchema,
      z.any().meta({ description: 'The name of the aggregation type.' }),
    ),
    values: z
      .intersection(
        AggregationTypeValuesSchema,
        z.any().meta({ description: 'A list of the values of aggregation types.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The type of aggregation queries.' })

export type AggregationType = z.infer<typeof AggregationTypeSchema>

export const FleetMetricPeriodSchema = z.int().min(60).max(86400)

export type FleetMetricPeriod = z.infer<typeof FleetMetricPeriodSchema>

export const AggregationFieldSchema = z.string().min(1)

export type AggregationField = z.infer<typeof AggregationFieldSchema>

export const FleetMetricDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1024)

export type FleetMetricDescription = z.infer<typeof FleetMetricDescriptionSchema>

export const FleetMetricUnitSchema = z.enum([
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

export type FleetMetricUnit = z.infer<typeof FleetMetricUnitSchema>

export const DescribeFleetMetricResponseSchema = z.object({
  metricName: z
    .intersection(
      FleetMetricNameSchema,
      z.any().meta({ description: 'The name of the fleet metric to describe.' }),
    )
    .exactOptional(),
  queryString: z
    .intersection(QueryStringSchema, z.any().meta({ description: 'The search query string.' }))
    .exactOptional(),
  aggregationType: z
    .intersection(
      AggregationTypeSchema,
      z.any().meta({ description: 'The type of the aggregation query.' }),
    )
    .exactOptional(),
  period: z
    .intersection(
      FleetMetricPeriodSchema,
      z
        .any()
        .meta({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
    )
    .exactOptional(),
  aggregationField: z
    .intersection(AggregationFieldSchema, z.any().meta({ description: 'The field to aggregate.' }))
    .exactOptional(),
  description: z
    .intersection(
      FleetMetricDescriptionSchema,
      z.any().meta({ description: 'The fleet metric description.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index to search.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      CreationDateSchema,
      z.any().meta({ description: 'The date when the fleet metric is created.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      LastModifiedDateSchema,
      z.any().meta({ description: 'The date when the fleet metric is last modified.' }),
    )
    .exactOptional(),
  unit: z
    .intersection(
      FleetMetricUnitSchema,
      z
        .any()
        .meta({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        }),
    )
    .exactOptional(),
  version: z
    .intersection(VersionSchema, z.any().meta({ description: 'The version of the fleet metric.' }))
    .exactOptional(),
  metricArn: z
    .intersection(
      FleetMetricArnSchema,
      z.any().meta({ description: 'The ARN of the fleet metric to describe.' }),
    )
    .exactOptional(),
})

export type DescribeFleetMetricResponse = z.infer<typeof DescribeFleetMetricResponseSchema>

export const IndexStatusSchema = z.enum(['ACTIVE', 'BUILDING', 'REBUILDING'])

export type IndexStatus = z.infer<typeof IndexStatusSchema>

export const IndexSchemaSchema = z.string()

export type IndexSchema = z.infer<typeof IndexSchemaSchema>

export const DescribeIndexResponseSchema = z.object({
  indexName: z
    .intersection(IndexNameSchema, z.any().meta({ description: 'The index name.' }))
    .exactOptional(),
  indexStatus: z
    .intersection(IndexStatusSchema, z.any().meta({ description: 'The index status.' }))
    .exactOptional(),
  schema: z
    .intersection(
      IndexSchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains a value that specifies the type of indexing performed. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains only registry data.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry data and shadow data.</p> </li> <li> <p>REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains registry data and thing connectivity status data.</p> </li> <li> <p>REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS - Your thing index contains registry data, shadow data, and thing connectivity status data.</p> </li> <li> <p>MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_GetIndexingConfiguration.html">GetIndexingConfiguration</a>.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeIndexResponse = z.infer<typeof DescribeIndexResponseSchema>

export const JobDocumentSourceSchema = z.string().min(1).max(1350)

export type JobDocumentSource = z.infer<typeof JobDocumentSourceSchema>

export const TargetSelectionSchema = z.enum(['CONTINUOUS', 'SNAPSHOT'])

export type TargetSelection = z.infer<typeof TargetSelectionSchema>

export const JobStatusSchema = z.enum([
  'IN_PROGRESS',
  'CANCELED',
  'COMPLETED',
  'DELETION_IN_PROGRESS',
  'SCHEDULED',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const ForcedSchema = z.boolean()

export type Forced = z.infer<typeof ForcedSchema>

export const ReasonCodeSchema = z
  .string()
  .regex(/[\p{Upper}\p{Digit}_]+/u)
  .max(128)

export type ReasonCode = z.infer<typeof ReasonCodeSchema>

export const CommentSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)

export type Comment = z.infer<typeof CommentSchema>

export const JobTargetsSchema = z.array(TargetArnSchema).min(1)

export type JobTargets = z.infer<typeof JobTargetsSchema>

export const PresignedUrlConfigSchema = z
  .object({
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          }),
      )
      .exactOptional(),
    expiresInSec: z
      .intersection(
        ExpiresInSecSchema,
        z
          .any()
          .meta({
            description:
              'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration for pre-signed S3 URLs.' })

export type PresignedUrlConfig = z.infer<typeof PresignedUrlConfigSchema>

export const JobExecutionsRolloutConfigSchema = z
  .object({
    maximumPerMinute: z
      .intersection(
        MaxJobExecutionsPerMinSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          }),
      )
      .exactOptional(),
    exponentialRate: z
      .intersection(
        ExponentialRolloutRateSchema,
        z
          .any()
          .meta({
            description:
              'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Allows you to create a staged rollout of a job.' })

export type JobExecutionsRolloutConfig = z.infer<typeof JobExecutionsRolloutConfigSchema>

export const AbortConfigSchema = z
  .object({
    criteriaList: z.intersection(
      AbortCriteriaListSchema,
      z
        .any()
        .meta({
          description: 'The list of criteria that determine when and how to abort the job.',
        }),
    ),
  })
  .meta({ description: 'The criteria that determine when and how a job abort takes place.' })

export type AbortConfig = z.infer<typeof AbortConfigSchema>

export const ProcessingTargetNameSchema = z.string()

export type ProcessingTargetName = z.infer<typeof ProcessingTargetNameSchema>

export const ProcessingTargetNameListSchema = z.array(ProcessingTargetNameSchema)

export type ProcessingTargetNameList = z.infer<typeof ProcessingTargetNameListSchema>

export const CanceledThingsSchema = z.int()

export type CanceledThings = z.infer<typeof CanceledThingsSchema>

export const SucceededThingsSchema = z.int()

export type SucceededThings = z.infer<typeof SucceededThingsSchema>

export const FailedThingsSchema = z.int()

export type FailedThings = z.infer<typeof FailedThingsSchema>

export const RejectedThingsSchema = z.int()

export type RejectedThings = z.infer<typeof RejectedThingsSchema>

export const QueuedThingsSchema = z.int()

export type QueuedThings = z.infer<typeof QueuedThingsSchema>

export const InProgressThingsSchema = z.int()

export type InProgressThings = z.infer<typeof InProgressThingsSchema>

export const RemovedThingsSchema = z.int()

export type RemovedThings = z.infer<typeof RemovedThingsSchema>

export const TimedOutThingsSchema = z.int()

export type TimedOutThings = z.infer<typeof TimedOutThingsSchema>

export const JobProcessDetailsSchema = z
  .object({
    processingTargets: z
      .intersection(
        ProcessingTargetNameListSchema,
        z
          .any()
          .meta({
            description:
              'The target devices to which the job execution is being rolled out. This value will be null after the job execution has finished rolling out to all the target devices.',
          }),
      )
      .exactOptional(),
    numberOfCanceledThings: z
      .intersection(
        CanceledThingsSchema,
        z.any().meta({ description: 'The number of things that cancelled the job.' }),
      )
      .exactOptional(),
    numberOfSucceededThings: z
      .intersection(
        SucceededThingsSchema,
        z.any().meta({ description: 'The number of things which successfully completed the job.' }),
      )
      .exactOptional(),
    numberOfFailedThings: z
      .intersection(
        FailedThingsSchema,
        z.any().meta({ description: 'The number of things that failed executing the job.' }),
      )
      .exactOptional(),
    numberOfRejectedThings: z
      .intersection(
        RejectedThingsSchema,
        z.any().meta({ description: 'The number of things that rejected the job.' }),
      )
      .exactOptional(),
    numberOfQueuedThings: z
      .intersection(
        QueuedThingsSchema,
        z
          .any()
          .meta({ description: 'The number of things that are awaiting execution of the job.' }),
      )
      .exactOptional(),
    numberOfInProgressThings: z
      .intersection(
        InProgressThingsSchema,
        z.any().meta({ description: 'The number of things currently executing the job.' }),
      )
      .exactOptional(),
    numberOfRemovedThings: z
      .intersection(
        RemovedThingsSchema,
        z
          .any()
          .meta({
            description:
              'The number of things that are no longer scheduled to execute the job because they have been deleted or have been removed from the group that was a target of the job.',
          }),
      )
      .exactOptional(),
    numberOfTimedOutThings: z
      .intersection(
        TimedOutThingsSchema,
        z
          .any()
          .meta({
            description:
              'The number of things whose job execution status is <code>TIMED_OUT</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The job process details.' })

export type JobProcessDetails = z.infer<typeof JobProcessDetailsSchema>

export const TimeoutConfigSchema = z
  .object({
    inProgressTimeoutInMinutes: z
      .intersection(
        InProgressTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  })

export type TimeoutConfig = z.infer<typeof TimeoutConfigSchema>

export const NamespaceIdSchema = z.string().regex(/[a-zA-Z0-9_-]+/)

export type NamespaceId = z.infer<typeof NamespaceIdSchema>

export const JobExecutionsRetryConfigSchema = z
  .object({
    criteriaList: z.intersection(
      RetryCriteriaListSchema,
      z
        .any()
        .meta({
          description:
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration that determines how many retries are allowed for each failure type for a job.',
  })

export type JobExecutionsRetryConfig = z.infer<typeof JobExecutionsRetryConfigSchema>

export const ParameterMapSchema = z.record(z.string(), ParameterValueSchema)

export type ParameterMap = z.infer<typeof ParameterMapSchema>

export const BooleanWrapperObjectSchema = z.boolean()

export type BooleanWrapperObject = z.infer<typeof BooleanWrapperObjectSchema>

export const SchedulingConfigSchema = z
  .object({
    startTime: z
      .intersection(
        StringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        StringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          }),
      )
      .exactOptional(),
    endBehavior: z
      .intersection(
        JobEndBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
          }),
      )
      .exactOptional(),
    maintenanceWindows: z
      .intersection(
        MaintenanceWindowsSchema,
        z
          .any()
          .meta({
            description:
              'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
  })

export type SchedulingConfig = z.infer<typeof SchedulingConfigSchema>

export const ScheduledJobRolloutSchema = z
  .object({
    startTime: z
      .intersection(
        StringDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Displays the start times of the next seven maintenance window occurrences.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Displays the next seven maintenance window occurrences and their start times.',
  })

export type ScheduledJobRollout = z.infer<typeof ScheduledJobRolloutSchema>

export const ScheduledJobRolloutListSchema = z.array(ScheduledJobRolloutSchema)

export type ScheduledJobRolloutList = z.infer<typeof ScheduledJobRolloutListSchema>

export const JobSchema = z
  .object({
    jobArn: z
      .intersection(
        JobArnSchema,
        z
          .any()
          .meta({
            description:
              'An ARN identifying the job with format "arn:aws:iot:region:account:job/jobId".',
          }),
      )
      .exactOptional(),
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to this job when it was created.',
          }),
      )
      .exactOptional(),
    targetSelection: z
      .intersection(
        TargetSelectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a device when the thing representing the device is added to a target group, even after the job was completed by all things originally in the group. </p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the job, one of <code>IN_PROGRESS</code>, <code>CANCELED</code>, <code>DELETION_IN_PROGRESS</code> or <code>COMPLETED</code>. ',
          }),
      )
      .exactOptional(),
    forceCanceled: z
      .intersection(
        ForcedSchema,
        z
          .any()
          .meta({
            description:
              'Will be <code>true</code> if the job was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
          }),
      )
      .exactOptional(),
    reasonCode: z
      .intersection(
        ReasonCodeSchema,
        z
          .any()
          .meta({
            description: 'If the job was updated, provides the reason code for the update.',
          }),
      )
      .exactOptional(),
    comment: z
      .intersection(
        CommentSchema,
        z
          .any()
          .meta({ description: 'If the job was updated, describes the reason for the update.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(
        JobTargetsSchema,
        z
          .any()
          .meta({
            description: 'A list of IoT things and thing groups to which the job should be sent.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        JobDescriptionSchema,
        z.any().meta({ description: 'A short text description of the job.' }),
      )
      .exactOptional(),
    presignedUrlConfig: z
      .intersection(
        PresignedUrlConfigSchema,
        z.any().meta({ description: 'Configuration for pre-signed S3 URLs.' }),
      )
      .exactOptional(),
    jobExecutionsRolloutConfig: z
      .intersection(
        JobExecutionsRolloutConfigSchema,
        z.any().meta({ description: 'Allows you to create a staged rollout of a job.' }),
      )
      .exactOptional(),
    abortConfig: z
      .intersection(
        AbortConfigSchema,
        z.any().meta({ description: 'Configuration for criteria to abort the job.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The time, in seconds since the epoch, when the job was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job was last updated.',
          }),
      )
      .exactOptional(),
    completedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job was completed.',
          }),
      )
      .exactOptional(),
    jobProcessDetails: z
      .intersection(
        JobProcessDetailsSchema,
        z.any().meta({ description: 'Details about the job process.' }),
      )
      .exactOptional(),
    timeoutConfig: z
      .intersection(
        TimeoutConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          }),
      )
      .exactOptional(),
    namespaceId: z
      .intersection(
        NamespaceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
          }),
      )
      .exactOptional(),
    jobTemplateArn: z
      .intersection(
        JobTemplateArnSchema,
        z.any().meta({ description: 'The ARN of the job template used to create the job.' }),
      )
      .exactOptional(),
    jobExecutionsRetryConfig: z
      .intersection(
        JobExecutionsRetryConfigSchema,
        z.any().meta({ description: 'The configuration for the criteria to retry the job.' }),
      )
      .exactOptional(),
    documentParameters: z
      .intersection(
        ParameterMapSchema,
        z
          .any()
          .meta({
            description:
              "<p>A key-value map that pairs the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
          }),
      )
      .exactOptional(),
    isConcurrent: z
      .intersection(
        BooleanWrapperObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
          }),
      )
      .exactOptional(),
    schedulingConfig: z
      .intersection(
        SchedulingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
          }),
      )
      .exactOptional(),
    scheduledJobRollouts: z
      .intersection(
        ScheduledJobRolloutListSchema,
        z
          .any()
          .meta({
            description:
              'Displays the next seven maintenance window occurrences and their start times.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The <code>Job</code> object contains details about a job.' })

export type Job = z.infer<typeof JobSchema>

export const DescribeJobResponseSchema = z.object({
  documentSource: z
    .intersection(
      JobDocumentSourceSchema,
      z.any().meta({ description: 'An S3 link to the job document.' }),
    )
    .exactOptional(),
  job: z
    .intersection(JobSchema, z.any().meta({ description: 'Information about the job.' }))
    .exactOptional(),
})

export type DescribeJobResponse = z.infer<typeof DescribeJobResponseSchema>

export const JobExecutionStatusSchema = z.enum([
  'QUEUED',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'TIMED_OUT',
  'REJECTED',
  'REMOVED',
  'CANCELED',
])

export type JobExecutionStatus = z.infer<typeof JobExecutionStatusSchema>

export const DetailsMapSchema = z.record(z.string(), DetailsValueSchema)

export type DetailsMap = z.infer<typeof DetailsMapSchema>

export const JobExecutionStatusDetailsSchema = z
  .object({
    detailsMap: z
      .intersection(DetailsMapSchema, z.any().meta({ description: 'The job execution status.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details of the job execution status.' })

export type JobExecutionStatusDetails = z.infer<typeof JobExecutionStatusDetailsSchema>

export const ExecutionNumberSchema = z.int()

export type ExecutionNumber = z.infer<typeof ExecutionNumberSchema>

export const VersionNumberSchema = z.int()

export type VersionNumber = z.infer<typeof VersionNumberSchema>

export const ApproximateSecondsBeforeTimedOutSchema = z.int()

export type ApproximateSecondsBeforeTimedOut = z.infer<
  typeof ApproximateSecondsBeforeTimedOutSchema
>

export const JobExecutionSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to the job when it was created.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        JobExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED, or REJECTED).',
          }),
      )
      .exactOptional(),
    forceCanceled: z
      .intersection(
        ForcedSchema,
        z
          .any()
          .meta({
            description:
              'Will be <code>true</code> if the job execution was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
          }),
      )
      .exactOptional(),
    statusDetails: z
      .intersection(
        JobExecutionStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution.',
          }),
      )
      .exactOptional(),
    thingArn: z
      .intersection(
        ThingArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the thing on which the job execution is running.' }),
      )
      .exactOptional(),
    queuedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job execution was queued.',
          }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job execution started.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The time, in seconds since the epoch, when the job execution was last updated.',
          }),
      )
      .exactOptional(),
    executionNumber: z
      .intersection(
        ExecutionNumberSchema,
        z
          .any()
          .meta({
            description:
              'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used in commands which return or update job execution information. ',
          }),
      )
      .exactOptional(),
    versionNumber: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
          }),
      )
      .exactOptional(),
    approximateSecondsBeforeTimedOut: z
      .intersection(
        ApproximateSecondsBeforeTimedOutSchema,
        z
          .any()
          .meta({
            description:
              'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The actual job execution timeout can occur up to 60 seconds later than the estimated duration. This value will not be included if the job execution has reached a terminal status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The job execution object represents the execution of a job on a particular device.',
  })

export type JobExecution = z.infer<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = z.object({
  execution: z
    .intersection(
      JobExecutionSchema,
      z.any().meta({ description: 'Information about the job execution.' }),
    )
    .exactOptional(),
})

export type DescribeJobExecutionResponse = z.infer<typeof DescribeJobExecutionResponseSchema>

export const JobDocumentSchema = z.string().max(32768)

export type JobDocument = z.infer<typeof JobDocumentSchema>

export const DescribeJobTemplateResponseSchema = z.object({
  jobTemplateArn: z
    .intersection(
      JobTemplateArnSchema,
      z.any().meta({ description: 'The ARN of the job template.' }),
    )
    .exactOptional(),
  jobTemplateId: z
    .intersection(
      JobTemplateIdSchema,
      z.any().meta({ description: 'The unique identifier of the job template.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'A description of the job template.' }),
    )
    .exactOptional(),
  documentSource: z
    .intersection(
      JobDocumentSourceSchema,
      z.any().meta({ description: 'An S3 link to the job document.' }),
    )
    .exactOptional(),
  document: z
    .intersection(JobDocumentSchema, z.any().meta({ description: 'The job document.' }))
    .exactOptional(),
  createdAt: z
    .intersection(
      DateTypeSchema,
      z
        .any()
        .meta({
          description: 'The time, in seconds since the epoch, when the job template was created.',
        }),
    )
    .exactOptional(),
  presignedUrlConfig: PresignedUrlConfigSchema.exactOptional(),
  jobExecutionsRolloutConfig: JobExecutionsRolloutConfigSchema.exactOptional(),
  abortConfig: AbortConfigSchema.exactOptional(),
  timeoutConfig: TimeoutConfigSchema.exactOptional(),
  jobExecutionsRetryConfig: z
    .intersection(
      JobExecutionsRetryConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that determines how many retries are allowed for each failure type for a job.',
        }),
    )
    .exactOptional(),
  maintenanceWindows: z
    .intersection(
      MaintenanceWindowsSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        }),
    )
    .exactOptional(),
})

export type DescribeJobTemplateResponse = z.infer<typeof DescribeJobTemplateResponseSchema>

export const ManagedJobTemplateNameSchema = z.string().min(1).max(64)

export type ManagedJobTemplateName = z.infer<typeof ManagedJobTemplateNameSchema>

export const ManagedTemplateVersionSchema = z.string().regex(/^[1-9]+.[0-9]+/)

export type ManagedTemplateVersion = z.infer<typeof ManagedTemplateVersionSchema>

export const EnvironmentSchema = z.string().regex(/[^\p{C}]+/u)

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentsSchema = z.array(EnvironmentSchema)

export type Environments = z.infer<typeof EnvironmentsSchema>

export const ParameterKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)

export type ParameterKey = z.infer<typeof ParameterKeySchema>

export const RegexSchema = z.string()

export type Regex = z.infer<typeof RegexSchema>

export const ExampleSchema = z.string().regex(/[^\p{C}]+/u)

export type Example = z.infer<typeof ExampleSchema>

export const OptionalSchema = z.boolean()

export type Optional = z.infer<typeof OptionalSchema>

export const DocumentParameterSchema = z
  .object({
    key: z
      .intersection(
        ParameterKeySchema,
        z
          .any()
          .meta({
            description:
              'Key of the map field containing the patterns that need to be replaced in a managed template job document schema.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        JobDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Description of the map field containing the patterns that need to be replaced in a managed template job document schema.',
          }),
      )
      .exactOptional(),
    regex: z
      .intersection(
        RegexSchema,
        z
          .any()
          .meta({
            description:
              'A regular expression of the patterns that need to be replaced in a managed template job document schema.',
          }),
      )
      .exactOptional(),
    example: z
      .intersection(
        ExampleSchema,
        z
          .any()
          .meta({
            description:
              'An example illustrating a pattern that need to be replaced in a managed template job document schema.',
          }),
      )
      .exactOptional(),
    optional: z
      .intersection(
        OptionalSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a pattern that needs to be replaced in a managed template job document schema is optional or required.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
  })

export type DocumentParameter = z.infer<typeof DocumentParameterSchema>

export const DocumentParametersSchema = z.array(DocumentParameterSchema)

export type DocumentParameters = z.infer<typeof DocumentParametersSchema>

export const DescribeManagedJobTemplateResponseSchema = z.object({
  templateName: z
    .intersection(
      ManagedJobTemplateNameSchema,
      z
        .any()
        .meta({
          description: 'The unique name of a managed template, such as <code>AWS-Reboot</code>.',
        }),
    )
    .exactOptional(),
  templateArn: z
    .intersection(
      JobTemplateArnSchema,
      z
        .any()
        .meta({ description: 'The unique Amazon Resource Name (ARN) of the managed template.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'The unique description of a managed template.' }),
    )
    .exactOptional(),
  templateVersion: z
    .intersection(
      ManagedTemplateVersionSchema,
      z.any().meta({ description: 'The version for a managed template.' }),
    )
    .exactOptional(),
  environments: z
    .intersection(
      EnvironmentsSchema,
      z
        .any()
        .meta({
          description: 'A list of environments that are supported with the managed job template.',
        }),
    )
    .exactOptional(),
  documentParameters: z
    .intersection(
      DocumentParametersSchema,
      z
        .any()
        .meta({
          description:
            "<p>A map of key-value pairs that you can use as guidance to specify the inputs for creating a job from a managed template.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        }),
    )
    .exactOptional(),
  document: z
    .intersection(
      JobDocumentSchema,
      z.any().meta({ description: 'The document schema for a managed job template.' }),
    )
    .exactOptional(),
})

export type DescribeManagedJobTemplateResponse = z.infer<
  typeof DescribeManagedJobTemplateResponseSchema
>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const MitigationActionTypeSchema = z.enum([
  'UPDATE_DEVICE_CERTIFICATE',
  'UPDATE_CA_CERTIFICATE',
  'ADD_THINGS_TO_THING_GROUP',
  'REPLACE_DEFAULT_POLICY_VERSION',
  'ENABLE_IOT_LOGGING',
  'PUBLISH_FINDING_TO_SNS',
])

export type MitigationActionType = z.infer<typeof MitigationActionTypeSchema>

export const DescribeMitigationActionResponseSchema = z.object({
  actionName: z
    .intersection(
      MitigationActionNameSchema,
      z
        .any()
        .meta({ description: 'The friendly name that uniquely identifies the mitigation action.' }),
    )
    .exactOptional(),
  actionType: z
    .intersection(
      MitigationActionTypeSchema,
      z.any().meta({ description: 'The type of mitigation action.' }),
    )
    .exactOptional(),
  actionArn: z
    .intersection(
      MitigationActionArnSchema,
      z.any().meta({ description: 'The ARN that identifies this migration action.' }),
    )
    .exactOptional(),
  actionId: z
    .intersection(
      MitigationActionIdSchema,
      z.any().meta({ description: 'A unique identifier for this action.' }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role used to apply this action.' }),
    )
    .exactOptional(),
  actionParams: z
    .intersection(
      MitigationActionParamsSchema,
      z
        .any()
        .meta({
          description:
            'Parameters that control how the mitigation action is applied, specific to the type of mitigation action.',
        }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time when the mitigation action was added to your Amazon Web Services accounts.',
        }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time when the mitigation action was last changed.' }),
    )
    .exactOptional(),
})

export type DescribeMitigationActionResponse = z.infer<
  typeof DescribeMitigationActionResponseSchema
>

export const TemplateDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]*/u)
  .min(0)
  .max(500)

export type TemplateDescription = z.infer<typeof TemplateDescriptionSchema>

export const ProvisioningHookSchema = z
  .object({
    payloadVersion: z
      .intersection(
        PayloadVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
          }),
      )
      .exactOptional(),
    targetArn: z.intersection(
      TargetArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
        }),
    ),
  })
  .meta({
    description: 'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
  })

export type ProvisioningHook = z.infer<typeof ProvisioningHookSchema>

export const TemplateTypeSchema = z.enum(['FLEET_PROVISIONING', 'JITP'])

export type TemplateType = z.infer<typeof TemplateTypeSchema>

export const DescribeProvisioningTemplateResponseSchema = z.object({
  templateArn: z
    .intersection(
      TemplateArnSchema,
      z.any().meta({ description: 'The ARN of the provisioning template.' }),
    )
    .exactOptional(),
  templateName: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The name of the provisioning template.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      TemplateDescriptionSchema,
      z.any().meta({ description: 'The description of the provisioning template.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the provisioning template was created.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the provisioning template was last modified.' }),
    )
    .exactOptional(),
  defaultVersionId: z
    .intersection(
      TemplateVersionIdSchema,
      z.any().meta({ description: 'The default fleet template version ID.' }),
    )
    .exactOptional(),
  templateBody: z
    .intersection(
      TemplateBodySchema,
      z.any().meta({ description: 'The JSON formatted contents of the provisioning template.' }),
    )
    .exactOptional(),
  enabled: z
    .intersection(
      EnabledSchema,
      z
        .any()
        .meta({ description: 'True if the provisioning template is enabled, otherwise false.' }),
    )
    .exactOptional(),
  provisioningRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        }),
    )
    .exactOptional(),
  preProvisioningHook: z
    .intersection(
      ProvisioningHookSchema,
      z.any().meta({ description: 'Gets information about a pre-provisioned hook.' }),
    )
    .exactOptional(),
  type: z
    .intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeProvisioningTemplateResponse = z.infer<
  typeof DescribeProvisioningTemplateResponseSchema
>

export const DescribeProvisioningTemplateVersionResponseSchema = z.object({
  versionId: z
    .intersection(
      TemplateVersionIdSchema,
      z.any().meta({ description: 'The provisioning template version ID.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      DateTypeSchema,
      z.any().meta({ description: 'The date when the provisioning template version was created.' }),
    )
    .exactOptional(),
  templateBody: z
    .intersection(
      TemplateBodySchema,
      z
        .any()
        .meta({ description: 'The JSON formatted contents of the provisioning template version.' }),
    )
    .exactOptional(),
  isDefaultVersion: z
    .intersection(
      IsDefaultVersionSchema,
      z
        .any()
        .meta({ description: 'True if the provisioning template version is the default version.' }),
    )
    .exactOptional(),
})

export type DescribeProvisioningTemplateVersionResponse = z.infer<
  typeof DescribeProvisioningTemplateVersionResponseSchema
>

export const CredentialDurationSecondsSchema = z.int().min(900).max(43200)

export type CredentialDurationSeconds = z.infer<typeof CredentialDurationSecondsSchema>

export const RoleAliasDescriptionSchema = z
  .object({
    roleAlias: z
      .intersection(RoleAliasSchema, z.any().meta({ description: 'The role alias.' }))
      .exactOptional(),
    roleAliasArn: z
      .intersection(RoleAliasArnSchema, z.any().meta({ description: 'The ARN of the role alias.' }))
      .exactOptional(),
    roleArn: z
      .intersection(RoleArnSchema, z.any().meta({ description: 'The role ARN.' }))
      .exactOptional(),
    owner: z
      .intersection(AwsAccountIdSchema, z.any().meta({ description: 'The role alias owner.' }))
      .exactOptional(),
    credentialDurationSeconds: z
      .intersection(
        CredentialDurationSecondsSchema,
        z.any().meta({ description: 'The number of seconds for which the credential is valid.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The UNIX timestamp of when the role alias was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The UNIX timestamp of when the role alias was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Role alias description.' })

export type RoleAliasDescription = z.infer<typeof RoleAliasDescriptionSchema>

export const DescribeRoleAliasResponseSchema = z.object({
  roleAliasDescription: z
    .intersection(
      RoleAliasDescriptionSchema,
      z.any().meta({ description: 'The role alias description.' }),
    )
    .exactOptional(),
})

export type DescribeRoleAliasResponse = z.infer<typeof DescribeRoleAliasResponseSchema>

export const AuditFrequencySchema = z.enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])

export type AuditFrequency = z.infer<typeof AuditFrequencySchema>

export const DayOfMonthSchema = z.string().regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const DayOfWeekSchema = z.enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const TargetAuditCheckNamesSchema = z.array(AuditCheckNameSchema)

export type TargetAuditCheckNames = z.infer<typeof TargetAuditCheckNamesSchema>

export const DescribeScheduledAuditResponseSchema = z.object({
  frequency: z
    .intersection(
      AuditFrequencySchema,
      z
        .any()
        .meta({
          description:
            'How often the scheduled audit takes place, either one of <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        }),
    )
    .exactOptional(),
  dayOfMonth: z
    .intersection(
      DayOfMonthSchema,
      z
        .any()
        .meta({
          description:
            'The day of the month on which the scheduled audit takes place. This is will be <code>1</code> through <code>31</code> or <code>LAST</code>. If days <code>29</code>-<code>31</code> are specified, and the month does not have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        }),
    )
    .exactOptional(),
  dayOfWeek: z
    .intersection(
      DayOfWeekSchema,
      z
        .any()
        .meta({
          description:
            'The day of the week on which the scheduled audit takes place, either one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>.',
        }),
    )
    .exactOptional(),
  targetCheckNames: z
    .intersection(
      TargetAuditCheckNamesSchema,
      z
        .any()
        .meta({
          description:
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        }),
    )
    .exactOptional(),
  scheduledAuditName: z
    .intersection(
      ScheduledAuditNameSchema,
      z.any().meta({ description: 'The name of the scheduled audit.' }),
    )
    .exactOptional(),
  scheduledAuditArn: z
    .intersection(
      ScheduledAuditArnSchema,
      z.any().meta({ description: 'The ARN of the scheduled audit.' }),
    )
    .exactOptional(),
})

export type DescribeScheduledAuditResponse = z.infer<typeof DescribeScheduledAuditResponseSchema>

export const SecurityProfileDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)

export type SecurityProfileDescription = z.infer<typeof SecurityProfileDescriptionSchema>

export const BehaviorsSchema = z.array(BehaviorSchema).max(100)

export type Behaviors = z.infer<typeof BehaviorsSchema>

export const AlertTargetsSchema = z.record(z.string(), AlertTargetSchema)

export type AlertTargets = z.infer<typeof AlertTargetsSchema>

export const AdditionalMetricsToRetainListSchema = z.array(BehaviorMetricSchema)

export type AdditionalMetricsToRetainList = z.infer<typeof AdditionalMetricsToRetainListSchema>

export const AdditionalMetricsToRetainV2ListSchema = z.array(MetricToRetainSchema)

export type AdditionalMetricsToRetainV2List = z.infer<typeof AdditionalMetricsToRetainV2ListSchema>

export const DescribeSecurityProfileResponseSchema = z.object({
  securityProfileName: z
    .intersection(
      SecurityProfileNameSchema,
      z.any().meta({ description: 'The name of the security profile.' }),
    )
    .exactOptional(),
  securityProfileArn: z
    .intersection(
      SecurityProfileArnSchema,
      z.any().meta({ description: 'The ARN of the security profile.' }),
    )
    .exactOptional(),
  securityProfileDescription: z
    .intersection(
      SecurityProfileDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the security profile (associated with the security profile when it was created or updated).',
        }),
    )
    .exactOptional(),
  behaviors: z
    .intersection(
      BehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    )
    .exactOptional(),
  alertTargets: z
    .intersection(
      AlertTargetsSchema,
      z
        .any()
        .meta({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
    )
    .exactOptional(),
  additionalMetricsToRetain: z
    .intersection(
      AdditionalMetricsToRetainListSchema,
      z
        .any()
        .meta({
          description:
            "<p> <i>Please use <a>DescribeSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  additionalMetricsToRetainV2: z
    .intersection(
      AdditionalMetricsToRetainV2ListSchema,
      z
        .any()
        .meta({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here.",
        }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the security profile. A new version is generated whenever the security profile is updated.',
        }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the security profile was created.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the security profile was last modified.' }),
    )
    .exactOptional(),
})

export type DescribeSecurityProfileResponse = z.infer<typeof DescribeSecurityProfileResponseSchema>

export const StreamFilesSchema = z.array(StreamFileSchema).min(1).max(50)

export type StreamFiles = z.infer<typeof StreamFilesSchema>

export const StreamInfoSchema = z
  .object({
    streamId: z
      .intersection(StreamIdSchema, z.any().meta({ description: 'The stream ID.' }))
      .exactOptional(),
    streamArn: z
      .intersection(StreamArnSchema, z.any().meta({ description: 'The stream ARN.' }))
      .exactOptional(),
    streamVersion: z
      .intersection(StreamVersionSchema, z.any().meta({ description: 'The stream version.' }))
      .exactOptional(),
    description: z
      .intersection(
        StreamDescriptionSchema,
        z.any().meta({ description: 'The description of the stream.' }),
      )
      .exactOptional(),
    files: z
      .intersection(StreamFilesSchema, z.any().meta({ description: 'The files to stream.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the stream was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the stream was last updated.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'An IAM role IoT assumes to access your S3 files.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a stream.' })

export type StreamInfo = z.infer<typeof StreamInfoSchema>

export const DescribeStreamResponseSchema = z.object({
  streamInfo: z
    .intersection(StreamInfoSchema, z.any().meta({ description: 'Information about the stream.' }))
    .exactOptional(),
})

export type DescribeStreamResponse = z.infer<typeof DescribeStreamResponseSchema>

export const DescribeThingResponseSchema = z
  .object({
    defaultClientId: z
      .intersection(
        ClientIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The default MQTT client ID. For a typical device, the thing name is also used as the default MQTT client ID. Although we don’t require a mapping between a thing's registry name and its use of MQTT client IDs, certificates, or shadow state, we recommend that you choose a thing name and use it as the MQTT client ID for the registry and the Device Shadow service.</p> <p>This lets you better organize your IoT fleet without removing the flexibility of the underlying device certificate model or shadows.</p>",
          }),
      )
      .exactOptional(),
    thingName: z
      .intersection(ThingNameSchema, z.any().meta({ description: 'The name of the thing.' }))
      .exactOptional(),
    thingId: z
      .intersection(
        ThingIdSchema,
        z.any().meta({ description: 'The ID of the thing to describe.' }),
      )
      .exactOptional(),
    thingArn: z
      .intersection(
        ThingArnSchema,
        z.any().meta({ description: 'The ARN of the thing to describe.' }),
      )
      .exactOptional(),
    thingTypeName: z
      .intersection(ThingTypeNameSchema, z.any().meta({ description: 'The thing type name.' }))
      .exactOptional(),
    attributes: z
      .intersection(AttributesSchema, z.any().meta({ description: 'The thing attributes.' }))
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current version of the thing record in the registry.</p> <note> <p>To avoid unintentional changes to the information in the registry, you can pass the version information in the <code>expectedVersion</code> parameter of the <code>UpdateThing</code> and <code>DeleteThing</code> calls.</p> </note>',
          }),
      )
      .exactOptional(),
    billingGroupName: z
      .intersection(
        BillingGroupNameSchema,
        z.any().meta({ description: 'The name of the billing group the thing belongs to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the DescribeThing operation.' })

export type DescribeThingResponse = z.infer<typeof DescribeThingResponseSchema>

export const ThingGroupPropertiesSchema = z
  .object({
    thingGroupDescription: z
      .intersection(
        ThingGroupDescriptionSchema,
        z.any().meta({ description: 'The thing group description.' }),
      )
      .exactOptional(),
    attributePayload: z
      .intersection(
        AttributePayloadSchema,
        z.any().meta({ description: 'The thing group attributes in JSON format.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Thing group properties.' })

export type ThingGroupProperties = z.infer<typeof ThingGroupPropertiesSchema>

export const GroupNameAndArnSchema = z
  .object({
    groupName: z
      .intersection(ThingGroupNameSchema, z.any().meta({ description: 'The group name.' }))
      .exactOptional(),
    groupArn: z
      .intersection(ThingGroupArnSchema, z.any().meta({ description: 'The group ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The name and ARN of a group.' })

export type GroupNameAndArn = z.infer<typeof GroupNameAndArnSchema>

export const ThingGroupNameAndArnListSchema = z.array(GroupNameAndArnSchema)

export type ThingGroupNameAndArnList = z.infer<typeof ThingGroupNameAndArnListSchema>

export const ThingGroupMetadataSchema = z
  .object({
    parentGroupName: z
      .intersection(
        ThingGroupNameSchema,
        z.any().meta({ description: 'The parent thing group name.' }),
      )
      .exactOptional(),
    rootToParentThingGroups: z
      .intersection(
        ThingGroupNameAndArnListSchema,
        z.any().meta({ description: 'The root parent thing group.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The UNIX timestamp of when the thing group was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Thing group metadata.' })

export type ThingGroupMetadata = z.infer<typeof ThingGroupMetadataSchema>

export const DynamicGroupStatusSchema = z.enum(['ACTIVE', 'BUILDING', 'REBUILDING'])

export type DynamicGroupStatus = z.infer<typeof DynamicGroupStatusSchema>

export const DescribeThingGroupResponseSchema = z.object({
  thingGroupName: z
    .intersection(
      ThingGroupNameSchema,
      z.any().meta({ description: 'The name of the thing group.' }),
    )
    .exactOptional(),
  thingGroupId: z
    .intersection(ThingGroupIdSchema, z.any().meta({ description: 'The thing group ID.' }))
    .exactOptional(),
  thingGroupArn: z
    .intersection(ThingGroupArnSchema, z.any().meta({ description: 'The thing group ARN.' }))
    .exactOptional(),
  version: z
    .intersection(VersionSchema, z.any().meta({ description: 'The version of the thing group.' }))
    .exactOptional(),
  thingGroupProperties: z
    .intersection(
      ThingGroupPropertiesSchema,
      z.any().meta({ description: 'The thing group properties.' }),
    )
    .exactOptional(),
  thingGroupMetadata: z
    .intersection(ThingGroupMetadataSchema, z.any().meta({ description: 'Thing group metadata.' }))
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The dynamic thing group index name.' }),
    )
    .exactOptional(),
  queryString: z
    .intersection(
      QueryStringSchema,
      z.any().meta({ description: 'The dynamic thing group search query string.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(
      QueryVersionSchema,
      z.any().meta({ description: 'The dynamic thing group query version.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      DynamicGroupStatusSchema,
      z.any().meta({ description: 'The dynamic thing group status.' }),
    )
    .exactOptional(),
})

export type DescribeThingGroupResponse = z.infer<typeof DescribeThingGroupResponseSchema>

export const TaskIdSchema = z.string().max(40)

export type TaskId = z.infer<typeof TaskIdSchema>

export const RegistryS3BucketNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9._-]+/)
  .min(3)
  .max(256)

export type RegistryS3BucketName = z.infer<typeof RegistryS3BucketNameSchema>

export const RegistryS3KeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9!_.*'()-\/]+/)
  .min(1)
  .max(1024)

export type RegistryS3KeyName = z.infer<typeof RegistryS3KeyNameSchema>

export const StatusSchema = z.enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])

export type Status = z.infer<typeof StatusSchema>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const PercentageSchema = z.int().min(0).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const DescribeThingRegistrationTaskResponseSchema = z.object({
  taskId: z
    .intersection(TaskIdSchema, z.any().meta({ description: 'The task ID.' }))
    .exactOptional(),
  creationDate: z
    .intersection(CreationDateSchema, z.any().meta({ description: 'The task creation date.' }))
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      LastModifiedDateSchema,
      z.any().meta({ description: 'The date when the task was last modified.' }),
    )
    .exactOptional(),
  templateBody: z
    .intersection(TemplateBodySchema, z.any().meta({ description: "The task's template." }))
    .exactOptional(),
  inputFileBucket: z
    .intersection(
      RegistryS3BucketNameSchema,
      z.any().meta({ description: 'The S3 bucket that contains the input file.' }),
    )
    .exactOptional(),
  inputFileKey: z
    .intersection(RegistryS3KeyNameSchema, z.any().meta({ description: 'The input file key.' }))
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z.any().meta({ description: 'The role ARN that grants access to the input file bucket.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      StatusSchema,
      z.any().meta({ description: 'The status of the bulk thing provisioning task.' }),
    )
    .exactOptional(),
  message: z
    .intersection(ErrorMessageSchema, z.any().meta({ description: 'The message.' }))
    .exactOptional(),
  successCount: z
    .intersection(
      CountSchema,
      z.any().meta({ description: 'The number of things successfully provisioned.' }),
    )
    .exactOptional(),
  failureCount: z
    .intersection(
      CountSchema,
      z.any().meta({ description: 'The number of things that failed to be provisioned.' }),
    )
    .exactOptional(),
  percentageProgress: z
    .intersection(
      PercentageSchema,
      z
        .any()
        .meta({
          description: 'The progress of the bulk provisioning task expressed as a percentage.',
        }),
    )
    .exactOptional(),
})

export type DescribeThingRegistrationTaskResponse = z.infer<
  typeof DescribeThingRegistrationTaskResponseSchema
>

export const ThingTypePropertiesSchema = z
  .object({
    thingTypeDescription: z
      .intersection(
        ThingTypeDescriptionSchema,
        z.any().meta({ description: 'The description of the thing type.' }),
      )
      .exactOptional(),
    searchableAttributes: z
      .intersection(
        SearchableAttributesSchema,
        z.any().meta({ description: 'A list of searchable thing attribute names.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
  })

export type ThingTypeProperties = z.infer<typeof ThingTypePropertiesSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DeprecationDateSchema = z.iso.datetime({ offset: true })

export type DeprecationDate = z.infer<typeof DeprecationDateSchema>

export const ThingTypeMetadataSchema = z
  .object({
    deprecated: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether the thing type is deprecated. If <b>true</b>, no new things could be associated with this type.',
          }),
      )
      .exactOptional(),
    deprecationDate: z
      .intersection(
        DeprecationDateSchema,
        z.any().meta({ description: 'The date and time when the thing type was deprecated.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        CreationDateSchema,
        z.any().meta({ description: 'The date and time when the thing type was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
  })

export type ThingTypeMetadata = z.infer<typeof ThingTypeMetadataSchema>

export const DescribeThingTypeResponseSchema = z
  .object({
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z.any().meta({ description: 'The name of the thing type.' }),
      )
      .exactOptional(),
    thingTypeId: z
      .intersection(ThingTypeIdSchema, z.any().meta({ description: 'The thing type ID.' }))
      .exactOptional(),
    thingTypeArn: z
      .intersection(ThingTypeArnSchema, z.any().meta({ description: 'The thing type ARN.' }))
      .exactOptional(),
    thingTypeProperties: z
      .intersection(
        ThingTypePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The ThingTypeProperties contains information about the thing type including description, and a list of searchable thing attribute names.',
          }),
      )
      .exactOptional(),
    thingTypeMetadata: z
      .intersection(
        ThingTypeMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the DescribeThingType operation.' })

export type DescribeThingTypeResponse = z.infer<typeof DescribeThingTypeResponseSchema>

export const DetachSecurityProfileResponseSchema = z.object({})

export type DetachSecurityProfileResponse = z.infer<typeof DetachSecurityProfileResponseSchema>

export const DetachThingPrincipalResponseSchema = z
  .object({})
  .meta({ description: 'The output from the DetachThingPrincipal operation.' })

export type DetachThingPrincipalResponse = z.infer<typeof DetachThingPrincipalResponseSchema>

export const ModelStatusSchema = z.enum(['PENDING_BUILD', 'ACTIVE', 'EXPIRED'])

export type ModelStatus = z.infer<typeof ModelStatusSchema>

export const DataCollectionPercentageSchema = z.number().min(0).max(100)

export type DataCollectionPercentage = z.infer<typeof DataCollectionPercentageSchema>

export const BehaviorModelTrainingSummarySchema = z
  .object({
    securityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: ' The name of the security profile. ' }),
      )
      .exactOptional(),
    behaviorName: z
      .intersection(
        BehaviorNameSchema,
        z.any().meta({ description: ' The name of the behavior. ' }),
      )
      .exactOptional(),
    trainingDataCollectionStartDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date a training model started collecting data. ' }),
      )
      .exactOptional(),
    modelStatus: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: ' The status of the behavior model. ' }),
      )
      .exactOptional(),
    datapointsCollectionPercentage: z
      .intersection(
        DataCollectionPercentageSchema,
        z.any().meta({ description: ' The percentage of datapoints collected. ' }),
      )
      .exactOptional(),
    lastModelRefreshDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date the model was last refreshed. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The summary of an ML Detect behavior model. ' })

export type BehaviorModelTrainingSummary = z.infer<typeof BehaviorModelTrainingSummarySchema>

export const BehaviorModelTrainingSummariesSchema = z.array(BehaviorModelTrainingSummarySchema)

export type BehaviorModelTrainingSummaries = z.infer<typeof BehaviorModelTrainingSummariesSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetBehaviorModelTrainingSummariesResponseSchema = z.object({
  summaries: z
    .intersection(
      BehaviorModelTrainingSummariesSchema,
      z
        .any()
        .meta({
          description:
            ' A list of all ML Detect behaviors and their model status for a given Security Profile. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
    )
    .exactOptional(),
})

export type GetBehaviorModelTrainingSummariesResponse = z.infer<
  typeof GetBehaviorModelTrainingSummariesResponseSchema
>

export const BucketKeyValueSchema = z.string()

export type BucketKeyValue = z.infer<typeof BucketKeyValueSchema>

export const BucketSchema = z
  .object({
    keyValue: z
      .intersection(
        BucketKeyValueSchema,
        z.any().meta({ description: 'The value counted for the particular bucket.' }),
      )
      .exactOptional(),
    count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that have the value counted for the particular bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A count of documents that meets a specific aggregation criteria.' })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketsSchema = z.array(BucketSchema)

export type Buckets = z.infer<typeof BucketsSchema>

export const GetBucketsAggregationResponseSchema = z.object({
  totalCount: z
    .intersection(
      CountSchema,
      z
        .any()
        .meta({ description: 'The total number of things that fit the query string criteria.' }),
    )
    .exactOptional(),
  buckets: z
    .intersection(
      BucketsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The main part of the response with a list of buckets. Each bucket contains a <code>keyValue</code> and a <code>count</code>.</p> <p> <code>keyValue</code>: The aggregation field value counted for the particular bucket.</p> <p> <code>count</code>: The number of documents that have that value.</p>',
        }),
    )
    .exactOptional(),
})

export type GetBucketsAggregationResponse = z.infer<typeof GetBucketsAggregationResponseSchema>

export const MaxBucketsSchema = z.int().min(1).max(10000)

export type MaxBuckets = z.infer<typeof MaxBucketsSchema>

export const TermsAggregationSchema = z
  .object({
    maxBuckets: z
      .intersection(
        MaxBucketsSchema,
        z
          .any()
          .meta({ description: 'The number of buckets to return in the response. Default to 10.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
  })

export type TermsAggregation = z.infer<typeof TermsAggregationSchema>

export const GetCardinalityResponseSchema = z.object({
  cardinality: z
    .intersection(
      CountSchema,
      z.any().meta({ description: 'The approximate count of unique values that match the query.' }),
    )
    .exactOptional(),
})

export type GetCardinalityResponse = z.infer<typeof GetCardinalityResponseSchema>

export const EffectivePolicySchema = z
  .object({
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The policy name.' }))
      .exactOptional(),
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
    policyDocument: z
      .intersection(PolicyDocumentSchema, z.any().meta({ description: 'The IAM policy document.' }))
      .exactOptional(),
  })
  .meta({ description: 'The policy that has the effect on the authorization results.' })

export type EffectivePolicy = z.infer<typeof EffectivePolicySchema>

export const EffectivePoliciesSchema = z.array(EffectivePolicySchema)

export type EffectivePolicies = z.infer<typeof EffectivePoliciesSchema>

export const GetEffectivePoliciesResponseSchema = z.object({
  effectivePolicies: z
    .intersection(EffectivePoliciesSchema, z.any().meta({ description: 'The effective policies.' }))
    .exactOptional(),
})

export type GetEffectivePoliciesResponse = z.infer<typeof GetEffectivePoliciesResponseSchema>

export const ThingIndexingModeSchema = z.enum(['OFF', 'REGISTRY', 'REGISTRY_AND_SHADOW'])

export type ThingIndexingMode = z.infer<typeof ThingIndexingModeSchema>

export const ThingConnectivityIndexingModeSchema = z.enum(['OFF', 'STATUS'])

export type ThingConnectivityIndexingMode = z.infer<typeof ThingConnectivityIndexingModeSchema>

export const DeviceDefenderIndexingModeSchema = z.enum(['OFF', 'VIOLATIONS'])

export type DeviceDefenderIndexingMode = z.infer<typeof DeviceDefenderIndexingModeSchema>

export const NamedShadowIndexingModeSchema = z.enum(['OFF', 'ON'])

export type NamedShadowIndexingMode = z.infer<typeof NamedShadowIndexingModeSchema>

export const FieldNameSchema = z.string()

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldTypeSchema = z.enum(['Number', 'String', 'Boolean'])

export type FieldType = z.infer<typeof FieldTypeSchema>

export const FieldSchema = z
  .object({
    name: z
      .intersection(FieldNameSchema, z.any().meta({ description: 'The name of the field.' }))
      .exactOptional(),
    type: z
      .intersection(FieldTypeSchema, z.any().meta({ description: 'The data type of the field.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the name and data type at a field.' })

export type Field = z.infer<typeof FieldSchema>

export const FieldsSchema = z.array(FieldSchema)

export type Fields = z.infer<typeof FieldsSchema>

export const ShadowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(64)

export type ShadowName = z.infer<typeof ShadowNameSchema>

export const NamedShadowNamesFilterSchema = z.array(ShadowNameSchema)

export type NamedShadowNamesFilter = z.infer<typeof NamedShadowNamesFilterSchema>

export const IndexingFilterSchema = z
  .object({
    namedShadowNames: z
      .intersection(
        NamedShadowNamesFilterSchema,
        z
          .any()
          .meta({
            description:
              'The shadow names that you select to index. The default maximum number of shadow names for indexing is 10. To increase the limit, see <a href="https://docs.aws.amazon.com/general/latest/gr/iot_device_management.html#fleet-indexing-limits">Amazon Web Services IoT Device Management Quotas</a> in the <i>Amazon Web Services General Reference</i>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
  })

export type IndexingFilter = z.infer<typeof IndexingFilterSchema>

export const ThingIndexingConfigurationSchema = z
  .object({
    thingIndexingMode: z.intersection(
      ThingIndexingModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
        }),
    ),
    thingConnectivityIndexingMode: z
      .intersection(
        ThingConnectivityIndexingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    deviceDefenderIndexingMode: z
      .intersection(
        DeviceDefenderIndexingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
          }),
      )
      .exactOptional(),
    namedShadowIndexingMode: z
      .intersection(
        NamedShadowIndexingModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
          }),
      )
      .exactOptional(),
    managedFields: z
      .intersection(
        FieldsSchema,
        z
          .any()
          .meta({
            description:
              'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
          }),
      )
      .exactOptional(),
    customFields: z
      .intersection(
        FieldsSchema,
        z.any().meta({ description: 'Contains custom field names and their data type.' }),
      )
      .exactOptional(),
    filter: z
      .intersection(
        IndexingFilterSchema,
        z
          .any()
          .meta({
            description:
              'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
  })

export type ThingIndexingConfiguration = z.infer<typeof ThingIndexingConfigurationSchema>

export const ThingGroupIndexingModeSchema = z.enum(['OFF', 'ON'])

export type ThingGroupIndexingMode = z.infer<typeof ThingGroupIndexingModeSchema>

export const ThingGroupIndexingConfigurationSchema = z
  .object({
    thingGroupIndexingMode: z.intersection(
      ThingGroupIndexingModeSchema,
      z.any().meta({ description: 'Thing group indexing mode.' }),
    ),
    managedFields: z
      .intersection(
        FieldsSchema,
        z
          .any()
          .meta({
            description:
              'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    customFields: z
      .intersection(
        FieldsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Thing group indexing configuration.' })

export type ThingGroupIndexingConfiguration = z.infer<typeof ThingGroupIndexingConfigurationSchema>

export const GetIndexingConfigurationResponseSchema = z.object({
  thingIndexingConfiguration: z
    .intersection(
      ThingIndexingConfigurationSchema,
      z.any().meta({ description: 'Thing indexing configuration.' }),
    )
    .exactOptional(),
  thingGroupIndexingConfiguration: z
    .intersection(
      ThingGroupIndexingConfigurationSchema,
      z.any().meta({ description: 'The index configuration.' }),
    )
    .exactOptional(),
})

export type GetIndexingConfigurationResponse = z.infer<
  typeof GetIndexingConfigurationResponseSchema
>

export const GetJobDocumentResponseSchema = z.object({
  document: z
    .intersection(JobDocumentSchema, z.any().meta({ description: 'The job document content.' }))
    .exactOptional(),
})

export type GetJobDocumentResponse = z.infer<typeof GetJobDocumentResponseSchema>

export const GetLoggingOptionsResponseSchema = z
  .object({
    roleArn: z
      .intersection(
        AwsArnSchema,
        z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
      )
      .exactOptional(),
    logLevel: z
      .intersection(LogLevelSchema, z.any().meta({ description: 'The logging level.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetLoggingOptions operation.' })

export type GetLoggingOptionsResponse = z.infer<typeof GetLoggingOptionsResponseSchema>

export const OTAUpdateDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)

export type OTAUpdateDescription = z.infer<typeof OTAUpdateDescriptionSchema>

export const TargetsSchema = z.array(TargetSchema).min(1)

export type Targets = z.infer<typeof TargetsSchema>

export const ProtocolsSchema = z.array(ProtocolSchema).min(1).max(2)

export type Protocols = z.infer<typeof ProtocolsSchema>

export const AwsJobExecutionsRolloutConfigSchema = z
  .object({
    maximumPerMinute: z
      .intersection(
        MaximumPerMinuteSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of OTA update job executions started per minute.',
          }),
      )
      .exactOptional(),
    exponentialRate: z
      .intersection(
        AwsJobExponentialRolloutRateSchema,
        z
          .any()
          .meta({
            description:
              'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the rollout of OTA updates.' })

export type AwsJobExecutionsRolloutConfig = z.infer<typeof AwsJobExecutionsRolloutConfigSchema>

export const AwsJobPresignedUrlConfigSchema = z
  .object({
    expiresInSec: z
      .intersection(
        ExpiresInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
  })

export type AwsJobPresignedUrlConfig = z.infer<typeof AwsJobPresignedUrlConfigSchema>

export const OTAUpdateFilesSchema = z.array(OTAUpdateFileSchema).min(1)

export type OTAUpdateFiles = z.infer<typeof OTAUpdateFilesSchema>

export const CodeSchema = z.string()

export type Code = z.infer<typeof CodeSchema>

export const OTAUpdateErrorMessageSchema = z.string()

export type OTAUpdateErrorMessage = z.infer<typeof OTAUpdateErrorMessageSchema>

export const ErrorInfoSchema = z
  .object({
    code: z
      .intersection(CodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    message: z
      .intersection(
        OTAUpdateErrorMessageSchema,
        z.any().meta({ description: 'The error message.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Error information.' })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const AdditionalParameterMapSchema = z.record(z.string(), ValueSchema)

export type AdditionalParameterMap = z.infer<typeof AdditionalParameterMapSchema>

export const OTAUpdateInfoSchema = z
  .object({
    otaUpdateId: z
      .intersection(OTAUpdateIdSchema, z.any().meta({ description: 'The OTA update ID.' }))
      .exactOptional(),
    otaUpdateArn: z
      .intersection(OTAUpdateArnSchema, z.any().meta({ description: 'The OTA update ARN.' }))
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the OTA update was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the OTA update was last updated.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        OTAUpdateDescriptionSchema,
        z.any().meta({ description: 'A description of the OTA update.' }),
      )
      .exactOptional(),
    targets: z
      .intersection(TargetsSchema, z.any().meta({ description: 'The targets of the OTA update.' }))
      .exactOptional(),
    protocols: z
      .intersection(
        ProtocolsSchema,
        z
          .any()
          .meta({
            description:
              'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
          }),
      )
      .exactOptional(),
    awsJobExecutionsRolloutConfig: z
      .intersection(
        AwsJobExecutionsRolloutConfigSchema,
        z.any().meta({ description: 'Configuration for the rollout of OTA updates.' }),
      )
      .exactOptional(),
    awsJobPresignedUrlConfig: z
      .intersection(
        AwsJobPresignedUrlConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
          }),
      )
      .exactOptional(),
    targetSelection: z
      .intersection(
        TargetSelectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the OTA update (SNAPSHOT). If continuous, the OTA update may also be run on a thing when a change is detected in a target. For example, an OTA update will run on a thing when the thing is added to a target group, even after the OTA update was completed by all things originally in the group. ',
          }),
      )
      .exactOptional(),
    otaUpdateFiles: z
      .intersection(
        OTAUpdateFilesSchema,
        z.any().meta({ description: 'A list of files associated with the OTA update.' }),
      )
      .exactOptional(),
    otaUpdateStatus: z
      .intersection(
        OTAUpdateStatusSchema,
        z.any().meta({ description: 'The status of the OTA update.' }),
      )
      .exactOptional(),
    awsIotJobId: z
      .intersection(
        AwsIotJobIdSchema,
        z.any().meta({ description: 'The IoT job ID associated with the OTA update.' }),
      )
      .exactOptional(),
    awsIotJobArn: z
      .intersection(
        AwsIotJobArnSchema,
        z.any().meta({ description: 'The IoT job ARN associated with the OTA update.' }),
      )
      .exactOptional(),
    errorInfo: z
      .intersection(
        ErrorInfoSchema,
        z.any().meta({ description: 'Error information associated with the OTA update.' }),
      )
      .exactOptional(),
    additionalParameters: z
      .intersection(
        AdditionalParameterMapSchema,
        z.any().meta({ description: 'A collection of name/value pairs' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an OTA update.' })

export type OTAUpdateInfo = z.infer<typeof OTAUpdateInfoSchema>

export const GetOTAUpdateResponseSchema = z.object({
  otaUpdateInfo: z
    .intersection(OTAUpdateInfoSchema, z.any().meta({ description: 'The OTA update info.' }))
    .exactOptional(),
})

export type GetOTAUpdateResponse = z.infer<typeof GetOTAUpdateResponseSchema>

export const PercentSchema = z.number().min(0).max(100)

export type Percent = z.infer<typeof PercentSchema>

export const PercentValueSchema = z.number()

export type PercentValue = z.infer<typeof PercentValueSchema>

export const PercentPairSchema = z
  .object({
    percent: z
      .intersection(PercentSchema, z.any().meta({ description: 'The percentile.' }))
      .exactOptional(),
    value: z
      .intersection(
        PercentValueSchema,
        z.any().meta({ description: 'The value of the percentile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the percentile and percentile value.' })

export type PercentPair = z.infer<typeof PercentPairSchema>

export const PercentilesSchema = z.array(PercentPairSchema)

export type Percentiles = z.infer<typeof PercentilesSchema>

export const GetPercentilesResponseSchema = z.object({
  percentiles: z
    .intersection(
      PercentilesSchema,
      z.any().meta({ description: 'The percentile values of the aggregated fields.' }),
    )
    .exactOptional(),
})

export type GetPercentilesResponse = z.infer<typeof GetPercentilesResponseSchema>

export const GetPolicyResponseSchema = z
  .object({
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The policy name.' }))
      .exactOptional(),
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
    policyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'The JSON document that describes the policy.' }),
      )
      .exactOptional(),
    defaultVersionId: z
      .intersection(
        PolicyVersionIdSchema,
        z.any().meta({ description: 'The default policy version ID.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the policy was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the policy was last modified.' }),
      )
      .exactOptional(),
    generationId: z
      .intersection(
        GenerationIdSchema,
        z.any().meta({ description: 'The generation ID of the policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetPolicy operation.' })

export type GetPolicyResponse = z.infer<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = z
  .object({
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The policy name.' }))
      .exactOptional(),
    policyDocument: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'The JSON document that describes the policy.' }),
      )
      .exactOptional(),
    policyVersionId: z
      .intersection(PolicyVersionIdSchema, z.any().meta({ description: 'The policy version ID.' }))
      .exactOptional(),
    isDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z.any().meta({ description: 'Specifies whether the policy version is the default.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the policy was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the policy was last modified.' }),
      )
      .exactOptional(),
    generationId: z
      .intersection(
        GenerationIdSchema,
        z.any().meta({ description: 'The generation ID of the policy version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetPolicyVersion operation.' })

export type GetPolicyVersionResponse = z.infer<typeof GetPolicyVersionResponseSchema>

export const RegistrationCodeSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .length(64)

export type RegistrationCode = z.infer<typeof RegistrationCodeSchema>

export const GetRegistrationCodeResponseSchema = z
  .object({
    registrationCode: z
      .intersection(
        RegistrationCodeSchema,
        z.any().meta({ description: 'The CA certificate registration code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetRegistrationCode operation.' })

export type GetRegistrationCodeResponse = z.infer<typeof GetRegistrationCodeResponseSchema>

export const AverageSchema = z.number()

export type Average = z.infer<typeof AverageSchema>

export const SumSchema = z.number()

export type Sum = z.infer<typeof SumSchema>

export const MinimumSchema = z.number()

export type Minimum = z.infer<typeof MinimumSchema>

export const MaximumSchema = z.number()

export type Maximum = z.infer<typeof MaximumSchema>

export const SumOfSquaresSchema = z.number()

export type SumOfSquares = z.infer<typeof SumOfSquaresSchema>

export const VarianceSchema = z.number()

export type Variance = z.infer<typeof VarianceSchema>

export const StdDeviationSchema = z.number()

export type StdDeviation = z.infer<typeof StdDeviationSchema>

export const StatisticsSchema = z
  .object({
    count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description:
              'The count of things that match the query string criteria and contain a valid aggregation field value.',
          }),
      )
      .exactOptional(),
    average: z
      .intersection(
        AverageSchema,
        z.any().meta({ description: 'The average of the aggregated field values.' }),
      )
      .exactOptional(),
    sum: z
      .intersection(
        SumSchema,
        z.any().meta({ description: 'The sum of the aggregated field values.' }),
      )
      .exactOptional(),
    minimum: z
      .intersection(
        MinimumSchema,
        z.any().meta({ description: 'The minimum aggregated field value.' }),
      )
      .exactOptional(),
    maximum: z
      .intersection(
        MaximumSchema,
        z.any().meta({ description: 'The maximum aggregated field value.' }),
      )
      .exactOptional(),
    sumOfSquares: z
      .intersection(
        SumOfSquaresSchema,
        z.any().meta({ description: 'The sum of the squares of the aggregated field values.' }),
      )
      .exactOptional(),
    variance: z
      .intersection(
        VarianceSchema,
        z.any().meta({ description: 'The variance of the aggregated field values.' }),
      )
      .exactOptional(),
    stdDeviation: z
      .intersection(
        StdDeviationSchema,
        z.any().meta({ description: 'The standard deviation of the aggregated field values.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
  })

export type Statistics = z.infer<typeof StatisticsSchema>

export const GetStatisticsResponseSchema = z.object({
  statistics: z
    .intersection(
      StatisticsSchema,
      z
        .any()
        .meta({
          description:
            'The statistics returned by the Fleet Indexing service based on the query and aggregation field.',
        }),
    )
    .exactOptional(),
})

export type GetStatisticsResponse = z.infer<typeof GetStatisticsResponseSchema>

export const RuleArnSchema = z.string()

export type RuleArn = z.infer<typeof RuleArnSchema>

export const RuleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .min(1)
  .max(128)

export type RuleName = z.infer<typeof RuleNameSchema>

export const TopicRuleSchema = z
  .object({
    ruleName: z
      .intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' }))
      .exactOptional(),
    sql: z
      .intersection(
        SQLSchema,
        z
          .any()
          .meta({
            description:
              'The SQL statement used to query the topic. When using a SQL query with multiple lines, be sure to escape the newline characters.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the rule.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtDateSchema,
        z.any().meta({ description: 'The date and time the rule was created.' }),
      )
      .exactOptional(),
    actions: z
      .intersection(
        ActionListSchema,
        z.any().meta({ description: 'The actions associated with the rule.' }),
      )
      .exactOptional(),
    ruleDisabled: z
      .intersection(
        IsDisabledSchema,
        z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
      )
      .exactOptional(),
    awsIotSqlVersion: z
      .intersection(
        AwsIotSqlVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the SQL rules engine to use when evaluating the rule.',
          }),
      )
      .exactOptional(),
    errorAction: z
      .intersection(
        ActionSchema,
        z.any().meta({ description: 'The action to perform when an error occurs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a rule.' })

export type TopicRule = z.infer<typeof TopicRuleSchema>

export const GetTopicRuleResponseSchema = z
  .object({
    ruleArn: z
      .intersection(RuleArnSchema, z.any().meta({ description: 'The rule ARN.' }))
      .exactOptional(),
    rule: z
      .intersection(TopicRuleSchema, z.any().meta({ description: 'The rule.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output from the GetTopicRule operation.' })

export type GetTopicRuleResponse = z.infer<typeof GetTopicRuleResponseSchema>

export const GetTopicRuleDestinationResponseSchema = z.object({
  topicRuleDestination: z
    .intersection(
      TopicRuleDestinationSchema,
      z.any().meta({ description: 'The topic rule destination.' }),
    )
    .exactOptional(),
})

export type GetTopicRuleDestinationResponse = z.infer<typeof GetTopicRuleDestinationResponseSchema>

export const DisableAllLogsSchema = z.boolean()

export type DisableAllLogs = z.infer<typeof DisableAllLogsSchema>

export const GetV2LoggingOptionsResponseSchema = z.object({
  roleArn: z
    .intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The IAM role ARN IoT uses to write to your CloudWatch logs.' }),
    )
    .exactOptional(),
  defaultLogLevel: z
    .intersection(LogLevelSchema, z.any().meta({ description: 'The default log level.' }))
    .exactOptional(),
  disableAllLogs: z
    .intersection(DisableAllLogsSchema, z.any().meta({ description: 'Disables all logs.' }))
    .exactOptional(),
})

export type GetV2LoggingOptionsResponse = z.infer<typeof GetV2LoggingOptionsResponseSchema>

export const NotConfiguredExceptionSchema = z.any()

export type NotConfiguredException = z.infer<typeof NotConfiguredExceptionSchema>

export const DeviceDefenderThingNameSchema = z.string().min(1).max(128)

export type DeviceDefenderThingName = z.infer<typeof DeviceDefenderThingNameSchema>

export const ViolationEventAdditionalInfoSchema = z
  .object({
    confidenceLevel: z
      .intersection(
        ConfidenceLevelSchema,
        z
          .any()
          .meta({
            description:
              ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The details of a violation event. ' })

export type ViolationEventAdditionalInfo = z.infer<typeof ViolationEventAdditionalInfoSchema>

export const VerificationStateSchema = z.enum([
  'FALSE_POSITIVE',
  'BENIGN_POSITIVE',
  'TRUE_POSITIVE',
  'UNKNOWN',
])

export type VerificationState = z.infer<typeof VerificationStateSchema>

export const VerificationStateDescriptionSchema = z
  .string()
  .regex(/[^\p{Cntrl}]*/u)
  .max(1000)

export type VerificationStateDescription = z.infer<typeof VerificationStateDescriptionSchema>

export const ActiveViolationSchema = z
  .object({
    violationId: z
      .intersection(
        ViolationIdSchema,
        z.any().meta({ description: 'The ID of the active violation.' }),
      )
      .exactOptional(),
    thingName: z
      .intersection(
        DeviceDefenderThingNameSchema,
        z
          .any()
          .meta({ description: 'The name of the thing responsible for the active violation.' }),
      )
      .exactOptional(),
    securityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z.any().meta({ description: 'The security profile with the behavior is in violation.' }),
      )
      .exactOptional(),
    behavior: z
      .intersection(
        BehaviorSchema,
        z.any().meta({ description: 'The behavior that is being violated.' }),
      )
      .exactOptional(),
    lastViolationValue: z
      .intersection(
        MetricValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the metric (the measurement) that caused the most recent violation.',
          }),
      )
      .exactOptional(),
    violationEventAdditionalInfo: z
      .intersection(
        ViolationEventAdditionalInfoSchema,
        z.any().meta({ description: ' The details of a violation event. ' }),
      )
      .exactOptional(),
    verificationState: z
      .intersection(
        VerificationStateSchema,
        z.any().meta({ description: 'The verification state of the violation (detect alarm).' }),
      )
      .exactOptional(),
    verificationStateDescription: z
      .intersection(
        VerificationStateDescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the verification state of the violation.' }),
      )
      .exactOptional(),
    lastViolationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the most recent violation occurred.' }),
      )
      .exactOptional(),
    violationStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the violation started.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an active Device Defender security profile behavior violation.',
  })

export type ActiveViolation = z.infer<typeof ActiveViolationSchema>

export const ActiveViolationsSchema = z.array(ActiveViolationSchema)

export type ActiveViolations = z.infer<typeof ActiveViolationsSchema>

export const ListActiveViolationsResponseSchema = z.object({
  activeViolations: z
    .intersection(
      ActiveViolationsSchema,
      z.any().meta({ description: 'The list of active violations.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListActiveViolationsResponse = z.infer<typeof ListActiveViolationsResponseSchema>

export const PolicySchema = z
  .object({
    policyName: z
      .intersection(PolicyNameSchema, z.any().meta({ description: 'The policy name.' }))
      .exactOptional(),
    policyArn: z
      .intersection(PolicyArnSchema, z.any().meta({ description: 'The policy ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an IoT policy.' })

export type Policy = z.infer<typeof PolicySchema>

export const PoliciesSchema = z.array(PolicySchema)

export type Policies = z.infer<typeof PoliciesSchema>

export const MarkerSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/]+={0,2}/)
  .max(1024)

export type Marker = z.infer<typeof MarkerSchema>

export const ListAttachedPoliciesResponseSchema = z.object({
  policies: z
    .intersection(PoliciesSchema, z.any().meta({ description: 'The policies.' }))
    .exactOptional(),
  nextMarker: z
    .intersection(
      MarkerSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or ``null`` if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListAttachedPoliciesResponse = z.infer<typeof ListAttachedPoliciesResponseSchema>

export const AuditFindingsSchema = z.array(AuditFindingSchema)

export type AuditFindings = z.infer<typeof AuditFindingsSchema>

export const ListAuditFindingsResponseSchema = z.object({
  findings: z
    .intersection(
      AuditFindingsSchema,
      z.any().meta({ description: 'The findings (results) of the audit.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAuditFindingsResponse = z.infer<typeof ListAuditFindingsResponseSchema>

export const AuditMitigationActionsExecutionStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETED',
  'FAILED',
  'CANCELED',
  'SKIPPED',
  'PENDING',
])

export type AuditMitigationActionsExecutionStatus = z.infer<
  typeof AuditMitigationActionsExecutionStatusSchema
>

export const AuditMitigationActionExecutionMetadataSchema = z
  .object({
    taskId: z
      .intersection(
        MitigationActionsTaskIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier for the task that applies the mitigation action.',
          }),
      )
      .exactOptional(),
    findingId: z
      .intersection(
        FindingIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the findings to which the task and associated mitigation action are applied.',
          }),
      )
      .exactOptional(),
    actionName: z
      .intersection(
        MitigationActionNameSchema,
        z
          .any()
          .meta({
            description: 'The friendly name of the mitigation action being applied by the task.',
          }),
      )
      .exactOptional(),
    actionId: z
      .intersection(
        MitigationActionIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the mitigation action being applied by the task.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        AuditMitigationActionsExecutionStatusSchema,
        z.any().meta({ description: 'The current status of the task being executed.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the task was started.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the task was completed or canceled. Blank if the task is still running.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'If an error occurred, the code that indicates which type of error occurred.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'If an error occurred, a message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
  })

export type AuditMitigationActionExecutionMetadata = z.infer<
  typeof AuditMitigationActionExecutionMetadataSchema
>

export const AuditMitigationActionExecutionMetadataListSchema = z.array(
  AuditMitigationActionExecutionMetadataSchema,
)

export type AuditMitigationActionExecutionMetadataList = z.infer<
  typeof AuditMitigationActionExecutionMetadataListSchema
>

export const ListAuditMitigationActionsExecutionsResponseSchema = z.object({
  actionsExecutions: z
    .intersection(
      AuditMitigationActionExecutionMetadataListSchema,
      z
        .any()
        .meta({
          description:
            'A set of task execution results based on the input parameters. Details include the mitigation action applied, start time, and task status.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
})

export type ListAuditMitigationActionsExecutionsResponse = z.infer<
  typeof ListAuditMitigationActionsExecutionsResponseSchema
>

export const AuditMitigationActionsTaskMetadataSchema = z
  .object({
    taskId: z
      .intersection(
        MitigationActionsTaskIdSchema,
        z.any().meta({ description: 'The unique identifier for the task.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the audit mitigation actions task was started.',
          }),
      )
      .exactOptional(),
    taskStatus: z
      .intersection(
        AuditMitigationActionsTaskStatusSchema,
        z.any().meta({ description: 'The current state of the audit mitigation actions task.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
  })

export type AuditMitigationActionsTaskMetadata = z.infer<
  typeof AuditMitigationActionsTaskMetadataSchema
>

export const AuditMitigationActionsTaskMetadataListSchema = z.array(
  AuditMitigationActionsTaskMetadataSchema,
)

export type AuditMitigationActionsTaskMetadataList = z.infer<
  typeof AuditMitigationActionsTaskMetadataListSchema
>

export const ListAuditMitigationActionsTasksResponseSchema = z.object({
  tasks: z
    .intersection(
      AuditMitigationActionsTaskMetadataListSchema,
      z
        .any()
        .meta({
          description: 'The collection of audit mitigation tasks that matched the filter criteria.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
})

export type ListAuditMitigationActionsTasksResponse = z.infer<
  typeof ListAuditMitigationActionsTasksResponseSchema
>

export const AuditSuppressionSchema = z
  .object({
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
          }),
      )
      .exactOptional(),
    suppressIndefinitely: z
      .intersection(
        SuppressIndefinitelySchema,
        z
          .any()
          .meta({
            description: ' Indicates whether a suppression should exist indefinitely or not. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        AuditDescriptionSchema,
        z.any().meta({ description: ' The description of the audit suppression. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Filters out specific findings of a Device Defender audit. ' })

export type AuditSuppression = z.infer<typeof AuditSuppressionSchema>

export const AuditSuppressionListSchema = z.array(AuditSuppressionSchema)

export type AuditSuppressionList = z.infer<typeof AuditSuppressionListSchema>

export const ListAuditSuppressionsResponseSchema = z.object({
  suppressions: z
    .intersection(
      AuditSuppressionListSchema,
      z.any().meta({ description: ' List of audit suppressions. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
    )
    .exactOptional(),
})

export type ListAuditSuppressionsResponse = z.infer<typeof ListAuditSuppressionsResponseSchema>

export const AuditTaskMetadataSchema = z
  .object({
    taskId: z
      .intersection(AuditTaskIdSchema, z.any().meta({ description: 'The ID of this audit.' }))
      .exactOptional(),
    taskStatus: z
      .intersection(
        AuditTaskStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
          }),
      )
      .exactOptional(),
    taskType: z
      .intersection(
        AuditTaskTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The audits that were performed.' })

export type AuditTaskMetadata = z.infer<typeof AuditTaskMetadataSchema>

export const AuditTaskMetadataListSchema = z.array(AuditTaskMetadataSchema)

export type AuditTaskMetadataList = z.infer<typeof AuditTaskMetadataListSchema>

export const ListAuditTasksResponseSchema = z.object({
  tasks: z
    .intersection(
      AuditTaskMetadataListSchema,
      z
        .any()
        .meta({ description: 'The audits that were performed during the specified time period.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListAuditTasksResponse = z.infer<typeof ListAuditTasksResponseSchema>

export const AuthorizerSummarySchema = z
  .object({
    authorizerName: z
      .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
      .exactOptional(),
    authorizerArn: z
      .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The authorizer summary.' })

export type AuthorizerSummary = z.infer<typeof AuthorizerSummarySchema>

export const AuthorizersSchema = z.array(AuthorizerSummarySchema)

export type Authorizers = z.infer<typeof AuthorizersSchema>

export const ListAuthorizersResponseSchema = z.object({
  authorizers: z
    .intersection(AuthorizersSchema, z.any().meta({ description: 'The authorizers.' }))
    .exactOptional(),
  nextMarker: z
    .intersection(
      MarkerSchema,
      z.any().meta({ description: 'A marker used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListAuthorizersResponse = z.infer<typeof ListAuthorizersResponseSchema>

export const BillingGroupNameAndArnListSchema = z.array(GroupNameAndArnSchema)

export type BillingGroupNameAndArnList = z.infer<typeof BillingGroupNameAndArnListSchema>

export const ListBillingGroupsResponseSchema = z.object({
  billingGroups: z
    .intersection(
      BillingGroupNameAndArnListSchema,
      z.any().meta({ description: 'The list of billing groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListBillingGroupsResponse = z.infer<typeof ListBillingGroupsResponseSchema>

export const CACertificateSchema = z
  .object({
    certificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the CA certificate.' }),
      )
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The ID of the CA certificate.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CACertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the CA certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the CA certificate was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A CA certificate.' })

export type CACertificate = z.infer<typeof CACertificateSchema>

export const CACertificatesSchema = z.array(CACertificateSchema)

export type CACertificates = z.infer<typeof CACertificatesSchema>

export const ListCACertificatesResponseSchema = z
  .object({
    certificates: z
      .intersection(
        CACertificatesSchema,
        z
          .any()
          .meta({
            description: 'The CA certificates registered in your Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z.any().meta({ description: 'The current position within the list of CA certificates.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListCACertificates operation.' })

export type ListCACertificatesResponse = z.infer<typeof ListCACertificatesResponseSchema>

export const CertificateSchema = z
  .object({
    certificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the certificate.' }),
      )
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.)',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
          }),
      )
      .exactOptional(),
    certificateMode: z
      .intersection(
        CertificateModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren't required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p>",
          }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time the certificate was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a certificate.' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificatesSchema = z.array(CertificateSchema)

export type Certificates = z.infer<typeof CertificatesSchema>

export const ListCertificatesResponseSchema = z
  .object({
    certificates: z
      .intersection(
        CertificatesSchema,
        z.any().meta({ description: 'The descriptions of the certificates.' }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results, or null if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output of the ListCertificates operation.' })

export type ListCertificatesResponse = z.infer<typeof ListCertificatesResponseSchema>

export const ListCertificatesByCAResponseSchema = z
  .object({
    certificates: z
      .intersection(
        CertificatesSchema,
        z
          .any()
          .meta({ description: 'The device certificates signed by the specified CA certificate.' }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results, or null if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output of the ListCertificatesByCA operation.' })

export type ListCertificatesByCAResponse = z.infer<typeof ListCertificatesByCAResponseSchema>

export const MetricNamesSchema = z.array(MetricNameSchema)

export type MetricNames = z.infer<typeof MetricNamesSchema>

export const ListCustomMetricsResponseSchema = z.object({
  metricNames: z
    .intersection(
      MetricNamesSchema,
      z.any().meta({ description: ' The name of the custom metric. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
    )
    .exactOptional(),
})

export type ListCustomMetricsResponse = z.infer<typeof ListCustomMetricsResponseSchema>

export const DetectMitigationActionExecutionStatusSchema = z.enum([
  'IN_PROGRESS',
  'SUCCESSFUL',
  'FAILED',
  'SKIPPED',
])

export type DetectMitigationActionExecutionStatus = z.infer<
  typeof DetectMitigationActionExecutionStatusSchema
>

export const DetectMitigationActionExecutionErrorCodeSchema = z.string()

export type DetectMitigationActionExecutionErrorCode = z.infer<
  typeof DetectMitigationActionExecutionErrorCodeSchema
>

export const DetectMitigationActionExecutionSchema = z
  .object({
    taskId: z
      .intersection(
        MitigationActionsTaskIdSchema,
        z.any().meta({ description: ' The unique identifier of the task. ' }),
      )
      .exactOptional(),
    violationId: z
      .intersection(
        ViolationIdSchema,
        z.any().meta({ description: ' The unique identifier of the violation. ' }),
      )
      .exactOptional(),
    actionName: z
      .intersection(
        MitigationActionNameSchema,
        z
          .any()
          .meta({
            description: ' The friendly name that uniquely identifies the mitigation action. ',
          }),
      )
      .exactOptional(),
    thingName: z
      .intersection(
        DeviceDefenderThingNameSchema,
        z.any().meta({ description: ' The name of the thing. ' }),
      )
      .exactOptional(),
    executionStartDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date a mitigation action was started. ' }),
      )
      .exactOptional(),
    executionEndDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date a mitigation action ended. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DetectMitigationActionExecutionStatusSchema,
        z.any().meta({ description: ' The status of a mitigation action. ' }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        DetectMitigationActionExecutionErrorCodeSchema,
        z.any().meta({ description: ' The error code of a mitigation action. ' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: ' The message of a mitigation action. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes which mitigation actions should be executed. ' })

export type DetectMitigationActionExecution = z.infer<typeof DetectMitigationActionExecutionSchema>

export const DetectMitigationActionExecutionListSchema = z.array(
  DetectMitigationActionExecutionSchema,
)

export type DetectMitigationActionExecutionList = z.infer<
  typeof DetectMitigationActionExecutionListSchema
>

export const ListDetectMitigationActionsExecutionsResponseSchema = z.object({
  actionsExecutions: z
    .intersection(
      DetectMitigationActionExecutionListSchema,
      z.any().meta({ description: ' List of actions executions. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
    )
    .exactOptional(),
})

export type ListDetectMitigationActionsExecutionsResponse = z.infer<
  typeof ListDetectMitigationActionsExecutionsResponseSchema
>

export const DetectMitigationActionsTaskSummaryListSchema = z.array(
  DetectMitigationActionsTaskSummarySchema,
)

export type DetectMitigationActionsTaskSummaryList = z.infer<
  typeof DetectMitigationActionsTaskSummaryListSchema
>

export const ListDetectMitigationActionsTasksResponseSchema = z.object({
  tasks: z
    .intersection(
      DetectMitigationActionsTaskSummaryListSchema,
      z
        .any()
        .meta({
          description:
            ' The collection of ML Detect mitigation tasks that matched the filter criteria. ',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
    )
    .exactOptional(),
})

export type ListDetectMitigationActionsTasksResponse = z.infer<
  typeof ListDetectMitigationActionsTasksResponseSchema
>

export const DimensionNamesSchema = z.array(DimensionNameSchema)

export type DimensionNames = z.infer<typeof DimensionNamesSchema>

export const ListDimensionsResponseSchema = z.object({
  dimensionNames: z
    .intersection(
      DimensionNamesSchema,
      z
        .any()
        .meta({
          description:
            'A list of the names of the defined dimensions. Use <code>DescribeDimension</code> to get details for a dimension.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListDimensionsResponse = z.infer<typeof ListDimensionsResponseSchema>

export const DomainConfigurationSummarySchema = z
  .object({
    domainConfigurationName: z
      .intersection(
        ReservedDomainConfigurationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the domain configuration. This value must be unique to a region.',
          }),
      )
      .exactOptional(),
    domainConfigurationArn: z
      .intersection(
        DomainConfigurationArnSchema,
        z.any().meta({ description: 'The ARN of the domain configuration.' }),
      )
      .exactOptional(),
    serviceType: z
      .intersection(
        ServiceTypeSchema,
        z.any().meta({ description: 'The type of service delivered by the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
  })

export type DomainConfigurationSummary = z.infer<typeof DomainConfigurationSummarySchema>

export const DomainConfigurationsSchema = z.array(DomainConfigurationSummarySchema)

export type DomainConfigurations = z.infer<typeof DomainConfigurationsSchema>

export const ListDomainConfigurationsResponseSchema = z.object({
  domainConfigurations: z
    .intersection(
      DomainConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            "A list of objects that contain summary information about the user's domain configurations.",
        }),
    )
    .exactOptional(),
  nextMarker: z
    .intersection(
      MarkerSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type ListDomainConfigurationsResponse = z.infer<
  typeof ListDomainConfigurationsResponseSchema
>

export const FleetMetricNameAndArnSchema = z
  .object({
    metricName: z
      .intersection(FleetMetricNameSchema, z.any().meta({ description: 'The fleet metric name.' }))
      .exactOptional(),
    metricArn: z
      .intersection(FleetMetricArnSchema, z.any().meta({ description: 'The fleet metric ARN.' }))
      .exactOptional(),
  })
  .meta({ description: 'The name and ARN of a fleet metric.' })

export type FleetMetricNameAndArn = z.infer<typeof FleetMetricNameAndArnSchema>

export const FleetMetricNameAndArnListSchema = z.array(FleetMetricNameAndArnSchema)

export type FleetMetricNameAndArnList = z.infer<typeof FleetMetricNameAndArnListSchema>

export const ListFleetMetricsResponseSchema = z.object({
  fleetMetrics: z
    .intersection(
      FleetMetricNameAndArnListSchema,
      z.any().meta({ description: 'The list of fleet metrics objects.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. Will not be returned if the operation has returned all results.',
        }),
    )
    .exactOptional(),
})

export type ListFleetMetricsResponse = z.infer<typeof ListFleetMetricsResponseSchema>

export const IndexNamesListSchema = z.array(IndexNameSchema)

export type IndexNamesList = z.infer<typeof IndexNamesListSchema>

export const ListIndicesResponseSchema = z.object({
  indexNames: z
    .intersection(IndexNamesListSchema, z.any().meta({ description: 'The index names.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListIndicesResponse = z.infer<typeof ListIndicesResponseSchema>

export const RetryAttemptSchema = z.int()

export type RetryAttempt = z.infer<typeof RetryAttemptSchema>

export const JobExecutionSummarySchema = z
  .object({
    status: z
      .intersection(
        JobExecutionStatusSchema,
        z.any().meta({ description: 'The status of the job execution.' }),
      )
      .exactOptional(),
    queuedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job execution was queued.',
          }),
      )
      .exactOptional(),
    startedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job execution started.',
          }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The time, in seconds since the epoch, when the job execution was last updated.',
          }),
      )
      .exactOptional(),
    executionNumber: z
      .intersection(
        ExecutionNumberSchema,
        z
          .any()
          .meta({
            description:
              'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used later in commands which return or update job execution information.',
          }),
      )
      .exactOptional(),
    retryAttempt: z
      .intersection(
        RetryAttemptSchema,
        z
          .any()
          .meta({
            description:
              'The number that indicates how many retry attempts have been completed for this job on this device.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The job execution summary.' })

export type JobExecutionSummary = z.infer<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryForJobSchema = z
  .object({
    thingArn: z
      .intersection(
        ThingArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the thing on which the job execution is running.' }),
      )
      .exactOptional(),
    jobExecutionSummary: z
      .intersection(
        JobExecutionSummarySchema,
        z.any().meta({ description: 'Contains a subset of information about a job execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains a summary of information about job executions for a specific job.',
  })

export type JobExecutionSummaryForJob = z.infer<typeof JobExecutionSummaryForJobSchema>

export const JobExecutionSummaryForJobListSchema = z.array(JobExecutionSummaryForJobSchema)

export type JobExecutionSummaryForJobList = z.infer<typeof JobExecutionSummaryForJobListSchema>

export const ListJobExecutionsForJobResponseSchema = z.object({
  executionSummaries: z
    .intersection(
      JobExecutionSummaryForJobListSchema,
      z.any().meta({ description: 'A list of job execution summaries.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListJobExecutionsForJobResponse = z.infer<typeof ListJobExecutionsForJobResponseSchema>

export const JobExecutionSummaryForThingSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to this job when it was created.',
          }),
      )
      .exactOptional(),
    jobExecutionSummary: z
      .intersection(
        JobExecutionSummarySchema,
        z.any().meta({ description: 'Contains a subset of information about a job execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The job execution summary for a thing.' })

export type JobExecutionSummaryForThing = z.infer<typeof JobExecutionSummaryForThingSchema>

export const JobExecutionSummaryForThingListSchema = z.array(JobExecutionSummaryForThingSchema)

export type JobExecutionSummaryForThingList = z.infer<typeof JobExecutionSummaryForThingListSchema>

export const ListJobExecutionsForThingResponseSchema = z.object({
  executionSummaries: z
    .intersection(
      JobExecutionSummaryForThingListSchema,
      z.any().meta({ description: 'A list of job execution summaries.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListJobExecutionsForThingResponse = z.infer<
  typeof ListJobExecutionsForThingResponseSchema
>

export const JobTemplateSummarySchema = z
  .object({
    jobTemplateArn: z
      .intersection(
        JobTemplateArnSchema,
        z.any().meta({ description: 'The ARN of the job template.' }),
      )
      .exactOptional(),
    jobTemplateId: z
      .intersection(
        JobTemplateIdSchema,
        z.any().meta({ description: 'The unique identifier of the job template.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        JobDescriptionSchema,
        z.any().meta({ description: 'A description of the job template.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job template was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about the job template.' })

export type JobTemplateSummary = z.infer<typeof JobTemplateSummarySchema>

export const JobTemplateSummaryListSchema = z.array(JobTemplateSummarySchema)

export type JobTemplateSummaryList = z.infer<typeof JobTemplateSummaryListSchema>

export const ListJobTemplatesResponseSchema = z.object({
  jobTemplates: z
    .intersection(
      JobTemplateSummaryListSchema,
      z
        .any()
        .meta({
          description: 'A list of objects that contain information about the job templates.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListJobTemplatesResponse = z.infer<typeof ListJobTemplatesResponseSchema>

export const JobSummarySchema = z
  .object({
    jobArn: z
      .intersection(JobArnSchema, z.any().meta({ description: 'The job ARN.' }))
      .exactOptional(),
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier you assigned to this job when it was created.',
          }),
      )
      .exactOptional(),
    thingGroupId: z
      .intersection(ThingGroupIdSchema, z.any().meta({ description: 'The ID of the thing group.' }))
      .exactOptional(),
    targetSelection: z
      .intersection(
        TargetSelectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(JobStatusSchema, z.any().meta({ description: 'The job summary status.' }))
      .exactOptional(),
    createdAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The time, in seconds since the epoch, when the job was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The time, in seconds since the epoch, when the job was last updated.',
          }),
      )
      .exactOptional(),
    completedAt: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The time, in seconds since the epoch, when the job completed.' }),
      )
      .exactOptional(),
    isConcurrent: z
      .intersection(
        BooleanWrapperObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The job summary.' })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const JobSummaryListSchema = z.array(JobSummarySchema)

export type JobSummaryList = z.infer<typeof JobSummaryListSchema>

export const ListJobsResponseSchema = z.object({
  jobs: z
    .intersection(JobSummaryListSchema, z.any().meta({ description: 'A list of jobs.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const ManagedJobTemplateSummarySchema = z
  .object({
    templateArn: z
      .intersection(
        JobTemplateArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for a managed template.' }),
      )
      .exactOptional(),
    templateName: z
      .intersection(
        ManagedJobTemplateNameSchema,
        z.any().meta({ description: 'The unique Name for a managed template.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        JobDescriptionSchema,
        z.any().meta({ description: 'The description for a managed template.' }),
      )
      .exactOptional(),
    environments: z
      .intersection(
        EnvironmentsSchema,
        z
          .any()
          .meta({
            description: 'A list of environments that are supported with the managed job template.',
          }),
      )
      .exactOptional(),
    templateVersion: z
      .intersection(
        ManagedTemplateVersionSchema,
        z.any().meta({ description: 'The version for a managed template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that contains information about the managed template.' })

export type ManagedJobTemplateSummary = z.infer<typeof ManagedJobTemplateSummarySchema>

export const ManagedJobTemplatesSummaryListSchema = z.array(ManagedJobTemplateSummarySchema)

export type ManagedJobTemplatesSummaryList = z.infer<typeof ManagedJobTemplatesSummaryListSchema>

export const ListManagedJobTemplatesResponseSchema = z.object({
  managedJobTemplates: z
    .intersection(
      ManagedJobTemplatesSummaryListSchema,
      z.any().meta({ description: 'A list of managed job templates that are returned.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListManagedJobTemplatesResponse = z.infer<typeof ListManagedJobTemplatesResponseSchema>

export const MetricDatumSchema = z
  .object({
    timestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the metric value was reported.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value reported for the metric.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metric.' })

export type MetricDatum = z.infer<typeof MetricDatumSchema>

export const MetricDatumListSchema = z.array(MetricDatumSchema)

export type MetricDatumList = z.infer<typeof MetricDatumListSchema>

export const ListMetricValuesResponseSchema = z.object({
  metricDatumList: z
    .intersection(
      MetricDatumListSchema,
      z
        .any()
        .meta({
          description:
            'The data the thing reports for the metric during the specified time period.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListMetricValuesResponse = z.infer<typeof ListMetricValuesResponseSchema>

export const MitigationActionIdentifierSchema = z
  .object({
    actionName: z
      .intersection(
        MitigationActionNameSchema,
        z.any().meta({ description: 'The friendly name of the mitigation action.' }),
      )
      .exactOptional(),
    actionArn: z
      .intersection(
        MitigationActionArnSchema,
        z.any().meta({ description: 'The IAM role ARN used to apply this mitigation action.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when this mitigation action was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
  })

export type MitigationActionIdentifier = z.infer<typeof MitigationActionIdentifierSchema>

export const MitigationActionIdentifierListSchema = z.array(MitigationActionIdentifierSchema)

export type MitigationActionIdentifierList = z.infer<typeof MitigationActionIdentifierListSchema>

export const ListMitigationActionsResponseSchema = z.object({
  actionIdentifiers: z
    .intersection(
      MitigationActionIdentifierListSchema,
      z.any().meta({ description: 'A set of actions that matched the specified filter criteria.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
})

export type ListMitigationActionsResponse = z.infer<typeof ListMitigationActionsResponseSchema>

export const OTAUpdateSummarySchema = z
  .object({
    otaUpdateId: z
      .intersection(OTAUpdateIdSchema, z.any().meta({ description: 'The OTA update ID.' }))
      .exactOptional(),
    otaUpdateArn: z
      .intersection(OTAUpdateArnSchema, z.any().meta({ description: 'The OTA update ARN.' }))
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date when the OTA update was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An OTA update summary.' })

export type OTAUpdateSummary = z.infer<typeof OTAUpdateSummarySchema>

export const OTAUpdatesSummarySchema = z.array(OTAUpdateSummarySchema)

export type OTAUpdatesSummary = z.infer<typeof OTAUpdatesSummarySchema>

export const ListOTAUpdatesResponseSchema = z.object({
  otaUpdates: z
    .intersection(
      OTAUpdatesSummarySchema,
      z.any().meta({ description: 'A list of OTA update jobs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token to use to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListOTAUpdatesResponse = z.infer<typeof ListOTAUpdatesResponseSchema>

export const OutgoingCertificateSchema = z
  .object({
    certificateArn: z
      .intersection(CertificateArnSchema, z.any().meta({ description: 'The certificate ARN.' }))
      .exactOptional(),
    certificateId: z
      .intersection(CertificateIdSchema, z.any().meta({ description: 'The certificate ID.' }))
      .exactOptional(),
    transferredTo: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services account to which the transfer was made.' }),
      )
      .exactOptional(),
    transferDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date the transfer was initiated.' }),
      )
      .exactOptional(),
    transferMessage: z
      .intersection(MessageSchema, z.any().meta({ description: 'The transfer message.' }))
      .exactOptional(),
    creationDate: z
      .intersection(DateTypeSchema, z.any().meta({ description: 'The certificate creation date.' }))
      .exactOptional(),
  })
  .meta({ description: 'A certificate that has been transferred but not yet accepted.' })

export type OutgoingCertificate = z.infer<typeof OutgoingCertificateSchema>

export const OutgoingCertificatesSchema = z.array(OutgoingCertificateSchema)

export type OutgoingCertificates = z.infer<typeof OutgoingCertificatesSchema>

export const ListOutgoingCertificatesResponseSchema = z
  .object({
    outgoingCertificates: z
      .intersection(
        OutgoingCertificatesSchema,
        z
          .any()
          .meta({
            description: 'The certificates that are being transferred but not yet accepted.',
          }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z.any().meta({ description: 'The marker for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListOutgoingCertificates operation.' })

export type ListOutgoingCertificatesResponse = z.infer<
  typeof ListOutgoingCertificatesResponseSchema
>

export const ListPoliciesResponseSchema = z
  .object({
    policies: z
      .intersection(
        PoliciesSchema,
        z.any().meta({ description: 'The descriptions of the policies.' }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results, or null if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPolicies operation.' })

export type ListPoliciesResponse = z.infer<typeof ListPoliciesResponseSchema>

export const PrincipalArnSchema = z.string()

export type PrincipalArn = z.infer<typeof PrincipalArnSchema>

export const PrincipalsSchema = z.array(PrincipalArnSchema)

export type Principals = z.infer<typeof PrincipalsSchema>

export const ListPolicyPrincipalsResponseSchema = z
  .object({
    principals: z
      .intersection(
        PrincipalsSchema,
        z.any().meta({ description: 'The descriptions of the principals.' }),
      )
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results, or null if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPolicyPrincipals operation.' })

export type ListPolicyPrincipalsResponse = z.infer<typeof ListPolicyPrincipalsResponseSchema>

export const PolicyVersionSchema = z
  .object({
    versionId: z
      .intersection(PolicyVersionIdSchema, z.any().meta({ description: 'The policy version ID.' }))
      .exactOptional(),
    isDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z.any().meta({ description: 'Specifies whether the policy version is the default.' }),
      )
      .exactOptional(),
    createDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date and time the policy was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a policy version.' })

export type PolicyVersion = z.infer<typeof PolicyVersionSchema>

export const PolicyVersionsSchema = z.array(PolicyVersionSchema)

export type PolicyVersions = z.infer<typeof PolicyVersionsSchema>

export const ListPolicyVersionsResponseSchema = z
  .object({
    policyVersions: z
      .intersection(PolicyVersionsSchema, z.any().meta({ description: 'The policy versions.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPolicyVersions operation.' })

export type ListPolicyVersionsResponse = z.infer<typeof ListPolicyVersionsResponseSchema>

export const ListPrincipalPoliciesResponseSchema = z
  .object({
    policies: z
      .intersection(PoliciesSchema, z.any().meta({ description: 'The policies.' }))
      .exactOptional(),
    nextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'The marker for the next set of results, or null if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPrincipalPolicies operation.' })

export type ListPrincipalPoliciesResponse = z.infer<typeof ListPrincipalPoliciesResponseSchema>

export const ThingNameListSchema = z.array(ThingNameSchema)

export type ThingNameList = z.infer<typeof ThingNameListSchema>

export const ListPrincipalThingsResponseSchema = z
  .object({
    things: z
      .intersection(ThingNameListSchema, z.any().meta({ description: 'The things.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPrincipalThings operation.' })

export type ListPrincipalThingsResponse = z.infer<typeof ListPrincipalThingsResponseSchema>

export const ProvisioningTemplateVersionSummarySchema = z
  .object({
    versionId: z
      .intersection(
        TemplateVersionIdSchema,
        z.any().meta({ description: 'The ID of the fleet provisioning template version.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The date when the provisioning template version was created' }),
      )
      .exactOptional(),
    isDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z
          .any()
          .meta({
            description:
              'True if the provisioning template version is the default version, otherwise false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a fleet provision template version.' })

export type ProvisioningTemplateVersionSummary = z.infer<
  typeof ProvisioningTemplateVersionSummarySchema
>

export const ProvisioningTemplateVersionListingSchema = z.array(
  ProvisioningTemplateVersionSummarySchema,
)

export type ProvisioningTemplateVersionListing = z.infer<
  typeof ProvisioningTemplateVersionListingSchema
>

export const ListProvisioningTemplateVersionsResponseSchema = z.object({
  versions: z
    .intersection(
      ProvisioningTemplateVersionListingSchema,
      z.any().meta({ description: 'The list of provisioning template versions.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListProvisioningTemplateVersionsResponse = z.infer<
  typeof ListProvisioningTemplateVersionsResponseSchema
>

export const ProvisioningTemplateSummarySchema = z
  .object({
    templateArn: z
      .intersection(
        TemplateArnSchema,
        z.any().meta({ description: 'The ARN of the provisioning template.' }),
      )
      .exactOptional(),
    templateName: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'The name of the provisioning template.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        TemplateDescriptionSchema,
        z.any().meta({ description: 'The description of the provisioning template.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The date when the provisioning template summary was created.' }),
      )
      .exactOptional(),
    lastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({
            description: 'The date when the provisioning template summary was last modified.',
          }),
      )
      .exactOptional(),
    enabled: z
      .intersection(
        EnabledSchema,
        z
          .any()
          .meta({
            description: 'True if the fleet provision template is enabled, otherwise false.',
          }),
      )
      .exactOptional(),
    type: z
      .intersection(
        TemplateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a provisioning template.' })

export type ProvisioningTemplateSummary = z.infer<typeof ProvisioningTemplateSummarySchema>

export const ProvisioningTemplateListingSchema = z.array(ProvisioningTemplateSummarySchema)

export type ProvisioningTemplateListing = z.infer<typeof ProvisioningTemplateListingSchema>

export const ListProvisioningTemplatesResponseSchema = z.object({
  templates: z
    .intersection(
      ProvisioningTemplateListingSchema,
      z.any().meta({ description: 'A list of provisioning templates' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListProvisioningTemplatesResponse = z.infer<
  typeof ListProvisioningTemplatesResponseSchema
>

export const ListRelatedResourcesForAuditFindingResponseSchema = z.object({
  relatedResources: z
    .intersection(RelatedResourcesSchema, z.any().meta({ description: 'The related resources.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> for the first API call.',
        }),
    )
    .exactOptional(),
})

export type ListRelatedResourcesForAuditFindingResponse = z.infer<
  typeof ListRelatedResourcesForAuditFindingResponseSchema
>

export const RoleAliasesSchema = z.array(RoleAliasSchema)

export type RoleAliases = z.infer<typeof RoleAliasesSchema>

export const ListRoleAliasesResponseSchema = z.object({
  roleAliases: z
    .intersection(RoleAliasesSchema, z.any().meta({ description: 'The role aliases.' }))
    .exactOptional(),
  nextMarker: z
    .intersection(
      MarkerSchema,
      z.any().meta({ description: 'A marker used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListRoleAliasesResponse = z.infer<typeof ListRoleAliasesResponseSchema>

export const ScheduledAuditMetadataSchema = z
  .object({
    scheduledAuditName: z
      .intersection(
        ScheduledAuditNameSchema,
        z.any().meta({ description: 'The name of the scheduled audit.' }),
      )
      .exactOptional(),
    scheduledAuditArn: z
      .intersection(
        ScheduledAuditArnSchema,
        z.any().meta({ description: 'The ARN of the scheduled audit.' }),
      )
      .exactOptional(),
    frequency: z
      .intersection(
        AuditFrequencySchema,
        z.any().meta({ description: 'How often the scheduled audit occurs.' }),
      )
      .exactOptional(),
    dayOfMonth: z
      .intersection(
        DayOfMonthSchema,
        z
          .any()
          .meta({
            description:
              'The day of the month on which the scheduled audit is run (if the <code>frequency</code> is "MONTHLY"). If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
          }),
      )
      .exactOptional(),
    dayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z
          .any()
          .meta({
            description:
              'The day of the week on which the scheduled audit is run (if the <code>frequency</code> is "WEEKLY" or "BIWEEKLY").',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the scheduled audit.' })

export type ScheduledAuditMetadata = z.infer<typeof ScheduledAuditMetadataSchema>

export const ScheduledAuditMetadataListSchema = z.array(ScheduledAuditMetadataSchema)

export type ScheduledAuditMetadataList = z.infer<typeof ScheduledAuditMetadataListSchema>

export const ListScheduledAuditsResponseSchema = z.object({
  scheduledAudits: z
    .intersection(
      ScheduledAuditMetadataListSchema,
      z.any().meta({ description: 'The list of scheduled audits.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListScheduledAuditsResponse = z.infer<typeof ListScheduledAuditsResponseSchema>

export const SecurityProfileIdentifierSchema = z
  .object({
    name: z.intersection(
      SecurityProfileNameSchema,
      z.any().meta({ description: "The name you've given to the security profile." }),
    ),
    arn: z.intersection(
      SecurityProfileArnSchema,
      z.any().meta({ description: 'The ARN of the security profile.' }),
    ),
  })
  .meta({ description: 'Identifying information for a Device Defender security profile.' })

export type SecurityProfileIdentifier = z.infer<typeof SecurityProfileIdentifierSchema>

export const SecurityProfileIdentifiersSchema = z.array(SecurityProfileIdentifierSchema)

export type SecurityProfileIdentifiers = z.infer<typeof SecurityProfileIdentifiersSchema>

export const ListSecurityProfilesResponseSchema = z.object({
  securityProfileIdentifiers: z
    .intersection(
      SecurityProfileIdentifiersSchema,
      z.any().meta({ description: 'A list of security profile identifiers (names and ARNs).' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListSecurityProfilesResponse = z.infer<typeof ListSecurityProfilesResponseSchema>

export const SecurityProfileTargetArnSchema = z.string()

export type SecurityProfileTargetArn = z.infer<typeof SecurityProfileTargetArnSchema>

export const SecurityProfileTargetSchema = z
  .object({
    arn: z.intersection(
      SecurityProfileTargetArnSchema,
      z.any().meta({ description: 'The ARN of the security profile.' }),
    ),
  })
  .meta({
    description: 'A target to which an alert is sent when a security profile behavior is violated.',
  })

export type SecurityProfileTarget = z.infer<typeof SecurityProfileTargetSchema>

export const SecurityProfileTargetMappingSchema = z
  .object({
    securityProfileIdentifier: z
      .intersection(
        SecurityProfileIdentifierSchema,
        z.any().meta({ description: 'Information that identifies the security profile.' }),
      )
      .exactOptional(),
    target: z
      .intersection(
        SecurityProfileTargetSchema,
        z
          .any()
          .meta({
            description:
              'Information about the target (thing group) associated with the security profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a security profile and the target associated with it.' })

export type SecurityProfileTargetMapping = z.infer<typeof SecurityProfileTargetMappingSchema>

export const SecurityProfileTargetMappingsSchema = z.array(SecurityProfileTargetMappingSchema)

export type SecurityProfileTargetMappings = z.infer<typeof SecurityProfileTargetMappingsSchema>

export const ListSecurityProfilesForTargetResponseSchema = z.object({
  securityProfileTargetMappings: z
    .intersection(
      SecurityProfileTargetMappingsSchema,
      z.any().meta({ description: 'A list of security profiles and their associated targets.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListSecurityProfilesForTargetResponse = z.infer<
  typeof ListSecurityProfilesForTargetResponseSchema
>

export const StreamSummarySchema = z
  .object({
    streamId: z
      .intersection(StreamIdSchema, z.any().meta({ description: 'The stream ID.' }))
      .exactOptional(),
    streamArn: z
      .intersection(StreamArnSchema, z.any().meta({ description: 'The stream ARN.' }))
      .exactOptional(),
    streamVersion: z
      .intersection(StreamVersionSchema, z.any().meta({ description: 'The stream version.' }))
      .exactOptional(),
    description: z
      .intersection(
        StreamDescriptionSchema,
        z.any().meta({ description: 'A description of the stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a stream.' })

export type StreamSummary = z.infer<typeof StreamSummarySchema>

export const StreamsSummarySchema = z.array(StreamSummarySchema)

export type StreamsSummary = z.infer<typeof StreamsSummarySchema>

export const ListStreamsResponseSchema = z.object({
  streams: z
    .intersection(StreamsSummarySchema, z.any().meta({ description: 'A list of streams.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'A token used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListStreamsResponse = z.infer<typeof ListStreamsResponseSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of tags assigned to the resource.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PolicyTargetSchema = z.string()

export type PolicyTarget = z.infer<typeof PolicyTargetSchema>

export const PolicyTargetsSchema = z.array(PolicyTargetSchema)

export type PolicyTargets = z.infer<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = z.object({
  targets: z
    .intersection(PolicyTargetsSchema, z.any().meta({ description: 'The policy targets.' }))
    .exactOptional(),
  nextMarker: z
    .intersection(
      MarkerSchema,
      z.any().meta({ description: 'A marker used to get the next set of results.' }),
    )
    .exactOptional(),
})

export type ListTargetsForPolicyResponse = z.infer<typeof ListTargetsForPolicyResponseSchema>

export const SecurityProfileTargetsSchema = z.array(SecurityProfileTargetSchema)

export type SecurityProfileTargets = z.infer<typeof SecurityProfileTargetsSchema>

export const ListTargetsForSecurityProfileResponseSchema = z.object({
  securityProfileTargets: z
    .intersection(
      SecurityProfileTargetsSchema,
      z.any().meta({ description: 'The thing groups to which the security profile is attached.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListTargetsForSecurityProfileResponse = z.infer<
  typeof ListTargetsForSecurityProfileResponseSchema
>

export const ListThingGroupsResponseSchema = z.object({
  thingGroups: z
    .intersection(
      ThingGroupNameAndArnListSchema,
      z.any().meta({ description: 'The thing groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        }),
    )
    .exactOptional(),
})

export type ListThingGroupsResponse = z.infer<typeof ListThingGroupsResponseSchema>

export const ListThingGroupsForThingResponseSchema = z.object({
  thingGroups: z
    .intersection(
      ThingGroupNameAndArnListSchema,
      z.any().meta({ description: 'The thing groups.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListThingGroupsForThingResponse = z.infer<typeof ListThingGroupsForThingResponseSchema>

export const ListThingPrincipalsResponseSchema = z
  .object({
    principals: z
      .intersection(
        PrincipalsSchema,
        z.any().meta({ description: 'The principals associated with the thing.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListThingPrincipals operation.' })

export type ListThingPrincipalsResponse = z.infer<typeof ListThingPrincipalsResponseSchema>

export const S3FileUrlSchema = z.string().max(65535)

export type S3FileUrl = z.infer<typeof S3FileUrlSchema>

export const S3FileUrlListSchema = z.array(S3FileUrlSchema)

export type S3FileUrlList = z.infer<typeof S3FileUrlListSchema>

export const ReportTypeSchema = z.enum(['ERRORS', 'RESULTS'])

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ListThingRegistrationTaskReportsResponseSchema = z.object({
  resourceLinks: z
    .intersection(
      S3FileUrlListSchema,
      z.any().meta({ description: 'Links to the task resources.' }),
    )
    .exactOptional(),
  reportType: z
    .intersection(ReportTypeSchema, z.any().meta({ description: 'The type of task report.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListThingRegistrationTaskReportsResponse = z.infer<
  typeof ListThingRegistrationTaskReportsResponseSchema
>

export const TaskIdListSchema = z.array(TaskIdSchema)

export type TaskIdList = z.infer<typeof TaskIdListSchema>

export const ListThingRegistrationTasksResponseSchema = z.object({
  taskIds: z
    .intersection(
      TaskIdListSchema,
      z.any().meta({ description: 'A list of bulk thing provisioning task IDs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListThingRegistrationTasksResponse = z.infer<
  typeof ListThingRegistrationTasksResponseSchema
>

export const ThingTypeDefinitionSchema = z
  .object({
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z.any().meta({ description: 'The name of the thing type.' }),
      )
      .exactOptional(),
    thingTypeArn: z
      .intersection(ThingTypeArnSchema, z.any().meta({ description: 'The thing type ARN.' }))
      .exactOptional(),
    thingTypeProperties: z
      .intersection(
        ThingTypePropertiesSchema,
        z.any().meta({ description: 'The ThingTypeProperties for the thing type.' }),
      )
      .exactOptional(),
    thingTypeMetadata: z
      .intersection(
        ThingTypeMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The definition of the thing type, including thing type name and description.',
  })

export type ThingTypeDefinition = z.infer<typeof ThingTypeDefinitionSchema>

export const ThingTypeListSchema = z.array(ThingTypeDefinitionSchema)

export type ThingTypeList = z.infer<typeof ThingTypeListSchema>

export const ListThingTypesResponseSchema = z
  .object({
    thingTypes: z
      .intersection(ThingTypeListSchema, z.any().meta({ description: 'The thing types.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results. Will not be returned if operation has returned all results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output for the ListThingTypes operation.' })

export type ListThingTypesResponse = z.infer<typeof ListThingTypesResponseSchema>

export const ThingAttributeSchema = z
  .object({
    thingName: z
      .intersection(ThingNameSchema, z.any().meta({ description: 'The name of the thing.' }))
      .exactOptional(),
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the thing type, if the thing has been associated with a type.',
          }),
      )
      .exactOptional(),
    thingArn: z
      .intersection(ThingArnSchema, z.any().meta({ description: 'The thing ARN.' }))
      .exactOptional(),
    attributes: z
      .intersection(
        AttributesSchema,
        z.any().meta({ description: 'A list of thing attributes which are name-value pairs.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the thing record in the registry.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
  })

export type ThingAttribute = z.infer<typeof ThingAttributeSchema>

export const ThingAttributeListSchema = z.array(ThingAttributeSchema)

export type ThingAttributeList = z.infer<typeof ThingAttributeListSchema>

export const ListThingsResponseSchema = z
  .object({
    things: z
      .intersection(ThingAttributeListSchema, z.any().meta({ description: 'The things.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListThings operation.' })

export type ListThingsResponse = z.infer<typeof ListThingsResponseSchema>

export const ListThingsInBillingGroupResponseSchema = z.object({
  things: z
    .intersection(
      ThingNameListSchema,
      z.any().meta({ description: 'A list of things in the billing group.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        }),
    )
    .exactOptional(),
})

export type ListThingsInBillingGroupResponse = z.infer<
  typeof ListThingsInBillingGroupResponseSchema
>

export const ListThingsInThingGroupResponseSchema = z.object({
  things: z
    .intersection(
      ThingNameListSchema,
      z.any().meta({ description: 'The things in the specified thing group.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListThingsInThingGroupResponse = z.infer<typeof ListThingsInThingGroupResponseSchema>

export const HttpUrlDestinationSummarySchema = z
  .object({
    confirmationUrl: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL used to confirm ownership of or access to the HTTP topic rule destination URL.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an HTTP URL destination.' })

export type HttpUrlDestinationSummary = z.infer<typeof HttpUrlDestinationSummarySchema>

export const VpcDestinationSummarySchema = z
  .object({
    subnetIds: z
      .intersection(
        SubnetIdListSchema,
        z.any().meta({ description: 'The subnet IDs of the VPC destination.' }),
      )
      .exactOptional(),
    securityGroups: z
      .intersection(
        SecurityGroupListSchema,
        z.any().meta({ description: 'The security groups of the VPC destination.' }),
      )
      .exactOptional(),
    vpcId: z
      .intersection(VpcIdSchema, z.any().meta({ description: 'The ID of the VPC.' }))
      .exactOptional(),
    roleArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of a virtual private cloud (VPC) destination.' })

export type VpcDestinationSummary = z.infer<typeof VpcDestinationSummarySchema>

export const TopicRuleDestinationSummarySchema = z
  .object({
    arn: z
      .intersection(AwsArnSchema, z.any().meta({ description: 'The topic rule destination ARN.' }))
      .exactOptional(),
    status: z
      .intersection(
        TopicRuleDestinationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtDateSchema,
        z
          .any()
          .meta({ description: 'The date and time when the topic rule destination was created.' }),
      )
      .exactOptional(),
    lastUpdatedAt: z
      .intersection(
        LastUpdatedAtDateSchema,
        z
          .any()
          .meta({
            description: 'The date and time when the topic rule destination was last updated.',
          }),
      )
      .exactOptional(),
    statusReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The reason the topic rule destination is in the current status.' }),
      )
      .exactOptional(),
    httpUrlSummary: z
      .intersection(
        HttpUrlDestinationSummarySchema,
        z.any().meta({ description: 'Information about the HTTP URL.' }),
      )
      .exactOptional(),
    vpcDestinationSummary: z
      .intersection(
        VpcDestinationSummarySchema,
        z
          .any()
          .meta({ description: 'Information about the virtual private cloud (VPC) connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the topic rule destination.' })

export type TopicRuleDestinationSummary = z.infer<typeof TopicRuleDestinationSummarySchema>

export const TopicRuleDestinationSummariesSchema = z.array(TopicRuleDestinationSummarySchema)

export type TopicRuleDestinationSummaries = z.infer<typeof TopicRuleDestinationSummariesSchema>

export const ListTopicRuleDestinationsResponseSchema = z.object({
  destinationSummaries: z
    .intersection(
      TopicRuleDestinationSummariesSchema,
      z.any().meta({ description: 'Information about a topic rule destination.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListTopicRuleDestinationsResponse = z.infer<
  typeof ListTopicRuleDestinationsResponseSchema
>

export const TopicRuleListItemSchema = z
  .object({
    ruleArn: z
      .intersection(RuleArnSchema, z.any().meta({ description: 'The rule ARN.' }))
      .exactOptional(),
    ruleName: z
      .intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' }))
      .exactOptional(),
    topicPattern: z
      .intersection(
        TopicPatternSchema,
        z.any().meta({ description: 'The pattern for the topic names that apply.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        CreatedAtDateSchema,
        z.any().meta({ description: 'The date and time the rule was created.' }),
      )
      .exactOptional(),
    ruleDisabled: z
      .intersection(
        IsDisabledSchema,
        z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a rule.' })

export type TopicRuleListItem = z.infer<typeof TopicRuleListItemSchema>

export const TopicRuleListSchema = z.array(TopicRuleListItemSchema)

export type TopicRuleList = z.infer<typeof TopicRuleListSchema>

export const ListTopicRulesResponseSchema = z
  .object({
    rules: z
      .intersection(TopicRuleListSchema, z.any().meta({ description: 'The rules.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListTopicRules operation.' })

export type ListTopicRulesResponse = z.infer<typeof ListTopicRulesResponseSchema>

export const LogTargetTypeSchema = z.enum([
  'DEFAULT',
  'THING_GROUP',
  'CLIENT_ID',
  'SOURCE_IP',
  'PRINCIPAL_ID',
])

export type LogTargetType = z.infer<typeof LogTargetTypeSchema>

export const LogTargetNameSchema = z.string()

export type LogTargetName = z.infer<typeof LogTargetNameSchema>

export const LogTargetSchema = z
  .object({
    targetType: z.intersection(
      LogTargetTypeSchema,
      z.any().meta({ description: 'The target type.' }),
    ),
    targetName: z
      .intersection(LogTargetNameSchema, z.any().meta({ description: 'The target name.' }))
      .exactOptional(),
  })
  .meta({ description: 'A log target.' })

export type LogTarget = z.infer<typeof LogTargetSchema>

export const LogTargetConfigurationSchema = z
  .object({
    logTarget: z
      .intersection(LogTargetSchema, z.any().meta({ description: 'A log target' }))
      .exactOptional(),
    logLevel: z
      .intersection(LogLevelSchema, z.any().meta({ description: 'The logging level.' }))
      .exactOptional(),
  })
  .meta({ description: 'The target configuration.' })

export type LogTargetConfiguration = z.infer<typeof LogTargetConfigurationSchema>

export const LogTargetConfigurationsSchema = z.array(LogTargetConfigurationSchema)

export type LogTargetConfigurations = z.infer<typeof LogTargetConfigurationsSchema>

export const ListV2LoggingLevelsResponseSchema = z.object({
  logTargetConfigurations: z
    .intersection(
      LogTargetConfigurationsSchema,
      z.any().meta({ description: 'The logging configuration for a target.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListV2LoggingLevelsResponse = z.infer<typeof ListV2LoggingLevelsResponseSchema>

export const ViolationEventTypeSchema = z.enum(['in-alarm', 'alarm-cleared', 'alarm-invalidated'])

export type ViolationEventType = z.infer<typeof ViolationEventTypeSchema>

export const ViolationEventSchema = z
  .object({
    violationId: z
      .intersection(
        ViolationIdSchema,
        z.any().meta({ description: 'The ID of the violation event.' }),
      )
      .exactOptional(),
    thingName: z
      .intersection(
        DeviceDefenderThingNameSchema,
        z.any().meta({ description: 'The name of the thing responsible for the violation event.' }),
      )
      .exactOptional(),
    securityProfileName: z
      .intersection(
        SecurityProfileNameSchema,
        z
          .any()
          .meta({ description: 'The name of the security profile whose behavior was violated.' }),
      )
      .exactOptional(),
    behavior: z
      .intersection(
        BehaviorSchema,
        z.any().meta({ description: 'The behavior that was violated.' }),
      )
      .exactOptional(),
    metricValue: z
      .intersection(
        MetricValueSchema,
        z.any().meta({ description: 'The value of the metric (the measurement).' }),
      )
      .exactOptional(),
    violationEventAdditionalInfo: z
      .intersection(
        ViolationEventAdditionalInfoSchema,
        z.any().meta({ description: ' The details of a violation event. ' }),
      )
      .exactOptional(),
    violationEventType: z
      .intersection(
        ViolationEventTypeSchema,
        z.any().meta({ description: 'The type of violation event.' }),
      )
      .exactOptional(),
    verificationState: z
      .intersection(
        VerificationStateSchema,
        z.any().meta({ description: 'The verification state of the violation (detect alarm).' }),
      )
      .exactOptional(),
    verificationStateDescription: z
      .intersection(
        VerificationStateDescriptionSchema,
        z
          .any()
          .meta({ description: 'The description of the verification state of the violation.' }),
      )
      .exactOptional(),
    violationEventTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the violation event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a Device Defender security profile behavior violation.' })

export type ViolationEvent = z.infer<typeof ViolationEventSchema>

export const ViolationEventsSchema = z.array(ViolationEventSchema)

export type ViolationEvents = z.infer<typeof ViolationEventsSchema>

export const ListViolationEventsResponseSchema = z.object({
  violationEvents: z
    .intersection(
      ViolationEventsSchema,
      z
        .any()
        .meta({
          description:
            'The security profile violation alerts issued for this account during the given time period, potentially filtered by security profile, behavior violated, or thing (device) violating.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListViolationEventsResponse = z.infer<typeof ListViolationEventsResponseSchema>

export const PutVerificationStateOnViolationResponseSchema = z.object({})

export type PutVerificationStateOnViolationResponse = z.infer<
  typeof PutVerificationStateOnViolationResponseSchema
>

export const RegisterCACertificateResponseSchema = z
  .object({
    certificateArn: z
      .intersection(CertificateArnSchema, z.any().meta({ description: 'The CA certificate ARN.' }))
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The CA certificate identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the RegisterCACertificateResponse operation.' })

export type RegisterCACertificateResponse = z.infer<typeof RegisterCACertificateResponseSchema>

export const RegistrationCodeValidationExceptionSchema = z.any()

export type RegistrationCodeValidationException = z.infer<
  typeof RegistrationCodeValidationExceptionSchema
>

export const RegisterCertificateResponseSchema = z
  .object({
    certificateArn: z
      .intersection(CertificateArnSchema, z.any().meta({ description: 'The certificate ARN.' }))
      .exactOptional(),
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The certificate identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the RegisterCertificate operation.' })

export type RegisterCertificateResponse = z.infer<typeof RegisterCertificateResponseSchema>

export const CertificateConflictExceptionSchema = z.any()

export type CertificateConflictException = z.infer<typeof CertificateConflictExceptionSchema>

export const RegisterCertificateWithoutCAResponseSchema = z.object({
  certificateArn: z
    .intersection(
      CertificateArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the registered certificate.' }),
    )
    .exactOptional(),
  certificateId: z
    .intersection(
      CertificateIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the registered certificate. (The last part of the certificate ARN contains the certificate ID.',
        }),
    )
    .exactOptional(),
})

export type RegisterCertificateWithoutCAResponse = z.infer<
  typeof RegisterCertificateWithoutCAResponseSchema
>

export const ResourceArnSchema = z.string()

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceArnsSchema = z.record(z.string(), ResourceArnSchema)

export type ResourceArns = z.infer<typeof ResourceArnsSchema>

export const RegisterThingResponseSchema = z.object({
  certificatePem: z
    .intersection(
      CertificatePemSchema,
      z.any().meta({ description: 'The certificate data, in PEM format.' }),
    )
    .exactOptional(),
  resourceArns: z
    .intersection(
      ResourceArnsSchema,
      z.any().meta({ description: 'ARNs for the generated resources.' }),
    )
    .exactOptional(),
})

export type RegisterThingResponse = z.infer<typeof RegisterThingResponseSchema>

export const ResourceRegistrationFailureExceptionSchema = z.any()

export type ResourceRegistrationFailureException = z.infer<
  typeof ResourceRegistrationFailureExceptionSchema
>

export const RemoveThingFromBillingGroupResponseSchema = z.object({})

export type RemoveThingFromBillingGroupResponse = z.infer<
  typeof RemoveThingFromBillingGroupResponseSchema
>

export const RemoveThingFromThingGroupResponseSchema = z.object({})

export type RemoveThingFromThingGroupResponse = z.infer<
  typeof RemoveThingFromThingGroupResponseSchema
>

export const ThingGroupNameListSchema = z.array(ThingGroupNameSchema)

export type ThingGroupNameList = z.infer<typeof ThingGroupNameListSchema>

export const JsonDocumentSchema = z.string()

export type JsonDocument = z.infer<typeof JsonDocumentSchema>

export const ConnectivityTimestampSchema = z.int()

export type ConnectivityTimestamp = z.infer<typeof ConnectivityTimestampSchema>

export const DisconnectReasonSchema = z.string()

export type DisconnectReason = z.infer<typeof DisconnectReasonSchema>

export const ThingConnectivitySchema = z
  .object({
    connected: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if the thing is connected to the Amazon Web Services IoT Core service; false if it is not connected.',
          }),
      )
      .exactOptional(),
    timestamp: z
      .intersection(
        ConnectivityTimestampSchema,
        z
          .any()
          .meta({
            description:
              'The epoch time (in milliseconds) when the thing last connected or disconnected. If the thing has been disconnected for approximately an hour, the time value might be missing.',
          }),
      )
      .exactOptional(),
    disconnectReason: z
      .intersection(
        DisconnectReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why the client is disconnected. If the thing has been disconnected for approximately an hour, the <code>disconnectReason</code> value might be missing.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The connectivity status of the thing.' })

export type ThingConnectivity = z.infer<typeof ThingConnectivitySchema>

export const ThingDocumentSchema = z
  .object({
    thingName: z
      .intersection(ThingNameSchema, z.any().meta({ description: 'The thing name.' }))
      .exactOptional(),
    thingId: z
      .intersection(ThingIdSchema, z.any().meta({ description: 'The thing ID.' }))
      .exactOptional(),
    thingTypeName: z
      .intersection(ThingTypeNameSchema, z.any().meta({ description: 'The thing type name.' }))
      .exactOptional(),
    thingGroupNames: z
      .intersection(ThingGroupNameListSchema, z.any().meta({ description: 'Thing group names.' }))
      .exactOptional(),
    attributes: z
      .intersection(AttributesSchema, z.any().meta({ description: 'The attributes.' }))
      .exactOptional(),
    shadow: z
      .intersection(
        JsonDocumentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unnamed shadow and named shadow.</p> <p>For more information about shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
          }),
      )
      .exactOptional(),
    deviceDefender: z
      .intersection(
        JsonDocumentSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains Device Defender data.</p> <p>For more information about Device Defender, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender.html">Device Defender</a>. </p>',
          }),
      )
      .exactOptional(),
    connectivity: z
      .intersection(
        ThingConnectivitySchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the thing is connected to the Amazon Web Services IoT Core service.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The thing search index document.' })

export type ThingDocument = z.infer<typeof ThingDocumentSchema>

export const ThingDocumentListSchema = z.array(ThingDocumentSchema)

export type ThingDocumentList = z.infer<typeof ThingDocumentListSchema>

export const ThingGroupDocumentSchema = z
  .object({
    thingGroupName: z
      .intersection(ThingGroupNameSchema, z.any().meta({ description: 'The thing group name.' }))
      .exactOptional(),
    thingGroupId: z
      .intersection(ThingGroupIdSchema, z.any().meta({ description: 'The thing group ID.' }))
      .exactOptional(),
    thingGroupDescription: z
      .intersection(
        ThingGroupDescriptionSchema,
        z.any().meta({ description: 'The thing group description.' }),
      )
      .exactOptional(),
    attributes: z
      .intersection(AttributesSchema, z.any().meta({ description: 'The thing group attributes.' }))
      .exactOptional(),
    parentGroupNames: z
      .intersection(ThingGroupNameListSchema, z.any().meta({ description: 'Parent group names.' }))
      .exactOptional(),
  })
  .meta({ description: 'The thing group search index document.' })

export type ThingGroupDocument = z.infer<typeof ThingGroupDocumentSchema>

export const ThingGroupDocumentListSchema = z.array(ThingGroupDocumentSchema)

export type ThingGroupDocumentList = z.infer<typeof ThingGroupDocumentListSchema>

export const SearchIndexResponseSchema = z.object({
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
  things: z
    .intersection(
      ThingDocumentListSchema,
      z.any().meta({ description: 'The things that match the search query.' }),
    )
    .exactOptional(),
  thingGroups: z
    .intersection(
      ThingGroupDocumentListSchema,
      z.any().meta({ description: 'The thing groups that match the search query.' }),
    )
    .exactOptional(),
})

export type SearchIndexResponse = z.infer<typeof SearchIndexResponseSchema>

export const SetDefaultAuthorizerResponseSchema = z.object({
  authorizerName: z
    .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
    .exactOptional(),
  authorizerArn: z
    .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
    .exactOptional(),
})

export type SetDefaultAuthorizerResponse = z.infer<typeof SetDefaultAuthorizerResponseSchema>

export const StartAuditMitigationActionsTaskResponseSchema = z.object({
  taskId: z
    .intersection(
      MitigationActionsTaskIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for the audit mitigation task. This matches the <code>taskId</code> that you specified in the request.',
        }),
    )
    .exactOptional(),
})

export type StartAuditMitigationActionsTaskResponse = z.infer<
  typeof StartAuditMitigationActionsTaskResponseSchema
>

export const TaskAlreadyExistsExceptionSchema = z.any()

export type TaskAlreadyExistsException = z.infer<typeof TaskAlreadyExistsExceptionSchema>

export const StartDetectMitigationActionsTaskResponseSchema = z.object({
  taskId: z
    .intersection(
      MitigationActionsTaskIdSchema,
      z.any().meta({ description: ' The unique identifier of the task. ' }),
    )
    .exactOptional(),
})

export type StartDetectMitigationActionsTaskResponse = z.infer<
  typeof StartDetectMitigationActionsTaskResponseSchema
>

export const StartOnDemandAuditTaskResponseSchema = z.object({
  taskId: z
    .intersection(
      AuditTaskIdSchema,
      z.any().meta({ description: 'The ID of the on-demand audit you started.' }),
    )
    .exactOptional(),
})

export type StartOnDemandAuditTaskResponse = z.infer<typeof StartOnDemandAuditTaskResponseSchema>

export const StartThingRegistrationTaskResponseSchema = z.object({
  taskId: z
    .intersection(
      TaskIdSchema,
      z.any().meta({ description: 'The bulk thing provisioning task ID.' }),
    )
    .exactOptional(),
})

export type StartThingRegistrationTaskResponse = z.infer<
  typeof StartThingRegistrationTaskResponseSchema
>

export const StopThingRegistrationTaskResponseSchema = z.object({})

export type StopThingRegistrationTaskResponse = z.infer<
  typeof StopThingRegistrationTaskResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const ActionTypeSchema = z.enum(['PUBLISH', 'SUBSCRIBE', 'RECEIVE', 'CONNECT'])

export type ActionType = z.infer<typeof ActionTypeSchema>

export const ResourceSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(2048)

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z.array(ResourceSchema)

export type Resources = z.infer<typeof ResourcesSchema>

export const AuthInfoSchema = z
  .object({
    actionType: z
      .intersection(
        ActionTypeSchema,
        z
          .any()
          .meta({ description: 'The type of action for which the principal is being authorized.' }),
      )
      .exactOptional(),
    resources: z.intersection(
      ResourcesSchema,
      z
        .any()
        .meta({
          description:
            'The resources for which the principal is being authorized to perform the specified action.',
        }),
    ),
  })
  .meta({ description: 'A collection of authorization information.' })

export type AuthInfo = z.infer<typeof AuthInfoSchema>

export const AllowedSchema = z
  .object({
    policies: z
      .intersection(
        PoliciesSchema,
        z.any().meta({ description: 'A list of policies that allowed the authentication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information that allowed the authorization.' })

export type Allowed = z.infer<typeof AllowedSchema>

export const ImplicitDenySchema = z
  .object({
    policies: z
      .intersection(
        PoliciesSchema,
        z
          .any()
          .meta({
            description:
              "Policies that don't contain a matching allow or deny statement for the specified action on the specified resource. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
  })

export type ImplicitDeny = z.infer<typeof ImplicitDenySchema>

export const ExplicitDenySchema = z
  .object({
    policies: z
      .intersection(
        PoliciesSchema,
        z.any().meta({ description: 'The policies that denied the authorization.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information that explicitly denies authorization.' })

export type ExplicitDeny = z.infer<typeof ExplicitDenySchema>

export const DeniedSchema = z
  .object({
    implicitDeny: z
      .intersection(
        ImplicitDenySchema,
        z
          .any()
          .meta({
            description:
              "Information that implicitly denies the authorization. When a policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
          }),
      )
      .exactOptional(),
    explicitDeny: z
      .intersection(
        ExplicitDenySchema,
        z.any().meta({ description: 'Information that explicitly denies the authorization. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information that denied the authorization.' })

export type Denied = z.infer<typeof DeniedSchema>

export const AuthDecisionSchema = z.enum(['ALLOWED', 'EXPLICIT_DENY', 'IMPLICIT_DENY'])

export type AuthDecision = z.infer<typeof AuthDecisionSchema>

export const MissingContextValueSchema = z.string()

export type MissingContextValue = z.infer<typeof MissingContextValueSchema>

export const MissingContextValuesSchema = z.array(MissingContextValueSchema)

export type MissingContextValues = z.infer<typeof MissingContextValuesSchema>

export const AuthResultSchema = z
  .object({
    authInfo: z
      .intersection(AuthInfoSchema, z.any().meta({ description: 'Authorization information.' }))
      .exactOptional(),
    allowed: z
      .intersection(
        AllowedSchema,
        z
          .any()
          .meta({ description: 'The policies and statements that allowed the specified action.' }),
      )
      .exactOptional(),
    denied: z
      .intersection(
        DeniedSchema,
        z
          .any()
          .meta({ description: 'The policies and statements that denied the specified action.' }),
      )
      .exactOptional(),
    authDecision: z
      .intersection(
        AuthDecisionSchema,
        z
          .any()
          .meta({
            description:
              'The final authorization decision of this scenario. Multiple statements are taken into account when determining the authorization decision. An explicit deny statement can override multiple allow statements.',
          }),
      )
      .exactOptional(),
    missingContextValues: z
      .intersection(
        MissingContextValuesSchema,
        z
          .any()
          .meta({
            description: 'Contains any missing context values found while evaluating policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authorizer result.' })

export type AuthResult = z.infer<typeof AuthResultSchema>

export const AuthResultsSchema = z.array(AuthResultSchema)

export type AuthResults = z.infer<typeof AuthResultsSchema>

export const TestAuthorizationResponseSchema = z.object({
  authResults: z
    .intersection(AuthResultsSchema, z.any().meta({ description: 'The authentication results.' }))
    .exactOptional(),
})

export type TestAuthorizationResponse = z.infer<typeof TestAuthorizationResponseSchema>

export const IsAuthenticatedSchema = z.boolean()

export type IsAuthenticated = z.infer<typeof IsAuthenticatedSchema>

export const PrincipalIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(128)

export type PrincipalId = z.infer<typeof PrincipalIdSchema>

export const PolicyDocumentsSchema = z.array(PolicyDocumentSchema)

export type PolicyDocuments = z.infer<typeof PolicyDocumentsSchema>

export const SecondsSchema = z.int()

export type Seconds = z.infer<typeof SecondsSchema>

export const TestInvokeAuthorizerResponseSchema = z.object({
  isAuthenticated: z
    .intersection(
      IsAuthenticatedSchema,
      z.any().meta({ description: 'True if the token is authenticated, otherwise false.' }),
    )
    .exactOptional(),
  principalId: z
    .intersection(PrincipalIdSchema, z.any().meta({ description: 'The principal ID.' }))
    .exactOptional(),
  policyDocuments: z
    .intersection(PolicyDocumentsSchema, z.any().meta({ description: 'IAM policy documents.' }))
    .exactOptional(),
  refreshAfterInSeconds: z
    .intersection(
      SecondsSchema,
      z
        .any()
        .meta({
          description: 'The number of seconds after which the temporary credentials are refreshed.',
        }),
    )
    .exactOptional(),
  disconnectAfterInSeconds: z
    .intersection(
      SecondsSchema,
      z
        .any()
        .meta({ description: 'The number of seconds after which the connection is terminated.' }),
    )
    .exactOptional(),
})

export type TestInvokeAuthorizerResponse = z.infer<typeof TestInvokeAuthorizerResponseSchema>

export const HttpHeaderValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(8192)

export type HttpHeaderValue = z.infer<typeof HttpHeaderValueSchema>

export const HttpHeadersSchema = z.record(z.string(), HttpHeaderValueSchema)

export type HttpHeaders = z.infer<typeof HttpHeadersSchema>

export const HttpQueryStringSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4096)

export type HttpQueryString = z.infer<typeof HttpQueryStringSchema>

export const MqttUsernameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65535)

export type MqttUsername = z.infer<typeof MqttUsernameSchema>

export const MqttPasswordSchema = z.string().min(1).max(65535)

export type MqttPassword = z.infer<typeof MqttPasswordSchema>

export const MqttClientIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65535)

export type MqttClientId = z.infer<typeof MqttClientIdSchema>

export const ServerNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(253)

export type ServerName = z.infer<typeof ServerNameSchema>

export const InvalidResponseExceptionSchema = z.any()

export type InvalidResponseException = z.infer<typeof InvalidResponseExceptionSchema>

export const TransferCertificateResponseSchema = z
  .object({
    transferredCertificateArn: z
      .intersection(
        CertificateArnSchema,
        z.any().meta({ description: 'The ARN of the certificate.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The output from the TransferCertificate operation.' })

export type TransferCertificateResponse = z.infer<typeof TransferCertificateResponseSchema>

export const TransferConflictExceptionSchema = z.any()

export type TransferConflictException = z.infer<typeof TransferConflictExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAccountAuditConfigurationResponseSchema = z.object({})

export type UpdateAccountAuditConfigurationResponse = z.infer<
  typeof UpdateAccountAuditConfigurationResponseSchema
>

export const UpdateAuditSuppressionResponseSchema = z.object({})

export type UpdateAuditSuppressionResponse = z.infer<typeof UpdateAuditSuppressionResponseSchema>

export const UpdateAuthorizerResponseSchema = z.object({
  authorizerName: z
    .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
    .exactOptional(),
  authorizerArn: z
    .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
    .exactOptional(),
})

export type UpdateAuthorizerResponse = z.infer<typeof UpdateAuthorizerResponseSchema>

export const UpdateBillingGroupResponseSchema = z.object({
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The latest version of the billing group.' }),
    )
    .exactOptional(),
})

export type UpdateBillingGroupResponse = z.infer<typeof UpdateBillingGroupResponseSchema>

export const UpdateCustomMetricResponseSchema = z.object({
  metricName: z
    .intersection(
      MetricNameSchema,
      z.any().meta({ description: ' The name of the custom metric. ' }),
    )
    .exactOptional(),
  metricArn: z
    .intersection(
      CustomMetricArnSchema,
      z.any().meta({ description: ' The Amazon Resource Number (ARN) of the custom metric. ' }),
    )
    .exactOptional(),
  metricType: z
    .intersection(
      CustomMetricTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        }),
    )
    .exactOptional(),
  displayName: z
    .intersection(
      CustomMetricDisplayNameSchema,
      z.any().meta({ description: ' A friendly name in the console for the custom metric ' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: ' The creation date of the custom metric in milliseconds since epoch. ',
        }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The time the custom metric was last modified in milliseconds since epoch. ',
        }),
    )
    .exactOptional(),
})

export type UpdateCustomMetricResponse = z.infer<typeof UpdateCustomMetricResponseSchema>

export const UpdateDimensionResponseSchema = z.object({
  name: z
    .intersection(
      DimensionNameSchema,
      z.any().meta({ description: 'A unique identifier for the dimension.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      DimensionArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN)of the created dimension.' }),
    )
    .exactOptional(),
  type: z
    .intersection(DimensionTypeSchema, z.any().meta({ description: 'The type of the dimension.' }))
    .exactOptional(),
  stringValues: z
    .intersection(
      DimensionStringValuesSchema,
      z
        .any()
        .meta({
          description:
            'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in milliseconds since epoch, when the dimension was initially created.',
        }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time, in milliseconds since epoch, when the dimension was most recently updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateDimensionResponse = z.infer<typeof UpdateDimensionResponseSchema>

export const UpdateDomainConfigurationResponseSchema = z.object({
  domainConfigurationName: z
    .intersection(
      ReservedDomainConfigurationNameSchema,
      z.any().meta({ description: 'The name of the domain configuration that was updated.' }),
    )
    .exactOptional(),
  domainConfigurationArn: z
    .intersection(
      DomainConfigurationArnSchema,
      z.any().meta({ description: 'The ARN of the domain configuration that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateDomainConfigurationResponse = z.infer<
  typeof UpdateDomainConfigurationResponseSchema
>

export const UpdateDynamicThingGroupResponseSchema = z.object({
  version: z
    .intersection(VersionSchema, z.any().meta({ description: 'The dynamic thing group version.' }))
    .exactOptional(),
})

export type UpdateDynamicThingGroupResponse = z.infer<typeof UpdateDynamicThingGroupResponseSchema>

export const UpdateEventConfigurationsResponseSchema = z.object({})

export type UpdateEventConfigurationsResponse = z.infer<
  typeof UpdateEventConfigurationsResponseSchema
>

export const UpdateIndexingConfigurationResponseSchema = z.object({})

export type UpdateIndexingConfigurationResponse = z.infer<
  typeof UpdateIndexingConfigurationResponseSchema
>

export const UpdateMitigationActionResponseSchema = z.object({
  actionArn: z
    .intersection(
      MitigationActionArnSchema,
      z.any().meta({ description: 'The ARN for the new mitigation action.' }),
    )
    .exactOptional(),
  actionId: z
    .intersection(
      MitigationActionIdSchema,
      z.any().meta({ description: 'A unique identifier for the mitigation action.' }),
    )
    .exactOptional(),
})

export type UpdateMitigationActionResponse = z.infer<typeof UpdateMitigationActionResponseSchema>

export const UpdateProvisioningTemplateResponseSchema = z.object({})

export type UpdateProvisioningTemplateResponse = z.infer<
  typeof UpdateProvisioningTemplateResponseSchema
>

export const UpdateRoleAliasResponseSchema = z.object({
  roleAlias: z
    .intersection(RoleAliasSchema, z.any().meta({ description: 'The role alias.' }))
    .exactOptional(),
  roleAliasArn: z
    .intersection(RoleAliasArnSchema, z.any().meta({ description: 'The role alias ARN.' }))
    .exactOptional(),
})

export type UpdateRoleAliasResponse = z.infer<typeof UpdateRoleAliasResponseSchema>

export const UpdateScheduledAuditResponseSchema = z.object({
  scheduledAuditArn: z
    .intersection(
      ScheduledAuditArnSchema,
      z.any().meta({ description: 'The ARN of the scheduled audit.' }),
    )
    .exactOptional(),
})

export type UpdateScheduledAuditResponse = z.infer<typeof UpdateScheduledAuditResponseSchema>

export const UpdateSecurityProfileResponseSchema = z.object({
  securityProfileName: z
    .intersection(
      SecurityProfileNameSchema,
      z.any().meta({ description: 'The name of the security profile that was updated.' }),
    )
    .exactOptional(),
  securityProfileArn: z
    .intersection(
      SecurityProfileArnSchema,
      z.any().meta({ description: 'The ARN of the security profile that was updated.' }),
    )
    .exactOptional(),
  securityProfileDescription: z
    .intersection(
      SecurityProfileDescriptionSchema,
      z.any().meta({ description: 'The description of the security profile.' }),
    )
    .exactOptional(),
  behaviors: z
    .intersection(
      BehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    )
    .exactOptional(),
  alertTargets: z
    .intersection(
      AlertTargetsSchema,
      z
        .any()
        .meta({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
    )
    .exactOptional(),
  additionalMetricsToRetain: z
    .intersection(
      AdditionalMetricsToRetainListSchema,
      z
        .any()
        .meta({
          description:
            "<p> <i>Please use <a>UpdateSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the security profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  additionalMetricsToRetainV2: z
    .intersection(
      AdditionalMetricsToRetainV2ListSchema,
      z
        .any()
        .meta({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
    )
    .exactOptional(),
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The updated version of the security profile.' }),
    )
    .exactOptional(),
  creationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the security profile was created.' }),
    )
    .exactOptional(),
  lastModifiedDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time the security profile was last modified.' }),
    )
    .exactOptional(),
})

export type UpdateSecurityProfileResponse = z.infer<typeof UpdateSecurityProfileResponseSchema>

export const UpdateStreamResponseSchema = z.object({
  streamId: z
    .intersection(StreamIdSchema, z.any().meta({ description: 'The stream ID.' }))
    .exactOptional(),
  streamArn: z
    .intersection(StreamArnSchema, z.any().meta({ description: 'The stream ARN.' }))
    .exactOptional(),
  description: z
    .intersection(
      StreamDescriptionSchema,
      z.any().meta({ description: 'A description of the stream.' }),
    )
    .exactOptional(),
  streamVersion: z
    .intersection(StreamVersionSchema, z.any().meta({ description: 'The stream version.' }))
    .exactOptional(),
})

export type UpdateStreamResponse = z.infer<typeof UpdateStreamResponseSchema>

export const UpdateThingResponseSchema = z
  .object({})
  .meta({ description: 'The output from the UpdateThing operation.' })

export type UpdateThingResponse = z.infer<typeof UpdateThingResponseSchema>

export const UpdateThingGroupResponseSchema = z.object({
  version: z
    .intersection(
      VersionSchema,
      z.any().meta({ description: 'The version of the updated thing group.' }),
    )
    .exactOptional(),
})

export type UpdateThingGroupResponse = z.infer<typeof UpdateThingGroupResponseSchema>

export const UpdateThingGroupsForThingResponseSchema = z.object({})

export type UpdateThingGroupsForThingResponse = z.infer<
  typeof UpdateThingGroupsForThingResponseSchema
>

export const UpdateTopicRuleDestinationResponseSchema = z.object({})

export type UpdateTopicRuleDestinationResponse = z.infer<
  typeof UpdateTopicRuleDestinationResponseSchema
>

export const ValidSchema = z.boolean()

export type Valid = z.infer<typeof ValidSchema>

export const ValidationErrorSchema = z
  .object({
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The description of an error found in the behaviors.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an error found in a behavior specification.' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = z.array(ValidationErrorSchema)

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const ValidateSecurityProfileBehaviorsResponseSchema = z.object({
  valid: z
    .intersection(ValidSchema, z.any().meta({ description: 'True if the behaviors were valid.' }))
    .exactOptional(),
  validationErrors: z
    .intersection(
      ValidationErrorsSchema,
      z.any().meta({ description: 'The list of any errors found in the behaviors.' }),
    )
    .exactOptional(),
})

export type ValidateSecurityProfileBehaviorsResponse = z.infer<
  typeof ValidateSecurityProfileBehaviorsResponseSchema
>

export const SetAsActiveSchema = z.boolean()

export type SetAsActive = z.infer<typeof SetAsActiveSchema>

export const AcceptCertificateTransferRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AcceptCertificateTransfer operation.' })

export type AcceptCertificateTransferRequest = z.infer<
  typeof AcceptCertificateTransferRequestSchema
>

export const AddThingToBillingGroupRequestSchema = z.object({
  billingGroupName: z
    .intersection(
      BillingGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
        }),
    )
    .exactOptional(),
  billingGroupArn: z
    .intersection(
      BillingGroupArnSchema,
      z.any().meta({ description: 'The ARN of the billing group.' }),
    )
    .exactOptional(),
  thingName: z
    .intersection(
      ThingNameSchema,
      z.any().meta({ description: 'The name of the thing to be added to the billing group.' }),
    )
    .exactOptional(),
  thingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to be added to the billing group.' }),
    )
    .exactOptional(),
})

export type AddThingToBillingGroupRequest = z.infer<typeof AddThingToBillingGroupRequestSchema>

export const OverrideDynamicGroupsSchema = z.boolean()

export type OverrideDynamicGroups = z.infer<typeof OverrideDynamicGroupsSchema>

export const AddThingToThingGroupRequestSchema = z.object({
  thingGroupName: z
    .intersection(
      ThingGroupNameSchema,
      z.any().meta({ description: 'The name of the group to which you are adding a thing.' }),
    )
    .exactOptional(),
  thingGroupArn: z
    .intersection(
      ThingGroupArnSchema,
      z.any().meta({ description: 'The ARN of the group to which you are adding a thing.' }),
    )
    .exactOptional(),
  thingName: z
    .intersection(
      ThingNameSchema,
      z.any().meta({ description: 'The name of the thing to add to a group.' }),
    )
    .exactOptional(),
  thingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to add to a group.' }),
    )
    .exactOptional(),
  overrideDynamicGroups: z
    .intersection(
      OverrideDynamicGroupsSchema,
      z
        .any()
        .meta({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        }),
    )
    .exactOptional(),
})

export type AddThingToThingGroupRequest = z.infer<typeof AddThingToThingGroupRequestSchema>

export const AlertTargetTypeSchema = z
  .literal('SNS')
  .meta({ description: 'The type of alert target: one of "SNS".' })

export type AlertTargetType = z.infer<typeof AlertTargetTypeSchema>

export const AllowAutoRegistrationSchema = z.boolean()

export type AllowAutoRegistration = z.infer<typeof AllowAutoRegistrationSchema>

export const AscendingOrderSchema = z.boolean()

export type AscendingOrder = z.infer<typeof AscendingOrderSchema>

export const AssociateTargetsWithJobRequestSchema = z.object({
  targets: z.intersection(
    JobTargetsSchema,
    z.any().meta({ description: 'A list of thing group ARNs that define the targets of the job.' }),
  ),
  comment: z
    .intersection(
      CommentSchema,
      z
        .any()
        .meta({
          description:
            'An optional comment string describing why the job was associated with the targets.',
        }),
    )
    .exactOptional(),
})

export type AssociateTargetsWithJobRequest = z.infer<typeof AssociateTargetsWithJobRequestSchema>

export const AttachPolicyRequestSchema = z.object({
  target: z.intersection(
    PolicyTargetSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      }),
  ),
})

export type AttachPolicyRequest = z.infer<typeof AttachPolicyRequestSchema>

export const PrincipalSchema = z.string()

export type Principal = z.infer<typeof PrincipalSchema>

export const AttachPrincipalPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AttachPrincipalPolicy operation.' })

export type AttachPrincipalPolicyRequest = z.infer<typeof AttachPrincipalPolicyRequestSchema>

export const AttachSecurityProfileRequestSchema = z.object({})

export type AttachSecurityProfileRequest = z.infer<typeof AttachSecurityProfileRequestSchema>

export const AttachThingPrincipalRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AttachThingPrincipal operation.' })

export type AttachThingPrincipalRequest = z.infer<typeof AttachThingPrincipalRequestSchema>

export const AttributeKeySchema = z.string()

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const AuditNotificationTypeSchema = z.literal('SNS')

export type AuditNotificationType = z.infer<typeof AuditNotificationTypeSchema>

export const AuthInfosSchema = z.array(AuthInfoSchema).min(1).max(10)

export type AuthInfos = z.infer<typeof AuthInfosSchema>

export const AwsJobAbortConfigSchema = z
  .object({
    abortCriteriaList: z.intersection(
      AwsJobAbortCriteriaListSchema,
      z
        .any()
        .meta({
          description: 'The list of criteria that determine when and how to abort the job.',
        }),
    ),
  })
  .meta({ description: 'The criteria that determine when and how a job abort takes place.' })

export type AwsJobAbortConfig = z.infer<typeof AwsJobAbortConfigSchema>

export const AwsJobTimeoutConfigSchema = z
  .object({
    inProgressTimeoutInMinutes: z
      .intersection(
        AwsJobTimeoutInProgressTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  })

export type AwsJobTimeoutConfig = z.infer<typeof AwsJobTimeoutConfigSchema>

export const BehaviorCriteriaTypeSchema = z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])

export type BehaviorCriteriaType = z.infer<typeof BehaviorCriteriaTypeSchema>

export const BucketsAggregationTypeSchema = z
  .object({
    termsAggregation: z
      .intersection(
        TermsAggregationSchema,
        z
          .any()
          .meta({
            description:
              'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The type of bucketed aggregation performed.' })

export type BucketsAggregationType = z.infer<typeof BucketsAggregationTypeSchema>

export const CancelAuditMitigationActionsTaskRequestSchema = z.object({})

export type CancelAuditMitigationActionsTaskRequest = z.infer<
  typeof CancelAuditMitigationActionsTaskRequestSchema
>

export const CancelAuditTaskRequestSchema = z.object({})

export type CancelAuditTaskRequest = z.infer<typeof CancelAuditTaskRequestSchema>

export const CancelCertificateTransferRequestSchema = z
  .object({})
  .meta({ description: 'The input for the CancelCertificateTransfer operation.' })

export type CancelCertificateTransferRequest = z.infer<
  typeof CancelCertificateTransferRequestSchema
>

export const CancelDetectMitigationActionsTaskRequestSchema = z.object({})

export type CancelDetectMitigationActionsTaskRequest = z.infer<
  typeof CancelDetectMitigationActionsTaskRequestSchema
>

export const ForceFlagSchema = z.boolean()

export type ForceFlag = z.infer<typeof ForceFlagSchema>

export const ExpectedVersionSchema = z.int()

export type ExpectedVersion = z.infer<typeof ExpectedVersionSchema>

export const CancelJobExecutionRequestSchema = z.object({
  expectedVersion: z
    .intersection(
      ExpectedVersionSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        }),
    )
    .exactOptional(),
  statusDetails: z
    .intersection(
      DetailsMapSchema,
      z
        .any()
        .meta({
          description:
            'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
        }),
    )
    .exactOptional(),
})

export type CancelJobExecutionRequest = z.infer<typeof CancelJobExecutionRequestSchema>

export const CancelJobRequestSchema = z.object({
  reasonCode: z
    .intersection(
      ReasonCodeSchema,
      z
        .any()
        .meta({
          description: '(Optional)A reason code string that explains why the job was canceled.',
        }),
    )
    .exactOptional(),
  comment: z
    .intersection(
      CommentSchema,
      z
        .any()
        .meta({ description: 'An optional comment string describing why the job was canceled.' }),
    )
    .exactOptional(),
})

export type CancelJobRequest = z.infer<typeof CancelJobRequestSchema>

export const CertificateSigningRequestSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4096)

export type CertificateSigningRequest = z.infer<typeof CertificateSigningRequestSchema>

export const ClearDefaultAuthorizerRequestSchema = z.object({})

export type ClearDefaultAuthorizerRequest = z.infer<typeof ClearDefaultAuthorizerRequestSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const ConfirmationTokenSchema = z.string().min(1).max(2048)

export type ConfirmationToken = z.infer<typeof ConfirmationTokenSchema>

export const ConfirmTopicRuleDestinationRequestSchema = z.object({})

export type ConfirmTopicRuleDestinationRequest = z.infer<
  typeof ConfirmTopicRuleDestinationRequestSchema
>

export const CreateAuditSuppressionRequestSchema = z.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  expirationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: ' The epoch timestamp in seconds at which this suppression expires. ',
        }),
    )
    .exactOptional(),
  suppressIndefinitely: z
    .intersection(
      SuppressIndefinitelySchema,
      z
        .any()
        .meta({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      AuditDescriptionSchema,
      z.any().meta({ description: ' The description of the audit suppression. ' }),
    )
    .exactOptional(),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
  ),
})

export type CreateAuditSuppressionRequest = z.infer<typeof CreateAuditSuppressionRequestSchema>

export const CreateAuthorizerRequestSchema = z.object({
  authorizerFunctionArn: z.intersection(
    AuthorizerFunctionArnSchema,
    z.any().meta({ description: "The ARN of the authorizer's Lambda function." }),
  ),
  tokenKeyName: z
    .intersection(
      TokenKeyNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the token key used to extract the token from the HTTP headers.',
        }),
    )
    .exactOptional(),
  tokenSigningPublicKeys: z
    .intersection(
      PublicKeyMapSchema,
      z
        .any()
        .meta({
          description:
            'The public keys used to verify the digital signature returned by your custom authentication service.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      AuthorizerStatusSchema,
      z.any().meta({ description: 'The status of the create authorizer request.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
    )
    .exactOptional(),
  signingDisabled: z
    .intersection(
      BooleanKeySchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether IoT validates the token signature in an authorization request.',
        }),
    )
    .exactOptional(),
  enableCachingForHttp: z
    .intersection(
      EnableCachingForHttpSchema,
      z
        .any()
        .meta({
          description:
            '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAuthorizerRequest = z.infer<typeof CreateAuthorizerRequestSchema>

export const CreateBillingGroupRequestSchema = z.object({
  billingGroupProperties: z
    .intersection(
      BillingGroupPropertiesSchema,
      z.any().meta({ description: 'The properties of the billing group.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the billing group.' }),
    )
    .exactOptional(),
})

export type CreateBillingGroupRequest = z.infer<typeof CreateBillingGroupRequestSchema>

export const CreateCertificateFromCsrRequestSchema = z
  .object({
    certificateSigningRequest: z.intersection(
      CertificateSigningRequestSchema,
      z.any().meta({ description: 'The certificate signing request (CSR).' }),
    ),
  })
  .meta({ description: 'The input for the CreateCertificateFromCsr operation.' })

export type CreateCertificateFromCsrRequest = z.infer<typeof CreateCertificateFromCsrRequestSchema>

export const CreateCustomMetricRequestSchema = z.object({
  displayName: z
    .intersection(
      CustomMetricDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
        }),
    )
    .exactOptional(),
  metricType: z.intersection(
    CustomMetricTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: ' Metadata that can be used to manage the custom metric. ' }),
    )
    .exactOptional(),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
  ),
})

export type CreateCustomMetricRequest = z.infer<typeof CreateCustomMetricRequestSchema>

export const CreateDimensionRequestSchema = z.object({
  type: z.intersection(
    DimensionTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      }),
  ),
  stringValues: z.intersection(
    DimensionStringValuesSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata that can be used to manage the dimension.' }),
    )
    .exactOptional(),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
  ),
})

export type CreateDimensionRequest = z.infer<typeof CreateDimensionRequestSchema>

export const ServerCertificateArnsSchema = z.array(AcmCertificateArnSchema).min(0).max(1)

export type ServerCertificateArns = z.infer<typeof ServerCertificateArnsSchema>

export const CreateDomainConfigurationRequestSchema = z.object({
  domainName: z
    .intersection(DomainNameSchema, z.any().meta({ description: 'The name of the domain.' }))
    .exactOptional(),
  serverCertificateArns: z
    .intersection(
      ServerCertificateArnsSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
        }),
    )
    .exactOptional(),
  validationCertificateArn: z
    .intersection(
      AcmCertificateArnSchema,
      z
        .any()
        .meta({
          description:
            'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
        }),
    )
    .exactOptional(),
  authorizerConfig: z
    .intersection(
      AuthorizerConfigSchema,
      z
        .any()
        .meta({ description: 'An object that specifies the authorization service for a domain.' }),
    )
    .exactOptional(),
  serviceType: z
    .intersection(
      ServiceTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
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
            '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateDomainConfigurationRequest = z.infer<
  typeof CreateDomainConfigurationRequestSchema
>

export const CreateDynamicThingGroupRequestSchema = z.object({
  thingGroupProperties: z
    .intersection(
      ThingGroupPropertiesSchema,
      z.any().meta({ description: 'The dynamic thing group properties.' }),
    )
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
      }),
  ),
  queryVersion: z
    .intersection(
      QueryVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'Metadata which can be used to manage the dynamic thing group.' }),
    )
    .exactOptional(),
})

export type CreateDynamicThingGroupRequest = z.infer<typeof CreateDynamicThingGroupRequestSchema>

export const CreateFleetMetricRequestSchema = z.object({
  queryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The search query string.' }),
  ),
  aggregationType: z.intersection(
    AggregationTypeSchema,
    z.any().meta({ description: 'The type of the aggregation query.' }),
  ),
  period: z.intersection(
    FleetMetricPeriodSchema,
    z
      .any()
      .meta({
        description:
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      }),
  ),
  aggregationField: z.intersection(
    AggregationFieldSchema,
    z.any().meta({ description: 'The field to aggregate.' }),
  ),
  description: z
    .intersection(
      FleetMetricDescriptionSchema,
      z.any().meta({ description: 'The fleet metric description.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index to search.' }),
    )
    .exactOptional(),
  unit: z
    .intersection(
      FleetMetricUnitSchema,
      z
        .any()
        .meta({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata, which can be used to manage the fleet metric.' }),
    )
    .exactOptional(),
})

export type CreateFleetMetricRequest = z.infer<typeof CreateFleetMetricRequestSchema>

export const CreateJobRequestSchema = z.object({
  targets: z.intersection(
    JobTargetsSchema,
    z
      .any()
      .meta({ description: 'A list of things and thing groups to which the job should be sent.' }),
  ),
  documentSource: z
    .intersection(
      JobDocumentSourceSchema,
      z
        .any()
        .meta({
          description:
            "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        }),
    )
    .exactOptional(),
  document: z
    .intersection(
      JobDocumentSchema,
      z
        .any()
        .meta({
          description:
            "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'A short text description of the job.' }),
    )
    .exactOptional(),
  presignedUrlConfig: z
    .intersection(
      PresignedUrlConfigSchema,
      z.any().meta({ description: 'Configuration information for pre-signed S3 URLs.' }),
    )
    .exactOptional(),
  targetSelection: z
    .intersection(
      TargetSelectionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        }),
    )
    .exactOptional(),
  jobExecutionsRolloutConfig: z
    .intersection(
      JobExecutionsRolloutConfigSchema,
      z.any().meta({ description: 'Allows you to create a staged rollout of the job.' }),
    )
    .exactOptional(),
  abortConfig: z
    .intersection(
      AbortConfigSchema,
      z.any().meta({ description: 'Allows you to create the criteria to abort a job.' }),
    )
    .exactOptional(),
  timeoutConfig: z
    .intersection(
      TimeoutConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the job.' }),
    )
    .exactOptional(),
  namespaceId: z
    .intersection(
      NamespaceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        }),
    )
    .exactOptional(),
  jobTemplateArn: z
    .intersection(
      JobTemplateArnSchema,
      z.any().meta({ description: 'The ARN of the job template used to create the job.' }),
    )
    .exactOptional(),
  jobExecutionsRetryConfig: z
    .intersection(
      JobExecutionsRetryConfigSchema,
      z.any().meta({ description: 'Allows you to create the criteria to retry a job.' }),
    )
    .exactOptional(),
  documentParameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({
          description:
            "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        }),
    )
    .exactOptional(),
  schedulingConfig: z
    .intersection(
      SchedulingConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
        }),
    )
    .exactOptional(),
})

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = z.object({
  jobArn: z
    .intersection(
      JobArnSchema,
      z.any().meta({ description: 'The ARN of the job to use as the basis for the job template.' }),
    )
    .exactOptional(),
  documentSource: z
    .intersection(
      JobDocumentSourceSchema,
      z
        .any()
        .meta({
          description:
            "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        }),
    )
    .exactOptional(),
  document: z
    .intersection(
      JobDocumentSchema,
      z
        .any()
        .meta({
          description:
            "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        }),
    )
    .exactOptional(),
  description: z.intersection(
    JobDescriptionSchema,
    z.any().meta({ description: 'A description of the job document.' }),
  ),
  presignedUrlConfig: PresignedUrlConfigSchema.exactOptional(),
  jobExecutionsRolloutConfig: JobExecutionsRolloutConfigSchema.exactOptional(),
  abortConfig: AbortConfigSchema.exactOptional(),
  timeoutConfig: TimeoutConfigSchema.exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata that can be used to manage the job template.' }),
    )
    .exactOptional(),
  jobExecutionsRetryConfig: z
    .intersection(
      JobExecutionsRetryConfigSchema,
      z.any().meta({ description: 'Allows you to create the criteria to retry a job.' }),
    )
    .exactOptional(),
  maintenanceWindows: z
    .intersection(
      MaintenanceWindowsSchema,
      z
        .any()
        .meta({
          description:
            'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        }),
    )
    .exactOptional(),
})

export type CreateJobTemplateRequest = z.infer<typeof CreateJobTemplateRequestSchema>

export const CreateKeysAndCertificateRequestSchema = z
  .object({})
  .meta({
    description:
      '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  })

export type CreateKeysAndCertificateRequest = z.infer<typeof CreateKeysAndCertificateRequestSchema>

export const CreateMitigationActionRequestSchema = z.object({
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the IAM role that is used to apply the mitigation action.',
      }),
  ),
  actionParams: z.intersection(
    MitigationActionParamsSchema,
    z.any().meta({ description: 'Defines the type of action and the parameters for that action.' }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata that can be used to manage the mitigation action.' }),
    )
    .exactOptional(),
})

export type CreateMitigationActionRequest = z.infer<typeof CreateMitigationActionRequestSchema>

export const CreateOTAUpdateRequestSchema = z.object({
  description: z
    .intersection(
      OTAUpdateDescriptionSchema,
      z.any().meta({ description: 'The description of the OTA update.' }),
    )
    .exactOptional(),
  targets: z.intersection(
    TargetsSchema,
    z.any().meta({ description: 'The devices targeted to receive OTA updates.' }),
  ),
  protocols: z
    .intersection(
      ProtocolsSchema,
      z
        .any()
        .meta({
          description:
            'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        }),
    )
    .exactOptional(),
  targetSelection: z
    .intersection(
      TargetSelectionSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
        }),
    )
    .exactOptional(),
  awsJobExecutionsRolloutConfig: z
    .intersection(
      AwsJobExecutionsRolloutConfigSchema,
      z.any().meta({ description: 'Configuration for the rollout of OTA updates.' }),
    )
    .exactOptional(),
  awsJobPresignedUrlConfig: z
    .intersection(
      AwsJobPresignedUrlConfigSchema,
      z.any().meta({ description: 'Configuration information for pre-signed URLs.' }),
    )
    .exactOptional(),
  awsJobAbortConfig: z
    .intersection(
      AwsJobAbortConfigSchema,
      z
        .any()
        .meta({ description: 'The criteria that determine when and how a job abort takes place.' }),
    )
    .exactOptional(),
  awsJobTimeoutConfig: z
    .intersection(
      AwsJobTimeoutConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        }),
    )
    .exactOptional(),
  files: z.intersection(
    OTAUpdateFilesSchema,
    z.any().meta({ description: 'The files to be streamed by the OTA update.' }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
      }),
  ),
  additionalParameters: z
    .intersection(
      AdditionalParameterMapSchema,
      z
        .any()
        .meta({
          description: 'A list of additional OTA update parameters which are name-value pairs.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage updates.' }),
    )
    .exactOptional(),
})

export type CreateOTAUpdateRequest = z.infer<typeof CreateOTAUpdateRequestSchema>

export const CreatePolicyRequestSchema = z
  .object({
    policyDocument: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
        }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the CreatePolicy operation.' })

export type CreatePolicyRequest = z.infer<typeof CreatePolicyRequestSchema>

export const SetAsDefaultSchema = z.boolean()

export type SetAsDefault = z.infer<typeof SetAsDefaultSchema>

export const CreatePolicyVersionRequestSchema = z
  .object({
    policyDocument: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
        }),
    ),
  })
  .meta({ description: 'The input for the CreatePolicyVersion operation.' })

export type CreatePolicyVersionRequest = z.infer<typeof CreatePolicyVersionRequestSchema>

export const CreateProvisioningClaimRequestSchema = z.object({})

export type CreateProvisioningClaimRequest = z.infer<typeof CreateProvisioningClaimRequestSchema>

export const CreateProvisioningTemplateRequestSchema = z.object({
  templateName: z.intersection(
    TemplateNameSchema,
    z.any().meta({ description: 'The name of the provisioning template.' }),
  ),
  description: z
    .intersection(
      TemplateDescriptionSchema,
      z.any().meta({ description: 'The description of the provisioning template.' }),
    )
    .exactOptional(),
  templateBody: z.intersection(
    TemplateBodySchema,
    z.any().meta({ description: 'The JSON formatted contents of the provisioning template.' }),
  ),
  enabled: z
    .intersection(
      EnabledSchema,
      z.any().meta({ description: 'True to enable the provisioning template, otherwise false.' }),
    )
    .exactOptional(),
  provisioningRoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      }),
  ),
  preProvisioningHook: z
    .intersection(
      ProvisioningHookSchema,
      z
        .any()
        .meta({
          description:
            'Creates a pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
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
            '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
    )
    .exactOptional(),
  type: z
    .intersection(
      TemplateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        }),
    )
    .exactOptional(),
})

export type CreateProvisioningTemplateRequest = z.infer<
  typeof CreateProvisioningTemplateRequestSchema
>

export const CreateProvisioningTemplateVersionRequestSchema = z.object({
  templateBody: z.intersection(
    TemplateBodySchema,
    z.any().meta({ description: 'The JSON formatted contents of the provisioning template.' }),
  ),
})

export type CreateProvisioningTemplateVersionRequest = z.infer<
  typeof CreateProvisioningTemplateVersionRequestSchema
>

export const CreateRoleAliasRequestSchema = z.object({
  roleArn: z.intersection(RoleArnSchema, z.any().meta({ description: 'The role ARN.' })),
  credentialDurationSeconds: z
    .intersection(
      CredentialDurationSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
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
            '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateRoleAliasRequest = z.infer<typeof CreateRoleAliasRequestSchema>

export const CreateScheduledAuditRequestSchema = z.object({
  frequency: z.intersection(
    AuditFrequencySchema,
    z
      .any()
      .meta({
        description:
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      }),
  ),
  dayOfMonth: z
    .intersection(
      DayOfMonthSchema,
      z
        .any()
        .meta({
          description:
            'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        }),
    )
    .exactOptional(),
  dayOfWeek: z
    .intersection(
      DayOfWeekSchema,
      z
        .any()
        .meta({
          description:
            'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        }),
    )
    .exactOptional(),
  targetCheckNames: z.intersection(
    TargetAuditCheckNamesSchema,
    z
      .any()
      .meta({
        description:
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata that can be used to manage the scheduled audit.' }),
    )
    .exactOptional(),
})

export type CreateScheduledAuditRequest = z.infer<typeof CreateScheduledAuditRequestSchema>

export const CreateSecurityProfileRequestSchema = z.object({
  securityProfileDescription: z
    .intersection(
      SecurityProfileDescriptionSchema,
      z.any().meta({ description: 'A description of the security profile.' }),
    )
    .exactOptional(),
  behaviors: z
    .intersection(
      BehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    )
    .exactOptional(),
  alertTargets: z
    .intersection(
      AlertTargetsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
        }),
    )
    .exactOptional(),
  additionalMetricsToRetain: z
    .intersection(
      AdditionalMetricsToRetainListSchema,
      z
        .any()
        .meta({
          description:
            "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  additionalMetricsToRetainV2: z
    .intersection(
      AdditionalMetricsToRetainV2ListSchema,
      z
        .any()
        .meta({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata that can be used to manage the security profile.' }),
    )
    .exactOptional(),
})

export type CreateSecurityProfileRequest = z.infer<typeof CreateSecurityProfileRequestSchema>

export const CreateStreamRequestSchema = z.object({
  description: z
    .intersection(
      StreamDescriptionSchema,
      z.any().meta({ description: 'A description of the stream.' }),
    )
    .exactOptional(),
  files: z.intersection(StreamFilesSchema, z.any().meta({ description: 'The files to stream.' })),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description: 'An IAM role that allows the IoT service principal to access your S3 files.',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage streams.' }),
    )
    .exactOptional(),
})

export type CreateStreamRequest = z.infer<typeof CreateStreamRequestSchema>

export const CreateThingGroupRequestSchema = z.object({
  parentGroupName: z
    .intersection(
      ThingGroupNameSchema,
      z.any().meta({ description: 'The name of the parent thing group.' }),
    )
    .exactOptional(),
  thingGroupProperties: z
    .intersection(
      ThingGroupPropertiesSchema,
      z.any().meta({ description: 'The thing group properties.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the thing group.' }),
    )
    .exactOptional(),
})

export type CreateThingGroupRequest = z.infer<typeof CreateThingGroupRequestSchema>

export const CreateThingRequestSchema = z
  .object({
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z.any().meta({ description: 'The name of the thing type associated with the new thing.' }),
      )
      .exactOptional(),
    attributePayload: z
      .intersection(
        AttributePayloadSchema,
        z
          .any()
          .meta({
            description:
              '<p>The attribute payload, which consists of up to three name/value pairs in a JSON document. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
          }),
      )
      .exactOptional(),
    billingGroupName: z
      .intersection(
        BillingGroupNameSchema,
        z.any().meta({ description: 'The name of the billing group the thing will be added to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the CreateThing operation.' })

export type CreateThingRequest = z.infer<typeof CreateThingRequestSchema>

export const CreateThingTypeRequestSchema = z
  .object({
    thingTypeProperties: z
      .intersection(
        ThingTypePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The ThingTypeProperties for the thing type to create. It contains information about the new thing type including a description, and a list of searchable thing attribute names.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Metadata which can be used to manage the thing type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the CreateThingType operation.' })

export type CreateThingTypeRequest = z.infer<typeof CreateThingTypeRequestSchema>

export const TopicRuleDestinationConfigurationSchema = z
  .object({
    httpUrlConfiguration: z
      .intersection(
        HttpUrlDestinationConfigurationSchema,
        z.any().meta({ description: 'Configuration of the HTTP URL.' }),
      )
      .exactOptional(),
    vpcConfiguration: z
      .intersection(
        VpcDestinationConfigurationSchema,
        z
          .any()
          .meta({ description: 'Configuration of the virtual private cloud (VPC) connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the topic rule destination.' })

export type TopicRuleDestinationConfiguration = z.infer<
  typeof TopicRuleDestinationConfigurationSchema
>

export const CreateTopicRuleDestinationRequestSchema = z.object({
  destinationConfiguration: z.intersection(
    TopicRuleDestinationConfigurationSchema,
    z.any().meta({ description: 'The topic rule destination configuration.' }),
  ),
})

export type CreateTopicRuleDestinationRequest = z.infer<
  typeof CreateTopicRuleDestinationRequestSchema
>

export const TopicRulePayloadSchema = z
  .object({
    sql: z.intersection(
      SQLSchema,
      z
        .any()
        .meta({
          description:
            'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
        }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the rule.' }),
      )
      .exactOptional(),
    actions: z.intersection(
      ActionListSchema,
      z.any().meta({ description: 'The actions associated with the rule.' }),
    ),
    ruleDisabled: z
      .intersection(
        IsDisabledSchema,
        z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
      )
      .exactOptional(),
    awsIotSqlVersion: z
      .intersection(
        AwsIotSqlVersionSchema,
        z
          .any()
          .meta({
            description: 'The version of the SQL rules engine to use when evaluating the rule.',
          }),
      )
      .exactOptional(),
    errorAction: z
      .intersection(
        ActionSchema,
        z.any().meta({ description: 'The action to take when an error occurs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a rule.' })

export type TopicRulePayload = z.infer<typeof TopicRulePayloadSchema>

export const CreateTopicRuleRequestSchema = z
  .object({
    topicRulePayload: z.intersection(
      TopicRulePayloadSchema,
      z.any().meta({ description: 'The rule payload.' }),
    ),
  })
  .meta({ description: 'The input for the CreateTopicRule operation.' })

export type CreateTopicRuleRequest = z.infer<typeof CreateTopicRuleRequestSchema>

export const DeleteScheduledAuditsSchema = z.boolean()

export type DeleteScheduledAudits = z.infer<typeof DeleteScheduledAuditsSchema>

export const DeleteAccountAuditConfigurationRequestSchema = z.object({})

export type DeleteAccountAuditConfigurationRequest = z.infer<
  typeof DeleteAccountAuditConfigurationRequestSchema
>

export const DeleteAdditionalMetricsToRetainSchema = z.boolean()

export type DeleteAdditionalMetricsToRetain = z.infer<typeof DeleteAdditionalMetricsToRetainSchema>

export const DeleteAlertTargetsSchema = z.boolean()

export type DeleteAlertTargets = z.infer<typeof DeleteAlertTargetsSchema>

export const DeleteAuditSuppressionRequestSchema = z.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DeleteAuditSuppressionRequest = z.infer<typeof DeleteAuditSuppressionRequestSchema>

export const DeleteAuthorizerRequestSchema = z.object({})

export type DeleteAuthorizerRequest = z.infer<typeof DeleteAuthorizerRequestSchema>

export const DeleteBehaviorsSchema = z.boolean()

export type DeleteBehaviors = z.infer<typeof DeleteBehaviorsSchema>

export const OptionalVersionSchema = z.int()

export type OptionalVersion = z.infer<typeof OptionalVersionSchema>

export const DeleteBillingGroupRequestSchema = z.object({})

export type DeleteBillingGroupRequest = z.infer<typeof DeleteBillingGroupRequestSchema>

export const DeleteCACertificateRequestSchema = z
  .object({})
  .meta({ description: 'Input for the DeleteCACertificate operation.' })

export type DeleteCACertificateRequest = z.infer<typeof DeleteCACertificateRequestSchema>

export const ForceDeleteSchema = z.boolean()

export type ForceDelete = z.infer<typeof ForceDeleteSchema>

export const DeleteCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteCertificate operation.' })

export type DeleteCertificateRequest = z.infer<typeof DeleteCertificateRequestSchema>

export const DeleteCustomMetricRequestSchema = z.object({})

export type DeleteCustomMetricRequest = z.infer<typeof DeleteCustomMetricRequestSchema>

export const DeleteDimensionRequestSchema = z.object({})

export type DeleteDimensionRequest = z.infer<typeof DeleteDimensionRequestSchema>

export const DeleteDomainConfigurationRequestSchema = z.object({})

export type DeleteDomainConfigurationRequest = z.infer<
  typeof DeleteDomainConfigurationRequestSchema
>

export const DeleteDynamicThingGroupRequestSchema = z.object({})

export type DeleteDynamicThingGroupRequest = z.infer<typeof DeleteDynamicThingGroupRequestSchema>

export const DeleteFleetMetricRequestSchema = z.object({})

export type DeleteFleetMetricRequest = z.infer<typeof DeleteFleetMetricRequestSchema>

export const DeleteJobExecutionRequestSchema = z.object({})

export type DeleteJobExecutionRequest = z.infer<typeof DeleteJobExecutionRequestSchema>

export const DeleteJobRequestSchema = z.object({})

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteJobTemplateRequestSchema = z.object({})

export type DeleteJobTemplateRequest = z.infer<typeof DeleteJobTemplateRequestSchema>

export const DeleteMitigationActionRequestSchema = z.object({})

export type DeleteMitigationActionRequest = z.infer<typeof DeleteMitigationActionRequestSchema>

export const DeleteStreamSchema = z.boolean()

export type DeleteStream = z.infer<typeof DeleteStreamSchema>

export const ForceDeleteAWSJobSchema = z.boolean()

export type ForceDeleteAWSJob = z.infer<typeof ForceDeleteAWSJobSchema>

export const DeleteOTAUpdateRequestSchema = z.object({})

export type DeleteOTAUpdateRequest = z.infer<typeof DeleteOTAUpdateRequestSchema>

export const DeletePolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeletePolicy operation.' })

export type DeletePolicyRequest = z.infer<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeletePolicyVersion operation.' })

export type DeletePolicyVersionRequest = z.infer<typeof DeletePolicyVersionRequestSchema>

export const DeleteProvisioningTemplateRequestSchema = z.object({})

export type DeleteProvisioningTemplateRequest = z.infer<
  typeof DeleteProvisioningTemplateRequestSchema
>

export const DeleteProvisioningTemplateVersionRequestSchema = z.object({})

export type DeleteProvisioningTemplateVersionRequest = z.infer<
  typeof DeleteProvisioningTemplateVersionRequestSchema
>

export const DeleteRegistrationCodeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteRegistrationCode operation.' })

export type DeleteRegistrationCodeRequest = z.infer<typeof DeleteRegistrationCodeRequestSchema>

export const DeleteRoleAliasRequestSchema = z.object({})

export type DeleteRoleAliasRequest = z.infer<typeof DeleteRoleAliasRequestSchema>

export const DeleteScheduledAuditRequestSchema = z.object({})

export type DeleteScheduledAuditRequest = z.infer<typeof DeleteScheduledAuditRequestSchema>

export const DeleteSecurityProfileRequestSchema = z.object({})

export type DeleteSecurityProfileRequest = z.infer<typeof DeleteSecurityProfileRequestSchema>

export const DeleteStreamRequestSchema = z.object({})

export type DeleteStreamRequest = z.infer<typeof DeleteStreamRequestSchema>

export const DeleteThingGroupRequestSchema = z.object({})

export type DeleteThingGroupRequest = z.infer<typeof DeleteThingGroupRequestSchema>

export const DeleteThingRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThing operation.' })

export type DeleteThingRequest = z.infer<typeof DeleteThingRequestSchema>

export const DeleteThingTypeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThingType operation.' })

export type DeleteThingTypeRequest = z.infer<typeof DeleteThingTypeRequestSchema>

export const DeleteTopicRuleDestinationRequestSchema = z.object({})

export type DeleteTopicRuleDestinationRequest = z.infer<
  typeof DeleteTopicRuleDestinationRequestSchema
>

export const DeleteTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteTopicRule operation.' })

export type DeleteTopicRuleRequest = z.infer<typeof DeleteTopicRuleRequestSchema>

export const DeleteV2LoggingLevelRequestSchema = z.object({})

export type DeleteV2LoggingLevelRequest = z.infer<typeof DeleteV2LoggingLevelRequestSchema>

export const UndoDeprecateSchema = z.boolean()

export type UndoDeprecate = z.infer<typeof UndoDeprecateSchema>

export const DeprecateThingTypeRequestSchema = z
  .object({
    undoDeprecate: z
      .intersection(
        UndoDeprecateSchema,
        z
          .any()
          .meta({
            description:
              'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the DeprecateThingType operation.' })

export type DeprecateThingTypeRequest = z.infer<typeof DeprecateThingTypeRequestSchema>

export const DescribeAccountAuditConfigurationRequestSchema = z.object({})

export type DescribeAccountAuditConfigurationRequest = z.infer<
  typeof DescribeAccountAuditConfigurationRequestSchema
>

export const DescribeAuditFindingRequestSchema = z.object({})

export type DescribeAuditFindingRequest = z.infer<typeof DescribeAuditFindingRequestSchema>

export const DescribeAuditMitigationActionsTaskRequestSchema = z.object({})

export type DescribeAuditMitigationActionsTaskRequest = z.infer<
  typeof DescribeAuditMitigationActionsTaskRequestSchema
>

export const DescribeAuditSuppressionRequestSchema = z.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
})

export type DescribeAuditSuppressionRequest = z.infer<typeof DescribeAuditSuppressionRequestSchema>

export const DescribeAuditTaskRequestSchema = z.object({})

export type DescribeAuditTaskRequest = z.infer<typeof DescribeAuditTaskRequestSchema>

export const DescribeAuthorizerRequestSchema = z.object({})

export type DescribeAuthorizerRequest = z.infer<typeof DescribeAuthorizerRequestSchema>

export const DescribeBillingGroupRequestSchema = z.object({})

export type DescribeBillingGroupRequest = z.infer<typeof DescribeBillingGroupRequestSchema>

export const DescribeCACertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeCACertificate operation.' })

export type DescribeCACertificateRequest = z.infer<typeof DescribeCACertificateRequestSchema>

export const DescribeCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeCertificate operation.' })

export type DescribeCertificateRequest = z.infer<typeof DescribeCertificateRequestSchema>

export const DescribeCustomMetricRequestSchema = z.object({})

export type DescribeCustomMetricRequest = z.infer<typeof DescribeCustomMetricRequestSchema>

export const DescribeDefaultAuthorizerRequestSchema = z.object({})

export type DescribeDefaultAuthorizerRequest = z.infer<
  typeof DescribeDefaultAuthorizerRequestSchema
>

export const DescribeDetectMitigationActionsTaskRequestSchema = z.object({})

export type DescribeDetectMitigationActionsTaskRequest = z.infer<
  typeof DescribeDetectMitigationActionsTaskRequestSchema
>

export const DescribeDimensionRequestSchema = z.object({})

export type DescribeDimensionRequest = z.infer<typeof DescribeDimensionRequestSchema>

export const DescribeDomainConfigurationRequestSchema = z.object({})

export type DescribeDomainConfigurationRequest = z.infer<
  typeof DescribeDomainConfigurationRequestSchema
>

export const EndpointTypeSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(128)

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const DescribeEndpointRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeEndpoint operation.' })

export type DescribeEndpointRequest = z.infer<typeof DescribeEndpointRequestSchema>

export const DescribeEventConfigurationsRequestSchema = z.object({})

export type DescribeEventConfigurationsRequest = z.infer<
  typeof DescribeEventConfigurationsRequestSchema
>

export const DescribeFleetMetricRequestSchema = z.object({})

export type DescribeFleetMetricRequest = z.infer<typeof DescribeFleetMetricRequestSchema>

export const DescribeIndexRequestSchema = z.object({})

export type DescribeIndexRequest = z.infer<typeof DescribeIndexRequestSchema>

export const DescribeJobExecutionRequestSchema = z.object({})

export type DescribeJobExecutionRequest = z.infer<typeof DescribeJobExecutionRequestSchema>

export const DescribeJobRequestSchema = z.object({})

export type DescribeJobRequest = z.infer<typeof DescribeJobRequestSchema>

export const DescribeJobTemplateRequestSchema = z.object({})

export type DescribeJobTemplateRequest = z.infer<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedJobTemplateRequestSchema = z.object({})

export type DescribeManagedJobTemplateRequest = z.infer<
  typeof DescribeManagedJobTemplateRequestSchema
>

export const DescribeMitigationActionRequestSchema = z.object({})

export type DescribeMitigationActionRequest = z.infer<typeof DescribeMitigationActionRequestSchema>

export const DescribeProvisioningTemplateRequestSchema = z.object({})

export type DescribeProvisioningTemplateRequest = z.infer<
  typeof DescribeProvisioningTemplateRequestSchema
>

export const DescribeProvisioningTemplateVersionRequestSchema = z.object({})

export type DescribeProvisioningTemplateVersionRequest = z.infer<
  typeof DescribeProvisioningTemplateVersionRequestSchema
>

export const DescribeRoleAliasRequestSchema = z.object({})

export type DescribeRoleAliasRequest = z.infer<typeof DescribeRoleAliasRequestSchema>

export const DescribeScheduledAuditRequestSchema = z.object({})

export type DescribeScheduledAuditRequest = z.infer<typeof DescribeScheduledAuditRequestSchema>

export const DescribeSecurityProfileRequestSchema = z.object({})

export type DescribeSecurityProfileRequest = z.infer<typeof DescribeSecurityProfileRequestSchema>

export const DescribeStreamRequestSchema = z.object({})

export type DescribeStreamRequest = z.infer<typeof DescribeStreamRequestSchema>

export const DescribeThingGroupRequestSchema = z.object({})

export type DescribeThingGroupRequest = z.infer<typeof DescribeThingGroupRequestSchema>

export const DescribeThingRegistrationTaskRequestSchema = z.object({})

export type DescribeThingRegistrationTaskRequest = z.infer<
  typeof DescribeThingRegistrationTaskRequestSchema
>

export const DescribeThingRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeThing operation.' })

export type DescribeThingRequest = z.infer<typeof DescribeThingRequestSchema>

export const DescribeThingTypeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeThingType operation.' })

export type DescribeThingTypeRequest = z.infer<typeof DescribeThingTypeRequestSchema>

export const DetachPolicyRequestSchema = z.object({
  target: z.intersection(
    PolicyTargetSchema,
    z.any().meta({ description: 'The target from which the policy will be detached.' }),
  ),
})

export type DetachPolicyRequest = z.infer<typeof DetachPolicyRequestSchema>

export const DetachPrincipalPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DetachPrincipalPolicy operation.' })

export type DetachPrincipalPolicyRequest = z.infer<typeof DetachPrincipalPolicyRequestSchema>

export const DetachSecurityProfileRequestSchema = z.object({})

export type DetachSecurityProfileRequest = z.infer<typeof DetachSecurityProfileRequestSchema>

export const DetachThingPrincipalRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DetachThingPrincipal operation.' })

export type DetachThingPrincipalRequest = z.infer<typeof DetachThingPrincipalRequestSchema>

export const DetailsKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type DetailsKey = z.infer<typeof DetailsKeySchema>

export const DetectMitigationActionsToExecuteListSchema = z
  .array(MitigationActionNameSchema)
  .min(1)
  .max(5)

export type DetectMitigationActionsToExecuteList = z.infer<
  typeof DetectMitigationActionsToExecuteListSchema
>

export const DisableTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DisableTopicRuleRequest operation.' })

export type DisableTopicRuleRequest = z.infer<typeof DisableTopicRuleRequestSchema>

export const EnableTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the EnableTopicRuleRequest operation.' })

export type EnableTopicRuleRequest = z.infer<typeof EnableTopicRuleRequestSchema>

export const EventTypeSchema = z.enum([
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
])

export type EventType = z.infer<typeof EventTypeSchema>

export const TinyMaxResultsSchema = z.int().min(1).max(10)

export type TinyMaxResults = z.infer<typeof TinyMaxResultsSchema>

export const GetBehaviorModelTrainingSummariesRequestSchema = z.object({})

export type GetBehaviorModelTrainingSummariesRequest = z.infer<
  typeof GetBehaviorModelTrainingSummariesRequestSchema
>

export const GetBucketsAggregationRequestSchema = z.object({
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index to search.' }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The search query string.' }),
  ),
  aggregationField: z.intersection(
    AggregationFieldSchema,
    z.any().meta({ description: 'The aggregation field.' }),
  ),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The version of the query.' }))
    .exactOptional(),
  bucketsAggregationType: z.intersection(
    BucketsAggregationTypeSchema,
    z
      .any()
      .meta({
        description:
          'The basic control of the response shape and the bucket aggregation type to perform. ',
      }),
  ),
})

export type GetBucketsAggregationRequest = z.infer<typeof GetBucketsAggregationRequestSchema>

export const GetCardinalityRequestSchema = z.object({
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index to search.' }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The search query string.' }),
  ),
  aggregationField: z
    .intersection(AggregationFieldSchema, z.any().meta({ description: 'The field to aggregate.' }))
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
    .exactOptional(),
})

export type GetCardinalityRequest = z.infer<typeof GetCardinalityRequestSchema>

export const GetEffectivePoliciesRequestSchema = z.object({
  principal: z
    .intersection(
      PrincipalSchema,
      z
        .any()
        .meta({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        }),
    )
    .exactOptional(),
  cognitoIdentityPoolId: z
    .intersection(
      CognitoIdentityPoolIdSchema,
      z.any().meta({ description: 'The Cognito identity pool ID.' }),
    )
    .exactOptional(),
})

export type GetEffectivePoliciesRequest = z.infer<typeof GetEffectivePoliciesRequestSchema>

export const GetIndexingConfigurationRequestSchema = z.object({})

export type GetIndexingConfigurationRequest = z.infer<typeof GetIndexingConfigurationRequestSchema>

export const GetJobDocumentRequestSchema = z.object({})

export type GetJobDocumentRequest = z.infer<typeof GetJobDocumentRequestSchema>

export const GetLoggingOptionsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetLoggingOptions operation.' })

export type GetLoggingOptionsRequest = z.infer<typeof GetLoggingOptionsRequestSchema>

export const GetOTAUpdateRequestSchema = z.object({})

export type GetOTAUpdateRequest = z.infer<typeof GetOTAUpdateRequestSchema>

export const PercentListSchema = z.array(PercentSchema)

export type PercentList = z.infer<typeof PercentListSchema>

export const GetPercentilesRequestSchema = z.object({
  indexName: z
    .intersection(
      IndexNameSchema,
      z.any().meta({ description: 'The name of the index to search.' }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The search query string.' }),
  ),
  aggregationField: z
    .intersection(AggregationFieldSchema, z.any().meta({ description: 'The field to aggregate.' }))
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
    .exactOptional(),
  percents: z
    .intersection(
      PercentListSchema,
      z.any().meta({ description: 'The percentile groups returned.' }),
    )
    .exactOptional(),
})

export type GetPercentilesRequest = z.infer<typeof GetPercentilesRequestSchema>

export const GetPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetPolicy operation.' })

export type GetPolicyRequest = z.infer<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetPolicyVersion operation.' })

export type GetPolicyVersionRequest = z.infer<typeof GetPolicyVersionRequestSchema>

export const GetRegistrationCodeRequestSchema = z
  .object({})
  .meta({ description: 'The input to the GetRegistrationCode operation.' })

export type GetRegistrationCodeRequest = z.infer<typeof GetRegistrationCodeRequestSchema>

export const GetStatisticsRequestSchema = z.object({
  indexName: z
    .intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the index to search. The default value is <code>AWS_Things</code>.',
        }),
    )
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
      }),
  ),
  aggregationField: z
    .intersection(
      AggregationFieldSchema,
      z.any().meta({ description: 'The aggregation field name.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(
      QueryVersionSchema,
      z.any().meta({ description: 'The version of the query used to search.' }),
    )
    .exactOptional(),
})

export type GetStatisticsRequest = z.infer<typeof GetStatisticsRequestSchema>

export const GetTopicRuleDestinationRequestSchema = z.object({})

export type GetTopicRuleDestinationRequest = z.infer<typeof GetTopicRuleDestinationRequestSchema>

export const GetTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetTopicRule operation.' })

export type GetTopicRuleRequest = z.infer<typeof GetTopicRuleRequestSchema>

export const GetV2LoggingOptionsRequestSchema = z.object({})

export type GetV2LoggingOptionsRequest = z.infer<typeof GetV2LoggingOptionsRequestSchema>

export const HttpContextSchema = z
  .object({
    headers: z
      .intersection(
        HttpHeadersSchema,
        z
          .any()
          .meta({ description: 'The header keys and values in an HTTP authorization request.' }),
      )
      .exactOptional(),
    queryString: z
      .intersection(
        HttpQueryStringSchema,
        z
          .any()
          .meta({
            description: 'The query string keys and values in an HTTP authorization request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the HTTP context to use for the test authorizer request.' })

export type HttpContext = z.infer<typeof HttpContextSchema>

export const HttpHeaderNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(8192)

export type HttpHeaderName = z.infer<typeof HttpHeaderNameSchema>

export const KeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)

export type KeyName = z.infer<typeof KeyNameSchema>

export const LaserMaxResultsSchema = z.int().min(1).max(250)

export type LaserMaxResults = z.infer<typeof LaserMaxResultsSchema>

export const ListSuppressedAlertsSchema = z.boolean()

export type ListSuppressedAlerts = z.infer<typeof ListSuppressedAlertsSchema>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListActiveViolationsRequestSchema = z.object({})

export type ListActiveViolationsRequest = z.infer<typeof ListActiveViolationsRequestSchema>

export const RecursiveSchema = z.boolean()

export type Recursive = z.infer<typeof RecursiveSchema>

export const PageSizeSchema = z.int().min(1).max(250)

export type PageSize = z.infer<typeof PageSizeSchema>

export const ListAttachedPoliciesRequestSchema = z.object({})

export type ListAttachedPoliciesRequest = z.infer<typeof ListAttachedPoliciesRequestSchema>

export const ListSuppressedFindingsSchema = z.boolean()

export type ListSuppressedFindings = z.infer<typeof ListSuppressedFindingsSchema>

export const ListAuditFindingsRequestSchema = z.object({
  taskId: z
    .intersection(
      AuditTaskIdSchema,
      z
        .any()
        .meta({
          description:
            'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
        }),
    )
    .exactOptional(),
  checkName: z
    .intersection(
      AuditCheckNameSchema,
      z
        .any()
        .meta({
          description: 'A filter to limit results to the findings for the specified audit check.',
        }),
    )
    .exactOptional(),
  resourceIdentifier: z
    .intersection(
      ResourceIdentifierSchema,
      z.any().meta({ description: 'Information identifying the noncompliant resource.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of results to return at one time. The default is 25.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of results.' }),
    )
    .exactOptional(),
  startTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        }),
    )
    .exactOptional(),
  listSuppressedFindings: z
    .intersection(
      ListSuppressedFindingsSchema,
      z
        .any()
        .meta({
          description:
            " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
        }),
    )
    .exactOptional(),
})

export type ListAuditFindingsRequest = z.infer<typeof ListAuditFindingsRequestSchema>

export const ListAuditMitigationActionsExecutionsRequestSchema = z.object({})

export type ListAuditMitigationActionsExecutionsRequest = z.infer<
  typeof ListAuditMitigationActionsExecutionsRequestSchema
>

export const ListAuditMitigationActionsTasksRequestSchema = z.object({})

export type ListAuditMitigationActionsTasksRequest = z.infer<
  typeof ListAuditMitigationActionsTasksRequestSchema
>

export const ListAuditSuppressionsRequestSchema = z.object({
  checkName: AuditCheckNameSchema.exactOptional(),
  resourceIdentifier: ResourceIdentifierSchema.exactOptional(),
  ascendingOrder: z
    .intersection(
      AscendingOrderSchema,
      z
        .any()
        .meta({
          description:
            " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The token for the next set of results. ' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: ' The maximum number of results to return at one time. The default is 25. ',
        }),
    )
    .exactOptional(),
})

export type ListAuditSuppressionsRequest = z.infer<typeof ListAuditSuppressionsRequestSchema>

export const ListAuditTasksRequestSchema = z.object({})

export type ListAuditTasksRequest = z.infer<typeof ListAuditTasksRequestSchema>

export const ListAuthorizersRequestSchema = z.object({})

export type ListAuthorizersRequest = z.infer<typeof ListAuthorizersRequestSchema>

export const RegistryMaxResultsSchema = z.int().min(1).max(250)

export type RegistryMaxResults = z.infer<typeof RegistryMaxResultsSchema>

export const ListBillingGroupsRequestSchema = z.object({})

export type ListBillingGroupsRequest = z.infer<typeof ListBillingGroupsRequestSchema>

export const ListCACertificatesRequestSchema = z
  .object({})
  .meta({ description: 'Input for the ListCACertificates operation.' })

export type ListCACertificatesRequest = z.infer<typeof ListCACertificatesRequestSchema>

export const ListCertificatesByCARequestSchema = z
  .object({})
  .meta({ description: 'The input to the ListCertificatesByCA operation.' })

export type ListCertificatesByCARequest = z.infer<typeof ListCertificatesByCARequestSchema>

export const ListCertificatesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListCertificates operation.' })

export type ListCertificatesRequest = z.infer<typeof ListCertificatesRequestSchema>

export const ListCustomMetricsRequestSchema = z.object({})

export type ListCustomMetricsRequest = z.infer<typeof ListCustomMetricsRequestSchema>

export const ListDetectMitigationActionsExecutionsRequestSchema = z.object({})

export type ListDetectMitigationActionsExecutionsRequest = z.infer<
  typeof ListDetectMitigationActionsExecutionsRequestSchema
>

export const ListDetectMitigationActionsTasksRequestSchema = z.object({})

export type ListDetectMitigationActionsTasksRequest = z.infer<
  typeof ListDetectMitigationActionsTasksRequestSchema
>

export const ListDimensionsRequestSchema = z.object({})

export type ListDimensionsRequest = z.infer<typeof ListDimensionsRequestSchema>

export const ListDomainConfigurationsRequestSchema = z.object({})

export type ListDomainConfigurationsRequest = z.infer<typeof ListDomainConfigurationsRequestSchema>

export const ListFleetMetricsRequestSchema = z.object({})

export type ListFleetMetricsRequest = z.infer<typeof ListFleetMetricsRequestSchema>

export const QueryMaxResultsSchema = z.int().min(1).max(500)

export type QueryMaxResults = z.infer<typeof QueryMaxResultsSchema>

export const ListIndicesRequestSchema = z.object({})

export type ListIndicesRequest = z.infer<typeof ListIndicesRequestSchema>

export const ListJobExecutionsForJobRequestSchema = z.object({})

export type ListJobExecutionsForJobRequest = z.infer<typeof ListJobExecutionsForJobRequestSchema>

export const ListJobExecutionsForThingRequestSchema = z.object({})

export type ListJobExecutionsForThingRequest = z.infer<
  typeof ListJobExecutionsForThingRequestSchema
>

export const ListJobTemplatesRequestSchema = z.object({})

export type ListJobTemplatesRequest = z.infer<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = z.object({})

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const ListManagedJobTemplatesRequestSchema = z.object({})

export type ListManagedJobTemplatesRequest = z.infer<typeof ListManagedJobTemplatesRequestSchema>

export const ListMetricValuesRequestSchema = z.object({})

export type ListMetricValuesRequest = z.infer<typeof ListMetricValuesRequestSchema>

export const ListMitigationActionsRequestSchema = z.object({})

export type ListMitigationActionsRequest = z.infer<typeof ListMitigationActionsRequestSchema>

export const ListOTAUpdatesRequestSchema = z.object({})

export type ListOTAUpdatesRequest = z.infer<typeof ListOTAUpdatesRequestSchema>

export const ListOutgoingCertificatesRequestSchema = z
  .object({})
  .meta({ description: 'The input to the ListOutgoingCertificates operation.' })

export type ListOutgoingCertificatesRequest = z.infer<typeof ListOutgoingCertificatesRequestSchema>

export const ListPoliciesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicies operation.' })

export type ListPoliciesRequest = z.infer<typeof ListPoliciesRequestSchema>

export const ListPolicyPrincipalsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicyPrincipals operation.' })

export type ListPolicyPrincipalsRequest = z.infer<typeof ListPolicyPrincipalsRequestSchema>

export const ListPolicyVersionsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicyVersions operation.' })

export type ListPolicyVersionsRequest = z.infer<typeof ListPolicyVersionsRequestSchema>

export const ListPrincipalPoliciesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPrincipalPolicies operation.' })

export type ListPrincipalPoliciesRequest = z.infer<typeof ListPrincipalPoliciesRequestSchema>

export const ListPrincipalThingsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPrincipalThings operation.' })

export type ListPrincipalThingsRequest = z.infer<typeof ListPrincipalThingsRequestSchema>

export const ListProvisioningTemplateVersionsRequestSchema = z.object({})

export type ListProvisioningTemplateVersionsRequest = z.infer<
  typeof ListProvisioningTemplateVersionsRequestSchema
>

export const ListProvisioningTemplatesRequestSchema = z.object({})

export type ListProvisioningTemplatesRequest = z.infer<
  typeof ListProvisioningTemplatesRequestSchema
>

export const ListRelatedResourcesForAuditFindingRequestSchema = z.object({})

export type ListRelatedResourcesForAuditFindingRequest = z.infer<
  typeof ListRelatedResourcesForAuditFindingRequestSchema
>

export const ListRoleAliasesRequestSchema = z.object({})

export type ListRoleAliasesRequest = z.infer<typeof ListRoleAliasesRequestSchema>

export const ListScheduledAuditsRequestSchema = z.object({})

export type ListScheduledAuditsRequest = z.infer<typeof ListScheduledAuditsRequestSchema>

export const ListSecurityProfilesForTargetRequestSchema = z.object({})

export type ListSecurityProfilesForTargetRequest = z.infer<
  typeof ListSecurityProfilesForTargetRequestSchema
>

export const ListSecurityProfilesRequestSchema = z.object({})

export type ListSecurityProfilesRequest = z.infer<typeof ListSecurityProfilesRequestSchema>

export const ListStreamsRequestSchema = z.object({})

export type ListStreamsRequest = z.infer<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTargetsForPolicyRequestSchema = z.object({})

export type ListTargetsForPolicyRequest = z.infer<typeof ListTargetsForPolicyRequestSchema>

export const ListTargetsForSecurityProfileRequestSchema = z.object({})

export type ListTargetsForSecurityProfileRequest = z.infer<
  typeof ListTargetsForSecurityProfileRequestSchema
>

export const ListThingGroupsForThingRequestSchema = z.object({})

export type ListThingGroupsForThingRequest = z.infer<typeof ListThingGroupsForThingRequestSchema>

export const RecursiveWithoutDefaultSchema = z.boolean()

export type RecursiveWithoutDefault = z.infer<typeof RecursiveWithoutDefaultSchema>

export const ListThingGroupsRequestSchema = z.object({})

export type ListThingGroupsRequest = z.infer<typeof ListThingGroupsRequestSchema>

export const ListThingPrincipalsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThingPrincipal operation.' })

export type ListThingPrincipalsRequest = z.infer<typeof ListThingPrincipalsRequestSchema>

export const ListThingRegistrationTaskReportsRequestSchema = z.object({})

export type ListThingRegistrationTaskReportsRequest = z.infer<
  typeof ListThingRegistrationTaskReportsRequestSchema
>

export const ListThingRegistrationTasksRequestSchema = z.object({})

export type ListThingRegistrationTasksRequest = z.infer<
  typeof ListThingRegistrationTasksRequestSchema
>

export const ListThingTypesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThingTypes operation.' })

export type ListThingTypesRequest = z.infer<typeof ListThingTypesRequestSchema>

export const ListThingsInBillingGroupRequestSchema = z.object({})

export type ListThingsInBillingGroupRequest = z.infer<typeof ListThingsInBillingGroupRequestSchema>

export const ListThingsInThingGroupRequestSchema = z.object({})

export type ListThingsInThingGroupRequest = z.infer<typeof ListThingsInThingGroupRequestSchema>

export const UsePrefixAttributeValueSchema = z.boolean()

export type UsePrefixAttributeValue = z.infer<typeof UsePrefixAttributeValueSchema>

export const ListThingsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThings operation.' })

export type ListThingsRequest = z.infer<typeof ListThingsRequestSchema>

export const TopicRuleDestinationMaxResultsSchema = z.int().min(1).max(1000)

export type TopicRuleDestinationMaxResults = z.infer<typeof TopicRuleDestinationMaxResultsSchema>

export const ListTopicRuleDestinationsRequestSchema = z.object({})

export type ListTopicRuleDestinationsRequest = z.infer<
  typeof ListTopicRuleDestinationsRequestSchema
>

export const TopicSchema = z.string()

export type Topic = z.infer<typeof TopicSchema>

export const TopicRuleMaxResultsSchema = z.int().min(1).max(10000)

export type TopicRuleMaxResults = z.infer<typeof TopicRuleMaxResultsSchema>

export const ListTopicRulesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListTopicRules operation.' })

export type ListTopicRulesRequest = z.infer<typeof ListTopicRulesRequestSchema>

export const SkyfallMaxResultsSchema = z.int().min(1).max(250)

export type SkyfallMaxResults = z.infer<typeof SkyfallMaxResultsSchema>

export const ListV2LoggingLevelsRequestSchema = z.object({})

export type ListV2LoggingLevelsRequest = z.infer<typeof ListV2LoggingLevelsRequestSchema>

export const ListViolationEventsRequestSchema = z.object({})

export type ListViolationEventsRequest = z.infer<typeof ListViolationEventsRequestSchema>

export const LoggingOptionsPayloadSchema = z
  .object({
    roleArn: z.intersection(
      AwsArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
    ),
    logLevel: z
      .intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the logging options payload.' })

export type LoggingOptionsPayload = z.infer<typeof LoggingOptionsPayloadSchema>

export const MqttContextSchema = z
  .object({
    username: z
      .intersection(
        MqttUsernameSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <code>username</code> key in an MQTT authorization request.',
          }),
      )
      .exactOptional(),
    password: z
      .intersection(
        MqttPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <code>password</code> key in an MQTT authorization request.',
          }),
      )
      .exactOptional(),
    clientId: z
      .intersection(
        MqttClientIdSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <code>clientId</code> key in an MQTT authorization request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the MQTT context to use for the test authorizer request' })

export type MqttContext = z.infer<typeof MqttContextSchema>

export const ParameterSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(2048)

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersSchema = z.record(z.string(), ValueSchema)

export type Parameters = z.infer<typeof ParametersSchema>

export const PolicyNamesSchema = z.array(PolicyNameSchema)

export type PolicyNames = z.infer<typeof PolicyNamesSchema>

export const PutVerificationStateOnViolationRequestSchema = z.object({
  verificationState: z.intersection(
    VerificationStateSchema,
    z.any().meta({ description: 'The verification state of the violation.' }),
  ),
  verificationStateDescription: z
    .intersection(
      VerificationStateDescriptionSchema,
      z
        .any()
        .meta({
          description: 'The description of the verification state of the violation (detect alarm).',
        }),
    )
    .exactOptional(),
})

export type PutVerificationStateOnViolationRequest = z.infer<
  typeof PutVerificationStateOnViolationRequestSchema
>

export const RegisterCACertificateRequestSchema = z
  .object({
    caCertificate: z.intersection(
      CertificatePemSchema,
      z.any().meta({ description: 'The CA certificate.' }),
    ),
    verificationCertificate: z
      .intersection(
        CertificatePemSchema,
        z
          .any()
          .meta({
            description:
              'The private key verification certificate. If <code>certificateMode</code> is <code>SNI_ONLY</code>, the <code>verificationCertificate</code> field must be empty. If <code>certificateMode</code> is <code>DEFAULT</code> or not provided, the <code>verificationCertificate</code> field must not be empty. ',
          }),
      )
      .exactOptional(),
    registrationConfig: z
      .intersection(
        RegistrationConfigSchema,
        z.any().meta({ description: 'Information about the registration configuration.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          }),
      )
      .exactOptional(),
    certificateMode: z
      .intersection(
        CertificateModeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input to the RegisterCACertificate operation.' })

export type RegisterCACertificateRequest = z.infer<typeof RegisterCACertificateRequestSchema>

export const SetAsActiveFlagSchema = z.boolean()

export type SetAsActiveFlag = z.infer<typeof SetAsActiveFlagSchema>

export const RegisterCertificateRequestSchema = z
  .object({
    certificatePem: z.intersection(
      CertificatePemSchema,
      z.any().meta({ description: 'The certificate data, in PEM format.' }),
    ),
    caCertificatePem: z
      .intersection(
        CertificatePemSchema,
        z
          .any()
          .meta({
            description: 'The CA certificate used to sign the device certificate being registered.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CertificateStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input to the RegisterCertificate operation.' })

export type RegisterCertificateRequest = z.infer<typeof RegisterCertificateRequestSchema>

export const RegisterCertificateWithoutCARequestSchema = z.object({
  certificatePem: z.intersection(
    CertificatePemSchema,
    z.any().meta({ description: 'The certificate data, in PEM format.' }),
  ),
  status: z
    .intersection(
      CertificateStatusSchema,
      z.any().meta({ description: 'The status of the register certificate request.' }),
    )
    .exactOptional(),
})

export type RegisterCertificateWithoutCARequest = z.infer<
  typeof RegisterCertificateWithoutCARequestSchema
>

export const RegisterThingRequestSchema = z.object({
  templateBody: z.intersection(
    TemplateBodySchema,
    z
      .any()
      .meta({
        description:
          'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
      }),
  ),
  parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
        }),
    )
    .exactOptional(),
})

export type RegisterThingRequest = z.infer<typeof RegisterThingRequestSchema>

export const RejectCertificateTransferRequestSchema = z
  .object({
    rejectReason: z
      .intersection(
        MessageSchema,
        z.any().meta({ description: 'The reason the certificate transfer was rejected.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the RejectCertificateTransfer operation.' })

export type RejectCertificateTransferRequest = z.infer<
  typeof RejectCertificateTransferRequestSchema
>

export const RemoveAuthorizerConfigSchema = z.boolean()

export type RemoveAuthorizerConfig = z.infer<typeof RemoveAuthorizerConfigSchema>

export const RemoveAutoRegistrationSchema = z.boolean()

export type RemoveAutoRegistration = z.infer<typeof RemoveAutoRegistrationSchema>

export const RemoveHookSchema = z.boolean()

export type RemoveHook = z.infer<typeof RemoveHookSchema>

export const RemoveThingFromBillingGroupRequestSchema = z.object({
  billingGroupName: z
    .intersection(
      BillingGroupNameSchema,
      z.any().meta({ description: 'The name of the billing group.' }),
    )
    .exactOptional(),
  billingGroupArn: z
    .intersection(
      BillingGroupArnSchema,
      z.any().meta({ description: 'The ARN of the billing group.' }),
    )
    .exactOptional(),
  thingName: z
    .intersection(
      ThingNameSchema,
      z.any().meta({ description: 'The name of the thing to be removed from the billing group.' }),
    )
    .exactOptional(),
  thingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to be removed from the billing group.' }),
    )
    .exactOptional(),
})

export type RemoveThingFromBillingGroupRequest = z.infer<
  typeof RemoveThingFromBillingGroupRequestSchema
>

export const RemoveThingFromThingGroupRequestSchema = z.object({
  thingGroupName: z
    .intersection(ThingGroupNameSchema, z.any().meta({ description: 'The group name.' }))
    .exactOptional(),
  thingGroupArn: z
    .intersection(ThingGroupArnSchema, z.any().meta({ description: 'The group ARN.' }))
    .exactOptional(),
  thingName: z
    .intersection(
      ThingNameSchema,
      z.any().meta({ description: 'The name of the thing to remove from the group.' }),
    )
    .exactOptional(),
  thingArn: z
    .intersection(
      ThingArnSchema,
      z.any().meta({ description: 'The ARN of the thing to remove from the group.' }),
    )
    .exactOptional(),
})

export type RemoveThingFromThingGroupRequest = z.infer<
  typeof RemoveThingFromThingGroupRequestSchema
>

export const RemoveThingTypeSchema = z.boolean()

export type RemoveThingType = z.infer<typeof RemoveThingTypeSchema>

export const ReplaceTopicRuleRequestSchema = z
  .object({
    topicRulePayload: z.intersection(
      TopicRulePayloadSchema,
      z.any().meta({ description: 'The rule payload.' }),
    ),
  })
  .meta({ description: 'The input for the ReplaceTopicRule operation.' })

export type ReplaceTopicRuleRequest = z.infer<typeof ReplaceTopicRuleRequestSchema>

export const ResourceLogicalIdSchema = z.string()

export type ResourceLogicalId = z.infer<typeof ResourceLogicalIdSchema>

export const SearchIndexRequestSchema = z.object({
  indexName: z
    .intersection(IndexNameSchema, z.any().meta({ description: 'The search index name.' }))
    .exactOptional(),
  queryString: z.intersection(
    QueryStringSchema,
    z
      .any()
      .meta({
        description:
          'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      QueryMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return at one time.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
    .exactOptional(),
})

export type SearchIndexRequest = z.infer<typeof SearchIndexRequestSchema>

export const SetDefaultAuthorizerRequestSchema = z.object({
  authorizerName: z.intersection(
    AuthorizerNameSchema,
    z.any().meta({ description: 'The authorizer name.' }),
  ),
})

export type SetDefaultAuthorizerRequest = z.infer<typeof SetDefaultAuthorizerRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the SetDefaultPolicyVersion operation.' })

export type SetDefaultPolicyVersionRequest = z.infer<typeof SetDefaultPolicyVersionRequestSchema>

export const SetLoggingOptionsRequestSchema = z
  .object({
    loggingOptionsPayload: z.intersection(
      LoggingOptionsPayloadSchema,
      z.any().meta({ description: 'The logging options payload.' }),
    ),
  })
  .meta({ description: 'The input for the SetLoggingOptions operation.' })

export type SetLoggingOptionsRequest = z.infer<typeof SetLoggingOptionsRequestSchema>

export const SetV2LoggingLevelRequestSchema = z.object({
  logTarget: z.intersection(LogTargetSchema, z.any().meta({ description: 'The log target.' })),
  logLevel: z.intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' })),
})

export type SetV2LoggingLevelRequest = z.infer<typeof SetV2LoggingLevelRequestSchema>

export const SetV2LoggingOptionsRequestSchema = z.object({
  roleArn: z
    .intersection(
      AwsArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' }),
    )
    .exactOptional(),
  defaultLogLevel: z
    .intersection(LogLevelSchema, z.any().meta({ description: 'The default logging level.' }))
    .exactOptional(),
  disableAllLogs: z
    .intersection(
      DisableAllLogsSchema,
      z.any().meta({ description: 'If true all logs are disabled. The default is false.' }),
    )
    .exactOptional(),
})

export type SetV2LoggingOptionsRequest = z.infer<typeof SetV2LoggingOptionsRequestSchema>

export const StartAuditMitigationActionsTaskRequestSchema = z.object({
  target: z.intersection(
    AuditMitigationActionsTaskTargetSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the audit findings to which the mitigation actions are applied. You can apply them to a type of audit check, to all findings from an audit, or to a specific set of findings.',
      }),
  ),
  auditCheckToActionsMapping: z.intersection(
    AuditCheckToActionsMappingSchema,
    z
      .any()
      .meta({
        description:
          'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
      }),
  ),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
      }),
  ),
})

export type StartAuditMitigationActionsTaskRequest = z.infer<
  typeof StartAuditMitigationActionsTaskRequestSchema
>

export const StartDetectMitigationActionsTaskRequestSchema = z.object({
  target: z.intersection(
    DetectMitigationActionsTaskTargetSchema,
    z
      .any()
      .meta({
        description:
          ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
      }),
  ),
  actions: z.intersection(
    DetectMitigationActionsToExecuteListSchema,
    z
      .any()
      .meta({
        description: ' The actions to be performed when a device has unexpected behavior. ',
      }),
  ),
  violationEventOccurrenceRange: z
    .intersection(
      ViolationEventOccurrenceRangeSchema,
      z
        .any()
        .meta({
          description: ' Specifies the time period of which violation events occurred between. ',
        }),
    )
    .exactOptional(),
  includeOnlyActiveViolations: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: ' Specifies to list only active violations. ' }),
    )
    .exactOptional(),
  includeSuppressedAlerts: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: ' Specifies to include suppressed alerts. ' }),
    )
    .exactOptional(),
  clientRequestToken: z.intersection(
    ClientRequestTokenSchema,
    z
      .any()
      .meta({
        description:
          ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
  ),
})

export type StartDetectMitigationActionsTaskRequest = z.infer<
  typeof StartDetectMitigationActionsTaskRequestSchema
>

export const StartOnDemandAuditTaskRequestSchema = z.object({
  targetCheckNames: z.intersection(
    TargetAuditCheckNamesSchema,
    z
      .any()
      .meta({
        description:
          'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
      }),
  ),
})

export type StartOnDemandAuditTaskRequest = z.infer<typeof StartOnDemandAuditTaskRequestSchema>

export const StartThingRegistrationTaskRequestSchema = z.object({
  templateBody: z.intersection(
    TemplateBodySchema,
    z.any().meta({ description: 'The provisioning template.' }),
  ),
  inputFileBucket: z.intersection(
    RegistryS3BucketNameSchema,
    z.any().meta({ description: 'The S3 bucket that contains the input file.' }),
  ),
  inputFileKey: z.intersection(
    RegistryS3KeyNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z.any().meta({ description: 'The IAM role ARN that grants permission the input file.' }),
  ),
})

export type StartThingRegistrationTaskRequest = z.infer<
  typeof StartThingRegistrationTaskRequestSchema
>

export const StopThingRegistrationTaskRequestSchema = z.object({})

export type StopThingRegistrationTaskRequest = z.infer<
  typeof StopThingRegistrationTaskRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The ARN of the resource.' }),
  ),
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The new or modified tags for the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestAuthorizationRequestSchema = z.object({
  principal: z
    .intersection(
      PrincipalSchema,
      z
        .any()
        .meta({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        }),
    )
    .exactOptional(),
  cognitoIdentityPoolId: z
    .intersection(
      CognitoIdentityPoolIdSchema,
      z.any().meta({ description: 'The Cognito identity pool ID.' }),
    )
    .exactOptional(),
  authInfos: z.intersection(
    AuthInfosSchema,
    z
      .any()
      .meta({
        description:
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
      }),
  ),
  policyNamesToAdd: z
    .intersection(
      PolicyNamesSchema,
      z
        .any()
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        }),
    )
    .exactOptional(),
  policyNamesToSkip: z
    .intersection(
      PolicyNamesSchema,
      z
        .any()
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        }),
    )
    .exactOptional(),
})

export type TestAuthorizationRequest = z.infer<typeof TestAuthorizationRequestSchema>

export const TokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(6144)

export type Token = z.infer<typeof TokenSchema>

export const TokenSignatureSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/]+={0,2}/)
  .min(1)
  .max(2560)

export type TokenSignature = z.infer<typeof TokenSignatureSchema>

export const TlsContextSchema = z
  .object({
    serverName: z
      .intersection(
        ServerNameSchema,
        z
          .any()
          .meta({
            description:
              'The value of the <code>serverName</code> key in a TLS authorization request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the TLS context to use for the test authorizer request.' })

export type TlsContext = z.infer<typeof TlsContextSchema>

export const TestInvokeAuthorizerRequestSchema = z.object({
  token: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'The token returned by your custom authentication service.' }),
    )
    .exactOptional(),
  tokenSignature: z
    .intersection(
      TokenSignatureSchema,
      z
        .any()
        .meta({
          description:
            "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
        }),
    )
    .exactOptional(),
  httpContext: z
    .intersection(
      HttpContextSchema,
      z.any().meta({ description: 'Specifies a test HTTP authorization request.' }),
    )
    .exactOptional(),
  mqttContext: z
    .intersection(
      MqttContextSchema,
      z.any().meta({ description: 'Specifies a test MQTT authorization request.' }),
    )
    .exactOptional(),
  tlsContext: z
    .intersection(
      TlsContextSchema,
      z.any().meta({ description: 'Specifies a test TLS authorization request.' }),
    )
    .exactOptional(),
})

export type TestInvokeAuthorizerRequest = z.infer<typeof TestInvokeAuthorizerRequestSchema>

export const ThingGroupListSchema = z.array(ThingGroupNameSchema)

export type ThingGroupList = z.infer<typeof ThingGroupListSchema>

export const TransferCertificateRequestSchema = z
  .object({
    transferMessage: z
      .intersection(MessageSchema, z.any().meta({ description: 'The transfer message.' }))
      .exactOptional(),
  })
  .meta({ description: 'The input for the TransferCertificate operation.' })

export type TransferCertificateRequest = z.infer<typeof TransferCertificateRequestSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    ResourceArnSchema,
    z.any().meta({ description: 'The ARN of the resource.' }),
  ),
  tagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccountAuditConfigurationRequestSchema = z.object({
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
        }),
    )
    .exactOptional(),
  auditNotificationTargetConfigurations: z
    .intersection(
      AuditNotificationTargetConfigurationsSchema,
      z
        .any()
        .meta({
          description: 'Information about the targets to which audit notifications are sent.',
        }),
    )
    .exactOptional(),
  auditCheckConfigurations: z
    .intersection(
      AuditCheckConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateAccountAuditConfigurationRequest = z.infer<
  typeof UpdateAccountAuditConfigurationRequestSchema
>

export const UpdateAuditSuppressionRequestSchema = z.object({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
  expirationDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
        }),
    )
    .exactOptional(),
  suppressIndefinitely: z
    .intersection(
      SuppressIndefinitelySchema,
      z
        .any()
        .meta({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
    )
    .exactOptional(),
  description: z
    .intersection(
      AuditDescriptionSchema,
      z.any().meta({ description: ' The description of the audit suppression. ' }),
    )
    .exactOptional(),
})

export type UpdateAuditSuppressionRequest = z.infer<typeof UpdateAuditSuppressionRequestSchema>

export const UpdateAuthorizerRequestSchema = z.object({
  authorizerFunctionArn: z
    .intersection(
      AuthorizerFunctionArnSchema,
      z.any().meta({ description: "The ARN of the authorizer's Lambda function." }),
    )
    .exactOptional(),
  tokenKeyName: z
    .intersection(
      TokenKeyNameSchema,
      z.any().meta({ description: 'The key used to extract the token from the HTTP headers. ' }),
    )
    .exactOptional(),
  tokenSigningPublicKeys: z
    .intersection(
      PublicKeyMapSchema,
      z.any().meta({ description: 'The public keys used to verify the token signature.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      AuthorizerStatusSchema,
      z.any().meta({ description: 'The status of the update authorizer request.' }),
    )
    .exactOptional(),
  enableCachingForHttp: z
    .intersection(
      EnableCachingForHttpSchema,
      z
        .any()
        .meta({
          description:
            'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
        }),
    )
    .exactOptional(),
})

export type UpdateAuthorizerRequest = z.infer<typeof UpdateAuthorizerRequestSchema>

export const UpdateBillingGroupRequestSchema = z.object({
  billingGroupProperties: z.intersection(
    BillingGroupPropertiesSchema,
    z.any().meta({ description: 'The properties of the billing group.' }),
  ),
  expectedVersion: z
    .intersection(
      OptionalVersionSchema,
      z
        .any()
        .meta({
          description:
            'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateBillingGroupRequest = z.infer<typeof UpdateBillingGroupRequestSchema>

export const UpdateCACertificateRequestSchema = z
  .object({
    registrationConfig: z
      .intersection(
        RegistrationConfigSchema,
        z.any().meta({ description: 'Information about the registration configuration.' }),
      )
      .exactOptional(),
    removeAutoRegistration: z
      .intersection(
        RemoveAutoRegistrationSchema,
        z.any().meta({ description: 'If true, removes auto registration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input to the UpdateCACertificate operation.' })

export type UpdateCACertificateRequest = z.infer<typeof UpdateCACertificateRequestSchema>

export const UpdateCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the UpdateCertificate operation.' })

export type UpdateCertificateRequest = z.infer<typeof UpdateCertificateRequestSchema>

export const UpdateCustomMetricRequestSchema = z.object({
  displayName: z.intersection(
    CustomMetricDisplayNameSchema,
    z
      .any()
      .meta({
        description:
          " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
      }),
  ),
})

export type UpdateCustomMetricRequest = z.infer<typeof UpdateCustomMetricRequestSchema>

export const UpdateDimensionRequestSchema = z.object({
  stringValues: z.intersection(
    DimensionStringValuesSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
  ),
})

export type UpdateDimensionRequest = z.infer<typeof UpdateDimensionRequestSchema>

export const UpdateDomainConfigurationRequestSchema = z.object({
  authorizerConfig: z
    .intersection(
      AuthorizerConfigSchema,
      z
        .any()
        .meta({ description: 'An object that specifies the authorization service for a domain.' }),
    )
    .exactOptional(),
  domainConfigurationStatus: z
    .intersection(
      DomainConfigurationStatusSchema,
      z
        .any()
        .meta({ description: 'The status to which the domain configuration should be updated.' }),
    )
    .exactOptional(),
  removeAuthorizerConfig: z
    .intersection(
      RemoveAuthorizerConfigSchema,
      z.any().meta({ description: 'Removes the authorization configuration from a domain.' }),
    )
    .exactOptional(),
})

export type UpdateDomainConfigurationRequest = z.infer<
  typeof UpdateDomainConfigurationRequestSchema
>

export const UpdateDynamicThingGroupRequestSchema = z.object({
  thingGroupProperties: z.intersection(
    ThingGroupPropertiesSchema,
    z.any().meta({ description: 'The dynamic thing group properties to update.' }),
  ),
  expectedVersion: z
    .intersection(
      OptionalVersionSchema,
      z.any().meta({ description: 'The expected version of the dynamic thing group to update.' }),
    )
    .exactOptional(),
  indexName: z
    .intersection(
      IndexNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        }),
    )
    .exactOptional(),
  queryString: z
    .intersection(
      QueryStringSchema,
      z.any().meta({ description: 'The dynamic thing group search query string to update.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(
      QueryVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type UpdateDynamicThingGroupRequest = z.infer<typeof UpdateDynamicThingGroupRequestSchema>

export const UpdateEventConfigurationsRequestSchema = z.object({
  eventConfigurations: z
    .intersection(
      EventConfigurationsSchema,
      z.any().meta({ description: 'The new event configuration values.' }),
    )
    .exactOptional(),
})

export type UpdateEventConfigurationsRequest = z.infer<
  typeof UpdateEventConfigurationsRequestSchema
>

export const UpdateFleetMetricRequestSchema = z.object({
  queryString: z
    .intersection(QueryStringSchema, z.any().meta({ description: 'The search query string.' }))
    .exactOptional(),
  aggregationType: z
    .intersection(
      AggregationTypeSchema,
      z.any().meta({ description: 'The type of the aggregation query.' }),
    )
    .exactOptional(),
  period: z
    .intersection(
      FleetMetricPeriodSchema,
      z
        .any()
        .meta({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
    )
    .exactOptional(),
  aggregationField: z
    .intersection(AggregationFieldSchema, z.any().meta({ description: 'The field to aggregate.' }))
    .exactOptional(),
  description: z
    .intersection(
      FleetMetricDescriptionSchema,
      z.any().meta({ description: 'The description of the fleet metric.' }),
    )
    .exactOptional(),
  queryVersion: z
    .intersection(QueryVersionSchema, z.any().meta({ description: 'The version of the query.' }))
    .exactOptional(),
  indexName: z.intersection(
    IndexNameSchema,
    z.any().meta({ description: 'The name of the index to search.' }),
  ),
  unit: z
    .intersection(
      FleetMetricUnitSchema,
      z
        .any()
        .meta({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        }),
    )
    .exactOptional(),
  expectedVersion: z
    .intersection(
      OptionalVersionSchema,
      z
        .any()
        .meta({ description: 'The expected version of the fleet metric record in the registry.' }),
    )
    .exactOptional(),
})

export type UpdateFleetMetricRequest = z.infer<typeof UpdateFleetMetricRequestSchema>

export const UpdateIndexingConfigurationRequestSchema = z.object({
  thingIndexingConfiguration: z
    .intersection(
      ThingIndexingConfigurationSchema,
      z.any().meta({ description: 'Thing indexing configuration.' }),
    )
    .exactOptional(),
  thingGroupIndexingConfiguration: z
    .intersection(
      ThingGroupIndexingConfigurationSchema,
      z.any().meta({ description: 'Thing group indexing configuration.' }),
    )
    .exactOptional(),
})

export type UpdateIndexingConfigurationRequest = z.infer<
  typeof UpdateIndexingConfigurationRequestSchema
>

export const UpdateJobRequestSchema = z.object({
  description: z
    .intersection(
      JobDescriptionSchema,
      z.any().meta({ description: 'A short text description of the job.' }),
    )
    .exactOptional(),
  presignedUrlConfig: z
    .intersection(
      PresignedUrlConfigSchema,
      z.any().meta({ description: 'Configuration information for pre-signed S3 URLs.' }),
    )
    .exactOptional(),
  jobExecutionsRolloutConfig: z
    .intersection(
      JobExecutionsRolloutConfigSchema,
      z.any().meta({ description: 'Allows you to create a staged rollout of the job.' }),
    )
    .exactOptional(),
  abortConfig: z
    .intersection(
      AbortConfigSchema,
      z.any().meta({ description: 'Allows you to create criteria to abort a job.' }),
    )
    .exactOptional(),
  timeoutConfig: z
    .intersection(
      TimeoutConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>. ',
        }),
    )
    .exactOptional(),
  jobExecutionsRetryConfig: z
    .intersection(
      JobExecutionsRetryConfigSchema,
      z.any().meta({ description: 'Allows you to create the criteria to retry a job.' }),
    )
    .exactOptional(),
})

export type UpdateJobRequest = z.infer<typeof UpdateJobRequestSchema>

export const UpdateMitigationActionRequestSchema = z.object({
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the IAM role that is used to apply the mitigation action.',
        }),
    )
    .exactOptional(),
  actionParams: z
    .intersection(
      MitigationActionParamsSchema,
      z
        .any()
        .meta({ description: 'Defines the type of action and the parameters for that action.' }),
    )
    .exactOptional(),
})

export type UpdateMitigationActionRequest = z.infer<typeof UpdateMitigationActionRequestSchema>

export const UpdateProvisioningTemplateRequestSchema = z.object({
  description: z
    .intersection(
      TemplateDescriptionSchema,
      z.any().meta({ description: 'The description of the provisioning template.' }),
    )
    .exactOptional(),
  enabled: z
    .intersection(
      EnabledSchema,
      z.any().meta({ description: 'True to enable the provisioning template, otherwise false.' }),
    )
    .exactOptional(),
  defaultVersionId: z
    .intersection(
      TemplateVersionIdSchema,
      z.any().meta({ description: 'The ID of the default provisioning template version.' }),
    )
    .exactOptional(),
  provisioningRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        }),
    )
    .exactOptional(),
  preProvisioningHook: z
    .intersection(
      ProvisioningHookSchema,
      z
        .any()
        .meta({
          description:
            'Updates the pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
        }),
    )
    .exactOptional(),
  removePreProvisioningHook: z
    .intersection(
      RemoveHookSchema,
      z.any().meta({ description: 'Removes pre-provisioning hook template.' }),
    )
    .exactOptional(),
})

export type UpdateProvisioningTemplateRequest = z.infer<
  typeof UpdateProvisioningTemplateRequestSchema
>

export const UpdateRoleAliasRequestSchema = z.object({
  roleArn: z
    .intersection(RoleArnSchema, z.any().meta({ description: 'The role ARN.' }))
    .exactOptional(),
  credentialDurationSeconds: z
    .intersection(
      CredentialDurationSecondsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateRoleAliasRequest = z.infer<typeof UpdateRoleAliasRequestSchema>

export const UpdateScheduledAuditRequestSchema = z.object({
  frequency: z
    .intersection(
      AuditFrequencySchema,
      z
        .any()
        .meta({
          description:
            'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        }),
    )
    .exactOptional(),
  dayOfMonth: z
    .intersection(
      DayOfMonthSchema,
      z
        .any()
        .meta({
          description:
            'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
        }),
    )
    .exactOptional(),
  dayOfWeek: z
    .intersection(
      DayOfWeekSchema,
      z
        .any()
        .meta({
          description:
            'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        }),
    )
    .exactOptional(),
  targetCheckNames: z
    .intersection(
      TargetAuditCheckNamesSchema,
      z
        .any()
        .meta({
          description:
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        }),
    )
    .exactOptional(),
})

export type UpdateScheduledAuditRequest = z.infer<typeof UpdateScheduledAuditRequestSchema>

export const UpdateSecurityProfileRequestSchema = z.object({
  securityProfileDescription: z
    .intersection(
      SecurityProfileDescriptionSchema,
      z.any().meta({ description: 'A description of the security profile.' }),
    )
    .exactOptional(),
  behaviors: z
    .intersection(
      BehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
    )
    .exactOptional(),
  alertTargets: z
    .intersection(
      AlertTargetsSchema,
      z
        .any()
        .meta({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
    )
    .exactOptional(),
  additionalMetricsToRetain: z
    .intersection(
      AdditionalMetricsToRetainListSchema,
      z
        .any()
        .meta({
          description:
            "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
    )
    .exactOptional(),
  additionalMetricsToRetainV2: z
    .intersection(
      AdditionalMetricsToRetainV2ListSchema,
      z
        .any()
        .meta({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
    )
    .exactOptional(),
  deleteBehaviors: z
    .intersection(
      DeleteBehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
        }),
    )
    .exactOptional(),
  deleteAlertTargets: z
    .intersection(
      DeleteAlertTargetsSchema,
      z
        .any()
        .meta({
          description:
            'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
        }),
    )
    .exactOptional(),
  deleteAdditionalMetricsToRetain: z
    .intersection(
      DeleteAdditionalMetricsToRetainSchema,
      z
        .any()
        .meta({
          description:
            'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
        }),
    )
    .exactOptional(),
})

export type UpdateSecurityProfileRequest = z.infer<typeof UpdateSecurityProfileRequestSchema>

export const UpdateStreamRequestSchema = z.object({
  description: z
    .intersection(
      StreamDescriptionSchema,
      z.any().meta({ description: 'The description of the stream.' }),
    )
    .exactOptional(),
  files: z
    .intersection(
      StreamFilesSchema,
      z.any().meta({ description: 'The files associated with the stream.' }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'An IAM role that allows the IoT service principal assumes to access your S3 files.',
        }),
    )
    .exactOptional(),
})

export type UpdateStreamRequest = z.infer<typeof UpdateStreamRequestSchema>

export const UpdateThingGroupRequestSchema = z.object({
  thingGroupProperties: z.intersection(
    ThingGroupPropertiesSchema,
    z.any().meta({ description: 'The thing group properties.' }),
  ),
  expectedVersion: z
    .intersection(
      OptionalVersionSchema,
      z
        .any()
        .meta({
          description:
            'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
        }),
    )
    .exactOptional(),
})

export type UpdateThingGroupRequest = z.infer<typeof UpdateThingGroupRequestSchema>

export const UpdateThingGroupsForThingRequestSchema = z.object({
  thingName: z
    .intersection(
      ThingNameSchema,
      z.any().meta({ description: 'The thing whose group memberships will be updated.' }),
    )
    .exactOptional(),
  thingGroupsToAdd: z
    .intersection(
      ThingGroupListSchema,
      z.any().meta({ description: 'The groups to which the thing will be added.' }),
    )
    .exactOptional(),
  thingGroupsToRemove: z
    .intersection(
      ThingGroupListSchema,
      z.any().meta({ description: 'The groups from which the thing will be removed.' }),
    )
    .exactOptional(),
  overrideDynamicGroups: z
    .intersection(
      OverrideDynamicGroupsSchema,
      z
        .any()
        .meta({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        }),
    )
    .exactOptional(),
})

export type UpdateThingGroupsForThingRequest = z.infer<
  typeof UpdateThingGroupsForThingRequestSchema
>

export const UpdateThingRequestSchema = z
  .object({
    thingTypeName: z
      .intersection(
        ThingTypeNameSchema,
        z.any().meta({ description: 'The name of the thing type.' }),
      )
      .exactOptional(),
    attributePayload: z
      .intersection(
        AttributePayloadSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of thing attributes, a JSON string containing name-value pairs. For example:</p> <p> <code>{\\"attributes\\":{\\"name1\\":\\"value2\\"}}</code> </p> <p>This data is used to add new attributes or update existing attributes.</p>',
          }),
      )
      .exactOptional(),
    expectedVersion: z
      .intersection(
        OptionalVersionSchema,
        z
          .any()
          .meta({
            description:
              'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
          }),
      )
      .exactOptional(),
    removeThingType: z
      .intersection(
        RemoveThingTypeSchema,
        z
          .any()
          .meta({
            description:
              'Remove a thing type association. If <b>true</b>, the association is removed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The input for the UpdateThing operation.' })

export type UpdateThingRequest = z.infer<typeof UpdateThingRequestSchema>

export const UpdateTopicRuleDestinationRequestSchema = z.object({
  arn: z.intersection(
    AwsArnSchema,
    z.any().meta({ description: 'The ARN of the topic rule destination.' }),
  ),
  status: z.intersection(
    TopicRuleDestinationStatusSchema,
    z
      .any()
      .meta({
        description:
          '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
      }),
  ),
})

export type UpdateTopicRuleDestinationRequest = z.infer<
  typeof UpdateTopicRuleDestinationRequestSchema
>

export const ValidateSecurityProfileBehaviorsRequestSchema = z.object({
  behaviors: z.intersection(
    BehaviorsSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      }),
  ),
})

export type ValidateSecurityProfileBehaviorsRequest = z.infer<
  typeof ValidateSecurityProfileBehaviorsRequestSchema
>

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

export const patchAcceptCertificateTransferCertificateIdHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({ setAsActive: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const putBillingGroupsAddThingToBillingGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
      })
      .exactOptional(),
    billingGroupArn: z
      .string()
      .meta({ description: 'The ARN of the billing group.' })
      .exactOptional(),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing to be added to the billing group.' })
      .exactOptional(),
    thingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to be added to the billing group.' })
      .exactOptional(),
  }),
  response: AddThingToBillingGroupResponseSchema,
})

export const getBillingGroupsBillingGroupNameHandler = defineHandler({
  param: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeBillingGroupResponseSchema,
})

export const postBillingGroupsBillingGroupNameHandler = defineHandler({
  param: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    billingGroupProperties: z
      .object({
        billingGroupDescription: z
          .intersection(
            BillingGroupDescriptionSchema,
            z.any().meta({ description: 'The description of the billing group.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The properties of a billing group.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage the billing group.' })
      .exactOptional(),
  }),
  response: CreateBillingGroupResponseSchema,
})

export const deleteBillingGroupsBillingGroupNameHandler = defineHandler({
  param: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteBillingGroupResponseSchema,
})

export const patchBillingGroupsBillingGroupNameHandler = defineHandler({
  param: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    billingGroupProperties: z
      .object({
        billingGroupDescription: z
          .intersection(
            BillingGroupDescriptionSchema,
            z.any().meta({ description: 'The description of the billing group.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The properties of a billing group.' }),
    expectedVersion: z
      .int()
      .meta({
        description:
          'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
      })
      .exactOptional(),
  }),
  response: UpdateBillingGroupResponseSchema,
})

export const getBillingGroupsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    namePrefixFilter: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListBillingGroupsResponseSchema,
})

export const getBillingGroupsBillingGroupNameThingsHandler = defineHandler({
  param: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingsInBillingGroupResponseSchema,
})

export const putBillingGroupsRemoveThingFromBillingGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the billing group.' })
      .exactOptional(),
    billingGroupArn: z
      .string()
      .meta({ description: 'The ARN of the billing group.' })
      .exactOptional(),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing to be removed from the billing group.' })
      .exactOptional(),
    thingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to be removed from the billing group.' })
      .exactOptional(),
  }),
  response: RemoveThingFromBillingGroupResponseSchema,
})

export const putThingGroupsAddThingToThingGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the group to which you are adding a thing.' })
      .exactOptional(),
    thingGroupArn: z
      .string()
      .meta({ description: 'The ARN of the group to which you are adding a thing.' })
      .exactOptional(),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing to add to a group.' })
      .exactOptional(),
    thingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to add to a group.' })
      .exactOptional(),
    overrideDynamicGroups: z
      .boolean()
      .meta({
        description:
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      })
      .exactOptional(),
  }),
  response: AddThingToThingGroupResponseSchema,
})

export const getThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeThingGroupResponseSchema,
})

export const postThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    parentGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the parent thing group.' })
      .exactOptional(),
    thingGroupProperties: z
      .object({
        thingGroupDescription: z
          .intersection(
            ThingGroupDescriptionSchema,
            z.any().meta({ description: 'The thing group description.' }),
          )
          .exactOptional(),
        attributePayload: z
          .intersection(
            AttributePayloadSchema,
            z.any().meta({ description: 'The thing group attributes in JSON format.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Thing group properties.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage the thing group.' })
      .exactOptional(),
  }),
  response: CreateThingGroupResponseSchema,
})

export const deleteThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteThingGroupResponseSchema,
})

export const patchThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingGroupProperties: z
      .object({
        thingGroupDescription: z
          .intersection(
            ThingGroupDescriptionSchema,
            z.any().meta({ description: 'The thing group description.' }),
          )
          .exactOptional(),
        attributePayload: z
          .intersection(
            AttributePayloadSchema,
            z.any().meta({ description: 'The thing group attributes in JSON format.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Thing group properties.' }),
    expectedVersion: z
      .int()
      .meta({
        description:
          'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
      })
      .exactOptional(),
  }),
  response: UpdateThingGroupResponseSchema,
})

export const getThingGroupsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    parentGroup: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    namePrefixFilter: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    recursive: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingGroupsResponseSchema,
})

export const getThingGroupsThingGroupNameThingsHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    recursive: z.stringbool().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingsInThingGroupResponseSchema,
})

export const putThingGroupsRemoveThingFromThingGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The group name.' })
      .exactOptional(),
    thingGroupArn: z.string().meta({ description: 'The group ARN.' }).exactOptional(),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing to remove from the group.' })
      .exactOptional(),
    thingArn: z
      .string()
      .meta({ description: 'The ARN of the thing to remove from the group.' })
      .exactOptional(),
  }),
  response: RemoveThingFromThingGroupResponseSchema,
})

export const putThingGroupsUpdateThingGroupsForThingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The thing whose group memberships will be updated.' })
      .exactOptional(),
    thingGroupsToAdd: z
      .array(ThingGroupNameSchema)
      .meta({ description: 'The groups to which the thing will be added.' })
      .exactOptional(),
    thingGroupsToRemove: z
      .array(ThingGroupNameSchema)
      .meta({ description: 'The groups from which the thing will be removed.' })
      .exactOptional(),
    overrideDynamicGroups: z
      .boolean()
      .meta({
        description:
          'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
      })
      .exactOptional(),
  }),
  response: UpdateThingGroupsForThingResponseSchema,
})

export const postJobsJobIdTargetsHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    targets: z
      .array(TargetArnSchema)
      .min(1)
      .meta({ description: 'A list of thing group ARNs that define the targets of the job.' }),
    comment: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({
        description:
          'An optional comment string describing why the job was associated with the targets.',
      })
      .exactOptional(),
  }),
  response: AssociateTargetsWithJobResponseSchema,
})

export const putJobsJobIdCancelHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    reasonCode: z
      .string()
      .regex(/[\p{Upper}\p{Digit}_]+/u)
      .max(128)
      .meta({
        description: '(Optional)A reason code string that explains why the job was canceled.',
      })
      .exactOptional(),
    comment: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'An optional comment string describing why the job was canceled.' })
      .exactOptional(),
  }),
  response: CancelJobResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeJobResponseSchema,
})

export const putJobsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    targets: z
      .array(TargetArnSchema)
      .min(1)
      .meta({ description: 'A list of things and thing groups to which the job should be sent.' }),
    documentSource: z
      .string()
      .min(1)
      .max(1350)
      .meta({
        description:
          "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
      })
      .exactOptional(),
    document: z
      .string()
      .max(32768)
      .meta({
        description:
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'A short text description of the job.' })
      .exactOptional(),
    presignedUrlConfig: z
      .object({
        roleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
              }),
          )
          .exactOptional(),
        expiresInSec: z
          .intersection(
            ExpiresInSecSchema,
            z
              .any()
              .meta({
                description:
                  'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration for pre-signed S3 URLs.' })
      .exactOptional(),
    targetSelection: z
      .enum(['CONTINUOUS', 'SNAPSHOT'])
      .meta({
        description:
          '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
      })
      .exactOptional(),
    jobExecutionsRolloutConfig: z
      .object({
        maximumPerMinute: z
          .intersection(
            MaxJobExecutionsPerMinSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
              }),
          )
          .exactOptional(),
        exponentialRate: z
          .intersection(
            ExponentialRolloutRateSchema,
            z
              .any()
              .meta({
                description:
                  'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Allows you to create a staged rollout of a job.' })
      .exactOptional(),
    abortConfig: z
      .object({
        criteriaList: z
          .intersection(
            AbortCriteriaListSchema,
            z
              .any()
              .meta({
                description: 'The list of criteria that determine when and how to abort the job.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The criteria that determine when and how a job abort takes place.' })
      .exactOptional(),
    timeoutConfig: z
      .object({
        inProgressTimeoutInMinutes: z
          .intersection(
            InProgressTimeoutInMinutesSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage the job.' })
      .exactOptional(),
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .meta({
        description:
          '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
      })
      .exactOptional(),
    jobTemplateArn: z
      .string()
      .regex(/^arn:[!-~]+$/)
      .min(1)
      .max(1600)
      .meta({ description: 'The ARN of the job template used to create the job.' })
      .exactOptional(),
    jobExecutionsRetryConfig: z
      .object({
        criteriaList: z
          .intersection(
            RetryCriteriaListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of criteria that determines how many retries are allowed for each failure type for a job.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration that determines how many retries are allowed for each failure type for a job.',
      })
      .exactOptional(),
    documentParameters: z
      .record(z.string(), ParameterValueSchema)
      .meta({
        description:
          "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
      })
      .exactOptional(),
    schedulingConfig: z
      .object({
        startTime: z
          .intersection(
            StringDateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
              }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            StringDateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
              }),
          )
          .exactOptional(),
        endBehavior: z
          .intersection(
            JobEndBehaviorSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
              }),
          )
          .exactOptional(),
        maintenanceWindows: z
          .intersection(
            MaintenanceWindowsSchema,
            z
              .any()
              .meta({
                description:
                  'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
      })
      .exactOptional(),
  }),
  response: CreateJobResponseSchema,
})

export const deleteJobsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    force: z.stringbool().exactOptional(),
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchJobsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'A short text description of the job.' })
      .exactOptional(),
    presignedUrlConfig: z
      .object({
        roleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
              }),
          )
          .exactOptional(),
        expiresInSec: z
          .intersection(
            ExpiresInSecSchema,
            z
              .any()
              .meta({
                description:
                  'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration for pre-signed S3 URLs.' })
      .exactOptional(),
    jobExecutionsRolloutConfig: z
      .object({
        maximumPerMinute: z
          .intersection(
            MaxJobExecutionsPerMinSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
              }),
          )
          .exactOptional(),
        exponentialRate: z
          .intersection(
            ExponentialRolloutRateSchema,
            z
              .any()
              .meta({
                description:
                  'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Allows you to create a staged rollout of a job.' })
      .exactOptional(),
    abortConfig: z
      .object({
        criteriaList: z
          .intersection(
            AbortCriteriaListSchema,
            z
              .any()
              .meta({
                description: 'The list of criteria that determine when and how to abort the job.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The criteria that determine when and how a job abort takes place.' })
      .exactOptional(),
    timeoutConfig: z
      .object({
        inProgressTimeoutInMinutes: z
          .intersection(
            InProgressTimeoutInMinutesSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      })
      .exactOptional(),
    jobExecutionsRetryConfig: z
      .object({
        criteriaList: z
          .intersection(
            RetryCriteriaListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of criteria that determines how many retries are allowed for each failure type for a job.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration that determines how many retries are allowed for each failure type for a job.',
      })
      .exactOptional(),
  }),
})

export const getJobsJobIdJobDocumentHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetJobDocumentResponseSchema,
})

export const getJobsJobIdThingsHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  query: z.object({
    status: z
      .enum([
        'QUEUED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'TIMED_OUT',
        'REJECTED',
        'REMOVED',
        'CANCELED',
      ])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListJobExecutionsForJobResponseSchema,
})

export const getJobsHandler = defineHandler({
  query: z.object({
    status: z
      .enum(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'])
      .exactOptional(),
    targetSelection: z.enum(['CONTINUOUS', 'SNAPSHOT']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    thingGroupId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const putTargetPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    target: z
      .string()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      }),
  }),
})

export const postTargetPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    target: z.string().meta({ description: 'The target from which the policy will be detached.' }),
  }),
})

export const putPrincipalPoliciesPolicyNameXAmznIotPrincipalHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-iot-principal': z.string(),
  }),
})

export const deletePrincipalPoliciesPolicyNameXAmznIotPrincipalHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-iot-principal': z.string(),
  }),
})

export const putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler =
  defineHandler({
    param: z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
    }),
    query: z.object({ securityProfileTargetArn: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: AttachSecurityProfileResponseSchema,
  })

export const deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnHandler =
  defineHandler({
    param: z.object({
      securityProfileName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128),
    }),
    query: z.object({ securityProfileTargetArn: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: DetachSecurityProfileResponseSchema,
  })

export const getSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeSecurityProfileResponseSchema,
})

export const postSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    securityProfileDescription: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1000)
      .meta({ description: 'A description of the security profile.' })
      .exactOptional(),
    behaviors: z
      .array(BehaviorSchema)
      .max(100)
      .meta({
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      })
      .exactOptional(),
    alertTargets: z
      .record(z.string(), AlertTargetSchema)
      .meta({
        description:
          'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
      })
      .exactOptional(),
    additionalMetricsToRetain: z
      .array(BehaviorMetricSchema)
      .meta({
        description:
          "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
      })
      .exactOptional(),
    additionalMetricsToRetainV2: z
      .array(MetricToRetainSchema)
      .meta({
        description:
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata that can be used to manage the security profile.' })
      .exactOptional(),
  }),
  response: CreateSecurityProfileResponseSchema,
})

export const deleteSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteSecurityProfileResponseSchema,
})

export const patchSecurityProfilesSecurityProfileNameHandler = defineHandler({
  param: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    securityProfileDescription: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1000)
      .meta({ description: 'A description of the security profile.' })
      .exactOptional(),
    behaviors: z
      .array(BehaviorSchema)
      .max(100)
      .meta({
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      })
      .exactOptional(),
    alertTargets: z
      .record(z.string(), AlertTargetSchema)
      .meta({ description: 'Where the alerts are sent. (Alerts are always sent to the console.)' })
      .exactOptional(),
    additionalMetricsToRetain: z
      .array(BehaviorMetricSchema)
      .meta({
        description:
          "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
      })
      .exactOptional(),
    additionalMetricsToRetainV2: z
      .array(MetricToRetainSchema)
      .meta({
        description:
          "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
      })
      .exactOptional(),
    deleteBehaviors: z
      .boolean()
      .meta({
        description:
          'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
      })
      .exactOptional(),
    deleteAlertTargets: z
      .boolean()
      .meta({
        description:
          'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
      })
      .exactOptional(),
    deleteAdditionalMetricsToRetain: z
      .boolean()
      .meta({
        description:
          'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
      })
      .exactOptional(),
  }),
  response: UpdateSecurityProfileResponseSchema,
})

export const getSecurityProfilesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    dimensionName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSecurityProfilesResponseSchema,
})

export const getSecurityProfilesSecurityProfileNameTargetsHandler = defineHandler({
  param: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTargetsForSecurityProfileResponseSchema,
})

export const putThingsThingNamePrincipalsXAmznPrincipalHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-principal': z.string(),
  }),
  response: AttachThingPrincipalResponseSchema,
})

export const deleteThingsThingNamePrincipalsXAmznPrincipalHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-principal': z.string(),
  }),
  response: DetachThingPrincipalResponseSchema,
})

export const putThingsThingNameJobsJobIdCancelHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    expectedVersion: z
      .int()
      .meta({
        description:
          '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
      })
      .exactOptional(),
    statusDetails: z
      .record(z.string(), DetailsValueSchema)
      .meta({
        description:
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
      })
      .exactOptional(),
  }),
})

export const getThingsThingNameHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeThingResponseSchema,
})

export const postThingsThingNameHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing type associated with the new thing.' })
      .exactOptional(),
    attributePayload: z
      .object({
        attributes: z
          .intersection(
            AttributesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
              }),
          )
          .exactOptional(),
        merge: z
          .intersection(
            FlagSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The attribute payload.' })
      .exactOptional(),
    billingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the billing group the thing will be added to.' })
      .exactOptional(),
  }),
  response: CreateThingResponseSchema,
})

export const deleteThingsThingNameHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteThingResponseSchema,
})

export const patchThingsThingNameHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the thing type.' })
      .exactOptional(),
    attributePayload: z
      .object({
        attributes: z
          .intersection(
            AttributesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
              }),
          )
          .exactOptional(),
        merge: z
          .intersection(
            FlagSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The attribute payload.' })
      .exactOptional(),
    expectedVersion: z
      .int()
      .meta({
        description:
          'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
      })
      .exactOptional(),
    removeThingType: z
      .boolean()
      .meta({
        description: 'Remove a thing type association. If <b>true</b>, the association is removed.',
      })
      .exactOptional(),
  }),
  response: UpdateThingResponseSchema,
})

export const deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
    executionNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    force: z.stringbool().exactOptional(),
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getThingsThingNameJobsJobIdHandler = defineHandler({
  param: z.object({
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    executionNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeJobExecutionResponseSchema,
})

export const getThingsThingNameJobsHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    status: z
      .enum([
        'QUEUED',
        'IN_PROGRESS',
        'SUCCEEDED',
        'FAILED',
        'TIMED_OUT',
        'REJECTED',
        'REMOVED',
        'CANCELED',
      ])
      .exactOptional(),
    namespaceId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    jobId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListJobExecutionsForThingResponseSchema,
})

export const getThingsThingNameThingGroupsHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingGroupsForThingResponseSchema,
})

export const getThingsThingNamePrincipalsHandler = defineHandler({
  param: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingPrincipalsResponseSchema,
})

export const getThingsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    attributeName: z
      .string()
      .regex(/[a-zA-Z0-9_.,@\/:#-]+/)
      .max(128)
      .exactOptional(),
    attributeValue: z
      .string()
      .regex(/[a-zA-Z0-9_.,@\/:#-]*/)
      .max(800)
      .exactOptional(),
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    usePrefixAttributeValue: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingsResponseSchema,
})

export const postThingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    templateBody: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10240)
      .meta({
        description:
          'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
      }),
    parameters: z
      .record(z.string(), ValueSchema)
      .meta({
        description:
          'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
      })
      .exactOptional(),
  }),
  response: RegisterThingResponseSchema,
})

export const putAuditMitigationactionsTasksTaskIdCancelHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelAuditMitigationActionsTaskResponseSchema,
})

export const putAuditTasksTaskIdCancelHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(40),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelAuditTaskResponseSchema,
})

export const postAuditSuppressionsCreateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' }),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: ' The epoch timestamp in seconds at which this suppression expires. ' })
      .exactOptional(),
    suppressIndefinitely: z
      .boolean()
      .meta({ description: ' Indicates whether a suppression should exist indefinitely or not. ' })
      .exactOptional(),
    description: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1000)
      .meta({ description: ' The description of the audit suppression. ' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
  }),
  response: CreateAuditSuppressionResponseSchema,
})

export const getAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: z.object({
    scheduledAuditName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeScheduledAuditResponseSchema,
})

export const postAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: z.object({
    scheduledAuditName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    frequency: z
      .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
      .meta({
        description:
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      }),
    dayOfMonth: z
      .string()
      .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
      .meta({
        description:
          'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
      })
      .exactOptional(),
    dayOfWeek: z
      .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
      .meta({
        description:
          'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
      })
      .exactOptional(),
    targetCheckNames: z
      .array(AuditCheckNameSchema)
      .meta({
        description:
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata that can be used to manage the scheduled audit.' })
      .exactOptional(),
  }),
  response: CreateScheduledAuditResponseSchema,
})

export const deleteAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: z.object({
    scheduledAuditName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteScheduledAuditResponseSchema,
})

export const patchAuditScheduledauditsScheduledAuditNameHandler = defineHandler({
  param: z.object({
    scheduledAuditName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    frequency: z
      .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
      .meta({
        description:
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      })
      .exactOptional(),
    dayOfMonth: z
      .string()
      .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
      .meta({
        description:
          'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
      })
      .exactOptional(),
    dayOfWeek: z
      .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
      .meta({
        description:
          'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
      })
      .exactOptional(),
    targetCheckNames: z
      .array(AuditCheckNameSchema)
      .meta({
        description:
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      })
      .exactOptional(),
  }),
  response: UpdateScheduledAuditResponseSchema,
})

export const getAuditConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAccountAuditConfigurationResponseSchema,
})

export const deleteAuditConfigurationHandler = defineHandler({
  query: z.object({ deleteScheduledAudits: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAccountAuditConfigurationResponseSchema,
})

export const patchAuditConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
      })
      .exactOptional(),
    auditNotificationTargetConfigurations: z
      .record(z.string(), AuditNotificationTargetSchema)
      .meta({ description: 'Information about the targets to which audit notifications are sent.' })
      .exactOptional(),
    auditCheckConfigurations: z
      .record(z.string(), AuditCheckConfigurationSchema)
      .meta({
        description:
          "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
      })
      .exactOptional(),
  }),
  response: UpdateAccountAuditConfigurationResponseSchema,
})

export const postAuditSuppressionsDeleteHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' }),
  }),
  response: DeleteAuditSuppressionResponseSchema,
})

export const getAuditFindingsFindingIdHandler = defineHandler({
  param: z.object({
    findingId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAuditFindingResponseSchema,
})

export const getAuditMitigationactionsTasksTaskIdHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAuditMitigationActionsTaskResponseSchema,
})

export const postAuditMitigationactionsTasksTaskIdHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    target: z
      .object({
        auditTaskId: z
          .intersection(
            AuditTaskIdSchema,
            z
              .any()
              .meta({
                description:
                  'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
              }),
          )
          .exactOptional(),
        findingIds: z
          .intersection(
            FindingIdsSchema,
            z
              .any()
              .meta({
                description:
                  'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
              }),
          )
          .exactOptional(),
        auditCheckToReasonCodeFilter: z
          .intersection(
            AuditCheckToReasonCodeFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
      }),
    auditCheckToActionsMapping: z
      .record(z.string(), MitigationActionNameListSchema)
      .meta({
        description:
          'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
      }),
    clientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
      }),
  }),
  response: StartAuditMitigationActionsTaskResponseSchema,
})

export const postAuditSuppressionsDescribeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' }),
  }),
  response: DescribeAuditSuppressionResponseSchema,
})

export const getAuditTasksTaskIdHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(40),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAuditTaskResponseSchema,
})

export const postAuditFindingsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(40)
      .meta({
        description:
          'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
      })
      .exactOptional(),
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      })
      .exactOptional(),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(250)
      .meta({
        description: 'The maximum number of results to return at one time. The default is 25.',
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'The token for the next set of results.' })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
      })
      .exactOptional(),
    listSuppressedFindings: z
      .boolean()
      .meta({
        description:
          " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
      })
      .exactOptional(),
  }),
  response: ListAuditFindingsResponseSchema,
})

export const getAuditMitigationactionsExecutionsTaskIdFindingIdHandler = defineHandler({
  query: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
    actionStatus: z
      .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'])
      .exactOptional(),
    findingId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAuditMitigationActionsExecutionsResponseSchema,
})

export const getAuditMitigationactionsTasksStartTimeEndTimeHandler = defineHandler({
  query: z.object({
    auditTaskId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(40)
      .exactOptional(),
    findingId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    startTime: z.iso.datetime({ offset: true }),
    endTime: z.iso.datetime({ offset: true }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAuditMitigationActionsTasksResponseSchema,
})

export const postAuditSuppressionsListHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      })
      .exactOptional(),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' })
      .exactOptional(),
    ascendingOrder: z
      .boolean()
      .meta({
        description:
          " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
      })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: ' The token for the next set of results. ' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(250)
      .meta({
        description: ' The maximum number of results to return at one time. The default is 25. ',
      })
      .exactOptional(),
  }),
  response: ListAuditSuppressionsResponseSchema,
})

export const getAuditTasksStartTimeEndTimeHandler = defineHandler({
  query: z.object({
    startTime: z.iso.datetime({ offset: true }),
    endTime: z.iso.datetime({ offset: true }),
    taskType: z.enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK']).exactOptional(),
    taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAuditTasksResponseSchema,
})

export const getAuditRelatedResourcesFindingIdHandler = defineHandler({
  query: z.object({
    findingId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRelatedResourcesForAuditFindingResponseSchema,
})

export const getAuditScheduledauditsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListScheduledAuditsResponseSchema,
})

export const postAuditTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    targetCheckNames: z
      .array(AuditCheckNameSchema)
      .meta({
        description:
          'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
      }),
  }),
  response: StartOnDemandAuditTaskResponseSchema,
})

export const patchAuditSuppressionsUpdateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    checkName: z
      .string()
      .meta({
        description:
          'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    resourceIdentifier: z
      .object({
        deviceCertificateId: z
          .intersection(
            CertificateIdSchema,
            z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
          )
          .exactOptional(),
        caCertificateId: z
          .intersection(
            CertificateIdSchema,
            z
              .any()
              .meta({
                description: 'The ID of the CA certificate used to authorize the certificate.',
              }),
          )
          .exactOptional(),
        cognitoIdentityPoolId: z
          .intersection(
            CognitoIdentityPoolIdSchema,
            z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
          )
          .exactOptional(),
        clientId: z
          .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
          .exactOptional(),
        policyVersionIdentifier: z
          .intersection(
            PolicyVersionIdentifierSchema,
            z
              .any()
              .meta({ description: 'The version of the policy associated with the resource.' }),
          )
          .exactOptional(),
        account: z
          .intersection(
            AwsAccountIdSchema,
            z.any().meta({ description: 'The account with which the resource is associated.' }),
          )
          .exactOptional(),
        iamRoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
          )
          .exactOptional(),
        roleAliasArn: z
          .intersection(
            RoleAliasArnSchema,
            z
              .any()
              .meta({
                description: 'The ARN of the role alias that has overly permissive actions.',
              }),
          )
          .exactOptional(),
        issuerCertificateIdentifier: z
          .intersection(
            IssuerCertificateIdentifierSchema,
            z.any().meta({ description: 'The issuer certificate identifier.' }),
          )
          .exactOptional(),
        deviceCertificateArn: z
          .intersection(
            CertificateArnSchema,
            z.any().meta({ description: 'The ARN of the identified device certificate.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information that identifies the noncompliant resource.' }),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
      })
      .exactOptional(),
    suppressIndefinitely: z
      .boolean()
      .meta({ description: ' Indicates whether a suppression should exist indefinitely or not. ' })
      .exactOptional(),
    description: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1000)
      .meta({ description: ' The description of the audit suppression. ' })
      .exactOptional(),
  }),
  response: UpdateAuditSuppressionResponseSchema,
})

export const patchCancelCertificateTransferCertificateIdHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const putDetectMitigationactionsTasksTaskIdCancelHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelDetectMitigationActionsTaskResponseSchema,
})

export const getDetectMitigationactionsTasksTaskIdHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDetectMitigationActionsTaskResponseSchema,
})

export const putDetectMitigationactionsTasksTaskIdHandler = defineHandler({
  param: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    target: z
      .object({
        violationIds: z
          .intersection(
            TargetViolationIdsForDetectMitigationActionsSchema,
            z.any().meta({ description: ' The unique identifiers of the violations. ' }),
          )
          .exactOptional(),
        securityProfileName: z
          .intersection(
            SecurityProfileNameSchema,
            z.any().meta({ description: ' The name of the security profile. ' }),
          )
          .exactOptional(),
        behaviorName: z
          .intersection(
            BehaviorNameSchema,
            z.any().meta({ description: ' The name of the behavior. ' }),
          )
          .exactOptional(),
      })
      .meta({ description: ' The target of a mitigation action task. ' }),
    actions: z
      .array(MitigationActionNameSchema)
      .min(1)
      .max(5)
      .meta({
        description: ' The actions to be performed when a device has unexpected behavior. ',
      }),
    violationEventOccurrenceRange: z
      .object({
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' The start date and time of a time period in which violation events occurred. ',
              }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  ' The end date and time of a time period in which violation events occurred. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: ' Specifies the time period of which violation events occurred between. ',
      })
      .exactOptional(),
    includeOnlyActiveViolations: z
      .boolean()
      .meta({ description: ' Specifies to list only active violations. ' })
      .exactOptional(),
    includeSuppressedAlerts: z
      .boolean()
      .meta({ description: ' Specifies to include suppressed alerts. ' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
  }),
  response: StartDetectMitigationActionsTaskResponseSchema,
})

export const getDetectMitigationactionsExecutionsHandler = defineHandler({
  query: z.object({
    taskId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    violationId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    thingName: z.string().min(1).max(128).exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDetectMitigationActionsExecutionsResponseSchema,
})

export const getDetectMitigationactionsTasksStartTimeEndTimeHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    startTime: z.iso.datetime({ offset: true }),
    endTime: z.iso.datetime({ offset: true }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDetectMitigationActionsTasksResponseSchema,
})

export const getDefaultAuthorizerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDefaultAuthorizerResponseSchema,
})

export const postDefaultAuthorizerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The authorizer name.' }),
  }),
  response: SetDefaultAuthorizerResponseSchema,
})

export const deleteDefaultAuthorizerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ClearDefaultAuthorizerResponseSchema,
})

export const getConfirmdestinationConfirmationTokenHandler = defineHandler({
  param: z.object({ confirmationToken: z.string().min(1).max(2048) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ConfirmTopicRuleDestinationResponseSchema,
})

export const getAuthorizerAuthorizerNameHandler = defineHandler({
  param: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAuthorizerResponseSchema,
})

export const putAuthorizerAuthorizerNameHandler = defineHandler({
  param: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorizerFunctionArn: z
      .string()
      .regex(/[\s\S]*/)
      .max(2048)
      .meta({ description: "The ARN of the authorizer's Lambda function." })
      .exactOptional(),
    tokenKeyName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The key used to extract the token from the HTTP headers. ' })
      .exactOptional(),
    tokenSigningPublicKeys: z
      .record(z.string(), KeyValueSchema)
      .meta({ description: 'The public keys used to verify the token signature.' })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ description: 'The status of the update authorizer request.' })
      .exactOptional(),
    enableCachingForHttp: z
      .boolean()
      .meta({
        description:
          'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
      })
      .exactOptional(),
  }),
  response: UpdateAuthorizerResponseSchema,
})

export const postAuthorizerAuthorizerNameHandler = defineHandler({
  param: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorizerFunctionArn: z
      .string()
      .regex(/[\s\S]*/)
      .max(2048)
      .meta({ description: "The ARN of the authorizer's Lambda function." }),
    tokenKeyName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128)
      .meta({
        description: 'The name of the token key used to extract the token from the HTTP headers.',
      })
      .exactOptional(),
    tokenSigningPublicKeys: z
      .record(z.string(), KeyValueSchema)
      .meta({
        description:
          'The public keys used to verify the digital signature returned by your custom authentication service.',
      })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ description: 'The status of the create authorizer request.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
    signingDisabled: z
      .boolean()
      .meta({
        description:
          'Specifies whether IoT validates the token signature in an authorization request.',
      })
      .exactOptional(),
    enableCachingForHttp: z
      .boolean()
      .meta({
        description:
          '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateAuthorizerResponseSchema,
})

export const deleteAuthorizerAuthorizerNameHandler = defineHandler({
  param: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAuthorizerResponseSchema,
})

export const postAuthorizerAuthorizerNameTestHandler = defineHandler({
  param: z.object({
    authorizerName: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    token: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(6144)
      .meta({ description: 'The token returned by your custom authentication service.' })
      .exactOptional(),
    tokenSignature: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .min(1)
      .max(2560)
      .meta({
        description:
          "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
      })
      .exactOptional(),
    httpContext: z
      .object({
        headers: z
          .intersection(
            HttpHeadersSchema,
            z
              .any()
              .meta({
                description: 'The header keys and values in an HTTP authorization request.',
              }),
          )
          .exactOptional(),
        queryString: z
          .intersection(
            HttpQueryStringSchema,
            z
              .any()
              .meta({
                description: 'The query string keys and values in an HTTP authorization request.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the HTTP context to use for the test authorizer request.' })
      .exactOptional(),
    mqttContext: z
      .object({
        username: z
          .intersection(
            MqttUsernameSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the <code>username</code> key in an MQTT authorization request.',
              }),
          )
          .exactOptional(),
        password: z
          .intersection(
            MqttPasswordSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the <code>password</code> key in an MQTT authorization request.',
              }),
          )
          .exactOptional(),
        clientId: z
          .intersection(
            MqttClientIdSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the <code>clientId</code> key in an MQTT authorization request.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the MQTT context to use for the test authorizer request' })
      .exactOptional(),
    tlsContext: z
      .object({
        serverName: z
          .intersection(
            ServerNameSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the <code>serverName</code> key in a TLS authorization request.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the TLS context to use for the test authorizer request.' })
      .exactOptional(),
  }),
  response: TestInvokeAuthorizerResponseSchema,
})

export const getCertificatesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCertificatesResponseSchema,
})

export const postCertificatesHandler = defineHandler({
  query: z.object({ setAsActive: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    certificateSigningRequest: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(4096)
      .meta({ description: 'The certificate signing request (CSR).' }),
  }),
  response: CreateCertificateFromCsrResponseSchema,
})

export const getCertificatesCertificateIdHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeCertificateResponseSchema,
})

export const deleteCertificatesCertificateIdHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({ forceDelete: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const putCertificatesCertificateIdNewStatusHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({
    newStatus: z.enum([
      'ACTIVE',
      'INACTIVE',
      'REVOKED',
      'PENDING_TRANSFER',
      'REGISTER_INACTIVE',
      'PENDING_ACTIVATION',
    ]),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getCustomMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeCustomMetricResponseSchema,
})

export const postCustomMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    displayName: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(128)
      .meta({
        description:
          " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
      })
      .exactOptional(),
    metricType: z
      .enum(['string-list', 'ip-address-list', 'number-list', 'number'])
      .meta({
        description:
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: ' Metadata that can be used to manage the custom metric. ' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
  }),
  response: CreateCustomMetricResponseSchema,
})

export const deleteCustomMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCustomMetricResponseSchema,
})

export const patchCustomMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    displayName: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(128)
      .meta({
        description:
          " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
      }),
  }),
  response: UpdateCustomMetricResponseSchema,
})

export const getDimensionsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDimensionResponseSchema,
})

export const postDimensionsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    type: z
      .literal('TOPIC_FILTER')
      .meta({
        description:
          'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      }),
    stringValues: z
      .array(DimensionStringValueSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata that can be used to manage the dimension.' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .regex(/^[a-zA-Z0-9-_]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
  }),
  response: CreateDimensionResponseSchema,
})

export const deleteDimensionsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDimensionResponseSchema,
})

export const patchDimensionsNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    stringValues: z
      .array(DimensionStringValueSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
  }),
  response: UpdateDimensionResponseSchema,
})

export const getDimensionsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDimensionsResponseSchema,
})

export const getDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: z.object({
    domainConfigurationName: z
      .string()
      .regex(/[\w.:-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDomainConfigurationResponseSchema,
})

export const putDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: z.object({
    domainConfigurationName: z
      .string()
      .regex(/[\w.:-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    authorizerConfig: z
      .object({
        defaultAuthorizerName: z
          .intersection(
            AuthorizerNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the authorization service for a domain configuration.',
              }),
          )
          .exactOptional(),
        allowAuthorizerOverride: z
          .intersection(
            AllowAuthorizerOverrideSchema,
            z
              .any()
              .meta({
                description:
                  "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that specifies the authorization service for a domain.' })
      .exactOptional(),
    domainConfigurationStatus: z
      .enum(['ENABLED', 'DISABLED'])
      .meta({ description: 'The status to which the domain configuration should be updated.' })
      .exactOptional(),
    removeAuthorizerConfig: z
      .boolean()
      .meta({ description: 'Removes the authorization configuration from a domain.' })
      .exactOptional(),
  }),
  response: UpdateDomainConfigurationResponseSchema,
})

export const postDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: z.object({
    domainConfigurationName: z
      .string()
      .regex(/[\w.-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    domainName: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(253)
      .meta({ description: 'The name of the domain.' })
      .exactOptional(),
    serverCertificateArns: z
      .array(AcmCertificateArnSchema)
      .min(0)
      .max(1)
      .meta({
        description:
          'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
      })
      .exactOptional(),
    validationCertificateArn: z
      .string()
      .regex(
        /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
      )
      .min(1)
      .max(2048)
      .meta({
        description:
          'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
      })
      .exactOptional(),
    authorizerConfig: z
      .object({
        defaultAuthorizerName: z
          .intersection(
            AuthorizerNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the authorization service for a domain configuration.',
              }),
          )
          .exactOptional(),
        allowAuthorizerOverride: z
          .intersection(
            AllowAuthorizerOverrideSchema,
            z
              .any()
              .meta({
                description:
                  "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object that specifies the authorization service for a domain.' })
      .exactOptional(),
    serviceType: z
      .enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])
      .meta({
        description:
          '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
  }),
  response: CreateDomainConfigurationResponseSchema,
})

export const deleteDomainConfigurationsDomainConfigurationNameHandler = defineHandler({
  param: z.object({
    domainConfigurationName: z
      .string()
      .regex(/[\w.-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDomainConfigurationResponseSchema,
})

export const getDomainConfigurationsHandler = defineHandler({
  query: z.object({
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    serviceType: z.enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDomainConfigurationsResponseSchema,
})

export const postDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingGroupProperties: z
      .object({
        thingGroupDescription: z
          .intersection(
            ThingGroupDescriptionSchema,
            z.any().meta({ description: 'The thing group description.' }),
          )
          .exactOptional(),
        attributePayload: z
          .intersection(
            AttributePayloadSchema,
            z.any().meta({ description: 'The thing group attributes in JSON format.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Thing group properties.' })
      .exactOptional(),
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
      })
      .exactOptional(),
    queryString: z
      .string()
      .min(1)
      .meta({
        description:
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
      }),
    queryVersion: z
      .string()
      .meta({
        description:
          '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage the dynamic thing group.' })
      .exactOptional(),
  }),
  response: CreateDynamicThingGroupResponseSchema,
})

export const deleteDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteDynamicThingGroupResponseSchema,
})

export const patchDynamicThingGroupsThingGroupNameHandler = defineHandler({
  param: z.object({
    thingGroupName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingGroupProperties: z
      .object({
        thingGroupDescription: z
          .intersection(
            ThingGroupDescriptionSchema,
            z.any().meta({ description: 'The thing group description.' }),
          )
          .exactOptional(),
        attributePayload: z
          .intersection(
            AttributePayloadSchema,
            z.any().meta({ description: 'The thing group attributes in JSON format.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Thing group properties.' }),
    expectedVersion: z
      .int()
      .meta({ description: 'The expected version of the dynamic thing group to update.' })
      .exactOptional(),
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
      })
      .exactOptional(),
    queryString: z
      .string()
      .min(1)
      .meta({ description: 'The dynamic thing group search query string to update.' })
      .exactOptional(),
    queryVersion: z
      .string()
      .meta({
        description:
          '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
      })
      .exactOptional(),
  }),
  response: UpdateDynamicThingGroupResponseSchema,
})

export const getFleetMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9_\-\.]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeFleetMetricResponseSchema,
})

export const putFleetMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9_\-\.]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    queryString: z.string().min(1).meta({ description: 'The search query string.' }),
    aggregationType: z
      .object({
        name: z
          .intersection(
            AggregationTypeNameSchema,
            z.any().meta({ description: 'The name of the aggregation type.' }),
          )
          .exactOptional(),
        values: z
          .intersection(
            AggregationTypeValuesSchema,
            z.any().meta({ description: 'A list of the values of aggregation types.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The type of aggregation queries.' }),
    period: z
      .int()
      .min(60)
      .max(86400)
      .meta({
        description:
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      }),
    aggregationField: z.string().min(1).meta({ description: 'The field to aggregate.' }),
    description: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1024)
      .meta({ description: 'The fleet metric description.' })
      .exactOptional(),
    queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the index to search.' })
      .exactOptional(),
    unit: z
      .enum([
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
      .meta({
        description:
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata, which can be used to manage the fleet metric.' })
      .exactOptional(),
  }),
  response: CreateFleetMetricResponseSchema,
})

export const deleteFleetMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9_\-\.]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    expectedVersion: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchFleetMetricMetricNameHandler = defineHandler({
  param: z.object({
    metricName: z
      .string()
      .regex(/[a-zA-Z0-9_\-\.]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    queryString: z
      .string()
      .min(1)
      .meta({ description: 'The search query string.' })
      .exactOptional(),
    aggregationType: z
      .object({
        name: z
          .intersection(
            AggregationTypeNameSchema,
            z.any().meta({ description: 'The name of the aggregation type.' }),
          )
          .exactOptional(),
        values: z
          .intersection(
            AggregationTypeValuesSchema,
            z.any().meta({ description: 'A list of the values of aggregation types.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The type of aggregation queries.' })
      .exactOptional(),
    period: z
      .int()
      .min(60)
      .max(86400)
      .meta({
        description:
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      })
      .exactOptional(),
    aggregationField: z
      .string()
      .min(1)
      .meta({ description: 'The field to aggregate.' })
      .exactOptional(),
    description: z
      .string()
      .regex(/[\p{Graph}\x20]*/u)
      .max(1024)
      .meta({ description: 'The description of the fleet metric.' })
      .exactOptional(),
    queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the index to search.' }),
    unit: z
      .enum([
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
      .meta({
        description:
          'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
      })
      .exactOptional(),
    expectedVersion: z
      .int()
      .meta({ description: 'The expected version of the fleet metric record in the registry.' })
      .exactOptional(),
  }),
})

export const getJobTemplatesJobTemplateIdHandler = defineHandler({
  param: z.object({
    jobTemplateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeJobTemplateResponseSchema,
})

export const putJobTemplatesJobTemplateIdHandler = defineHandler({
  param: z.object({
    jobTemplateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    jobArn: z
      .string()
      .meta({ description: 'The ARN of the job to use as the basis for the job template.' })
      .exactOptional(),
    documentSource: z
      .string()
      .min(1)
      .max(1350)
      .meta({
        description:
          "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
      })
      .exactOptional(),
    document: z
      .string()
      .max(32768)
      .meta({
        description:
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'A description of the job document.' }),
    presignedUrlConfig: z
      .object({
        roleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
              }),
          )
          .exactOptional(),
        expiresInSec: z
          .intersection(
            ExpiresInSecSchema,
            z
              .any()
              .meta({
                description:
                  'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration for pre-signed S3 URLs.' })
      .exactOptional(),
    jobExecutionsRolloutConfig: z
      .object({
        maximumPerMinute: z
          .intersection(
            MaxJobExecutionsPerMinSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
              }),
          )
          .exactOptional(),
        exponentialRate: z
          .intersection(
            ExponentialRolloutRateSchema,
            z
              .any()
              .meta({
                description:
                  'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Allows you to create a staged rollout of a job.' })
      .exactOptional(),
    abortConfig: z
      .object({
        criteriaList: z
          .intersection(
            AbortCriteriaListSchema,
            z
              .any()
              .meta({
                description: 'The list of criteria that determine when and how to abort the job.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The criteria that determine when and how a job abort takes place.' })
      .exactOptional(),
    timeoutConfig: z
      .object({
        inProgressTimeoutInMinutes: z
          .intersection(
            InProgressTimeoutInMinutesSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata that can be used to manage the job template.' })
      .exactOptional(),
    jobExecutionsRetryConfig: z
      .object({
        criteriaList: z
          .intersection(
            RetryCriteriaListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of criteria that determines how many retries are allowed for each failure type for a job.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration that determines how many retries are allowed for each failure type for a job.',
      })
      .exactOptional(),
    maintenanceWindows: z
      .array(MaintenanceWindowSchema)
      .meta({
        description:
          'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
      })
      .exactOptional(),
  }),
  response: CreateJobTemplateResponseSchema,
})

export const deleteJobTemplatesJobTemplateIdHandler = defineHandler({
  param: z.object({
    jobTemplateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getJobTemplatesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListJobTemplatesResponseSchema,
})

export const postKeysAndCertificateHandler = defineHandler({
  query: z.object({ setAsActive: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateKeysAndCertificateResponseSchema,
})

export const getMitigationactionsActionsActionNameHandler = defineHandler({
  param: z.object({
    actionName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMitigationActionResponseSchema,
})

export const postMitigationactionsActionsActionNameHandler = defineHandler({
  param: z.object({
    actionName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description: 'The ARN of the IAM role that is used to apply the mitigation action.',
      }),
    actionParams: z
      .object({
        updateDeviceCertificateParams: z
          .intersection(
            UpdateDeviceCertificateParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
              }),
          )
          .exactOptional(),
        updateCACertificateParams: z
          .intersection(
            UpdateCACertificateParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
              }),
          )
          .exactOptional(),
        addThingsToThingGroupParams: z
          .intersection(
            AddThingsToThingGroupParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
              }),
          )
          .exactOptional(),
        replaceDefaultPolicyVersionParams: z
          .intersection(
            ReplaceDefaultPolicyVersionParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
              }),
          )
          .exactOptional(),
        enableIoTLoggingParams: z
          .intersection(
            EnableIoTLoggingParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
              }),
          )
          .exactOptional(),
        publishFindingToSnsParams: z
          .intersection(
            PublishFindingToSnsParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata that can be used to manage the mitigation action.' })
      .exactOptional(),
  }),
  response: CreateMitigationActionResponseSchema,
})

export const deleteMitigationactionsActionsActionNameHandler = defineHandler({
  param: z.object({
    actionName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteMitigationActionResponseSchema,
})

export const patchMitigationactionsActionsActionNameHandler = defineHandler({
  param: z.object({
    actionName: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({ description: 'The ARN of the IAM role that is used to apply the mitigation action.' })
      .exactOptional(),
    actionParams: z
      .object({
        updateDeviceCertificateParams: z
          .intersection(
            UpdateDeviceCertificateParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
              }),
          )
          .exactOptional(),
        updateCACertificateParams: z
          .intersection(
            UpdateCACertificateParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
              }),
          )
          .exactOptional(),
        addThingsToThingGroupParams: z
          .intersection(
            AddThingsToThingGroupParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
              }),
          )
          .exactOptional(),
        replaceDefaultPolicyVersionParams: z
          .intersection(
            ReplaceDefaultPolicyVersionParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
              }),
          )
          .exactOptional(),
        enableIoTLoggingParams: z
          .intersection(
            EnableIoTLoggingParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
              }),
          )
          .exactOptional(),
        publishFindingToSnsParams: z
          .intersection(
            PublishFindingToSnsParamsSchema,
            z
              .any()
              .meta({
                description:
                  'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
      })
      .exactOptional(),
  }),
  response: UpdateMitigationActionResponseSchema,
})

export const getMitigationactionsActionsHandler = defineHandler({
  query: z.object({
    actionType: z
      .enum([
        'UPDATE_DEVICE_CERTIFICATE',
        'UPDATE_CA_CERTIFICATE',
        'ADD_THINGS_TO_THING_GROUP',
        'REPLACE_DEFAULT_POLICY_VERSION',
        'ENABLE_IOT_LOGGING',
        'PUBLISH_FINDING_TO_SNS',
      ])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMitigationActionsResponseSchema,
})

export const getOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: z.object({
    otaUpdateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetOTAUpdateResponseSchema,
})

export const postOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: z.object({
    otaUpdateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'The description of the OTA update.' })
      .exactOptional(),
    targets: z
      .array(TargetSchema)
      .min(1)
      .meta({ description: 'The devices targeted to receive OTA updates.' }),
    protocols: z
      .array(ProtocolSchema)
      .min(1)
      .max(2)
      .meta({
        description:
          'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
      })
      .exactOptional(),
    targetSelection: z
      .enum(['CONTINUOUS', 'SNAPSHOT'])
      .meta({
        description:
          'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
      })
      .exactOptional(),
    awsJobExecutionsRolloutConfig: z
      .object({
        maximumPerMinute: z
          .intersection(
            MaximumPerMinuteSchema,
            z
              .any()
              .meta({
                description: 'The maximum number of OTA update job executions started per minute.',
              }),
          )
          .exactOptional(),
        exponentialRate: z
          .intersection(
            AwsJobExponentialRolloutRateSchema,
            z
              .any()
              .meta({
                description:
                  'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration for the rollout of OTA updates.' })
      .exactOptional(),
    awsJobPresignedUrlConfig: z
      .object({
        expiresInSec: z
          .intersection(
            ExpiresInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
      })
      .exactOptional(),
    awsJobAbortConfig: z
      .object({
        abortCriteriaList: z
          .intersection(
            AwsJobAbortCriteriaListSchema,
            z
              .any()
              .meta({
                description: 'The list of criteria that determine when and how to abort the job.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The criteria that determine when and how a job abort takes place.' })
      .exactOptional(),
    awsJobTimeoutConfig: z
      .object({
        inProgressTimeoutInMinutes: z
          .intersection(
            AwsJobTimeoutInProgressTimeoutInMinutesSchema,
            z
              .any()
              .meta({
                description:
                  "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      })
      .exactOptional(),
    files: z
      .array(OTAUpdateFileSchema)
      .min(1)
      .meta({ description: 'The files to be streamed by the OTA update.' }),
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description:
          'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
      }),
    additionalParameters: z
      .record(z.string(), ValueSchema)
      .meta({
        description: 'A list of additional OTA update parameters which are name-value pairs.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage updates.' })
      .exactOptional(),
  }),
  response: CreateOTAUpdateResponseSchema,
})

export const deleteOtaUpdatesOtaUpdateIdHandler = defineHandler({
  param: z.object({
    otaUpdateId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    deleteStream: z.stringbool().exactOptional(),
    forceDeleteAWSJob: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteOTAUpdateResponseSchema,
})

export const getOtaUpdatesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    otaUpdateStatus: z
      .enum([
        'CREATE_PENDING',
        'CREATE_IN_PROGRESS',
        'CREATE_COMPLETE',
        'CREATE_FAILED',
        'DELETE_IN_PROGRESS',
        'DELETE_FAILED',
      ])
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOTAUpdatesResponseSchema,
})

export const getPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPolicyResponseSchema,
})

export const postPoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    policyDocument: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(404600)
      .meta({
        description:
          'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
      }),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
  }),
  response: CreatePolicyResponseSchema,
})

export const deletePoliciesPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getPoliciesPolicyNameVersionHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPolicyVersionsResponseSchema,
})

export const postPoliciesPolicyNameVersionHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({ setAsDefault: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    policyDocument: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(404600)
      .meta({
        description:
          'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
      }),
  }),
  response: CreatePolicyVersionResponseSchema,
})

export const getPoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
    policyVersionId: z.string().regex(/[0-9]+/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPolicyVersionResponseSchema,
})

export const deletePoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
    policyVersionId: z.string().regex(/[0-9]+/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchPoliciesPolicyNameVersionPolicyVersionIdHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
    policyVersionId: z.string().regex(/[0-9]+/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getPoliciesHandler = defineHandler({
  query: z.object({
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPoliciesResponseSchema,
})

export const postProvisioningTemplatesTemplateNameProvisioningClaimHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CreateProvisioningClaimResponseSchema,
})

export const getProvisioningTemplatesHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProvisioningTemplatesResponseSchema,
})

export const postProvisioningTemplatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36)
      .meta({ description: 'The name of the provisioning template.' }),
    description: z
      .string()
      .regex(/[^\p{C}]*/u)
      .min(0)
      .max(500)
      .meta({ description: 'The description of the provisioning template.' })
      .exactOptional(),
    templateBody: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10240)
      .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
    enabled: z
      .boolean()
      .meta({ description: 'True to enable the provisioning template, otherwise false.' })
      .exactOptional(),
    provisioningRoleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description:
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      }),
    preProvisioningHook: z
      .object({
        payloadVersion: z
          .intersection(
            PayloadVersionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
              }),
          )
          .exactOptional(),
        targetArn: z
          .intersection(
            TargetArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
    type: z
      .enum(['FLEET_PROVISIONING', 'JITP'])
      .meta({
        description:
          'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
      })
      .exactOptional(),
  }),
  response: CreateProvisioningTemplateResponseSchema,
})

export const getProvisioningTemplatesTemplateNameVersionsHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProvisioningTemplateVersionsResponseSchema,
})

export const postProvisioningTemplatesTemplateNameVersionsHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  query: z.object({ setAsDefault: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    templateBody: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10240)
      .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
  }),
  response: CreateProvisioningTemplateVersionResponseSchema,
})

export const getProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeProvisioningTemplateResponseSchema,
})

export const deleteProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteProvisioningTemplateResponseSchema,
})

export const patchProvisioningTemplatesTemplateNameHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .regex(/[^\p{C}]*/u)
      .min(0)
      .max(500)
      .meta({ description: 'The description of the provisioning template.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'True to enable the provisioning template, otherwise false.' })
      .exactOptional(),
    defaultVersionId: z
      .int()
      .meta({ description: 'The ID of the default provisioning template version.' })
      .exactOptional(),
    provisioningRoleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description:
          'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      })
      .exactOptional(),
    preProvisioningHook: z
      .object({
        payloadVersion: z
          .intersection(
            PayloadVersionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
              }),
          )
          .exactOptional(),
        targetArn: z
          .intersection(
            TargetArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
      })
      .exactOptional(),
    removePreProvisioningHook: z
      .boolean()
      .meta({ description: 'Removes pre-provisioning hook template.' })
      .exactOptional(),
  }),
  response: UpdateProvisioningTemplateResponseSchema,
})

export const getProvisioningTemplatesTemplateNameVersionsVersionIdHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
    versionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeProvisioningTemplateVersionResponseSchema,
})

export const deleteProvisioningTemplatesTemplateNameVersionsVersionIdHandler = defineHandler({
  param: z.object({
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36),
    versionId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteProvisioningTemplateVersionResponseSchema,
})

export const getRoleAliasesRoleAliasHandler = defineHandler({
  param: z.object({
    roleAlias: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRoleAliasResponseSchema,
})

export const putRoleAliasesRoleAliasHandler = defineHandler({
  param: z.object({
    roleAlias: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z.string().min(20).max(2048).meta({ description: 'The role ARN.' }).exactOptional(),
    credentialDurationSeconds: z
      .int()
      .min(900)
      .max(43200)
      .meta({
        description:
          '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateRoleAliasResponseSchema,
})

export const postRoleAliasesRoleAliasHandler = defineHandler({
  param: z.object({
    roleAlias: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z.string().min(20).max(2048).meta({ description: 'The role ARN.' }),
    credentialDurationSeconds: z
      .int()
      .min(900)
      .max(43200)
      .meta({
        description:
          '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
  }),
  response: CreateRoleAliasResponseSchema,
})

export const deleteRoleAliasesRoleAliasHandler = defineHandler({
  param: z.object({
    roleAlias: z
      .string()
      .regex(/[\w=,@-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteRoleAliasResponseSchema,
})

export const getRoleAliasesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRoleAliasesResponseSchema,
})

export const getStreamsStreamIdHandler = defineHandler({
  param: z.object({
    streamId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeStreamResponseSchema,
})

export const putStreamsStreamIdHandler = defineHandler({
  param: z.object({
    streamId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'The description of the stream.' })
      .exactOptional(),
    files: z
      .array(StreamFileSchema)
      .min(1)
      .max(50)
      .meta({ description: 'The files associated with the stream.' })
      .exactOptional(),
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description:
          'An IAM role that allows the IoT service principal assumes to access your S3 files.',
      })
      .exactOptional(),
  }),
  response: UpdateStreamResponseSchema,
})

export const postStreamsStreamIdHandler = defineHandler({
  param: z.object({
    streamId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    description: z
      .string()
      .regex(/[^\p{C}]+/u)
      .max(2028)
      .meta({ description: 'A description of the stream.' })
      .exactOptional(),
    files: z.array(StreamFileSchema).min(1).max(50).meta({ description: 'The files to stream.' }),
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({
        description: 'An IAM role that allows the IoT service principal to access your S3 files.',
      }),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage streams.' })
      .exactOptional(),
  }),
  response: CreateStreamResponseSchema,
})

export const deleteStreamsStreamIdHandler = defineHandler({
  param: z.object({
    streamId: z
      .string()
      .regex(/[a-zA-Z0-9_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteStreamResponseSchema,
})

export const getStreamsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListStreamsResponseSchema,
})

export const getThingTypesThingTypeNameHandler = defineHandler({
  param: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeThingTypeResponseSchema,
})

export const postThingTypesThingTypeNameHandler = defineHandler({
  param: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingTypeProperties: z
      .object({
        thingTypeDescription: z
          .intersection(
            ThingTypeDescriptionSchema,
            z.any().meta({ description: 'The description of the thing type.' }),
          )
          .exactOptional(),
        searchableAttributes: z
          .intersection(
            SearchableAttributesSchema,
            z.any().meta({ description: 'A list of searchable thing attribute names.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
      })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({ description: 'Metadata which can be used to manage the thing type.' })
      .exactOptional(),
  }),
  response: CreateThingTypeResponseSchema,
})

export const deleteThingTypesThingTypeNameHandler = defineHandler({
  param: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteThingTypeResponseSchema,
})

export const postThingTypesThingTypeNameDeprecateHandler = defineHandler({
  param: z.object({
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    undoDeprecate: z
      .boolean()
      .meta({
        description:
          'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
      })
      .exactOptional(),
  }),
  response: DeprecateThingTypeResponseSchema,
})

export const getThingTypesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    thingTypeName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingTypesResponseSchema,
})

export const getRulesRuleNameHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTopicRuleResponseSchema,
})

export const postRulesRuleNameHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-tagging': z.string().exactOptional(),
  }),
  json: z.object({
    topicRulePayload: z
      .object({
        sql: z
          .intersection(
            SQLSchema,
            z
              .any()
              .meta({
                description:
                  'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        description: z
          .intersection(
            DescriptionSchema,
            z.any().meta({ description: 'The description of the rule.' }),
          )
          .exactOptional(),
        actions: z
          .intersection(
            ActionListSchema,
            z.any().meta({ description: 'The actions associated with the rule.' }),
          )
          .exactOptional(),
        ruleDisabled: z
          .intersection(
            IsDisabledSchema,
            z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
          )
          .exactOptional(),
        awsIotSqlVersion: z
          .intersection(
            AwsIotSqlVersionSchema,
            z
              .any()
              .meta({
                description: 'The version of the SQL rules engine to use when evaluating the rule.',
              }),
          )
          .exactOptional(),
        errorAction: z
          .intersection(
            ActionSchema,
            z.any().meta({ description: 'The action to take when an error occurs.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes a rule.' }),
  }),
})

export const deleteRulesRuleNameHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const patchRulesRuleNameHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    topicRulePayload: z
      .object({
        sql: z
          .intersection(
            SQLSchema,
            z
              .any()
              .meta({
                description:
                  'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        description: z
          .intersection(
            DescriptionSchema,
            z.any().meta({ description: 'The description of the rule.' }),
          )
          .exactOptional(),
        actions: z
          .intersection(
            ActionListSchema,
            z.any().meta({ description: 'The actions associated with the rule.' }),
          )
          .exactOptional(),
        ruleDisabled: z
          .intersection(
            IsDisabledSchema,
            z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
          )
          .exactOptional(),
        awsIotSqlVersion: z
          .intersection(
            AwsIotSqlVersionSchema,
            z
              .any()
              .meta({
                description: 'The version of the SQL rules engine to use when evaluating the rule.',
              }),
          )
          .exactOptional(),
        errorAction: z
          .intersection(
            ActionSchema,
            z.any().meta({ description: 'The action to take when an error occurs.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Describes a rule.' }),
  }),
})

export const postRulesRuleNameDisableHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postRulesRuleNameEnableHandler = defineHandler({
  param: z.object({
    ruleName: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getRulesHandler = defineHandler({
  query: z.object({
    topic: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    ruleDisabled: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTopicRulesResponseSchema,
})

export const getDestinationsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTopicRuleDestinationsResponseSchema,
})

export const postDestinationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    destinationConfiguration: z
      .object({
        httpUrlConfiguration: z
          .intersection(
            HttpUrlDestinationConfigurationSchema,
            z.any().meta({ description: 'Configuration of the HTTP URL.' }),
          )
          .exactOptional(),
        vpcConfiguration: z
          .intersection(
            VpcDestinationConfigurationSchema,
            z
              .any()
              .meta({
                description: 'Configuration of the virtual private cloud (VPC) connection.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Configuration of the topic rule destination.' }),
  }),
  response: CreateTopicRuleDestinationResponseSchema,
})

export const patchDestinationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    arn: z.string().meta({ description: 'The ARN of the topic rule destination.' }),
    status: z
      .enum(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING'])
      .meta({
        description:
          '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
      }),
  }),
  response: UpdateTopicRuleDestinationResponseSchema,
})

export const getDestinationsArnHandler = defineHandler({
  param: z.object({ arn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetTopicRuleDestinationResponseSchema,
})

export const deleteDestinationsArnHandler = defineHandler({
  param: z.object({ arn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteTopicRuleDestinationResponseSchema,
})

export const getCacertificateCaCertificateIdHandler = defineHandler({
  param: z.object({
    caCertificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeCACertificateResponseSchema,
})

export const putCacertificateCaCertificateIdHandler = defineHandler({
  param: z.object({
    caCertificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({
    newStatus: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
    newAutoRegistrationStatus: z.enum(['ENABLE', 'DISABLE']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    registrationConfig: z
      .object({
        templateBody: z
          .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
          .exactOptional(),
        roleArn: z
          .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
          .exactOptional(),
        templateName: z
          .intersection(
            TemplateNameSchema,
            z.any().meta({ description: 'The name of the provisioning template.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The registration configuration.' })
      .exactOptional(),
    removeAutoRegistration: z
      .boolean()
      .meta({ description: 'If true, removes auto registration.' })
      .exactOptional(),
  }),
})

export const deleteCacertificateCaCertificateIdHandler = defineHandler({
  param: z.object({
    caCertificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCACertificateResponseSchema,
})

export const postCacertificateHandler = defineHandler({
  query: z.object({
    setAsActive: z.stringbool().exactOptional(),
    allowAutoRegistration: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    caCertificate: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(65536)
      .meta({ description: 'The PEM of a certificate.' }),
    verificationCertificate: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(65536)
      .meta({ description: 'The PEM of a certificate.' })
      .exactOptional(),
    registrationConfig: z
      .object({
        templateBody: z
          .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
          .exactOptional(),
        roleArn: z
          .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
          .exactOptional(),
        templateName: z
          .intersection(
            TemplateNameSchema,
            z.any().meta({ description: 'The name of the provisioning template.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The registration configuration.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .meta({
        description:
          '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      })
      .exactOptional(),
    certificateMode: z
      .enum(['DEFAULT', 'SNI_ONLY'])
      .meta({
        description:
          'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
      })
      .exactOptional(),
  }),
  response: RegisterCACertificateResponseSchema,
})

export const getRegistrationcodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetRegistrationCodeResponseSchema,
})

export const deleteRegistrationcodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteRegistrationCodeResponseSchema,
})

export const deleteV2LoggingLevelTargetTypeTargetNameHandler = defineHandler({
  query: z.object({
    targetType: z.enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
    targetName: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getEndpointHandler = defineHandler({
  query: z.object({
    endpointType: z
      .string()
      .regex(/[\s\S]*/)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeEndpointResponseSchema,
})

export const getEventConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeEventConfigurationsResponseSchema,
})

export const patchEventConfigurationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    eventConfigurations: z
      .record(z.string(), ConfigurationSchema)
      .meta({ description: 'The new event configuration values.' })
      .exactOptional(),
  }),
  response: UpdateEventConfigurationsResponseSchema,
})

export const getIndicesIndexNameHandler = defineHandler({
  param: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeIndexResponseSchema,
})

export const postIndicesBucketsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the index to search.' })
      .exactOptional(),
    queryString: z.string().min(1).meta({ description: 'The search query string.' }),
    aggregationField: z.string().min(1).meta({ description: 'The aggregation field.' }),
    queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
    bucketsAggregationType: z
      .object({
        termsAggregation: z
          .intersection(
            TermsAggregationSchema,
            z
              .any()
              .meta({
                description:
                  'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The type of bucketed aggregation performed.' }),
  }),
  response: GetBucketsAggregationResponseSchema,
})

export const postIndicesCardinalityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the index to search.' })
      .exactOptional(),
    queryString: z.string().min(1).meta({ description: 'The search query string.' }),
    aggregationField: z
      .string()
      .min(1)
      .meta({ description: 'The field to aggregate.' })
      .exactOptional(),
    queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
  }),
  response: GetCardinalityResponseSchema,
})

export const postIndicesPercentilesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the index to search.' })
      .exactOptional(),
    queryString: z.string().min(1).meta({ description: 'The search query string.' }),
    aggregationField: z
      .string()
      .min(1)
      .meta({ description: 'The field to aggregate.' })
      .exactOptional(),
    queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
    percents: z
      .array(PercentSchema)
      .meta({ description: 'The percentile groups returned.' })
      .exactOptional(),
  }),
  response: GetPercentilesResponseSchema,
})

export const postIndicesStatisticsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          'The name of the index to search. The default value is <code>AWS_Things</code>.',
      })
      .exactOptional(),
    queryString: z
      .string()
      .min(1)
      .meta({
        description:
          'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
      }),
    aggregationField: z
      .string()
      .min(1)
      .meta({ description: 'The aggregation field name.' })
      .exactOptional(),
    queryVersion: z
      .string()
      .meta({ description: 'The version of the query used to search.' })
      .exactOptional(),
  }),
  response: GetStatisticsResponseSchema,
})

export const getIndicesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListIndicesResponseSchema,
})

export const postIndicesSearchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    indexName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .meta({ description: 'The search index name.' })
      .exactOptional(),
    queryString: z
      .string()
      .min(1)
      .meta({
        description:
          'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
      }),
    nextToken: z
      .string()
      .meta({
        description:
          'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
      })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(500)
      .meta({ description: 'The maximum number of results to return at one time.' })
      .exactOptional(),
    queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
  }),
  response: SearchIndexResponseSchema,
})

export const getManagedJobTemplatesTemplateNameHandler = defineHandler({
  param: z.object({ templateName: z.string().min(1).max(64) }),
  query: z.object({
    templateVersion: z
      .string()
      .regex(/^[1-9]+.[0-9]+/)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeManagedJobTemplateResponseSchema,
})

export const getManagedJobTemplatesHandler = defineHandler({
  query: z.object({
    templateName: z.string().min(1).max(64).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListManagedJobTemplatesResponseSchema,
})

export const getThingRegistrationTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().max(40) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeThingRegistrationTaskResponseSchema,
})

export const getThingRegistrationTasksTaskIdReportsReportTypeHandler = defineHandler({
  param: z.object({ taskId: z.string().max(40) }),
  query: z.object({
    reportType: z.enum(['ERRORS', 'RESULTS']),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingRegistrationTaskReportsResponseSchema,
})

export const getThingRegistrationTasksHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    status: z
      .enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListThingRegistrationTasksResponseSchema,
})

export const postThingRegistrationTasksHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    templateBody: z
      .string()
      .regex(/[\s\S]*/)
      .min(0)
      .max(10240)
      .meta({ description: 'The provisioning template.' }),
    inputFileBucket: z
      .string()
      .regex(/[a-zA-Z0-9._-]+/)
      .min(3)
      .max(256)
      .meta({ description: 'The S3 bucket that contains the input file.' }),
    inputFileKey: z
      .string()
      .regex(/[a-zA-Z0-9!_.*'()-\/]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
      }),
    roleArn: z
      .string()
      .min(20)
      .max(2048)
      .meta({ description: 'The IAM role ARN that grants permission the input file.' }),
  }),
  response: StartThingRegistrationTaskResponseSchema,
})

export const putThingRegistrationTasksTaskIdCancelHandler = defineHandler({
  param: z.object({ taskId: z.string().max(40) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopThingRegistrationTaskResponseSchema,
})

export const getBehaviorModelTrainingSummariesHandler = defineHandler({
  query: z.object({
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetBehaviorModelTrainingSummariesResponseSchema,
})

export const postEffectivePoliciesHandler = defineHandler({
  query: z.object({
    thingName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    principal: z
      .string()
      .meta({
        description:
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      })
      .exactOptional(),
    cognitoIdentityPoolId: z
      .string()
      .meta({ description: 'The Cognito identity pool ID.' })
      .exactOptional(),
  }),
  response: GetEffectivePoliciesResponseSchema,
})

export const getIndexingConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetIndexingConfigurationResponseSchema,
})

export const postIndexingConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    thingIndexingConfiguration: z
      .object({
        thingIndexingMode: z
          .intersection(
            ThingIndexingModeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        thingConnectivityIndexingMode: z
          .intersection(
            ThingConnectivityIndexingModeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        deviceDefenderIndexingMode: z
          .intersection(
            DeviceDefenderIndexingModeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
              }),
          )
          .exactOptional(),
        namedShadowIndexingMode: z
          .intersection(
            NamedShadowIndexingModeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
              }),
          )
          .exactOptional(),
        managedFields: z
          .intersection(
            FieldsSchema,
            z
              .any()
              .meta({
                description:
                  'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
              }),
          )
          .exactOptional(),
        customFields: z
          .intersection(
            FieldsSchema,
            z.any().meta({ description: 'Contains custom field names and their data type.' }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            IndexingFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
      })
      .exactOptional(),
    thingGroupIndexingConfiguration: z
      .object({
        thingGroupIndexingMode: z
          .intersection(
            ThingGroupIndexingModeSchema,
            z.any().meta({ description: 'Thing group indexing mode.' }),
          )
          .exactOptional(),
        managedFields: z
          .intersection(
            FieldsSchema,
            z
              .any()
              .meta({
                description:
                  'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        customFields: z
          .intersection(
            FieldsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Thing group indexing configuration.' })
      .exactOptional(),
  }),
  response: UpdateIndexingConfigurationResponseSchema,
})

export const getLoggingOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetLoggingOptionsResponseSchema,
})

export const postLoggingOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    loggingOptionsPayload: z
      .object({
        roleArn: z
          .intersection(
            AwsArnSchema,
            z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
          )
          .exactOptional(),
        logLevel: z
          .intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' }))
          .exactOptional(),
      })
      .meta({ description: 'Describes the logging options payload.' }),
  }),
})

export const getV2LoggingOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetV2LoggingOptionsResponseSchema,
})

export const postV2LoggingOptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    roleArn: z
      .string()
      .meta({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' })
      .exactOptional(),
    defaultLogLevel: z
      .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
      .meta({ description: 'The default logging level.' })
      .exactOptional(),
    disableAllLogs: z
      .boolean()
      .meta({ description: 'If true all logs are disabled. The default is false.' })
      .exactOptional(),
  }),
})

export const getActiveViolationsHandler = defineHandler({
  query: z.object({
    thingName: z.string().min(1).max(128).exactOptional(),
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
    listSuppressedAlerts: z.stringbool().exactOptional(),
    verificationState: z
      .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListActiveViolationsResponseSchema,
})

export const postAttachedPoliciesTargetHandler = defineHandler({
  param: z.object({ target: z.string() }),
  query: z.object({
    recursive: z.stringbool().exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAttachedPoliciesResponseSchema,
})

export const getAuthorizersIndexHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
    status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAuthorizersResponseSchema,
})

export const getCacertificatesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
    templateName: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .min(1)
      .max(36)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCACertificatesResponseSchema,
})

export const getCertificatesByCaCaCertificateIdHandler = defineHandler({
  param: z.object({
    caCertificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCertificatesByCAResponseSchema,
})

export const getCustomMetricsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCustomMetricsResponseSchema,
})

export const getFleetMetricsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListFleetMetricsResponseSchema,
})

export const getMetricValuesThingNameMetricNameStartTimeEndTimeHandler = defineHandler({
  query: z.object({
    thingName: z.string().min(1).max(128),
    metricName: z.string(),
    dimensionName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    dimensionValueOperator: z.enum(['IN', 'NOT_IN']).exactOptional(),
    startTime: z.iso.datetime({ offset: true }),
    endTime: z.iso.datetime({ offset: true }),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListMetricValuesResponseSchema,
})

export const getCertificatesOutGoingHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListOutgoingCertificatesResponseSchema,
})

export const getPolicyPrincipalsXAmznIotPolicyHandler = defineHandler({
  query: z.object({
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-iot-policy': z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  response: ListPolicyPrincipalsResponseSchema,
})

export const getPrincipalPoliciesXAmznIotPrincipalHandler = defineHandler({
  query: z.object({
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    isAscendingOrder: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-iot-principal': z.string(),
  }),
  response: ListPrincipalPoliciesResponseSchema,
})

export const getPrincipalsThingsXAmznPrincipalHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amzn-principal': z.string(),
  }),
  response: ListPrincipalThingsResponseSchema,
})

export const getSecurityProfilesForTargetSecurityProfileTargetArnHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    recursive: z.stringbool().exactOptional(),
    securityProfileTargetArn: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListSecurityProfilesForTargetResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string(), nextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postPolicyTargetsPolicyNameHandler = defineHandler({
  param: z.object({
    policyName: z
      .string()
      .regex(/[\w+=,.@-]+/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    marker: z
      .string()
      .regex(/[A-Za-z0-9+\/]+={0,2}/)
      .max(1024)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTargetsForPolicyResponseSchema,
})

export const getV2LoggingLevelHandler = defineHandler({
  query: z.object({
    targetType: z
      .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListV2LoggingLevelsResponseSchema,
})

export const postV2LoggingLevelHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    logTarget: z
      .object({
        targetType: z
          .intersection(LogTargetTypeSchema, z.any().meta({ description: 'The target type.' }))
          .exactOptional(),
        targetName: z
          .intersection(LogTargetNameSchema, z.any().meta({ description: 'The target name.' }))
          .exactOptional(),
      })
      .meta({ description: 'A log target.' }),
    logLevel: z
      .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
      .meta({ description: 'The log level.' }),
  }),
})

export const getViolationEventsStartTimeEndTimeHandler = defineHandler({
  query: z.object({
    startTime: z.iso.datetime({ offset: true }),
    endTime: z.iso.datetime({ offset: true }),
    thingName: z.string().min(1).max(128).exactOptional(),
    securityProfileName: z
      .string()
      .regex(/[a-zA-Z0-9:_-]+/)
      .min(1)
      .max(128)
      .exactOptional(),
    behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
    listSuppressedAlerts: z.stringbool().exactOptional(),
    verificationState: z
      .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListViolationEventsResponseSchema,
})

export const postViolationsVerificationStateViolationIdHandler = defineHandler({
  param: z.object({
    violationId: z
      .string()
      .regex(/[a-zA-Z0-9\-]+/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    verificationState: z
      .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
      .meta({ description: 'The verification state of the violation.' }),
    verificationStateDescription: z
      .string()
      .regex(/[^\p{Cntrl}]*/u)
      .max(1000)
      .meta({
        description: 'The description of the verification state of the violation (detect alarm).',
      })
      .exactOptional(),
  }),
  response: PutVerificationStateOnViolationResponseSchema,
})

export const postCertificateRegisterHandler = defineHandler({
  query: z.object({ setAsActive: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    certificatePem: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(65536)
      .meta({ description: 'The PEM of a certificate.' }),
    caCertificatePem: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(65536)
      .meta({ description: 'The PEM of a certificate.' })
      .exactOptional(),
    status: z
      .enum([
        'ACTIVE',
        'INACTIVE',
        'REVOKED',
        'PENDING_TRANSFER',
        'REGISTER_INACTIVE',
        'PENDING_ACTIVATION',
      ])
      .meta({
        description:
          'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
      })
      .exactOptional(),
  }),
  response: RegisterCertificateResponseSchema,
})

export const postCertificateRegisterNoCaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    certificatePem: z
      .string()
      .regex(/[\s\S]*/)
      .min(1)
      .max(65536)
      .meta({ description: 'The PEM of a certificate.' }),
    status: z
      .enum([
        'ACTIVE',
        'INACTIVE',
        'REVOKED',
        'PENDING_TRANSFER',
        'REGISTER_INACTIVE',
        'PENDING_ACTIVATION',
      ])
      .meta({ description: 'The status of the register certificate request.' })
      .exactOptional(),
  }),
  response: RegisterCertificateWithoutCAResponseSchema,
})

export const patchRejectCertificateTransferCertificateIdHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    rejectReason: z
      .string()
      .regex(/[\s\S]*/)
      .max(128)
      .meta({ description: 'The reason the certificate transfer was rejected.' })
      .exactOptional(),
  }),
})

export const postTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
    tags: z.array(TagSchema).meta({ description: 'The new or modified tags for the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const postTestAuthorizationHandler = defineHandler({
  query: z.object({ clientId: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    principal: z
      .string()
      .meta({
        description:
          'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      })
      .exactOptional(),
    cognitoIdentityPoolId: z
      .string()
      .meta({ description: 'The Cognito identity pool ID.' })
      .exactOptional(),
    authInfos: z
      .array(AuthInfoSchema)
      .min(1)
      .max(10)
      .meta({
        description:
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
      }),
    policyNamesToAdd: z
      .array(PolicyNameSchema)
      .meta({
        description:
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
      })
      .exactOptional(),
    policyNamesToSkip: z
      .array(PolicyNameSchema)
      .meta({
        description:
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
      })
      .exactOptional(),
  }),
  response: TestAuthorizationResponseSchema,
})

export const patchTransferCertificateCertificateIdTargetAwsAccountHandler = defineHandler({
  param: z.object({
    certificateId: z
      .string()
      .regex(/(0x)?[a-fA-F0-9]+/)
      .length(64),
  }),
  query: z.object({
    targetAwsAccount: z
      .string()
      .regex(/[0-9]+/)
      .length(12),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    transferMessage: z
      .string()
      .regex(/[\s\S]*/)
      .max(128)
      .meta({ description: 'The transfer message.' })
      .exactOptional(),
  }),
  response: TransferCertificateResponseSchema,
})

export const postUntagHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
    tagKeys: z
      .array(TagKeySchema)
      .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
  }),
  response: UntagResourceResponseSchema,
})

export const postSecurityProfileBehaviorsValidateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    behaviors: z
      .array(BehaviorSchema)
      .max(100)
      .meta({
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      }),
  }),
  response: ValidateSecurityProfileBehaviorsResponseSchema,
})
