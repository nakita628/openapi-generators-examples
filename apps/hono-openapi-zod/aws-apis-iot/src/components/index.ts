import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const TransferAlreadyCompletedExceptionSchema = z
  .any()
  .meta({ ref: 'TransferAlreadyCompletedException' })

export type TransferAlreadyCompletedException = z.infer<
  typeof TransferAlreadyCompletedExceptionSchema
>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const AddThingToBillingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'AddThingToBillingGroupResponse' })

export type AddThingToBillingGroupResponse = z.infer<typeof AddThingToBillingGroupResponseSchema>

export const AddThingToThingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'AddThingToThingGroupResponse' })

export type AddThingToThingGroupResponse = z.infer<typeof AddThingToThingGroupResponseSchema>

export const JobArnSchema = z.string().meta({ ref: 'JobArn' })

export type JobArn = z.infer<typeof JobArnSchema>

export const JobIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const JobDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)
  .meta({ ref: 'JobDescription' })

export type JobDescription = z.infer<typeof JobDescriptionSchema>

export const AssociateTargetsWithJobResponseSchema = z
  .object({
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
  .meta({ ref: 'AssociateTargetsWithJobResponse' })

export type AssociateTargetsWithJobResponse = z.infer<typeof AssociateTargetsWithJobResponseSchema>

export const TargetArnSchema = z.string().max(2048).meta({ ref: 'TargetArn' })

export type TargetArn = z.infer<typeof TargetArnSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AttachSecurityProfileResponseSchema = z
  .object({})
  .meta({ ref: 'AttachSecurityProfileResponse' })

export type AttachSecurityProfileResponse = z.infer<typeof AttachSecurityProfileResponseSchema>

export const VersionConflictExceptionSchema = z.any().meta({ ref: 'VersionConflictException' })

export type VersionConflictException = z.infer<typeof VersionConflictExceptionSchema>

export const AttachThingPrincipalResponseSchema = z
  .object({})
  .meta({ description: 'The output from the AttachThingPrincipal operation.' })
  .meta({ ref: 'AttachThingPrincipalResponse' })

export type AttachThingPrincipalResponse = z.infer<typeof AttachThingPrincipalResponseSchema>

export const CancelAuditMitigationActionsTaskResponseSchema = z
  .object({})
  .meta({ ref: 'CancelAuditMitigationActionsTaskResponse' })

export type CancelAuditMitigationActionsTaskResponse = z.infer<
  typeof CancelAuditMitigationActionsTaskResponseSchema
>

export const CancelAuditTaskResponseSchema = z.object({}).meta({ ref: 'CancelAuditTaskResponse' })

export type CancelAuditTaskResponse = z.infer<typeof CancelAuditTaskResponseSchema>

export const CancelDetectMitigationActionsTaskResponseSchema = z
  .object({})
  .meta({ ref: 'CancelDetectMitigationActionsTaskResponse' })

export type CancelDetectMitigationActionsTaskResponse = z.infer<
  typeof CancelDetectMitigationActionsTaskResponseSchema
>

export const CancelJobResponseSchema = z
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
    description: z
      .intersection(
        JobDescriptionSchema,
        z.any().meta({ description: 'A short text description of the job.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CancelJobResponse' })

export type CancelJobResponse = z.infer<typeof CancelJobResponseSchema>

export const DetailsValueSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .min(1)
  .meta({ ref: 'DetailsValue' })

export type DetailsValue = z.infer<typeof DetailsValueSchema>

export const InvalidStateTransitionExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidStateTransitionException' })

export type InvalidStateTransitionException = z.infer<typeof InvalidStateTransitionExceptionSchema>

export const ClearDefaultAuthorizerResponseSchema = z
  .object({})
  .meta({ ref: 'ClearDefaultAuthorizerResponse' })

export type ClearDefaultAuthorizerResponse = z.infer<typeof ClearDefaultAuthorizerResponseSchema>

export const ConfirmTopicRuleDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'ConfirmTopicRuleDestinationResponse' })

export type ConfirmTopicRuleDestinationResponse = z.infer<
  typeof ConfirmTopicRuleDestinationResponseSchema
>

export const InternalExceptionSchema = z.any().meta({ ref: 'InternalException' })

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const ConflictingResourceUpdateExceptionSchema = z
  .any()
  .meta({ ref: 'ConflictingResourceUpdateException' })

export type ConflictingResourceUpdateException = z.infer<
  typeof ConflictingResourceUpdateExceptionSchema
>

export const CreateAuditSuppressionResponseSchema = z
  .object({})
  .meta({ ref: 'CreateAuditSuppressionResponse' })

export type CreateAuditSuppressionResponse = z.infer<typeof CreateAuditSuppressionResponseSchema>

export const CertificateIdSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .length(64)
  .meta({ ref: 'CertificateId' })

export type CertificateId = z.infer<typeof CertificateIdSchema>

export const CognitoIdentityPoolIdSchema = z.string().meta({ ref: 'CognitoIdentityPoolId' })

export type CognitoIdentityPoolId = z.infer<typeof CognitoIdentityPoolIdSchema>

export const ClientIdSchema = z.string().meta({ ref: 'ClientId' })

export type ClientId = z.infer<typeof ClientIdSchema>

export const PolicyNameSchema = z
  .string()
  .regex(/[\w+=,.@-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'PolicyName' })

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyVersionIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .meta({ ref: 'PolicyVersionId' })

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
  .meta({ ref: 'PolicyVersionIdentifier' })

export type PolicyVersionIdentifier = z.infer<typeof PolicyVersionIdentifierSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .length(12)
  .meta({ ref: 'AwsAccountId' })

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const RoleArnSchema = z.string().min(20).max(2048).meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const RoleAliasArnSchema = z.string().min(1).max(2048).meta({ ref: 'RoleAliasArn' })

export type RoleAliasArn = z.infer<typeof RoleAliasArnSchema>

export const IssuerCertificateSubjectSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)
  .meta({ ref: 'IssuerCertificateSubject' })

export type IssuerCertificateSubject = z.infer<typeof IssuerCertificateSubjectSchema>

export const IssuerIdSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .max(64)
  .meta({ ref: 'IssuerId' })

export type IssuerId = z.infer<typeof IssuerIdSchema>

export const IssuerCertificateSerialNumberSchema = z
  .string()
  .regex(/[a-fA-F0-9:]+/)
  .max(20)
  .meta({ ref: 'IssuerCertificateSerialNumber' })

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
  .meta({ ref: 'IssuerCertificateIdentifier' })

export type IssuerCertificateIdentifier = z.infer<typeof IssuerCertificateIdentifierSchema>

export const CertificateArnSchema = z.string().meta({ ref: 'CertificateArn' })

export type CertificateArn = z.infer<typeof CertificateArnSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const AuthorizerNameSchema = z
  .string()
  .regex(/[\w=,@-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'AuthorizerName' })

export type AuthorizerName = z.infer<typeof AuthorizerNameSchema>

export const AuthorizerArnSchema = z.string().max(2048).meta({ ref: 'AuthorizerArn' })

export type AuthorizerArn = z.infer<typeof AuthorizerArnSchema>

export const CreateAuthorizerResponseSchema = z
  .object({
    authorizerName: z
      .intersection(AuthorizerNameSchema, z.any().meta({ description: "The authorizer's name." }))
      .exactOptional(),
    authorizerArn: z
      .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateAuthorizerResponse' })

export type CreateAuthorizerResponse = z.infer<typeof CreateAuthorizerResponseSchema>

export const KeyValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(5120)
  .meta({ ref: 'KeyValue' })

export type KeyValue = z.infer<typeof KeyValueSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    Value: z
      .intersection(TagValueSchema, z.any().meta({ description: "The tag's value." }))
      .exactOptional(),
  })
  .meta({ description: 'A set of key/value pairs that are used to manage the resource.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const BillingGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'BillingGroupName' })

export type BillingGroupName = z.infer<typeof BillingGroupNameSchema>

export const BillingGroupArnSchema = z.string().meta({ ref: 'BillingGroupArn' })

export type BillingGroupArn = z.infer<typeof BillingGroupArnSchema>

export const BillingGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'BillingGroupId' })

export type BillingGroupId = z.infer<typeof BillingGroupIdSchema>

export const CreateBillingGroupResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateBillingGroupResponse' })

export type CreateBillingGroupResponse = z.infer<typeof CreateBillingGroupResponseSchema>

export const BillingGroupDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)
  .meta({ ref: 'BillingGroupDescription' })

export type BillingGroupDescription = z.infer<typeof BillingGroupDescriptionSchema>

export const CertificatePemSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65536)
  .meta({ description: 'The PEM of a certificate.' })
  .meta({ ref: 'CertificatePem' })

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
  .meta({ ref: 'CreateCertificateFromCsrResponse' })

export type CreateCertificateFromCsrResponse = z.infer<
  typeof CreateCertificateFromCsrResponseSchema
>

export const MetricNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'MetricName' })

export type MetricName = z.infer<typeof MetricNameSchema>

export const CustomMetricArnSchema = z.string().meta({ ref: 'CustomMetricArn' })

export type CustomMetricArn = z.infer<typeof CustomMetricArnSchema>

export const CreateCustomMetricResponseSchema = z
  .object({
    metricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the custom metric to be used in the metric report. ',
          }),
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
  .meta({ ref: 'CreateCustomMetricResponse' })

export type CreateCustomMetricResponse = z.infer<typeof CreateCustomMetricResponseSchema>

export const DimensionNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'DimensionName' })

export type DimensionName = z.infer<typeof DimensionNameSchema>

export const DimensionArnSchema = z.string().meta({ ref: 'DimensionArn' })

export type DimensionArn = z.infer<typeof DimensionArnSchema>

export const CreateDimensionResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateDimensionResponse' })

export type CreateDimensionResponse = z.infer<typeof CreateDimensionResponseSchema>

export const DimensionStringValueSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'DimensionStringValue' })

export type DimensionStringValue = z.infer<typeof DimensionStringValueSchema>

export const DomainConfigurationNameSchema = z
  .string()
  .regex(/[\w.-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'DomainConfigurationName' })

export type DomainConfigurationName = z.infer<typeof DomainConfigurationNameSchema>

export const DomainConfigurationArnSchema = z.string().meta({ ref: 'DomainConfigurationArn' })

export type DomainConfigurationArn = z.infer<typeof DomainConfigurationArnSchema>

export const CreateDomainConfigurationResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateDomainConfigurationResponse' })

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
  .meta({ ref: 'AcmCertificateArn' })

export type AcmCertificateArn = z.infer<typeof AcmCertificateArnSchema>

export const AllowAuthorizerOverrideSchema = z.boolean().meta({ ref: 'AllowAuthorizerOverride' })

export type AllowAuthorizerOverride = z.infer<typeof AllowAuthorizerOverrideSchema>

export const CertificateValidationExceptionSchema = z
  .any()
  .meta({ ref: 'CertificateValidationException' })

export type CertificateValidationException = z.infer<typeof CertificateValidationExceptionSchema>

export const ThingGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingGroupName' })

export type ThingGroupName = z.infer<typeof ThingGroupNameSchema>

export const ThingGroupArnSchema = z.string().meta({ ref: 'ThingGroupArn' })

export type ThingGroupArn = z.infer<typeof ThingGroupArnSchema>

export const ThingGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingGroupId' })

export type ThingGroupId = z.infer<typeof ThingGroupIdSchema>

export const IndexNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'IndexName' })

export type IndexName = z.infer<typeof IndexNameSchema>

export const QueryStringSchema = z.string().min(1).meta({ ref: 'QueryString' })

export type QueryString = z.infer<typeof QueryStringSchema>

export const QueryVersionSchema = z.string().meta({ ref: 'QueryVersion' })

export type QueryVersion = z.infer<typeof QueryVersionSchema>

export const CreateDynamicThingGroupResponseSchema = z
  .object({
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
      .intersection(
        ThingGroupIdSchema,
        z.any().meta({ description: 'The dynamic thing group ID.' }),
      )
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
  .meta({ ref: 'CreateDynamicThingGroupResponse' })

export type CreateDynamicThingGroupResponse = z.infer<typeof CreateDynamicThingGroupResponseSchema>

export const ThingGroupDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)
  .meta({ ref: 'ThingGroupDescription' })

export type ThingGroupDescription = z.infer<typeof ThingGroupDescriptionSchema>

export const AttributeValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.,@\/:#-]*/)
  .max(800)
  .meta({ ref: 'AttributeValue' })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributesSchema = z
  .record(z.string(), AttributeValueSchema)
  .meta({ ref: 'Attributes' })

export type Attributes = z.infer<typeof AttributesSchema>

export const FlagSchema = z.boolean().meta({ ref: 'Flag' })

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
  .meta({ ref: 'AttributePayload' })

export type AttributePayload = z.infer<typeof AttributePayloadSchema>

export const InvalidQueryExceptionSchema = z.any().meta({ ref: 'InvalidQueryException' })

export type InvalidQueryException = z.infer<typeof InvalidQueryExceptionSchema>

export const FleetMetricNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-\.]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'FleetMetricName' })

export type FleetMetricName = z.infer<typeof FleetMetricNameSchema>

export const FleetMetricArnSchema = z.string().meta({ ref: 'FleetMetricArn' })

export type FleetMetricArn = z.infer<typeof FleetMetricArnSchema>

export const CreateFleetMetricResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateFleetMetricResponse' })

export type CreateFleetMetricResponse = z.infer<typeof CreateFleetMetricResponseSchema>

export const AggregationTypeNameSchema = z
  .enum(['Statistics', 'Percentiles', 'Cardinality'])
  .meta({ ref: 'AggregationTypeName' })

export type AggregationTypeName = z.infer<typeof AggregationTypeNameSchema>

export const AggregationTypeValueSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(12)
  .meta({ ref: 'AggregationTypeValue' })

export type AggregationTypeValue = z.infer<typeof AggregationTypeValueSchema>

export const AggregationTypeValuesSchema = z
  .array(AggregationTypeValueSchema)
  .meta({ ref: 'AggregationTypeValues' })

export type AggregationTypeValues = z.infer<typeof AggregationTypeValuesSchema>

export const InvalidAggregationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidAggregationException' })

export type InvalidAggregationException = z.infer<typeof InvalidAggregationExceptionSchema>

export const IndexNotReadyExceptionSchema = z.any().meta({ ref: 'IndexNotReadyException' })

export type IndexNotReadyException = z.infer<typeof IndexNotReadyExceptionSchema>

export const CreateJobResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateJobResponse' })

export type CreateJobResponse = z.infer<typeof CreateJobResponseSchema>

export const ExpiresInSecSchema = z.int().min(60).max(3600).meta({ ref: 'ExpiresInSec' })

export type ExpiresInSec = z.infer<typeof ExpiresInSecSchema>

export const MaxJobExecutionsPerMinSchema = z.int().min(1).meta({ ref: 'MaxJobExecutionsPerMin' })

export type MaxJobExecutionsPerMin = z.infer<typeof MaxJobExecutionsPerMinSchema>

export const RolloutRatePerMinuteSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'RolloutRatePerMinute' })

export type RolloutRatePerMinute = z.infer<typeof RolloutRatePerMinuteSchema>

export const IncrementFactorSchema = z.number().min(1.1).max(5).meta({ ref: 'IncrementFactor' })

export type IncrementFactor = z.infer<typeof IncrementFactorSchema>

export const NumberOfThingsSchema = z.int().min(1).meta({ ref: 'NumberOfThings' })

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
  .meta({ ref: 'RateIncreaseCriteria' })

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
  .meta({ ref: 'ExponentialRolloutRate' })

export type ExponentialRolloutRate = z.infer<typeof ExponentialRolloutRateSchema>

export const JobExecutionFailureTypeSchema = z
  .enum(['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'])
  .meta({ ref: 'JobExecutionFailureType' })

export type JobExecutionFailureType = z.infer<typeof JobExecutionFailureTypeSchema>

export const AbortActionSchema = z.literal('CANCEL').meta({ ref: 'AbortAction' })

export type AbortAction = z.infer<typeof AbortActionSchema>

export const AbortThresholdPercentageSchema = z
  .number()
  .max(100)
  .meta({ ref: 'AbortThresholdPercentage' })

export type AbortThresholdPercentage = z.infer<typeof AbortThresholdPercentageSchema>

export const MinimumNumberOfExecutedThingsSchema = z
  .int()
  .min(1)
  .meta({ ref: 'MinimumNumberOfExecutedThings' })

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
  .meta({ ref: 'AbortCriteria' })

export type AbortCriteria = z.infer<typeof AbortCriteriaSchema>

export const AbortCriteriaListSchema = z
  .array(AbortCriteriaSchema)
  .min(1)
  .meta({ ref: 'AbortCriteriaList' })

export type AbortCriteriaList = z.infer<typeof AbortCriteriaListSchema>

export const InProgressTimeoutInMinutesSchema = z.int().meta({ ref: 'InProgressTimeoutInMinutes' })

export type InProgressTimeoutInMinutes = z.infer<typeof InProgressTimeoutInMinutesSchema>

export const RetryableFailureTypeSchema = z
  .enum(['FAILED', 'TIMED_OUT', 'ALL'])
  .meta({ ref: 'RetryableFailureType' })

export type RetryableFailureType = z.infer<typeof RetryableFailureTypeSchema>

export const NumberOfRetriesSchema = z.int().min(0).max(10).meta({ ref: 'NumberOfRetries' })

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
  .meta({ ref: 'RetryCriteria' })

export type RetryCriteria = z.infer<typeof RetryCriteriaSchema>

export const RetryCriteriaListSchema = z
  .array(RetryCriteriaSchema)
  .min(1)
  .max(2)
  .meta({ ref: 'RetryCriteriaList' })

export type RetryCriteriaList = z.infer<typeof RetryCriteriaListSchema>

export const ParameterValueSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .min(1)
  .max(512)
  .meta({ ref: 'ParameterValue' })

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const StringDateTimeSchema = z.string().min(1).max(64).meta({ ref: 'StringDateTime' })

export type StringDateTime = z.infer<typeof StringDateTimeSchema>

export const JobEndBehaviorSchema = z
  .enum(['STOP_ROLLOUT', 'CANCEL', 'FORCE_CANCEL'])
  .meta({ ref: 'JobEndBehavior' })

export type JobEndBehavior = z.infer<typeof JobEndBehaviorSchema>

export const CronExpressionSchema = z.string().min(1).max(256).meta({ ref: 'CronExpression' })

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const DurationInMinutesSchema = z.int().min(30).max(1430).meta({ ref: 'DurationInMinutes' })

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
  .meta({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const MaintenanceWindowsSchema = z
  .array(MaintenanceWindowSchema)
  .meta({ ref: 'MaintenanceWindows' })

export type MaintenanceWindows = z.infer<typeof MaintenanceWindowsSchema>

export const JobTemplateArnSchema = z
  .string()
  .regex(/^arn:[!-~]+$/)
  .min(1)
  .max(1600)
  .meta({ ref: 'JobTemplateArn' })

export type JobTemplateArn = z.infer<typeof JobTemplateArnSchema>

export const JobTemplateIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'JobTemplateId' })

export type JobTemplateId = z.infer<typeof JobTemplateIdSchema>

export const CreateJobTemplateResponseSchema = z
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
  })
  .meta({ ref: 'CreateJobTemplateResponse' })

export type CreateJobTemplateResponse = z.infer<typeof CreateJobTemplateResponseSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const PublicKeySchema = z.string().min(1).meta({ ref: 'PublicKey' })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const PrivateKeySchema = z.string().min(1).meta({ ref: 'PrivateKey' })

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
  .meta({ ref: 'KeyPair' })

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
  .meta({ ref: 'CreateKeysAndCertificateResponse' })

export type CreateKeysAndCertificateResponse = z.infer<
  typeof CreateKeysAndCertificateResponseSchema
>

export const MitigationActionArnSchema = z.string().meta({ ref: 'MitigationActionArn' })

export type MitigationActionArn = z.infer<typeof MitigationActionArnSchema>

export const MitigationActionIdSchema = z.string().meta({ ref: 'MitigationActionId' })

export type MitigationActionId = z.infer<typeof MitigationActionIdSchema>

export const CreateMitigationActionResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateMitigationActionResponse' })

export type CreateMitigationActionResponse = z.infer<typeof CreateMitigationActionResponseSchema>

export const DeviceCertificateUpdateActionSchema = z
  .literal('DEACTIVATE')
  .meta({ ref: 'DeviceCertificateUpdateAction' })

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
  .meta({ ref: 'UpdateDeviceCertificateParams' })

export type UpdateDeviceCertificateParams = z.infer<typeof UpdateDeviceCertificateParamsSchema>

export const CACertificateUpdateActionSchema = z
  .literal('DEACTIVATE')
  .meta({ ref: 'CACertificateUpdateAction' })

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
  .meta({ ref: 'UpdateCACertificateParams' })

export type UpdateCACertificateParams = z.infer<typeof UpdateCACertificateParamsSchema>

export const ThingGroupNamesSchema = z
  .array(ThingGroupNameSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'ThingGroupNames' })

export type ThingGroupNames = z.infer<typeof ThingGroupNamesSchema>

export const NullableBooleanSchema = z.boolean().meta({ ref: 'NullableBoolean' })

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
  .meta({ ref: 'AddThingsToThingGroupParams' })

export type AddThingsToThingGroupParams = z.infer<typeof AddThingsToThingGroupParamsSchema>

export const PolicyTemplateNameSchema = z
  .literal('BLANK_POLICY')
  .meta({ ref: 'PolicyTemplateName' })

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
  .meta({ ref: 'ReplaceDefaultPolicyVersionParams' })

export type ReplaceDefaultPolicyVersionParams = z.infer<
  typeof ReplaceDefaultPolicyVersionParamsSchema
>

export const LogLevelSchema = z
  .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
  .meta({ ref: 'LogLevel' })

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
  .meta({ ref: 'EnableIoTLoggingParams' })

export type EnableIoTLoggingParams = z.infer<typeof EnableIoTLoggingParamsSchema>

export const SnsTopicArnSchema = z.string().max(350).meta({ ref: 'SnsTopicArn' })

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
  .meta({ ref: 'PublishFindingToSnsParams' })

export type PublishFindingToSnsParams = z.infer<typeof PublishFindingToSnsParamsSchema>

export const OTAUpdateIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'OTAUpdateId' })

export type OTAUpdateId = z.infer<typeof OTAUpdateIdSchema>

export const AwsIotJobIdSchema = z.string().meta({ ref: 'AwsIotJobId' })

export type AwsIotJobId = z.infer<typeof AwsIotJobIdSchema>

export const OTAUpdateArnSchema = z.string().meta({ ref: 'OTAUpdateArn' })

export type OTAUpdateArn = z.infer<typeof OTAUpdateArnSchema>

export const AwsIotJobArnSchema = z.string().meta({ ref: 'AwsIotJobArn' })

export type AwsIotJobArn = z.infer<typeof AwsIotJobArnSchema>

export const OTAUpdateStatusSchema = z
  .enum([
    'CREATE_PENDING',
    'CREATE_IN_PROGRESS',
    'CREATE_COMPLETE',
    'CREATE_FAILED',
    'DELETE_IN_PROGRESS',
    'DELETE_FAILED',
  ])
  .meta({ ref: 'OTAUpdateStatus' })

export type OTAUpdateStatus = z.infer<typeof OTAUpdateStatusSchema>

export const CreateOTAUpdateResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateOTAUpdateResponse' })

export type CreateOTAUpdateResponse = z.infer<typeof CreateOTAUpdateResponseSchema>

export const TargetSchema = z.string().meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const ProtocolSchema = z.enum(['MQTT', 'HTTP']).meta({ ref: 'Protocol' })

export type Protocol = z.infer<typeof ProtocolSchema>

export const MaximumPerMinuteSchema = z.int().min(1).max(1000).meta({ ref: 'MaximumPerMinute' })

export type MaximumPerMinute = z.infer<typeof MaximumPerMinuteSchema>

export const AwsJobRolloutRatePerMinuteSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'AwsJobRolloutRatePerMinute' })

export type AwsJobRolloutRatePerMinute = z.infer<typeof AwsJobRolloutRatePerMinuteSchema>

export const AwsJobRolloutIncrementFactorSchema = z
  .number()
  .meta({ ref: 'AwsJobRolloutIncrementFactor' })

export type AwsJobRolloutIncrementFactor = z.infer<typeof AwsJobRolloutIncrementFactorSchema>

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = z
  .int()
  .min(1)
  .meta({ ref: 'AwsJobRateIncreaseCriteriaNumberOfThings' })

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
  .meta({ ref: 'AwsJobRateIncreaseCriteria' })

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
  .meta({ ref: 'AwsJobExponentialRolloutRate' })

export type AwsJobExponentialRolloutRate = z.infer<typeof AwsJobExponentialRolloutRateSchema>

export const ExpiresInSecondsSchema = z.int().meta({ ref: 'ExpiresInSeconds' })

export type ExpiresInSeconds = z.infer<typeof ExpiresInSecondsSchema>

export const AwsJobAbortCriteriaFailureTypeSchema = z
  .enum(['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'])
  .meta({ ref: 'AwsJobAbortCriteriaFailureType' })

export type AwsJobAbortCriteriaFailureType = z.infer<typeof AwsJobAbortCriteriaFailureTypeSchema>

export const AwsJobAbortCriteriaAbortActionSchema = z
  .literal('CANCEL')
  .meta({ ref: 'AwsJobAbortCriteriaAbortAction' })

export type AwsJobAbortCriteriaAbortAction = z.infer<typeof AwsJobAbortCriteriaAbortActionSchema>

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = z
  .number()
  .max(100)
  .meta({ ref: 'AwsJobAbortCriteriaAbortThresholdPercentage' })

export type AwsJobAbortCriteriaAbortThresholdPercentage = z.infer<
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema
>

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = z
  .int()
  .min(1)
  .meta({ ref: 'AwsJobAbortCriteriaMinimumNumberOfExecutedThings' })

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
  .meta({ ref: 'AwsJobAbortCriteria' })

export type AwsJobAbortCriteria = z.infer<typeof AwsJobAbortCriteriaSchema>

export const AwsJobAbortCriteriaListSchema = z
  .array(AwsJobAbortCriteriaSchema)
  .min(1)
  .meta({ ref: 'AwsJobAbortCriteriaList' })

export type AwsJobAbortCriteriaList = z.infer<typeof AwsJobAbortCriteriaListSchema>

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = z
  .int()
  .meta({ ref: 'AwsJobTimeoutInProgressTimeoutInMinutes' })

export type AwsJobTimeoutInProgressTimeoutInMinutes = z.infer<
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema
>

export const FileNameSchema = z.string().meta({ ref: 'FileName' })

export type FileName = z.infer<typeof FileNameSchema>

export const FileTypeSchema = z.int().min(0).max(255).meta({ ref: 'FileType' })

export type FileType = z.infer<typeof FileTypeSchema>

export const OTAUpdateFileVersionSchema = z.string().meta({ ref: 'OTAUpdateFileVersion' })

export type OTAUpdateFileVersion = z.infer<typeof OTAUpdateFileVersionSchema>

export const StreamIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'StreamId' })

export type StreamId = z.infer<typeof StreamIdSchema>

export const FileIdSchema = z.int().min(0).max(255).meta({ ref: 'FileId' })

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
  .meta({ ref: 'Stream' })

export type Stream = z.infer<typeof StreamSchema>

export const S3BucketSchema = z.string().min(1).meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const S3VersionSchema = z.string().meta({ ref: 'S3Version' })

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
  .meta({ ref: 'S3Location' })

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
  .meta({ ref: 'FileLocation' })

export type FileLocation = z.infer<typeof FileLocationSchema>

export const SigningJobIdSchema = z.string().meta({ ref: 'SigningJobId' })

export type SigningJobId = z.infer<typeof SigningJobIdSchema>

export const PlatformSchema = z.string().meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const CertificatePathOnDeviceSchema = z.string().meta({ ref: 'CertificatePathOnDevice' })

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
  .meta({ ref: 'SigningProfileParameter' })

export type SigningProfileParameter = z.infer<typeof SigningProfileParameterSchema>

export const SigningProfileNameSchema = z.string().meta({ ref: 'SigningProfileName' })

export type SigningProfileName = z.infer<typeof SigningProfileNameSchema>

export const PrefixSchema = z.string().meta({ ref: 'Prefix' })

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
  .meta({ ref: 'S3Destination' })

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
  .meta({ ref: 'Destination' })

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
  .meta({ ref: 'StartSigningJobParameter' })

export type StartSigningJobParameter = z.infer<typeof StartSigningJobParameterSchema>

export const SignatureSchema = z.string().meta({ ref: 'Signature' })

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
  .meta({ ref: 'CodeSigningSignature' })

export type CodeSigningSignature = z.infer<typeof CodeSigningSignatureSchema>

export const CertificateNameSchema = z.string().meta({ ref: 'CertificateName' })

export type CertificateName = z.infer<typeof CertificateNameSchema>

export const InlineDocumentSchema = z.string().meta({ ref: 'InlineDocument' })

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
  .meta({ ref: 'CodeSigningCertificateChain' })

export type CodeSigningCertificateChain = z.infer<typeof CodeSigningCertificateChainSchema>

export const HashAlgorithmSchema = z.string().meta({ ref: 'HashAlgorithm' })

export type HashAlgorithm = z.infer<typeof HashAlgorithmSchema>

export const SignatureAlgorithmSchema = z.string().meta({ ref: 'SignatureAlgorithm' })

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
  .meta({ ref: 'CustomCodeSigning' })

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
  .meta({ ref: 'CodeSigning' })

export type CodeSigning = z.infer<typeof CodeSigningSchema>

export const ValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(4096)
  .meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const AttributesMapSchema = z.record(z.string(), ValueSchema).meta({ ref: 'AttributesMap' })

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
  .meta({ ref: 'OTAUpdateFile' })

export type OTAUpdateFile = z.infer<typeof OTAUpdateFileSchema>

export const PolicyArnSchema = z.string().meta({ ref: 'PolicyArn' })

export type PolicyArn = z.infer<typeof PolicyArnSchema>

export const PolicyDocumentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(404600)
  .meta({ ref: 'PolicyDocument' })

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
  .meta({ ref: 'CreatePolicyResponse' })

export type CreatePolicyResponse = z.infer<typeof CreatePolicyResponseSchema>

export const MalformedPolicyExceptionSchema = z.any().meta({ ref: 'MalformedPolicyException' })

export type MalformedPolicyException = z.infer<typeof MalformedPolicyExceptionSchema>

export const IsDefaultVersionSchema = z.boolean().meta({ ref: 'IsDefaultVersion' })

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
  .meta({ ref: 'CreatePolicyVersionResponse' })

export type CreatePolicyVersionResponse = z.infer<typeof CreatePolicyVersionResponseSchema>

export const VersionsLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'VersionsLimitExceededException' })

export type VersionsLimitExceededException = z.infer<typeof VersionsLimitExceededExceptionSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateType' })

export type DateType = z.infer<typeof DateTypeSchema>

export const CreateProvisioningClaimResponseSchema = z
  .object({
    certificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The ID of the certificate.' }),
      )
      .exactOptional(),
    certificatePem: z
      .intersection(
        CertificatePemSchema,
        z.any().meta({ description: 'The provisioning claim certificate.' }),
      )
      .exactOptional(),
    keyPair: z
      .intersection(
        KeyPairSchema,
        z.any().meta({ description: 'The provisioning claim key pair.' }),
      )
      .exactOptional(),
    expiration: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The provisioning claim expiration time.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProvisioningClaimResponse' })

export type CreateProvisioningClaimResponse = z.infer<typeof CreateProvisioningClaimResponseSchema>

export const TemplateArnSchema = z.string().meta({ ref: 'TemplateArn' })

export type TemplateArn = z.infer<typeof TemplateArnSchema>

export const TemplateNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z_-]+$/)
  .min(1)
  .max(36)
  .meta({ ref: 'TemplateName' })

export type TemplateName = z.infer<typeof TemplateNameSchema>

export const TemplateVersionIdSchema = z.int().meta({ ref: 'TemplateVersionId' })

export type TemplateVersionId = z.infer<typeof TemplateVersionIdSchema>

export const CreateProvisioningTemplateResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateProvisioningTemplateResponse' })

export type CreateProvisioningTemplateResponse = z.infer<
  typeof CreateProvisioningTemplateResponseSchema
>

export const PayloadVersionSchema = z
  .string()
  .regex(/^[0-9-]+$/)
  .min(10)
  .max(32)
  .meta({ ref: 'PayloadVersion' })

export type PayloadVersion = z.infer<typeof PayloadVersionSchema>

export const CreateProvisioningTemplateVersionResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateProvisioningTemplateVersionResponse' })

export type CreateProvisioningTemplateVersionResponse = z.infer<
  typeof CreateProvisioningTemplateVersionResponseSchema
>

export const RoleAliasSchema = z
  .string()
  .regex(/[\w=,@-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'RoleAlias' })

export type RoleAlias = z.infer<typeof RoleAliasSchema>

export const CreateRoleAliasResponseSchema = z
  .object({
    roleAlias: z
      .intersection(RoleAliasSchema, z.any().meta({ description: 'The role alias.' }))
      .exactOptional(),
    roleAliasArn: z
      .intersection(RoleAliasArnSchema, z.any().meta({ description: 'The role alias ARN.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateRoleAliasResponse' })

export type CreateRoleAliasResponse = z.infer<typeof CreateRoleAliasResponseSchema>

export const ScheduledAuditArnSchema = z.string().meta({ ref: 'ScheduledAuditArn' })

export type ScheduledAuditArn = z.infer<typeof ScheduledAuditArnSchema>

export const CreateScheduledAuditResponseSchema = z
  .object({
    scheduledAuditArn: z
      .intersection(
        ScheduledAuditArnSchema,
        z.any().meta({ description: 'The ARN of the scheduled audit.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateScheduledAuditResponse' })

export type CreateScheduledAuditResponse = z.infer<typeof CreateScheduledAuditResponseSchema>

export const AuditCheckNameSchema = z
  .string()
  .meta({
    description:
      'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
  })
  .meta({ ref: 'AuditCheckName' })

export type AuditCheckName = z.infer<typeof AuditCheckNameSchema>

export const SecurityProfileNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'SecurityProfileName' })

export type SecurityProfileName = z.infer<typeof SecurityProfileNameSchema>

export const SecurityProfileArnSchema = z.string().meta({ ref: 'SecurityProfileArn' })

export type SecurityProfileArn = z.infer<typeof SecurityProfileArnSchema>

export const CreateSecurityProfileResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateSecurityProfileResponse' })

export type CreateSecurityProfileResponse = z.infer<typeof CreateSecurityProfileResponseSchema>

export const BehaviorNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'BehaviorName' })

export type BehaviorName = z.infer<typeof BehaviorNameSchema>

export const BehaviorMetricSchema = z.string().meta({ ref: 'BehaviorMetric' })

export type BehaviorMetric = z.infer<typeof BehaviorMetricSchema>

export const DimensionValueOperatorSchema = z
  .enum(['IN', 'NOT_IN'])
  .meta({ ref: 'DimensionValueOperator' })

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
  .meta({ ref: 'MetricDimension' })

export type MetricDimension = z.infer<typeof MetricDimensionSchema>

export const ComparisonOperatorSchema = z
  .enum([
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
  .meta({ ref: 'ComparisonOperator' })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const UnsignedLongSchema = z.int().min(0).meta({ ref: 'UnsignedLong' })

export type UnsignedLong = z.infer<typeof UnsignedLongSchema>

export const CidrSchema = z
  .string()
  .regex(/[a-fA-F0-9:\.\/]+/)
  .min(2)
  .max(43)
  .meta({ ref: 'Cidr' })

export type Cidr = z.infer<typeof CidrSchema>

export const CidrsSchema = z.array(CidrSchema).meta({ ref: 'Cidrs' })

export type Cidrs = z.infer<typeof CidrsSchema>

export const PortSchema = z.int().min(0).max(65535).meta({ ref: 'Port' })

export type Port = z.infer<typeof PortSchema>

export const PortsSchema = z.array(PortSchema).meta({ ref: 'Ports' })

export type Ports = z.infer<typeof PortsSchema>

export const NumberSchema = z.number().meta({ ref: 'Number' })

export type Number = z.infer<typeof NumberSchema>

export const NumberListSchema = z.array(NumberSchema).meta({ ref: 'NumberList' })

export type NumberList = z.infer<typeof NumberListSchema>

export const StringValueSchema = z.string().meta({ ref: 'stringValue' })

export type StringValue = z.infer<typeof StringValueSchema>

export const StringListSchema = z.array(StringValueSchema).meta({ ref: 'StringList' })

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
  .meta({ ref: 'MetricValue' })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const DurationSecondsSchema = z.int().meta({ ref: 'DurationSeconds' })

export type DurationSeconds = z.infer<typeof DurationSecondsSchema>

export const ConsecutiveDatapointsToAlarmSchema = z
  .int()
  .min(1)
  .max(10)
  .meta({ ref: 'ConsecutiveDatapointsToAlarm' })

export type ConsecutiveDatapointsToAlarm = z.infer<typeof ConsecutiveDatapointsToAlarmSchema>

export const ConsecutiveDatapointsToClearSchema = z
  .int()
  .min(1)
  .max(10)
  .meta({ ref: 'ConsecutiveDatapointsToClear' })

export type ConsecutiveDatapointsToClear = z.infer<typeof ConsecutiveDatapointsToClearSchema>

export const EvaluationStatisticSchema = z
  .string()
  .regex(/(p0|p0\.1|p0\.01|p1|p10|p50|p90|p99|p99\.9|p99\.99|p100)/)
  .meta({ ref: 'EvaluationStatistic' })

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
  .meta({ ref: 'StatisticalThreshold' })

export type StatisticalThreshold = z.infer<typeof StatisticalThresholdSchema>

export const ConfidenceLevelSchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH'])
  .meta({ ref: 'ConfidenceLevel' })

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
  .meta({ ref: 'MachineLearningDetectionConfig' })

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
  .meta({ ref: 'BehaviorCriteria' })

export type BehaviorCriteria = z.infer<typeof BehaviorCriteriaSchema>

export const SuppressAlertsSchema = z.boolean().meta({ ref: 'SuppressAlerts' })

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
  .meta({ ref: 'Behavior' })

export type Behavior = z.infer<typeof BehaviorSchema>

export const AlertTargetArnSchema = z.string().meta({ ref: 'AlertTargetArn' })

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
  .meta({ ref: 'AlertTarget' })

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
  .meta({ ref: 'MetricToRetain' })

export type MetricToRetain = z.infer<typeof MetricToRetainSchema>

export const StreamArnSchema = z.string().meta({ ref: 'StreamArn' })

export type StreamArn = z.infer<typeof StreamArnSchema>

export const StreamDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)
  .meta({ ref: 'StreamDescription' })

export type StreamDescription = z.infer<typeof StreamDescriptionSchema>

export const StreamVersionSchema = z.int().min(0).max(65535).meta({ ref: 'StreamVersion' })

export type StreamVersion = z.infer<typeof StreamVersionSchema>

export const CreateStreamResponseSchema = z
  .object({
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
      .intersection(
        StreamVersionSchema,
        z.any().meta({ description: 'The version of the stream.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateStreamResponse' })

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
  .meta({ ref: 'StreamFile' })

export type StreamFile = z.infer<typeof StreamFileSchema>

export const ThingNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingName' })

export type ThingName = z.infer<typeof ThingNameSchema>

export const ThingArnSchema = z.string().meta({ ref: 'ThingArn' })

export type ThingArn = z.infer<typeof ThingArnSchema>

export const ThingIdSchema = z.string().meta({ ref: 'ThingId' })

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
  .meta({ ref: 'CreateThingResponse' })

export type CreateThingResponse = z.infer<typeof CreateThingResponseSchema>

export const CreateThingGroupResponseSchema = z
  .object({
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
  .meta({ ref: 'CreateThingGroupResponse' })

export type CreateThingGroupResponse = z.infer<typeof CreateThingGroupResponseSchema>

export const ThingTypeNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ThingTypeName' })

export type ThingTypeName = z.infer<typeof ThingTypeNameSchema>

export const ThingTypeArnSchema = z.string().meta({ ref: 'ThingTypeArn' })

export type ThingTypeArn = z.infer<typeof ThingTypeArnSchema>

export const ThingTypeIdSchema = z.string().meta({ ref: 'ThingTypeId' })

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
  .meta({ ref: 'CreateThingTypeResponse' })

export type CreateThingTypeResponse = z.infer<typeof CreateThingTypeResponseSchema>

export const ThingTypeDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(2028)
  .meta({ ref: 'ThingTypeDescription' })

export type ThingTypeDescription = z.infer<typeof ThingTypeDescriptionSchema>

export const AttributeNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.,@\/:#-]+/)
  .max(128)
  .meta({ ref: 'AttributeName' })

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const SearchableAttributesSchema = z
  .array(AttributeNameSchema)
  .meta({ ref: 'SearchableAttributes' })

export type SearchableAttributes = z.infer<typeof SearchableAttributesSchema>

export const SQLSchema = z.string().meta({ ref: 'SQL' })

export type SQL = z.infer<typeof SQLSchema>

export const DescriptionSchema = z.string().meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const TableNameSchema = z.string().meta({ ref: 'TableName' })

export type TableName = z.infer<typeof TableNameSchema>

export const AwsArnSchema = z.string().meta({ ref: 'AwsArn' })

export type AwsArn = z.infer<typeof AwsArnSchema>

export const DynamoOperationSchema = z.string().meta({ ref: 'DynamoOperation' })

export type DynamoOperation = z.infer<typeof DynamoOperationSchema>

export const HashKeyFieldSchema = z.string().meta({ ref: 'HashKeyField' })

export type HashKeyField = z.infer<typeof HashKeyFieldSchema>

export const HashKeyValueSchema = z.string().meta({ ref: 'HashKeyValue' })

export type HashKeyValue = z.infer<typeof HashKeyValueSchema>

export const DynamoKeyTypeSchema = z.enum(['STRING', 'NUMBER']).meta({ ref: 'DynamoKeyType' })

export type DynamoKeyType = z.infer<typeof DynamoKeyTypeSchema>

export const RangeKeyFieldSchema = z.string().meta({ ref: 'RangeKeyField' })

export type RangeKeyField = z.infer<typeof RangeKeyFieldSchema>

export const RangeKeyValueSchema = z.string().meta({ ref: 'RangeKeyValue' })

export type RangeKeyValue = z.infer<typeof RangeKeyValueSchema>

export const PayloadFieldSchema = z.string().meta({ ref: 'PayloadField' })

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
  .meta({ ref: 'DynamoDBAction' })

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
  .meta({ ref: 'PutItemInput' })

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
  .meta({ ref: 'DynamoDBv2Action' })

export type DynamoDBv2Action = z.infer<typeof DynamoDBv2ActionSchema>

export const FunctionArnSchema = z.string().meta({ ref: 'FunctionArn' })

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const LambdaActionSchema = z
  .object({
    functionArn: z.intersection(
      FunctionArnSchema,
      z.any().meta({ description: 'The ARN of the Lambda function.' }),
    ),
  })
  .meta({ description: 'Describes an action to invoke a Lambda function.' })
  .meta({ ref: 'LambdaAction' })

export type LambdaAction = z.infer<typeof LambdaActionSchema>

export const MessageFormatSchema = z.enum(['RAW', 'JSON']).meta({ ref: 'MessageFormat' })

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
  .meta({ ref: 'SnsAction' })

export type SnsAction = z.infer<typeof SnsActionSchema>

export const QueueUrlSchema = z.string().meta({ ref: 'QueueUrl' })

export type QueueUrl = z.infer<typeof QueueUrlSchema>

export const UseBase64Schema = z.boolean().meta({ ref: 'UseBase64' })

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
  .meta({ ref: 'SqsAction' })

export type SqsAction = z.infer<typeof SqsActionSchema>

export const StreamNameSchema = z.string().meta({ ref: 'StreamName' })

export type StreamName = z.infer<typeof StreamNameSchema>

export const PartitionKeySchema = z.string().meta({ ref: 'PartitionKey' })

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
  .meta({ ref: 'KinesisAction' })

export type KinesisAction = z.infer<typeof KinesisActionSchema>

export const TopicPatternSchema = z.string().meta({ ref: 'TopicPattern' })

export type TopicPattern = z.infer<typeof TopicPatternSchema>

export const QosSchema = z.int().min(0).max(1).meta({ ref: 'Qos' })

export type Qos = z.infer<typeof QosSchema>

export const PayloadFormatIndicatorSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ ref: 'PayloadFormatIndicator' })

export type PayloadFormatIndicator = z.infer<typeof PayloadFormatIndicatorSchema>

export const ContentTypeSchema = z.string().min(0).max(1024).meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const ResponseTopicSchema = z.string().min(0).max(1024).meta({ ref: 'ResponseTopic' })

export type ResponseTopic = z.infer<typeof ResponseTopicSchema>

export const CorrelationDataSchema = z.string().min(0).max(1024).meta({ ref: 'CorrelationData' })

export type CorrelationData = z.infer<typeof CorrelationDataSchema>

export const MessageExpirySchema = z.string().min(0).max(1024).meta({ ref: 'MessageExpiry' })

export type MessageExpiry = z.infer<typeof MessageExpirySchema>

export const UserPropertyKeySchema = z.string().min(0).max(1024).meta({ ref: 'UserPropertyKey' })

export type UserPropertyKey = z.infer<typeof UserPropertyKeySchema>

export const UserPropertyValueSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ ref: 'UserPropertyValue' })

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
  .meta({ ref: 'UserProperty' })

export type UserProperty = z.infer<typeof UserPropertySchema>

export const UserPropertiesSchema = z
  .array(UserPropertySchema)
  .min(1)
  .max(100)
  .meta({ ref: 'UserProperties' })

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
  .meta({ ref: 'MqttHeaders' })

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
  .meta({ ref: 'RepublishAction' })

export type RepublishAction = z.infer<typeof RepublishActionSchema>

export const BucketNameSchema = z.string().meta({ ref: 'BucketName' })

export type BucketName = z.infer<typeof BucketNameSchema>

export const KeySchema = z.string().meta({ ref: 'Key' })

export type Key = z.infer<typeof KeySchema>

export const CannedAccessControlListSchema = z
  .enum([
    'private',
    'public-read',
    'public-read-write',
    'aws-exec-read',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
    'log-delivery-write',
  ])
  .meta({ ref: 'CannedAccessControlList' })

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
  .meta({ ref: 'S3Action' })

export type S3Action = z.infer<typeof S3ActionSchema>

export const DeliveryStreamNameSchema = z.string().meta({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = z.infer<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = z
  .string()
  .regex(/([\n\t])|(\r\n)|(,)/)
  .meta({ ref: 'FirehoseSeparator' })

export type FirehoseSeparator = z.infer<typeof FirehoseSeparatorSchema>

export const BatchModeSchema = z.boolean().meta({ ref: 'BatchMode' })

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
  .meta({ ref: 'FirehoseAction' })

export type FirehoseAction = z.infer<typeof FirehoseActionSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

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
  .meta({ ref: 'CloudwatchMetricAction' })

export type CloudwatchMetricAction = z.infer<typeof CloudwatchMetricActionSchema>

export const AlarmNameSchema = z.string().meta({ ref: 'AlarmName' })

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const StateReasonSchema = z.string().meta({ ref: 'StateReason' })

export type StateReason = z.infer<typeof StateReasonSchema>

export const StateValueSchema = z.string().meta({ ref: 'StateValue' })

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
  .meta({ ref: 'CloudwatchAlarmAction' })

export type CloudwatchAlarmAction = z.infer<typeof CloudwatchAlarmActionSchema>

export const LogGroupNameSchema = z.string().meta({ ref: 'LogGroupName' })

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
  .meta({ ref: 'CloudwatchLogsAction' })

export type CloudwatchLogsAction = z.infer<typeof CloudwatchLogsActionSchema>

export const ElasticsearchEndpointSchema = z
  .string()
  .regex(/https?:\/\/.*/)
  .meta({ ref: 'ElasticsearchEndpoint' })

export type ElasticsearchEndpoint = z.infer<typeof ElasticsearchEndpointSchema>

export const ElasticsearchIndexSchema = z.string().meta({ ref: 'ElasticsearchIndex' })

export type ElasticsearchIndex = z.infer<typeof ElasticsearchIndexSchema>

export const ElasticsearchTypeSchema = z.string().meta({ ref: 'ElasticsearchType' })

export type ElasticsearchType = z.infer<typeof ElasticsearchTypeSchema>

export const ElasticsearchIdSchema = z.string().meta({ ref: 'ElasticsearchId' })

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
  .meta({ ref: 'ElasticsearchAction' })

export type ElasticsearchAction = z.infer<typeof ElasticsearchActionSchema>

export const SalesforceTokenSchema = z.string().min(40).meta({ ref: 'SalesforceToken' })

export type SalesforceToken = z.infer<typeof SalesforceTokenSchema>

export const SalesforceEndpointSchema = z
  .string()
  .regex(
    /https:\/\/ingestion-[a-zA-Z0-9]{1,12}\.[a-zA-Z0-9]+\.((sfdc-matrix\.net)|(sfdcnow\.com))\/streams\/\w{1,20}\/\w{1,20}\/event/,
  )
  .max(2000)
  .meta({ ref: 'SalesforceEndpoint' })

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
  .meta({ ref: 'SalesforceAction' })

export type SalesforceAction = z.infer<typeof SalesforceActionSchema>

export const ChannelNameSchema = z.string().meta({ ref: 'ChannelName' })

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
  .meta({ ref: 'IotAnalyticsAction' })

export type IotAnalyticsAction = z.infer<typeof IotAnalyticsActionSchema>

export const InputNameSchema = z.string().min(1).max(128).meta({ ref: 'InputName' })

export type InputName = z.infer<typeof InputNameSchema>

export const MessageIdSchema = z.string().max(128).meta({ ref: 'MessageId' })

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
  .meta({ ref: 'IotEventsAction' })

export type IotEventsAction = z.infer<typeof IotEventsActionSchema>

export const AssetPropertyEntryIdSchema = z.string().meta({ ref: 'AssetPropertyEntryId' })

export type AssetPropertyEntryId = z.infer<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = z.string().meta({ ref: 'AssetId' })

export type AssetId = z.infer<typeof AssetIdSchema>

export const AssetPropertyIdSchema = z.string().meta({ ref: 'AssetPropertyId' })

export type AssetPropertyId = z.infer<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = z.string().min(1).meta({ ref: 'AssetPropertyAlias' })

export type AssetPropertyAlias = z.infer<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'AssetPropertyStringValue' })

export type AssetPropertyStringValue = z.infer<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = z.string().meta({ ref: 'AssetPropertyIntegerValue' })

export type AssetPropertyIntegerValue = z.infer<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = z.string().meta({ ref: 'AssetPropertyDoubleValue' })

export type AssetPropertyDoubleValue = z.infer<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = z.string().meta({ ref: 'AssetPropertyBooleanValue' })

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
  .meta({ ref: 'AssetPropertyVariant' })

export type AssetPropertyVariant = z.infer<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = z
  .string()
  .meta({ ref: 'AssetPropertyTimeInSeconds' })

export type AssetPropertyTimeInSeconds = z.infer<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = z
  .string()
  .meta({ ref: 'AssetPropertyOffsetInNanos' })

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
  .meta({ ref: 'AssetPropertyTimestamp' })

export type AssetPropertyTimestamp = z.infer<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = z.string().meta({ ref: 'AssetPropertyQuality' })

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
  .meta({ ref: 'AssetPropertyValue' })

export type AssetPropertyValue = z.infer<typeof AssetPropertyValueSchema>

export const AssetPropertyValueListSchema = z
  .array(AssetPropertyValueSchema)
  .min(1)
  .meta({ ref: 'AssetPropertyValueList' })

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
  .meta({ ref: 'PutAssetPropertyValueEntry' })

export type PutAssetPropertyValueEntry = z.infer<typeof PutAssetPropertyValueEntrySchema>

export const PutAssetPropertyValueEntryListSchema = z
  .array(PutAssetPropertyValueEntrySchema)
  .min(1)
  .meta({ ref: 'PutAssetPropertyValueEntryList' })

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
  .meta({ ref: 'IotSiteWiseAction' })

export type IotSiteWiseAction = z.infer<typeof IotSiteWiseActionSchema>

export const ExecutionNamePrefixSchema = z.string().meta({ ref: 'ExecutionNamePrefix' })

export type ExecutionNamePrefix = z.infer<typeof ExecutionNamePrefixSchema>

export const StateMachineNameSchema = z.string().meta({ ref: 'StateMachineName' })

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
  .meta({ ref: 'StepFunctionsAction' })

export type StepFunctionsAction = z.infer<typeof StepFunctionsActionSchema>

export const TimestreamDatabaseNameSchema = z.string().meta({ ref: 'TimestreamDatabaseName' })

export type TimestreamDatabaseName = z.infer<typeof TimestreamDatabaseNameSchema>

export const TimestreamTableNameSchema = z.string().meta({ ref: 'TimestreamTableName' })

export type TimestreamTableName = z.infer<typeof TimestreamTableNameSchema>

export const TimestreamDimensionNameSchema = z.string().meta({ ref: 'TimestreamDimensionName' })

export type TimestreamDimensionName = z.infer<typeof TimestreamDimensionNameSchema>

export const TimestreamDimensionValueSchema = z.string().meta({ ref: 'TimestreamDimensionValue' })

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
  .meta({ ref: 'TimestreamDimension' })

export type TimestreamDimension = z.infer<typeof TimestreamDimensionSchema>

export const TimestreamDimensionListSchema = z
  .array(TimestreamDimensionSchema)
  .min(1)
  .max(128)
  .meta({ ref: 'TimestreamDimensionList' })

export type TimestreamDimensionList = z.infer<typeof TimestreamDimensionListSchema>

export const TimestreamTimestampValueSchema = z.string().meta({ ref: 'TimestreamTimestampValue' })

export type TimestreamTimestampValue = z.infer<typeof TimestreamTimestampValueSchema>

export const TimestreamTimestampUnitSchema = z.string().meta({ ref: 'TimestreamTimestampUnit' })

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
  .meta({ ref: 'TimestreamTimestamp' })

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
  .meta({ ref: 'TimestreamAction' })

export type TimestreamAction = z.infer<typeof TimestreamActionSchema>

export const UrlSchema = z.string().max(2000).meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const HeaderKeySchema = z.string().min(1).max(256).meta({ ref: 'HeaderKey' })

export type HeaderKey = z.infer<typeof HeaderKeySchema>

export const HeaderValueSchema = z.string().meta({ ref: 'HeaderValue' })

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
  .meta({ ref: 'HttpActionHeader' })

export type HttpActionHeader = z.infer<typeof HttpActionHeaderSchema>

export const HeaderListSchema = z
  .array(HttpActionHeaderSchema)
  .min(0)
  .max(100)
  .meta({ ref: 'HeaderList' })

export type HeaderList = z.infer<typeof HeaderListSchema>

export const SigningRegionSchema = z.string().meta({ ref: 'SigningRegion' })

export type SigningRegion = z.infer<typeof SigningRegionSchema>

export const ServiceNameSchema = z.string().meta({ ref: 'ServiceName' })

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
  .meta({ ref: 'SigV4Authorization' })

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
  .meta({ ref: 'HttpAuthorization' })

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
  .meta({ ref: 'HttpAction' })

export type HttpAction = z.infer<typeof HttpActionSchema>

export const ClientPropertiesSchema = z
  .record(z.string(), StringSchema)
  .meta({ ref: 'ClientProperties' })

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
  .meta({ ref: 'KafkaAction' })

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
  .meta({ ref: 'OpenSearchAction' })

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
  .meta({ ref: 'LocationTimestamp' })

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
  .meta({ ref: 'LocationAction' })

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
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema).min(0).max(10).meta({ ref: 'ActionList' })

export type ActionList = z.infer<typeof ActionListSchema>

export const IsDisabledSchema = z.boolean().meta({ ref: 'IsDisabled' })

export type IsDisabled = z.infer<typeof IsDisabledSchema>

export const AwsIotSqlVersionSchema = z.string().meta({ ref: 'AwsIotSqlVersion' })

export type AwsIotSqlVersion = z.infer<typeof AwsIotSqlVersionSchema>

export const SqlParseExceptionSchema = z.any().meta({ ref: 'SqlParseException' })

export type SqlParseException = z.infer<typeof SqlParseExceptionSchema>

export const TopicRuleDestinationStatusSchema = z
  .enum(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING'])
  .meta({ ref: 'TopicRuleDestinationStatus' })

export type TopicRuleDestinationStatus = z.infer<typeof TopicRuleDestinationStatusSchema>

export const CreatedAtDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreatedAtDate' })

export type CreatedAtDate = z.infer<typeof CreatedAtDateSchema>

export const LastUpdatedAtDateSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastUpdatedAtDate' })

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
  .meta({ ref: 'HttpUrlDestinationProperties' })

export type HttpUrlDestinationProperties = z.infer<typeof HttpUrlDestinationPropertiesSchema>

export const SubnetIdSchema = z.string().meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdListSchema = z.array(SubnetIdSchema).meta({ ref: 'SubnetIdList' })

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = z.string().meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = z
  .array(SecurityGroupIdSchema)
  .meta({ ref: 'SecurityGroupList' })

export type SecurityGroupList = z.infer<typeof SecurityGroupListSchema>

export const VpcIdSchema = z.string().meta({ ref: 'VpcId' })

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
  .meta({ ref: 'VpcDestinationProperties' })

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
  .meta({ ref: 'TopicRuleDestination' })

export type TopicRuleDestination = z.infer<typeof TopicRuleDestinationSchema>

export const CreateTopicRuleDestinationResponseSchema = z
  .object({
    topicRuleDestination: z
      .intersection(
        TopicRuleDestinationSchema,
        z.any().meta({ description: 'The topic rule destination.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTopicRuleDestinationResponse' })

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
  .meta({ ref: 'HttpUrlDestinationConfiguration' })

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
  .meta({ ref: 'VpcDestinationConfiguration' })

export type VpcDestinationConfiguration = z.infer<typeof VpcDestinationConfigurationSchema>

export const DeleteAccountAuditConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteAccountAuditConfigurationResponse' })

export type DeleteAccountAuditConfigurationResponse = z.infer<
  typeof DeleteAccountAuditConfigurationResponseSchema
>

export const DeleteAuditSuppressionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteAuditSuppressionResponse' })

export type DeleteAuditSuppressionResponse = z.infer<typeof DeleteAuditSuppressionResponseSchema>

export const DeleteAuthorizerResponseSchema = z.object({}).meta({ ref: 'DeleteAuthorizerResponse' })

export type DeleteAuthorizerResponse = z.infer<typeof DeleteAuthorizerResponseSchema>

export const DeleteConflictExceptionSchema = z.any().meta({ ref: 'DeleteConflictException' })

export type DeleteConflictException = z.infer<typeof DeleteConflictExceptionSchema>

export const DeleteBillingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteBillingGroupResponse' })

export type DeleteBillingGroupResponse = z.infer<typeof DeleteBillingGroupResponseSchema>

export const DeleteCACertificateResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteCACertificate operation.' })
  .meta({ ref: 'DeleteCACertificateResponse' })

export type DeleteCACertificateResponse = z.infer<typeof DeleteCACertificateResponseSchema>

export const CertificateStateExceptionSchema = z.any().meta({ ref: 'CertificateStateException' })

export type CertificateStateException = z.infer<typeof CertificateStateExceptionSchema>

export const DeleteCustomMetricResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteCustomMetricResponse' })

export type DeleteCustomMetricResponse = z.infer<typeof DeleteCustomMetricResponseSchema>

export const DeleteDimensionResponseSchema = z.object({}).meta({ ref: 'DeleteDimensionResponse' })

export type DeleteDimensionResponse = z.infer<typeof DeleteDimensionResponseSchema>

export const DeleteDomainConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDomainConfigurationResponse' })

export type DeleteDomainConfigurationResponse = z.infer<
  typeof DeleteDomainConfigurationResponseSchema
>

export const DeleteDynamicThingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteDynamicThingGroupResponse' })

export type DeleteDynamicThingGroupResponse = z.infer<typeof DeleteDynamicThingGroupResponseSchema>

export const DeleteMitigationActionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteMitigationActionResponse' })

export type DeleteMitigationActionResponse = z.infer<typeof DeleteMitigationActionResponseSchema>

export const DeleteOTAUpdateResponseSchema = z.object({}).meta({ ref: 'DeleteOTAUpdateResponse' })

export type DeleteOTAUpdateResponse = z.infer<typeof DeleteOTAUpdateResponseSchema>

export const DeleteProvisioningTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisioningTemplateResponse' })

export type DeleteProvisioningTemplateResponse = z.infer<
  typeof DeleteProvisioningTemplateResponseSchema
>

export const DeleteProvisioningTemplateVersionResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisioningTemplateVersionResponse' })

export type DeleteProvisioningTemplateVersionResponse = z.infer<
  typeof DeleteProvisioningTemplateVersionResponseSchema
>

export const DeleteRegistrationCodeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteRegistrationCode operation.' })
  .meta({ ref: 'DeleteRegistrationCodeResponse' })

export type DeleteRegistrationCodeResponse = z.infer<typeof DeleteRegistrationCodeResponseSchema>

export const DeleteRoleAliasResponseSchema = z.object({}).meta({ ref: 'DeleteRoleAliasResponse' })

export type DeleteRoleAliasResponse = z.infer<typeof DeleteRoleAliasResponseSchema>

export const DeleteScheduledAuditResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteScheduledAuditResponse' })

export type DeleteScheduledAuditResponse = z.infer<typeof DeleteScheduledAuditResponseSchema>

export const DeleteSecurityProfileResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteSecurityProfileResponse' })

export type DeleteSecurityProfileResponse = z.infer<typeof DeleteSecurityProfileResponseSchema>

export const DeleteStreamResponseSchema = z.object({}).meta({ ref: 'DeleteStreamResponse' })

export type DeleteStreamResponse = z.infer<typeof DeleteStreamResponseSchema>

export const DeleteThingResponseSchema = z
  .object({})
  .meta({ description: 'The output of the DeleteThing operation.' })
  .meta({ ref: 'DeleteThingResponse' })

export type DeleteThingResponse = z.infer<typeof DeleteThingResponseSchema>

export const DeleteThingGroupResponseSchema = z.object({}).meta({ ref: 'DeleteThingGroupResponse' })

export type DeleteThingGroupResponse = z.infer<typeof DeleteThingGroupResponseSchema>

export const DeleteThingTypeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeleteThingType operation.' })
  .meta({ ref: 'DeleteThingTypeResponse' })

export type DeleteThingTypeResponse = z.infer<typeof DeleteThingTypeResponseSchema>

export const DeleteTopicRuleDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteTopicRuleDestinationResponse' })

export type DeleteTopicRuleDestinationResponse = z.infer<
  typeof DeleteTopicRuleDestinationResponseSchema
>

export const DeprecateThingTypeResponseSchema = z
  .object({})
  .meta({ description: 'The output for the DeprecateThingType operation.' })
  .meta({ ref: 'DeprecateThingTypeResponse' })

export type DeprecateThingTypeResponse = z.infer<typeof DeprecateThingTypeResponseSchema>

export const EnabledSchema = z.boolean().meta({ ref: 'Enabled' })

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
  .meta({ ref: 'AuditNotificationTarget' })

export type AuditNotificationTarget = z.infer<typeof AuditNotificationTargetSchema>

export const AuditNotificationTargetConfigurationsSchema = z
  .record(z.string(), AuditNotificationTargetSchema)
  .meta({ ref: 'AuditNotificationTargetConfigurations' })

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
  .meta({ ref: 'AuditCheckConfiguration' })

export type AuditCheckConfiguration = z.infer<typeof AuditCheckConfigurationSchema>

export const AuditCheckConfigurationsSchema = z
  .record(z.string(), AuditCheckConfigurationSchema)
  .meta({ ref: 'AuditCheckConfigurations' })

export type AuditCheckConfigurations = z.infer<typeof AuditCheckConfigurationsSchema>

export const DescribeAccountAuditConfigurationResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeAccountAuditConfigurationResponse' })

export type DescribeAccountAuditConfigurationResponse = z.infer<
  typeof DescribeAccountAuditConfigurationResponseSchema
>

export const FindingIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'FindingId' })

export type FindingId = z.infer<typeof FindingIdSchema>

export const AuditTaskIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(40)
  .meta({ ref: 'AuditTaskId' })

export type AuditTaskId = z.infer<typeof AuditTaskIdSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AuditFindingSeveritySchema = z
  .enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
  .meta({ ref: 'AuditFindingSeverity' })

export type AuditFindingSeverity = z.infer<typeof AuditFindingSeveritySchema>

export const ResourceTypeSchema = z
  .enum([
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
  .meta({ ref: 'ResourceType' })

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
  .meta({ ref: 'ResourceIdentifier' })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const StringMapSchema = z.record(z.string(), StringSchema).meta({ ref: 'StringMap' })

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
  .meta({ ref: 'NonCompliantResource' })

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
  .meta({ ref: 'RelatedResource' })

export type RelatedResource = z.infer<typeof RelatedResourceSchema>

export const RelatedResourcesSchema = z
  .array(RelatedResourceSchema)
  .meta({ ref: 'RelatedResources' })

export type RelatedResources = z.infer<typeof RelatedResourcesSchema>

export const ReasonForNonComplianceSchema = z.string().meta({ ref: 'ReasonForNonCompliance' })

export type ReasonForNonCompliance = z.infer<typeof ReasonForNonComplianceSchema>

export const ReasonForNonComplianceCodeSchema = z
  .string()
  .meta({ ref: 'ReasonForNonComplianceCode' })

export type ReasonForNonComplianceCode = z.infer<typeof ReasonForNonComplianceCodeSchema>

export const IsSuppressedSchema = z.boolean().meta({ ref: 'IsSuppressed' })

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
  .meta({ ref: 'AuditFinding' })

export type AuditFinding = z.infer<typeof AuditFindingSchema>

export const DescribeAuditFindingResponseSchema = z
  .object({ finding: AuditFindingSchema.exactOptional() })
  .meta({ ref: 'DescribeAuditFindingResponse' })

export type DescribeAuditFindingResponse = z.infer<typeof DescribeAuditFindingResponseSchema>

export const AuditMitigationActionsTaskStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])
  .meta({ ref: 'AuditMitigationActionsTaskStatus' })

export type AuditMitigationActionsTaskStatus = z.infer<
  typeof AuditMitigationActionsTaskStatusSchema
>

export const TotalFindingsCountSchema = z.int().meta({ ref: 'TotalFindingsCount' })

export type TotalFindingsCount = z.infer<typeof TotalFindingsCountSchema>

export const FailedFindingsCountSchema = z.int().meta({ ref: 'FailedFindingsCount' })

export type FailedFindingsCount = z.infer<typeof FailedFindingsCountSchema>

export const SucceededFindingsCountSchema = z.int().meta({ ref: 'SucceededFindingsCount' })

export type SucceededFindingsCount = z.infer<typeof SucceededFindingsCountSchema>

export const SkippedFindingsCountSchema = z.int().meta({ ref: 'SkippedFindingsCount' })

export type SkippedFindingsCount = z.infer<typeof SkippedFindingsCountSchema>

export const CanceledFindingsCountSchema = z.int().meta({ ref: 'CanceledFindingsCount' })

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
  .meta({ ref: 'TaskStatisticsForAuditCheck' })

export type TaskStatisticsForAuditCheck = z.infer<typeof TaskStatisticsForAuditCheckSchema>

export const AuditMitigationActionsTaskStatisticsSchema = z
  .record(z.string(), TaskStatisticsForAuditCheckSchema)
  .meta({ ref: 'AuditMitigationActionsTaskStatistics' })

export type AuditMitigationActionsTaskStatistics = z.infer<
  typeof AuditMitigationActionsTaskStatisticsSchema
>

export const FindingIdsSchema = z.array(FindingIdSchema).min(1).max(25).meta({ ref: 'FindingIds' })

export type FindingIds = z.infer<typeof FindingIdsSchema>

export const ReasonForNonComplianceCodesSchema = z
  .array(ReasonForNonComplianceCodeSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'ReasonForNonComplianceCodes' })

export type ReasonForNonComplianceCodes = z.infer<typeof ReasonForNonComplianceCodesSchema>

export const AuditCheckToReasonCodeFilterSchema = z
  .record(z.string(), ReasonForNonComplianceCodesSchema)
  .meta({ ref: 'AuditCheckToReasonCodeFilter' })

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
  .meta({ ref: 'AuditMitigationActionsTaskTarget' })

export type AuditMitigationActionsTaskTarget = z.infer<
  typeof AuditMitigationActionsTaskTargetSchema
>

export const MitigationActionNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .max(128)
  .meta({ ref: 'MitigationActionName' })

export type MitigationActionName = z.infer<typeof MitigationActionNameSchema>

export const MitigationActionNameListSchema = z
  .array(MitigationActionNameSchema)
  .min(1)
  .max(5)
  .meta({ ref: 'MitigationActionNameList' })

export type MitigationActionNameList = z.infer<typeof MitigationActionNameListSchema>

export const AuditCheckToActionsMappingSchema = z
  .record(z.string(), MitigationActionNameListSchema)
  .meta({ ref: 'AuditCheckToActionsMapping' })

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
  .meta({ ref: 'MitigationActionParams' })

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
  .meta({ ref: 'MitigationAction' })

export type MitigationAction = z.infer<typeof MitigationActionSchema>

export const MitigationActionListSchema = z
  .array(MitigationActionSchema)
  .meta({ ref: 'MitigationActionList' })

export type MitigationActionList = z.infer<typeof MitigationActionListSchema>

export const DescribeAuditMitigationActionsTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeAuditMitigationActionsTaskResponse' })

export type DescribeAuditMitigationActionsTaskResponse = z.infer<
  typeof DescribeAuditMitigationActionsTaskResponseSchema
>

export const SuppressIndefinitelySchema = z.boolean().meta({ ref: 'SuppressIndefinitely' })

export type SuppressIndefinitely = z.infer<typeof SuppressIndefinitelySchema>

export const AuditDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)
  .meta({ ref: 'AuditDescription' })

export type AuditDescription = z.infer<typeof AuditDescriptionSchema>

export const DescribeAuditSuppressionResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeAuditSuppressionResponse' })

export type DescribeAuditSuppressionResponse = z.infer<
  typeof DescribeAuditSuppressionResponseSchema
>

export const AuditTaskStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])
  .meta({ ref: 'AuditTaskStatus' })

export type AuditTaskStatus = z.infer<typeof AuditTaskStatusSchema>

export const AuditTaskTypeSchema = z
  .enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'])
  .meta({ ref: 'AuditTaskType' })

export type AuditTaskType = z.infer<typeof AuditTaskTypeSchema>

export const TotalChecksCountSchema = z.int().meta({ ref: 'TotalChecksCount' })

export type TotalChecksCount = z.infer<typeof TotalChecksCountSchema>

export const InProgressChecksCountSchema = z.int().meta({ ref: 'InProgressChecksCount' })

export type InProgressChecksCount = z.infer<typeof InProgressChecksCountSchema>

export const WaitingForDataCollectionChecksCountSchema = z
  .int()
  .meta({ ref: 'WaitingForDataCollectionChecksCount' })

export type WaitingForDataCollectionChecksCount = z.infer<
  typeof WaitingForDataCollectionChecksCountSchema
>

export const CompliantChecksCountSchema = z.int().meta({ ref: 'CompliantChecksCount' })

export type CompliantChecksCount = z.infer<typeof CompliantChecksCountSchema>

export const NonCompliantChecksCountSchema = z.int().meta({ ref: 'NonCompliantChecksCount' })

export type NonCompliantChecksCount = z.infer<typeof NonCompliantChecksCountSchema>

export const FailedChecksCountSchema = z.int().meta({ ref: 'FailedChecksCount' })

export type FailedChecksCount = z.infer<typeof FailedChecksCountSchema>

export const CanceledChecksCountSchema = z.int().meta({ ref: 'CanceledChecksCount' })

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
  .meta({ ref: 'TaskStatistics' })

export type TaskStatistics = z.infer<typeof TaskStatisticsSchema>

export const ScheduledAuditNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ScheduledAuditName' })

export type ScheduledAuditName = z.infer<typeof ScheduledAuditNameSchema>

export const AuditCheckRunStatusSchema = z
  .enum([
    'IN_PROGRESS',
    'WAITING_FOR_DATA_COLLECTION',
    'CANCELED',
    'COMPLETED_COMPLIANT',
    'COMPLETED_NON_COMPLIANT',
    'FAILED',
  ])
  .meta({ ref: 'AuditCheckRunStatus' })

export type AuditCheckRunStatus = z.infer<typeof AuditCheckRunStatusSchema>

export const CheckCompliantSchema = z.boolean().meta({ ref: 'CheckCompliant' })

export type CheckCompliant = z.infer<typeof CheckCompliantSchema>

export const TotalResourcesCountSchema = z.int().meta({ ref: 'TotalResourcesCount' })

export type TotalResourcesCount = z.infer<typeof TotalResourcesCountSchema>

export const NonCompliantResourcesCountSchema = z.int().meta({ ref: 'NonCompliantResourcesCount' })

export type NonCompliantResourcesCount = z.infer<typeof NonCompliantResourcesCountSchema>

export const SuppressedNonCompliantResourcesCountSchema = z
  .int()
  .meta({ ref: 'SuppressedNonCompliantResourcesCount' })

export type SuppressedNonCompliantResourcesCount = z.infer<
  typeof SuppressedNonCompliantResourcesCountSchema
>

export const ErrorCodeSchema = z.string().meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().max(2048).meta({ ref: 'ErrorMessage' })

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
  .meta({ ref: 'AuditCheckDetails' })

export type AuditCheckDetails = z.infer<typeof AuditCheckDetailsSchema>

export const AuditDetailsSchema = z
  .record(z.string(), AuditCheckDetailsSchema)
  .meta({ ref: 'AuditDetails' })

export type AuditDetails = z.infer<typeof AuditDetailsSchema>

export const DescribeAuditTaskResponseSchema = z
  .object({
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
            description:
              'The name of the scheduled audit (only if the audit was a scheduled audit).',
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
  .meta({ ref: 'DescribeAuditTaskResponse' })

export type DescribeAuditTaskResponse = z.infer<typeof DescribeAuditTaskResponseSchema>

export const AuthorizerFunctionArnSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(2048)
  .meta({ ref: 'AuthorizerFunctionArn' })

export type AuthorizerFunctionArn = z.infer<typeof AuthorizerFunctionArnSchema>

export const TokenKeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'TokenKeyName' })

export type TokenKeyName = z.infer<typeof TokenKeyNameSchema>

export const PublicKeyMapSchema = z.record(z.string(), KeyValueSchema).meta({ ref: 'PublicKeyMap' })

export type PublicKeyMap = z.infer<typeof PublicKeyMapSchema>

export const AuthorizerStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE'])
  .meta({ ref: 'AuthorizerStatus' })

export type AuthorizerStatus = z.infer<typeof AuthorizerStatusSchema>

export const BooleanKeySchema = z.boolean().meta({ ref: 'BooleanKey' })

export type BooleanKey = z.infer<typeof BooleanKeySchema>

export const EnableCachingForHttpSchema = z.boolean().meta({ ref: 'EnableCachingForHttp' })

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
  .meta({ ref: 'AuthorizerDescription' })

export type AuthorizerDescription = z.infer<typeof AuthorizerDescriptionSchema>

export const DescribeAuthorizerResponseSchema = z
  .object({
    authorizerDescription: z
      .intersection(
        AuthorizerDescriptionSchema,
        z.any().meta({ description: 'The authorizer description.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAuthorizerResponse' })

export type DescribeAuthorizerResponse = z.infer<typeof DescribeAuthorizerResponseSchema>

export const VersionSchema = z.int().meta({ ref: 'Version' })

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
  .meta({ ref: 'BillingGroupProperties' })

export type BillingGroupProperties = z.infer<typeof BillingGroupPropertiesSchema>

export const CreationDateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreationDate' })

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
  .meta({ ref: 'BillingGroupMetadata' })

export type BillingGroupMetadata = z.infer<typeof BillingGroupMetadataSchema>

export const DescribeBillingGroupResponseSchema = z
  .object({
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
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the billing group.' }),
      )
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
  .meta({ ref: 'DescribeBillingGroupResponse' })

export type DescribeBillingGroupResponse = z.infer<typeof DescribeBillingGroupResponseSchema>

export const CACertificateStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE'])
  .meta({ ref: 'CACertificateStatus' })

export type CACertificateStatus = z.infer<typeof CACertificateStatusSchema>

export const AutoRegistrationStatusSchema = z
  .enum(['ENABLE', 'DISABLE'])
  .meta({ ref: 'AutoRegistrationStatus' })

export type AutoRegistrationStatus = z.infer<typeof AutoRegistrationStatusSchema>

export const CustomerVersionSchema = z.int().min(1).meta({ ref: 'CustomerVersion' })

export type CustomerVersion = z.infer<typeof CustomerVersionSchema>

export const GenerationIdSchema = z.string().meta({ ref: 'GenerationId' })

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
  .meta({ ref: 'CertificateValidity' })

export type CertificateValidity = z.infer<typeof CertificateValiditySchema>

export const CertificateModeSchema = z
  .enum(['DEFAULT', 'SNI_ONLY'])
  .meta({ ref: 'CertificateMode' })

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
  .meta({ ref: 'CACertificateDescription' })

export type CACertificateDescription = z.infer<typeof CACertificateDescriptionSchema>

export const TemplateBodySchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(10240)
  .meta({ ref: 'TemplateBody' })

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
  .meta({ ref: 'RegistrationConfig' })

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
  .meta({ ref: 'DescribeCACertificateResponse' })

export type DescribeCACertificateResponse = z.infer<typeof DescribeCACertificateResponseSchema>

export const CertificateStatusSchema = z
  .enum([
    'ACTIVE',
    'INACTIVE',
    'REVOKED',
    'PENDING_TRANSFER',
    'REGISTER_INACTIVE',
    'PENDING_ACTIVATION',
  ])
  .meta({ ref: 'CertificateStatus' })

export type CertificateStatus = z.infer<typeof CertificateStatusSchema>

export const MessageSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(128)
  .meta({ ref: 'Message' })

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
  .meta({ ref: 'TransferData' })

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
  .meta({ ref: 'CertificateDescription' })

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
  .meta({ ref: 'DescribeCertificateResponse' })

export type DescribeCertificateResponse = z.infer<typeof DescribeCertificateResponseSchema>

export const CustomMetricTypeSchema = z
  .enum(['string-list', 'ip-address-list', 'number-list', 'number'])
  .meta({ ref: 'CustomMetricType' })

export type CustomMetricType = z.infer<typeof CustomMetricTypeSchema>

export const CustomMetricDisplayNameSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(128)
  .meta({ ref: 'CustomMetricDisplayName' })

export type CustomMetricDisplayName = z.infer<typeof CustomMetricDisplayNameSchema>

export const DescribeCustomMetricResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeCustomMetricResponse' })

export type DescribeCustomMetricResponse = z.infer<typeof DescribeCustomMetricResponseSchema>

export const DescribeDefaultAuthorizerResponseSchema = z
  .object({
    authorizerDescription: z
      .intersection(
        AuthorizerDescriptionSchema,
        z.any().meta({ description: "The default authorizer's description." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDefaultAuthorizerResponse' })

export type DescribeDefaultAuthorizerResponse = z.infer<
  typeof DescribeDefaultAuthorizerResponseSchema
>

export const MitigationActionsTaskIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'MitigationActionsTaskId' })

export type MitigationActionsTaskId = z.infer<typeof MitigationActionsTaskIdSchema>

export const DetectMitigationActionsTaskStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'CANCELED'])
  .meta({ ref: 'DetectMitigationActionsTaskStatus' })

export type DetectMitigationActionsTaskStatus = z.infer<
  typeof DetectMitigationActionsTaskStatusSchema
>

export const ViolationIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ViolationId' })

export type ViolationId = z.infer<typeof ViolationIdSchema>

export const TargetViolationIdsForDetectMitigationActionsSchema = z
  .array(ViolationIdSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'TargetViolationIdsForDetectMitigationActions' })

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
  .meta({ ref: 'DetectMitigationActionsTaskTarget' })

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
  .meta({ ref: 'ViolationEventOccurrenceRange' })

export type ViolationEventOccurrenceRange = z.infer<typeof ViolationEventOccurrenceRangeSchema>

export const PrimitiveBooleanSchema = z.boolean().meta({ ref: 'PrimitiveBoolean' })

export type PrimitiveBoolean = z.infer<typeof PrimitiveBooleanSchema>

export const GenericLongValueSchema = z.int().meta({ ref: 'GenericLongValue' })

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
  .meta({ ref: 'DetectMitigationActionsTaskStatistics' })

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
  .meta({ ref: 'DetectMitigationActionsTaskSummary' })

export type DetectMitigationActionsTaskSummary = z.infer<
  typeof DetectMitigationActionsTaskSummarySchema
>

export const DescribeDetectMitigationActionsTaskResponseSchema = z
  .object({
    taskSummary: z
      .intersection(
        DetectMitigationActionsTaskSummarySchema,
        z.any().meta({ description: ' The description of a task. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDetectMitigationActionsTaskResponse' })

export type DescribeDetectMitigationActionsTaskResponse = z.infer<
  typeof DescribeDetectMitigationActionsTaskResponseSchema
>

export const DimensionTypeSchema = z.literal('TOPIC_FILTER').meta({ ref: 'DimensionType' })

export type DimensionType = z.infer<typeof DimensionTypeSchema>

export const DimensionStringValuesSchema = z
  .array(DimensionStringValueSchema)
  .min(1)
  .max(100)
  .meta({ ref: 'DimensionStringValues' })

export type DimensionStringValues = z.infer<typeof DimensionStringValuesSchema>

export const DescribeDimensionResponseSchema = z
  .object({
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
      .intersection(
        DimensionTypeSchema,
        z.any().meta({ description: 'The type of the dimension.' }),
      )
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
  .meta({ ref: 'DescribeDimensionResponse' })

export type DescribeDimensionResponse = z.infer<typeof DescribeDimensionResponseSchema>

export const ReservedDomainConfigurationNameSchema = z
  .string()
  .regex(/[\w.:-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ReservedDomainConfigurationName' })

export type ReservedDomainConfigurationName = z.infer<typeof ReservedDomainConfigurationNameSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(253)
  .meta({ ref: 'DomainName' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const ServerCertificateStatusSchema = z
  .enum(['INVALID', 'VALID'])
  .meta({ ref: 'ServerCertificateStatus' })

export type ServerCertificateStatus = z.infer<typeof ServerCertificateStatusSchema>

export const ServerCertificateStatusDetailSchema = z
  .string()
  .meta({ ref: 'ServerCertificateStatusDetail' })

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
  .meta({ ref: 'ServerCertificateSummary' })

export type ServerCertificateSummary = z.infer<typeof ServerCertificateSummarySchema>

export const ServerCertificatesSchema = z
  .array(ServerCertificateSummarySchema)
  .meta({ ref: 'ServerCertificates' })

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
  .meta({ ref: 'AuthorizerConfig' })

export type AuthorizerConfig = z.infer<typeof AuthorizerConfigSchema>

export const DomainConfigurationStatusSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ ref: 'DomainConfigurationStatus' })

export type DomainConfigurationStatus = z.infer<typeof DomainConfigurationStatusSchema>

export const ServiceTypeSchema = z
  .enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])
  .meta({ ref: 'ServiceType' })

export type ServiceType = z.infer<typeof ServiceTypeSchema>

export const DomainTypeSchema = z
  .enum(['ENDPOINT', 'AWS_MANAGED', 'CUSTOMER_MANAGED'])
  .meta({ ref: 'DomainType' })

export type DomainType = z.infer<typeof DomainTypeSchema>

export const DescribeDomainConfigurationResponseSchema = z
  .object({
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
          .meta({
            description: 'An object that specifies the authorization service for a domain.',
          }),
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
  .meta({ ref: 'DescribeDomainConfigurationResponse' })

export type DescribeDomainConfigurationResponse = z.infer<
  typeof DescribeDomainConfigurationResponseSchema
>

export const EndpointAddressSchema = z.string().meta({ ref: 'EndpointAddress' })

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
  .meta({ ref: 'DescribeEndpointResponse' })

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
  .meta({ ref: 'Configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const EventConfigurationsSchema = z
  .record(z.string(), ConfigurationSchema)
  .meta({ ref: 'EventConfigurations' })

export type EventConfigurations = z.infer<typeof EventConfigurationsSchema>

export const LastModifiedDateSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'LastModifiedDate' })

export type LastModifiedDate = z.infer<typeof LastModifiedDateSchema>

export const DescribeEventConfigurationsResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeEventConfigurationsResponse' })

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
  .meta({ ref: 'AggregationType' })

export type AggregationType = z.infer<typeof AggregationTypeSchema>

export const FleetMetricPeriodSchema = z.int().min(60).max(86400).meta({ ref: 'FleetMetricPeriod' })

export type FleetMetricPeriod = z.infer<typeof FleetMetricPeriodSchema>

export const AggregationFieldSchema = z.string().min(1).meta({ ref: 'AggregationField' })

export type AggregationField = z.infer<typeof AggregationFieldSchema>

export const FleetMetricDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1024)
  .meta({ ref: 'FleetMetricDescription' })

export type FleetMetricDescription = z.infer<typeof FleetMetricDescriptionSchema>

export const FleetMetricUnitSchema = z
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
  .meta({ ref: 'FleetMetricUnit' })

export type FleetMetricUnit = z.infer<typeof FleetMetricUnitSchema>

export const DescribeFleetMetricResponseSchema = z
  .object({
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
      .intersection(
        AggregationFieldSchema,
        z.any().meta({ description: 'The field to aggregate.' }),
      )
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
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the fleet metric.' }),
      )
      .exactOptional(),
    metricArn: z
      .intersection(
        FleetMetricArnSchema,
        z.any().meta({ description: 'The ARN of the fleet metric to describe.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeFleetMetricResponse' })

export type DescribeFleetMetricResponse = z.infer<typeof DescribeFleetMetricResponseSchema>

export const IndexStatusSchema = z
  .enum(['ACTIVE', 'BUILDING', 'REBUILDING'])
  .meta({ ref: 'IndexStatus' })

export type IndexStatus = z.infer<typeof IndexStatusSchema>

export const IndexSchemaSchema = z.string().meta({ ref: 'IndexSchema' })

export type IndexSchema = z.infer<typeof IndexSchemaSchema>

export const DescribeIndexResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeIndexResponse' })

export type DescribeIndexResponse = z.infer<typeof DescribeIndexResponseSchema>

export const JobDocumentSourceSchema = z
  .string()
  .min(1)
  .max(1350)
  .meta({ ref: 'JobDocumentSource' })

export type JobDocumentSource = z.infer<typeof JobDocumentSourceSchema>

export const TargetSelectionSchema = z
  .enum(['CONTINUOUS', 'SNAPSHOT'])
  .meta({ ref: 'TargetSelection' })

export type TargetSelection = z.infer<typeof TargetSelectionSchema>

export const JobStatusSchema = z
  .enum(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const ForcedSchema = z.boolean().meta({ ref: 'Forced' })

export type Forced = z.infer<typeof ForcedSchema>

export const ReasonCodeSchema = z
  .string()
  .regex(/[\p{Upper}\p{Digit}_]+/u)
  .max(128)
  .meta({ ref: 'ReasonCode' })

export type ReasonCode = z.infer<typeof ReasonCodeSchema>

export const CommentSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const JobTargetsSchema = z.array(TargetArnSchema).min(1).meta({ ref: 'JobTargets' })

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
  .meta({ ref: 'PresignedUrlConfig' })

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
  .meta({ ref: 'JobExecutionsRolloutConfig' })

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
  .meta({ ref: 'AbortConfig' })

export type AbortConfig = z.infer<typeof AbortConfigSchema>

export const ProcessingTargetNameSchema = z.string().meta({ ref: 'ProcessingTargetName' })

export type ProcessingTargetName = z.infer<typeof ProcessingTargetNameSchema>

export const ProcessingTargetNameListSchema = z
  .array(ProcessingTargetNameSchema)
  .meta({ ref: 'ProcessingTargetNameList' })

export type ProcessingTargetNameList = z.infer<typeof ProcessingTargetNameListSchema>

export const CanceledThingsSchema = z.int().meta({ ref: 'CanceledThings' })

export type CanceledThings = z.infer<typeof CanceledThingsSchema>

export const SucceededThingsSchema = z.int().meta({ ref: 'SucceededThings' })

export type SucceededThings = z.infer<typeof SucceededThingsSchema>

export const FailedThingsSchema = z.int().meta({ ref: 'FailedThings' })

export type FailedThings = z.infer<typeof FailedThingsSchema>

export const RejectedThingsSchema = z.int().meta({ ref: 'RejectedThings' })

export type RejectedThings = z.infer<typeof RejectedThingsSchema>

export const QueuedThingsSchema = z.int().meta({ ref: 'QueuedThings' })

export type QueuedThings = z.infer<typeof QueuedThingsSchema>

export const InProgressThingsSchema = z.int().meta({ ref: 'InProgressThings' })

export type InProgressThings = z.infer<typeof InProgressThingsSchema>

export const RemovedThingsSchema = z.int().meta({ ref: 'RemovedThings' })

export type RemovedThings = z.infer<typeof RemovedThingsSchema>

export const TimedOutThingsSchema = z.int().meta({ ref: 'TimedOutThings' })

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
  .meta({ ref: 'JobProcessDetails' })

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
  .meta({ ref: 'TimeoutConfig' })

export type TimeoutConfig = z.infer<typeof TimeoutConfigSchema>

export const NamespaceIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .meta({ ref: 'NamespaceId' })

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
  .meta({ ref: 'JobExecutionsRetryConfig' })

export type JobExecutionsRetryConfig = z.infer<typeof JobExecutionsRetryConfigSchema>

export const ParameterMapSchema = z
  .record(z.string(), ParameterValueSchema)
  .meta({ ref: 'ParameterMap' })

export type ParameterMap = z.infer<typeof ParameterMapSchema>

export const BooleanWrapperObjectSchema = z.boolean().meta({ ref: 'BooleanWrapperObject' })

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
  .meta({ ref: 'SchedulingConfig' })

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
  .meta({ ref: 'ScheduledJobRollout' })

export type ScheduledJobRollout = z.infer<typeof ScheduledJobRolloutSchema>

export const ScheduledJobRolloutListSchema = z
  .array(ScheduledJobRolloutSchema)
  .meta({ ref: 'ScheduledJobRolloutList' })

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
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const DescribeJobResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeJobResponse' })

export type DescribeJobResponse = z.infer<typeof DescribeJobResponseSchema>

export const JobExecutionStatusSchema = z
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
  .meta({ ref: 'JobExecutionStatus' })

export type JobExecutionStatus = z.infer<typeof JobExecutionStatusSchema>

export const DetailsMapSchema = z.record(z.string(), DetailsValueSchema).meta({ ref: 'DetailsMap' })

export type DetailsMap = z.infer<typeof DetailsMapSchema>

export const JobExecutionStatusDetailsSchema = z
  .object({
    detailsMap: z
      .intersection(DetailsMapSchema, z.any().meta({ description: 'The job execution status.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details of the job execution status.' })
  .meta({ ref: 'JobExecutionStatusDetails' })

export type JobExecutionStatusDetails = z.infer<typeof JobExecutionStatusDetailsSchema>

export const ExecutionNumberSchema = z.int().meta({ ref: 'ExecutionNumber' })

export type ExecutionNumber = z.infer<typeof ExecutionNumberSchema>

export const VersionNumberSchema = z.int().meta({ ref: 'VersionNumber' })

export type VersionNumber = z.infer<typeof VersionNumberSchema>

export const ApproximateSecondsBeforeTimedOutSchema = z
  .int()
  .meta({ ref: 'ApproximateSecondsBeforeTimedOut' })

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
  .meta({ ref: 'JobExecution' })

export type JobExecution = z.infer<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = z
  .object({
    execution: z
      .intersection(
        JobExecutionSchema,
        z.any().meta({ description: 'Information about the job execution.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobExecutionResponse' })

export type DescribeJobExecutionResponse = z.infer<typeof DescribeJobExecutionResponseSchema>

export const JobDocumentSchema = z.string().max(32768).meta({ ref: 'JobDocument' })

export type JobDocument = z.infer<typeof JobDocumentSchema>

export const DescribeJobTemplateResponseSchema = z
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
  .meta({ ref: 'DescribeJobTemplateResponse' })

export type DescribeJobTemplateResponse = z.infer<typeof DescribeJobTemplateResponseSchema>

export const ManagedJobTemplateNameSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ ref: 'ManagedJobTemplateName' })

export type ManagedJobTemplateName = z.infer<typeof ManagedJobTemplateNameSchema>

export const ManagedTemplateVersionSchema = z
  .string()
  .regex(/^[1-9]+.[0-9]+/)
  .meta({ ref: 'ManagedTemplateVersion' })

export type ManagedTemplateVersion = z.infer<typeof ManagedTemplateVersionSchema>

export const EnvironmentSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .meta({ ref: 'Environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const EnvironmentsSchema = z.array(EnvironmentSchema).meta({ ref: 'Environments' })

export type Environments = z.infer<typeof EnvironmentsSchema>

export const ParameterKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ParameterKey' })

export type ParameterKey = z.infer<typeof ParameterKeySchema>

export const RegexSchema = z.string().meta({ ref: 'Regex' })

export type Regex = z.infer<typeof RegexSchema>

export const ExampleSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .meta({ ref: 'Example' })

export type Example = z.infer<typeof ExampleSchema>

export const OptionalSchema = z.boolean().meta({ ref: 'Optional' })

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
  .meta({ ref: 'DocumentParameter' })

export type DocumentParameter = z.infer<typeof DocumentParameterSchema>

export const DocumentParametersSchema = z
  .array(DocumentParameterSchema)
  .meta({ ref: 'DocumentParameters' })

export type DocumentParameters = z.infer<typeof DocumentParametersSchema>

export const DescribeManagedJobTemplateResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeManagedJobTemplateResponse' })

export type DescribeManagedJobTemplateResponse = z.infer<
  typeof DescribeManagedJobTemplateResponseSchema
>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const MitigationActionTypeSchema = z
  .enum([
    'UPDATE_DEVICE_CERTIFICATE',
    'UPDATE_CA_CERTIFICATE',
    'ADD_THINGS_TO_THING_GROUP',
    'REPLACE_DEFAULT_POLICY_VERSION',
    'ENABLE_IOT_LOGGING',
    'PUBLISH_FINDING_TO_SNS',
  ])
  .meta({ ref: 'MitigationActionType' })

export type MitigationActionType = z.infer<typeof MitigationActionTypeSchema>

export const DescribeMitigationActionResponseSchema = z
  .object({
    actionName: z
      .intersection(
        MitigationActionNameSchema,
        z
          .any()
          .meta({
            description: 'The friendly name that uniquely identifies the mitigation action.',
          }),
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
  .meta({ ref: 'DescribeMitigationActionResponse' })

export type DescribeMitigationActionResponse = z.infer<
  typeof DescribeMitigationActionResponseSchema
>

export const TemplateDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]*/u)
  .min(0)
  .max(500)
  .meta({ ref: 'TemplateDescription' })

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
  .meta({ ref: 'ProvisioningHook' })

export type ProvisioningHook = z.infer<typeof ProvisioningHookSchema>

export const TemplateTypeSchema = z
  .enum(['FLEET_PROVISIONING', 'JITP'])
  .meta({ ref: 'TemplateType' })

export type TemplateType = z.infer<typeof TemplateTypeSchema>

export const DescribeProvisioningTemplateResponseSchema = z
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
  .meta({ ref: 'DescribeProvisioningTemplateResponse' })

export type DescribeProvisioningTemplateResponse = z.infer<
  typeof DescribeProvisioningTemplateResponseSchema
>

export const DescribeProvisioningTemplateVersionResponseSchema = z
  .object({
    versionId: z
      .intersection(
        TemplateVersionIdSchema,
        z.any().meta({ description: 'The provisioning template version ID.' }),
      )
      .exactOptional(),
    creationDate: z
      .intersection(
        DateTypeSchema,
        z
          .any()
          .meta({ description: 'The date when the provisioning template version was created.' }),
      )
      .exactOptional(),
    templateBody: z
      .intersection(
        TemplateBodySchema,
        z
          .any()
          .meta({
            description: 'The JSON formatted contents of the provisioning template version.',
          }),
      )
      .exactOptional(),
    isDefaultVersion: z
      .intersection(
        IsDefaultVersionSchema,
        z
          .any()
          .meta({
            description: 'True if the provisioning template version is the default version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProvisioningTemplateVersionResponse' })

export type DescribeProvisioningTemplateVersionResponse = z.infer<
  typeof DescribeProvisioningTemplateVersionResponseSchema
>

export const CredentialDurationSecondsSchema = z
  .int()
  .min(900)
  .max(43200)
  .meta({ ref: 'CredentialDurationSeconds' })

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
  .meta({ ref: 'RoleAliasDescription' })

export type RoleAliasDescription = z.infer<typeof RoleAliasDescriptionSchema>

export const DescribeRoleAliasResponseSchema = z
  .object({
    roleAliasDescription: z
      .intersection(
        RoleAliasDescriptionSchema,
        z.any().meta({ description: 'The role alias description.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRoleAliasResponse' })

export type DescribeRoleAliasResponse = z.infer<typeof DescribeRoleAliasResponseSchema>

export const AuditFrequencySchema = z
  .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
  .meta({ ref: 'AuditFrequency' })

export type AuditFrequency = z.infer<typeof AuditFrequencySchema>

export const DayOfMonthSchema = z
  .string()
  .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
  .meta({ ref: 'DayOfMonth' })

export type DayOfMonth = z.infer<typeof DayOfMonthSchema>

export const DayOfWeekSchema = z
  .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
  .meta({ ref: 'DayOfWeek' })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const TargetAuditCheckNamesSchema = z
  .array(AuditCheckNameSchema)
  .meta({ ref: 'TargetAuditCheckNames' })

export type TargetAuditCheckNames = z.infer<typeof TargetAuditCheckNamesSchema>

export const DescribeScheduledAuditResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeScheduledAuditResponse' })

export type DescribeScheduledAuditResponse = z.infer<typeof DescribeScheduledAuditResponseSchema>

export const SecurityProfileDescriptionSchema = z
  .string()
  .regex(/[\p{Graph}\x20]*/u)
  .max(1000)
  .meta({ ref: 'SecurityProfileDescription' })

export type SecurityProfileDescription = z.infer<typeof SecurityProfileDescriptionSchema>

export const BehaviorsSchema = z.array(BehaviorSchema).max(100).meta({ ref: 'Behaviors' })

export type Behaviors = z.infer<typeof BehaviorsSchema>

export const AlertTargetsSchema = z
  .record(z.string(), AlertTargetSchema)
  .meta({ ref: 'AlertTargets' })

export type AlertTargets = z.infer<typeof AlertTargetsSchema>

export const AdditionalMetricsToRetainListSchema = z
  .array(BehaviorMetricSchema)
  .meta({ ref: 'AdditionalMetricsToRetainList' })

export type AdditionalMetricsToRetainList = z.infer<typeof AdditionalMetricsToRetainListSchema>

export const AdditionalMetricsToRetainV2ListSchema = z
  .array(MetricToRetainSchema)
  .meta({ ref: 'AdditionalMetricsToRetainV2List' })

export type AdditionalMetricsToRetainV2List = z.infer<typeof AdditionalMetricsToRetainV2ListSchema>

export const DescribeSecurityProfileResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeSecurityProfileResponse' })

export type DescribeSecurityProfileResponse = z.infer<typeof DescribeSecurityProfileResponseSchema>

export const StreamFilesSchema = z
  .array(StreamFileSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'StreamFiles' })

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
  .meta({ ref: 'StreamInfo' })

export type StreamInfo = z.infer<typeof StreamInfoSchema>

export const DescribeStreamResponseSchema = z
  .object({
    streamInfo: z
      .intersection(
        StreamInfoSchema,
        z.any().meta({ description: 'Information about the stream.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeStreamResponse' })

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
  .meta({ ref: 'DescribeThingResponse' })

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
  .meta({ ref: 'ThingGroupProperties' })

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
  .meta({ ref: 'GroupNameAndArn' })

export type GroupNameAndArn = z.infer<typeof GroupNameAndArnSchema>

export const ThingGroupNameAndArnListSchema = z
  .array(GroupNameAndArnSchema)
  .meta({ ref: 'ThingGroupNameAndArnList' })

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
  .meta({ ref: 'ThingGroupMetadata' })

export type ThingGroupMetadata = z.infer<typeof ThingGroupMetadataSchema>

export const DynamicGroupStatusSchema = z
  .enum(['ACTIVE', 'BUILDING', 'REBUILDING'])
  .meta({ ref: 'DynamicGroupStatus' })

export type DynamicGroupStatus = z.infer<typeof DynamicGroupStatusSchema>

export const DescribeThingGroupResponseSchema = z
  .object({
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
      .intersection(
        ThingGroupMetadataSchema,
        z.any().meta({ description: 'Thing group metadata.' }),
      )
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
  .meta({ ref: 'DescribeThingGroupResponse' })

export type DescribeThingGroupResponse = z.infer<typeof DescribeThingGroupResponseSchema>

export const TaskIdSchema = z.string().max(40).meta({ ref: 'TaskId' })

export type TaskId = z.infer<typeof TaskIdSchema>

export const RegistryS3BucketNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9._-]+/)
  .min(3)
  .max(256)
  .meta({ ref: 'RegistryS3BucketName' })

export type RegistryS3BucketName = z.infer<typeof RegistryS3BucketNameSchema>

export const RegistryS3KeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9!_.*'()-\/]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'RegistryS3KeyName' })

export type RegistryS3KeyName = z.infer<typeof RegistryS3KeyNameSchema>

export const StatusSchema = z
  .enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const CountSchema = z.int().meta({ ref: 'Count' })

export type Count = z.infer<typeof CountSchema>

export const PercentageSchema = z.int().min(0).max(100).meta({ ref: 'Percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const DescribeThingRegistrationTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeThingRegistrationTaskResponse' })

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
  .meta({ ref: 'ThingTypeProperties' })

export type ThingTypeProperties = z.infer<typeof ThingTypePropertiesSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const DeprecationDateSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'DeprecationDate' })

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
  .meta({ ref: 'ThingTypeMetadata' })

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
  .meta({ ref: 'DescribeThingTypeResponse' })

export type DescribeThingTypeResponse = z.infer<typeof DescribeThingTypeResponseSchema>

export const DetachSecurityProfileResponseSchema = z
  .object({})
  .meta({ ref: 'DetachSecurityProfileResponse' })

export type DetachSecurityProfileResponse = z.infer<typeof DetachSecurityProfileResponseSchema>

export const DetachThingPrincipalResponseSchema = z
  .object({})
  .meta({ description: 'The output from the DetachThingPrincipal operation.' })
  .meta({ ref: 'DetachThingPrincipalResponse' })

export type DetachThingPrincipalResponse = z.infer<typeof DetachThingPrincipalResponseSchema>

export const ModelStatusSchema = z
  .enum(['PENDING_BUILD', 'ACTIVE', 'EXPIRED'])
  .meta({ ref: 'ModelStatus' })

export type ModelStatus = z.infer<typeof ModelStatusSchema>

export const DataCollectionPercentageSchema = z
  .number()
  .min(0)
  .max(100)
  .meta({ ref: 'DataCollectionPercentage' })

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
  .meta({ ref: 'BehaviorModelTrainingSummary' })

export type BehaviorModelTrainingSummary = z.infer<typeof BehaviorModelTrainingSummarySchema>

export const BehaviorModelTrainingSummariesSchema = z
  .array(BehaviorModelTrainingSummarySchema)
  .meta({ ref: 'BehaviorModelTrainingSummaries' })

export type BehaviorModelTrainingSummaries = z.infer<typeof BehaviorModelTrainingSummariesSchema>

export const NextTokenSchema = z.string().meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const GetBehaviorModelTrainingSummariesResponseSchema = z
  .object({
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
  .meta({ ref: 'GetBehaviorModelTrainingSummariesResponse' })

export type GetBehaviorModelTrainingSummariesResponse = z.infer<
  typeof GetBehaviorModelTrainingSummariesResponseSchema
>

export const BucketKeyValueSchema = z.string().meta({ ref: 'BucketKeyValue' })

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
  .meta({ ref: 'Bucket' })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketsSchema = z.array(BucketSchema).meta({ ref: 'Buckets' })

export type Buckets = z.infer<typeof BucketsSchema>

export const GetBucketsAggregationResponseSchema = z
  .object({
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
  .meta({ ref: 'GetBucketsAggregationResponse' })

export type GetBucketsAggregationResponse = z.infer<typeof GetBucketsAggregationResponseSchema>

export const MaxBucketsSchema = z.int().min(1).max(10000).meta({ ref: 'MaxBuckets' })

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
  .meta({ ref: 'TermsAggregation' })

export type TermsAggregation = z.infer<typeof TermsAggregationSchema>

export const GetCardinalityResponseSchema = z
  .object({
    cardinality: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({ description: 'The approximate count of unique values that match the query.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetCardinalityResponse' })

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
  .meta({ ref: 'EffectivePolicy' })

export type EffectivePolicy = z.infer<typeof EffectivePolicySchema>

export const EffectivePoliciesSchema = z
  .array(EffectivePolicySchema)
  .meta({ ref: 'EffectivePolicies' })

export type EffectivePolicies = z.infer<typeof EffectivePoliciesSchema>

export const GetEffectivePoliciesResponseSchema = z
  .object({
    effectivePolicies: z
      .intersection(
        EffectivePoliciesSchema,
        z.any().meta({ description: 'The effective policies.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetEffectivePoliciesResponse' })

export type GetEffectivePoliciesResponse = z.infer<typeof GetEffectivePoliciesResponseSchema>

export const ThingIndexingModeSchema = z
  .enum(['OFF', 'REGISTRY', 'REGISTRY_AND_SHADOW'])
  .meta({ ref: 'ThingIndexingMode' })

export type ThingIndexingMode = z.infer<typeof ThingIndexingModeSchema>

export const ThingConnectivityIndexingModeSchema = z
  .enum(['OFF', 'STATUS'])
  .meta({ ref: 'ThingConnectivityIndexingMode' })

export type ThingConnectivityIndexingMode = z.infer<typeof ThingConnectivityIndexingModeSchema>

export const DeviceDefenderIndexingModeSchema = z
  .enum(['OFF', 'VIOLATIONS'])
  .meta({ ref: 'DeviceDefenderIndexingMode' })

export type DeviceDefenderIndexingMode = z.infer<typeof DeviceDefenderIndexingModeSchema>

export const NamedShadowIndexingModeSchema = z
  .enum(['OFF', 'ON'])
  .meta({ ref: 'NamedShadowIndexingMode' })

export type NamedShadowIndexingMode = z.infer<typeof NamedShadowIndexingModeSchema>

export const FieldNameSchema = z.string().meta({ ref: 'FieldName' })

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldTypeSchema = z.enum(['Number', 'String', 'Boolean']).meta({ ref: 'FieldType' })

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
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const FieldsSchema = z.array(FieldSchema).meta({ ref: 'Fields' })

export type Fields = z.infer<typeof FieldsSchema>

export const ShadowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ShadowName' })

export type ShadowName = z.infer<typeof ShadowNameSchema>

export const NamedShadowNamesFilterSchema = z
  .array(ShadowNameSchema)
  .meta({ ref: 'NamedShadowNamesFilter' })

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
  .meta({ ref: 'IndexingFilter' })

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
  .meta({ ref: 'ThingIndexingConfiguration' })

export type ThingIndexingConfiguration = z.infer<typeof ThingIndexingConfigurationSchema>

export const ThingGroupIndexingModeSchema = z
  .enum(['OFF', 'ON'])
  .meta({ ref: 'ThingGroupIndexingMode' })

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
  .meta({ ref: 'ThingGroupIndexingConfiguration' })

export type ThingGroupIndexingConfiguration = z.infer<typeof ThingGroupIndexingConfigurationSchema>

export const GetIndexingConfigurationResponseSchema = z
  .object({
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
  .meta({ ref: 'GetIndexingConfigurationResponse' })

export type GetIndexingConfigurationResponse = z.infer<
  typeof GetIndexingConfigurationResponseSchema
>

export const GetJobDocumentResponseSchema = z
  .object({
    document: z
      .intersection(JobDocumentSchema, z.any().meta({ description: 'The job document content.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetJobDocumentResponse' })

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
  .meta({ ref: 'GetLoggingOptionsResponse' })

export type GetLoggingOptionsResponse = z.infer<typeof GetLoggingOptionsResponseSchema>

export const OTAUpdateDescriptionSchema = z
  .string()
  .regex(/[^\p{C}]+/u)
  .max(2028)
  .meta({ ref: 'OTAUpdateDescription' })

export type OTAUpdateDescription = z.infer<typeof OTAUpdateDescriptionSchema>

export const TargetsSchema = z.array(TargetSchema).min(1).meta({ ref: 'Targets' })

export type Targets = z.infer<typeof TargetsSchema>

export const ProtocolsSchema = z.array(ProtocolSchema).min(1).max(2).meta({ ref: 'Protocols' })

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
  .meta({ ref: 'AwsJobExecutionsRolloutConfig' })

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
  .meta({ ref: 'AwsJobPresignedUrlConfig' })

export type AwsJobPresignedUrlConfig = z.infer<typeof AwsJobPresignedUrlConfigSchema>

export const OTAUpdateFilesSchema = z
  .array(OTAUpdateFileSchema)
  .min(1)
  .meta({ ref: 'OTAUpdateFiles' })

export type OTAUpdateFiles = z.infer<typeof OTAUpdateFilesSchema>

export const CodeSchema = z.string().meta({ ref: 'Code' })

export type Code = z.infer<typeof CodeSchema>

export const OTAUpdateErrorMessageSchema = z.string().meta({ ref: 'OTAUpdateErrorMessage' })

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
  .meta({ ref: 'ErrorInfo' })

export type ErrorInfo = z.infer<typeof ErrorInfoSchema>

export const AdditionalParameterMapSchema = z
  .record(z.string(), ValueSchema)
  .meta({ ref: 'AdditionalParameterMap' })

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
  .meta({ ref: 'OTAUpdateInfo' })

export type OTAUpdateInfo = z.infer<typeof OTAUpdateInfoSchema>

export const GetOTAUpdateResponseSchema = z
  .object({
    otaUpdateInfo: z
      .intersection(OTAUpdateInfoSchema, z.any().meta({ description: 'The OTA update info.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetOTAUpdateResponse' })

export type GetOTAUpdateResponse = z.infer<typeof GetOTAUpdateResponseSchema>

export const PercentSchema = z.number().min(0).max(100).meta({ ref: 'Percent' })

export type Percent = z.infer<typeof PercentSchema>

export const PercentValueSchema = z.number().meta({ ref: 'PercentValue' })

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
  .meta({ ref: 'PercentPair' })

export type PercentPair = z.infer<typeof PercentPairSchema>

export const PercentilesSchema = z.array(PercentPairSchema).meta({ ref: 'Percentiles' })

export type Percentiles = z.infer<typeof PercentilesSchema>

export const GetPercentilesResponseSchema = z
  .object({
    percentiles: z
      .intersection(
        PercentilesSchema,
        z.any().meta({ description: 'The percentile values of the aggregated fields.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetPercentilesResponse' })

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
  .meta({ ref: 'GetPolicyResponse' })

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
  .meta({ ref: 'GetPolicyVersionResponse' })

export type GetPolicyVersionResponse = z.infer<typeof GetPolicyVersionResponseSchema>

export const RegistrationCodeSchema = z
  .string()
  .regex(/(0x)?[a-fA-F0-9]+/)
  .length(64)
  .meta({ ref: 'RegistrationCode' })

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
  .meta({ ref: 'GetRegistrationCodeResponse' })

export type GetRegistrationCodeResponse = z.infer<typeof GetRegistrationCodeResponseSchema>

export const AverageSchema = z.number().meta({ ref: 'Average' })

export type Average = z.infer<typeof AverageSchema>

export const SumSchema = z.number().meta({ ref: 'Sum' })

export type Sum = z.infer<typeof SumSchema>

export const MinimumSchema = z.number().meta({ ref: 'Minimum' })

export type Minimum = z.infer<typeof MinimumSchema>

export const MaximumSchema = z.number().meta({ ref: 'Maximum' })

export type Maximum = z.infer<typeof MaximumSchema>

export const SumOfSquaresSchema = z.number().meta({ ref: 'SumOfSquares' })

export type SumOfSquares = z.infer<typeof SumOfSquaresSchema>

export const VarianceSchema = z.number().meta({ ref: 'Variance' })

export type Variance = z.infer<typeof VarianceSchema>

export const StdDeviationSchema = z.number().meta({ ref: 'StdDeviation' })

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
  .meta({ ref: 'Statistics' })

export type Statistics = z.infer<typeof StatisticsSchema>

export const GetStatisticsResponseSchema = z
  .object({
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
  .meta({ ref: 'GetStatisticsResponse' })

export type GetStatisticsResponse = z.infer<typeof GetStatisticsResponseSchema>

export const RuleArnSchema = z.string().meta({ ref: 'RuleArn' })

export type RuleArn = z.infer<typeof RuleArnSchema>

export const RuleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'RuleName' })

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
  .meta({ ref: 'TopicRule' })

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
  .meta({ ref: 'GetTopicRuleResponse' })

export type GetTopicRuleResponse = z.infer<typeof GetTopicRuleResponseSchema>

export const GetTopicRuleDestinationResponseSchema = z
  .object({
    topicRuleDestination: z
      .intersection(
        TopicRuleDestinationSchema,
        z.any().meta({ description: 'The topic rule destination.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTopicRuleDestinationResponse' })

export type GetTopicRuleDestinationResponse = z.infer<typeof GetTopicRuleDestinationResponseSchema>

export const DisableAllLogsSchema = z.boolean().meta({ ref: 'DisableAllLogs' })

export type DisableAllLogs = z.infer<typeof DisableAllLogsSchema>

export const GetV2LoggingOptionsResponseSchema = z
  .object({
    roleArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({ description: 'The IAM role ARN IoT uses to write to your CloudWatch logs.' }),
      )
      .exactOptional(),
    defaultLogLevel: z
      .intersection(LogLevelSchema, z.any().meta({ description: 'The default log level.' }))
      .exactOptional(),
    disableAllLogs: z
      .intersection(DisableAllLogsSchema, z.any().meta({ description: 'Disables all logs.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetV2LoggingOptionsResponse' })

export type GetV2LoggingOptionsResponse = z.infer<typeof GetV2LoggingOptionsResponseSchema>

export const NotConfiguredExceptionSchema = z.any().meta({ ref: 'NotConfiguredException' })

export type NotConfiguredException = z.infer<typeof NotConfiguredExceptionSchema>

export const DeviceDefenderThingNameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ ref: 'DeviceDefenderThingName' })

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
  .meta({ ref: 'ViolationEventAdditionalInfo' })

export type ViolationEventAdditionalInfo = z.infer<typeof ViolationEventAdditionalInfoSchema>

export const VerificationStateSchema = z
  .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
  .meta({ ref: 'VerificationState' })

export type VerificationState = z.infer<typeof VerificationStateSchema>

export const VerificationStateDescriptionSchema = z
  .string()
  .regex(/[^\p{Cntrl}]*/u)
  .max(1000)
  .meta({ ref: 'VerificationStateDescription' })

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
  .meta({ ref: 'ActiveViolation' })

export type ActiveViolation = z.infer<typeof ActiveViolationSchema>

export const ActiveViolationsSchema = z
  .array(ActiveViolationSchema)
  .meta({ ref: 'ActiveViolations' })

export type ActiveViolations = z.infer<typeof ActiveViolationsSchema>

export const ListActiveViolationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListActiveViolationsResponse' })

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
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const PoliciesSchema = z.array(PolicySchema).meta({ ref: 'Policies' })

export type Policies = z.infer<typeof PoliciesSchema>

export const MarkerSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/]+={0,2}/)
  .max(1024)
  .meta({ ref: 'Marker' })

export type Marker = z.infer<typeof MarkerSchema>

export const ListAttachedPoliciesResponseSchema = z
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
              'The token to retrieve the next set of results, or ``null`` if there are no more results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAttachedPoliciesResponse' })

export type ListAttachedPoliciesResponse = z.infer<typeof ListAttachedPoliciesResponseSchema>

export const AuditFindingsSchema = z.array(AuditFindingSchema).meta({ ref: 'AuditFindings' })

export type AuditFindings = z.infer<typeof AuditFindingsSchema>

export const ListAuditFindingsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAuditFindingsResponse' })

export type ListAuditFindingsResponse = z.infer<typeof ListAuditFindingsResponseSchema>

export const AuditMitigationActionsExecutionStatusSchema = z
  .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'])
  .meta({ ref: 'AuditMitigationActionsExecutionStatus' })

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
  .meta({ ref: 'AuditMitigationActionExecutionMetadata' })

export type AuditMitigationActionExecutionMetadata = z.infer<
  typeof AuditMitigationActionExecutionMetadataSchema
>

export const AuditMitigationActionExecutionMetadataListSchema = z
  .array(AuditMitigationActionExecutionMetadataSchema)
  .meta({ ref: 'AuditMitigationActionExecutionMetadataList' })

export type AuditMitigationActionExecutionMetadataList = z.infer<
  typeof AuditMitigationActionExecutionMetadataListSchema
>

export const ListAuditMitigationActionsExecutionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAuditMitigationActionsExecutionsResponse' })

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
  .meta({ ref: 'AuditMitigationActionsTaskMetadata' })

export type AuditMitigationActionsTaskMetadata = z.infer<
  typeof AuditMitigationActionsTaskMetadataSchema
>

export const AuditMitigationActionsTaskMetadataListSchema = z
  .array(AuditMitigationActionsTaskMetadataSchema)
  .meta({ ref: 'AuditMitigationActionsTaskMetadataList' })

export type AuditMitigationActionsTaskMetadataList = z.infer<
  typeof AuditMitigationActionsTaskMetadataListSchema
>

export const ListAuditMitigationActionsTasksResponseSchema = z
  .object({
    tasks: z
      .intersection(
        AuditMitigationActionsTaskMetadataListSchema,
        z
          .any()
          .meta({
            description:
              'The collection of audit mitigation tasks that matched the filter criteria.',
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
  .meta({ ref: 'ListAuditMitigationActionsTasksResponse' })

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
  .meta({ ref: 'AuditSuppression' })

export type AuditSuppression = z.infer<typeof AuditSuppressionSchema>

export const AuditSuppressionListSchema = z
  .array(AuditSuppressionSchema)
  .meta({ ref: 'AuditSuppressionList' })

export type AuditSuppressionList = z.infer<typeof AuditSuppressionListSchema>

export const ListAuditSuppressionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAuditSuppressionsResponse' })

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
  .meta({ ref: 'AuditTaskMetadata' })

export type AuditTaskMetadata = z.infer<typeof AuditTaskMetadataSchema>

export const AuditTaskMetadataListSchema = z
  .array(AuditTaskMetadataSchema)
  .meta({ ref: 'AuditTaskMetadataList' })

export type AuditTaskMetadataList = z.infer<typeof AuditTaskMetadataListSchema>

export const ListAuditTasksResponseSchema = z
  .object({
    tasks: z
      .intersection(
        AuditTaskMetadataListSchema,
        z
          .any()
          .meta({
            description: 'The audits that were performed during the specified time period.',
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
  .meta({ ref: 'ListAuditTasksResponse' })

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
  .meta({ ref: 'AuthorizerSummary' })

export type AuthorizerSummary = z.infer<typeof AuthorizerSummarySchema>

export const AuthorizersSchema = z.array(AuthorizerSummarySchema).meta({ ref: 'Authorizers' })

export type Authorizers = z.infer<typeof AuthorizersSchema>

export const ListAuthorizersResponseSchema = z
  .object({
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
  .meta({ ref: 'ListAuthorizersResponse' })

export type ListAuthorizersResponse = z.infer<typeof ListAuthorizersResponseSchema>

export const BillingGroupNameAndArnListSchema = z
  .array(GroupNameAndArnSchema)
  .meta({ ref: 'BillingGroupNameAndArnList' })

export type BillingGroupNameAndArnList = z.infer<typeof BillingGroupNameAndArnListSchema>

export const ListBillingGroupsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListBillingGroupsResponse' })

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
  .meta({ ref: 'CACertificate' })

export type CACertificate = z.infer<typeof CACertificateSchema>

export const CACertificatesSchema = z.array(CACertificateSchema).meta({ ref: 'CACertificates' })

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
  .meta({ ref: 'ListCACertificatesResponse' })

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
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificatesSchema = z.array(CertificateSchema).meta({ ref: 'Certificates' })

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
  .meta({ ref: 'ListCertificatesResponse' })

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
  .meta({ ref: 'ListCertificatesByCAResponse' })

export type ListCertificatesByCAResponse = z.infer<typeof ListCertificatesByCAResponseSchema>

export const MetricNamesSchema = z.array(MetricNameSchema).meta({ ref: 'MetricNames' })

export type MetricNames = z.infer<typeof MetricNamesSchema>

export const ListCustomMetricsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListCustomMetricsResponse' })

export type ListCustomMetricsResponse = z.infer<typeof ListCustomMetricsResponseSchema>

export const DetectMitigationActionExecutionStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'SKIPPED'])
  .meta({ ref: 'DetectMitigationActionExecutionStatus' })

export type DetectMitigationActionExecutionStatus = z.infer<
  typeof DetectMitigationActionExecutionStatusSchema
>

export const DetectMitigationActionExecutionErrorCodeSchema = z
  .string()
  .meta({ ref: 'DetectMitigationActionExecutionErrorCode' })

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
  .meta({ ref: 'DetectMitigationActionExecution' })

export type DetectMitigationActionExecution = z.infer<typeof DetectMitigationActionExecutionSchema>

export const DetectMitigationActionExecutionListSchema = z
  .array(DetectMitigationActionExecutionSchema)
  .meta({ ref: 'DetectMitigationActionExecutionList' })

export type DetectMitigationActionExecutionList = z.infer<
  typeof DetectMitigationActionExecutionListSchema
>

export const ListDetectMitigationActionsExecutionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDetectMitigationActionsExecutionsResponse' })

export type ListDetectMitigationActionsExecutionsResponse = z.infer<
  typeof ListDetectMitigationActionsExecutionsResponseSchema
>

export const DetectMitigationActionsTaskSummaryListSchema = z
  .array(DetectMitigationActionsTaskSummarySchema)
  .meta({ ref: 'DetectMitigationActionsTaskSummaryList' })

export type DetectMitigationActionsTaskSummaryList = z.infer<
  typeof DetectMitigationActionsTaskSummaryListSchema
>

export const ListDetectMitigationActionsTasksResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDetectMitigationActionsTasksResponse' })

export type ListDetectMitigationActionsTasksResponse = z.infer<
  typeof ListDetectMitigationActionsTasksResponseSchema
>

export const DimensionNamesSchema = z.array(DimensionNameSchema).meta({ ref: 'DimensionNames' })

export type DimensionNames = z.infer<typeof DimensionNamesSchema>

export const ListDimensionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDimensionsResponse' })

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
  .meta({ ref: 'DomainConfigurationSummary' })

export type DomainConfigurationSummary = z.infer<typeof DomainConfigurationSummarySchema>

export const DomainConfigurationsSchema = z
  .array(DomainConfigurationSummarySchema)
  .meta({ ref: 'DomainConfigurations' })

export type DomainConfigurations = z.infer<typeof DomainConfigurationsSchema>

export const ListDomainConfigurationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListDomainConfigurationsResponse' })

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
  .meta({ ref: 'FleetMetricNameAndArn' })

export type FleetMetricNameAndArn = z.infer<typeof FleetMetricNameAndArnSchema>

export const FleetMetricNameAndArnListSchema = z
  .array(FleetMetricNameAndArnSchema)
  .meta({ ref: 'FleetMetricNameAndArnList' })

export type FleetMetricNameAndArnList = z.infer<typeof FleetMetricNameAndArnListSchema>

export const ListFleetMetricsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListFleetMetricsResponse' })

export type ListFleetMetricsResponse = z.infer<typeof ListFleetMetricsResponseSchema>

export const IndexNamesListSchema = z.array(IndexNameSchema).meta({ ref: 'IndexNamesList' })

export type IndexNamesList = z.infer<typeof IndexNamesListSchema>

export const ListIndicesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListIndicesResponse' })

export type ListIndicesResponse = z.infer<typeof ListIndicesResponseSchema>

export const RetryAttemptSchema = z.int().meta({ ref: 'RetryAttempt' })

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
  .meta({ ref: 'JobExecutionSummary' })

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
  .meta({ ref: 'JobExecutionSummaryForJob' })

export type JobExecutionSummaryForJob = z.infer<typeof JobExecutionSummaryForJobSchema>

export const JobExecutionSummaryForJobListSchema = z
  .array(JobExecutionSummaryForJobSchema)
  .meta({ ref: 'JobExecutionSummaryForJobList' })

export type JobExecutionSummaryForJobList = z.infer<typeof JobExecutionSummaryForJobListSchema>

export const ListJobExecutionsForJobResponseSchema = z
  .object({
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
  .meta({ ref: 'ListJobExecutionsForJobResponse' })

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
  .meta({ ref: 'JobExecutionSummaryForThing' })

export type JobExecutionSummaryForThing = z.infer<typeof JobExecutionSummaryForThingSchema>

export const JobExecutionSummaryForThingListSchema = z
  .array(JobExecutionSummaryForThingSchema)
  .meta({ ref: 'JobExecutionSummaryForThingList' })

export type JobExecutionSummaryForThingList = z.infer<typeof JobExecutionSummaryForThingListSchema>

export const ListJobExecutionsForThingResponseSchema = z
  .object({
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
  .meta({ ref: 'ListJobExecutionsForThingResponse' })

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
  .meta({ ref: 'JobTemplateSummary' })

export type JobTemplateSummary = z.infer<typeof JobTemplateSummarySchema>

export const JobTemplateSummaryListSchema = z
  .array(JobTemplateSummarySchema)
  .meta({ ref: 'JobTemplateSummaryList' })

export type JobTemplateSummaryList = z.infer<typeof JobTemplateSummaryListSchema>

export const ListJobTemplatesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListJobTemplatesResponse' })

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
  .meta({ ref: 'JobSummary' })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const JobSummaryListSchema = z.array(JobSummarySchema).meta({ ref: 'JobSummaryList' })

export type JobSummaryList = z.infer<typeof JobSummaryListSchema>

export const ListJobsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListJobsResponse' })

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
  .meta({ ref: 'ManagedJobTemplateSummary' })

export type ManagedJobTemplateSummary = z.infer<typeof ManagedJobTemplateSummarySchema>

export const ManagedJobTemplatesSummaryListSchema = z
  .array(ManagedJobTemplateSummarySchema)
  .meta({ ref: 'ManagedJobTemplatesSummaryList' })

export type ManagedJobTemplatesSummaryList = z.infer<typeof ManagedJobTemplatesSummaryListSchema>

export const ListManagedJobTemplatesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListManagedJobTemplatesResponse' })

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
  .meta({ ref: 'MetricDatum' })

export type MetricDatum = z.infer<typeof MetricDatumSchema>

export const MetricDatumListSchema = z.array(MetricDatumSchema).meta({ ref: 'MetricDatumList' })

export type MetricDatumList = z.infer<typeof MetricDatumListSchema>

export const ListMetricValuesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListMetricValuesResponse' })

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
  .meta({ ref: 'MitigationActionIdentifier' })

export type MitigationActionIdentifier = z.infer<typeof MitigationActionIdentifierSchema>

export const MitigationActionIdentifierListSchema = z
  .array(MitigationActionIdentifierSchema)
  .meta({ ref: 'MitigationActionIdentifierList' })

export type MitigationActionIdentifierList = z.infer<typeof MitigationActionIdentifierListSchema>

export const ListMitigationActionsResponseSchema = z
  .object({
    actionIdentifiers: z
      .intersection(
        MitigationActionIdentifierListSchema,
        z
          .any()
          .meta({ description: 'A set of actions that matched the specified filter criteria.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMitigationActionsResponse' })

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
  .meta({ ref: 'OTAUpdateSummary' })

export type OTAUpdateSummary = z.infer<typeof OTAUpdateSummarySchema>

export const OTAUpdatesSummarySchema = z
  .array(OTAUpdateSummarySchema)
  .meta({ ref: 'OTAUpdatesSummary' })

export type OTAUpdatesSummary = z.infer<typeof OTAUpdatesSummarySchema>

export const ListOTAUpdatesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListOTAUpdatesResponse' })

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
  .meta({ ref: 'OutgoingCertificate' })

export type OutgoingCertificate = z.infer<typeof OutgoingCertificateSchema>

export const OutgoingCertificatesSchema = z
  .array(OutgoingCertificateSchema)
  .meta({ ref: 'OutgoingCertificates' })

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
  .meta({ ref: 'ListOutgoingCertificatesResponse' })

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
  .meta({ ref: 'ListPoliciesResponse' })

export type ListPoliciesResponse = z.infer<typeof ListPoliciesResponseSchema>

export const PrincipalArnSchema = z.string().meta({ ref: 'PrincipalArn' })

export type PrincipalArn = z.infer<typeof PrincipalArnSchema>

export const PrincipalsSchema = z.array(PrincipalArnSchema).meta({ ref: 'Principals' })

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
  .meta({ ref: 'ListPolicyPrincipalsResponse' })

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
  .meta({ ref: 'PolicyVersion' })

export type PolicyVersion = z.infer<typeof PolicyVersionSchema>

export const PolicyVersionsSchema = z.array(PolicyVersionSchema).meta({ ref: 'PolicyVersions' })

export type PolicyVersions = z.infer<typeof PolicyVersionsSchema>

export const ListPolicyVersionsResponseSchema = z
  .object({
    policyVersions: z
      .intersection(PolicyVersionsSchema, z.any().meta({ description: 'The policy versions.' }))
      .exactOptional(),
  })
  .meta({ description: 'The output from the ListPolicyVersions operation.' })
  .meta({ ref: 'ListPolicyVersionsResponse' })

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
  .meta({ ref: 'ListPrincipalPoliciesResponse' })

export type ListPrincipalPoliciesResponse = z.infer<typeof ListPrincipalPoliciesResponseSchema>

export const ThingNameListSchema = z.array(ThingNameSchema).meta({ ref: 'ThingNameList' })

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
  .meta({ ref: 'ListPrincipalThingsResponse' })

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
  .meta({ ref: 'ProvisioningTemplateVersionSummary' })

export type ProvisioningTemplateVersionSummary = z.infer<
  typeof ProvisioningTemplateVersionSummarySchema
>

export const ProvisioningTemplateVersionListingSchema = z
  .array(ProvisioningTemplateVersionSummarySchema)
  .meta({ ref: 'ProvisioningTemplateVersionListing' })

export type ProvisioningTemplateVersionListing = z.infer<
  typeof ProvisioningTemplateVersionListingSchema
>

export const ListProvisioningTemplateVersionsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListProvisioningTemplateVersionsResponse' })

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
  .meta({ ref: 'ProvisioningTemplateSummary' })

export type ProvisioningTemplateSummary = z.infer<typeof ProvisioningTemplateSummarySchema>

export const ProvisioningTemplateListingSchema = z
  .array(ProvisioningTemplateSummarySchema)
  .meta({ ref: 'ProvisioningTemplateListing' })

export type ProvisioningTemplateListing = z.infer<typeof ProvisioningTemplateListingSchema>

export const ListProvisioningTemplatesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListProvisioningTemplatesResponse' })

export type ListProvisioningTemplatesResponse = z.infer<
  typeof ListProvisioningTemplatesResponseSchema
>

export const ListRelatedResourcesForAuditFindingResponseSchema = z
  .object({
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
  .meta({ ref: 'ListRelatedResourcesForAuditFindingResponse' })

export type ListRelatedResourcesForAuditFindingResponse = z.infer<
  typeof ListRelatedResourcesForAuditFindingResponseSchema
>

export const RoleAliasesSchema = z.array(RoleAliasSchema).meta({ ref: 'RoleAliases' })

export type RoleAliases = z.infer<typeof RoleAliasesSchema>

export const ListRoleAliasesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListRoleAliasesResponse' })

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
  .meta({ ref: 'ScheduledAuditMetadata' })

export type ScheduledAuditMetadata = z.infer<typeof ScheduledAuditMetadataSchema>

export const ScheduledAuditMetadataListSchema = z
  .array(ScheduledAuditMetadataSchema)
  .meta({ ref: 'ScheduledAuditMetadataList' })

export type ScheduledAuditMetadataList = z.infer<typeof ScheduledAuditMetadataListSchema>

export const ListScheduledAuditsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListScheduledAuditsResponse' })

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
  .meta({ ref: 'SecurityProfileIdentifier' })

export type SecurityProfileIdentifier = z.infer<typeof SecurityProfileIdentifierSchema>

export const SecurityProfileIdentifiersSchema = z
  .array(SecurityProfileIdentifierSchema)
  .meta({ ref: 'SecurityProfileIdentifiers' })

export type SecurityProfileIdentifiers = z.infer<typeof SecurityProfileIdentifiersSchema>

export const ListSecurityProfilesResponseSchema = z
  .object({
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
  .meta({ ref: 'ListSecurityProfilesResponse' })

export type ListSecurityProfilesResponse = z.infer<typeof ListSecurityProfilesResponseSchema>

export const SecurityProfileTargetArnSchema = z.string().meta({ ref: 'SecurityProfileTargetArn' })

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
  .meta({ ref: 'SecurityProfileTarget' })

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
  .meta({ ref: 'SecurityProfileTargetMapping' })

export type SecurityProfileTargetMapping = z.infer<typeof SecurityProfileTargetMappingSchema>

export const SecurityProfileTargetMappingsSchema = z
  .array(SecurityProfileTargetMappingSchema)
  .meta({ ref: 'SecurityProfileTargetMappings' })

export type SecurityProfileTargetMappings = z.infer<typeof SecurityProfileTargetMappingsSchema>

export const ListSecurityProfilesForTargetResponseSchema = z
  .object({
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
  .meta({ ref: 'ListSecurityProfilesForTargetResponse' })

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
  .meta({ ref: 'StreamSummary' })

export type StreamSummary = z.infer<typeof StreamSummarySchema>

export const StreamsSummarySchema = z.array(StreamSummarySchema).meta({ ref: 'StreamsSummary' })

export type StreamsSummary = z.infer<typeof StreamsSummarySchema>

export const ListStreamsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListStreamsResponse' })

export type ListStreamsResponse = z.infer<typeof ListStreamsResponseSchema>

export const TagListSchema = z.array(TagSchema).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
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
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PolicyTargetSchema = z.string().meta({ ref: 'PolicyTarget' })

export type PolicyTarget = z.infer<typeof PolicyTargetSchema>

export const PolicyTargetsSchema = z.array(PolicyTargetSchema).meta({ ref: 'PolicyTargets' })

export type PolicyTargets = z.infer<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = z
  .object({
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
  .meta({ ref: 'ListTargetsForPolicyResponse' })

export type ListTargetsForPolicyResponse = z.infer<typeof ListTargetsForPolicyResponseSchema>

export const SecurityProfileTargetsSchema = z
  .array(SecurityProfileTargetSchema)
  .meta({ ref: 'SecurityProfileTargets' })

export type SecurityProfileTargets = z.infer<typeof SecurityProfileTargetsSchema>

export const ListTargetsForSecurityProfileResponseSchema = z
  .object({
    securityProfileTargets: z
      .intersection(
        SecurityProfileTargetsSchema,
        z
          .any()
          .meta({ description: 'The thing groups to which the security profile is attached.' }),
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
  .meta({ ref: 'ListTargetsForSecurityProfileResponse' })

export type ListTargetsForSecurityProfileResponse = z.infer<
  typeof ListTargetsForSecurityProfileResponseSchema
>

export const ListThingGroupsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingGroupsResponse' })

export type ListThingGroupsResponse = z.infer<typeof ListThingGroupsResponseSchema>

export const ListThingGroupsForThingResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingGroupsForThingResponse' })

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
  .meta({ ref: 'ListThingPrincipalsResponse' })

export type ListThingPrincipalsResponse = z.infer<typeof ListThingPrincipalsResponseSchema>

export const S3FileUrlSchema = z.string().max(65535).meta({ ref: 'S3FileUrl' })

export type S3FileUrl = z.infer<typeof S3FileUrlSchema>

export const S3FileUrlListSchema = z.array(S3FileUrlSchema).meta({ ref: 'S3FileUrlList' })

export type S3FileUrlList = z.infer<typeof S3FileUrlListSchema>

export const ReportTypeSchema = z.enum(['ERRORS', 'RESULTS']).meta({ ref: 'ReportType' })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ListThingRegistrationTaskReportsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingRegistrationTaskReportsResponse' })

export type ListThingRegistrationTaskReportsResponse = z.infer<
  typeof ListThingRegistrationTaskReportsResponseSchema
>

export const TaskIdListSchema = z.array(TaskIdSchema).meta({ ref: 'TaskIdList' })

export type TaskIdList = z.infer<typeof TaskIdListSchema>

export const ListThingRegistrationTasksResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingRegistrationTasksResponse' })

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
  .meta({ ref: 'ThingTypeDefinition' })

export type ThingTypeDefinition = z.infer<typeof ThingTypeDefinitionSchema>

export const ThingTypeListSchema = z.array(ThingTypeDefinitionSchema).meta({ ref: 'ThingTypeList' })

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
  .meta({ ref: 'ListThingTypesResponse' })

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
  .meta({ ref: 'ThingAttribute' })

export type ThingAttribute = z.infer<typeof ThingAttributeSchema>

export const ThingAttributeListSchema = z
  .array(ThingAttributeSchema)
  .meta({ ref: 'ThingAttributeList' })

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
  .meta({ ref: 'ListThingsResponse' })

export type ListThingsResponse = z.infer<typeof ListThingsResponseSchema>

export const ListThingsInBillingGroupResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingsInBillingGroupResponse' })

export type ListThingsInBillingGroupResponse = z.infer<
  typeof ListThingsInBillingGroupResponseSchema
>

export const ListThingsInThingGroupResponseSchema = z
  .object({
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
  .meta({ ref: 'ListThingsInThingGroupResponse' })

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
  .meta({ ref: 'HttpUrlDestinationSummary' })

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
  .meta({ ref: 'VpcDestinationSummary' })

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
  .meta({ ref: 'TopicRuleDestinationSummary' })

export type TopicRuleDestinationSummary = z.infer<typeof TopicRuleDestinationSummarySchema>

export const TopicRuleDestinationSummariesSchema = z
  .array(TopicRuleDestinationSummarySchema)
  .meta({ ref: 'TopicRuleDestinationSummaries' })

export type TopicRuleDestinationSummaries = z.infer<typeof TopicRuleDestinationSummariesSchema>

export const ListTopicRuleDestinationsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListTopicRuleDestinationsResponse' })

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
  .meta({ ref: 'TopicRuleListItem' })

export type TopicRuleListItem = z.infer<typeof TopicRuleListItemSchema>

export const TopicRuleListSchema = z.array(TopicRuleListItemSchema).meta({ ref: 'TopicRuleList' })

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
  .meta({ ref: 'ListTopicRulesResponse' })

export type ListTopicRulesResponse = z.infer<typeof ListTopicRulesResponseSchema>

export const LogTargetTypeSchema = z
  .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
  .meta({ ref: 'LogTargetType' })

export type LogTargetType = z.infer<typeof LogTargetTypeSchema>

export const LogTargetNameSchema = z.string().meta({ ref: 'LogTargetName' })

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
  .meta({ ref: 'LogTarget' })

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
  .meta({ ref: 'LogTargetConfiguration' })

export type LogTargetConfiguration = z.infer<typeof LogTargetConfigurationSchema>

export const LogTargetConfigurationsSchema = z
  .array(LogTargetConfigurationSchema)
  .meta({ ref: 'LogTargetConfigurations' })

export type LogTargetConfigurations = z.infer<typeof LogTargetConfigurationsSchema>

export const ListV2LoggingLevelsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListV2LoggingLevelsResponse' })

export type ListV2LoggingLevelsResponse = z.infer<typeof ListV2LoggingLevelsResponseSchema>

export const ViolationEventTypeSchema = z
  .enum(['in-alarm', 'alarm-cleared', 'alarm-invalidated'])
  .meta({ ref: 'ViolationEventType' })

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
  .meta({ ref: 'ViolationEvent' })

export type ViolationEvent = z.infer<typeof ViolationEventSchema>

export const ViolationEventsSchema = z.array(ViolationEventSchema).meta({ ref: 'ViolationEvents' })

export type ViolationEvents = z.infer<typeof ViolationEventsSchema>

export const ListViolationEventsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListViolationEventsResponse' })

export type ListViolationEventsResponse = z.infer<typeof ListViolationEventsResponseSchema>

export const PutVerificationStateOnViolationResponseSchema = z
  .object({})
  .meta({ ref: 'PutVerificationStateOnViolationResponse' })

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
  .meta({ ref: 'RegisterCACertificateResponse' })

export type RegisterCACertificateResponse = z.infer<typeof RegisterCACertificateResponseSchema>

export const RegistrationCodeValidationExceptionSchema = z
  .any()
  .meta({ ref: 'RegistrationCodeValidationException' })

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
  .meta({ ref: 'RegisterCertificateResponse' })

export type RegisterCertificateResponse = z.infer<typeof RegisterCertificateResponseSchema>

export const CertificateConflictExceptionSchema = z
  .any()
  .meta({ ref: 'CertificateConflictException' })

export type CertificateConflictException = z.infer<typeof CertificateConflictExceptionSchema>

export const RegisterCertificateWithoutCAResponseSchema = z
  .object({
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
  .meta({ ref: 'RegisterCertificateWithoutCAResponse' })

export type RegisterCertificateWithoutCAResponse = z.infer<
  typeof RegisterCertificateWithoutCAResponseSchema
>

export const ResourceArnSchema = z.string().meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ResourceArnsSchema = z
  .record(z.string(), ResourceArnSchema)
  .meta({ ref: 'ResourceArns' })

export type ResourceArns = z.infer<typeof ResourceArnsSchema>

export const RegisterThingResponseSchema = z
  .object({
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
  .meta({ ref: 'RegisterThingResponse' })

export type RegisterThingResponse = z.infer<typeof RegisterThingResponseSchema>

export const ResourceRegistrationFailureExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceRegistrationFailureException' })

export type ResourceRegistrationFailureException = z.infer<
  typeof ResourceRegistrationFailureExceptionSchema
>

export const RemoveThingFromBillingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'RemoveThingFromBillingGroupResponse' })

export type RemoveThingFromBillingGroupResponse = z.infer<
  typeof RemoveThingFromBillingGroupResponseSchema
>

export const RemoveThingFromThingGroupResponseSchema = z
  .object({})
  .meta({ ref: 'RemoveThingFromThingGroupResponse' })

export type RemoveThingFromThingGroupResponse = z.infer<
  typeof RemoveThingFromThingGroupResponseSchema
>

export const ThingGroupNameListSchema = z
  .array(ThingGroupNameSchema)
  .meta({ ref: 'ThingGroupNameList' })

export type ThingGroupNameList = z.infer<typeof ThingGroupNameListSchema>

export const JsonDocumentSchema = z.string().meta({ ref: 'JsonDocument' })

export type JsonDocument = z.infer<typeof JsonDocumentSchema>

export const ConnectivityTimestampSchema = z.int().meta({ ref: 'ConnectivityTimestamp' })

export type ConnectivityTimestamp = z.infer<typeof ConnectivityTimestampSchema>

export const DisconnectReasonSchema = z.string().meta({ ref: 'DisconnectReason' })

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
  .meta({ ref: 'ThingConnectivity' })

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
  .meta({ ref: 'ThingDocument' })

export type ThingDocument = z.infer<typeof ThingDocumentSchema>

export const ThingDocumentListSchema = z
  .array(ThingDocumentSchema)
  .meta({ ref: 'ThingDocumentList' })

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
  .meta({ ref: 'ThingGroupDocument' })

export type ThingGroupDocument = z.infer<typeof ThingGroupDocumentSchema>

export const ThingGroupDocumentListSchema = z
  .array(ThingGroupDocumentSchema)
  .meta({ ref: 'ThingGroupDocumentList' })

export type ThingGroupDocumentList = z.infer<typeof ThingGroupDocumentListSchema>

export const SearchIndexResponseSchema = z
  .object({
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
  .meta({ ref: 'SearchIndexResponse' })

export type SearchIndexResponse = z.infer<typeof SearchIndexResponseSchema>

export const SetDefaultAuthorizerResponseSchema = z
  .object({
    authorizerName: z
      .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
      .exactOptional(),
    authorizerArn: z
      .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
      .exactOptional(),
  })
  .meta({ ref: 'SetDefaultAuthorizerResponse' })

export type SetDefaultAuthorizerResponse = z.infer<typeof SetDefaultAuthorizerResponseSchema>

export const StartAuditMitigationActionsTaskResponseSchema = z
  .object({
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
  .meta({ ref: 'StartAuditMitigationActionsTaskResponse' })

export type StartAuditMitigationActionsTaskResponse = z.infer<
  typeof StartAuditMitigationActionsTaskResponseSchema
>

export const TaskAlreadyExistsExceptionSchema = z.any().meta({ ref: 'TaskAlreadyExistsException' })

export type TaskAlreadyExistsException = z.infer<typeof TaskAlreadyExistsExceptionSchema>

export const StartDetectMitigationActionsTaskResponseSchema = z
  .object({
    taskId: z
      .intersection(
        MitigationActionsTaskIdSchema,
        z.any().meta({ description: ' The unique identifier of the task. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartDetectMitigationActionsTaskResponse' })

export type StartDetectMitigationActionsTaskResponse = z.infer<
  typeof StartDetectMitigationActionsTaskResponseSchema
>

export const StartOnDemandAuditTaskResponseSchema = z
  .object({
    taskId: z
      .intersection(
        AuditTaskIdSchema,
        z.any().meta({ description: 'The ID of the on-demand audit you started.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartOnDemandAuditTaskResponse' })

export type StartOnDemandAuditTaskResponse = z.infer<typeof StartOnDemandAuditTaskResponseSchema>

export const StartThingRegistrationTaskResponseSchema = z
  .object({
    taskId: z
      .intersection(
        TaskIdSchema,
        z.any().meta({ description: 'The bulk thing provisioning task ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartThingRegistrationTaskResponse' })

export type StartThingRegistrationTaskResponse = z.infer<
  typeof StartThingRegistrationTaskResponseSchema
>

export const StopThingRegistrationTaskResponseSchema = z
  .object({})
  .meta({ ref: 'StopThingRegistrationTaskResponse' })

export type StopThingRegistrationTaskResponse = z.infer<
  typeof StopThingRegistrationTaskResponseSchema
>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const ActionTypeSchema = z
  .enum(['PUBLISH', 'SUBSCRIBE', 'RECEIVE', 'CONNECT'])
  .meta({ ref: 'ActionType' })

export type ActionType = z.infer<typeof ActionTypeSchema>

export const ResourceSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(2048)
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z.array(ResourceSchema).meta({ ref: 'Resources' })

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
  .meta({ ref: 'AuthInfo' })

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
  .meta({ ref: 'Allowed' })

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
  .meta({ ref: 'ImplicitDeny' })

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
  .meta({ ref: 'ExplicitDeny' })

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
  .meta({ ref: 'Denied' })

export type Denied = z.infer<typeof DeniedSchema>

export const AuthDecisionSchema = z
  .enum(['ALLOWED', 'EXPLICIT_DENY', 'IMPLICIT_DENY'])
  .meta({ ref: 'AuthDecision' })

export type AuthDecision = z.infer<typeof AuthDecisionSchema>

export const MissingContextValueSchema = z.string().meta({ ref: 'MissingContextValue' })

export type MissingContextValue = z.infer<typeof MissingContextValueSchema>

export const MissingContextValuesSchema = z
  .array(MissingContextValueSchema)
  .meta({ ref: 'MissingContextValues' })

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
  .meta({ ref: 'AuthResult' })

export type AuthResult = z.infer<typeof AuthResultSchema>

export const AuthResultsSchema = z.array(AuthResultSchema).meta({ ref: 'AuthResults' })

export type AuthResults = z.infer<typeof AuthResultsSchema>

export const TestAuthorizationResponseSchema = z
  .object({
    authResults: z
      .intersection(AuthResultsSchema, z.any().meta({ description: 'The authentication results.' }))
      .exactOptional(),
  })
  .meta({ ref: 'TestAuthorizationResponse' })

export type TestAuthorizationResponse = z.infer<typeof TestAuthorizationResponseSchema>

export const IsAuthenticatedSchema = z.boolean().meta({ ref: 'IsAuthenticated' })

export type IsAuthenticated = z.infer<typeof IsAuthenticatedSchema>

export const PrincipalIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'PrincipalId' })

export type PrincipalId = z.infer<typeof PrincipalIdSchema>

export const PolicyDocumentsSchema = z.array(PolicyDocumentSchema).meta({ ref: 'PolicyDocuments' })

export type PolicyDocuments = z.infer<typeof PolicyDocumentsSchema>

export const SecondsSchema = z.int().meta({ ref: 'Seconds' })

export type Seconds = z.infer<typeof SecondsSchema>

export const TestInvokeAuthorizerResponseSchema = z
  .object({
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
            description:
              'The number of seconds after which the temporary credentials are refreshed.',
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
  .meta({ ref: 'TestInvokeAuthorizerResponse' })

export type TestInvokeAuthorizerResponse = z.infer<typeof TestInvokeAuthorizerResponseSchema>

export const HttpHeaderValueSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(8192)
  .meta({ ref: 'HttpHeaderValue' })

export type HttpHeaderValue = z.infer<typeof HttpHeaderValueSchema>

export const HttpHeadersSchema = z
  .record(z.string(), HttpHeaderValueSchema)
  .meta({ ref: 'HttpHeaders' })

export type HttpHeaders = z.infer<typeof HttpHeadersSchema>

export const HttpQueryStringSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4096)
  .meta({ ref: 'HttpQueryString' })

export type HttpQueryString = z.infer<typeof HttpQueryStringSchema>

export const MqttUsernameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65535)
  .meta({ ref: 'MqttUsername' })

export type MqttUsername = z.infer<typeof MqttUsernameSchema>

export const MqttPasswordSchema = z.string().min(1).max(65535).meta({ ref: 'MqttPassword' })

export type MqttPassword = z.infer<typeof MqttPasswordSchema>

export const MqttClientIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(65535)
  .meta({ ref: 'MqttClientId' })

export type MqttClientId = z.infer<typeof MqttClientIdSchema>

export const ServerNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(253)
  .meta({ ref: 'ServerName' })

export type ServerName = z.infer<typeof ServerNameSchema>

export const InvalidResponseExceptionSchema = z.any().meta({ ref: 'InvalidResponseException' })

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
  .meta({ ref: 'TransferCertificateResponse' })

export type TransferCertificateResponse = z.infer<typeof TransferCertificateResponseSchema>

export const TransferConflictExceptionSchema = z.any().meta({ ref: 'TransferConflictException' })

export type TransferConflictException = z.infer<typeof TransferConflictExceptionSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAccountAuditConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateAccountAuditConfigurationResponse' })

export type UpdateAccountAuditConfigurationResponse = z.infer<
  typeof UpdateAccountAuditConfigurationResponseSchema
>

export const UpdateAuditSuppressionResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateAuditSuppressionResponse' })

export type UpdateAuditSuppressionResponse = z.infer<typeof UpdateAuditSuppressionResponseSchema>

export const UpdateAuthorizerResponseSchema = z
  .object({
    authorizerName: z
      .intersection(AuthorizerNameSchema, z.any().meta({ description: 'The authorizer name.' }))
      .exactOptional(),
    authorizerArn: z
      .intersection(AuthorizerArnSchema, z.any().meta({ description: 'The authorizer ARN.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAuthorizerResponse' })

export type UpdateAuthorizerResponse = z.infer<typeof UpdateAuthorizerResponseSchema>

export const UpdateBillingGroupResponseSchema = z
  .object({
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The latest version of the billing group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBillingGroupResponse' })

export type UpdateBillingGroupResponse = z.infer<typeof UpdateBillingGroupResponseSchema>

export const UpdateCustomMetricResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateCustomMetricResponse' })

export type UpdateCustomMetricResponse = z.infer<typeof UpdateCustomMetricResponseSchema>

export const UpdateDimensionResponseSchema = z
  .object({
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
      .intersection(
        DimensionTypeSchema,
        z.any().meta({ description: 'The type of the dimension.' }),
      )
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
  .meta({ ref: 'UpdateDimensionResponse' })

export type UpdateDimensionResponse = z.infer<typeof UpdateDimensionResponseSchema>

export const UpdateDomainConfigurationResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateDomainConfigurationResponse' })

export type UpdateDomainConfigurationResponse = z.infer<
  typeof UpdateDomainConfigurationResponseSchema
>

export const UpdateDynamicThingGroupResponseSchema = z
  .object({
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The dynamic thing group version.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDynamicThingGroupResponse' })

export type UpdateDynamicThingGroupResponse = z.infer<typeof UpdateDynamicThingGroupResponseSchema>

export const UpdateEventConfigurationsResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateEventConfigurationsResponse' })

export type UpdateEventConfigurationsResponse = z.infer<
  typeof UpdateEventConfigurationsResponseSchema
>

export const UpdateIndexingConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateIndexingConfigurationResponse' })

export type UpdateIndexingConfigurationResponse = z.infer<
  typeof UpdateIndexingConfigurationResponseSchema
>

export const UpdateMitigationActionResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateMitigationActionResponse' })

export type UpdateMitigationActionResponse = z.infer<typeof UpdateMitigationActionResponseSchema>

export const UpdateProvisioningTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateProvisioningTemplateResponse' })

export type UpdateProvisioningTemplateResponse = z.infer<
  typeof UpdateProvisioningTemplateResponseSchema
>

export const UpdateRoleAliasResponseSchema = z
  .object({
    roleAlias: z
      .intersection(RoleAliasSchema, z.any().meta({ description: 'The role alias.' }))
      .exactOptional(),
    roleAliasArn: z
      .intersection(RoleAliasArnSchema, z.any().meta({ description: 'The role alias ARN.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRoleAliasResponse' })

export type UpdateRoleAliasResponse = z.infer<typeof UpdateRoleAliasResponseSchema>

export const UpdateScheduledAuditResponseSchema = z
  .object({
    scheduledAuditArn: z
      .intersection(
        ScheduledAuditArnSchema,
        z.any().meta({ description: 'The ARN of the scheduled audit.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateScheduledAuditResponse' })

export type UpdateScheduledAuditResponse = z.infer<typeof UpdateScheduledAuditResponseSchema>

export const UpdateSecurityProfileResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateSecurityProfileResponse' })

export type UpdateSecurityProfileResponse = z.infer<typeof UpdateSecurityProfileResponseSchema>

export const UpdateStreamResponseSchema = z
  .object({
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
  .meta({ ref: 'UpdateStreamResponse' })

export type UpdateStreamResponse = z.infer<typeof UpdateStreamResponseSchema>

export const UpdateThingResponseSchema = z
  .object({})
  .meta({ description: 'The output from the UpdateThing operation.' })
  .meta({ ref: 'UpdateThingResponse' })

export type UpdateThingResponse = z.infer<typeof UpdateThingResponseSchema>

export const UpdateThingGroupResponseSchema = z
  .object({
    version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the updated thing group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateThingGroupResponse' })

export type UpdateThingGroupResponse = z.infer<typeof UpdateThingGroupResponseSchema>

export const UpdateThingGroupsForThingResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateThingGroupsForThingResponse' })

export type UpdateThingGroupsForThingResponse = z.infer<
  typeof UpdateThingGroupsForThingResponseSchema
>

export const UpdateTopicRuleDestinationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateTopicRuleDestinationResponse' })

export type UpdateTopicRuleDestinationResponse = z.infer<
  typeof UpdateTopicRuleDestinationResponseSchema
>

export const ValidSchema = z.boolean().meta({ ref: 'Valid' })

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
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = z
  .array(ValidationErrorSchema)
  .meta({ ref: 'ValidationErrors' })

export type ValidationErrors = z.infer<typeof ValidationErrorsSchema>

export const ValidateSecurityProfileBehaviorsResponseSchema = z
  .object({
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
  .meta({ ref: 'ValidateSecurityProfileBehaviorsResponse' })

export type ValidateSecurityProfileBehaviorsResponse = z.infer<
  typeof ValidateSecurityProfileBehaviorsResponseSchema
>

export const SetAsActiveSchema = z.boolean().meta({ ref: 'SetAsActive' })

export type SetAsActive = z.infer<typeof SetAsActiveSchema>

export const AcceptCertificateTransferRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AcceptCertificateTransfer operation.' })
  .meta({ ref: 'AcceptCertificateTransferRequest' })

export type AcceptCertificateTransferRequest = z.infer<
  typeof AcceptCertificateTransferRequestSchema
>

export const AddThingToBillingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'AddThingToBillingGroupRequest' })

export type AddThingToBillingGroupRequest = z.infer<typeof AddThingToBillingGroupRequestSchema>

export const OverrideDynamicGroupsSchema = z.boolean().meta({ ref: 'OverrideDynamicGroups' })

export type OverrideDynamicGroups = z.infer<typeof OverrideDynamicGroupsSchema>

export const AddThingToThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'AddThingToThingGroupRequest' })

export type AddThingToThingGroupRequest = z.infer<typeof AddThingToThingGroupRequestSchema>

export const AlertTargetTypeSchema = z
  .literal('SNS')
  .meta({ description: 'The type of alert target: one of "SNS".' })
  .meta({ ref: 'AlertTargetType' })

export type AlertTargetType = z.infer<typeof AlertTargetTypeSchema>

export const AllowAutoRegistrationSchema = z.boolean().meta({ ref: 'AllowAutoRegistration' })

export type AllowAutoRegistration = z.infer<typeof AllowAutoRegistrationSchema>

export const AscendingOrderSchema = z.boolean().meta({ ref: 'AscendingOrder' })

export type AscendingOrder = z.infer<typeof AscendingOrderSchema>

export const AssociateTargetsWithJobRequestSchema = z
  .object({
    targets: z.intersection(
      JobTargetsSchema,
      z
        .any()
        .meta({ description: 'A list of thing group ARNs that define the targets of the job.' }),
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
  .meta({ ref: 'AssociateTargetsWithJobRequest' })

export type AssociateTargetsWithJobRequest = z.infer<typeof AssociateTargetsWithJobRequestSchema>

export const AttachPolicyRequestSchema = z
  .object({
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
  .meta({ ref: 'AttachPolicyRequest' })

export type AttachPolicyRequest = z.infer<typeof AttachPolicyRequestSchema>

export const PrincipalSchema = z.string().meta({ ref: 'Principal' })

export type Principal = z.infer<typeof PrincipalSchema>

export const AttachPrincipalPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AttachPrincipalPolicy operation.' })
  .meta({ ref: 'AttachPrincipalPolicyRequest' })

export type AttachPrincipalPolicyRequest = z.infer<typeof AttachPrincipalPolicyRequestSchema>

export const AttachSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'AttachSecurityProfileRequest' })

export type AttachSecurityProfileRequest = z.infer<typeof AttachSecurityProfileRequestSchema>

export const AttachThingPrincipalRequestSchema = z
  .object({})
  .meta({ description: 'The input for the AttachThingPrincipal operation.' })
  .meta({ ref: 'AttachThingPrincipalRequest' })

export type AttachThingPrincipalRequest = z.infer<typeof AttachThingPrincipalRequestSchema>

export const AttributeKeySchema = z.string().meta({ ref: 'AttributeKey' })

export type AttributeKey = z.infer<typeof AttributeKeySchema>

export const AuditNotificationTypeSchema = z.literal('SNS').meta({ ref: 'AuditNotificationType' })

export type AuditNotificationType = z.infer<typeof AuditNotificationTypeSchema>

export const AuthInfosSchema = z.array(AuthInfoSchema).min(1).max(10).meta({ ref: 'AuthInfos' })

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
  .meta({ ref: 'AwsJobAbortConfig' })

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
  .meta({ ref: 'AwsJobTimeoutConfig' })

export type AwsJobTimeoutConfig = z.infer<typeof AwsJobTimeoutConfigSchema>

export const BehaviorCriteriaTypeSchema = z
  .enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])
  .meta({ ref: 'BehaviorCriteriaType' })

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
  .meta({ ref: 'BucketsAggregationType' })

export type BucketsAggregationType = z.infer<typeof BucketsAggregationTypeSchema>

export const CancelAuditMitigationActionsTaskRequestSchema = z
  .object({})
  .meta({ ref: 'CancelAuditMitigationActionsTaskRequest' })

export type CancelAuditMitigationActionsTaskRequest = z.infer<
  typeof CancelAuditMitigationActionsTaskRequestSchema
>

export const CancelAuditTaskRequestSchema = z.object({}).meta({ ref: 'CancelAuditTaskRequest' })

export type CancelAuditTaskRequest = z.infer<typeof CancelAuditTaskRequestSchema>

export const CancelCertificateTransferRequestSchema = z
  .object({})
  .meta({ description: 'The input for the CancelCertificateTransfer operation.' })
  .meta({ ref: 'CancelCertificateTransferRequest' })

export type CancelCertificateTransferRequest = z.infer<
  typeof CancelCertificateTransferRequestSchema
>

export const CancelDetectMitigationActionsTaskRequestSchema = z
  .object({})
  .meta({ ref: 'CancelDetectMitigationActionsTaskRequest' })

export type CancelDetectMitigationActionsTaskRequest = z.infer<
  typeof CancelDetectMitigationActionsTaskRequestSchema
>

export const ForceFlagSchema = z.boolean().meta({ ref: 'ForceFlag' })

export type ForceFlag = z.infer<typeof ForceFlagSchema>

export const ExpectedVersionSchema = z.int().meta({ ref: 'ExpectedVersion' })

export type ExpectedVersion = z.infer<typeof ExpectedVersionSchema>

export const CancelJobExecutionRequestSchema = z
  .object({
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
  .meta({ ref: 'CancelJobExecutionRequest' })

export type CancelJobExecutionRequest = z.infer<typeof CancelJobExecutionRequestSchema>

export const CancelJobRequestSchema = z
  .object({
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
  .meta({ ref: 'CancelJobRequest' })

export type CancelJobRequest = z.infer<typeof CancelJobRequestSchema>

export const CertificateSigningRequestSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(4096)
  .meta({ ref: 'CertificateSigningRequest' })

export type CertificateSigningRequest = z.infer<typeof CertificateSigningRequestSchema>

export const ClearDefaultAuthorizerRequestSchema = z
  .object({})
  .meta({ ref: 'ClearDefaultAuthorizerRequest' })

export type ClearDefaultAuthorizerRequest = z.infer<typeof ClearDefaultAuthorizerRequestSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const ConfirmationTokenSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ ref: 'ConfirmationToken' })

export type ConfirmationToken = z.infer<typeof ConfirmationTokenSchema>

export const ConfirmTopicRuleDestinationRequestSchema = z
  .object({})
  .meta({ ref: 'ConfirmTopicRuleDestinationRequest' })

export type ConfirmTopicRuleDestinationRequest = z.infer<
  typeof ConfirmTopicRuleDestinationRequestSchema
>

export const CreateAuditSuppressionRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateAuditSuppressionRequest' })

export type CreateAuditSuppressionRequest = z.infer<typeof CreateAuditSuppressionRequestSchema>

export const CreateAuthorizerRequestSchema = z
  .object({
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
            description:
              'The name of the token key used to extract the token from the HTTP headers.',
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
  .meta({ ref: 'CreateAuthorizerRequest' })

export type CreateAuthorizerRequest = z.infer<typeof CreateAuthorizerRequestSchema>

export const CreateBillingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateBillingGroupRequest' })

export type CreateBillingGroupRequest = z.infer<typeof CreateBillingGroupRequestSchema>

export const CreateCertificateFromCsrRequestSchema = z
  .object({
    certificateSigningRequest: z.intersection(
      CertificateSigningRequestSchema,
      z.any().meta({ description: 'The certificate signing request (CSR).' }),
    ),
  })
  .meta({ description: 'The input for the CreateCertificateFromCsr operation.' })
  .meta({ ref: 'CreateCertificateFromCsrRequest' })

export type CreateCertificateFromCsrRequest = z.infer<typeof CreateCertificateFromCsrRequestSchema>

export const CreateCustomMetricRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateCustomMetricRequest' })

export type CreateCustomMetricRequest = z.infer<typeof CreateCustomMetricRequestSchema>

export const CreateDimensionRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateDimensionRequest' })

export type CreateDimensionRequest = z.infer<typeof CreateDimensionRequestSchema>

export const ServerCertificateArnsSchema = z
  .array(AcmCertificateArnSchema)
  .min(0)
  .max(1)
  .meta({ ref: 'ServerCertificateArns' })

export type ServerCertificateArns = z.infer<typeof ServerCertificateArnsSchema>

export const CreateDomainConfigurationRequestSchema = z
  .object({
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
          .meta({
            description: 'An object that specifies the authorization service for a domain.',
          }),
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
  .meta({ ref: 'CreateDomainConfigurationRequest' })

export type CreateDomainConfigurationRequest = z.infer<
  typeof CreateDomainConfigurationRequestSchema
>

export const CreateDynamicThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateDynamicThingGroupRequest' })

export type CreateDynamicThingGroupRequest = z.infer<typeof CreateDynamicThingGroupRequestSchema>

export const CreateFleetMetricRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateFleetMetricRequest' })

export type CreateFleetMetricRequest = z.infer<typeof CreateFleetMetricRequestSchema>

export const CreateJobRequestSchema = z
  .object({
    targets: z.intersection(
      JobTargetsSchema,
      z
        .any()
        .meta({
          description: 'A list of things and thing groups to which the job should be sent.',
        }),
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
  .meta({ ref: 'CreateJobRequest' })

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = z
  .object({
    jobArn: z
      .intersection(
        JobArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the job to use as the basis for the job template.' }),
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
  .meta({ ref: 'CreateJobTemplateRequest' })

export type CreateJobTemplateRequest = z.infer<typeof CreateJobTemplateRequestSchema>

export const CreateKeysAndCertificateRequestSchema = z
  .object({})
  .meta({
    description:
      '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  })
  .meta({ ref: 'CreateKeysAndCertificateRequest' })

export type CreateKeysAndCertificateRequest = z.infer<typeof CreateKeysAndCertificateRequestSchema>

export const CreateMitigationActionRequestSchema = z
  .object({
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
      z
        .any()
        .meta({ description: 'Defines the type of action and the parameters for that action.' }),
    ),
    tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Metadata that can be used to manage the mitigation action.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateMitigationActionRequest' })

export type CreateMitigationActionRequest = z.infer<typeof CreateMitigationActionRequestSchema>

export const CreateOTAUpdateRequestSchema = z
  .object({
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
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          }),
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
  .meta({ ref: 'CreateOTAUpdateRequest' })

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
  .meta({ ref: 'CreatePolicyRequest' })

export type CreatePolicyRequest = z.infer<typeof CreatePolicyRequestSchema>

export const SetAsDefaultSchema = z.boolean().meta({ ref: 'SetAsDefault' })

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
  .meta({ ref: 'CreatePolicyVersionRequest' })

export type CreatePolicyVersionRequest = z.infer<typeof CreatePolicyVersionRequestSchema>

export const CreateProvisioningClaimRequestSchema = z
  .object({})
  .meta({ ref: 'CreateProvisioningClaimRequest' })

export type CreateProvisioningClaimRequest = z.infer<typeof CreateProvisioningClaimRequestSchema>

export const CreateProvisioningTemplateRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateProvisioningTemplateRequest' })

export type CreateProvisioningTemplateRequest = z.infer<
  typeof CreateProvisioningTemplateRequestSchema
>

export const CreateProvisioningTemplateVersionRequestSchema = z
  .object({
    templateBody: z.intersection(
      TemplateBodySchema,
      z.any().meta({ description: 'The JSON formatted contents of the provisioning template.' }),
    ),
  })
  .meta({ ref: 'CreateProvisioningTemplateVersionRequest' })

export type CreateProvisioningTemplateVersionRequest = z.infer<
  typeof CreateProvisioningTemplateVersionRequestSchema
>

export const CreateRoleAliasRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateRoleAliasRequest' })

export type CreateRoleAliasRequest = z.infer<typeof CreateRoleAliasRequestSchema>

export const CreateScheduledAuditRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateScheduledAuditRequest' })

export type CreateScheduledAuditRequest = z.infer<typeof CreateScheduledAuditRequestSchema>

export const CreateSecurityProfileRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateSecurityProfileRequest' })

export type CreateSecurityProfileRequest = z.infer<typeof CreateSecurityProfileRequestSchema>

export const CreateStreamRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateStreamRequest' })

export type CreateStreamRequest = z.infer<typeof CreateStreamRequestSchema>

export const CreateThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateThingGroupRequest' })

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
  .meta({ ref: 'CreateThingRequest' })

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
  .meta({ ref: 'CreateThingTypeRequest' })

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
  .meta({ ref: 'TopicRuleDestinationConfiguration' })

export type TopicRuleDestinationConfiguration = z.infer<
  typeof TopicRuleDestinationConfigurationSchema
>

export const CreateTopicRuleDestinationRequestSchema = z
  .object({
    destinationConfiguration: z.intersection(
      TopicRuleDestinationConfigurationSchema,
      z.any().meta({ description: 'The topic rule destination configuration.' }),
    ),
  })
  .meta({ ref: 'CreateTopicRuleDestinationRequest' })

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
  .meta({ ref: 'TopicRulePayload' })

export type TopicRulePayload = z.infer<typeof TopicRulePayloadSchema>

export const CreateTopicRuleRequestSchema = z
  .object({
    topicRulePayload: z.intersection(
      TopicRulePayloadSchema,
      z.any().meta({ description: 'The rule payload.' }),
    ),
  })
  .meta({ description: 'The input for the CreateTopicRule operation.' })
  .meta({ ref: 'CreateTopicRuleRequest' })

export type CreateTopicRuleRequest = z.infer<typeof CreateTopicRuleRequestSchema>

export const DeleteScheduledAuditsSchema = z.boolean().meta({ ref: 'DeleteScheduledAudits' })

export type DeleteScheduledAudits = z.infer<typeof DeleteScheduledAuditsSchema>

export const DeleteAccountAuditConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteAccountAuditConfigurationRequest' })

export type DeleteAccountAuditConfigurationRequest = z.infer<
  typeof DeleteAccountAuditConfigurationRequestSchema
>

export const DeleteAdditionalMetricsToRetainSchema = z
  .boolean()
  .meta({ ref: 'DeleteAdditionalMetricsToRetain' })

export type DeleteAdditionalMetricsToRetain = z.infer<typeof DeleteAdditionalMetricsToRetainSchema>

export const DeleteAlertTargetsSchema = z.boolean().meta({ ref: 'DeleteAlertTargets' })

export type DeleteAlertTargets = z.infer<typeof DeleteAlertTargetsSchema>

export const DeleteAuditSuppressionRequestSchema = z
  .object({ checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema })
  .meta({ ref: 'DeleteAuditSuppressionRequest' })

export type DeleteAuditSuppressionRequest = z.infer<typeof DeleteAuditSuppressionRequestSchema>

export const DeleteAuthorizerRequestSchema = z.object({}).meta({ ref: 'DeleteAuthorizerRequest' })

export type DeleteAuthorizerRequest = z.infer<typeof DeleteAuthorizerRequestSchema>

export const DeleteBehaviorsSchema = z.boolean().meta({ ref: 'DeleteBehaviors' })

export type DeleteBehaviors = z.infer<typeof DeleteBehaviorsSchema>

export const OptionalVersionSchema = z.int().meta({ ref: 'OptionalVersion' })

export type OptionalVersion = z.infer<typeof OptionalVersionSchema>

export const DeleteBillingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteBillingGroupRequest' })

export type DeleteBillingGroupRequest = z.infer<typeof DeleteBillingGroupRequestSchema>

export const DeleteCACertificateRequestSchema = z
  .object({})
  .meta({ description: 'Input for the DeleteCACertificate operation.' })
  .meta({ ref: 'DeleteCACertificateRequest' })

export type DeleteCACertificateRequest = z.infer<typeof DeleteCACertificateRequestSchema>

export const ForceDeleteSchema = z.boolean().meta({ ref: 'ForceDelete' })

export type ForceDelete = z.infer<typeof ForceDeleteSchema>

export const DeleteCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteCertificate operation.' })
  .meta({ ref: 'DeleteCertificateRequest' })

export type DeleteCertificateRequest = z.infer<typeof DeleteCertificateRequestSchema>

export const DeleteCustomMetricRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteCustomMetricRequest' })

export type DeleteCustomMetricRequest = z.infer<typeof DeleteCustomMetricRequestSchema>

export const DeleteDimensionRequestSchema = z.object({}).meta({ ref: 'DeleteDimensionRequest' })

export type DeleteDimensionRequest = z.infer<typeof DeleteDimensionRequestSchema>

export const DeleteDomainConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDomainConfigurationRequest' })

export type DeleteDomainConfigurationRequest = z.infer<
  typeof DeleteDomainConfigurationRequestSchema
>

export const DeleteDynamicThingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteDynamicThingGroupRequest' })

export type DeleteDynamicThingGroupRequest = z.infer<typeof DeleteDynamicThingGroupRequestSchema>

export const DeleteFleetMetricRequestSchema = z.object({}).meta({ ref: 'DeleteFleetMetricRequest' })

export type DeleteFleetMetricRequest = z.infer<typeof DeleteFleetMetricRequestSchema>

export const DeleteJobExecutionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteJobExecutionRequest' })

export type DeleteJobExecutionRequest = z.infer<typeof DeleteJobExecutionRequestSchema>

export const DeleteJobRequestSchema = z.object({}).meta({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteJobTemplateRequestSchema = z.object({}).meta({ ref: 'DeleteJobTemplateRequest' })

export type DeleteJobTemplateRequest = z.infer<typeof DeleteJobTemplateRequestSchema>

export const DeleteMitigationActionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteMitigationActionRequest' })

export type DeleteMitigationActionRequest = z.infer<typeof DeleteMitigationActionRequestSchema>

export const DeleteStreamSchema = z.boolean().meta({ ref: 'DeleteStream' })

export type DeleteStream = z.infer<typeof DeleteStreamSchema>

export const ForceDeleteAWSJobSchema = z.boolean().meta({ ref: 'ForceDeleteAWSJob' })

export type ForceDeleteAWSJob = z.infer<typeof ForceDeleteAWSJobSchema>

export const DeleteOTAUpdateRequestSchema = z.object({}).meta({ ref: 'DeleteOTAUpdateRequest' })

export type DeleteOTAUpdateRequest = z.infer<typeof DeleteOTAUpdateRequestSchema>

export const DeletePolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeletePolicy operation.' })
  .meta({ ref: 'DeletePolicyRequest' })

export type DeletePolicyRequest = z.infer<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeletePolicyVersion operation.' })
  .meta({ ref: 'DeletePolicyVersionRequest' })

export type DeletePolicyVersionRequest = z.infer<typeof DeletePolicyVersionRequestSchema>

export const DeleteProvisioningTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisioningTemplateRequest' })

export type DeleteProvisioningTemplateRequest = z.infer<
  typeof DeleteProvisioningTemplateRequestSchema
>

export const DeleteProvisioningTemplateVersionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteProvisioningTemplateVersionRequest' })

export type DeleteProvisioningTemplateVersionRequest = z.infer<
  typeof DeleteProvisioningTemplateVersionRequestSchema
>

export const DeleteRegistrationCodeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteRegistrationCode operation.' })
  .meta({ ref: 'DeleteRegistrationCodeRequest' })

export type DeleteRegistrationCodeRequest = z.infer<typeof DeleteRegistrationCodeRequestSchema>

export const DeleteRoleAliasRequestSchema = z.object({}).meta({ ref: 'DeleteRoleAliasRequest' })

export type DeleteRoleAliasRequest = z.infer<typeof DeleteRoleAliasRequestSchema>

export const DeleteScheduledAuditRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteScheduledAuditRequest' })

export type DeleteScheduledAuditRequest = z.infer<typeof DeleteScheduledAuditRequestSchema>

export const DeleteSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteSecurityProfileRequest' })

export type DeleteSecurityProfileRequest = z.infer<typeof DeleteSecurityProfileRequestSchema>

export const DeleteStreamRequestSchema = z.object({}).meta({ ref: 'DeleteStreamRequest' })

export type DeleteStreamRequest = z.infer<typeof DeleteStreamRequestSchema>

export const DeleteThingGroupRequestSchema = z.object({}).meta({ ref: 'DeleteThingGroupRequest' })

export type DeleteThingGroupRequest = z.infer<typeof DeleteThingGroupRequestSchema>

export const DeleteThingRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThing operation.' })
  .meta({ ref: 'DeleteThingRequest' })

export type DeleteThingRequest = z.infer<typeof DeleteThingRequestSchema>

export const DeleteThingTypeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteThingType operation.' })
  .meta({ ref: 'DeleteThingTypeRequest' })

export type DeleteThingTypeRequest = z.infer<typeof DeleteThingTypeRequestSchema>

export const DeleteTopicRuleDestinationRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteTopicRuleDestinationRequest' })

export type DeleteTopicRuleDestinationRequest = z.infer<
  typeof DeleteTopicRuleDestinationRequestSchema
>

export const DeleteTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DeleteTopicRule operation.' })
  .meta({ ref: 'DeleteTopicRuleRequest' })

export type DeleteTopicRuleRequest = z.infer<typeof DeleteTopicRuleRequestSchema>

export const DeleteV2LoggingLevelRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteV2LoggingLevelRequest' })

export type DeleteV2LoggingLevelRequest = z.infer<typeof DeleteV2LoggingLevelRequestSchema>

export const UndoDeprecateSchema = z.boolean().meta({ ref: 'UndoDeprecate' })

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
  .meta({ ref: 'DeprecateThingTypeRequest' })

export type DeprecateThingTypeRequest = z.infer<typeof DeprecateThingTypeRequestSchema>

export const DescribeAccountAuditConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAccountAuditConfigurationRequest' })

export type DescribeAccountAuditConfigurationRequest = z.infer<
  typeof DescribeAccountAuditConfigurationRequestSchema
>

export const DescribeAuditFindingRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAuditFindingRequest' })

export type DescribeAuditFindingRequest = z.infer<typeof DescribeAuditFindingRequestSchema>

export const DescribeAuditMitigationActionsTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAuditMitigationActionsTaskRequest' })

export type DescribeAuditMitigationActionsTaskRequest = z.infer<
  typeof DescribeAuditMitigationActionsTaskRequestSchema
>

export const DescribeAuditSuppressionRequestSchema = z
  .object({ checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema })
  .meta({ ref: 'DescribeAuditSuppressionRequest' })

export type DescribeAuditSuppressionRequest = z.infer<typeof DescribeAuditSuppressionRequestSchema>

export const DescribeAuditTaskRequestSchema = z.object({}).meta({ ref: 'DescribeAuditTaskRequest' })

export type DescribeAuditTaskRequest = z.infer<typeof DescribeAuditTaskRequestSchema>

export const DescribeAuthorizerRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeAuthorizerRequest' })

export type DescribeAuthorizerRequest = z.infer<typeof DescribeAuthorizerRequestSchema>

export const DescribeBillingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeBillingGroupRequest' })

export type DescribeBillingGroupRequest = z.infer<typeof DescribeBillingGroupRequestSchema>

export const DescribeCACertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeCACertificate operation.' })
  .meta({ ref: 'DescribeCACertificateRequest' })

export type DescribeCACertificateRequest = z.infer<typeof DescribeCACertificateRequestSchema>

export const DescribeCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeCertificate operation.' })
  .meta({ ref: 'DescribeCertificateRequest' })

export type DescribeCertificateRequest = z.infer<typeof DescribeCertificateRequestSchema>

export const DescribeCustomMetricRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeCustomMetricRequest' })

export type DescribeCustomMetricRequest = z.infer<typeof DescribeCustomMetricRequestSchema>

export const DescribeDefaultAuthorizerRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDefaultAuthorizerRequest' })

export type DescribeDefaultAuthorizerRequest = z.infer<
  typeof DescribeDefaultAuthorizerRequestSchema
>

export const DescribeDetectMitigationActionsTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDetectMitigationActionsTaskRequest' })

export type DescribeDetectMitigationActionsTaskRequest = z.infer<
  typeof DescribeDetectMitigationActionsTaskRequestSchema
>

export const DescribeDimensionRequestSchema = z.object({}).meta({ ref: 'DescribeDimensionRequest' })

export type DescribeDimensionRequest = z.infer<typeof DescribeDimensionRequestSchema>

export const DescribeDomainConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeDomainConfigurationRequest' })

export type DescribeDomainConfigurationRequest = z.infer<
  typeof DescribeDomainConfigurationRequestSchema
>

export const EndpointTypeSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(128)
  .meta({ ref: 'EndpointType' })

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const DescribeEndpointRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeEndpoint operation.' })
  .meta({ ref: 'DescribeEndpointRequest' })

export type DescribeEndpointRequest = z.infer<typeof DescribeEndpointRequestSchema>

export const DescribeEventConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeEventConfigurationsRequest' })

export type DescribeEventConfigurationsRequest = z.infer<
  typeof DescribeEventConfigurationsRequestSchema
>

export const DescribeFleetMetricRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeFleetMetricRequest' })

export type DescribeFleetMetricRequest = z.infer<typeof DescribeFleetMetricRequestSchema>

export const DescribeIndexRequestSchema = z.object({}).meta({ ref: 'DescribeIndexRequest' })

export type DescribeIndexRequest = z.infer<typeof DescribeIndexRequestSchema>

export const DescribeJobExecutionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeJobExecutionRequest' })

export type DescribeJobExecutionRequest = z.infer<typeof DescribeJobExecutionRequestSchema>

export const DescribeJobRequestSchema = z.object({}).meta({ ref: 'DescribeJobRequest' })

export type DescribeJobRequest = z.infer<typeof DescribeJobRequestSchema>

export const DescribeJobTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeJobTemplateRequest' })

export type DescribeJobTemplateRequest = z.infer<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedJobTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeManagedJobTemplateRequest' })

export type DescribeManagedJobTemplateRequest = z.infer<
  typeof DescribeManagedJobTemplateRequestSchema
>

export const DescribeMitigationActionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeMitigationActionRequest' })

export type DescribeMitigationActionRequest = z.infer<typeof DescribeMitigationActionRequestSchema>

export const DescribeProvisioningTemplateRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeProvisioningTemplateRequest' })

export type DescribeProvisioningTemplateRequest = z.infer<
  typeof DescribeProvisioningTemplateRequestSchema
>

export const DescribeProvisioningTemplateVersionRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeProvisioningTemplateVersionRequest' })

export type DescribeProvisioningTemplateVersionRequest = z.infer<
  typeof DescribeProvisioningTemplateVersionRequestSchema
>

export const DescribeRoleAliasRequestSchema = z.object({}).meta({ ref: 'DescribeRoleAliasRequest' })

export type DescribeRoleAliasRequest = z.infer<typeof DescribeRoleAliasRequestSchema>

export const DescribeScheduledAuditRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeScheduledAuditRequest' })

export type DescribeScheduledAuditRequest = z.infer<typeof DescribeScheduledAuditRequestSchema>

export const DescribeSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeSecurityProfileRequest' })

export type DescribeSecurityProfileRequest = z.infer<typeof DescribeSecurityProfileRequestSchema>

export const DescribeStreamRequestSchema = z.object({}).meta({ ref: 'DescribeStreamRequest' })

export type DescribeStreamRequest = z.infer<typeof DescribeStreamRequestSchema>

export const DescribeThingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeThingGroupRequest' })

export type DescribeThingGroupRequest = z.infer<typeof DescribeThingGroupRequestSchema>

export const DescribeThingRegistrationTaskRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeThingRegistrationTaskRequest' })

export type DescribeThingRegistrationTaskRequest = z.infer<
  typeof DescribeThingRegistrationTaskRequestSchema
>

export const DescribeThingRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeThing operation.' })
  .meta({ ref: 'DescribeThingRequest' })

export type DescribeThingRequest = z.infer<typeof DescribeThingRequestSchema>

export const DescribeThingTypeRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DescribeThingType operation.' })
  .meta({ ref: 'DescribeThingTypeRequest' })

export type DescribeThingTypeRequest = z.infer<typeof DescribeThingTypeRequestSchema>

export const DetachPolicyRequestSchema = z
  .object({
    target: z.intersection(
      PolicyTargetSchema,
      z.any().meta({ description: 'The target from which the policy will be detached.' }),
    ),
  })
  .meta({ ref: 'DetachPolicyRequest' })

export type DetachPolicyRequest = z.infer<typeof DetachPolicyRequestSchema>

export const DetachPrincipalPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DetachPrincipalPolicy operation.' })
  .meta({ ref: 'DetachPrincipalPolicyRequest' })

export type DetachPrincipalPolicyRequest = z.infer<typeof DetachPrincipalPolicyRequestSchema>

export const DetachSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'DetachSecurityProfileRequest' })

export type DetachSecurityProfileRequest = z.infer<typeof DetachSecurityProfileRequestSchema>

export const DetachThingPrincipalRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DetachThingPrincipal operation.' })
  .meta({ ref: 'DetachThingPrincipalRequest' })

export type DetachThingPrincipalRequest = z.infer<typeof DetachThingPrincipalRequestSchema>

export const DetailsKeySchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'DetailsKey' })

export type DetailsKey = z.infer<typeof DetailsKeySchema>

export const DetectMitigationActionsToExecuteListSchema = z
  .array(MitigationActionNameSchema)
  .min(1)
  .max(5)
  .meta({ ref: 'DetectMitigationActionsToExecuteList' })

export type DetectMitigationActionsToExecuteList = z.infer<
  typeof DetectMitigationActionsToExecuteListSchema
>

export const DisableTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the DisableTopicRuleRequest operation.' })
  .meta({ ref: 'DisableTopicRuleRequest' })

export type DisableTopicRuleRequest = z.infer<typeof DisableTopicRuleRequestSchema>

export const EnableTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the EnableTopicRuleRequest operation.' })
  .meta({ ref: 'EnableTopicRuleRequest' })

export type EnableTopicRuleRequest = z.infer<typeof EnableTopicRuleRequestSchema>

export const EventTypeSchema = z
  .enum([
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
  .meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const TinyMaxResultsSchema = z.int().min(1).max(10).meta({ ref: 'TinyMaxResults' })

export type TinyMaxResults = z.infer<typeof TinyMaxResultsSchema>

export const GetBehaviorModelTrainingSummariesRequestSchema = z
  .object({})
  .meta({ ref: 'GetBehaviorModelTrainingSummariesRequest' })

export type GetBehaviorModelTrainingSummariesRequest = z.infer<
  typeof GetBehaviorModelTrainingSummariesRequestSchema
>

export const GetBucketsAggregationRequestSchema = z
  .object({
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
  .meta({ ref: 'GetBucketsAggregationRequest' })

export type GetBucketsAggregationRequest = z.infer<typeof GetBucketsAggregationRequestSchema>

export const GetCardinalityRequestSchema = z
  .object({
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
      .intersection(
        AggregationFieldSchema,
        z.any().meta({ description: 'The field to aggregate.' }),
      )
      .exactOptional(),
    queryVersion: z
      .intersection(QueryVersionSchema, z.any().meta({ description: 'The query version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetCardinalityRequest' })

export type GetCardinalityRequest = z.infer<typeof GetCardinalityRequestSchema>

export const GetEffectivePoliciesRequestSchema = z
  .object({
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
  .meta({ ref: 'GetEffectivePoliciesRequest' })

export type GetEffectivePoliciesRequest = z.infer<typeof GetEffectivePoliciesRequestSchema>

export const GetIndexingConfigurationRequestSchema = z
  .object({})
  .meta({ ref: 'GetIndexingConfigurationRequest' })

export type GetIndexingConfigurationRequest = z.infer<typeof GetIndexingConfigurationRequestSchema>

export const GetJobDocumentRequestSchema = z.object({}).meta({ ref: 'GetJobDocumentRequest' })

export type GetJobDocumentRequest = z.infer<typeof GetJobDocumentRequestSchema>

export const GetLoggingOptionsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetLoggingOptions operation.' })
  .meta({ ref: 'GetLoggingOptionsRequest' })

export type GetLoggingOptionsRequest = z.infer<typeof GetLoggingOptionsRequestSchema>

export const GetOTAUpdateRequestSchema = z.object({}).meta({ ref: 'GetOTAUpdateRequest' })

export type GetOTAUpdateRequest = z.infer<typeof GetOTAUpdateRequestSchema>

export const PercentListSchema = z.array(PercentSchema).meta({ ref: 'PercentList' })

export type PercentList = z.infer<typeof PercentListSchema>

export const GetPercentilesRequestSchema = z
  .object({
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
      .intersection(
        AggregationFieldSchema,
        z.any().meta({ description: 'The field to aggregate.' }),
      )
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
  .meta({ ref: 'GetPercentilesRequest' })

export type GetPercentilesRequest = z.infer<typeof GetPercentilesRequestSchema>

export const GetPolicyRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetPolicy operation.' })
  .meta({ ref: 'GetPolicyRequest' })

export type GetPolicyRequest = z.infer<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetPolicyVersion operation.' })
  .meta({ ref: 'GetPolicyVersionRequest' })

export type GetPolicyVersionRequest = z.infer<typeof GetPolicyVersionRequestSchema>

export const GetRegistrationCodeRequestSchema = z
  .object({})
  .meta({ description: 'The input to the GetRegistrationCode operation.' })
  .meta({ ref: 'GetRegistrationCodeRequest' })

export type GetRegistrationCodeRequest = z.infer<typeof GetRegistrationCodeRequestSchema>

export const GetStatisticsRequestSchema = z
  .object({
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
  .meta({ ref: 'GetStatisticsRequest' })

export type GetStatisticsRequest = z.infer<typeof GetStatisticsRequestSchema>

export const GetTopicRuleDestinationRequestSchema = z
  .object({})
  .meta({ ref: 'GetTopicRuleDestinationRequest' })

export type GetTopicRuleDestinationRequest = z.infer<typeof GetTopicRuleDestinationRequestSchema>

export const GetTopicRuleRequestSchema = z
  .object({})
  .meta({ description: 'The input for the GetTopicRule operation.' })
  .meta({ ref: 'GetTopicRuleRequest' })

export type GetTopicRuleRequest = z.infer<typeof GetTopicRuleRequestSchema>

export const GetV2LoggingOptionsRequestSchema = z
  .object({})
  .meta({ ref: 'GetV2LoggingOptionsRequest' })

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
  .meta({ ref: 'HttpContext' })

export type HttpContext = z.infer<typeof HttpContextSchema>

export const HttpHeaderNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(8192)
  .meta({ ref: 'HttpHeaderName' })

export type HttpHeaderName = z.infer<typeof HttpHeaderNameSchema>

export const KeyNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'KeyName' })

export type KeyName = z.infer<typeof KeyNameSchema>

export const LaserMaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'LaserMaxResults' })

export type LaserMaxResults = z.infer<typeof LaserMaxResultsSchema>

export const ListSuppressedAlertsSchema = z.boolean().meta({ ref: 'ListSuppressedAlerts' })

export type ListSuppressedAlerts = z.infer<typeof ListSuppressedAlertsSchema>

export const MaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListActiveViolationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListActiveViolationsRequest' })

export type ListActiveViolationsRequest = z.infer<typeof ListActiveViolationsRequestSchema>

export const RecursiveSchema = z.boolean().meta({ ref: 'Recursive' })

export type Recursive = z.infer<typeof RecursiveSchema>

export const PageSizeSchema = z.int().min(1).max(250).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const ListAttachedPoliciesRequestSchema = z
  .object({})
  .meta({ ref: 'ListAttachedPoliciesRequest' })

export type ListAttachedPoliciesRequest = z.infer<typeof ListAttachedPoliciesRequestSchema>

export const ListSuppressedFindingsSchema = z.boolean().meta({ ref: 'ListSuppressedFindings' })

export type ListSuppressedFindings = z.infer<typeof ListSuppressedFindingsSchema>

export const ListAuditFindingsRequestSchema = z
  .object({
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
  .meta({ ref: 'ListAuditFindingsRequest' })

export type ListAuditFindingsRequest = z.infer<typeof ListAuditFindingsRequestSchema>

export const ListAuditMitigationActionsExecutionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListAuditMitigationActionsExecutionsRequest' })

export type ListAuditMitigationActionsExecutionsRequest = z.infer<
  typeof ListAuditMitigationActionsExecutionsRequestSchema
>

export const ListAuditMitigationActionsTasksRequestSchema = z
  .object({})
  .meta({ ref: 'ListAuditMitigationActionsTasksRequest' })

export type ListAuditMitigationActionsTasksRequest = z.infer<
  typeof ListAuditMitigationActionsTasksRequestSchema
>

export const ListAuditSuppressionsRequestSchema = z
  .object({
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
            description:
              ' The maximum number of results to return at one time. The default is 25. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAuditSuppressionsRequest' })

export type ListAuditSuppressionsRequest = z.infer<typeof ListAuditSuppressionsRequestSchema>

export const ListAuditTasksRequestSchema = z.object({}).meta({ ref: 'ListAuditTasksRequest' })

export type ListAuditTasksRequest = z.infer<typeof ListAuditTasksRequestSchema>

export const ListAuthorizersRequestSchema = z.object({}).meta({ ref: 'ListAuthorizersRequest' })

export type ListAuthorizersRequest = z.infer<typeof ListAuthorizersRequestSchema>

export const RegistryMaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'RegistryMaxResults' })

export type RegistryMaxResults = z.infer<typeof RegistryMaxResultsSchema>

export const ListBillingGroupsRequestSchema = z.object({}).meta({ ref: 'ListBillingGroupsRequest' })

export type ListBillingGroupsRequest = z.infer<typeof ListBillingGroupsRequestSchema>

export const ListCACertificatesRequestSchema = z
  .object({})
  .meta({ description: 'Input for the ListCACertificates operation.' })
  .meta({ ref: 'ListCACertificatesRequest' })

export type ListCACertificatesRequest = z.infer<typeof ListCACertificatesRequestSchema>

export const ListCertificatesByCARequestSchema = z
  .object({})
  .meta({ description: 'The input to the ListCertificatesByCA operation.' })
  .meta({ ref: 'ListCertificatesByCARequest' })

export type ListCertificatesByCARequest = z.infer<typeof ListCertificatesByCARequestSchema>

export const ListCertificatesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListCertificates operation.' })
  .meta({ ref: 'ListCertificatesRequest' })

export type ListCertificatesRequest = z.infer<typeof ListCertificatesRequestSchema>

export const ListCustomMetricsRequestSchema = z.object({}).meta({ ref: 'ListCustomMetricsRequest' })

export type ListCustomMetricsRequest = z.infer<typeof ListCustomMetricsRequestSchema>

export const ListDetectMitigationActionsExecutionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDetectMitigationActionsExecutionsRequest' })

export type ListDetectMitigationActionsExecutionsRequest = z.infer<
  typeof ListDetectMitigationActionsExecutionsRequestSchema
>

export const ListDetectMitigationActionsTasksRequestSchema = z
  .object({})
  .meta({ ref: 'ListDetectMitigationActionsTasksRequest' })

export type ListDetectMitigationActionsTasksRequest = z.infer<
  typeof ListDetectMitigationActionsTasksRequestSchema
>

export const ListDimensionsRequestSchema = z.object({}).meta({ ref: 'ListDimensionsRequest' })

export type ListDimensionsRequest = z.infer<typeof ListDimensionsRequestSchema>

export const ListDomainConfigurationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListDomainConfigurationsRequest' })

export type ListDomainConfigurationsRequest = z.infer<typeof ListDomainConfigurationsRequestSchema>

export const ListFleetMetricsRequestSchema = z.object({}).meta({ ref: 'ListFleetMetricsRequest' })

export type ListFleetMetricsRequest = z.infer<typeof ListFleetMetricsRequestSchema>

export const QueryMaxResultsSchema = z.int().min(1).max(500).meta({ ref: 'QueryMaxResults' })

export type QueryMaxResults = z.infer<typeof QueryMaxResultsSchema>

export const ListIndicesRequestSchema = z.object({}).meta({ ref: 'ListIndicesRequest' })

export type ListIndicesRequest = z.infer<typeof ListIndicesRequestSchema>

export const ListJobExecutionsForJobRequestSchema = z
  .object({})
  .meta({ ref: 'ListJobExecutionsForJobRequest' })

export type ListJobExecutionsForJobRequest = z.infer<typeof ListJobExecutionsForJobRequestSchema>

export const ListJobExecutionsForThingRequestSchema = z
  .object({})
  .meta({ ref: 'ListJobExecutionsForThingRequest' })

export type ListJobExecutionsForThingRequest = z.infer<
  typeof ListJobExecutionsForThingRequestSchema
>

export const ListJobTemplatesRequestSchema = z.object({}).meta({ ref: 'ListJobTemplatesRequest' })

export type ListJobTemplatesRequest = z.infer<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = z.object({}).meta({ ref: 'ListJobsRequest' })

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const ListManagedJobTemplatesRequestSchema = z
  .object({})
  .meta({ ref: 'ListManagedJobTemplatesRequest' })

export type ListManagedJobTemplatesRequest = z.infer<typeof ListManagedJobTemplatesRequestSchema>

export const ListMetricValuesRequestSchema = z.object({}).meta({ ref: 'ListMetricValuesRequest' })

export type ListMetricValuesRequest = z.infer<typeof ListMetricValuesRequestSchema>

export const ListMitigationActionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListMitigationActionsRequest' })

export type ListMitigationActionsRequest = z.infer<typeof ListMitigationActionsRequestSchema>

export const ListOTAUpdatesRequestSchema = z.object({}).meta({ ref: 'ListOTAUpdatesRequest' })

export type ListOTAUpdatesRequest = z.infer<typeof ListOTAUpdatesRequestSchema>

export const ListOutgoingCertificatesRequestSchema = z
  .object({})
  .meta({ description: 'The input to the ListOutgoingCertificates operation.' })
  .meta({ ref: 'ListOutgoingCertificatesRequest' })

export type ListOutgoingCertificatesRequest = z.infer<typeof ListOutgoingCertificatesRequestSchema>

export const ListPoliciesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicies operation.' })
  .meta({ ref: 'ListPoliciesRequest' })

export type ListPoliciesRequest = z.infer<typeof ListPoliciesRequestSchema>

export const ListPolicyPrincipalsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicyPrincipals operation.' })
  .meta({ ref: 'ListPolicyPrincipalsRequest' })

export type ListPolicyPrincipalsRequest = z.infer<typeof ListPolicyPrincipalsRequestSchema>

export const ListPolicyVersionsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPolicyVersions operation.' })
  .meta({ ref: 'ListPolicyVersionsRequest' })

export type ListPolicyVersionsRequest = z.infer<typeof ListPolicyVersionsRequestSchema>

export const ListPrincipalPoliciesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPrincipalPolicies operation.' })
  .meta({ ref: 'ListPrincipalPoliciesRequest' })

export type ListPrincipalPoliciesRequest = z.infer<typeof ListPrincipalPoliciesRequestSchema>

export const ListPrincipalThingsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListPrincipalThings operation.' })
  .meta({ ref: 'ListPrincipalThingsRequest' })

export type ListPrincipalThingsRequest = z.infer<typeof ListPrincipalThingsRequestSchema>

export const ListProvisioningTemplateVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListProvisioningTemplateVersionsRequest' })

export type ListProvisioningTemplateVersionsRequest = z.infer<
  typeof ListProvisioningTemplateVersionsRequestSchema
>

export const ListProvisioningTemplatesRequestSchema = z
  .object({})
  .meta({ ref: 'ListProvisioningTemplatesRequest' })

export type ListProvisioningTemplatesRequest = z.infer<
  typeof ListProvisioningTemplatesRequestSchema
>

export const ListRelatedResourcesForAuditFindingRequestSchema = z
  .object({})
  .meta({ ref: 'ListRelatedResourcesForAuditFindingRequest' })

export type ListRelatedResourcesForAuditFindingRequest = z.infer<
  typeof ListRelatedResourcesForAuditFindingRequestSchema
>

export const ListRoleAliasesRequestSchema = z.object({}).meta({ ref: 'ListRoleAliasesRequest' })

export type ListRoleAliasesRequest = z.infer<typeof ListRoleAliasesRequestSchema>

export const ListScheduledAuditsRequestSchema = z
  .object({})
  .meta({ ref: 'ListScheduledAuditsRequest' })

export type ListScheduledAuditsRequest = z.infer<typeof ListScheduledAuditsRequestSchema>

export const ListSecurityProfilesForTargetRequestSchema = z
  .object({})
  .meta({ ref: 'ListSecurityProfilesForTargetRequest' })

export type ListSecurityProfilesForTargetRequest = z.infer<
  typeof ListSecurityProfilesForTargetRequestSchema
>

export const ListSecurityProfilesRequestSchema = z
  .object({})
  .meta({ ref: 'ListSecurityProfilesRequest' })

export type ListSecurityProfilesRequest = z.infer<typeof ListSecurityProfilesRequestSchema>

export const ListStreamsRequestSchema = z.object({}).meta({ ref: 'ListStreamsRequest' })

export type ListStreamsRequest = z.infer<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTargetsForPolicyRequestSchema = z
  .object({})
  .meta({ ref: 'ListTargetsForPolicyRequest' })

export type ListTargetsForPolicyRequest = z.infer<typeof ListTargetsForPolicyRequestSchema>

export const ListTargetsForSecurityProfileRequestSchema = z
  .object({})
  .meta({ ref: 'ListTargetsForSecurityProfileRequest' })

export type ListTargetsForSecurityProfileRequest = z.infer<
  typeof ListTargetsForSecurityProfileRequestSchema
>

export const ListThingGroupsForThingRequestSchema = z
  .object({})
  .meta({ ref: 'ListThingGroupsForThingRequest' })

export type ListThingGroupsForThingRequest = z.infer<typeof ListThingGroupsForThingRequestSchema>

export const RecursiveWithoutDefaultSchema = z.boolean().meta({ ref: 'RecursiveWithoutDefault' })

export type RecursiveWithoutDefault = z.infer<typeof RecursiveWithoutDefaultSchema>

export const ListThingGroupsRequestSchema = z.object({}).meta({ ref: 'ListThingGroupsRequest' })

export type ListThingGroupsRequest = z.infer<typeof ListThingGroupsRequestSchema>

export const ListThingPrincipalsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThingPrincipal operation.' })
  .meta({ ref: 'ListThingPrincipalsRequest' })

export type ListThingPrincipalsRequest = z.infer<typeof ListThingPrincipalsRequestSchema>

export const ListThingRegistrationTaskReportsRequestSchema = z
  .object({})
  .meta({ ref: 'ListThingRegistrationTaskReportsRequest' })

export type ListThingRegistrationTaskReportsRequest = z.infer<
  typeof ListThingRegistrationTaskReportsRequestSchema
>

export const ListThingRegistrationTasksRequestSchema = z
  .object({})
  .meta({ ref: 'ListThingRegistrationTasksRequest' })

export type ListThingRegistrationTasksRequest = z.infer<
  typeof ListThingRegistrationTasksRequestSchema
>

export const ListThingTypesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThingTypes operation.' })
  .meta({ ref: 'ListThingTypesRequest' })

export type ListThingTypesRequest = z.infer<typeof ListThingTypesRequestSchema>

export const ListThingsInBillingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'ListThingsInBillingGroupRequest' })

export type ListThingsInBillingGroupRequest = z.infer<typeof ListThingsInBillingGroupRequestSchema>

export const ListThingsInThingGroupRequestSchema = z
  .object({})
  .meta({ ref: 'ListThingsInThingGroupRequest' })

export type ListThingsInThingGroupRequest = z.infer<typeof ListThingsInThingGroupRequestSchema>

export const UsePrefixAttributeValueSchema = z.boolean().meta({ ref: 'usePrefixAttributeValue' })

export type UsePrefixAttributeValue = z.infer<typeof UsePrefixAttributeValueSchema>

export const ListThingsRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListThings operation.' })
  .meta({ ref: 'ListThingsRequest' })

export type ListThingsRequest = z.infer<typeof ListThingsRequestSchema>

export const TopicRuleDestinationMaxResultsSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'TopicRuleDestinationMaxResults' })

export type TopicRuleDestinationMaxResults = z.infer<typeof TopicRuleDestinationMaxResultsSchema>

export const ListTopicRuleDestinationsRequestSchema = z
  .object({})
  .meta({ ref: 'ListTopicRuleDestinationsRequest' })

export type ListTopicRuleDestinationsRequest = z.infer<
  typeof ListTopicRuleDestinationsRequestSchema
>

export const TopicSchema = z.string().meta({ ref: 'Topic' })

export type Topic = z.infer<typeof TopicSchema>

export const TopicRuleMaxResultsSchema = z
  .int()
  .min(1)
  .max(10000)
  .meta({ ref: 'TopicRuleMaxResults' })

export type TopicRuleMaxResults = z.infer<typeof TopicRuleMaxResultsSchema>

export const ListTopicRulesRequestSchema = z
  .object({})
  .meta({ description: 'The input for the ListTopicRules operation.' })
  .meta({ ref: 'ListTopicRulesRequest' })

export type ListTopicRulesRequest = z.infer<typeof ListTopicRulesRequestSchema>

export const SkyfallMaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'SkyfallMaxResults' })

export type SkyfallMaxResults = z.infer<typeof SkyfallMaxResultsSchema>

export const ListV2LoggingLevelsRequestSchema = z
  .object({})
  .meta({ ref: 'ListV2LoggingLevelsRequest' })

export type ListV2LoggingLevelsRequest = z.infer<typeof ListV2LoggingLevelsRequestSchema>

export const ListViolationEventsRequestSchema = z
  .object({})
  .meta({ ref: 'ListViolationEventsRequest' })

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
  .meta({ ref: 'LoggingOptionsPayload' })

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
  .meta({ ref: 'MqttContext' })

export type MqttContext = z.infer<typeof MqttContextSchema>

export const ParameterSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(2048)
  .meta({ ref: 'Parameter' })

export type Parameter = z.infer<typeof ParameterSchema>

export const ParametersSchema = z.record(z.string(), ValueSchema).meta({ ref: 'Parameters' })

export type Parameters = z.infer<typeof ParametersSchema>

export const PolicyNamesSchema = z.array(PolicyNameSchema).meta({ ref: 'PolicyNames' })

export type PolicyNames = z.infer<typeof PolicyNamesSchema>

export const PutVerificationStateOnViolationRequestSchema = z
  .object({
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
            description:
              'The description of the verification state of the violation (detect alarm).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutVerificationStateOnViolationRequest' })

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
  .meta({ ref: 'RegisterCACertificateRequest' })

export type RegisterCACertificateRequest = z.infer<typeof RegisterCACertificateRequestSchema>

export const SetAsActiveFlagSchema = z.boolean().meta({ ref: 'SetAsActiveFlag' })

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
  .meta({ ref: 'RegisterCertificateRequest' })

export type RegisterCertificateRequest = z.infer<typeof RegisterCertificateRequestSchema>

export const RegisterCertificateWithoutCARequestSchema = z
  .object({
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
  .meta({ ref: 'RegisterCertificateWithoutCARequest' })

export type RegisterCertificateWithoutCARequest = z.infer<
  typeof RegisterCertificateWithoutCARequestSchema
>

export const RegisterThingRequestSchema = z
  .object({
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
  .meta({ ref: 'RegisterThingRequest' })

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
  .meta({ ref: 'RejectCertificateTransferRequest' })

export type RejectCertificateTransferRequest = z.infer<
  typeof RejectCertificateTransferRequestSchema
>

export const RemoveAuthorizerConfigSchema = z.boolean().meta({ ref: 'RemoveAuthorizerConfig' })

export type RemoveAuthorizerConfig = z.infer<typeof RemoveAuthorizerConfigSchema>

export const RemoveAutoRegistrationSchema = z.boolean().meta({ ref: 'RemoveAutoRegistration' })

export type RemoveAutoRegistration = z.infer<typeof RemoveAutoRegistrationSchema>

export const RemoveHookSchema = z.boolean().meta({ ref: 'RemoveHook' })

export type RemoveHook = z.infer<typeof RemoveHookSchema>

export const RemoveThingFromBillingGroupRequestSchema = z
  .object({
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
        z
          .any()
          .meta({ description: 'The name of the thing to be removed from the billing group.' }),
      )
      .exactOptional(),
    thingArn: z
      .intersection(
        ThingArnSchema,
        z.any().meta({ description: 'The ARN of the thing to be removed from the billing group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveThingFromBillingGroupRequest' })

export type RemoveThingFromBillingGroupRequest = z.infer<
  typeof RemoveThingFromBillingGroupRequestSchema
>

export const RemoveThingFromThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'RemoveThingFromThingGroupRequest' })

export type RemoveThingFromThingGroupRequest = z.infer<
  typeof RemoveThingFromThingGroupRequestSchema
>

export const RemoveThingTypeSchema = z.boolean().meta({ ref: 'RemoveThingType' })

export type RemoveThingType = z.infer<typeof RemoveThingTypeSchema>

export const ReplaceTopicRuleRequestSchema = z
  .object({
    topicRulePayload: z.intersection(
      TopicRulePayloadSchema,
      z.any().meta({ description: 'The rule payload.' }),
    ),
  })
  .meta({ description: 'The input for the ReplaceTopicRule operation.' })
  .meta({ ref: 'ReplaceTopicRuleRequest' })

export type ReplaceTopicRuleRequest = z.infer<typeof ReplaceTopicRuleRequestSchema>

export const ResourceLogicalIdSchema = z.string().meta({ ref: 'ResourceLogicalId' })

export type ResourceLogicalId = z.infer<typeof ResourceLogicalIdSchema>

export const SearchIndexRequestSchema = z
  .object({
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
  .meta({ ref: 'SearchIndexRequest' })

export type SearchIndexRequest = z.infer<typeof SearchIndexRequestSchema>

export const SetDefaultAuthorizerRequestSchema = z
  .object({
    authorizerName: z.intersection(
      AuthorizerNameSchema,
      z.any().meta({ description: 'The authorizer name.' }),
    ),
  })
  .meta({ ref: 'SetDefaultAuthorizerRequest' })

export type SetDefaultAuthorizerRequest = z.infer<typeof SetDefaultAuthorizerRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = z
  .object({})
  .meta({ description: 'The input for the SetDefaultPolicyVersion operation.' })
  .meta({ ref: 'SetDefaultPolicyVersionRequest' })

export type SetDefaultPolicyVersionRequest = z.infer<typeof SetDefaultPolicyVersionRequestSchema>

export const SetLoggingOptionsRequestSchema = z
  .object({
    loggingOptionsPayload: z.intersection(
      LoggingOptionsPayloadSchema,
      z.any().meta({ description: 'The logging options payload.' }),
    ),
  })
  .meta({ description: 'The input for the SetLoggingOptions operation.' })
  .meta({ ref: 'SetLoggingOptionsRequest' })

export type SetLoggingOptionsRequest = z.infer<typeof SetLoggingOptionsRequestSchema>

export const SetV2LoggingLevelRequestSchema = z
  .object({
    logTarget: z.intersection(LogTargetSchema, z.any().meta({ description: 'The log target.' })),
    logLevel: z.intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' })),
  })
  .meta({ ref: 'SetV2LoggingLevelRequest' })

export type SetV2LoggingLevelRequest = z.infer<typeof SetV2LoggingLevelRequestSchema>

export const SetV2LoggingOptionsRequestSchema = z
  .object({
    roleArn: z
      .intersection(
        AwsArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.',
          }),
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
  .meta({ ref: 'SetV2LoggingOptionsRequest' })

export type SetV2LoggingOptionsRequest = z.infer<typeof SetV2LoggingOptionsRequestSchema>

export const StartAuditMitigationActionsTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'StartAuditMitigationActionsTaskRequest' })

export type StartAuditMitigationActionsTaskRequest = z.infer<
  typeof StartAuditMitigationActionsTaskRequestSchema
>

export const StartDetectMitigationActionsTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'StartDetectMitigationActionsTaskRequest' })

export type StartDetectMitigationActionsTaskRequest = z.infer<
  typeof StartDetectMitigationActionsTaskRequestSchema
>

export const StartOnDemandAuditTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'StartOnDemandAuditTaskRequest' })

export type StartOnDemandAuditTaskRequest = z.infer<typeof StartOnDemandAuditTaskRequestSchema>

export const StartThingRegistrationTaskRequestSchema = z
  .object({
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
  .meta({ ref: 'StartThingRegistrationTaskRequest' })

export type StartThingRegistrationTaskRequest = z.infer<
  typeof StartThingRegistrationTaskRequestSchema
>

export const StopThingRegistrationTaskRequestSchema = z
  .object({})
  .meta({ ref: 'StopThingRegistrationTaskRequest' })

export type StopThingRegistrationTaskRequest = z.infer<
  typeof StopThingRegistrationTaskRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      ResourceArnSchema,
      z.any().meta({ description: 'The ARN of the resource.' }),
    ),
    tags: z.intersection(
      TagListSchema,
      z.any().meta({ description: 'The new or modified tags for the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestAuthorizationRequestSchema = z
  .object({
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
  .meta({ ref: 'TestAuthorizationRequest' })

export type TestAuthorizationRequest = z.infer<typeof TestAuthorizationRequestSchema>

export const TokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(6144)
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const TokenSignatureSchema = z
  .string()
  .regex(/[A-Za-z0-9+\/]+={0,2}/)
  .min(1)
  .max(2560)
  .meta({ ref: 'TokenSignature' })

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
  .meta({ ref: 'TlsContext' })

export type TlsContext = z.infer<typeof TlsContextSchema>

export const TestInvokeAuthorizerRequestSchema = z
  .object({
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
  .meta({ ref: 'TestInvokeAuthorizerRequest' })

export type TestInvokeAuthorizerRequest = z.infer<typeof TestInvokeAuthorizerRequestSchema>

export const ThingGroupListSchema = z.array(ThingGroupNameSchema).meta({ ref: 'ThingGroupList' })

export type ThingGroupList = z.infer<typeof ThingGroupListSchema>

export const TransferCertificateRequestSchema = z
  .object({
    transferMessage: z
      .intersection(MessageSchema, z.any().meta({ description: 'The transfer message.' }))
      .exactOptional(),
  })
  .meta({ description: 'The input for the TransferCertificate operation.' })
  .meta({ ref: 'TransferCertificateRequest' })

export type TransferCertificateRequest = z.infer<typeof TransferCertificateRequestSchema>

export const UntagResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccountAuditConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateAccountAuditConfigurationRequest' })

export type UpdateAccountAuditConfigurationRequest = z.infer<
  typeof UpdateAccountAuditConfigurationRequestSchema
>

export const UpdateAuditSuppressionRequestSchema = z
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
  .meta({ ref: 'UpdateAuditSuppressionRequest' })

export type UpdateAuditSuppressionRequest = z.infer<typeof UpdateAuditSuppressionRequestSchema>

export const UpdateAuthorizerRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateAuthorizerRequest' })

export type UpdateAuthorizerRequest = z.infer<typeof UpdateAuthorizerRequestSchema>

export const UpdateBillingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateBillingGroupRequest' })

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
  .meta({ ref: 'UpdateCACertificateRequest' })

export type UpdateCACertificateRequest = z.infer<typeof UpdateCACertificateRequestSchema>

export const UpdateCertificateRequestSchema = z
  .object({})
  .meta({ description: 'The input for the UpdateCertificate operation.' })
  .meta({ ref: 'UpdateCertificateRequest' })

export type UpdateCertificateRequest = z.infer<typeof UpdateCertificateRequestSchema>

export const UpdateCustomMetricRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateCustomMetricRequest' })

export type UpdateCustomMetricRequest = z.infer<typeof UpdateCustomMetricRequestSchema>

export const UpdateDimensionRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateDimensionRequest' })

export type UpdateDimensionRequest = z.infer<typeof UpdateDimensionRequestSchema>

export const UpdateDomainConfigurationRequestSchema = z
  .object({
    authorizerConfig: z
      .intersection(
        AuthorizerConfigSchema,
        z
          .any()
          .meta({
            description: 'An object that specifies the authorization service for a domain.',
          }),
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
  .meta({ ref: 'UpdateDomainConfigurationRequest' })

export type UpdateDomainConfigurationRequest = z.infer<
  typeof UpdateDomainConfigurationRequestSchema
>

export const UpdateDynamicThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateDynamicThingGroupRequest' })

export type UpdateDynamicThingGroupRequest = z.infer<typeof UpdateDynamicThingGroupRequestSchema>

export const UpdateEventConfigurationsRequestSchema = z
  .object({
    eventConfigurations: z
      .intersection(
        EventConfigurationsSchema,
        z.any().meta({ description: 'The new event configuration values.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateEventConfigurationsRequest' })

export type UpdateEventConfigurationsRequest = z.infer<
  typeof UpdateEventConfigurationsRequestSchema
>

export const UpdateFleetMetricRequestSchema = z
  .object({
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
      .intersection(
        AggregationFieldSchema,
        z.any().meta({ description: 'The field to aggregate.' }),
      )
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
          .meta({
            description: 'The expected version of the fleet metric record in the registry.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFleetMetricRequest' })

export type UpdateFleetMetricRequest = z.infer<typeof UpdateFleetMetricRequestSchema>

export const UpdateIndexingConfigurationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateIndexingConfigurationRequest' })

export type UpdateIndexingConfigurationRequest = z.infer<
  typeof UpdateIndexingConfigurationRequestSchema
>

export const UpdateJobRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateJobRequest' })

export type UpdateJobRequest = z.infer<typeof UpdateJobRequestSchema>

export const UpdateMitigationActionRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateMitigationActionRequest' })

export type UpdateMitigationActionRequest = z.infer<typeof UpdateMitigationActionRequestSchema>

export const UpdateProvisioningTemplateRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateProvisioningTemplateRequest' })

export type UpdateProvisioningTemplateRequest = z.infer<
  typeof UpdateProvisioningTemplateRequestSchema
>

export const UpdateRoleAliasRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateRoleAliasRequest' })

export type UpdateRoleAliasRequest = z.infer<typeof UpdateRoleAliasRequestSchema>

export const UpdateScheduledAuditRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateScheduledAuditRequest' })

export type UpdateScheduledAuditRequest = z.infer<typeof UpdateScheduledAuditRequestSchema>

export const UpdateSecurityProfileRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateSecurityProfileRequest' })

export type UpdateSecurityProfileRequest = z.infer<typeof UpdateSecurityProfileRequestSchema>

export const UpdateStreamRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateStreamRequest' })

export type UpdateStreamRequest = z.infer<typeof UpdateStreamRequestSchema>

export const UpdateThingGroupRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateThingGroupRequest' })

export type UpdateThingGroupRequest = z.infer<typeof UpdateThingGroupRequestSchema>

export const UpdateThingGroupsForThingRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateThingGroupsForThingRequest' })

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
  .meta({ ref: 'UpdateThingRequest' })

export type UpdateThingRequest = z.infer<typeof UpdateThingRequestSchema>

export const UpdateTopicRuleDestinationRequestSchema = z
  .object({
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
  .meta({ ref: 'UpdateTopicRuleDestinationRequest' })

export type UpdateTopicRuleDestinationRequest = z.infer<
  typeof UpdateTopicRuleDestinationRequestSchema
>

export const ValidateSecurityProfileBehaviorsRequestSchema = z
  .object({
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
  .meta({ ref: 'ValidateSecurityProfileBehaviorsRequest' })

export type ValidateSecurityProfileBehaviorsRequest = z.infer<
  typeof ValidateSecurityProfileBehaviorsRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
