import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const TransferAlreadyCompletedExceptionSchema = type('unknown').configure({
  ref: 'TransferAlreadyCompletedException',
})

export type TransferAlreadyCompletedException = typeof TransferAlreadyCompletedExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown').configure({
  ref: 'UnauthorizedException',
})

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const AddThingToBillingGroupResponseSchema = type({}).configure({
  ref: 'AddThingToBillingGroupResponse',
})

export type AddThingToBillingGroupResponse = typeof AddThingToBillingGroupResponseSchema.infer

export const AddThingToThingGroupResponseSchema = type({}).configure({
  ref: 'AddThingToThingGroupResponse',
})

export type AddThingToThingGroupResponse = typeof AddThingToThingGroupResponseSchema.infer

export const JobArnSchema = type('string').configure({ ref: 'JobArn' })

export type JobArn = typeof JobArnSchema.infer

export const JobIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'JobId' })

export type JobId = typeof JobIdSchema.infer

export const JobDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'JobDescription' })

export type JobDescription = typeof JobDescriptionSchema.infer

export const AssociateTargetsWithJobResponseSchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('An ARN identifying the job.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'description?': type(JobDescriptionSchema).and(
    type('unknown').describe('A short text description of the job.'),
  ),
}).configure({ ref: 'AssociateTargetsWithJobResponse' })

export type AssociateTargetsWithJobResponse = typeof AssociateTargetsWithJobResponseSchema.infer

export const TargetArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'TargetArn' })

export type TargetArn = typeof TargetArnSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const AttachSecurityProfileResponseSchema = type({}).configure({
  ref: 'AttachSecurityProfileResponse',
})

export type AttachSecurityProfileResponse = typeof AttachSecurityProfileResponseSchema.infer

export const VersionConflictExceptionSchema = type('unknown').configure({
  ref: 'VersionConflictException',
})

export type VersionConflictException = typeof VersionConflictExceptionSchema.infer

export const AttachThingPrincipalResponseSchema = type({})
  .describe('The output from the AttachThingPrincipal operation.')
  .configure({ ref: 'AttachThingPrincipalResponse' })

export type AttachThingPrincipalResponse = typeof AttachThingPrincipalResponseSchema.infer

export const CancelAuditMitigationActionsTaskResponseSchema = type({}).configure({
  ref: 'CancelAuditMitigationActionsTaskResponse',
})

export type CancelAuditMitigationActionsTaskResponse =
  typeof CancelAuditMitigationActionsTaskResponseSchema.infer

export const CancelAuditTaskResponseSchema = type({}).configure({ ref: 'CancelAuditTaskResponse' })

export type CancelAuditTaskResponse = typeof CancelAuditTaskResponseSchema.infer

export const CancelDetectMitigationActionsTaskResponseSchema = type({}).configure({
  ref: 'CancelDetectMitigationActionsTaskResponse',
})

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
}).configure({ ref: 'CancelJobResponse' })

export type CancelJobResponse = typeof CancelJobResponseSchema.infer

export const DetailsValueSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'DetailsValue' })

export type DetailsValue = typeof DetailsValueSchema.infer

export const InvalidStateTransitionExceptionSchema = type('unknown').configure({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = typeof InvalidStateTransitionExceptionSchema.infer

export const ClearDefaultAuthorizerResponseSchema = type({}).configure({
  ref: 'ClearDefaultAuthorizerResponse',
})

export type ClearDefaultAuthorizerResponse = typeof ClearDefaultAuthorizerResponseSchema.infer

export const ConfirmTopicRuleDestinationResponseSchema = type({}).configure({
  ref: 'ConfirmTopicRuleDestinationResponse',
})

export type ConfirmTopicRuleDestinationResponse =
  typeof ConfirmTopicRuleDestinationResponseSchema.infer

export const InternalExceptionSchema = type('unknown').configure({ ref: 'InternalException' })

export type InternalException = typeof InternalExceptionSchema.infer

export const ConflictingResourceUpdateExceptionSchema = type('unknown').configure({
  ref: 'ConflictingResourceUpdateException',
})

export type ConflictingResourceUpdateException =
  typeof ConflictingResourceUpdateExceptionSchema.infer

export const CreateAuditSuppressionResponseSchema = type({}).configure({
  ref: 'CreateAuditSuppressionResponse',
})

export type CreateAuditSuppressionResponse = typeof CreateAuditSuppressionResponseSchema.infer

export const CertificateIdSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
  .configure({ ref: 'CertificateId' })

export type CertificateId = typeof CertificateIdSchema.infer

export const CognitoIdentityPoolIdSchema = type('string').configure({
  ref: 'CognitoIdentityPoolId',
})

export type CognitoIdentityPoolId = typeof CognitoIdentityPoolIdSchema.infer

export const ClientIdSchema = type('string').configure({ ref: 'ClientId' })

export type ClientId = typeof ClientIdSchema.infer

export const PolicyNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PolicyName' })

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyVersionIdSchema = type('string')
  .and(/[0-9]+/)
  .configure({ ref: 'PolicyVersionId' })

export type PolicyVersionId = typeof PolicyVersionIdSchema.infer

export const PolicyVersionIdentifierSchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The name of the policy.')),
  'policyVersionId?': type(PolicyVersionIdSchema).and(
    type('unknown').describe('The ID of the version of the policy associated with the resource.'),
  ),
})
  .describe('Information about the version of the policy associated with the resource.')
  .configure({ ref: 'PolicyVersionIdentifier' })

export type PolicyVersionIdentifier = typeof PolicyVersionIdentifierSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AwsAccountId' })

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const RoleAliasArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleAliasArn' })

export type RoleAliasArn = typeof RoleAliasArnSchema.infer

export const IssuerCertificateSubjectSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'IssuerCertificateSubject' })

export type IssuerCertificateSubject = typeof IssuerCertificateSubjectSchema.infer

export const IssuerIdSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'IssuerId' })

export type IssuerId = typeof IssuerIdSchema.infer

export const IssuerCertificateSerialNumberSchema = type('string')
  .and(/[a-fA-F0-9:]+/)
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'IssuerCertificateSerialNumber' })

export type IssuerCertificateSerialNumber = typeof IssuerCertificateSerialNumberSchema.infer

export const IssuerCertificateIdentifierSchema = type({
  'issuerCertificateSubject?': type(IssuerCertificateSubjectSchema).and(
    type('unknown').describe('The subject of the issuer certificate.'),
  ),
  'issuerId?': type(IssuerIdSchema).and(type('unknown').describe('The issuer ID.')),
  'issuerCertificateSerialNumber?': type(IssuerCertificateSerialNumberSchema).and(
    type('unknown').describe('The issuer certificate serial number.'),
  ),
})
  .describe('The certificate issuer indentifier.')
  .configure({ ref: 'IssuerCertificateIdentifier' })

export type IssuerCertificateIdentifier = typeof IssuerCertificateIdentifierSchema.infer

export const CertificateArnSchema = type('string').configure({ ref: 'CertificateArn' })

export type CertificateArn = typeof CertificateArnSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const AuthorizerNameSchema = type('string')
  .and(/[\w=,@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AuthorizerName' })

export type AuthorizerName = typeof AuthorizerNameSchema.infer

export const AuthorizerArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AuthorizerArn' })

export type AuthorizerArn = typeof AuthorizerArnSchema.infer

export const CreateAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe("The authorizer's name."),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
}).configure({ ref: 'CreateAuthorizerResponse' })

export type CreateAuthorizerResponse = typeof CreateAuthorizerResponseSchema.infer

export const KeyValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
  .configure({ ref: 'KeyValue' })

export type KeyValue = typeof KeyValueSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  'Value?': type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
})
  .describe('A set of key/value pairs that are used to manage the resource.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const BillingGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'BillingGroupName' })

export type BillingGroupName = typeof BillingGroupNameSchema.infer

export const BillingGroupArnSchema = type('string').configure({ ref: 'BillingGroupArn' })

export type BillingGroupArn = typeof BillingGroupArnSchema.infer

export const BillingGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'BillingGroupId' })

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
}).configure({ ref: 'CreateBillingGroupResponse' })

export type CreateBillingGroupResponse = typeof CreateBillingGroupResponseSchema.infer

export const BillingGroupDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'BillingGroupDescription' })

export type BillingGroupDescription = typeof BillingGroupDescriptionSchema.infer

export const CertificatePemSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
  .describe('The PEM of a certificate.')
  .configure({ ref: 'CertificatePem' })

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
})
  .describe('The output from the CreateCertificateFromCsr operation.')
  .configure({ ref: 'CreateCertificateFromCsrResponse' })

export type CreateCertificateFromCsrResponse = typeof CreateCertificateFromCsrResponseSchema.infer

export const MetricNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MetricName' })

export type MetricName = typeof MetricNameSchema.infer

export const CustomMetricArnSchema = type('string').configure({ ref: 'CustomMetricArn' })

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
}).configure({ ref: 'CreateCustomMetricResponse' })

export type CreateCustomMetricResponse = typeof CreateCustomMetricResponseSchema.infer

export const DimensionNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DimensionName' })

export type DimensionName = typeof DimensionNameSchema.infer

export const DimensionArnSchema = type('string').configure({ ref: 'DimensionArn' })

export type DimensionArn = typeof DimensionArnSchema.infer

export const CreateDimensionResponseSchema = type({
  'name?': type(DimensionNameSchema).and(
    type('unknown').describe('A unique identifier for the dimension.'),
  ),
  'arn?': type(DimensionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created dimension.'),
  ),
}).configure({ ref: 'CreateDimensionResponse' })

export type CreateDimensionResponse = typeof CreateDimensionResponseSchema.infer

export const DimensionStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'DimensionStringValue' })

export type DimensionStringValue = typeof DimensionStringValueSchema.infer

export const DomainConfigurationNameSchema = type('string')
  .and(/[\w.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DomainConfigurationName' })

export type DomainConfigurationName = typeof DomainConfigurationNameSchema.infer

export const DomainConfigurationArnSchema = type('string').configure({
  ref: 'DomainConfigurationArn',
})

export type DomainConfigurationArn = typeof DomainConfigurationArnSchema.infer

export const CreateDomainConfigurationResponseSchema = type({
  'domainConfigurationName?': type(DomainConfigurationNameSchema).and(
    type('unknown').describe('The name of the domain configuration.'),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration.'),
  ),
}).configure({ ref: 'CreateDomainConfigurationResponse' })

export type CreateDomainConfigurationResponse = typeof CreateDomainConfigurationResponseSchema.infer

export const AcmCertificateArnSchema = type('string')
  .and(
    /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AcmCertificateArn' })

export type AcmCertificateArn = typeof AcmCertificateArnSchema.infer

export const AllowAuthorizerOverrideSchema = type('boolean').configure({
  ref: 'AllowAuthorizerOverride',
})

export type AllowAuthorizerOverride = typeof AllowAuthorizerOverrideSchema.infer

export const CertificateValidationExceptionSchema = type('unknown').configure({
  ref: 'CertificateValidationException',
})

export type CertificateValidationException = typeof CertificateValidationExceptionSchema.infer

export const ThingGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingGroupName' })

export type ThingGroupName = typeof ThingGroupNameSchema.infer

export const ThingGroupArnSchema = type('string').configure({ ref: 'ThingGroupArn' })

export type ThingGroupArn = typeof ThingGroupArnSchema.infer

export const ThingGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingGroupId' })

export type ThingGroupId = typeof ThingGroupIdSchema.infer

export const IndexNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'IndexName' })

export type IndexName = typeof IndexNameSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'QueryString' })

export type QueryString = typeof QueryStringSchema.infer

export const QueryVersionSchema = type('string').configure({ ref: 'QueryVersion' })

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
}).configure({ ref: 'CreateDynamicThingGroupResponse' })

export type CreateDynamicThingGroupResponse = typeof CreateDynamicThingGroupResponseSchema.infer

export const ThingGroupDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'ThingGroupDescription' })

export type ThingGroupDescription = typeof ThingGroupDescriptionSchema.infer

export const AttributeValueSchema = type('string')
  .and(/[a-zA-Z0-9_.,@\/:#-]*/)
  .narrow((data, ctx) => [...data].length <= 800 || ctx.mustBe('at most 800 characters'))
  .configure({ ref: 'AttributeValue' })

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributesSchema = type({ '[string]': AttributeValueSchema }).configure({
  ref: 'Attributes',
})

export type Attributes = typeof AttributesSchema.infer

export const FlagSchema = type('boolean').configure({ ref: 'Flag' })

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
})
  .describe('The attribute payload.')
  .configure({ ref: 'AttributePayload' })

export type AttributePayload = typeof AttributePayloadSchema.infer

export const InvalidQueryExceptionSchema = type('unknown').configure({
  ref: 'InvalidQueryException',
})

export type InvalidQueryException = typeof InvalidQueryExceptionSchema.infer

export const FleetMetricNameSchema = type('string')
  .and(/[a-zA-Z0-9_\-\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'FleetMetricName' })

export type FleetMetricName = typeof FleetMetricNameSchema.infer

export const FleetMetricArnSchema = type('string').configure({ ref: 'FleetMetricArn' })

export type FleetMetricArn = typeof FleetMetricArnSchema.infer

export const CreateFleetMetricResponseSchema = type({
  'metricName?': type(FleetMetricNameSchema).and(
    type('unknown').describe('The name of the fleet metric to create.'),
  ),
  'metricArn?': type(FleetMetricArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the new fleet metric.'),
  ),
}).configure({ ref: 'CreateFleetMetricResponse' })

export type CreateFleetMetricResponse = typeof CreateFleetMetricResponseSchema.infer

export const AggregationTypeNameSchema = type(
  "'Statistics' | 'Percentiles' | 'Cardinality'",
).configure({ ref: 'AggregationTypeName' })

export type AggregationTypeName = typeof AggregationTypeNameSchema.infer

export const AggregationTypeValueSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
  .configure({ ref: 'AggregationTypeValue' })

export type AggregationTypeValue = typeof AggregationTypeValueSchema.infer

export const AggregationTypeValuesSchema = type(AggregationTypeValueSchema)
  .array()
  .configure({ ref: 'AggregationTypeValues' })

export type AggregationTypeValues = typeof AggregationTypeValuesSchema.infer

export const InvalidAggregationExceptionSchema = type('unknown').configure({
  ref: 'InvalidAggregationException',
})

export type InvalidAggregationException = typeof InvalidAggregationExceptionSchema.infer

export const IndexNotReadyExceptionSchema = type('unknown').configure({
  ref: 'IndexNotReadyException',
})

export type IndexNotReadyException = typeof IndexNotReadyExceptionSchema.infer

export const CreateJobResponseSchema = type({
  'jobArn?': type(JobArnSchema).and(type('unknown').describe('The job ARN.')),
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job.'),
  ),
  'description?': type(JobDescriptionSchema).and(type('unknown').describe('The job description.')),
}).configure({ ref: 'CreateJobResponse' })

export type CreateJobResponse = typeof CreateJobResponseSchema.infer

export const ExpiresInSecSchema = type('number.integer >= 60 & number.integer <= 3600').configure({
  ref: 'ExpiresInSec',
})

export type ExpiresInSec = typeof ExpiresInSecSchema.infer

export const MaxJobExecutionsPerMinSchema = type('number.integer >= 1').configure({
  ref: 'MaxJobExecutionsPerMin',
})

export type MaxJobExecutionsPerMin = typeof MaxJobExecutionsPerMinSchema.infer

export const RolloutRatePerMinuteSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'RolloutRatePerMinute' })

export type RolloutRatePerMinute = typeof RolloutRatePerMinuteSchema.infer

export const IncrementFactorSchema = type('number >= 1.1 & number <= 5').configure({
  ref: 'IncrementFactor',
})

export type IncrementFactor = typeof IncrementFactorSchema.infer

export const NumberOfThingsSchema = type('number.integer >= 1').configure({ ref: 'NumberOfThings' })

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
})
  .describe(
    'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
  )
  .configure({ ref: 'RateIncreaseCriteria' })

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
})
  .describe('Allows you to create an exponential rate of rollout for a job.')
  .configure({ ref: 'ExponentialRolloutRate' })

export type ExponentialRolloutRate = typeof ExponentialRolloutRateSchema.infer

export const JobExecutionFailureTypeSchema = type(
  "'FAILED' | 'REJECTED' | 'TIMED_OUT' | 'ALL'",
).configure({ ref: 'JobExecutionFailureType' })

export type JobExecutionFailureType = typeof JobExecutionFailureTypeSchema.infer

export const AbortActionSchema = type("'CANCEL'").configure({ ref: 'AbortAction' })

export type AbortAction = typeof AbortActionSchema.infer

export const AbortThresholdPercentageSchema = type('number <= 100').configure({
  ref: 'AbortThresholdPercentage',
})

export type AbortThresholdPercentage = typeof AbortThresholdPercentageSchema.infer

export const MinimumNumberOfExecutedThingsSchema = type('number.integer >= 1').configure({
  ref: 'MinimumNumberOfExecutedThings',
})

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
})
  .describe('The criteria that determine when and how a job abort takes place.')
  .configure({ ref: 'AbortCriteria' })

export type AbortCriteria = typeof AbortCriteriaSchema.infer

export const AbortCriteriaListSchema = type(type(AbortCriteriaSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AbortCriteriaList' })

export type AbortCriteriaList = typeof AbortCriteriaListSchema.infer

export const InProgressTimeoutInMinutesSchema = type('number.integer').configure({
  ref: 'InProgressTimeoutInMinutes',
})

export type InProgressTimeoutInMinutes = typeof InProgressTimeoutInMinutesSchema.infer

export const RetryableFailureTypeSchema = type("'FAILED' | 'TIMED_OUT' | 'ALL'").configure({
  ref: 'RetryableFailureType',
})

export type RetryableFailureType = typeof RetryableFailureTypeSchema.infer

export const NumberOfRetriesSchema = type('number.integer >= 0 & number.integer <= 10').configure({
  ref: 'NumberOfRetries',
})

export type NumberOfRetries = typeof NumberOfRetriesSchema.infer

export const RetryCriteriaSchema = type({
  failureType: type(RetryableFailureTypeSchema).and(
    type('unknown').describe('The type of job execution failures that can initiate a job retry.'),
  ),
  numberOfRetries: type(NumberOfRetriesSchema).and(
    type('unknown').describe('The number of retries allowed for a failure type for the job.'),
  ),
})
  .describe(
    'The criteria that determines how many retries are allowed for each failure type for a job.',
  )
  .configure({ ref: 'RetryCriteria' })

export type RetryCriteria = typeof RetryCriteriaSchema.infer

export const RetryCriteriaListSchema = type(type(RetryCriteriaSchema).array())
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'RetryCriteriaList' })

export type RetryCriteriaList = typeof RetryCriteriaListSchema.infer

export const ParameterValueSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ParameterValue' })

export type ParameterValue = typeof ParameterValueSchema.infer

export const StringDateTimeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StringDateTime' })

export type StringDateTime = typeof StringDateTimeSchema.infer

export const JobEndBehaviorSchema = type("'STOP_ROLLOUT' | 'CANCEL' | 'FORCE_CANCEL'").configure({
  ref: 'JobEndBehavior',
})

export type JobEndBehavior = typeof JobEndBehaviorSchema.infer

export const CronExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'CronExpression' })

export type CronExpression = typeof CronExpressionSchema.infer

export const DurationInMinutesSchema = type(
  'number.integer >= 30 & number.integer <= 1430',
).configure({ ref: 'DurationInMinutes' })

export type DurationInMinutes = typeof DurationInMinutesSchema.infer

export const MaintenanceWindowSchema = type({
  startTime: type(CronExpressionSchema).and(
    type('unknown').describe('Displays the start time of the next maintenance window.'),
  ),
  durationInMinutes: type(DurationInMinutesSchema).and(
    type('unknown').describe('Displays the duration of the next maintenance window.'),
  ),
})
  .describe(
    'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
  )
  .configure({ ref: 'MaintenanceWindow' })

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const MaintenanceWindowsSchema = type(MaintenanceWindowSchema)
  .array()
  .configure({ ref: 'MaintenanceWindows' })

export type MaintenanceWindows = typeof MaintenanceWindowsSchema.infer

export const JobTemplateArnSchema = type('string')
  .and(/^arn:[!-~]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'JobTemplateArn' })

export type JobTemplateArn = typeof JobTemplateArnSchema.infer

export const JobTemplateIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'JobTemplateId' })

export type JobTemplateId = typeof JobTemplateIdSchema.infer

export const CreateJobTemplateResponseSchema = type({
  'jobTemplateArn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('The ARN of the job template.'),
  ),
  'jobTemplateId?': type(JobTemplateIdSchema).and(
    type('unknown').describe('The unique identifier of the job template.'),
  ),
}).configure({ ref: 'CreateJobTemplateResponse' })

export type CreateJobTemplateResponse = typeof CreateJobTemplateResponseSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const PublicKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'PublicKey' })

export type PublicKey = typeof PublicKeySchema.infer

export const PrivateKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'PrivateKey' })

export type PrivateKey = typeof PrivateKeySchema.infer

export const KeyPairSchema = type({
  'PublicKey?': type(PublicKeySchema).and(type('unknown').describe('The public key.')),
  'PrivateKey?': type(PrivateKeySchema).and(type('unknown').describe('The private key.')),
})
  .describe('Describes a key pair.')
  .configure({ ref: 'KeyPair' })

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
})
  .describe('The output of the CreateKeysAndCertificate operation.')
  .configure({ ref: 'CreateKeysAndCertificateResponse' })

export type CreateKeysAndCertificateResponse = typeof CreateKeysAndCertificateResponseSchema.infer

export const MitigationActionArnSchema = type('string').configure({ ref: 'MitigationActionArn' })

export type MitigationActionArn = typeof MitigationActionArnSchema.infer

export const MitigationActionIdSchema = type('string').configure({ ref: 'MitigationActionId' })

export type MitigationActionId = typeof MitigationActionIdSchema.infer

export const CreateMitigationActionResponseSchema = type({
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The ARN for the new mitigation action.'),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for the new mitigation action.'),
  ),
}).configure({ ref: 'CreateMitigationActionResponse' })

export type CreateMitigationActionResponse = typeof CreateMitigationActionResponseSchema.infer

export const DeviceCertificateUpdateActionSchema = type("'DEACTIVATE'").configure({
  ref: 'DeviceCertificateUpdateAction',
})

export type DeviceCertificateUpdateAction = typeof DeviceCertificateUpdateActionSchema.infer

export const UpdateDeviceCertificateParamsSchema = type({
  action: type(DeviceCertificateUpdateActionSchema).and(
    type('unknown').describe(
      'The action that you want to apply to the device certificate. The only supported value is <code>DEACTIVATE</code>.',
    ),
  ),
})
  .describe(
    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
  )
  .configure({ ref: 'UpdateDeviceCertificateParams' })

export type UpdateDeviceCertificateParams = typeof UpdateDeviceCertificateParamsSchema.infer

export const CACertificateUpdateActionSchema = type("'DEACTIVATE'").configure({
  ref: 'CACertificateUpdateAction',
})

export type CACertificateUpdateAction = typeof CACertificateUpdateActionSchema.infer

export const UpdateCACertificateParamsSchema = type({
  action: type(CACertificateUpdateActionSchema).and(
    type('unknown').describe(
      'The action that you want to apply to the CA certificate. The only supported value is <code>DEACTIVATE</code>.',
    ),
  ),
})
  .describe(
    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
  )
  .configure({ ref: 'UpdateCACertificateParams' })

export type UpdateCACertificateParams = typeof UpdateCACertificateParamsSchema.infer

export const ThingGroupNamesSchema = type(type(ThingGroupNameSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'ThingGroupNames' })

export type ThingGroupNames = typeof ThingGroupNamesSchema.infer

export const NullableBooleanSchema = type('boolean').configure({ ref: 'NullableBoolean' })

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
})
  .describe(
    'Parameters used when defining a mitigation action that move a set of things to a thing group.',
  )
  .configure({ ref: 'AddThingsToThingGroupParams' })

export type AddThingsToThingGroupParams = typeof AddThingsToThingGroupParamsSchema.infer

export const PolicyTemplateNameSchema = type("'BLANK_POLICY'").configure({
  ref: 'PolicyTemplateName',
})

export type PolicyTemplateName = typeof PolicyTemplateNameSchema.infer

export const ReplaceDefaultPolicyVersionParamsSchema = type({
  templateName: type(PolicyTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.',
    ),
  ),
})
  .describe(
    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
  )
  .configure({ ref: 'ReplaceDefaultPolicyVersionParams' })

export type ReplaceDefaultPolicyVersionParams = typeof ReplaceDefaultPolicyVersionParamsSchema.infer

export const LogLevelSchema = type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").configure({
  ref: 'LogLevel',
})

export type LogLevel = typeof LogLevelSchema.infer

export const EnableIoTLoggingParamsSchema = type({
  roleArnForLogging: type(RoleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the IAM role used for logging.'),
  ),
  logLevel: type(LogLevelSchema).and(
    type('unknown').describe('Specifies the type of information to be logged.'),
  ),
})
  .describe(
    'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
  )
  .configure({ ref: 'EnableIoTLoggingParams' })

export type EnableIoTLoggingParams = typeof EnableIoTLoggingParamsSchema.infer

export const SnsTopicArnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
  .configure({ ref: 'SnsTopicArn' })

export type SnsTopicArn = typeof SnsTopicArnSchema.infer

export const PublishFindingToSnsParamsSchema = type({
  topicArn: type(SnsTopicArnSchema).and(
    type('unknown').describe('The ARN of the topic to which you want to publish the findings.'),
  ),
})
  .describe(
    'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
  )
  .configure({ ref: 'PublishFindingToSnsParams' })

export type PublishFindingToSnsParams = typeof PublishFindingToSnsParamsSchema.infer

export const OTAUpdateIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'OTAUpdateId' })

export type OTAUpdateId = typeof OTAUpdateIdSchema.infer

export const AwsIotJobIdSchema = type('string').configure({ ref: 'AwsIotJobId' })

export type AwsIotJobId = typeof AwsIotJobIdSchema.infer

export const OTAUpdateArnSchema = type('string').configure({ ref: 'OTAUpdateArn' })

export type OTAUpdateArn = typeof OTAUpdateArnSchema.infer

export const AwsIotJobArnSchema = type('string').configure({ ref: 'AwsIotJobArn' })

export type AwsIotJobArn = typeof AwsIotJobArnSchema.infer

export const OTAUpdateStatusSchema = type(
  "'CREATE_PENDING' | 'CREATE_IN_PROGRESS' | 'CREATE_COMPLETE' | 'CREATE_FAILED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED'",
).configure({ ref: 'OTAUpdateStatus' })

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
}).configure({ ref: 'CreateOTAUpdateResponse' })

export type CreateOTAUpdateResponse = typeof CreateOTAUpdateResponseSchema.infer

export const TargetSchema = type('string').configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const ProtocolSchema = type("'MQTT' | 'HTTP'").configure({ ref: 'Protocol' })

export type Protocol = typeof ProtocolSchema.infer

export const MaximumPerMinuteSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'MaximumPerMinute' })

export type MaximumPerMinute = typeof MaximumPerMinuteSchema.infer

export const AwsJobRolloutRatePerMinuteSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'AwsJobRolloutRatePerMinute' })

export type AwsJobRolloutRatePerMinute = typeof AwsJobRolloutRatePerMinuteSchema.infer

export const AwsJobRolloutIncrementFactorSchema = type('number').configure({
  ref: 'AwsJobRolloutIncrementFactor',
})

export type AwsJobRolloutIncrementFactor = typeof AwsJobRolloutIncrementFactorSchema.infer

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = type('number.integer >= 1').configure(
  { ref: 'AwsJobRateIncreaseCriteriaNumberOfThings' },
)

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
})
  .describe('The criteria to initiate the increase in rate of rollout for a job.')
  .configure({ ref: 'AwsJobRateIncreaseCriteria' })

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
})
  .describe(
    'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
  )
  .configure({ ref: 'AwsJobExponentialRolloutRate' })

export type AwsJobExponentialRolloutRate = typeof AwsJobExponentialRolloutRateSchema.infer

export const ExpiresInSecondsSchema = type('number.integer').configure({ ref: 'ExpiresInSeconds' })

export type ExpiresInSeconds = typeof ExpiresInSecondsSchema.infer

export const AwsJobAbortCriteriaFailureTypeSchema = type(
  "'FAILED' | 'REJECTED' | 'TIMED_OUT' | 'ALL'",
).configure({ ref: 'AwsJobAbortCriteriaFailureType' })

export type AwsJobAbortCriteriaFailureType = typeof AwsJobAbortCriteriaFailureTypeSchema.infer

export const AwsJobAbortCriteriaAbortActionSchema = type("'CANCEL'").configure({
  ref: 'AwsJobAbortCriteriaAbortAction',
})

export type AwsJobAbortCriteriaAbortAction = typeof AwsJobAbortCriteriaAbortActionSchema.infer

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = type('number <= 100').configure({
  ref: 'AwsJobAbortCriteriaAbortThresholdPercentage',
})

export type AwsJobAbortCriteriaAbortThresholdPercentage =
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema.infer

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = type(
  'number.integer >= 1',
).configure({ ref: 'AwsJobAbortCriteriaMinimumNumberOfExecutedThings' })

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
})
  .describe('The criteria that determine when and how a job abort takes place.')
  .configure({ ref: 'AwsJobAbortCriteria' })

export type AwsJobAbortCriteria = typeof AwsJobAbortCriteriaSchema.infer

export const AwsJobAbortCriteriaListSchema = type(type(AwsJobAbortCriteriaSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AwsJobAbortCriteriaList' })

export type AwsJobAbortCriteriaList = typeof AwsJobAbortCriteriaListSchema.infer

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = type('number.integer').configure({
  ref: 'AwsJobTimeoutInProgressTimeoutInMinutes',
})

export type AwsJobTimeoutInProgressTimeoutInMinutes =
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema.infer

export const FileNameSchema = type('string').configure({ ref: 'FileName' })

export type FileName = typeof FileNameSchema.infer

export const FileTypeSchema = type('number.integer >= 0 & number.integer <= 255').configure({
  ref: 'FileType',
})

export type FileType = typeof FileTypeSchema.infer

export const OTAUpdateFileVersionSchema = type('string').configure({ ref: 'OTAUpdateFileVersion' })

export type OTAUpdateFileVersion = typeof OTAUpdateFileVersionSchema.infer

export const StreamIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'StreamId' })

export type StreamId = typeof StreamIdSchema.infer

export const FileIdSchema = type('number.integer >= 0 & number.integer <= 255').configure({
  ref: 'FileId',
})

export type FileId = typeof FileIdSchema.infer

export const StreamSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'fileId?': type(FileIdSchema).and(
    type('unknown').describe('The ID of a file associated with a stream.'),
  ),
})
  .describe('Describes a group of files that can be streamed.')
  .configure({ ref: 'Stream' })

export type Stream = typeof StreamSchema.infer

export const S3BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'S3Bucket' })

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'S3Key' })

export type S3Key = typeof S3KeySchema.infer

export const S3VersionSchema = type('string').configure({ ref: 'S3Version' })

export type S3Version = typeof S3VersionSchema.infer

export const S3LocationSchema = type({
  'bucket?': type(S3BucketSchema).and(type('unknown').describe('The S3 bucket.')),
  'key?': type(S3KeySchema).and(type('unknown').describe('The S3 key.')),
  'version?': type(S3VersionSchema).and(type('unknown').describe('The S3 bucket version.')),
})
  .describe('The S3 location.')
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const FileLocationSchema = type({
  'stream?': type(StreamSchema).and(
    type('unknown').describe('The stream that contains the OTA update.'),
  ),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the updated firmware in S3.'),
  ),
})
  .describe('The location of the OTA update.')
  .configure({ ref: 'FileLocation' })

export type FileLocation = typeof FileLocationSchema.infer

export const SigningJobIdSchema = type('string').configure({ ref: 'SigningJobId' })

export type SigningJobId = typeof SigningJobIdSchema.infer

export const PlatformSchema = type('string').configure({ ref: 'Platform' })

export type Platform = typeof PlatformSchema.infer

export const CertificatePathOnDeviceSchema = type('string').configure({
  ref: 'CertificatePathOnDevice',
})

export type CertificatePathOnDevice = typeof CertificatePathOnDeviceSchema.infer

export const SigningProfileParameterSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(type('unknown').describe('Certificate ARN.')),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe('The hardware platform of your device.'),
  ),
  'certificatePathOnDevice?': type(CertificatePathOnDeviceSchema).and(
    type('unknown').describe('The location of the code-signing certificate on your device.'),
  ),
})
  .describe('Describes the code-signing profile.')
  .configure({ ref: 'SigningProfileParameter' })

export type SigningProfileParameter = typeof SigningProfileParameterSchema.infer

export const SigningProfileNameSchema = type('string').configure({ ref: 'SigningProfileName' })

export type SigningProfileName = typeof SigningProfileNameSchema.infer

export const PrefixSchema = type('string').configure({ ref: 'Prefix' })

export type Prefix = typeof PrefixSchema.infer

export const S3DestinationSchema = type({
  'bucket?': type(S3BucketSchema).and(
    type('unknown').describe('The S3 bucket that contains the updated firmware.'),
  ),
  'prefix?': type(PrefixSchema).and(type('unknown').describe('The S3 prefix.')),
})
  .describe('Describes the location of updated firmware in S3.')
  .configure({ ref: 'S3Destination' })

export type S3Destination = typeof S3DestinationSchema.infer

export const DestinationSchema = type({
  's3Destination?': type(S3DestinationSchema).and(
    type('unknown').describe('Describes the location in S3 of the updated firmware.'),
  ),
})
  .describe('Describes the location of the updated firmware.')
  .configure({ ref: 'Destination' })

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
})
  .describe('Information required to start a signing job.')
  .configure({ ref: 'StartSigningJobParameter' })

export type StartSigningJobParameter = typeof StartSigningJobParameterSchema.infer

export const SignatureSchema = type('string').configure({ ref: 'Signature' })

export type Signature = typeof SignatureSchema.infer

export const CodeSigningSignatureSchema = type({
  'inlineDocument?': type(SignatureSchema).and(
    type('unknown').describe(
      'A base64 encoded binary representation of the code signing signature.',
    ),
  ),
})
  .describe('Describes the signature for a file.')
  .configure({ ref: 'CodeSigningSignature' })

export type CodeSigningSignature = typeof CodeSigningSignatureSchema.infer

export const CertificateNameSchema = type('string').configure({ ref: 'CertificateName' })

export type CertificateName = typeof CertificateNameSchema.infer

export const InlineDocumentSchema = type('string').configure({ ref: 'InlineDocument' })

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
})
  .describe('Describes the certificate chain being used when code signing a file.')
  .configure({ ref: 'CodeSigningCertificateChain' })

export type CodeSigningCertificateChain = typeof CodeSigningCertificateChainSchema.infer

export const HashAlgorithmSchema = type('string').configure({ ref: 'HashAlgorithm' })

export type HashAlgorithm = typeof HashAlgorithmSchema.infer

export const SignatureAlgorithmSchema = type('string').configure({ ref: 'SignatureAlgorithm' })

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
})
  .describe('Describes a custom method used to code sign a file.')
  .configure({ ref: 'CustomCodeSigning' })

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
})
  .describe('Describes the method to use when code signing a file.')
  .configure({ ref: 'CodeSigning' })

export type CodeSigning = typeof CodeSigningSchema.infer

export const ValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'Value' })

export type Value = typeof ValueSchema.infer

export const AttributesMapSchema = type({ '[string]': ValueSchema }).configure({
  ref: 'AttributesMap',
})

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
})
  .describe('Describes a file to be associated with an OTA update.')
  .configure({ ref: 'OTAUpdateFile' })

export type OTAUpdateFile = typeof OTAUpdateFileSchema.infer

export const PolicyArnSchema = type('string').configure({ ref: 'PolicyArn' })

export type PolicyArn = typeof PolicyArnSchema.infer

export const PolicyDocumentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 404600 || ctx.mustBe('at most 404600 characters'))
  .configure({ ref: 'PolicyDocument' })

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
})
  .describe('The output from the CreatePolicy operation.')
  .configure({ ref: 'CreatePolicyResponse' })

export type CreatePolicyResponse = typeof CreatePolicyResponseSchema.infer

export const MalformedPolicyExceptionSchema = type('unknown').configure({
  ref: 'MalformedPolicyException',
})

export type MalformedPolicyException = typeof MalformedPolicyExceptionSchema.infer

export const IsDefaultVersionSchema = type('boolean').configure({ ref: 'IsDefaultVersion' })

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
})
  .describe('The output of the CreatePolicyVersion operation.')
  .configure({ ref: 'CreatePolicyVersionResponse' })

export type CreatePolicyVersionResponse = typeof CreatePolicyVersionResponseSchema.infer

export const VersionsLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'VersionsLimitExceededException',
})

export type VersionsLimitExceededException = typeof VersionsLimitExceededExceptionSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateType' })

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
}).configure({ ref: 'CreateProvisioningClaimResponse' })

export type CreateProvisioningClaimResponse = typeof CreateProvisioningClaimResponseSchema.infer

export const TemplateArnSchema = type('string').configure({ ref: 'TemplateArn' })

export type TemplateArn = typeof TemplateArnSchema.infer

export const TemplateNameSchema = type('string')
  .and(/^[0-9A-Za-z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'TemplateName' })

export type TemplateName = typeof TemplateNameSchema.infer

export const TemplateVersionIdSchema = type('number.integer').configure({
  ref: 'TemplateVersionId',
})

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
}).configure({ ref: 'CreateProvisioningTemplateResponse' })

export type CreateProvisioningTemplateResponse =
  typeof CreateProvisioningTemplateResponseSchema.infer

export const PayloadVersionSchema = type('string')
  .and(/^[0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .configure({ ref: 'PayloadVersion' })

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
}).configure({ ref: 'CreateProvisioningTemplateVersionResponse' })

export type CreateProvisioningTemplateVersionResponse =
  typeof CreateProvisioningTemplateVersionResponseSchema.infer

export const RoleAliasSchema = type('string')
  .and(/[\w=,@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RoleAlias' })

export type RoleAlias = typeof RoleAliasSchema.infer

export const CreateRoleAliasResponseSchema = type({
  'roleAlias?': type(RoleAliasSchema).and(type('unknown').describe('The role alias.')),
  'roleAliasArn?': type(RoleAliasArnSchema).and(type('unknown').describe('The role alias ARN.')),
}).configure({ ref: 'CreateRoleAliasResponse' })

export type CreateRoleAliasResponse = typeof CreateRoleAliasResponseSchema.infer

export const ScheduledAuditArnSchema = type('string').configure({ ref: 'ScheduledAuditArn' })

export type ScheduledAuditArn = typeof ScheduledAuditArnSchema.infer

export const CreateScheduledAuditResponseSchema = type({
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
}).configure({ ref: 'CreateScheduledAuditResponse' })

export type CreateScheduledAuditResponse = typeof CreateScheduledAuditResponseSchema.infer

export const AuditCheckNameSchema = type('string')
  .describe(
    'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
  )
  .configure({ ref: 'AuditCheckName' })

export type AuditCheckName = typeof AuditCheckNameSchema.infer

export const SecurityProfileNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'SecurityProfileName' })

export type SecurityProfileName = typeof SecurityProfileNameSchema.infer

export const SecurityProfileArnSchema = type('string').configure({ ref: 'SecurityProfileArn' })

export type SecurityProfileArn = typeof SecurityProfileArnSchema.infer

export const CreateSecurityProfileResponseSchema = type({
  'securityProfileName?': type(SecurityProfileNameSchema).and(
    type('unknown').describe('The name you gave to the security profile.'),
  ),
  'securityProfileArn?': type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
}).configure({ ref: 'CreateSecurityProfileResponse' })

export type CreateSecurityProfileResponse = typeof CreateSecurityProfileResponseSchema.infer

export const BehaviorNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'BehaviorName' })

export type BehaviorName = typeof BehaviorNameSchema.infer

export const BehaviorMetricSchema = type('string').configure({ ref: 'BehaviorMetric' })

export type BehaviorMetric = typeof BehaviorMetricSchema.infer

export const DimensionValueOperatorSchema = type("'IN' | 'NOT_IN'").configure({
  ref: 'DimensionValueOperator',
})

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
})
  .describe('The dimension of a metric.')
  .configure({ ref: 'MetricDimension' })

export type MetricDimension = typeof MetricDimensionSchema.infer

export const ComparisonOperatorSchema = type(
  "'less-than' | 'less-than-equals' | 'greater-than' | 'greater-than-equals' | 'in-cidr-set' | 'not-in-cidr-set' | 'in-port-set' | 'not-in-port-set' | 'in-set' | 'not-in-set'",
).configure({ ref: 'ComparisonOperator' })

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const UnsignedLongSchema = type('number.integer >= 0').configure({ ref: 'UnsignedLong' })

export type UnsignedLong = typeof UnsignedLongSchema.infer

export const CidrSchema = type('string')
  .and(/[a-fA-F0-9:\.\/]+/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 43 || ctx.mustBe('at most 43 characters'))
  .configure({ ref: 'Cidr' })

export type Cidr = typeof CidrSchema.infer

export const CidrsSchema = type(CidrSchema).array().configure({ ref: 'Cidrs' })

export type Cidrs = typeof CidrsSchema.infer

export const PortSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'Port',
})

export type Port = typeof PortSchema.infer

export const PortsSchema = type(PortSchema).array().configure({ ref: 'Ports' })

export type Ports = typeof PortsSchema.infer

export const NumberSchema = type('number').configure({ ref: 'Number' })

export type Number = typeof NumberSchema.infer

export const NumberListSchema = type(NumberSchema).array().configure({ ref: 'NumberList' })

export type NumberList = typeof NumberListSchema.infer

export const StringValueSchema = type('string').configure({ ref: 'stringValue' })

export type StringValue = typeof StringValueSchema.infer

export const StringListSchema = type(StringValueSchema).array().configure({ ref: 'StringList' })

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
})
  .describe('The value to be compared with the <code>metric</code>.')
  .configure({ ref: 'MetricValue' })

export type MetricValue = typeof MetricValueSchema.infer

export const DurationSecondsSchema = type('number.integer').configure({ ref: 'DurationSeconds' })

export type DurationSeconds = typeof DurationSecondsSchema.infer

export const ConsecutiveDatapointsToAlarmSchema = type(
  'number.integer >= 1 & number.integer <= 10',
).configure({ ref: 'ConsecutiveDatapointsToAlarm' })

export type ConsecutiveDatapointsToAlarm = typeof ConsecutiveDatapointsToAlarmSchema.infer

export const ConsecutiveDatapointsToClearSchema = type(
  'number.integer >= 1 & number.integer <= 10',
).configure({ ref: 'ConsecutiveDatapointsToClear' })

export type ConsecutiveDatapointsToClear = typeof ConsecutiveDatapointsToClearSchema.infer

export const EvaluationStatisticSchema = type('string')
  .and(/(p0|p0\.1|p0\.01|p1|p10|p50|p90|p99|p99\.9|p99\.99|p100)/)
  .configure({ ref: 'EvaluationStatistic' })

export type EvaluationStatistic = typeof EvaluationStatisticSchema.infer

export const StatisticalThresholdSchema = type({
  'statistic?': type(EvaluationStatisticSchema).and(
    type('unknown').describe(
      'The percentile that resolves to a threshold value by which compliance with a behavior is determined. Metrics are collected over the specified period (<code>durationSeconds</code>) from all reporting devices in your account and statistical ranks are calculated. Then, the measurements from a device are collected over the same period. If the accumulated measurements from the device fall above or below (<code>comparisonOperator</code>) the value associated with the percentile specified, then the device is considered to be in compliance with the behavior, otherwise a violation occurs.',
    ),
  ),
})
  .describe(
    'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
  )
  .configure({ ref: 'StatisticalThreshold' })

export type StatisticalThreshold = typeof StatisticalThresholdSchema.infer

export const ConfidenceLevelSchema = type("'LOW' | 'MEDIUM' | 'HIGH'").configure({
  ref: 'ConfidenceLevel',
})

export type ConfidenceLevel = typeof ConfidenceLevelSchema.infer

export const MachineLearningDetectionConfigSchema = type({
  confidenceLevel: type(ConfidenceLevelSchema).and(
    type('unknown').describe(
      ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
    ),
  ),
})
  .describe(' The configuration of an ML Detect Security Profile. ')
  .configure({ ref: 'MachineLearningDetectionConfig' })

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
})
  .describe('The criteria by which the behavior is determined to be normal.')
  .configure({ ref: 'BehaviorCriteria' })

export type BehaviorCriteria = typeof BehaviorCriteriaSchema.infer

export const SuppressAlertsSchema = type('boolean').configure({ ref: 'SuppressAlerts' })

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
})
  .describe('A Device Defender security profile behavior.')
  .configure({ ref: 'Behavior' })

export type Behavior = typeof BehaviorSchema.infer

export const AlertTargetArnSchema = type('string').configure({ ref: 'AlertTargetArn' })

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
})
  .describe('A structure containing the alert target ARN and the role ARN.')
  .configure({ ref: 'AlertTarget' })

export type AlertTarget = typeof AlertTargetSchema.infer

export const MetricToRetainSchema = type({
  metric: type(BehaviorMetricSchema).and(
    type('unknown').describe('What is measured by the behavior.'),
  ),
  'metricDimension?': type(MetricDimensionSchema).and(
    type('unknown').describe("The dimension of a metric. This can't be used with custom metrics."),
  ),
})
  .describe('The metric you want to retain. Dimensions are optional.')
  .configure({ ref: 'MetricToRetain' })

export type MetricToRetain = typeof MetricToRetainSchema.infer

export const StreamArnSchema = type('string').configure({ ref: 'StreamArn' })

export type StreamArn = typeof StreamArnSchema.infer

export const StreamDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'StreamDescription' })

export type StreamDescription = typeof StreamDescriptionSchema.infer

export const StreamVersionSchema = type('number.integer >= 0 & number.integer <= 65535').configure({
  ref: 'StreamVersion',
})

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
}).configure({ ref: 'CreateStreamResponse' })

export type CreateStreamResponse = typeof CreateStreamResponseSchema.infer

export const StreamFileSchema = type({
  'fileId?': type(FileIdSchema).and(type('unknown').describe('The file ID.')),
  's3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The location of the file in S3.'),
  ),
})
  .describe('Represents a file to stream.')
  .configure({ ref: 'StreamFile' })

export type StreamFile = typeof StreamFileSchema.infer

export const ThingNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingName' })

export type ThingName = typeof ThingNameSchema.infer

export const ThingArnSchema = type('string').configure({ ref: 'ThingArn' })

export type ThingArn = typeof ThingArnSchema.infer

export const ThingIdSchema = type('string').configure({ ref: 'ThingId' })

export type ThingId = typeof ThingIdSchema.infer

export const CreateThingResponseSchema = type({
  'thingName?': type(ThingNameSchema).and(type('unknown').describe('The name of the new thing.')),
  'thingArn?': type(ThingArnSchema).and(type('unknown').describe('The ARN of the new thing.')),
  'thingId?': type(ThingIdSchema).and(type('unknown').describe('The thing ID.')),
})
  .describe('The output of the CreateThing operation.')
  .configure({ ref: 'CreateThingResponse' })

export type CreateThingResponse = typeof CreateThingResponseSchema.infer

export const CreateThingGroupResponseSchema = type({
  'thingGroupName?': type(ThingGroupNameSchema).and(
    type('unknown').describe('The thing group name.'),
  ),
  'thingGroupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The thing group ARN.')),
  'thingGroupId?': type(ThingGroupIdSchema).and(type('unknown').describe('The thing group ID.')),
}).configure({ ref: 'CreateThingGroupResponse' })

export type CreateThingGroupResponse = typeof CreateThingGroupResponseSchema.infer

export const ThingTypeNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ThingTypeName' })

export type ThingTypeName = typeof ThingTypeNameSchema.infer

export const ThingTypeArnSchema = type('string').configure({ ref: 'ThingTypeArn' })

export type ThingTypeArn = typeof ThingTypeArnSchema.infer

export const ThingTypeIdSchema = type('string').configure({ ref: 'ThingTypeId' })

export type ThingTypeId = typeof ThingTypeIdSchema.infer

export const CreateThingTypeResponseSchema = type({
  'thingTypeName?': type(ThingTypeNameSchema).and(
    type('unknown').describe('The name of the thing type.'),
  ),
  'thingTypeArn?': type(ThingTypeArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the thing type.'),
  ),
  'thingTypeId?': type(ThingTypeIdSchema).and(type('unknown').describe('The thing type ID.')),
})
  .describe('The output of the CreateThingType operation.')
  .configure({ ref: 'CreateThingTypeResponse' })

export type CreateThingTypeResponse = typeof CreateThingTypeResponseSchema.infer

export const ThingTypeDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'ThingTypeDescription' })

export type ThingTypeDescription = typeof ThingTypeDescriptionSchema.infer

export const AttributeNameSchema = type('string')
  .and(/[a-zA-Z0-9_.,@\/:#-]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AttributeName' })

export type AttributeName = typeof AttributeNameSchema.infer

export const SearchableAttributesSchema = type(AttributeNameSchema)
  .array()
  .configure({ ref: 'SearchableAttributes' })

export type SearchableAttributes = typeof SearchableAttributesSchema.infer

export const SQLSchema = type('string').configure({ ref: 'SQL' })

export type SQL = typeof SQLSchema.infer

export const DescriptionSchema = type('string').configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const TableNameSchema = type('string').configure({ ref: 'TableName' })

export type TableName = typeof TableNameSchema.infer

export const AwsArnSchema = type('string').configure({ ref: 'AwsArn' })

export type AwsArn = typeof AwsArnSchema.infer

export const DynamoOperationSchema = type('string').configure({ ref: 'DynamoOperation' })

export type DynamoOperation = typeof DynamoOperationSchema.infer

export const HashKeyFieldSchema = type('string').configure({ ref: 'HashKeyField' })

export type HashKeyField = typeof HashKeyFieldSchema.infer

export const HashKeyValueSchema = type('string').configure({ ref: 'HashKeyValue' })

export type HashKeyValue = typeof HashKeyValueSchema.infer

export const DynamoKeyTypeSchema = type("'STRING' | 'NUMBER'").configure({ ref: 'DynamoKeyType' })

export type DynamoKeyType = typeof DynamoKeyTypeSchema.infer

export const RangeKeyFieldSchema = type('string').configure({ ref: 'RangeKeyField' })

export type RangeKeyField = typeof RangeKeyFieldSchema.infer

export const RangeKeyValueSchema = type('string').configure({ ref: 'RangeKeyValue' })

export type RangeKeyValue = typeof RangeKeyValueSchema.infer

export const PayloadFieldSchema = type('string').configure({ ref: 'PayloadField' })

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
})
  .describe(
    '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
  )
  .configure({ ref: 'DynamoDBAction' })

export type DynamoDBAction = typeof DynamoDBActionSchema.infer

export const PutItemInputSchema = type({
  tableName: type(TableNameSchema).and(
    type('unknown').describe('The table where the message data will be written.'),
  ),
})
  .describe(
    'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
  )
  .configure({ ref: 'PutItemInput' })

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
})
  .describe(
    "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
  )
  .configure({ ref: 'DynamoDBv2Action' })

export type DynamoDBv2Action = typeof DynamoDBv2ActionSchema.infer

export const FunctionArnSchema = type('string').configure({ ref: 'FunctionArn' })

export type FunctionArn = typeof FunctionArnSchema.infer

export const LambdaActionSchema = type({
  functionArn: type(FunctionArnSchema).and(
    type('unknown').describe('The ARN of the Lambda function.'),
  ),
})
  .describe('Describes an action to invoke a Lambda function.')
  .configure({ ref: 'LambdaAction' })

export type LambdaAction = typeof LambdaActionSchema.infer

export const MessageFormatSchema = type("'RAW' | 'JSON'").configure({ ref: 'MessageFormat' })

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
})
  .describe('Describes an action to publish to an Amazon SNS topic.')
  .configure({ ref: 'SnsAction' })

export type SnsAction = typeof SnsActionSchema.infer

export const QueueUrlSchema = type('string').configure({ ref: 'QueueUrl' })

export type QueueUrl = typeof QueueUrlSchema.infer

export const UseBase64Schema = type('boolean').configure({ ref: 'UseBase64' })

export type UseBase64 = typeof UseBase64Schema.infer

export const SqsActionSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  queueUrl: type(QueueUrlSchema).and(type('unknown').describe('The URL of the Amazon SQS queue.')),
  'useBase64?': type(UseBase64Schema).and(
    type('unknown').describe('Specifies whether to use Base64 encoding.'),
  ),
})
  .describe('Describes an action to publish data to an Amazon SQS queue.')
  .configure({ ref: 'SqsAction' })

export type SqsAction = typeof SqsActionSchema.infer

export const StreamNameSchema = type('string').configure({ ref: 'StreamName' })

export type StreamName = typeof StreamNameSchema.infer

export const PartitionKeySchema = type('string').configure({ ref: 'PartitionKey' })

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
})
  .describe('Describes an action to write data to an Amazon Kinesis stream.')
  .configure({ ref: 'KinesisAction' })

export type KinesisAction = typeof KinesisActionSchema.infer

export const TopicPatternSchema = type('string').configure({ ref: 'TopicPattern' })

export type TopicPattern = typeof TopicPatternSchema.infer

export const QosSchema = type('number.integer >= 0 & number.integer <= 1').configure({ ref: 'Qos' })

export type Qos = typeof QosSchema.infer

export const PayloadFormatIndicatorSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'PayloadFormatIndicator' })

export type PayloadFormatIndicator = typeof PayloadFormatIndicatorSchema.infer

export const ContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ContentType' })

export type ContentType = typeof ContentTypeSchema.infer

export const ResponseTopicSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ResponseTopic' })

export type ResponseTopic = typeof ResponseTopicSchema.infer

export const CorrelationDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'CorrelationData' })

export type CorrelationData = typeof CorrelationDataSchema.infer

export const MessageExpirySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'MessageExpiry' })

export type MessageExpiry = typeof MessageExpirySchema.infer

export const UserPropertyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'UserPropertyKey' })

export type UserPropertyKey = typeof UserPropertyKeySchema.infer

export const UserPropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'UserPropertyValue' })

export type UserPropertyValue = typeof UserPropertyValueSchema.infer

export const UserPropertySchema = type({
  key: type(UserPropertyKeySchema).and(
    type('unknown').describe('A key to be specified in <code>UserProperty</code>.'),
  ),
  value: type(UserPropertyValueSchema).and(
    type('unknown').describe('A value to be specified in <code>UserProperty</code>.'),
  ),
})
  .describe(
    'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
  )
  .configure({ ref: 'UserProperty' })

export type UserProperty = typeof UserPropertySchema.infer

export const UserPropertiesSchema = type(type(UserPropertySchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'UserProperties' })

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
})
  .describe(
    'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
  )
  .configure({ ref: 'MqttHeaders' })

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
})
  .describe('Describes an action to republish to another topic.')
  .configure({ ref: 'RepublishAction' })

export type RepublishAction = typeof RepublishActionSchema.infer

export const BucketNameSchema = type('string').configure({ ref: 'BucketName' })

export type BucketName = typeof BucketNameSchema.infer

export const KeySchema = type('string').configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const CannedAccessControlListSchema = type(
  "'private' | 'public-read' | 'public-read-write' | 'aws-exec-read' | 'authenticated-read' | 'bucket-owner-read' | 'bucket-owner-full-control' | 'log-delivery-write'",
).configure({ ref: 'CannedAccessControlList' })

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
})
  .describe('Describes an action to write data to an Amazon S3 bucket.')
  .configure({ ref: 'S3Action' })

export type S3Action = typeof S3ActionSchema.infer

export const DeliveryStreamNameSchema = type('string').configure({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = typeof DeliveryStreamNameSchema.infer

export const FirehoseSeparatorSchema = type('string')
  .and(/([\n\t])|(\r\n)|(,)/)
  .configure({ ref: 'FirehoseSeparator' })

export type FirehoseSeparator = typeof FirehoseSeparatorSchema.infer

export const BatchModeSchema = type('boolean').configure({ ref: 'BatchMode' })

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
})
  .describe('Describes an action that writes data to an Amazon Kinesis Firehose stream.')
  .configure({ ref: 'FirehoseAction' })

export type FirehoseAction = typeof FirehoseActionSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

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
})
  .describe('Describes an action that captures a CloudWatch metric.')
  .configure({ ref: 'CloudwatchMetricAction' })

export type CloudwatchMetricAction = typeof CloudwatchMetricActionSchema.infer

export const AlarmNameSchema = type('string').configure({ ref: 'AlarmName' })

export type AlarmName = typeof AlarmNameSchema.infer

export const StateReasonSchema = type('string').configure({ ref: 'StateReason' })

export type StateReason = typeof StateReasonSchema.infer

export const StateValueSchema = type('string').configure({ ref: 'StateValue' })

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
})
  .describe('Describes an action that updates a CloudWatch alarm.')
  .configure({ ref: 'CloudwatchAlarmAction' })

export type CloudwatchAlarmAction = typeof CloudwatchAlarmActionSchema.infer

export const LogGroupNameSchema = type('string').configure({ ref: 'LogGroupName' })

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
})
  .describe('Describes an action that sends data to CloudWatch Logs.')
  .configure({ ref: 'CloudwatchLogsAction' })

export type CloudwatchLogsAction = typeof CloudwatchLogsActionSchema.infer

export const ElasticsearchEndpointSchema = type('string')
  .and(/https?:\/\/.*/)
  .configure({ ref: 'ElasticsearchEndpoint' })

export type ElasticsearchEndpoint = typeof ElasticsearchEndpointSchema.infer

export const ElasticsearchIndexSchema = type('string').configure({ ref: 'ElasticsearchIndex' })

export type ElasticsearchIndex = typeof ElasticsearchIndexSchema.infer

export const ElasticsearchTypeSchema = type('string').configure({ ref: 'ElasticsearchType' })

export type ElasticsearchType = typeof ElasticsearchTypeSchema.infer

export const ElasticsearchIdSchema = type('string').configure({ ref: 'ElasticsearchId' })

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
})
  .describe(
    '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
  )
  .configure({ ref: 'ElasticsearchAction' })

export type ElasticsearchAction = typeof ElasticsearchActionSchema.infer

export const SalesforceTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 40 || ctx.mustBe('at least 40 characters'))
  .configure({ ref: 'SalesforceToken' })

export type SalesforceToken = typeof SalesforceTokenSchema.infer

export const SalesforceEndpointSchema = type('string')
  .and(
    /https:\/\/ingestion-[a-zA-Z0-9]{1,12}\.[a-zA-Z0-9]+\.((sfdc-matrix\.net)|(sfdcnow\.com))\/streams\/\w{1,20}\/\w{1,20}\/event/,
  )
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'SalesforceEndpoint' })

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
})
  .describe('Describes an action to write a message to a Salesforce IoT Cloud Input Stream.')
  .configure({ ref: 'SalesforceAction' })

export type SalesforceAction = typeof SalesforceActionSchema.infer

export const ChannelNameSchema = type('string').configure({ ref: 'ChannelName' })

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
})
  .describe('Sends message data to an IoT Analytics channel.')
  .configure({ ref: 'IotAnalyticsAction' })

export type IotAnalyticsAction = typeof IotAnalyticsActionSchema.infer

export const InputNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'InputName' })

export type InputName = typeof InputNameSchema.infer

export const MessageIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MessageId' })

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
})
  .describe('Sends an input to an IoT Events detector.')
  .configure({ ref: 'IotEventsAction' })

export type IotEventsAction = typeof IotEventsActionSchema.infer

export const AssetPropertyEntryIdSchema = type('string').configure({ ref: 'AssetPropertyEntryId' })

export type AssetPropertyEntryId = typeof AssetPropertyEntryIdSchema.infer

export const AssetIdSchema = type('string').configure({ ref: 'AssetId' })

export type AssetId = typeof AssetIdSchema.infer

export const AssetPropertyIdSchema = type('string').configure({ ref: 'AssetPropertyId' })

export type AssetPropertyId = typeof AssetPropertyIdSchema.infer

export const AssetPropertyAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'AssetPropertyAlias' })

export type AssetPropertyAlias = typeof AssetPropertyAliasSchema.infer

export const AssetPropertyStringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'AssetPropertyStringValue' })

export type AssetPropertyStringValue = typeof AssetPropertyStringValueSchema.infer

export const AssetPropertyIntegerValueSchema = type('string').configure({
  ref: 'AssetPropertyIntegerValue',
})

export type AssetPropertyIntegerValue = typeof AssetPropertyIntegerValueSchema.infer

export const AssetPropertyDoubleValueSchema = type('string').configure({
  ref: 'AssetPropertyDoubleValue',
})

export type AssetPropertyDoubleValue = typeof AssetPropertyDoubleValueSchema.infer

export const AssetPropertyBooleanValueSchema = type('string').configure({
  ref: 'AssetPropertyBooleanValue',
})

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
})
  .describe('Contains an asset property value (of a single type).')
  .configure({ ref: 'AssetPropertyVariant' })

export type AssetPropertyVariant = typeof AssetPropertyVariantSchema.infer

export const AssetPropertyTimeInSecondsSchema = type('string').configure({
  ref: 'AssetPropertyTimeInSeconds',
})

export type AssetPropertyTimeInSeconds = typeof AssetPropertyTimeInSecondsSchema.infer

export const AssetPropertyOffsetInNanosSchema = type('string').configure({
  ref: 'AssetPropertyOffsetInNanos',
})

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
})
  .describe('An asset property timestamp entry containing the following information.')
  .configure({ ref: 'AssetPropertyTimestamp' })

export type AssetPropertyTimestamp = typeof AssetPropertyTimestampSchema.infer

export const AssetPropertyQualitySchema = type('string').configure({ ref: 'AssetPropertyQuality' })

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
})
  .describe('An asset property value entry containing the following information.')
  .configure({ ref: 'AssetPropertyValue' })

export type AssetPropertyValue = typeof AssetPropertyValueSchema.infer

export const AssetPropertyValueListSchema = type(type(AssetPropertyValueSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AssetPropertyValueList' })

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
})
  .describe('An asset property value entry containing the following information.')
  .configure({ ref: 'PutAssetPropertyValueEntry' })

export type PutAssetPropertyValueEntry = typeof PutAssetPropertyValueEntrySchema.infer

export const PutAssetPropertyValueEntryListSchema = type(
  type(PutAssetPropertyValueEntrySchema).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'PutAssetPropertyValueEntryList' })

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
})
  .describe(
    'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
  )
  .configure({ ref: 'IotSiteWiseAction' })

export type IotSiteWiseAction = typeof IotSiteWiseActionSchema.infer

export const ExecutionNamePrefixSchema = type('string').configure({ ref: 'ExecutionNamePrefix' })

export type ExecutionNamePrefix = typeof ExecutionNamePrefixSchema.infer

export const StateMachineNameSchema = type('string').configure({ ref: 'StateMachineName' })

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
})
  .describe('Starts execution of a Step Functions state machine.')
  .configure({ ref: 'StepFunctionsAction' })

export type StepFunctionsAction = typeof StepFunctionsActionSchema.infer

export const TimestreamDatabaseNameSchema = type('string').configure({
  ref: 'TimestreamDatabaseName',
})

export type TimestreamDatabaseName = typeof TimestreamDatabaseNameSchema.infer

export const TimestreamTableNameSchema = type('string').configure({ ref: 'TimestreamTableName' })

export type TimestreamTableName = typeof TimestreamTableNameSchema.infer

export const TimestreamDimensionNameSchema = type('string').configure({
  ref: 'TimestreamDimensionName',
})

export type TimestreamDimensionName = typeof TimestreamDimensionNameSchema.infer

export const TimestreamDimensionValueSchema = type('string').configure({
  ref: 'TimestreamDimensionValue',
})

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
})
  .describe('Metadata attributes of the time series that are written in each measure record.')
  .configure({ ref: 'TimestreamDimension' })

export type TimestreamDimension = typeof TimestreamDimensionSchema.infer

export const TimestreamDimensionListSchema = type(type(TimestreamDimensionSchema).array())
  .and(type('1 <= unknown[] <= 128'))
  .configure({ ref: 'TimestreamDimensionList' })

export type TimestreamDimensionList = typeof TimestreamDimensionListSchema.infer

export const TimestreamTimestampValueSchema = type('string').configure({
  ref: 'TimestreamTimestampValue',
})

export type TimestreamTimestampValue = typeof TimestreamTimestampValueSchema.infer

export const TimestreamTimestampUnitSchema = type('string').configure({
  ref: 'TimestreamTimestampUnit',
})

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
})
  .describe(
    'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  )
  .configure({ ref: 'TimestreamTimestamp' })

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
})
  .describe(
    'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
  )
  .configure({ ref: 'TimestreamAction' })

export type TimestreamAction = typeof TimestreamActionSchema.infer

export const UrlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'Url' })

export type Url = typeof UrlSchema.infer

export const HeaderKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'HeaderKey' })

export type HeaderKey = typeof HeaderKeySchema.infer

export const HeaderValueSchema = type('string').configure({ ref: 'HeaderValue' })

export type HeaderValue = typeof HeaderValueSchema.infer

export const HttpActionHeaderSchema = type({
  key: type(HeaderKeySchema).and(type('unknown').describe('The HTTP header key.')),
  value: type(HeaderValueSchema).and(
    type('unknown').describe('The HTTP header value. Substitution templates are supported.'),
  ),
})
  .describe('The HTTP action header.')
  .configure({ ref: 'HttpActionHeader' })

export type HttpActionHeader = typeof HttpActionHeaderSchema.infer

export const HeaderListSchema = type(type(HttpActionHeaderSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'HeaderList' })

export type HeaderList = typeof HeaderListSchema.infer

export const SigningRegionSchema = type('string').configure({ ref: 'SigningRegion' })

export type SigningRegion = typeof SigningRegionSchema.infer

export const ServiceNameSchema = type('string').configure({ ref: 'ServiceName' })

export type ServiceName = typeof ServiceNameSchema.infer

export const SigV4AuthorizationSchema = type({
  signingRegion: type(SigningRegionSchema).and(type('unknown').describe('The signing region.')),
  serviceName: type(ServiceNameSchema).and(
    type('unknown').describe('The service name to use while signing with Sig V4.'),
  ),
  roleArn: type(AwsArnSchema).and(type('unknown').describe('The ARN of the signing role.')),
})
  .describe(
    'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
  )
  .configure({ ref: 'SigV4Authorization' })

export type SigV4Authorization = typeof SigV4AuthorizationSchema.infer

export const HttpAuthorizationSchema = type({
  'sigv4?': type(SigV4AuthorizationSchema).and(
    type('unknown').describe(
      'Use Sig V4 authorization. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.',
    ),
  ),
})
  .describe('The authorization method used to send messages.')
  .configure({ ref: 'HttpAuthorization' })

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
})
  .describe('Send data to an HTTPS endpoint.')
  .configure({ ref: 'HttpAction' })

export type HttpAction = typeof HttpActionSchema.infer

export const ClientPropertiesSchema = type({ '[string]': StringSchema }).configure({
  ref: 'ClientProperties',
})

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
})
  .describe(
    'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
  )
  .configure({ ref: 'KafkaAction' })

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
})
  .describe('Describes an action that writes data to an Amazon OpenSearch Service domain.')
  .configure({ ref: 'OpenSearchAction' })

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
})
  .describe(
    'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  )
  .configure({ ref: 'LocationTimestamp' })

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
})
  .describe(
    'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
  )
  .configure({ ref: 'LocationAction' })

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
})
  .describe('Describes the actions associated with a rule.')
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ActionListSchema = type(type(ActionSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'ActionList' })

export type ActionList = typeof ActionListSchema.infer

export const IsDisabledSchema = type('boolean').configure({ ref: 'IsDisabled' })

export type IsDisabled = typeof IsDisabledSchema.infer

export const AwsIotSqlVersionSchema = type('string').configure({ ref: 'AwsIotSqlVersion' })

export type AwsIotSqlVersion = typeof AwsIotSqlVersionSchema.infer

export const SqlParseExceptionSchema = type('unknown').configure({ ref: 'SqlParseException' })

export type SqlParseException = typeof SqlParseExceptionSchema.infer

export const TopicRuleDestinationStatusSchema = type(
  "'ENABLED' | 'IN_PROGRESS' | 'DISABLED' | 'ERROR' | 'DELETING'",
).configure({ ref: 'TopicRuleDestinationStatus' })

export type TopicRuleDestinationStatus = typeof TopicRuleDestinationStatusSchema.infer

export const CreatedAtDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreatedAtDate' })

export type CreatedAtDate = typeof CreatedAtDateSchema.infer

export const LastUpdatedAtDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastUpdatedAtDate' })

export type LastUpdatedAtDate = typeof LastUpdatedAtDateSchema.infer

export const HttpUrlDestinationPropertiesSchema = type({
  'confirmationUrl?': type(UrlSchema).and(
    type('unknown').describe('The URL used to confirm the HTTP topic rule destination URL.'),
  ),
})
  .describe('HTTP URL destination properties.')
  .configure({ ref: 'HttpUrlDestinationProperties' })

export type HttpUrlDestinationProperties = typeof HttpUrlDestinationPropertiesSchema.infer

export const SubnetIdSchema = type('string').configure({ ref: 'SubnetId' })

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdListSchema = type(SubnetIdSchema).array().configure({ ref: 'SubnetIdList' })

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const SecurityGroupIdSchema = type('string').configure({ ref: 'SecurityGroupId' })

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupListSchema = type(SecurityGroupIdSchema)
  .array()
  .configure({ ref: 'SecurityGroupList' })

export type SecurityGroupList = typeof SecurityGroupListSchema.infer

export const VpcIdSchema = type('string').configure({ ref: 'VpcId' })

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
})
  .describe('The properties of a virtual private cloud (VPC) destination.')
  .configure({ ref: 'VpcDestinationProperties' })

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
})
  .describe('A topic rule destination.')
  .configure({ ref: 'TopicRuleDestination' })

export type TopicRuleDestination = typeof TopicRuleDestinationSchema.infer

export const CreateTopicRuleDestinationResponseSchema = type({
  'topicRuleDestination?': type(TopicRuleDestinationSchema).and(
    type('unknown').describe('The topic rule destination.'),
  ),
}).configure({ ref: 'CreateTopicRuleDestinationResponse' })

export type CreateTopicRuleDestinationResponse =
  typeof CreateTopicRuleDestinationResponseSchema.infer

export const HttpUrlDestinationConfigurationSchema = type({
  confirmationUrl: type(UrlSchema).and(
    type('unknown').describe(
      'The URL IoT uses to confirm ownership of or access to the topic rule destination URL.',
    ),
  ),
})
  .describe("HTTP URL destination configuration used by the topic rule's HTTP action.")
  .configure({ ref: 'HttpUrlDestinationConfiguration' })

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
})
  .describe('The configuration information for a virtual private cloud (VPC) destination.')
  .configure({ ref: 'VpcDestinationConfiguration' })

export type VpcDestinationConfiguration = typeof VpcDestinationConfigurationSchema.infer

export const DeleteAccountAuditConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteAccountAuditConfigurationResponse',
})

export type DeleteAccountAuditConfigurationResponse =
  typeof DeleteAccountAuditConfigurationResponseSchema.infer

export const DeleteAuditSuppressionResponseSchema = type({}).configure({
  ref: 'DeleteAuditSuppressionResponse',
})

export type DeleteAuditSuppressionResponse = typeof DeleteAuditSuppressionResponseSchema.infer

export const DeleteAuthorizerResponseSchema = type({}).configure({
  ref: 'DeleteAuthorizerResponse',
})

export type DeleteAuthorizerResponse = typeof DeleteAuthorizerResponseSchema.infer

export const DeleteConflictExceptionSchema = type('unknown').configure({
  ref: 'DeleteConflictException',
})

export type DeleteConflictException = typeof DeleteConflictExceptionSchema.infer

export const DeleteBillingGroupResponseSchema = type({}).configure({
  ref: 'DeleteBillingGroupResponse',
})

export type DeleteBillingGroupResponse = typeof DeleteBillingGroupResponseSchema.infer

export const DeleteCACertificateResponseSchema = type({})
  .describe('The output for the DeleteCACertificate operation.')
  .configure({ ref: 'DeleteCACertificateResponse' })

export type DeleteCACertificateResponse = typeof DeleteCACertificateResponseSchema.infer

export const CertificateStateExceptionSchema = type('unknown').configure({
  ref: 'CertificateStateException',
})

export type CertificateStateException = typeof CertificateStateExceptionSchema.infer

export const DeleteCustomMetricResponseSchema = type({}).configure({
  ref: 'DeleteCustomMetricResponse',
})

export type DeleteCustomMetricResponse = typeof DeleteCustomMetricResponseSchema.infer

export const DeleteDimensionResponseSchema = type({}).configure({ ref: 'DeleteDimensionResponse' })

export type DeleteDimensionResponse = typeof DeleteDimensionResponseSchema.infer

export const DeleteDomainConfigurationResponseSchema = type({}).configure({
  ref: 'DeleteDomainConfigurationResponse',
})

export type DeleteDomainConfigurationResponse = typeof DeleteDomainConfigurationResponseSchema.infer

export const DeleteDynamicThingGroupResponseSchema = type({}).configure({
  ref: 'DeleteDynamicThingGroupResponse',
})

export type DeleteDynamicThingGroupResponse = typeof DeleteDynamicThingGroupResponseSchema.infer

export const DeleteMitigationActionResponseSchema = type({}).configure({
  ref: 'DeleteMitigationActionResponse',
})

export type DeleteMitigationActionResponse = typeof DeleteMitigationActionResponseSchema.infer

export const DeleteOTAUpdateResponseSchema = type({}).configure({ ref: 'DeleteOTAUpdateResponse' })

export type DeleteOTAUpdateResponse = typeof DeleteOTAUpdateResponseSchema.infer

export const DeleteProvisioningTemplateResponseSchema = type({}).configure({
  ref: 'DeleteProvisioningTemplateResponse',
})

export type DeleteProvisioningTemplateResponse =
  typeof DeleteProvisioningTemplateResponseSchema.infer

export const DeleteProvisioningTemplateVersionResponseSchema = type({}).configure({
  ref: 'DeleteProvisioningTemplateVersionResponse',
})

export type DeleteProvisioningTemplateVersionResponse =
  typeof DeleteProvisioningTemplateVersionResponseSchema.infer

export const DeleteRegistrationCodeResponseSchema = type({})
  .describe('The output for the DeleteRegistrationCode operation.')
  .configure({ ref: 'DeleteRegistrationCodeResponse' })

export type DeleteRegistrationCodeResponse = typeof DeleteRegistrationCodeResponseSchema.infer

export const DeleteRoleAliasResponseSchema = type({}).configure({ ref: 'DeleteRoleAliasResponse' })

export type DeleteRoleAliasResponse = typeof DeleteRoleAliasResponseSchema.infer

export const DeleteScheduledAuditResponseSchema = type({}).configure({
  ref: 'DeleteScheduledAuditResponse',
})

export type DeleteScheduledAuditResponse = typeof DeleteScheduledAuditResponseSchema.infer

export const DeleteSecurityProfileResponseSchema = type({}).configure({
  ref: 'DeleteSecurityProfileResponse',
})

export type DeleteSecurityProfileResponse = typeof DeleteSecurityProfileResponseSchema.infer

export const DeleteStreamResponseSchema = type({}).configure({ ref: 'DeleteStreamResponse' })

export type DeleteStreamResponse = typeof DeleteStreamResponseSchema.infer

export const DeleteThingResponseSchema = type({})
  .describe('The output of the DeleteThing operation.')
  .configure({ ref: 'DeleteThingResponse' })

export type DeleteThingResponse = typeof DeleteThingResponseSchema.infer

export const DeleteThingGroupResponseSchema = type({}).configure({
  ref: 'DeleteThingGroupResponse',
})

export type DeleteThingGroupResponse = typeof DeleteThingGroupResponseSchema.infer

export const DeleteThingTypeResponseSchema = type({})
  .describe('The output for the DeleteThingType operation.')
  .configure({ ref: 'DeleteThingTypeResponse' })

export type DeleteThingTypeResponse = typeof DeleteThingTypeResponseSchema.infer

export const DeleteTopicRuleDestinationResponseSchema = type({}).configure({
  ref: 'DeleteTopicRuleDestinationResponse',
})

export type DeleteTopicRuleDestinationResponse =
  typeof DeleteTopicRuleDestinationResponseSchema.infer

export const DeprecateThingTypeResponseSchema = type({})
  .describe('The output for the DeprecateThingType operation.')
  .configure({ ref: 'DeprecateThingTypeResponse' })

export type DeprecateThingTypeResponse = typeof DeprecateThingTypeResponseSchema.infer

export const EnabledSchema = type('boolean').configure({ ref: 'Enabled' })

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
})
  .describe('Information about the targets to which audit notifications are sent.')
  .configure({ ref: 'AuditNotificationTarget' })

export type AuditNotificationTarget = typeof AuditNotificationTargetSchema.infer

export const AuditNotificationTargetConfigurationsSchema = type({
  '[string]': AuditNotificationTargetSchema,
}).configure({ ref: 'AuditNotificationTargetConfigurations' })

export type AuditNotificationTargetConfigurations =
  typeof AuditNotificationTargetConfigurationsSchema.infer

export const AuditCheckConfigurationSchema = type({
  'enabled?': type(EnabledSchema).and(
    type('unknown').describe('True if this audit check is enabled for this account.'),
  ),
})
  .describe('Which audit checks are enabled and disabled for this account.')
  .configure({ ref: 'AuditCheckConfiguration' })

export type AuditCheckConfiguration = typeof AuditCheckConfigurationSchema.infer

export const AuditCheckConfigurationsSchema = type({
  '[string]': AuditCheckConfigurationSchema,
}).configure({ ref: 'AuditCheckConfigurations' })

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
}).configure({ ref: 'DescribeAccountAuditConfigurationResponse' })

export type DescribeAccountAuditConfigurationResponse =
  typeof DescribeAccountAuditConfigurationResponseSchema.infer

export const FindingIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'FindingId' })

export type FindingId = typeof FindingIdSchema.infer

export const AuditTaskIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'AuditTaskId' })

export type AuditTaskId = typeof AuditTaskIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AuditFindingSeveritySchema = type("'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").configure({
  ref: 'AuditFindingSeverity',
})

export type AuditFindingSeverity = typeof AuditFindingSeveritySchema.infer

export const ResourceTypeSchema = type(
  "'DEVICE_CERTIFICATE' | 'CA_CERTIFICATE' | 'IOT_POLICY' | 'COGNITO_IDENTITY_POOL' | 'CLIENT_ID' | 'ACCOUNT_SETTINGS' | 'ROLE_ALIAS' | 'IAM_ROLE' | 'ISSUER_CERTIFICATE'",
).configure({ ref: 'ResourceType' })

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
})
  .describe('Information that identifies the noncompliant resource.')
  .configure({ ref: 'ResourceIdentifier' })

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const StringMapSchema = type({ '[string]': StringSchema }).configure({ ref: 'StringMap' })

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
})
  .describe('Information about the resource that was noncompliant with the audit check.')
  .configure({ ref: 'NonCompliantResource' })

export type NonCompliantResource = typeof NonCompliantResourceSchema.infer

export const RelatedResourceSchema = type({
  'resourceType?': type(ResourceTypeSchema).and(type('unknown').describe('The type of resource.')),
  'resourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe('Information that identifies the resource.'),
  ),
  'additionalInfo?': type(StringMapSchema).and(
    type('unknown').describe('Other information about the resource.'),
  ),
})
  .describe('Information about a related resource.')
  .configure({ ref: 'RelatedResource' })

export type RelatedResource = typeof RelatedResourceSchema.infer

export const RelatedResourcesSchema = type(RelatedResourceSchema)
  .array()
  .configure({ ref: 'RelatedResources' })

export type RelatedResources = typeof RelatedResourcesSchema.infer

export const ReasonForNonComplianceSchema = type('string').configure({
  ref: 'ReasonForNonCompliance',
})

export type ReasonForNonCompliance = typeof ReasonForNonComplianceSchema.infer

export const ReasonForNonComplianceCodeSchema = type('string').configure({
  ref: 'ReasonForNonComplianceCode',
})

export type ReasonForNonComplianceCode = typeof ReasonForNonComplianceCodeSchema.infer

export const IsSuppressedSchema = type('boolean').configure({ ref: 'IsSuppressed' })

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
})
  .describe('The findings (results) of the audit.')
  .configure({ ref: 'AuditFinding' })

export type AuditFinding = typeof AuditFindingSchema.infer

export const DescribeAuditFindingResponseSchema = type({
  'finding?': AuditFindingSchema,
}).configure({ ref: 'DescribeAuditFindingResponse' })

export type DescribeAuditFindingResponse = typeof DescribeAuditFindingResponseSchema.infer

export const AuditMitigationActionsTaskStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
).configure({ ref: 'AuditMitigationActionsTaskStatus' })

export type AuditMitigationActionsTaskStatus = typeof AuditMitigationActionsTaskStatusSchema.infer

export const TotalFindingsCountSchema = type('number.integer').configure({
  ref: 'TotalFindingsCount',
})

export type TotalFindingsCount = typeof TotalFindingsCountSchema.infer

export const FailedFindingsCountSchema = type('number.integer').configure({
  ref: 'FailedFindingsCount',
})

export type FailedFindingsCount = typeof FailedFindingsCountSchema.infer

export const SucceededFindingsCountSchema = type('number.integer').configure({
  ref: 'SucceededFindingsCount',
})

export type SucceededFindingsCount = typeof SucceededFindingsCountSchema.infer

export const SkippedFindingsCountSchema = type('number.integer').configure({
  ref: 'SkippedFindingsCount',
})

export type SkippedFindingsCount = typeof SkippedFindingsCountSchema.infer

export const CanceledFindingsCountSchema = type('number.integer').configure({
  ref: 'CanceledFindingsCount',
})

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
})
  .describe(
    'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
  )
  .configure({ ref: 'TaskStatisticsForAuditCheck' })

export type TaskStatisticsForAuditCheck = typeof TaskStatisticsForAuditCheckSchema.infer

export const AuditMitigationActionsTaskStatisticsSchema = type({
  '[string]': TaskStatisticsForAuditCheckSchema,
}).configure({ ref: 'AuditMitigationActionsTaskStatistics' })

export type AuditMitigationActionsTaskStatistics =
  typeof AuditMitigationActionsTaskStatisticsSchema.infer

export const FindingIdsSchema = type(type(FindingIdSchema).array())
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'FindingIds' })

export type FindingIds = typeof FindingIdsSchema.infer

export const ReasonForNonComplianceCodesSchema = type(
  type(ReasonForNonComplianceCodeSchema).array(),
)
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'ReasonForNonComplianceCodes' })

export type ReasonForNonComplianceCodes = typeof ReasonForNonComplianceCodesSchema.infer

export const AuditCheckToReasonCodeFilterSchema = type({
  '[string]': ReasonForNonComplianceCodesSchema,
}).configure({ ref: 'AuditCheckToReasonCodeFilter' })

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
})
  .describe(
    'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
  )
  .configure({ ref: 'AuditMitigationActionsTaskTarget' })

export type AuditMitigationActionsTaskTarget = typeof AuditMitigationActionsTaskTargetSchema.infer

export const MitigationActionNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MitigationActionName' })

export type MitigationActionName = typeof MitigationActionNameSchema.infer

export const MitigationActionNameListSchema = type(type(MitigationActionNameSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'MitigationActionNameList' })

export type MitigationActionNameList = typeof MitigationActionNameListSchema.infer

export const AuditCheckToActionsMappingSchema = type({
  '[string]': MitigationActionNameListSchema,
}).configure({ ref: 'AuditCheckToActionsMapping' })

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
})
  .describe(
    'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
  )
  .configure({ ref: 'MitigationActionParams' })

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
})
  .describe('Describes which changes should be applied as part of a mitigation action.')
  .configure({ ref: 'MitigationAction' })

export type MitigationAction = typeof MitigationActionSchema.infer

export const MitigationActionListSchema = type(MitigationActionSchema)
  .array()
  .configure({ ref: 'MitigationActionList' })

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
}).configure({ ref: 'DescribeAuditMitigationActionsTaskResponse' })

export type DescribeAuditMitigationActionsTaskResponse =
  typeof DescribeAuditMitigationActionsTaskResponseSchema.infer

export const SuppressIndefinitelySchema = type('boolean').configure({ ref: 'SuppressIndefinitely' })

export type SuppressIndefinitely = typeof SuppressIndefinitelySchema.infer

export const AuditDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'AuditDescription' })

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
}).configure({ ref: 'DescribeAuditSuppressionResponse' })

export type DescribeAuditSuppressionResponse = typeof DescribeAuditSuppressionResponseSchema.infer

export const AuditTaskStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED'",
).configure({ ref: 'AuditTaskStatus' })

export type AuditTaskStatus = typeof AuditTaskStatusSchema.infer

export const AuditTaskTypeSchema = type(
  "'ON_DEMAND_AUDIT_TASK' | 'SCHEDULED_AUDIT_TASK'",
).configure({ ref: 'AuditTaskType' })

export type AuditTaskType = typeof AuditTaskTypeSchema.infer

export const TotalChecksCountSchema = type('number.integer').configure({ ref: 'TotalChecksCount' })

export type TotalChecksCount = typeof TotalChecksCountSchema.infer

export const InProgressChecksCountSchema = type('number.integer').configure({
  ref: 'InProgressChecksCount',
})

export type InProgressChecksCount = typeof InProgressChecksCountSchema.infer

export const WaitingForDataCollectionChecksCountSchema = type('number.integer').configure({
  ref: 'WaitingForDataCollectionChecksCount',
})

export type WaitingForDataCollectionChecksCount =
  typeof WaitingForDataCollectionChecksCountSchema.infer

export const CompliantChecksCountSchema = type('number.integer').configure({
  ref: 'CompliantChecksCount',
})

export type CompliantChecksCount = typeof CompliantChecksCountSchema.infer

export const NonCompliantChecksCountSchema = type('number.integer').configure({
  ref: 'NonCompliantChecksCount',
})

export type NonCompliantChecksCount = typeof NonCompliantChecksCountSchema.infer

export const FailedChecksCountSchema = type('number.integer').configure({
  ref: 'FailedChecksCount',
})

export type FailedChecksCount = typeof FailedChecksCountSchema.infer

export const CanceledChecksCountSchema = type('number.integer').configure({
  ref: 'CanceledChecksCount',
})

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
})
  .describe('Statistics for the checks performed during the audit.')
  .configure({ ref: 'TaskStatistics' })

export type TaskStatistics = typeof TaskStatisticsSchema.infer

export const ScheduledAuditNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ScheduledAuditName' })

export type ScheduledAuditName = typeof ScheduledAuditNameSchema.infer

export const AuditCheckRunStatusSchema = type(
  "'IN_PROGRESS' | 'WAITING_FOR_DATA_COLLECTION' | 'CANCELED' | 'COMPLETED_COMPLIANT' | 'COMPLETED_NON_COMPLIANT' | 'FAILED'",
).configure({ ref: 'AuditCheckRunStatus' })

export type AuditCheckRunStatus = typeof AuditCheckRunStatusSchema.infer

export const CheckCompliantSchema = type('boolean').configure({ ref: 'CheckCompliant' })

export type CheckCompliant = typeof CheckCompliantSchema.infer

export const TotalResourcesCountSchema = type('number.integer').configure({
  ref: 'TotalResourcesCount',
})

export type TotalResourcesCount = typeof TotalResourcesCountSchema.infer

export const NonCompliantResourcesCountSchema = type('number.integer').configure({
  ref: 'NonCompliantResourcesCount',
})

export type NonCompliantResourcesCount = typeof NonCompliantResourcesCountSchema.infer

export const SuppressedNonCompliantResourcesCountSchema = type('number.integer').configure({
  ref: 'SuppressedNonCompliantResourcesCount',
})

export type SuppressedNonCompliantResourcesCount =
  typeof SuppressedNonCompliantResourcesCountSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ErrorMessage' })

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
})
  .describe('Information about the audit check.')
  .configure({ ref: 'AuditCheckDetails' })

export type AuditCheckDetails = typeof AuditCheckDetailsSchema.infer

export const AuditDetailsSchema = type({ '[string]': AuditCheckDetailsSchema }).configure({
  ref: 'AuditDetails',
})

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
}).configure({ ref: 'DescribeAuditTaskResponse' })

export type DescribeAuditTaskResponse = typeof DescribeAuditTaskResponseSchema.infer

export const AuthorizerFunctionArnSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AuthorizerFunctionArn' })

export type AuthorizerFunctionArn = typeof AuthorizerFunctionArnSchema.infer

export const TokenKeyNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TokenKeyName' })

export type TokenKeyName = typeof TokenKeyNameSchema.infer

export const PublicKeyMapSchema = type({ '[string]': KeyValueSchema }).configure({
  ref: 'PublicKeyMap',
})

export type PublicKeyMap = typeof PublicKeyMapSchema.infer

export const AuthorizerStatusSchema = type("'ACTIVE' | 'INACTIVE'").configure({
  ref: 'AuthorizerStatus',
})

export type AuthorizerStatus = typeof AuthorizerStatusSchema.infer

export const BooleanKeySchema = type('boolean').configure({ ref: 'BooleanKey' })

export type BooleanKey = typeof BooleanKeySchema.infer

export const EnableCachingForHttpSchema = type('boolean').configure({ ref: 'EnableCachingForHttp' })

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
})
  .describe('The authorizer description.')
  .configure({ ref: 'AuthorizerDescription' })

export type AuthorizerDescription = typeof AuthorizerDescriptionSchema.infer

export const DescribeAuthorizerResponseSchema = type({
  'authorizerDescription?': type(AuthorizerDescriptionSchema).and(
    type('unknown').describe('The authorizer description.'),
  ),
}).configure({ ref: 'DescribeAuthorizerResponse' })

export type DescribeAuthorizerResponse = typeof DescribeAuthorizerResponseSchema.infer

export const VersionSchema = type('number.integer').configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const BillingGroupPropertiesSchema = type({
  'billingGroupDescription?': type(BillingGroupDescriptionSchema).and(
    type('unknown').describe('The description of the billing group.'),
  ),
})
  .describe('The properties of a billing group.')
  .configure({ ref: 'BillingGroupProperties' })

export type BillingGroupProperties = typeof BillingGroupPropertiesSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationDate' })

export type CreationDate = typeof CreationDateSchema.infer

export const BillingGroupMetadataSchema = type({
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date the billing group was created.'),
  ),
})
  .describe('Additional information about the billing group.')
  .configure({ ref: 'BillingGroupMetadata' })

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
}).configure({ ref: 'DescribeBillingGroupResponse' })

export type DescribeBillingGroupResponse = typeof DescribeBillingGroupResponseSchema.infer

export const CACertificateStatusSchema = type("'ACTIVE' | 'INACTIVE'").configure({
  ref: 'CACertificateStatus',
})

export type CACertificateStatus = typeof CACertificateStatusSchema.infer

export const AutoRegistrationStatusSchema = type("'ENABLE' | 'DISABLE'").configure({
  ref: 'AutoRegistrationStatus',
})

export type AutoRegistrationStatus = typeof AutoRegistrationStatusSchema.infer

export const CustomerVersionSchema = type('number.integer >= 1').configure({
  ref: 'CustomerVersion',
})

export type CustomerVersion = typeof CustomerVersionSchema.infer

export const GenerationIdSchema = type('string').configure({ ref: 'GenerationId' })

export type GenerationId = typeof GenerationIdSchema.infer

export const CertificateValiditySchema = type({
  'notBefore?': type(DateTypeSchema).and(
    type('unknown').describe('The certificate is not valid before this date.'),
  ),
  'notAfter?': type(DateTypeSchema).and(
    type('unknown').describe('The certificate is not valid after this date.'),
  ),
})
  .describe('When the certificate is valid.')
  .configure({ ref: 'CertificateValidity' })

export type CertificateValidity = typeof CertificateValiditySchema.infer

export const CertificateModeSchema = type("'DEFAULT' | 'SNI_ONLY'").configure({
  ref: 'CertificateMode',
})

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
})
  .describe('Describes a CA certificate.')
  .configure({ ref: 'CACertificateDescription' })

export type CACertificateDescription = typeof CACertificateDescriptionSchema.infer

export const TemplateBodySchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'TemplateBody' })

export type TemplateBody = typeof TemplateBodySchema.infer

export const RegistrationConfigSchema = type({
  'templateBody?': type(TemplateBodySchema).and(type('unknown').describe('The template body.')),
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The ARN of the role.')),
  'templateName?': type(TemplateNameSchema).and(
    type('unknown').describe('The name of the provisioning template.'),
  ),
})
  .describe('The registration configuration.')
  .configure({ ref: 'RegistrationConfig' })

export type RegistrationConfig = typeof RegistrationConfigSchema.infer

export const DescribeCACertificateResponseSchema = type({
  'certificateDescription?': type(CACertificateDescriptionSchema).and(
    type('unknown').describe('The CA certificate description.'),
  ),
  'registrationConfig?': type(RegistrationConfigSchema).and(
    type('unknown').describe('Information about the registration configuration.'),
  ),
})
  .describe('The output from the DescribeCACertificate operation.')
  .configure({ ref: 'DescribeCACertificateResponse' })

export type DescribeCACertificateResponse = typeof DescribeCACertificateResponseSchema.infer

export const CertificateStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'REVOKED' | 'PENDING_TRANSFER' | 'REGISTER_INACTIVE' | 'PENDING_ACTIVATION'",
).configure({ ref: 'CertificateStatus' })

export type CertificateStatus = typeof CertificateStatusSchema.infer

export const MessageSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Message' })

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
})
  .describe('Data used to transfer a certificate to an Amazon Web Services account.')
  .configure({ ref: 'TransferData' })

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
})
  .describe('Describes a certificate.')
  .configure({ ref: 'CertificateDescription' })

export type CertificateDescription = typeof CertificateDescriptionSchema.infer

export const DescribeCertificateResponseSchema = type({
  'certificateDescription?': type(CertificateDescriptionSchema).and(
    type('unknown').describe('The description of the certificate.'),
  ),
})
  .describe('The output of the DescribeCertificate operation.')
  .configure({ ref: 'DescribeCertificateResponse' })

export type DescribeCertificateResponse = typeof DescribeCertificateResponseSchema.infer

export const CustomMetricTypeSchema = type(
  "'string-list' | 'ip-address-list' | 'number-list' | 'number'",
).configure({ ref: 'CustomMetricType' })

export type CustomMetricType = typeof CustomMetricTypeSchema.infer

export const CustomMetricDisplayNameSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'CustomMetricDisplayName' })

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
}).configure({ ref: 'DescribeCustomMetricResponse' })

export type DescribeCustomMetricResponse = typeof DescribeCustomMetricResponseSchema.infer

export const DescribeDefaultAuthorizerResponseSchema = type({
  'authorizerDescription?': type(AuthorizerDescriptionSchema).and(
    type('unknown').describe("The default authorizer's description."),
  ),
}).configure({ ref: 'DescribeDefaultAuthorizerResponse' })

export type DescribeDefaultAuthorizerResponse = typeof DescribeDefaultAuthorizerResponseSchema.infer

export const MitigationActionsTaskIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MitigationActionsTaskId' })

export type MitigationActionsTaskId = typeof MitigationActionsTaskIdSchema.infer

export const DetectMitigationActionsTaskStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCESSFUL' | 'FAILED' | 'CANCELED'",
).configure({ ref: 'DetectMitigationActionsTaskStatus' })

export type DetectMitigationActionsTaskStatus = typeof DetectMitigationActionsTaskStatusSchema.infer

export const ViolationIdSchema = type('string')
  .and(/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ViolationId' })

export type ViolationId = typeof ViolationIdSchema.infer

export const TargetViolationIdsForDetectMitigationActionsSchema = type(
  type(ViolationIdSchema).array(),
)
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'TargetViolationIdsForDetectMitigationActions' })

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
})
  .describe(' The target of a mitigation action task. ')
  .configure({ ref: 'DetectMitigationActionsTaskTarget' })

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
})
  .describe(' Specifies the time period of which violation events occurred between. ')
  .configure({ ref: 'ViolationEventOccurrenceRange' })

export type ViolationEventOccurrenceRange = typeof ViolationEventOccurrenceRangeSchema.infer

export const PrimitiveBooleanSchema = type('boolean').configure({ ref: 'PrimitiveBoolean' })

export type PrimitiveBoolean = typeof PrimitiveBooleanSchema.infer

export const GenericLongValueSchema = type('number.integer').configure({ ref: 'GenericLongValue' })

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
})
  .describe(' The statistics of a mitigation action task. ')
  .configure({ ref: 'DetectMitigationActionsTaskStatistics' })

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
})
  .describe(' The summary of the mitigation action tasks. ')
  .configure({ ref: 'DetectMitigationActionsTaskSummary' })

export type DetectMitigationActionsTaskSummary =
  typeof DetectMitigationActionsTaskSummarySchema.infer

export const DescribeDetectMitigationActionsTaskResponseSchema = type({
  'taskSummary?': type(DetectMitigationActionsTaskSummarySchema).and(
    type('unknown').describe(' The description of a task. '),
  ),
}).configure({ ref: 'DescribeDetectMitigationActionsTaskResponse' })

export type DescribeDetectMitigationActionsTaskResponse =
  typeof DescribeDetectMitigationActionsTaskResponseSchema.infer

export const DimensionTypeSchema = type("'TOPIC_FILTER'").configure({ ref: 'DimensionType' })

export type DimensionType = typeof DimensionTypeSchema.infer

export const DimensionStringValuesSchema = type(type(DimensionStringValueSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'DimensionStringValues' })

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
}).configure({ ref: 'DescribeDimensionResponse' })

export type DescribeDimensionResponse = typeof DescribeDimensionResponseSchema.infer

export const ReservedDomainConfigurationNameSchema = type('string')
  .and(/[\w.:-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ReservedDomainConfigurationName' })

export type ReservedDomainConfigurationName = typeof ReservedDomainConfigurationNameSchema.infer

export const DomainNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
  .configure({ ref: 'DomainName' })

export type DomainName = typeof DomainNameSchema.infer

export const ServerCertificateStatusSchema = type("'INVALID' | 'VALID'").configure({
  ref: 'ServerCertificateStatus',
})

export type ServerCertificateStatus = typeof ServerCertificateStatusSchema.infer

export const ServerCertificateStatusDetailSchema = type('string').configure({
  ref: 'ServerCertificateStatusDetail',
})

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
})
  .describe('An object that contains information about a server certificate.')
  .configure({ ref: 'ServerCertificateSummary' })

export type ServerCertificateSummary = typeof ServerCertificateSummarySchema.infer

export const ServerCertificatesSchema = type(ServerCertificateSummarySchema)
  .array()
  .configure({ ref: 'ServerCertificates' })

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
})
  .describe('An object that specifies the authorization service for a domain.')
  .configure({ ref: 'AuthorizerConfig' })

export type AuthorizerConfig = typeof AuthorizerConfigSchema.infer

export const DomainConfigurationStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'DomainConfigurationStatus',
})

export type DomainConfigurationStatus = typeof DomainConfigurationStatusSchema.infer

export const ServiceTypeSchema = type("'DATA' | 'CREDENTIAL_PROVIDER' | 'JOBS'").configure({
  ref: 'ServiceType',
})

export type ServiceType = typeof ServiceTypeSchema.infer

export const DomainTypeSchema = type("'ENDPOINT' | 'AWS_MANAGED' | 'CUSTOMER_MANAGED'").configure({
  ref: 'DomainType',
})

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
}).configure({ ref: 'DescribeDomainConfigurationResponse' })

export type DescribeDomainConfigurationResponse =
  typeof DescribeDomainConfigurationResponseSchema.infer

export const EndpointAddressSchema = type('string').configure({ ref: 'EndpointAddress' })

export type EndpointAddress = typeof EndpointAddressSchema.infer

export const DescribeEndpointResponseSchema = type({
  'endpointAddress?': type(EndpointAddressSchema).and(
    type('unknown').describe(
      'The endpoint. The format of the endpoint is as follows: <i>identifier</i>.iot.<i>region</i>.amazonaws.com.',
    ),
  ),
})
  .describe('The output from the DescribeEndpoint operation.')
  .configure({ ref: 'DescribeEndpointResponse' })

export type DescribeEndpointResponse = typeof DescribeEndpointResponseSchema.infer

export const ConfigurationSchema = type({
  'Enabled?': type(EnabledSchema).and(
    type('unknown').describe('True to enable the configuration.'),
  ),
})
  .describe('Configuration.')
  .configure({ ref: 'Configuration' })

export type Configuration = typeof ConfigurationSchema.infer

export const EventConfigurationsSchema = type({ '[string]': ConfigurationSchema }).configure({
  ref: 'EventConfigurations',
})

export type EventConfigurations = typeof EventConfigurationsSchema.infer

export const LastModifiedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastModifiedDate' })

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
}).configure({ ref: 'DescribeEventConfigurationsResponse' })

export type DescribeEventConfigurationsResponse =
  typeof DescribeEventConfigurationsResponseSchema.infer

export const AggregationTypeSchema = type({
  name: type(AggregationTypeNameSchema).and(
    type('unknown').describe('The name of the aggregation type.'),
  ),
  'values?': type(AggregationTypeValuesSchema).and(
    type('unknown').describe('A list of the values of aggregation types.'),
  ),
})
  .describe('The type of aggregation queries.')
  .configure({ ref: 'AggregationType' })

export type AggregationType = typeof AggregationTypeSchema.infer

export const FleetMetricPeriodSchema = type(
  'number.integer >= 60 & number.integer <= 86400',
).configure({ ref: 'FleetMetricPeriod' })

export type FleetMetricPeriod = typeof FleetMetricPeriodSchema.infer

export const AggregationFieldSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'AggregationField' })

export type AggregationField = typeof AggregationFieldSchema.infer

export const FleetMetricDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'FleetMetricDescription' })

export type FleetMetricDescription = typeof FleetMetricDescriptionSchema.infer

export const FleetMetricUnitSchema = type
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
  .configure({ ref: 'FleetMetricUnit' })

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
}).configure({ ref: 'DescribeFleetMetricResponse' })

export type DescribeFleetMetricResponse = typeof DescribeFleetMetricResponseSchema.infer

export const IndexStatusSchema = type("'ACTIVE' | 'BUILDING' | 'REBUILDING'").configure({
  ref: 'IndexStatus',
})

export type IndexStatus = typeof IndexStatusSchema.infer

export const IndexSchemaSchema = type('string').configure({ ref: 'IndexSchema' })

export type IndexSchema = typeof IndexSchemaSchema.infer

export const DescribeIndexResponseSchema = type({
  'indexName?': type(IndexNameSchema).and(type('unknown').describe('The index name.')),
  'indexStatus?': type(IndexStatusSchema).and(type('unknown').describe('The index status.')),
  'schema?': type(IndexSchemaSchema).and(
    type('unknown').describe(
      '<p>Contains a value that specifies the type of indexing performed. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains only registry data.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry data and shadow data.</p> </li> <li> <p>REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains registry data and thing connectivity status data.</p> </li> <li> <p>REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS - Your thing index contains registry data, shadow data, and thing connectivity status data.</p> </li> <li> <p>MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_GetIndexingConfiguration.html">GetIndexingConfiguration</a>.</p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'DescribeIndexResponse' })

export type DescribeIndexResponse = typeof DescribeIndexResponseSchema.infer

export const JobDocumentSourceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))
  .configure({ ref: 'JobDocumentSource' })

export type JobDocumentSource = typeof JobDocumentSourceSchema.infer

export const TargetSelectionSchema = type("'CONTINUOUS' | 'SNAPSHOT'").configure({
  ref: 'TargetSelection',
})

export type TargetSelection = typeof TargetSelectionSchema.infer

export const JobStatusSchema = type(
  "'IN_PROGRESS' | 'CANCELED' | 'COMPLETED' | 'DELETION_IN_PROGRESS' | 'SCHEDULED'",
).configure({ ref: 'JobStatus' })

export type JobStatus = typeof JobStatusSchema.infer

export const ForcedSchema = type('boolean').configure({ ref: 'Forced' })

export type Forced = typeof ForcedSchema.infer

export const ReasonCodeSchema = type('string')
  .and(/[\p{Upper}\p{Digit}_]+/u)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ReasonCode' })

export type ReasonCode = typeof ReasonCodeSchema.infer

export const CommentSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const JobTargetsSchema = type(type(TargetArnSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'JobTargets' })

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
})
  .describe('Configuration for pre-signed S3 URLs.')
  .configure({ ref: 'PresignedUrlConfig' })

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
})
  .describe('Allows you to create a staged rollout of a job.')
  .configure({ ref: 'JobExecutionsRolloutConfig' })

export type JobExecutionsRolloutConfig = typeof JobExecutionsRolloutConfigSchema.infer

export const AbortConfigSchema = type({
  criteriaList: type(AbortCriteriaListSchema).and(
    type('unknown').describe('The list of criteria that determine when and how to abort the job.'),
  ),
})
  .describe('The criteria that determine when and how a job abort takes place.')
  .configure({ ref: 'AbortConfig' })

export type AbortConfig = typeof AbortConfigSchema.infer

export const ProcessingTargetNameSchema = type('string').configure({ ref: 'ProcessingTargetName' })

export type ProcessingTargetName = typeof ProcessingTargetNameSchema.infer

export const ProcessingTargetNameListSchema = type(ProcessingTargetNameSchema)
  .array()
  .configure({ ref: 'ProcessingTargetNameList' })

export type ProcessingTargetNameList = typeof ProcessingTargetNameListSchema.infer

export const CanceledThingsSchema = type('number.integer').configure({ ref: 'CanceledThings' })

export type CanceledThings = typeof CanceledThingsSchema.infer

export const SucceededThingsSchema = type('number.integer').configure({ ref: 'SucceededThings' })

export type SucceededThings = typeof SucceededThingsSchema.infer

export const FailedThingsSchema = type('number.integer').configure({ ref: 'FailedThings' })

export type FailedThings = typeof FailedThingsSchema.infer

export const RejectedThingsSchema = type('number.integer').configure({ ref: 'RejectedThings' })

export type RejectedThings = typeof RejectedThingsSchema.infer

export const QueuedThingsSchema = type('number.integer').configure({ ref: 'QueuedThings' })

export type QueuedThings = typeof QueuedThingsSchema.infer

export const InProgressThingsSchema = type('number.integer').configure({ ref: 'InProgressThings' })

export type InProgressThings = typeof InProgressThingsSchema.infer

export const RemovedThingsSchema = type('number.integer').configure({ ref: 'RemovedThings' })

export type RemovedThings = typeof RemovedThingsSchema.infer

export const TimedOutThingsSchema = type('number.integer').configure({ ref: 'TimedOutThings' })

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
})
  .describe('The job process details.')
  .configure({ ref: 'JobProcessDetails' })

export type JobProcessDetails = typeof JobProcessDetailsSchema.infer

export const TimeoutConfigSchema = type({
  'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
    type('unknown').describe(
      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
    ),
  ),
})
  .describe(
    'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  )
  .configure({ ref: 'TimeoutConfig' })

export type TimeoutConfig = typeof TimeoutConfigSchema.infer

export const NamespaceIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .configure({ ref: 'NamespaceId' })

export type NamespaceId = typeof NamespaceIdSchema.infer

export const JobExecutionsRetryConfigSchema = type({
  criteriaList: type(RetryCriteriaListSchema).and(
    type('unknown').describe(
      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
    ),
  ),
})
  .describe(
    'The configuration that determines how many retries are allowed for each failure type for a job.',
  )
  .configure({ ref: 'JobExecutionsRetryConfig' })

export type JobExecutionsRetryConfig = typeof JobExecutionsRetryConfigSchema.infer

export const ParameterMapSchema = type({ '[string]': ParameterValueSchema }).configure({
  ref: 'ParameterMap',
})

export type ParameterMap = typeof ParameterMapSchema.infer

export const BooleanWrapperObjectSchema = type('boolean').configure({ ref: 'BooleanWrapperObject' })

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
})
  .describe(
    'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
  )
  .configure({ ref: 'SchedulingConfig' })

export type SchedulingConfig = typeof SchedulingConfigSchema.infer

export const ScheduledJobRolloutSchema = type({
  'startTime?': type(StringDateTimeSchema).and(
    type('unknown').describe(
      'Displays the start times of the next seven maintenance window occurrences.',
    ),
  ),
})
  .describe('Displays the next seven maintenance window occurrences and their start times.')
  .configure({ ref: 'ScheduledJobRollout' })

export type ScheduledJobRollout = typeof ScheduledJobRolloutSchema.infer

export const ScheduledJobRolloutListSchema = type(ScheduledJobRolloutSchema)
  .array()
  .configure({ ref: 'ScheduledJobRolloutList' })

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
})
  .describe('The <code>Job</code> object contains details about a job.')
  .configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const DescribeJobResponseSchema = type({
  'documentSource?': type(JobDocumentSourceSchema).and(
    type('unknown').describe('An S3 link to the job document.'),
  ),
  'job?': type(JobSchema).and(type('unknown').describe('Information about the job.')),
}).configure({ ref: 'DescribeJobResponse' })

export type DescribeJobResponse = typeof DescribeJobResponseSchema.infer

export const JobExecutionStatusSchema = type(
  "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
).configure({ ref: 'JobExecutionStatus' })

export type JobExecutionStatus = typeof JobExecutionStatusSchema.infer

export const DetailsMapSchema = type({ '[string]': DetailsValueSchema }).configure({
  ref: 'DetailsMap',
})

export type DetailsMap = typeof DetailsMapSchema.infer

export const JobExecutionStatusDetailsSchema = type({
  'detailsMap?': type(DetailsMapSchema).and(type('unknown').describe('The job execution status.')),
})
  .describe('Details of the job execution status.')
  .configure({ ref: 'JobExecutionStatusDetails' })

export type JobExecutionStatusDetails = typeof JobExecutionStatusDetailsSchema.infer

export const ExecutionNumberSchema = type('number.integer').configure({ ref: 'ExecutionNumber' })

export type ExecutionNumber = typeof ExecutionNumberSchema.infer

export const VersionNumberSchema = type('number.integer').configure({ ref: 'VersionNumber' })

export type VersionNumber = typeof VersionNumberSchema.infer

export const ApproximateSecondsBeforeTimedOutSchema = type('number.integer').configure({
  ref: 'ApproximateSecondsBeforeTimedOut',
})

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
})
  .describe('The job execution object represents the execution of a job on a particular device.')
  .configure({ ref: 'JobExecution' })

export type JobExecution = typeof JobExecutionSchema.infer

export const DescribeJobExecutionResponseSchema = type({
  'execution?': type(JobExecutionSchema).and(
    type('unknown').describe('Information about the job execution.'),
  ),
}).configure({ ref: 'DescribeJobExecutionResponse' })

export type DescribeJobExecutionResponse = typeof DescribeJobExecutionResponseSchema.infer

export const JobDocumentSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
  .configure({ ref: 'JobDocument' })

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
}).configure({ ref: 'DescribeJobTemplateResponse' })

export type DescribeJobTemplateResponse = typeof DescribeJobTemplateResponseSchema.infer

export const ManagedJobTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ManagedJobTemplateName' })

export type ManagedJobTemplateName = typeof ManagedJobTemplateNameSchema.infer

export const ManagedTemplateVersionSchema = type('string')
  .and(/^[1-9]+.[0-9]+/)
  .configure({ ref: 'ManagedTemplateVersion' })

export type ManagedTemplateVersion = typeof ManagedTemplateVersionSchema.infer

export const EnvironmentSchema = type('string')
  .and(/[^\p{C}]+/u)
  .configure({ ref: 'Environment' })

export type Environment = typeof EnvironmentSchema.infer

export const EnvironmentsSchema = type(EnvironmentSchema).array().configure({ ref: 'Environments' })

export type Environments = typeof EnvironmentsSchema.infer

export const ParameterKeySchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ParameterKey' })

export type ParameterKey = typeof ParameterKeySchema.infer

export const RegexSchema = type('string').configure({ ref: 'Regex' })

export type Regex = typeof RegexSchema.infer

export const ExampleSchema = type('string')
  .and(/[^\p{C}]+/u)
  .configure({ ref: 'Example' })

export type Example = typeof ExampleSchema.infer

export const OptionalSchema = type('boolean').configure({ ref: 'Optional' })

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
})
  .describe(
    "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
  )
  .configure({ ref: 'DocumentParameter' })

export type DocumentParameter = typeof DocumentParameterSchema.infer

export const DocumentParametersSchema = type(DocumentParameterSchema)
  .array()
  .configure({ ref: 'DocumentParameters' })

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
}).configure({ ref: 'DescribeManagedJobTemplateResponse' })

export type DescribeManagedJobTemplateResponse =
  typeof DescribeManagedJobTemplateResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const MitigationActionTypeSchema = type(
  "'UPDATE_DEVICE_CERTIFICATE' | 'UPDATE_CA_CERTIFICATE' | 'ADD_THINGS_TO_THING_GROUP' | 'REPLACE_DEFAULT_POLICY_VERSION' | 'ENABLE_IOT_LOGGING' | 'PUBLISH_FINDING_TO_SNS'",
).configure({ ref: 'MitigationActionType' })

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
}).configure({ ref: 'DescribeMitigationActionResponse' })

export type DescribeMitigationActionResponse = typeof DescribeMitigationActionResponseSchema.infer

export const TemplateDescriptionSchema = type('string')
  .and(/[^\p{C}]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TemplateDescription' })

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
})
  .describe('Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.')
  .configure({ ref: 'ProvisioningHook' })

export type ProvisioningHook = typeof ProvisioningHookSchema.infer

export const TemplateTypeSchema = type("'FLEET_PROVISIONING' | 'JITP'").configure({
  ref: 'TemplateType',
})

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
}).configure({ ref: 'DescribeProvisioningTemplateResponse' })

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
}).configure({ ref: 'DescribeProvisioningTemplateVersionResponse' })

export type DescribeProvisioningTemplateVersionResponse =
  typeof DescribeProvisioningTemplateVersionResponseSchema.infer

export const CredentialDurationSecondsSchema = type(
  'number.integer >= 900 & number.integer <= 43200',
).configure({ ref: 'CredentialDurationSeconds' })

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
})
  .describe('Role alias description.')
  .configure({ ref: 'RoleAliasDescription' })

export type RoleAliasDescription = typeof RoleAliasDescriptionSchema.infer

export const DescribeRoleAliasResponseSchema = type({
  'roleAliasDescription?': type(RoleAliasDescriptionSchema).and(
    type('unknown').describe('The role alias description.'),
  ),
}).configure({ ref: 'DescribeRoleAliasResponse' })

export type DescribeRoleAliasResponse = typeof DescribeRoleAliasResponseSchema.infer

export const AuditFrequencySchema = type("'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY'").configure({
  ref: 'AuditFrequency',
})

export type AuditFrequency = typeof AuditFrequencySchema.infer

export const DayOfMonthSchema = type('string')
  .and(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
  .configure({ ref: 'DayOfMonth' })

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const DayOfWeekSchema = type(
  "'SUN' | 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT'",
).configure({ ref: 'DayOfWeek' })

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const TargetAuditCheckNamesSchema = type(AuditCheckNameSchema)
  .array()
  .configure({ ref: 'TargetAuditCheckNames' })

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
}).configure({ ref: 'DescribeScheduledAuditResponse' })

export type DescribeScheduledAuditResponse = typeof DescribeScheduledAuditResponseSchema.infer

export const SecurityProfileDescriptionSchema = type('string')
  .and(/[\p{Graph}\x20]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'SecurityProfileDescription' })

export type SecurityProfileDescription = typeof SecurityProfileDescriptionSchema.infer

export const BehaviorsSchema = type(type(BehaviorSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'Behaviors' })

export type Behaviors = typeof BehaviorsSchema.infer

export const AlertTargetsSchema = type({ '[string]': AlertTargetSchema }).configure({
  ref: 'AlertTargets',
})

export type AlertTargets = typeof AlertTargetsSchema.infer

export const AdditionalMetricsToRetainListSchema = type(BehaviorMetricSchema)
  .array()
  .configure({ ref: 'AdditionalMetricsToRetainList' })

export type AdditionalMetricsToRetainList = typeof AdditionalMetricsToRetainListSchema.infer

export const AdditionalMetricsToRetainV2ListSchema = type(MetricToRetainSchema)
  .array()
  .configure({ ref: 'AdditionalMetricsToRetainV2List' })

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
}).configure({ ref: 'DescribeSecurityProfileResponse' })

export type DescribeSecurityProfileResponse = typeof DescribeSecurityProfileResponseSchema.infer

export const StreamFilesSchema = type(type(StreamFileSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'StreamFiles' })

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
})
  .describe('Information about a stream.')
  .configure({ ref: 'StreamInfo' })

export type StreamInfo = typeof StreamInfoSchema.infer

export const DescribeStreamResponseSchema = type({
  'streamInfo?': type(StreamInfoSchema).and(
    type('unknown').describe('Information about the stream.'),
  ),
}).configure({ ref: 'DescribeStreamResponse' })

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
})
  .describe('The output from the DescribeThing operation.')
  .configure({ ref: 'DescribeThingResponse' })

export type DescribeThingResponse = typeof DescribeThingResponseSchema.infer

export const ThingGroupPropertiesSchema = type({
  'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
    type('unknown').describe('The thing group description.'),
  ),
  'attributePayload?': type(AttributePayloadSchema).and(
    type('unknown').describe('The thing group attributes in JSON format.'),
  ),
})
  .describe('Thing group properties.')
  .configure({ ref: 'ThingGroupProperties' })

export type ThingGroupProperties = typeof ThingGroupPropertiesSchema.infer

export const GroupNameAndArnSchema = type({
  'groupName?': type(ThingGroupNameSchema).and(type('unknown').describe('The group name.')),
  'groupArn?': type(ThingGroupArnSchema).and(type('unknown').describe('The group ARN.')),
})
  .describe('The name and ARN of a group.')
  .configure({ ref: 'GroupNameAndArn' })

export type GroupNameAndArn = typeof GroupNameAndArnSchema.infer

export const ThingGroupNameAndArnListSchema = type(GroupNameAndArnSchema)
  .array()
  .configure({ ref: 'ThingGroupNameAndArnList' })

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
})
  .describe('Thing group metadata.')
  .configure({ ref: 'ThingGroupMetadata' })

export type ThingGroupMetadata = typeof ThingGroupMetadataSchema.infer

export const DynamicGroupStatusSchema = type("'ACTIVE' | 'BUILDING' | 'REBUILDING'").configure({
  ref: 'DynamicGroupStatus',
})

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
}).configure({ ref: 'DescribeThingGroupResponse' })

export type DescribeThingGroupResponse = typeof DescribeThingGroupResponseSchema.infer

export const TaskIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: 'TaskId' })

export type TaskId = typeof TaskIdSchema.infer

export const RegistryS3BucketNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RegistryS3BucketName' })

export type RegistryS3BucketName = typeof RegistryS3BucketNameSchema.infer

export const RegistryS3KeyNameSchema = type('string')
  .and(/[a-zA-Z0-9!_.*'()-\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'RegistryS3KeyName' })

export type RegistryS3KeyName = typeof RegistryS3KeyNameSchema.infer

export const StatusSchema = type(
  "'InProgress' | 'Completed' | 'Failed' | 'Cancelled' | 'Cancelling'",
).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const CountSchema = type('number.integer').configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100').configure({
  ref: 'Percentage',
})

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
}).configure({ ref: 'DescribeThingRegistrationTaskResponse' })

export type DescribeThingRegistrationTaskResponse =
  typeof DescribeThingRegistrationTaskResponseSchema.infer

export const ThingTypePropertiesSchema = type({
  'thingTypeDescription?': type(ThingTypeDescriptionSchema).and(
    type('unknown').describe('The description of the thing type.'),
  ),
  'searchableAttributes?': type(SearchableAttributesSchema).and(
    type('unknown').describe('A list of searchable thing attribute names.'),
  ),
})
  .describe(
    'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
  )
  .configure({ ref: 'ThingTypeProperties' })

export type ThingTypeProperties = typeof ThingTypePropertiesSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const DeprecationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DeprecationDate' })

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
})
  .describe(
    'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
  )
  .configure({ ref: 'ThingTypeMetadata' })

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
})
  .describe('The output for the DescribeThingType operation.')
  .configure({ ref: 'DescribeThingTypeResponse' })

export type DescribeThingTypeResponse = typeof DescribeThingTypeResponseSchema.infer

export const DetachSecurityProfileResponseSchema = type({}).configure({
  ref: 'DetachSecurityProfileResponse',
})

export type DetachSecurityProfileResponse = typeof DetachSecurityProfileResponseSchema.infer

export const DetachThingPrincipalResponseSchema = type({})
  .describe('The output from the DetachThingPrincipal operation.')
  .configure({ ref: 'DetachThingPrincipalResponse' })

export type DetachThingPrincipalResponse = typeof DetachThingPrincipalResponseSchema.infer

export const ModelStatusSchema = type("'PENDING_BUILD' | 'ACTIVE' | 'EXPIRED'").configure({
  ref: 'ModelStatus',
})

export type ModelStatus = typeof ModelStatusSchema.infer

export const DataCollectionPercentageSchema = type('number >= 0 & number <= 100').configure({
  ref: 'DataCollectionPercentage',
})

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
})
  .describe(' The summary of an ML Detect behavior model. ')
  .configure({ ref: 'BehaviorModelTrainingSummary' })

export type BehaviorModelTrainingSummary = typeof BehaviorModelTrainingSummarySchema.infer

export const BehaviorModelTrainingSummariesSchema = type(BehaviorModelTrainingSummarySchema)
  .array()
  .configure({ ref: 'BehaviorModelTrainingSummaries' })

export type BehaviorModelTrainingSummaries = typeof BehaviorModelTrainingSummariesSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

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
}).configure({ ref: 'GetBehaviorModelTrainingSummariesResponse' })

export type GetBehaviorModelTrainingSummariesResponse =
  typeof GetBehaviorModelTrainingSummariesResponseSchema.infer

export const BucketKeyValueSchema = type('string').configure({ ref: 'BucketKeyValue' })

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
})
  .describe('A count of documents that meets a specific aggregation criteria.')
  .configure({ ref: 'Bucket' })

export type Bucket = typeof BucketSchema.infer

export const BucketsSchema = type(BucketSchema).array().configure({ ref: 'Buckets' })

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
}).configure({ ref: 'GetBucketsAggregationResponse' })

export type GetBucketsAggregationResponse = typeof GetBucketsAggregationResponseSchema.infer

export const MaxBucketsSchema = type('number.integer >= 1 & number.integer <= 10000').configure({
  ref: 'MaxBuckets',
})

export type MaxBuckets = typeof MaxBucketsSchema.infer

export const TermsAggregationSchema = type({
  'maxBuckets?': type(MaxBucketsSchema).and(
    type('unknown').describe('The number of buckets to return in the response. Default to 10.'),
  ),
})
  .describe(
    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
  )
  .configure({ ref: 'TermsAggregation' })

export type TermsAggregation = typeof TermsAggregationSchema.infer

export const GetCardinalityResponseSchema = type({
  'cardinality?': type(CountSchema).and(
    type('unknown').describe('The approximate count of unique values that match the query.'),
  ),
}).configure({ ref: 'GetCardinalityResponse' })

export type GetCardinalityResponse = typeof GetCardinalityResponseSchema.infer

export const EffectivePolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
  'policyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The IAM policy document.'),
  ),
})
  .describe('The policy that has the effect on the authorization results.')
  .configure({ ref: 'EffectivePolicy' })

export type EffectivePolicy = typeof EffectivePolicySchema.infer

export const EffectivePoliciesSchema = type(EffectivePolicySchema)
  .array()
  .configure({ ref: 'EffectivePolicies' })

export type EffectivePolicies = typeof EffectivePoliciesSchema.infer

export const GetEffectivePoliciesResponseSchema = type({
  'effectivePolicies?': type(EffectivePoliciesSchema).and(
    type('unknown').describe('The effective policies.'),
  ),
}).configure({ ref: 'GetEffectivePoliciesResponse' })

export type GetEffectivePoliciesResponse = typeof GetEffectivePoliciesResponseSchema.infer

export const ThingIndexingModeSchema = type("'OFF' | 'REGISTRY' | 'REGISTRY_AND_SHADOW'").configure(
  { ref: 'ThingIndexingMode' },
)

export type ThingIndexingMode = typeof ThingIndexingModeSchema.infer

export const ThingConnectivityIndexingModeSchema = type("'OFF' | 'STATUS'").configure({
  ref: 'ThingConnectivityIndexingMode',
})

export type ThingConnectivityIndexingMode = typeof ThingConnectivityIndexingModeSchema.infer

export const DeviceDefenderIndexingModeSchema = type("'OFF' | 'VIOLATIONS'").configure({
  ref: 'DeviceDefenderIndexingMode',
})

export type DeviceDefenderIndexingMode = typeof DeviceDefenderIndexingModeSchema.infer

export const NamedShadowIndexingModeSchema = type("'OFF' | 'ON'").configure({
  ref: 'NamedShadowIndexingMode',
})

export type NamedShadowIndexingMode = typeof NamedShadowIndexingModeSchema.infer

export const FieldNameSchema = type('string').configure({ ref: 'FieldName' })

export type FieldName = typeof FieldNameSchema.infer

export const FieldTypeSchema = type("'Number' | 'String' | 'Boolean'").configure({
  ref: 'FieldType',
})

export type FieldType = typeof FieldTypeSchema.infer

export const FieldSchema = type({
  'name?': type(FieldNameSchema).and(type('unknown').describe('The name of the field.')),
  'type?': type(FieldTypeSchema).and(type('unknown').describe('The data type of the field.')),
})
  .describe('Describes the name and data type at a field.')
  .configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const FieldsSchema = type(FieldSchema).array().configure({ ref: 'Fields' })

export type Fields = typeof FieldsSchema.infer

export const ShadowNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ShadowName' })

export type ShadowName = typeof ShadowNameSchema.infer

export const NamedShadowNamesFilterSchema = type(ShadowNameSchema)
  .array()
  .configure({ ref: 'NamedShadowNamesFilter' })

export type NamedShadowNamesFilter = typeof NamedShadowNamesFilterSchema.infer

export const IndexingFilterSchema = type({
  'namedShadowNames?': type(NamedShadowNamesFilterSchema).and(
    type('unknown').describe(
      'The shadow names that you select to index. The default maximum number of shadow names for indexing is 10. To increase the limit, see <a href="https://docs.aws.amazon.com/general/latest/gr/iot_device_management.html#fleet-indexing-limits">Amazon Web Services IoT Device Management Quotas</a> in the <i>Amazon Web Services General Reference</i>. ',
    ),
  ),
})
  .describe(
    'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
  )
  .configure({ ref: 'IndexingFilter' })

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
})
  .describe(
    'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
  )
  .configure({ ref: 'ThingIndexingConfiguration' })

export type ThingIndexingConfiguration = typeof ThingIndexingConfigurationSchema.infer

export const ThingGroupIndexingModeSchema = type("'OFF' | 'ON'").configure({
  ref: 'ThingGroupIndexingMode',
})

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
})
  .describe('Thing group indexing configuration.')
  .configure({ ref: 'ThingGroupIndexingConfiguration' })

export type ThingGroupIndexingConfiguration = typeof ThingGroupIndexingConfigurationSchema.infer

export const GetIndexingConfigurationResponseSchema = type({
  'thingIndexingConfiguration?': type(ThingIndexingConfigurationSchema).and(
    type('unknown').describe('Thing indexing configuration.'),
  ),
  'thingGroupIndexingConfiguration?': type(ThingGroupIndexingConfigurationSchema).and(
    type('unknown').describe('The index configuration.'),
  ),
}).configure({ ref: 'GetIndexingConfigurationResponse' })

export type GetIndexingConfigurationResponse = typeof GetIndexingConfigurationResponseSchema.infer

export const GetJobDocumentResponseSchema = type({
  'document?': type(JobDocumentSchema).and(type('unknown').describe('The job document content.')),
}).configure({ ref: 'GetJobDocumentResponse' })

export type GetJobDocumentResponse = typeof GetJobDocumentResponseSchema.infer

export const GetLoggingOptionsResponseSchema = type({
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The logging level.')),
})
  .describe('The output from the GetLoggingOptions operation.')
  .configure({ ref: 'GetLoggingOptionsResponse' })

export type GetLoggingOptionsResponse = typeof GetLoggingOptionsResponseSchema.infer

export const OTAUpdateDescriptionSchema = type('string')
  .and(/[^\p{C}]+/u)
  .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
  .configure({ ref: 'OTAUpdateDescription' })

export type OTAUpdateDescription = typeof OTAUpdateDescriptionSchema.infer

export const TargetsSchema = type(type(TargetSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'Targets' })

export type Targets = typeof TargetsSchema.infer

export const ProtocolsSchema = type(type(ProtocolSchema).array())
  .and(type('1 <= unknown[] <= 2'))
  .configure({ ref: 'Protocols' })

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
})
  .describe('Configuration for the rollout of OTA updates.')
  .configure({ ref: 'AwsJobExecutionsRolloutConfig' })

export type AwsJobExecutionsRolloutConfig = typeof AwsJobExecutionsRolloutConfigSchema.infer

export const AwsJobPresignedUrlConfigSchema = type({
  'expiresInSec?': type(ExpiresInSecondsSchema).and(
    type('unknown').describe(
      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
    ),
  ),
})
  .describe(
    'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
  )
  .configure({ ref: 'AwsJobPresignedUrlConfig' })

export type AwsJobPresignedUrlConfig = typeof AwsJobPresignedUrlConfigSchema.infer

export const OTAUpdateFilesSchema = type(type(OTAUpdateFileSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'OTAUpdateFiles' })

export type OTAUpdateFiles = typeof OTAUpdateFilesSchema.infer

export const CodeSchema = type('string').configure({ ref: 'Code' })

export type Code = typeof CodeSchema.infer

export const OTAUpdateErrorMessageSchema = type('string').configure({
  ref: 'OTAUpdateErrorMessage',
})

export type OTAUpdateErrorMessage = typeof OTAUpdateErrorMessageSchema.infer

export const ErrorInfoSchema = type({
  'code?': type(CodeSchema).and(type('unknown').describe('The error code.')),
  'message?': type(OTAUpdateErrorMessageSchema).and(type('unknown').describe('The error message.')),
})
  .describe('Error information.')
  .configure({ ref: 'ErrorInfo' })

export type ErrorInfo = typeof ErrorInfoSchema.infer

export const AdditionalParameterMapSchema = type({ '[string]': ValueSchema }).configure({
  ref: 'AdditionalParameterMap',
})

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
})
  .describe('Information about an OTA update.')
  .configure({ ref: 'OTAUpdateInfo' })

export type OTAUpdateInfo = typeof OTAUpdateInfoSchema.infer

export const GetOTAUpdateResponseSchema = type({
  'otaUpdateInfo?': type(OTAUpdateInfoSchema).and(type('unknown').describe('The OTA update info.')),
}).configure({ ref: 'GetOTAUpdateResponse' })

export type GetOTAUpdateResponse = typeof GetOTAUpdateResponseSchema.infer

export const PercentSchema = type('number >= 0 & number <= 100').configure({ ref: 'Percent' })

export type Percent = typeof PercentSchema.infer

export const PercentValueSchema = type('number').configure({ ref: 'PercentValue' })

export type PercentValue = typeof PercentValueSchema.infer

export const PercentPairSchema = type({
  'percent?': type(PercentSchema).and(type('unknown').describe('The percentile.')),
  'value?': type(PercentValueSchema).and(type('unknown').describe('The value of the percentile.')),
})
  .describe('Describes the percentile and percentile value.')
  .configure({ ref: 'PercentPair' })

export type PercentPair = typeof PercentPairSchema.infer

export const PercentilesSchema = type(PercentPairSchema).array().configure({ ref: 'Percentiles' })

export type Percentiles = typeof PercentilesSchema.infer

export const GetPercentilesResponseSchema = type({
  'percentiles?': type(PercentilesSchema).and(
    type('unknown').describe('The percentile values of the aggregated fields.'),
  ),
}).configure({ ref: 'GetPercentilesResponse' })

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
})
  .describe('The output from the GetPolicy operation.')
  .configure({ ref: 'GetPolicyResponse' })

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
})
  .describe('The output from the GetPolicyVersion operation.')
  .configure({ ref: 'GetPolicyVersionResponse' })

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponseSchema.infer

export const RegistrationCodeSchema = type('string')
  .and(/(0x)?[a-fA-F0-9]+/)
  .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
  .configure({ ref: 'RegistrationCode' })

export type RegistrationCode = typeof RegistrationCodeSchema.infer

export const GetRegistrationCodeResponseSchema = type({
  'registrationCode?': type(RegistrationCodeSchema).and(
    type('unknown').describe('The CA certificate registration code.'),
  ),
})
  .describe('The output from the GetRegistrationCode operation.')
  .configure({ ref: 'GetRegistrationCodeResponse' })

export type GetRegistrationCodeResponse = typeof GetRegistrationCodeResponseSchema.infer

export const AverageSchema = type('number').configure({ ref: 'Average' })

export type Average = typeof AverageSchema.infer

export const SumSchema = type('number').configure({ ref: 'Sum' })

export type Sum = typeof SumSchema.infer

export const MinimumSchema = type('number').configure({ ref: 'Minimum' })

export type Minimum = typeof MinimumSchema.infer

export const MaximumSchema = type('number').configure({ ref: 'Maximum' })

export type Maximum = typeof MaximumSchema.infer

export const SumOfSquaresSchema = type('number').configure({ ref: 'SumOfSquares' })

export type SumOfSquares = typeof SumOfSquaresSchema.infer

export const VarianceSchema = type('number').configure({ ref: 'Variance' })

export type Variance = typeof VarianceSchema.infer

export const StdDeviationSchema = type('number').configure({ ref: 'StdDeviation' })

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
})
  .describe(
    'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
  )
  .configure({ ref: 'Statistics' })

export type Statistics = typeof StatisticsSchema.infer

export const GetStatisticsResponseSchema = type({
  'statistics?': type(StatisticsSchema).and(
    type('unknown').describe(
      'The statistics returned by the Fleet Indexing service based on the query and aggregation field.',
    ),
  ),
}).configure({ ref: 'GetStatisticsResponse' })

export type GetStatisticsResponse = typeof GetStatisticsResponseSchema.infer

export const RuleArnSchema = type('string').configure({ ref: 'RuleArn' })

export type RuleArn = typeof RuleArnSchema.infer

export const RuleNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RuleName' })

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
})
  .describe('Describes a rule.')
  .configure({ ref: 'TopicRule' })

export type TopicRule = typeof TopicRuleSchema.infer

export const GetTopicRuleResponseSchema = type({
  'ruleArn?': type(RuleArnSchema).and(type('unknown').describe('The rule ARN.')),
  'rule?': type(TopicRuleSchema).and(type('unknown').describe('The rule.')),
})
  .describe('The output from the GetTopicRule operation.')
  .configure({ ref: 'GetTopicRuleResponse' })

export type GetTopicRuleResponse = typeof GetTopicRuleResponseSchema.infer

export const GetTopicRuleDestinationResponseSchema = type({
  'topicRuleDestination?': type(TopicRuleDestinationSchema).and(
    type('unknown').describe('The topic rule destination.'),
  ),
}).configure({ ref: 'GetTopicRuleDestinationResponse' })

export type GetTopicRuleDestinationResponse = typeof GetTopicRuleDestinationResponseSchema.infer

export const DisableAllLogsSchema = type('boolean').configure({ ref: 'DisableAllLogs' })

export type DisableAllLogs = typeof DisableAllLogsSchema.infer

export const GetV2LoggingOptionsResponseSchema = type({
  'roleArn?': type(AwsArnSchema).and(
    type('unknown').describe('The IAM role ARN IoT uses to write to your CloudWatch logs.'),
  ),
  'defaultLogLevel?': type(LogLevelSchema).and(type('unknown').describe('The default log level.')),
  'disableAllLogs?': type(DisableAllLogsSchema).and(type('unknown').describe('Disables all logs.')),
}).configure({ ref: 'GetV2LoggingOptionsResponse' })

export type GetV2LoggingOptionsResponse = typeof GetV2LoggingOptionsResponseSchema.infer

export const NotConfiguredExceptionSchema = type('unknown').configure({
  ref: 'NotConfiguredException',
})

export type NotConfiguredException = typeof NotConfiguredExceptionSchema.infer

export const DeviceDefenderThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DeviceDefenderThingName' })

export type DeviceDefenderThingName = typeof DeviceDefenderThingNameSchema.infer

export const ViolationEventAdditionalInfoSchema = type({
  'confidenceLevel?': type(ConfidenceLevelSchema).and(
    type('unknown').describe(
      ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
    ),
  ),
})
  .describe(' The details of a violation event. ')
  .configure({ ref: 'ViolationEventAdditionalInfo' })

export type ViolationEventAdditionalInfo = typeof ViolationEventAdditionalInfoSchema.infer

export const VerificationStateSchema = type(
  "'FALSE_POSITIVE' | 'BENIGN_POSITIVE' | 'TRUE_POSITIVE' | 'UNKNOWN'",
).configure({ ref: 'VerificationState' })

export type VerificationState = typeof VerificationStateSchema.infer

export const VerificationStateDescriptionSchema = type('string')
  .and(/[^\p{Cntrl}]*/u)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'VerificationStateDescription' })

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
})
  .describe('Information about an active Device Defender security profile behavior violation.')
  .configure({ ref: 'ActiveViolation' })

export type ActiveViolation = typeof ActiveViolationSchema.infer

export const ActiveViolationsSchema = type(ActiveViolationSchema)
  .array()
  .configure({ ref: 'ActiveViolations' })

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
}).configure({ ref: 'ListActiveViolationsResponse' })

export type ListActiveViolationsResponse = typeof ListActiveViolationsResponseSchema.infer

export const PolicySchema = type({
  'policyName?': type(PolicyNameSchema).and(type('unknown').describe('The policy name.')),
  'policyArn?': type(PolicyArnSchema).and(type('unknown').describe('The policy ARN.')),
})
  .describe('Describes an IoT policy.')
  .configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const PoliciesSchema = type(PolicySchema).array().configure({ ref: 'Policies' })

export type Policies = typeof PoliciesSchema.infer

export const MarkerSchema = type('string')
  .and(/[A-Za-z0-9+\/]+={0,2}/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Marker' })

export type Marker = typeof MarkerSchema.infer

export const ListAttachedPoliciesResponseSchema = type({
  'policies?': type(PoliciesSchema).and(type('unknown').describe('The policies.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or ``null`` if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListAttachedPoliciesResponse' })

export type ListAttachedPoliciesResponse = typeof ListAttachedPoliciesResponseSchema.infer

export const AuditFindingsSchema = type(AuditFindingSchema)
  .array()
  .configure({ ref: 'AuditFindings' })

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
}).configure({ ref: 'ListAuditFindingsResponse' })

export type ListAuditFindingsResponse = typeof ListAuditFindingsResponseSchema.infer

export const AuditMitigationActionsExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'CANCELED' | 'SKIPPED' | 'PENDING'",
).configure({ ref: 'AuditMitigationActionsExecutionStatus' })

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
})
  .describe(
    'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
  )
  .configure({ ref: 'AuditMitigationActionExecutionMetadata' })

export type AuditMitigationActionExecutionMetadata =
  typeof AuditMitigationActionExecutionMetadataSchema.infer

export const AuditMitigationActionExecutionMetadataListSchema = type(
  AuditMitigationActionExecutionMetadataSchema,
)
  .array()
  .configure({ ref: 'AuditMitigationActionExecutionMetadataList' })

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
}).configure({ ref: 'ListAuditMitigationActionsExecutionsResponse' })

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
})
  .describe(
    'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
  )
  .configure({ ref: 'AuditMitigationActionsTaskMetadata' })

export type AuditMitigationActionsTaskMetadata =
  typeof AuditMitigationActionsTaskMetadataSchema.infer

export const AuditMitigationActionsTaskMetadataListSchema = type(
  AuditMitigationActionsTaskMetadataSchema,
)
  .array()
  .configure({ ref: 'AuditMitigationActionsTaskMetadataList' })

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
}).configure({ ref: 'ListAuditMitigationActionsTasksResponse' })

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
})
  .describe(' Filters out specific findings of a Device Defender audit. ')
  .configure({ ref: 'AuditSuppression' })

export type AuditSuppression = typeof AuditSuppressionSchema.infer

export const AuditSuppressionListSchema = type(AuditSuppressionSchema)
  .array()
  .configure({ ref: 'AuditSuppressionList' })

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
}).configure({ ref: 'ListAuditSuppressionsResponse' })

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
})
  .describe('The audits that were performed.')
  .configure({ ref: 'AuditTaskMetadata' })

export type AuditTaskMetadata = typeof AuditTaskMetadataSchema.infer

export const AuditTaskMetadataListSchema = type(AuditTaskMetadataSchema)
  .array()
  .configure({ ref: 'AuditTaskMetadataList' })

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
}).configure({ ref: 'ListAuditTasksResponse' })

export type ListAuditTasksResponse = typeof ListAuditTasksResponseSchema.infer

export const AuthorizerSummarySchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
})
  .describe('The authorizer summary.')
  .configure({ ref: 'AuthorizerSummary' })

export type AuthorizerSummary = typeof AuthorizerSummarySchema.infer

export const AuthorizersSchema = type(AuthorizerSummarySchema)
  .array()
  .configure({ ref: 'Authorizers' })

export type Authorizers = typeof AuthorizersSchema.infer

export const ListAuthorizersResponseSchema = type({
  'authorizers?': type(AuthorizersSchema).and(type('unknown').describe('The authorizers.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
}).configure({ ref: 'ListAuthorizersResponse' })

export type ListAuthorizersResponse = typeof ListAuthorizersResponseSchema.infer

export const BillingGroupNameAndArnListSchema = type(GroupNameAndArnSchema)
  .array()
  .configure({ ref: 'BillingGroupNameAndArnList' })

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
}).configure({ ref: 'ListBillingGroupsResponse' })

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
})
  .describe('A CA certificate.')
  .configure({ ref: 'CACertificate' })

export type CACertificate = typeof CACertificateSchema.infer

export const CACertificatesSchema = type(CACertificateSchema)
  .array()
  .configure({ ref: 'CACertificates' })

export type CACertificates = typeof CACertificatesSchema.infer

export const ListCACertificatesResponseSchema = type({
  'certificates?': type(CACertificatesSchema).and(
    type('unknown').describe('The CA certificates registered in your Amazon Web Services account.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('The current position within the list of CA certificates.'),
  ),
})
  .describe('The output from the ListCACertificates operation.')
  .configure({ ref: 'ListCACertificatesResponse' })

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
})
  .describe('Information about a certificate.')
  .configure({ ref: 'Certificate' })

export type Certificate = typeof CertificateSchema.infer

export const CertificatesSchema = type(CertificateSchema).array().configure({ ref: 'Certificates' })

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
})
  .describe('The output of the ListCertificates operation.')
  .configure({ ref: 'ListCertificatesResponse' })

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
})
  .describe('The output of the ListCertificatesByCA operation.')
  .configure({ ref: 'ListCertificatesByCAResponse' })

export type ListCertificatesByCAResponse = typeof ListCertificatesByCAResponseSchema.infer

export const MetricNamesSchema = type(MetricNameSchema).array().configure({ ref: 'MetricNames' })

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
}).configure({ ref: 'ListCustomMetricsResponse' })

export type ListCustomMetricsResponse = typeof ListCustomMetricsResponseSchema.infer

export const DetectMitigationActionExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCESSFUL' | 'FAILED' | 'SKIPPED'",
).configure({ ref: 'DetectMitigationActionExecutionStatus' })

export type DetectMitigationActionExecutionStatus =
  typeof DetectMitigationActionExecutionStatusSchema.infer

export const DetectMitigationActionExecutionErrorCodeSchema = type('string').configure({
  ref: 'DetectMitigationActionExecutionErrorCode',
})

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
})
  .describe(' Describes which mitigation actions should be executed. ')
  .configure({ ref: 'DetectMitigationActionExecution' })

export type DetectMitigationActionExecution = typeof DetectMitigationActionExecutionSchema.infer

export const DetectMitigationActionExecutionListSchema = type(DetectMitigationActionExecutionSchema)
  .array()
  .configure({ ref: 'DetectMitigationActionExecutionList' })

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
}).configure({ ref: 'ListDetectMitigationActionsExecutionsResponse' })

export type ListDetectMitigationActionsExecutionsResponse =
  typeof ListDetectMitigationActionsExecutionsResponseSchema.infer

export const DetectMitigationActionsTaskSummaryListSchema = type(
  DetectMitigationActionsTaskSummarySchema,
)
  .array()
  .configure({ ref: 'DetectMitigationActionsTaskSummaryList' })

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
}).configure({ ref: 'ListDetectMitigationActionsTasksResponse' })

export type ListDetectMitigationActionsTasksResponse =
  typeof ListDetectMitigationActionsTasksResponseSchema.infer

export const DimensionNamesSchema = type(DimensionNameSchema)
  .array()
  .configure({ ref: 'DimensionNames' })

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
}).configure({ ref: 'ListDimensionsResponse' })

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
})
  .describe(
    '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
  )
  .configure({ ref: 'DomainConfigurationSummary' })

export type DomainConfigurationSummary = typeof DomainConfigurationSummarySchema.infer

export const DomainConfigurationsSchema = type(DomainConfigurationSummarySchema)
  .array()
  .configure({ ref: 'DomainConfigurations' })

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
}).configure({ ref: 'ListDomainConfigurationsResponse' })

export type ListDomainConfigurationsResponse = typeof ListDomainConfigurationsResponseSchema.infer

export const FleetMetricNameAndArnSchema = type({
  'metricName?': type(FleetMetricNameSchema).and(
    type('unknown').describe('The fleet metric name.'),
  ),
  'metricArn?': type(FleetMetricArnSchema).and(type('unknown').describe('The fleet metric ARN.')),
})
  .describe('The name and ARN of a fleet metric.')
  .configure({ ref: 'FleetMetricNameAndArn' })

export type FleetMetricNameAndArn = typeof FleetMetricNameAndArnSchema.infer

export const FleetMetricNameAndArnListSchema = type(FleetMetricNameAndArnSchema)
  .array()
  .configure({ ref: 'FleetMetricNameAndArnList' })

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
}).configure({ ref: 'ListFleetMetricsResponse' })

export type ListFleetMetricsResponse = typeof ListFleetMetricsResponseSchema.infer

export const IndexNamesListSchema = type(IndexNameSchema)
  .array()
  .configure({ ref: 'IndexNamesList' })

export type IndexNamesList = typeof IndexNamesListSchema.infer

export const ListIndicesResponseSchema = type({
  'indexNames?': type(IndexNamesListSchema).and(type('unknown').describe('The index names.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
}).configure({ ref: 'ListIndicesResponse' })

export type ListIndicesResponse = typeof ListIndicesResponseSchema.infer

export const RetryAttemptSchema = type('number.integer').configure({ ref: 'RetryAttempt' })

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
})
  .describe('The job execution summary.')
  .configure({ ref: 'JobExecutionSummary' })

export type JobExecutionSummary = typeof JobExecutionSummarySchema.infer

export const JobExecutionSummaryForJobSchema = type({
  'thingArn?': type(ThingArnSchema).and(
    type('unknown').describe('The ARN of the thing on which the job execution is running.'),
  ),
  'jobExecutionSummary?': type(JobExecutionSummarySchema).and(
    type('unknown').describe('Contains a subset of information about a job execution.'),
  ),
})
  .describe('Contains a summary of information about job executions for a specific job.')
  .configure({ ref: 'JobExecutionSummaryForJob' })

export type JobExecutionSummaryForJob = typeof JobExecutionSummaryForJobSchema.infer

export const JobExecutionSummaryForJobListSchema = type(JobExecutionSummaryForJobSchema)
  .array()
  .configure({ ref: 'JobExecutionSummaryForJobList' })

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
}).configure({ ref: 'ListJobExecutionsForJobResponse' })

export type ListJobExecutionsForJobResponse = typeof ListJobExecutionsForJobResponseSchema.infer

export const JobExecutionSummaryForThingSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe('The unique identifier you assigned to this job when it was created.'),
  ),
  'jobExecutionSummary?': type(JobExecutionSummarySchema).and(
    type('unknown').describe('Contains a subset of information about a job execution.'),
  ),
})
  .describe('The job execution summary for a thing.')
  .configure({ ref: 'JobExecutionSummaryForThing' })

export type JobExecutionSummaryForThing = typeof JobExecutionSummaryForThingSchema.infer

export const JobExecutionSummaryForThingListSchema = type(JobExecutionSummaryForThingSchema)
  .array()
  .configure({ ref: 'JobExecutionSummaryForThingList' })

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
}).configure({ ref: 'ListJobExecutionsForThingResponse' })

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
})
  .describe('An object that contains information about the job template.')
  .configure({ ref: 'JobTemplateSummary' })

export type JobTemplateSummary = typeof JobTemplateSummarySchema.infer

export const JobTemplateSummaryListSchema = type(JobTemplateSummarySchema)
  .array()
  .configure({ ref: 'JobTemplateSummaryList' })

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
}).configure({ ref: 'ListJobTemplatesResponse' })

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
})
  .describe('The job summary.')
  .configure({ ref: 'JobSummary' })

export type JobSummary = typeof JobSummarySchema.infer

export const JobSummaryListSchema = type(JobSummarySchema)
  .array()
  .configure({ ref: 'JobSummaryList' })

export type JobSummaryList = typeof JobSummaryListSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSummaryListSchema).and(type('unknown').describe('A list of jobs.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
}).configure({ ref: 'ListJobsResponse' })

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
})
  .describe('An object that contains information about the managed template.')
  .configure({ ref: 'ManagedJobTemplateSummary' })

export type ManagedJobTemplateSummary = typeof ManagedJobTemplateSummarySchema.infer

export const ManagedJobTemplatesSummaryListSchema = type(ManagedJobTemplateSummarySchema)
  .array()
  .configure({ ref: 'ManagedJobTemplatesSummaryList' })

export type ManagedJobTemplatesSummaryList = typeof ManagedJobTemplatesSummaryListSchema.infer

export const ListManagedJobTemplatesResponseSchema = type({
  'managedJobTemplates?': type(ManagedJobTemplatesSummaryListSchema).and(
    type('unknown').describe('A list of managed job templates that are returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
}).configure({ ref: 'ListManagedJobTemplatesResponse' })

export type ListManagedJobTemplatesResponse = typeof ListManagedJobTemplatesResponseSchema.infer

export const MetricDatumSchema = type({
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time the metric value was reported.'),
  ),
  'value?': type(MetricValueSchema).and(
    type('unknown').describe('The value reported for the metric.'),
  ),
})
  .describe('A metric.')
  .configure({ ref: 'MetricDatum' })

export type MetricDatum = typeof MetricDatumSchema.infer

export const MetricDatumListSchema = type(MetricDatumSchema)
  .array()
  .configure({ ref: 'MetricDatumList' })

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
}).configure({ ref: 'ListMetricValuesResponse' })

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
})
  .describe(
    'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
  )
  .configure({ ref: 'MitigationActionIdentifier' })

export type MitigationActionIdentifier = typeof MitigationActionIdentifierSchema.infer

export const MitigationActionIdentifierListSchema = type(MitigationActionIdentifierSchema)
  .array()
  .configure({ ref: 'MitigationActionIdentifierList' })

export type MitigationActionIdentifierList = typeof MitigationActionIdentifierListSchema.infer

export const ListMitigationActionsResponseSchema = type({
  'actionIdentifiers?': type(MitigationActionIdentifierListSchema).and(
    type('unknown').describe('A set of actions that matched the specified filter criteria.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
}).configure({ ref: 'ListMitigationActionsResponse' })

export type ListMitigationActionsResponse = typeof ListMitigationActionsResponseSchema.infer

export const OTAUpdateSummarySchema = type({
  'otaUpdateId?': type(OTAUpdateIdSchema).and(type('unknown').describe('The OTA update ID.')),
  'otaUpdateArn?': type(OTAUpdateArnSchema).and(type('unknown').describe('The OTA update ARN.')),
  'creationDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date when the OTA update was created.'),
  ),
})
  .describe('An OTA update summary.')
  .configure({ ref: 'OTAUpdateSummary' })

export type OTAUpdateSummary = typeof OTAUpdateSummarySchema.infer

export const OTAUpdatesSummarySchema = type(OTAUpdateSummarySchema)
  .array()
  .configure({ ref: 'OTAUpdatesSummary' })

export type OTAUpdatesSummary = typeof OTAUpdatesSummarySchema.infer

export const ListOTAUpdatesResponseSchema = type({
  'otaUpdates?': type(OTAUpdatesSummarySchema).and(
    type('unknown').describe('A list of OTA update jobs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to use to get the next set of results.'),
  ),
}).configure({ ref: 'ListOTAUpdatesResponse' })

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
})
  .describe('A certificate that has been transferred but not yet accepted.')
  .configure({ ref: 'OutgoingCertificate' })

export type OutgoingCertificate = typeof OutgoingCertificateSchema.infer

export const OutgoingCertificatesSchema = type(OutgoingCertificateSchema)
  .array()
  .configure({ ref: 'OutgoingCertificates' })

export type OutgoingCertificates = typeof OutgoingCertificatesSchema.infer

export const ListOutgoingCertificatesResponseSchema = type({
  'outgoingCertificates?': type(OutgoingCertificatesSchema).and(
    type('unknown').describe('The certificates that are being transferred but not yet accepted.'),
  ),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('The marker for the next set of results.'),
  ),
})
  .describe('The output from the ListOutgoingCertificates operation.')
  .configure({ ref: 'ListOutgoingCertificatesResponse' })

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
})
  .describe('The output from the ListPolicies operation.')
  .configure({ ref: 'ListPoliciesResponse' })

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const PrincipalArnSchema = type('string').configure({ ref: 'PrincipalArn' })

export type PrincipalArn = typeof PrincipalArnSchema.infer

export const PrincipalsSchema = type(PrincipalArnSchema).array().configure({ ref: 'Principals' })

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
})
  .describe('The output from the ListPolicyPrincipals operation.')
  .configure({ ref: 'ListPolicyPrincipalsResponse' })

export type ListPolicyPrincipalsResponse = typeof ListPolicyPrincipalsResponseSchema.infer

export const PolicyVersionSchema = type({
  'versionId?': type(PolicyVersionIdSchema).and(type('unknown').describe('The policy version ID.')),
  'isDefaultVersion?': type(IsDefaultVersionSchema).and(
    type('unknown').describe('Specifies whether the policy version is the default.'),
  ),
  'createDate?': type(DateTypeSchema).and(
    type('unknown').describe('The date and time the policy was created.'),
  ),
})
  .describe('Describes a policy version.')
  .configure({ ref: 'PolicyVersion' })

export type PolicyVersion = typeof PolicyVersionSchema.infer

export const PolicyVersionsSchema = type(PolicyVersionSchema)
  .array()
  .configure({ ref: 'PolicyVersions' })

export type PolicyVersions = typeof PolicyVersionsSchema.infer

export const ListPolicyVersionsResponseSchema = type({
  'policyVersions?': type(PolicyVersionsSchema).and(
    type('unknown').describe('The policy versions.'),
  ),
})
  .describe('The output from the ListPolicyVersions operation.')
  .configure({ ref: 'ListPolicyVersionsResponse' })

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponseSchema.infer

export const ListPrincipalPoliciesResponseSchema = type({
  'policies?': type(PoliciesSchema).and(type('unknown').describe('The policies.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'The marker for the next set of results, or null if there are no additional results.',
    ),
  ),
})
  .describe('The output from the ListPrincipalPolicies operation.')
  .configure({ ref: 'ListPrincipalPoliciesResponse' })

export type ListPrincipalPoliciesResponse = typeof ListPrincipalPoliciesResponseSchema.infer

export const ThingNameListSchema = type(ThingNameSchema).array().configure({ ref: 'ThingNameList' })

export type ThingNameList = typeof ThingNameListSchema.infer

export const ListPrincipalThingsResponseSchema = type({
  'things?': type(ThingNameListSchema).and(type('unknown').describe('The things.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})
  .describe('The output from the ListPrincipalThings operation.')
  .configure({ ref: 'ListPrincipalThingsResponse' })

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
})
  .describe('A summary of information about a fleet provision template version.')
  .configure({ ref: 'ProvisioningTemplateVersionSummary' })

export type ProvisioningTemplateVersionSummary =
  typeof ProvisioningTemplateVersionSummarySchema.infer

export const ProvisioningTemplateVersionListingSchema = type(
  ProvisioningTemplateVersionSummarySchema,
)
  .array()
  .configure({ ref: 'ProvisioningTemplateVersionListing' })

export type ProvisioningTemplateVersionListing =
  typeof ProvisioningTemplateVersionListingSchema.infer

export const ListProvisioningTemplateVersionsResponseSchema = type({
  'versions?': type(ProvisioningTemplateVersionListingSchema).and(
    type('unknown').describe('The list of provisioning template versions.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to retrieve the next set of results.'),
  ),
}).configure({ ref: 'ListProvisioningTemplateVersionsResponse' })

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
})
  .describe('A summary of information about a provisioning template.')
  .configure({ ref: 'ProvisioningTemplateSummary' })

export type ProvisioningTemplateSummary = typeof ProvisioningTemplateSummarySchema.infer

export const ProvisioningTemplateListingSchema = type(ProvisioningTemplateSummarySchema)
  .array()
  .configure({ ref: 'ProvisioningTemplateListing' })

export type ProvisioningTemplateListing = typeof ProvisioningTemplateListingSchema.infer

export const ListProvisioningTemplatesResponseSchema = type({
  'templates?': type(ProvisioningTemplateListingSchema).and(
    type('unknown').describe('A list of provisioning templates'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token to retrieve the next set of results.'),
  ),
}).configure({ ref: 'ListProvisioningTemplatesResponse' })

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
}).configure({ ref: 'ListRelatedResourcesForAuditFindingResponse' })

export type ListRelatedResourcesForAuditFindingResponse =
  typeof ListRelatedResourcesForAuditFindingResponseSchema.infer

export const RoleAliasesSchema = type(RoleAliasSchema).array().configure({ ref: 'RoleAliases' })

export type RoleAliases = typeof RoleAliasesSchema.infer

export const ListRoleAliasesResponseSchema = type({
  'roleAliases?': type(RoleAliasesSchema).and(type('unknown').describe('The role aliases.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
}).configure({ ref: 'ListRoleAliasesResponse' })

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
})
  .describe('Information about the scheduled audit.')
  .configure({ ref: 'ScheduledAuditMetadata' })

export type ScheduledAuditMetadata = typeof ScheduledAuditMetadataSchema.infer

export const ScheduledAuditMetadataListSchema = type(ScheduledAuditMetadataSchema)
  .array()
  .configure({ ref: 'ScheduledAuditMetadataList' })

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
}).configure({ ref: 'ListScheduledAuditsResponse' })

export type ListScheduledAuditsResponse = typeof ListScheduledAuditsResponseSchema.infer

export const SecurityProfileIdentifierSchema = type({
  name: type(SecurityProfileNameSchema).and(
    type('unknown').describe("The name you've given to the security profile."),
  ),
  arn: type(SecurityProfileArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
})
  .describe('Identifying information for a Device Defender security profile.')
  .configure({ ref: 'SecurityProfileIdentifier' })

export type SecurityProfileIdentifier = typeof SecurityProfileIdentifierSchema.infer

export const SecurityProfileIdentifiersSchema = type(SecurityProfileIdentifierSchema)
  .array()
  .configure({ ref: 'SecurityProfileIdentifiers' })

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
}).configure({ ref: 'ListSecurityProfilesResponse' })

export type ListSecurityProfilesResponse = typeof ListSecurityProfilesResponseSchema.infer

export const SecurityProfileTargetArnSchema = type('string').configure({
  ref: 'SecurityProfileTargetArn',
})

export type SecurityProfileTargetArn = typeof SecurityProfileTargetArnSchema.infer

export const SecurityProfileTargetSchema = type({
  arn: type(SecurityProfileTargetArnSchema).and(
    type('unknown').describe('The ARN of the security profile.'),
  ),
})
  .describe('A target to which an alert is sent when a security profile behavior is violated.')
  .configure({ ref: 'SecurityProfileTarget' })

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
})
  .describe('Information about a security profile and the target associated with it.')
  .configure({ ref: 'SecurityProfileTargetMapping' })

export type SecurityProfileTargetMapping = typeof SecurityProfileTargetMappingSchema.infer

export const SecurityProfileTargetMappingsSchema = type(SecurityProfileTargetMappingSchema)
  .array()
  .configure({ ref: 'SecurityProfileTargetMappings' })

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
}).configure({ ref: 'ListSecurityProfilesForTargetResponse' })

export type ListSecurityProfilesForTargetResponse =
  typeof ListSecurityProfilesForTargetResponseSchema.infer

export const StreamSummarySchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'streamVersion?': type(StreamVersionSchema).and(type('unknown').describe('The stream version.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
})
  .describe('A summary of a stream.')
  .configure({ ref: 'StreamSummary' })

export type StreamSummary = typeof StreamSummarySchema.infer

export const StreamsSummarySchema = type(StreamSummarySchema)
  .array()
  .configure({ ref: 'StreamsSummary' })

export type StreamsSummary = typeof StreamsSummarySchema.infer

export const ListStreamsResponseSchema = type({
  'streams?': type(StreamsSummarySchema).and(type('unknown').describe('A list of streams.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('A token used to get the next set of results.'),
  ),
}).configure({ ref: 'ListStreamsResponse' })

export type ListStreamsResponse = typeof ListStreamsResponseSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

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
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PolicyTargetSchema = type('string').configure({ ref: 'PolicyTarget' })

export type PolicyTarget = typeof PolicyTargetSchema.infer

export const PolicyTargetsSchema = type(PolicyTargetSchema)
  .array()
  .configure({ ref: 'PolicyTargets' })

export type PolicyTargets = typeof PolicyTargetsSchema.infer

export const ListTargetsForPolicyResponseSchema = type({
  'targets?': type(PolicyTargetsSchema).and(type('unknown').describe('The policy targets.')),
  'nextMarker?': type(MarkerSchema).and(
    type('unknown').describe('A marker used to get the next set of results.'),
  ),
}).configure({ ref: 'ListTargetsForPolicyResponse' })

export type ListTargetsForPolicyResponse = typeof ListTargetsForPolicyResponseSchema.infer

export const SecurityProfileTargetsSchema = type(SecurityProfileTargetSchema)
  .array()
  .configure({ ref: 'SecurityProfileTargets' })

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
}).configure({ ref: 'ListTargetsForSecurityProfileResponse' })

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
}).configure({ ref: 'ListThingGroupsResponse' })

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
}).configure({ ref: 'ListThingGroupsForThingResponse' })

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
})
  .describe('The output from the ListThingPrincipals operation.')
  .configure({ ref: 'ListThingPrincipalsResponse' })

export type ListThingPrincipalsResponse = typeof ListThingPrincipalsResponseSchema.infer

export const S3FileUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'S3FileUrl' })

export type S3FileUrl = typeof S3FileUrlSchema.infer

export const S3FileUrlListSchema = type(S3FileUrlSchema).array().configure({ ref: 'S3FileUrlList' })

export type S3FileUrlList = typeof S3FileUrlListSchema.infer

export const ReportTypeSchema = type("'ERRORS' | 'RESULTS'").configure({ ref: 'ReportType' })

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
}).configure({ ref: 'ListThingRegistrationTaskReportsResponse' })

export type ListThingRegistrationTaskReportsResponse =
  typeof ListThingRegistrationTaskReportsResponseSchema.infer

export const TaskIdListSchema = type(TaskIdSchema).array().configure({ ref: 'TaskIdList' })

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
}).configure({ ref: 'ListThingRegistrationTasksResponse' })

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
})
  .describe('The definition of the thing type, including thing type name and description.')
  .configure({ ref: 'ThingTypeDefinition' })

export type ThingTypeDefinition = typeof ThingTypeDefinitionSchema.infer

export const ThingTypeListSchema = type(ThingTypeDefinitionSchema)
  .array()
  .configure({ ref: 'ThingTypeList' })

export type ThingTypeList = typeof ThingTypeListSchema.infer

export const ListThingTypesResponseSchema = type({
  'thingTypes?': type(ThingTypeListSchema).and(type('unknown').describe('The thing types.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
})
  .describe('The output for the ListThingTypes operation.')
  .configure({ ref: 'ListThingTypesResponse' })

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
})
  .describe(
    'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
  )
  .configure({ ref: 'ThingAttribute' })

export type ThingAttribute = typeof ThingAttributeSchema.infer

export const ThingAttributeListSchema = type(ThingAttributeSchema)
  .array()
  .configure({ ref: 'ThingAttributeList' })

export type ThingAttributeList = typeof ThingAttributeListSchema.infer

export const ListThingsResponseSchema = type({
  'things?': type(ThingAttributeListSchema).and(type('unknown').describe('The things.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
    ),
  ),
})
  .describe('The output from the ListThings operation.')
  .configure({ ref: 'ListThingsResponse' })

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
}).configure({ ref: 'ListThingsInBillingGroupResponse' })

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
}).configure({ ref: 'ListThingsInThingGroupResponse' })

export type ListThingsInThingGroupResponse = typeof ListThingsInThingGroupResponseSchema.infer

export const HttpUrlDestinationSummarySchema = type({
  'confirmationUrl?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL used to confirm ownership of or access to the HTTP topic rule destination URL.',
    ),
  ),
})
  .describe('Information about an HTTP URL destination.')
  .configure({ ref: 'HttpUrlDestinationSummary' })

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
})
  .describe('The summary of a virtual private cloud (VPC) destination.')
  .configure({ ref: 'VpcDestinationSummary' })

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
})
  .describe('Information about the topic rule destination.')
  .configure({ ref: 'TopicRuleDestinationSummary' })

export type TopicRuleDestinationSummary = typeof TopicRuleDestinationSummarySchema.infer

export const TopicRuleDestinationSummariesSchema = type(TopicRuleDestinationSummarySchema)
  .array()
  .configure({ ref: 'TopicRuleDestinationSummaries' })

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
}).configure({ ref: 'ListTopicRuleDestinationsResponse' })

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
})
  .describe('Describes a rule.')
  .configure({ ref: 'TopicRuleListItem' })

export type TopicRuleListItem = typeof TopicRuleListItemSchema.infer

export const TopicRuleListSchema = type(TopicRuleListItemSchema)
  .array()
  .configure({ ref: 'TopicRuleList' })

export type TopicRuleList = typeof TopicRuleListSchema.infer

export const ListTopicRulesResponseSchema = type({
  'rules?': type(TopicRuleListSchema).and(type('unknown').describe('The rules.')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
    ),
  ),
})
  .describe('The output from the ListTopicRules operation.')
  .configure({ ref: 'ListTopicRulesResponse' })

export type ListTopicRulesResponse = typeof ListTopicRulesResponseSchema.infer

export const LogTargetTypeSchema = type(
  "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
).configure({ ref: 'LogTargetType' })

export type LogTargetType = typeof LogTargetTypeSchema.infer

export const LogTargetNameSchema = type('string').configure({ ref: 'LogTargetName' })

export type LogTargetName = typeof LogTargetNameSchema.infer

export const LogTargetSchema = type({
  targetType: type(LogTargetTypeSchema).and(type('unknown').describe('The target type.')),
  'targetName?': type(LogTargetNameSchema).and(type('unknown').describe('The target name.')),
})
  .describe('A log target.')
  .configure({ ref: 'LogTarget' })

export type LogTarget = typeof LogTargetSchema.infer

export const LogTargetConfigurationSchema = type({
  'logTarget?': type(LogTargetSchema).and(type('unknown').describe('A log target')),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The logging level.')),
})
  .describe('The target configuration.')
  .configure({ ref: 'LogTargetConfiguration' })

export type LogTargetConfiguration = typeof LogTargetConfigurationSchema.infer

export const LogTargetConfigurationsSchema = type(LogTargetConfigurationSchema)
  .array()
  .configure({ ref: 'LogTargetConfigurations' })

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
}).configure({ ref: 'ListV2LoggingLevelsResponse' })

export type ListV2LoggingLevelsResponse = typeof ListV2LoggingLevelsResponseSchema.infer

export const ViolationEventTypeSchema = type(
  "'in-alarm' | 'alarm-cleared' | 'alarm-invalidated'",
).configure({ ref: 'ViolationEventType' })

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
})
  .describe('Information about a Device Defender security profile behavior violation.')
  .configure({ ref: 'ViolationEvent' })

export type ViolationEvent = typeof ViolationEventSchema.infer

export const ViolationEventsSchema = type(ViolationEventSchema)
  .array()
  .configure({ ref: 'ViolationEvents' })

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
}).configure({ ref: 'ListViolationEventsResponse' })

export type ListViolationEventsResponse = typeof ListViolationEventsResponseSchema.infer

export const PutVerificationStateOnViolationResponseSchema = type({}).configure({
  ref: 'PutVerificationStateOnViolationResponse',
})

export type PutVerificationStateOnViolationResponse =
  typeof PutVerificationStateOnViolationResponseSchema.infer

export const RegisterCACertificateResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The CA certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The CA certificate identifier.'),
  ),
})
  .describe('The output from the RegisterCACertificateResponse operation.')
  .configure({ ref: 'RegisterCACertificateResponse' })

export type RegisterCACertificateResponse = typeof RegisterCACertificateResponseSchema.infer

export const RegistrationCodeValidationExceptionSchema = type('unknown').configure({
  ref: 'RegistrationCodeValidationException',
})

export type RegistrationCodeValidationException =
  typeof RegistrationCodeValidationExceptionSchema.infer

export const RegisterCertificateResponseSchema = type({
  'certificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The certificate ARN.'),
  ),
  'certificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The certificate identifier.'),
  ),
})
  .describe('The output from the RegisterCertificate operation.')
  .configure({ ref: 'RegisterCertificateResponse' })

export type RegisterCertificateResponse = typeof RegisterCertificateResponseSchema.infer

export const CertificateConflictExceptionSchema = type('unknown').configure({
  ref: 'CertificateConflictException',
})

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
}).configure({ ref: 'RegisterCertificateWithoutCAResponse' })

export type RegisterCertificateWithoutCAResponse =
  typeof RegisterCertificateWithoutCAResponseSchema.infer

export const ResourceArnSchema = type('string').configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ResourceArnsSchema = type({ '[string]': ResourceArnSchema }).configure({
  ref: 'ResourceArns',
})

export type ResourceArns = typeof ResourceArnsSchema.infer

export const RegisterThingResponseSchema = type({
  'certificatePem?': type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'resourceArns?': type(ResourceArnsSchema).and(
    type('unknown').describe('ARNs for the generated resources.'),
  ),
}).configure({ ref: 'RegisterThingResponse' })

export type RegisterThingResponse = typeof RegisterThingResponseSchema.infer

export const ResourceRegistrationFailureExceptionSchema = type('unknown').configure({
  ref: 'ResourceRegistrationFailureException',
})

export type ResourceRegistrationFailureException =
  typeof ResourceRegistrationFailureExceptionSchema.infer

export const RemoveThingFromBillingGroupResponseSchema = type({}).configure({
  ref: 'RemoveThingFromBillingGroupResponse',
})

export type RemoveThingFromBillingGroupResponse =
  typeof RemoveThingFromBillingGroupResponseSchema.infer

export const RemoveThingFromThingGroupResponseSchema = type({}).configure({
  ref: 'RemoveThingFromThingGroupResponse',
})

export type RemoveThingFromThingGroupResponse = typeof RemoveThingFromThingGroupResponseSchema.infer

export const ThingGroupNameListSchema = type(ThingGroupNameSchema)
  .array()
  .configure({ ref: 'ThingGroupNameList' })

export type ThingGroupNameList = typeof ThingGroupNameListSchema.infer

export const JsonDocumentSchema = type('string').configure({ ref: 'JsonDocument' })

export type JsonDocument = typeof JsonDocumentSchema.infer

export const ConnectivityTimestampSchema = type('number.integer').configure({
  ref: 'ConnectivityTimestamp',
})

export type ConnectivityTimestamp = typeof ConnectivityTimestampSchema.infer

export const DisconnectReasonSchema = type('string').configure({ ref: 'DisconnectReason' })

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
})
  .describe('The connectivity status of the thing.')
  .configure({ ref: 'ThingConnectivity' })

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
})
  .describe('The thing search index document.')
  .configure({ ref: 'ThingDocument' })

export type ThingDocument = typeof ThingDocumentSchema.infer

export const ThingDocumentListSchema = type(ThingDocumentSchema)
  .array()
  .configure({ ref: 'ThingDocumentList' })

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
})
  .describe('The thing group search index document.')
  .configure({ ref: 'ThingGroupDocument' })

export type ThingGroupDocument = typeof ThingGroupDocumentSchema.infer

export const ThingGroupDocumentListSchema = type(ThingGroupDocumentSchema)
  .array()
  .configure({ ref: 'ThingGroupDocumentList' })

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
}).configure({ ref: 'SearchIndexResponse' })

export type SearchIndexResponse = typeof SearchIndexResponseSchema.infer

export const SetDefaultAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
}).configure({ ref: 'SetDefaultAuthorizerResponse' })

export type SetDefaultAuthorizerResponse = typeof SetDefaultAuthorizerResponseSchema.infer

export const StartAuditMitigationActionsTaskResponseSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the audit mitigation task. This matches the <code>taskId</code> that you specified in the request.',
    ),
  ),
}).configure({ ref: 'StartAuditMitigationActionsTaskResponse' })

export type StartAuditMitigationActionsTaskResponse =
  typeof StartAuditMitigationActionsTaskResponseSchema.infer

export const TaskAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'TaskAlreadyExistsException',
})

export type TaskAlreadyExistsException = typeof TaskAlreadyExistsExceptionSchema.infer

export const StartDetectMitigationActionsTaskResponseSchema = type({
  'taskId?': type(MitigationActionsTaskIdSchema).and(
    type('unknown').describe(' The unique identifier of the task. '),
  ),
}).configure({ ref: 'StartDetectMitigationActionsTaskResponse' })

export type StartDetectMitigationActionsTaskResponse =
  typeof StartDetectMitigationActionsTaskResponseSchema.infer

export const StartOnDemandAuditTaskResponseSchema = type({
  'taskId?': type(AuditTaskIdSchema).and(
    type('unknown').describe('The ID of the on-demand audit you started.'),
  ),
}).configure({ ref: 'StartOnDemandAuditTaskResponse' })

export type StartOnDemandAuditTaskResponse = typeof StartOnDemandAuditTaskResponseSchema.infer

export const StartThingRegistrationTaskResponseSchema = type({
  'taskId?': type(TaskIdSchema).and(
    type('unknown').describe('The bulk thing provisioning task ID.'),
  ),
}).configure({ ref: 'StartThingRegistrationTaskResponse' })

export type StartThingRegistrationTaskResponse =
  typeof StartThingRegistrationTaskResponseSchema.infer

export const StopThingRegistrationTaskResponseSchema = type({}).configure({
  ref: 'StopThingRegistrationTaskResponse',
})

export type StopThingRegistrationTaskResponse = typeof StopThingRegistrationTaskResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const ActionTypeSchema = type("'PUBLISH' | 'SUBSCRIBE' | 'RECEIVE' | 'CONNECT'").configure({
  ref: 'ActionType',
})

export type ActionType = typeof ActionTypeSchema.infer

export const ResourceSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array().configure({ ref: 'Resources' })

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
})
  .describe('A collection of authorization information.')
  .configure({ ref: 'AuthInfo' })

export type AuthInfo = typeof AuthInfoSchema.infer

export const AllowedSchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe('A list of policies that allowed the authentication.'),
  ),
})
  .describe('Contains information that allowed the authorization.')
  .configure({ ref: 'Allowed' })

export type Allowed = typeof AllowedSchema.infer

export const ImplicitDenySchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe(
      "Policies that don't contain a matching allow or deny statement for the specified action on the specified resource. ",
    ),
  ),
})
  .describe(
    "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
  )
  .configure({ ref: 'ImplicitDeny' })

export type ImplicitDeny = typeof ImplicitDenySchema.infer

export const ExplicitDenySchema = type({
  'policies?': type(PoliciesSchema).and(
    type('unknown').describe('The policies that denied the authorization.'),
  ),
})
  .describe('Information that explicitly denies authorization.')
  .configure({ ref: 'ExplicitDeny' })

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
})
  .describe('Contains information that denied the authorization.')
  .configure({ ref: 'Denied' })

export type Denied = typeof DeniedSchema.infer

export const AuthDecisionSchema = type("'ALLOWED' | 'EXPLICIT_DENY' | 'IMPLICIT_DENY'").configure({
  ref: 'AuthDecision',
})

export type AuthDecision = typeof AuthDecisionSchema.infer

export const MissingContextValueSchema = type('string').configure({ ref: 'MissingContextValue' })

export type MissingContextValue = typeof MissingContextValueSchema.infer

export const MissingContextValuesSchema = type(MissingContextValueSchema)
  .array()
  .configure({ ref: 'MissingContextValues' })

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
})
  .describe('The authorizer result.')
  .configure({ ref: 'AuthResult' })

export type AuthResult = typeof AuthResultSchema.infer

export const AuthResultsSchema = type(AuthResultSchema).array().configure({ ref: 'AuthResults' })

export type AuthResults = typeof AuthResultsSchema.infer

export const TestAuthorizationResponseSchema = type({
  'authResults?': type(AuthResultsSchema).and(
    type('unknown').describe('The authentication results.'),
  ),
}).configure({ ref: 'TestAuthorizationResponse' })

export type TestAuthorizationResponse = typeof TestAuthorizationResponseSchema.infer

export const IsAuthenticatedSchema = type('boolean').configure({ ref: 'IsAuthenticated' })

export type IsAuthenticated = typeof IsAuthenticatedSchema.infer

export const PrincipalIdSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PrincipalId' })

export type PrincipalId = typeof PrincipalIdSchema.infer

export const PolicyDocumentsSchema = type(PolicyDocumentSchema)
  .array()
  .configure({ ref: 'PolicyDocuments' })

export type PolicyDocuments = typeof PolicyDocumentsSchema.infer

export const SecondsSchema = type('number.integer').configure({ ref: 'Seconds' })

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
}).configure({ ref: 'TestInvokeAuthorizerResponse' })

export type TestInvokeAuthorizerResponse = typeof TestInvokeAuthorizerResponseSchema.infer

export const HttpHeaderValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'HttpHeaderValue' })

export type HttpHeaderValue = typeof HttpHeaderValueSchema.infer

export const HttpHeadersSchema = type({ '[string]': HttpHeaderValueSchema }).configure({
  ref: 'HttpHeaders',
})

export type HttpHeaders = typeof HttpHeadersSchema.infer

export const HttpQueryStringSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'HttpQueryString' })

export type HttpQueryString = typeof HttpQueryStringSchema.infer

export const MqttUsernameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'MqttUsername' })

export type MqttUsername = typeof MqttUsernameSchema.infer

export const MqttPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'MqttPassword' })

export type MqttPassword = typeof MqttPasswordSchema.infer

export const MqttClientIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))
  .configure({ ref: 'MqttClientId' })

export type MqttClientId = typeof MqttClientIdSchema.infer

export const ServerNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
  .configure({ ref: 'ServerName' })

export type ServerName = typeof ServerNameSchema.infer

export const InvalidResponseExceptionSchema = type('unknown').configure({
  ref: 'InvalidResponseException',
})

export type InvalidResponseException = typeof InvalidResponseExceptionSchema.infer

export const TransferCertificateResponseSchema = type({
  'transferredCertificateArn?': type(CertificateArnSchema).and(
    type('unknown').describe('The ARN of the certificate.'),
  ),
})
  .describe('The output from the TransferCertificate operation.')
  .configure({ ref: 'TransferCertificateResponse' })

export type TransferCertificateResponse = typeof TransferCertificateResponseSchema.infer

export const TransferConflictExceptionSchema = type('unknown').configure({
  ref: 'TransferConflictException',
})

export type TransferConflictException = typeof TransferConflictExceptionSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateAccountAuditConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateAccountAuditConfigurationResponse',
})

export type UpdateAccountAuditConfigurationResponse =
  typeof UpdateAccountAuditConfigurationResponseSchema.infer

export const UpdateAuditSuppressionResponseSchema = type({}).configure({
  ref: 'UpdateAuditSuppressionResponse',
})

export type UpdateAuditSuppressionResponse = typeof UpdateAuditSuppressionResponseSchema.infer

export const UpdateAuthorizerResponseSchema = type({
  'authorizerName?': type(AuthorizerNameSchema).and(
    type('unknown').describe('The authorizer name.'),
  ),
  'authorizerArn?': type(AuthorizerArnSchema).and(type('unknown').describe('The authorizer ARN.')),
}).configure({ ref: 'UpdateAuthorizerResponse' })

export type UpdateAuthorizerResponse = typeof UpdateAuthorizerResponseSchema.infer

export const UpdateBillingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The latest version of the billing group.'),
  ),
}).configure({ ref: 'UpdateBillingGroupResponse' })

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
}).configure({ ref: 'UpdateCustomMetricResponse' })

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
}).configure({ ref: 'UpdateDimensionResponse' })

export type UpdateDimensionResponse = typeof UpdateDimensionResponseSchema.infer

export const UpdateDomainConfigurationResponseSchema = type({
  'domainConfigurationName?': type(ReservedDomainConfigurationNameSchema).and(
    type('unknown').describe('The name of the domain configuration that was updated.'),
  ),
  'domainConfigurationArn?': type(DomainConfigurationArnSchema).and(
    type('unknown').describe('The ARN of the domain configuration that was updated.'),
  ),
}).configure({ ref: 'UpdateDomainConfigurationResponse' })

export type UpdateDomainConfigurationResponse = typeof UpdateDomainConfigurationResponseSchema.infer

export const UpdateDynamicThingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(type('unknown').describe('The dynamic thing group version.')),
}).configure({ ref: 'UpdateDynamicThingGroupResponse' })

export type UpdateDynamicThingGroupResponse = typeof UpdateDynamicThingGroupResponseSchema.infer

export const UpdateEventConfigurationsResponseSchema = type({}).configure({
  ref: 'UpdateEventConfigurationsResponse',
})

export type UpdateEventConfigurationsResponse = typeof UpdateEventConfigurationsResponseSchema.infer

export const UpdateIndexingConfigurationResponseSchema = type({}).configure({
  ref: 'UpdateIndexingConfigurationResponse',
})

export type UpdateIndexingConfigurationResponse =
  typeof UpdateIndexingConfigurationResponseSchema.infer

export const UpdateMitigationActionResponseSchema = type({
  'actionArn?': type(MitigationActionArnSchema).and(
    type('unknown').describe('The ARN for the new mitigation action.'),
  ),
  'actionId?': type(MitigationActionIdSchema).and(
    type('unknown').describe('A unique identifier for the mitigation action.'),
  ),
}).configure({ ref: 'UpdateMitigationActionResponse' })

export type UpdateMitigationActionResponse = typeof UpdateMitigationActionResponseSchema.infer

export const UpdateProvisioningTemplateResponseSchema = type({}).configure({
  ref: 'UpdateProvisioningTemplateResponse',
})

export type UpdateProvisioningTemplateResponse =
  typeof UpdateProvisioningTemplateResponseSchema.infer

export const UpdateRoleAliasResponseSchema = type({
  'roleAlias?': type(RoleAliasSchema).and(type('unknown').describe('The role alias.')),
  'roleAliasArn?': type(RoleAliasArnSchema).and(type('unknown').describe('The role alias ARN.')),
}).configure({ ref: 'UpdateRoleAliasResponse' })

export type UpdateRoleAliasResponse = typeof UpdateRoleAliasResponseSchema.infer

export const UpdateScheduledAuditResponseSchema = type({
  'scheduledAuditArn?': type(ScheduledAuditArnSchema).and(
    type('unknown').describe('The ARN of the scheduled audit.'),
  ),
}).configure({ ref: 'UpdateScheduledAuditResponse' })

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
}).configure({ ref: 'UpdateSecurityProfileResponse' })

export type UpdateSecurityProfileResponse = typeof UpdateSecurityProfileResponseSchema.infer

export const UpdateStreamResponseSchema = type({
  'streamId?': type(StreamIdSchema).and(type('unknown').describe('The stream ID.')),
  'streamArn?': type(StreamArnSchema).and(type('unknown').describe('The stream ARN.')),
  'description?': type(StreamDescriptionSchema).and(
    type('unknown').describe('A description of the stream.'),
  ),
  'streamVersion?': type(StreamVersionSchema).and(type('unknown').describe('The stream version.')),
}).configure({ ref: 'UpdateStreamResponse' })

export type UpdateStreamResponse = typeof UpdateStreamResponseSchema.infer

export const UpdateThingResponseSchema = type({})
  .describe('The output from the UpdateThing operation.')
  .configure({ ref: 'UpdateThingResponse' })

export type UpdateThingResponse = typeof UpdateThingResponseSchema.infer

export const UpdateThingGroupResponseSchema = type({
  'version?': type(VersionSchema).and(
    type('unknown').describe('The version of the updated thing group.'),
  ),
}).configure({ ref: 'UpdateThingGroupResponse' })

export type UpdateThingGroupResponse = typeof UpdateThingGroupResponseSchema.infer

export const UpdateThingGroupsForThingResponseSchema = type({}).configure({
  ref: 'UpdateThingGroupsForThingResponse',
})

export type UpdateThingGroupsForThingResponse = typeof UpdateThingGroupsForThingResponseSchema.infer

export const UpdateTopicRuleDestinationResponseSchema = type({}).configure({
  ref: 'UpdateTopicRuleDestinationResponse',
})

export type UpdateTopicRuleDestinationResponse =
  typeof UpdateTopicRuleDestinationResponseSchema.infer

export const ValidSchema = type('boolean').configure({ ref: 'Valid' })

export type Valid = typeof ValidSchema.infer

export const ValidationErrorSchema = type({
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The description of an error found in the behaviors.'),
  ),
})
  .describe('Information about an error found in a behavior specification.')
  .configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const ValidationErrorsSchema = type(ValidationErrorSchema)
  .array()
  .configure({ ref: 'ValidationErrors' })

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const ValidateSecurityProfileBehaviorsResponseSchema = type({
  'valid?': type(ValidSchema).and(type('unknown').describe('True if the behaviors were valid.')),
  'validationErrors?': type(ValidationErrorsSchema).and(
    type('unknown').describe('The list of any errors found in the behaviors.'),
  ),
}).configure({ ref: 'ValidateSecurityProfileBehaviorsResponse' })

export type ValidateSecurityProfileBehaviorsResponse =
  typeof ValidateSecurityProfileBehaviorsResponseSchema.infer

export const SetAsActiveSchema = type('boolean').configure({ ref: 'SetAsActive' })

export type SetAsActive = typeof SetAsActiveSchema.infer

export const AcceptCertificateTransferRequestSchema = type({})
  .describe('The input for the AcceptCertificateTransfer operation.')
  .configure({ ref: 'AcceptCertificateTransferRequest' })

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
}).configure({ ref: 'AddThingToBillingGroupRequest' })

export type AddThingToBillingGroupRequest = typeof AddThingToBillingGroupRequestSchema.infer

export const OverrideDynamicGroupsSchema = type('boolean').configure({
  ref: 'OverrideDynamicGroups',
})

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
}).configure({ ref: 'AddThingToThingGroupRequest' })

export type AddThingToThingGroupRequest = typeof AddThingToThingGroupRequestSchema.infer

export const AlertTargetTypeSchema = type("'SNS'")
  .describe('The type of alert target: one of "SNS".')
  .configure({ ref: 'AlertTargetType' })

export type AlertTargetType = typeof AlertTargetTypeSchema.infer

export const AllowAutoRegistrationSchema = type('boolean').configure({
  ref: 'AllowAutoRegistration',
})

export type AllowAutoRegistration = typeof AllowAutoRegistrationSchema.infer

export const AscendingOrderSchema = type('boolean').configure({ ref: 'AscendingOrder' })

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
}).configure({ ref: 'AssociateTargetsWithJobRequest' })

export type AssociateTargetsWithJobRequest = typeof AssociateTargetsWithJobRequestSchema.infer

export const AttachPolicyRequestSchema = type({
  target: type(PolicyTargetSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
    ),
  ),
}).configure({ ref: 'AttachPolicyRequest' })

export type AttachPolicyRequest = typeof AttachPolicyRequestSchema.infer

export const PrincipalSchema = type('string').configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const AttachPrincipalPolicyRequestSchema = type({})
  .describe('The input for the AttachPrincipalPolicy operation.')
  .configure({ ref: 'AttachPrincipalPolicyRequest' })

export type AttachPrincipalPolicyRequest = typeof AttachPrincipalPolicyRequestSchema.infer

export const AttachSecurityProfileRequestSchema = type({}).configure({
  ref: 'AttachSecurityProfileRequest',
})

export type AttachSecurityProfileRequest = typeof AttachSecurityProfileRequestSchema.infer

export const AttachThingPrincipalRequestSchema = type({})
  .describe('The input for the AttachThingPrincipal operation.')
  .configure({ ref: 'AttachThingPrincipalRequest' })

export type AttachThingPrincipalRequest = typeof AttachThingPrincipalRequestSchema.infer

export const AttributeKeySchema = type('string').configure({ ref: 'AttributeKey' })

export type AttributeKey = typeof AttributeKeySchema.infer

export const AuditNotificationTypeSchema = type("'SNS'").configure({ ref: 'AuditNotificationType' })

export type AuditNotificationType = typeof AuditNotificationTypeSchema.infer

export const AuthInfosSchema = type(type(AuthInfoSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'AuthInfos' })

export type AuthInfos = typeof AuthInfosSchema.infer

export const AwsJobAbortConfigSchema = type({
  abortCriteriaList: type(AwsJobAbortCriteriaListSchema).and(
    type('unknown').describe('The list of criteria that determine when and how to abort the job.'),
  ),
})
  .describe('The criteria that determine when and how a job abort takes place.')
  .configure({ ref: 'AwsJobAbortConfig' })

export type AwsJobAbortConfig = typeof AwsJobAbortConfigSchema.infer

export const AwsJobTimeoutConfigSchema = type({
  'inProgressTimeoutInMinutes?': type(AwsJobTimeoutInProgressTimeoutInMinutesSchema).and(
    type('unknown').describe(
      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
    ),
  ),
})
  .describe(
    'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  )
  .configure({ ref: 'AwsJobTimeoutConfig' })

export type AwsJobTimeoutConfig = typeof AwsJobTimeoutConfigSchema.infer

export const BehaviorCriteriaTypeSchema = type(
  "'STATIC' | 'STATISTICAL' | 'MACHINE_LEARNING'",
).configure({ ref: 'BehaviorCriteriaType' })

export type BehaviorCriteriaType = typeof BehaviorCriteriaTypeSchema.infer

export const BucketsAggregationTypeSchema = type({
  'termsAggregation?': type(TermsAggregationSchema).and(
    type('unknown').describe(
      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
    ),
  ),
})
  .describe('The type of bucketed aggregation performed.')
  .configure({ ref: 'BucketsAggregationType' })

export type BucketsAggregationType = typeof BucketsAggregationTypeSchema.infer

export const CancelAuditMitigationActionsTaskRequestSchema = type({}).configure({
  ref: 'CancelAuditMitigationActionsTaskRequest',
})

export type CancelAuditMitigationActionsTaskRequest =
  typeof CancelAuditMitigationActionsTaskRequestSchema.infer

export const CancelAuditTaskRequestSchema = type({}).configure({ ref: 'CancelAuditTaskRequest' })

export type CancelAuditTaskRequest = typeof CancelAuditTaskRequestSchema.infer

export const CancelCertificateTransferRequestSchema = type({})
  .describe('The input for the CancelCertificateTransfer operation.')
  .configure({ ref: 'CancelCertificateTransferRequest' })

export type CancelCertificateTransferRequest = typeof CancelCertificateTransferRequestSchema.infer

export const CancelDetectMitigationActionsTaskRequestSchema = type({}).configure({
  ref: 'CancelDetectMitigationActionsTaskRequest',
})

export type CancelDetectMitigationActionsTaskRequest =
  typeof CancelDetectMitigationActionsTaskRequestSchema.infer

export const ForceFlagSchema = type('boolean').configure({ ref: 'ForceFlag' })

export type ForceFlag = typeof ForceFlagSchema.infer

export const ExpectedVersionSchema = type('number.integer').configure({ ref: 'ExpectedVersion' })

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
}).configure({ ref: 'CancelJobExecutionRequest' })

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
}).configure({ ref: 'CancelJobRequest' })

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const CertificateSigningRequestSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'CertificateSigningRequest' })

export type CertificateSigningRequest = typeof CertificateSigningRequestSchema.infer

export const ClearDefaultAuthorizerRequestSchema = type({}).configure({
  ref: 'ClearDefaultAuthorizerRequest',
})

export type ClearDefaultAuthorizerRequest = typeof ClearDefaultAuthorizerRequestSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const ConfirmationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ConfirmationToken' })

export type ConfirmationToken = typeof ConfirmationTokenSchema.infer

export const ConfirmTopicRuleDestinationRequestSchema = type({}).configure({
  ref: 'ConfirmTopicRuleDestinationRequest',
})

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
}).configure({ ref: 'CreateAuditSuppressionRequest' })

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
}).configure({ ref: 'CreateAuthorizerRequest' })

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequestSchema.infer

export const CreateBillingGroupRequestSchema = type({
  'billingGroupProperties?': type(BillingGroupPropertiesSchema).and(
    type('unknown').describe('The properties of the billing group.'),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the billing group.'),
  ),
}).configure({ ref: 'CreateBillingGroupRequest' })

export type CreateBillingGroupRequest = typeof CreateBillingGroupRequestSchema.infer

export const CreateCertificateFromCsrRequestSchema = type({
  certificateSigningRequest: type(CertificateSigningRequestSchema).and(
    type('unknown').describe('The certificate signing request (CSR).'),
  ),
})
  .describe('The input for the CreateCertificateFromCsr operation.')
  .configure({ ref: 'CreateCertificateFromCsrRequest' })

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
}).configure({ ref: 'CreateCustomMetricRequest' })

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
}).configure({ ref: 'CreateDimensionRequest' })

export type CreateDimensionRequest = typeof CreateDimensionRequestSchema.infer

export const ServerCertificateArnsSchema = type(type(AcmCertificateArnSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'ServerCertificateArns' })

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
}).configure({ ref: 'CreateDomainConfigurationRequest' })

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
}).configure({ ref: 'CreateDynamicThingGroupRequest' })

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
}).configure({ ref: 'CreateFleetMetricRequest' })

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
}).configure({ ref: 'CreateJobRequest' })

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
}).configure({ ref: 'CreateJobTemplateRequest' })

export type CreateJobTemplateRequest = typeof CreateJobTemplateRequestSchema.infer

export const CreateKeysAndCertificateRequestSchema = type({})
  .describe(
    '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  )
  .configure({ ref: 'CreateKeysAndCertificateRequest' })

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
}).configure({ ref: 'CreateMitigationActionRequest' })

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
}).configure({ ref: 'CreateOTAUpdateRequest' })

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
})
  .describe('The input for the CreatePolicy operation.')
  .configure({ ref: 'CreatePolicyRequest' })

export type CreatePolicyRequest = typeof CreatePolicyRequestSchema.infer

export const SetAsDefaultSchema = type('boolean').configure({ ref: 'SetAsDefault' })

export type SetAsDefault = typeof SetAsDefaultSchema.infer

export const CreatePolicyVersionRequestSchema = type({
  policyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
    ),
  ),
})
  .describe('The input for the CreatePolicyVersion operation.')
  .configure({ ref: 'CreatePolicyVersionRequest' })

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequestSchema.infer

export const CreateProvisioningClaimRequestSchema = type({}).configure({
  ref: 'CreateProvisioningClaimRequest',
})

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
}).configure({ ref: 'CreateProvisioningTemplateRequest' })

export type CreateProvisioningTemplateRequest = typeof CreateProvisioningTemplateRequestSchema.infer

export const CreateProvisioningTemplateVersionRequestSchema = type({
  templateBody: type(TemplateBodySchema).and(
    type('unknown').describe('The JSON formatted contents of the provisioning template.'),
  ),
}).configure({ ref: 'CreateProvisioningTemplateVersionRequest' })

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
}).configure({ ref: 'CreateRoleAliasRequest' })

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
}).configure({ ref: 'CreateScheduledAuditRequest' })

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
}).configure({ ref: 'CreateSecurityProfileRequest' })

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
}).configure({ ref: 'CreateStreamRequest' })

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
}).configure({ ref: 'CreateThingGroupRequest' })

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
})
  .describe('The input for the CreateThing operation.')
  .configure({ ref: 'CreateThingRequest' })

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
})
  .describe('The input for the CreateThingType operation.')
  .configure({ ref: 'CreateThingTypeRequest' })

export type CreateThingTypeRequest = typeof CreateThingTypeRequestSchema.infer

export const TopicRuleDestinationConfigurationSchema = type({
  'httpUrlConfiguration?': type(HttpUrlDestinationConfigurationSchema).and(
    type('unknown').describe('Configuration of the HTTP URL.'),
  ),
  'vpcConfiguration?': type(VpcDestinationConfigurationSchema).and(
    type('unknown').describe('Configuration of the virtual private cloud (VPC) connection.'),
  ),
})
  .describe('Configuration of the topic rule destination.')
  .configure({ ref: 'TopicRuleDestinationConfiguration' })

export type TopicRuleDestinationConfiguration = typeof TopicRuleDestinationConfigurationSchema.infer

export const CreateTopicRuleDestinationRequestSchema = type({
  destinationConfiguration: type(TopicRuleDestinationConfigurationSchema).and(
    type('unknown').describe('The topic rule destination configuration.'),
  ),
}).configure({ ref: 'CreateTopicRuleDestinationRequest' })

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
})
  .describe('Describes a rule.')
  .configure({ ref: 'TopicRulePayload' })

export type TopicRulePayload = typeof TopicRulePayloadSchema.infer

export const CreateTopicRuleRequestSchema = type({
  topicRulePayload: type(TopicRulePayloadSchema).and(type('unknown').describe('The rule payload.')),
})
  .describe('The input for the CreateTopicRule operation.')
  .configure({ ref: 'CreateTopicRuleRequest' })

export type CreateTopicRuleRequest = typeof CreateTopicRuleRequestSchema.infer

export const DeleteScheduledAuditsSchema = type('boolean').configure({
  ref: 'DeleteScheduledAudits',
})

export type DeleteScheduledAudits = typeof DeleteScheduledAuditsSchema.infer

export const DeleteAccountAuditConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteAccountAuditConfigurationRequest',
})

export type DeleteAccountAuditConfigurationRequest =
  typeof DeleteAccountAuditConfigurationRequestSchema.infer

export const DeleteAdditionalMetricsToRetainSchema = type('boolean').configure({
  ref: 'DeleteAdditionalMetricsToRetain',
})

export type DeleteAdditionalMetricsToRetain = typeof DeleteAdditionalMetricsToRetainSchema.infer

export const DeleteAlertTargetsSchema = type('boolean').configure({ ref: 'DeleteAlertTargets' })

export type DeleteAlertTargets = typeof DeleteAlertTargetsSchema.infer

export const DeleteAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
}).configure({ ref: 'DeleteAuditSuppressionRequest' })

export type DeleteAuditSuppressionRequest = typeof DeleteAuditSuppressionRequestSchema.infer

export const DeleteAuthorizerRequestSchema = type({}).configure({ ref: 'DeleteAuthorizerRequest' })

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequestSchema.infer

export const DeleteBehaviorsSchema = type('boolean').configure({ ref: 'DeleteBehaviors' })

export type DeleteBehaviors = typeof DeleteBehaviorsSchema.infer

export const OptionalVersionSchema = type('number.integer').configure({ ref: 'OptionalVersion' })

export type OptionalVersion = typeof OptionalVersionSchema.infer

export const DeleteBillingGroupRequestSchema = type({}).configure({
  ref: 'DeleteBillingGroupRequest',
})

export type DeleteBillingGroupRequest = typeof DeleteBillingGroupRequestSchema.infer

export const DeleteCACertificateRequestSchema = type({})
  .describe('Input for the DeleteCACertificate operation.')
  .configure({ ref: 'DeleteCACertificateRequest' })

export type DeleteCACertificateRequest = typeof DeleteCACertificateRequestSchema.infer

export const ForceDeleteSchema = type('boolean').configure({ ref: 'ForceDelete' })

export type ForceDelete = typeof ForceDeleteSchema.infer

export const DeleteCertificateRequestSchema = type({})
  .describe('The input for the DeleteCertificate operation.')
  .configure({ ref: 'DeleteCertificateRequest' })

export type DeleteCertificateRequest = typeof DeleteCertificateRequestSchema.infer

export const DeleteCustomMetricRequestSchema = type({}).configure({
  ref: 'DeleteCustomMetricRequest',
})

export type DeleteCustomMetricRequest = typeof DeleteCustomMetricRequestSchema.infer

export const DeleteDimensionRequestSchema = type({}).configure({ ref: 'DeleteDimensionRequest' })

export type DeleteDimensionRequest = typeof DeleteDimensionRequestSchema.infer

export const DeleteDomainConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteDomainConfigurationRequest',
})

export type DeleteDomainConfigurationRequest = typeof DeleteDomainConfigurationRequestSchema.infer

export const DeleteDynamicThingGroupRequestSchema = type({}).configure({
  ref: 'DeleteDynamicThingGroupRequest',
})

export type DeleteDynamicThingGroupRequest = typeof DeleteDynamicThingGroupRequestSchema.infer

export const DeleteFleetMetricRequestSchema = type({}).configure({
  ref: 'DeleteFleetMetricRequest',
})

export type DeleteFleetMetricRequest = typeof DeleteFleetMetricRequestSchema.infer

export const DeleteJobExecutionRequestSchema = type({}).configure({
  ref: 'DeleteJobExecutionRequest',
})

export type DeleteJobExecutionRequest = typeof DeleteJobExecutionRequestSchema.infer

export const DeleteJobRequestSchema = type({}).configure({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = typeof DeleteJobRequestSchema.infer

export const DeleteJobTemplateRequestSchema = type({}).configure({
  ref: 'DeleteJobTemplateRequest',
})

export type DeleteJobTemplateRequest = typeof DeleteJobTemplateRequestSchema.infer

export const DeleteMitigationActionRequestSchema = type({}).configure({
  ref: 'DeleteMitigationActionRequest',
})

export type DeleteMitigationActionRequest = typeof DeleteMitigationActionRequestSchema.infer

export const DeleteStreamSchema = type('boolean').configure({ ref: 'DeleteStream' })

export type DeleteStream = typeof DeleteStreamSchema.infer

export const ForceDeleteAWSJobSchema = type('boolean').configure({ ref: 'ForceDeleteAWSJob' })

export type ForceDeleteAWSJob = typeof ForceDeleteAWSJobSchema.infer

export const DeleteOTAUpdateRequestSchema = type({}).configure({ ref: 'DeleteOTAUpdateRequest' })

export type DeleteOTAUpdateRequest = typeof DeleteOTAUpdateRequestSchema.infer

export const DeletePolicyRequestSchema = type({})
  .describe('The input for the DeletePolicy operation.')
  .configure({ ref: 'DeletePolicyRequest' })

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const DeletePolicyVersionRequestSchema = type({})
  .describe('The input for the DeletePolicyVersion operation.')
  .configure({ ref: 'DeletePolicyVersionRequest' })

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequestSchema.infer

export const DeleteProvisioningTemplateRequestSchema = type({}).configure({
  ref: 'DeleteProvisioningTemplateRequest',
})

export type DeleteProvisioningTemplateRequest = typeof DeleteProvisioningTemplateRequestSchema.infer

export const DeleteProvisioningTemplateVersionRequestSchema = type({}).configure({
  ref: 'DeleteProvisioningTemplateVersionRequest',
})

export type DeleteProvisioningTemplateVersionRequest =
  typeof DeleteProvisioningTemplateVersionRequestSchema.infer

export const DeleteRegistrationCodeRequestSchema = type({})
  .describe('The input for the DeleteRegistrationCode operation.')
  .configure({ ref: 'DeleteRegistrationCodeRequest' })

export type DeleteRegistrationCodeRequest = typeof DeleteRegistrationCodeRequestSchema.infer

export const DeleteRoleAliasRequestSchema = type({}).configure({ ref: 'DeleteRoleAliasRequest' })

export type DeleteRoleAliasRequest = typeof DeleteRoleAliasRequestSchema.infer

export const DeleteScheduledAuditRequestSchema = type({}).configure({
  ref: 'DeleteScheduledAuditRequest',
})

export type DeleteScheduledAuditRequest = typeof DeleteScheduledAuditRequestSchema.infer

export const DeleteSecurityProfileRequestSchema = type({}).configure({
  ref: 'DeleteSecurityProfileRequest',
})

export type DeleteSecurityProfileRequest = typeof DeleteSecurityProfileRequestSchema.infer

export const DeleteStreamRequestSchema = type({}).configure({ ref: 'DeleteStreamRequest' })

export type DeleteStreamRequest = typeof DeleteStreamRequestSchema.infer

export const DeleteThingGroupRequestSchema = type({}).configure({ ref: 'DeleteThingGroupRequest' })

export type DeleteThingGroupRequest = typeof DeleteThingGroupRequestSchema.infer

export const DeleteThingRequestSchema = type({})
  .describe('The input for the DeleteThing operation.')
  .configure({ ref: 'DeleteThingRequest' })

export type DeleteThingRequest = typeof DeleteThingRequestSchema.infer

export const DeleteThingTypeRequestSchema = type({})
  .describe('The input for the DeleteThingType operation.')
  .configure({ ref: 'DeleteThingTypeRequest' })

export type DeleteThingTypeRequest = typeof DeleteThingTypeRequestSchema.infer

export const DeleteTopicRuleDestinationRequestSchema = type({}).configure({
  ref: 'DeleteTopicRuleDestinationRequest',
})

export type DeleteTopicRuleDestinationRequest = typeof DeleteTopicRuleDestinationRequestSchema.infer

export const DeleteTopicRuleRequestSchema = type({})
  .describe('The input for the DeleteTopicRule operation.')
  .configure({ ref: 'DeleteTopicRuleRequest' })

export type DeleteTopicRuleRequest = typeof DeleteTopicRuleRequestSchema.infer

export const DeleteV2LoggingLevelRequestSchema = type({}).configure({
  ref: 'DeleteV2LoggingLevelRequest',
})

export type DeleteV2LoggingLevelRequest = typeof DeleteV2LoggingLevelRequestSchema.infer

export const UndoDeprecateSchema = type('boolean').configure({ ref: 'UndoDeprecate' })

export type UndoDeprecate = typeof UndoDeprecateSchema.infer

export const DeprecateThingTypeRequestSchema = type({
  'undoDeprecate?': type(UndoDeprecateSchema).and(
    type('unknown').describe(
      'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
    ),
  ),
})
  .describe('The input for the DeprecateThingType operation.')
  .configure({ ref: 'DeprecateThingTypeRequest' })

export type DeprecateThingTypeRequest = typeof DeprecateThingTypeRequestSchema.infer

export const DescribeAccountAuditConfigurationRequestSchema = type({}).configure({
  ref: 'DescribeAccountAuditConfigurationRequest',
})

export type DescribeAccountAuditConfigurationRequest =
  typeof DescribeAccountAuditConfigurationRequestSchema.infer

export const DescribeAuditFindingRequestSchema = type({}).configure({
  ref: 'DescribeAuditFindingRequest',
})

export type DescribeAuditFindingRequest = typeof DescribeAuditFindingRequestSchema.infer

export const DescribeAuditMitigationActionsTaskRequestSchema = type({}).configure({
  ref: 'DescribeAuditMitigationActionsTaskRequest',
})

export type DescribeAuditMitigationActionsTaskRequest =
  typeof DescribeAuditMitigationActionsTaskRequestSchema.infer

export const DescribeAuditSuppressionRequestSchema = type({
  checkName: AuditCheckNameSchema,
  resourceIdentifier: ResourceIdentifierSchema,
}).configure({ ref: 'DescribeAuditSuppressionRequest' })

export type DescribeAuditSuppressionRequest = typeof DescribeAuditSuppressionRequestSchema.infer

export const DescribeAuditTaskRequestSchema = type({}).configure({
  ref: 'DescribeAuditTaskRequest',
})

export type DescribeAuditTaskRequest = typeof DescribeAuditTaskRequestSchema.infer

export const DescribeAuthorizerRequestSchema = type({}).configure({
  ref: 'DescribeAuthorizerRequest',
})

export type DescribeAuthorizerRequest = typeof DescribeAuthorizerRequestSchema.infer

export const DescribeBillingGroupRequestSchema = type({}).configure({
  ref: 'DescribeBillingGroupRequest',
})

export type DescribeBillingGroupRequest = typeof DescribeBillingGroupRequestSchema.infer

export const DescribeCACertificateRequestSchema = type({})
  .describe('The input for the DescribeCACertificate operation.')
  .configure({ ref: 'DescribeCACertificateRequest' })

export type DescribeCACertificateRequest = typeof DescribeCACertificateRequestSchema.infer

export const DescribeCertificateRequestSchema = type({})
  .describe('The input for the DescribeCertificate operation.')
  .configure({ ref: 'DescribeCertificateRequest' })

export type DescribeCertificateRequest = typeof DescribeCertificateRequestSchema.infer

export const DescribeCustomMetricRequestSchema = type({}).configure({
  ref: 'DescribeCustomMetricRequest',
})

export type DescribeCustomMetricRequest = typeof DescribeCustomMetricRequestSchema.infer

export const DescribeDefaultAuthorizerRequestSchema = type({}).configure({
  ref: 'DescribeDefaultAuthorizerRequest',
})

export type DescribeDefaultAuthorizerRequest = typeof DescribeDefaultAuthorizerRequestSchema.infer

export const DescribeDetectMitigationActionsTaskRequestSchema = type({}).configure({
  ref: 'DescribeDetectMitigationActionsTaskRequest',
})

export type DescribeDetectMitigationActionsTaskRequest =
  typeof DescribeDetectMitigationActionsTaskRequestSchema.infer

export const DescribeDimensionRequestSchema = type({}).configure({
  ref: 'DescribeDimensionRequest',
})

export type DescribeDimensionRequest = typeof DescribeDimensionRequestSchema.infer

export const DescribeDomainConfigurationRequestSchema = type({}).configure({
  ref: 'DescribeDomainConfigurationRequest',
})

export type DescribeDomainConfigurationRequest =
  typeof DescribeDomainConfigurationRequestSchema.infer

export const EndpointTypeSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'EndpointType' })

export type EndpointType = typeof EndpointTypeSchema.infer

export const DescribeEndpointRequestSchema = type({})
  .describe('The input for the DescribeEndpoint operation.')
  .configure({ ref: 'DescribeEndpointRequest' })

export type DescribeEndpointRequest = typeof DescribeEndpointRequestSchema.infer

export const DescribeEventConfigurationsRequestSchema = type({}).configure({
  ref: 'DescribeEventConfigurationsRequest',
})

export type DescribeEventConfigurationsRequest =
  typeof DescribeEventConfigurationsRequestSchema.infer

export const DescribeFleetMetricRequestSchema = type({}).configure({
  ref: 'DescribeFleetMetricRequest',
})

export type DescribeFleetMetricRequest = typeof DescribeFleetMetricRequestSchema.infer

export const DescribeIndexRequestSchema = type({}).configure({ ref: 'DescribeIndexRequest' })

export type DescribeIndexRequest = typeof DescribeIndexRequestSchema.infer

export const DescribeJobExecutionRequestSchema = type({}).configure({
  ref: 'DescribeJobExecutionRequest',
})

export type DescribeJobExecutionRequest = typeof DescribeJobExecutionRequestSchema.infer

export const DescribeJobRequestSchema = type({}).configure({ ref: 'DescribeJobRequest' })

export type DescribeJobRequest = typeof DescribeJobRequestSchema.infer

export const DescribeJobTemplateRequestSchema = type({}).configure({
  ref: 'DescribeJobTemplateRequest',
})

export type DescribeJobTemplateRequest = typeof DescribeJobTemplateRequestSchema.infer

export const DescribeManagedJobTemplateRequestSchema = type({}).configure({
  ref: 'DescribeManagedJobTemplateRequest',
})

export type DescribeManagedJobTemplateRequest = typeof DescribeManagedJobTemplateRequestSchema.infer

export const DescribeMitigationActionRequestSchema = type({}).configure({
  ref: 'DescribeMitigationActionRequest',
})

export type DescribeMitigationActionRequest = typeof DescribeMitigationActionRequestSchema.infer

export const DescribeProvisioningTemplateRequestSchema = type({}).configure({
  ref: 'DescribeProvisioningTemplateRequest',
})

export type DescribeProvisioningTemplateRequest =
  typeof DescribeProvisioningTemplateRequestSchema.infer

export const DescribeProvisioningTemplateVersionRequestSchema = type({}).configure({
  ref: 'DescribeProvisioningTemplateVersionRequest',
})

export type DescribeProvisioningTemplateVersionRequest =
  typeof DescribeProvisioningTemplateVersionRequestSchema.infer

export const DescribeRoleAliasRequestSchema = type({}).configure({
  ref: 'DescribeRoleAliasRequest',
})

export type DescribeRoleAliasRequest = typeof DescribeRoleAliasRequestSchema.infer

export const DescribeScheduledAuditRequestSchema = type({}).configure({
  ref: 'DescribeScheduledAuditRequest',
})

export type DescribeScheduledAuditRequest = typeof DescribeScheduledAuditRequestSchema.infer

export const DescribeSecurityProfileRequestSchema = type({}).configure({
  ref: 'DescribeSecurityProfileRequest',
})

export type DescribeSecurityProfileRequest = typeof DescribeSecurityProfileRequestSchema.infer

export const DescribeStreamRequestSchema = type({}).configure({ ref: 'DescribeStreamRequest' })

export type DescribeStreamRequest = typeof DescribeStreamRequestSchema.infer

export const DescribeThingGroupRequestSchema = type({}).configure({
  ref: 'DescribeThingGroupRequest',
})

export type DescribeThingGroupRequest = typeof DescribeThingGroupRequestSchema.infer

export const DescribeThingRegistrationTaskRequestSchema = type({}).configure({
  ref: 'DescribeThingRegistrationTaskRequest',
})

export type DescribeThingRegistrationTaskRequest =
  typeof DescribeThingRegistrationTaskRequestSchema.infer

export const DescribeThingRequestSchema = type({})
  .describe('The input for the DescribeThing operation.')
  .configure({ ref: 'DescribeThingRequest' })

export type DescribeThingRequest = typeof DescribeThingRequestSchema.infer

export const DescribeThingTypeRequestSchema = type({})
  .describe('The input for the DescribeThingType operation.')
  .configure({ ref: 'DescribeThingTypeRequest' })

export type DescribeThingTypeRequest = typeof DescribeThingTypeRequestSchema.infer

export const DetachPolicyRequestSchema = type({
  target: type(PolicyTargetSchema).and(
    type('unknown').describe('The target from which the policy will be detached.'),
  ),
}).configure({ ref: 'DetachPolicyRequest' })

export type DetachPolicyRequest = typeof DetachPolicyRequestSchema.infer

export const DetachPrincipalPolicyRequestSchema = type({})
  .describe('The input for the DetachPrincipalPolicy operation.')
  .configure({ ref: 'DetachPrincipalPolicyRequest' })

export type DetachPrincipalPolicyRequest = typeof DetachPrincipalPolicyRequestSchema.infer

export const DetachSecurityProfileRequestSchema = type({}).configure({
  ref: 'DetachSecurityProfileRequest',
})

export type DetachSecurityProfileRequest = typeof DetachSecurityProfileRequestSchema.infer

export const DetachThingPrincipalRequestSchema = type({})
  .describe('The input for the DetachThingPrincipal operation.')
  .configure({ ref: 'DetachThingPrincipalRequest' })

export type DetachThingPrincipalRequest = typeof DetachThingPrincipalRequestSchema.infer

export const DetailsKeySchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DetailsKey' })

export type DetailsKey = typeof DetailsKeySchema.infer

export const DetectMitigationActionsToExecuteListSchema = type(
  type(MitigationActionNameSchema).array(),
)
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'DetectMitigationActionsToExecuteList' })

export type DetectMitigationActionsToExecuteList =
  typeof DetectMitigationActionsToExecuteListSchema.infer

export const DisableTopicRuleRequestSchema = type({})
  .describe('The input for the DisableTopicRuleRequest operation.')
  .configure({ ref: 'DisableTopicRuleRequest' })

export type DisableTopicRuleRequest = typeof DisableTopicRuleRequestSchema.infer

export const EnableTopicRuleRequestSchema = type({})
  .describe('The input for the EnableTopicRuleRequest operation.')
  .configure({ ref: 'EnableTopicRuleRequest' })

export type EnableTopicRuleRequest = typeof EnableTopicRuleRequestSchema.infer

export const EventTypeSchema = type(
  "'THING' | 'THING_GROUP' | 'THING_TYPE' | 'THING_GROUP_MEMBERSHIP' | 'THING_GROUP_HIERARCHY' | 'THING_TYPE_ASSOCIATION' | 'JOB' | 'JOB_EXECUTION' | 'POLICY' | 'CERTIFICATE' | 'CA_CERTIFICATE'",
).configure({ ref: 'EventType' })

export type EventType = typeof EventTypeSchema.infer

export const TinyMaxResultsSchema = type('number.integer >= 1 & number.integer <= 10').configure({
  ref: 'TinyMaxResults',
})

export type TinyMaxResults = typeof TinyMaxResultsSchema.infer

export const GetBehaviorModelTrainingSummariesRequestSchema = type({}).configure({
  ref: 'GetBehaviorModelTrainingSummariesRequest',
})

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
}).configure({ ref: 'GetBucketsAggregationRequest' })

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
}).configure({ ref: 'GetCardinalityRequest' })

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
}).configure({ ref: 'GetEffectivePoliciesRequest' })

export type GetEffectivePoliciesRequest = typeof GetEffectivePoliciesRequestSchema.infer

export const GetIndexingConfigurationRequestSchema = type({}).configure({
  ref: 'GetIndexingConfigurationRequest',
})

export type GetIndexingConfigurationRequest = typeof GetIndexingConfigurationRequestSchema.infer

export const GetJobDocumentRequestSchema = type({}).configure({ ref: 'GetJobDocumentRequest' })

export type GetJobDocumentRequest = typeof GetJobDocumentRequestSchema.infer

export const GetLoggingOptionsRequestSchema = type({})
  .describe('The input for the GetLoggingOptions operation.')
  .configure({ ref: 'GetLoggingOptionsRequest' })

export type GetLoggingOptionsRequest = typeof GetLoggingOptionsRequestSchema.infer

export const GetOTAUpdateRequestSchema = type({}).configure({ ref: 'GetOTAUpdateRequest' })

export type GetOTAUpdateRequest = typeof GetOTAUpdateRequestSchema.infer

export const PercentListSchema = type(PercentSchema).array().configure({ ref: 'PercentList' })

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
}).configure({ ref: 'GetPercentilesRequest' })

export type GetPercentilesRequest = typeof GetPercentilesRequestSchema.infer

export const GetPolicyRequestSchema = type({})
  .describe('The input for the GetPolicy operation.')
  .configure({ ref: 'GetPolicyRequest' })

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const GetPolicyVersionRequestSchema = type({})
  .describe('The input for the GetPolicyVersion operation.')
  .configure({ ref: 'GetPolicyVersionRequest' })

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequestSchema.infer

export const GetRegistrationCodeRequestSchema = type({})
  .describe('The input to the GetRegistrationCode operation.')
  .configure({ ref: 'GetRegistrationCodeRequest' })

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
}).configure({ ref: 'GetStatisticsRequest' })

export type GetStatisticsRequest = typeof GetStatisticsRequestSchema.infer

export const GetTopicRuleDestinationRequestSchema = type({}).configure({
  ref: 'GetTopicRuleDestinationRequest',
})

export type GetTopicRuleDestinationRequest = typeof GetTopicRuleDestinationRequestSchema.infer

export const GetTopicRuleRequestSchema = type({})
  .describe('The input for the GetTopicRule operation.')
  .configure({ ref: 'GetTopicRuleRequest' })

export type GetTopicRuleRequest = typeof GetTopicRuleRequestSchema.infer

export const GetV2LoggingOptionsRequestSchema = type({}).configure({
  ref: 'GetV2LoggingOptionsRequest',
})

export type GetV2LoggingOptionsRequest = typeof GetV2LoggingOptionsRequestSchema.infer

export const HttpContextSchema = type({
  'headers?': type(HttpHeadersSchema).and(
    type('unknown').describe('The header keys and values in an HTTP authorization request.'),
  ),
  'queryString?': type(HttpQueryStringSchema).and(
    type('unknown').describe('The query string keys and values in an HTTP authorization request.'),
  ),
})
  .describe('Specifies the HTTP context to use for the test authorizer request.')
  .configure({ ref: 'HttpContext' })

export type HttpContext = typeof HttpContextSchema.infer

export const HttpHeaderNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'HttpHeaderName' })

export type HttpHeaderName = typeof HttpHeaderNameSchema.infer

export const KeyNameSchema = type('string')
  .and(/[a-zA-Z0-9:_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'KeyName' })

export type KeyName = typeof KeyNameSchema.infer

export const LaserMaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'LaserMaxResults',
})

export type LaserMaxResults = typeof LaserMaxResultsSchema.infer

export const ListSuppressedAlertsSchema = type('boolean').configure({ ref: 'ListSuppressedAlerts' })

export type ListSuppressedAlerts = typeof ListSuppressedAlertsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListActiveViolationsRequestSchema = type({}).configure({
  ref: 'ListActiveViolationsRequest',
})

export type ListActiveViolationsRequest = typeof ListActiveViolationsRequestSchema.infer

export const RecursiveSchema = type('boolean').configure({ ref: 'Recursive' })

export type Recursive = typeof RecursiveSchema.infer

export const PageSizeSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'PageSize',
})

export type PageSize = typeof PageSizeSchema.infer

export const ListAttachedPoliciesRequestSchema = type({}).configure({
  ref: 'ListAttachedPoliciesRequest',
})

export type ListAttachedPoliciesRequest = typeof ListAttachedPoliciesRequestSchema.infer

export const ListSuppressedFindingsSchema = type('boolean').configure({
  ref: 'ListSuppressedFindings',
})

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
}).configure({ ref: 'ListAuditFindingsRequest' })

export type ListAuditFindingsRequest = typeof ListAuditFindingsRequestSchema.infer

export const ListAuditMitigationActionsExecutionsRequestSchema = type({}).configure({
  ref: 'ListAuditMitigationActionsExecutionsRequest',
})

export type ListAuditMitigationActionsExecutionsRequest =
  typeof ListAuditMitigationActionsExecutionsRequestSchema.infer

export const ListAuditMitigationActionsTasksRequestSchema = type({}).configure({
  ref: 'ListAuditMitigationActionsTasksRequest',
})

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
}).configure({ ref: 'ListAuditSuppressionsRequest' })

export type ListAuditSuppressionsRequest = typeof ListAuditSuppressionsRequestSchema.infer

export const ListAuditTasksRequestSchema = type({}).configure({ ref: 'ListAuditTasksRequest' })

export type ListAuditTasksRequest = typeof ListAuditTasksRequestSchema.infer

export const ListAuthorizersRequestSchema = type({}).configure({ ref: 'ListAuthorizersRequest' })

export type ListAuthorizersRequest = typeof ListAuthorizersRequestSchema.infer

export const RegistryMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 250',
).configure({ ref: 'RegistryMaxResults' })

export type RegistryMaxResults = typeof RegistryMaxResultsSchema.infer

export const ListBillingGroupsRequestSchema = type({}).configure({
  ref: 'ListBillingGroupsRequest',
})

export type ListBillingGroupsRequest = typeof ListBillingGroupsRequestSchema.infer

export const ListCACertificatesRequestSchema = type({})
  .describe('Input for the ListCACertificates operation.')
  .configure({ ref: 'ListCACertificatesRequest' })

export type ListCACertificatesRequest = typeof ListCACertificatesRequestSchema.infer

export const ListCertificatesByCARequestSchema = type({})
  .describe('The input to the ListCertificatesByCA operation.')
  .configure({ ref: 'ListCertificatesByCARequest' })

export type ListCertificatesByCARequest = typeof ListCertificatesByCARequestSchema.infer

export const ListCertificatesRequestSchema = type({})
  .describe('The input for the ListCertificates operation.')
  .configure({ ref: 'ListCertificatesRequest' })

export type ListCertificatesRequest = typeof ListCertificatesRequestSchema.infer

export const ListCustomMetricsRequestSchema = type({}).configure({
  ref: 'ListCustomMetricsRequest',
})

export type ListCustomMetricsRequest = typeof ListCustomMetricsRequestSchema.infer

export const ListDetectMitigationActionsExecutionsRequestSchema = type({}).configure({
  ref: 'ListDetectMitigationActionsExecutionsRequest',
})

export type ListDetectMitigationActionsExecutionsRequest =
  typeof ListDetectMitigationActionsExecutionsRequestSchema.infer

export const ListDetectMitigationActionsTasksRequestSchema = type({}).configure({
  ref: 'ListDetectMitigationActionsTasksRequest',
})

export type ListDetectMitigationActionsTasksRequest =
  typeof ListDetectMitigationActionsTasksRequestSchema.infer

export const ListDimensionsRequestSchema = type({}).configure({ ref: 'ListDimensionsRequest' })

export type ListDimensionsRequest = typeof ListDimensionsRequestSchema.infer

export const ListDomainConfigurationsRequestSchema = type({}).configure({
  ref: 'ListDomainConfigurationsRequest',
})

export type ListDomainConfigurationsRequest = typeof ListDomainConfigurationsRequestSchema.infer

export const ListFleetMetricsRequestSchema = type({}).configure({ ref: 'ListFleetMetricsRequest' })

export type ListFleetMetricsRequest = typeof ListFleetMetricsRequestSchema.infer

export const QueryMaxResultsSchema = type('number.integer >= 1 & number.integer <= 500').configure({
  ref: 'QueryMaxResults',
})

export type QueryMaxResults = typeof QueryMaxResultsSchema.infer

export const ListIndicesRequestSchema = type({}).configure({ ref: 'ListIndicesRequest' })

export type ListIndicesRequest = typeof ListIndicesRequestSchema.infer

export const ListJobExecutionsForJobRequestSchema = type({}).configure({
  ref: 'ListJobExecutionsForJobRequest',
})

export type ListJobExecutionsForJobRequest = typeof ListJobExecutionsForJobRequestSchema.infer

export const ListJobExecutionsForThingRequestSchema = type({}).configure({
  ref: 'ListJobExecutionsForThingRequest',
})

export type ListJobExecutionsForThingRequest = typeof ListJobExecutionsForThingRequestSchema.infer

export const ListJobTemplatesRequestSchema = type({}).configure({ ref: 'ListJobTemplatesRequest' })

export type ListJobTemplatesRequest = typeof ListJobTemplatesRequestSchema.infer

export const ListJobsRequestSchema = type({}).configure({ ref: 'ListJobsRequest' })

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ListManagedJobTemplatesRequestSchema = type({}).configure({
  ref: 'ListManagedJobTemplatesRequest',
})

export type ListManagedJobTemplatesRequest = typeof ListManagedJobTemplatesRequestSchema.infer

export const ListMetricValuesRequestSchema = type({}).configure({ ref: 'ListMetricValuesRequest' })

export type ListMetricValuesRequest = typeof ListMetricValuesRequestSchema.infer

export const ListMitigationActionsRequestSchema = type({}).configure({
  ref: 'ListMitigationActionsRequest',
})

export type ListMitigationActionsRequest = typeof ListMitigationActionsRequestSchema.infer

export const ListOTAUpdatesRequestSchema = type({}).configure({ ref: 'ListOTAUpdatesRequest' })

export type ListOTAUpdatesRequest = typeof ListOTAUpdatesRequestSchema.infer

export const ListOutgoingCertificatesRequestSchema = type({})
  .describe('The input to the ListOutgoingCertificates operation.')
  .configure({ ref: 'ListOutgoingCertificatesRequest' })

export type ListOutgoingCertificatesRequest = typeof ListOutgoingCertificatesRequestSchema.infer

export const ListPoliciesRequestSchema = type({})
  .describe('The input for the ListPolicies operation.')
  .configure({ ref: 'ListPoliciesRequest' })

export type ListPoliciesRequest = typeof ListPoliciesRequestSchema.infer

export const ListPolicyPrincipalsRequestSchema = type({})
  .describe('The input for the ListPolicyPrincipals operation.')
  .configure({ ref: 'ListPolicyPrincipalsRequest' })

export type ListPolicyPrincipalsRequest = typeof ListPolicyPrincipalsRequestSchema.infer

export const ListPolicyVersionsRequestSchema = type({})
  .describe('The input for the ListPolicyVersions operation.')
  .configure({ ref: 'ListPolicyVersionsRequest' })

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequestSchema.infer

export const ListPrincipalPoliciesRequestSchema = type({})
  .describe('The input for the ListPrincipalPolicies operation.')
  .configure({ ref: 'ListPrincipalPoliciesRequest' })

export type ListPrincipalPoliciesRequest = typeof ListPrincipalPoliciesRequestSchema.infer

export const ListPrincipalThingsRequestSchema = type({})
  .describe('The input for the ListPrincipalThings operation.')
  .configure({ ref: 'ListPrincipalThingsRequest' })

export type ListPrincipalThingsRequest = typeof ListPrincipalThingsRequestSchema.infer

export const ListProvisioningTemplateVersionsRequestSchema = type({}).configure({
  ref: 'ListProvisioningTemplateVersionsRequest',
})

export type ListProvisioningTemplateVersionsRequest =
  typeof ListProvisioningTemplateVersionsRequestSchema.infer

export const ListProvisioningTemplatesRequestSchema = type({}).configure({
  ref: 'ListProvisioningTemplatesRequest',
})

export type ListProvisioningTemplatesRequest = typeof ListProvisioningTemplatesRequestSchema.infer

export const ListRelatedResourcesForAuditFindingRequestSchema = type({}).configure({
  ref: 'ListRelatedResourcesForAuditFindingRequest',
})

export type ListRelatedResourcesForAuditFindingRequest =
  typeof ListRelatedResourcesForAuditFindingRequestSchema.infer

export const ListRoleAliasesRequestSchema = type({}).configure({ ref: 'ListRoleAliasesRequest' })

export type ListRoleAliasesRequest = typeof ListRoleAliasesRequestSchema.infer

export const ListScheduledAuditsRequestSchema = type({}).configure({
  ref: 'ListScheduledAuditsRequest',
})

export type ListScheduledAuditsRequest = typeof ListScheduledAuditsRequestSchema.infer

export const ListSecurityProfilesForTargetRequestSchema = type({}).configure({
  ref: 'ListSecurityProfilesForTargetRequest',
})

export type ListSecurityProfilesForTargetRequest =
  typeof ListSecurityProfilesForTargetRequestSchema.infer

export const ListSecurityProfilesRequestSchema = type({}).configure({
  ref: 'ListSecurityProfilesRequest',
})

export type ListSecurityProfilesRequest = typeof ListSecurityProfilesRequestSchema.infer

export const ListStreamsRequestSchema = type({}).configure({ ref: 'ListStreamsRequest' })

export type ListStreamsRequest = typeof ListStreamsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListTargetsForPolicyRequestSchema = type({}).configure({
  ref: 'ListTargetsForPolicyRequest',
})

export type ListTargetsForPolicyRequest = typeof ListTargetsForPolicyRequestSchema.infer

export const ListTargetsForSecurityProfileRequestSchema = type({}).configure({
  ref: 'ListTargetsForSecurityProfileRequest',
})

export type ListTargetsForSecurityProfileRequest =
  typeof ListTargetsForSecurityProfileRequestSchema.infer

export const ListThingGroupsForThingRequestSchema = type({}).configure({
  ref: 'ListThingGroupsForThingRequest',
})

export type ListThingGroupsForThingRequest = typeof ListThingGroupsForThingRequestSchema.infer

export const RecursiveWithoutDefaultSchema = type('boolean').configure({
  ref: 'RecursiveWithoutDefault',
})

export type RecursiveWithoutDefault = typeof RecursiveWithoutDefaultSchema.infer

export const ListThingGroupsRequestSchema = type({}).configure({ ref: 'ListThingGroupsRequest' })

export type ListThingGroupsRequest = typeof ListThingGroupsRequestSchema.infer

export const ListThingPrincipalsRequestSchema = type({})
  .describe('The input for the ListThingPrincipal operation.')
  .configure({ ref: 'ListThingPrincipalsRequest' })

export type ListThingPrincipalsRequest = typeof ListThingPrincipalsRequestSchema.infer

export const ListThingRegistrationTaskReportsRequestSchema = type({}).configure({
  ref: 'ListThingRegistrationTaskReportsRequest',
})

export type ListThingRegistrationTaskReportsRequest =
  typeof ListThingRegistrationTaskReportsRequestSchema.infer

export const ListThingRegistrationTasksRequestSchema = type({}).configure({
  ref: 'ListThingRegistrationTasksRequest',
})

export type ListThingRegistrationTasksRequest = typeof ListThingRegistrationTasksRequestSchema.infer

export const ListThingTypesRequestSchema = type({})
  .describe('The input for the ListThingTypes operation.')
  .configure({ ref: 'ListThingTypesRequest' })

export type ListThingTypesRequest = typeof ListThingTypesRequestSchema.infer

export const ListThingsInBillingGroupRequestSchema = type({}).configure({
  ref: 'ListThingsInBillingGroupRequest',
})

export type ListThingsInBillingGroupRequest = typeof ListThingsInBillingGroupRequestSchema.infer

export const ListThingsInThingGroupRequestSchema = type({}).configure({
  ref: 'ListThingsInThingGroupRequest',
})

export type ListThingsInThingGroupRequest = typeof ListThingsInThingGroupRequestSchema.infer

export const UsePrefixAttributeValueSchema = type('boolean').configure({
  ref: 'usePrefixAttributeValue',
})

export type UsePrefixAttributeValue = typeof UsePrefixAttributeValueSchema.infer

export const ListThingsRequestSchema = type({})
  .describe('The input for the ListThings operation.')
  .configure({ ref: 'ListThingsRequest' })

export type ListThingsRequest = typeof ListThingsRequestSchema.infer

export const TopicRuleDestinationMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'TopicRuleDestinationMaxResults' })

export type TopicRuleDestinationMaxResults = typeof TopicRuleDestinationMaxResultsSchema.infer

export const ListTopicRuleDestinationsRequestSchema = type({}).configure({
  ref: 'ListTopicRuleDestinationsRequest',
})

export type ListTopicRuleDestinationsRequest = typeof ListTopicRuleDestinationsRequestSchema.infer

export const TopicSchema = type('string').configure({ ref: 'Topic' })

export type Topic = typeof TopicSchema.infer

export const TopicRuleMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
).configure({ ref: 'TopicRuleMaxResults' })

export type TopicRuleMaxResults = typeof TopicRuleMaxResultsSchema.infer

export const ListTopicRulesRequestSchema = type({})
  .describe('The input for the ListTopicRules operation.')
  .configure({ ref: 'ListTopicRulesRequest' })

export type ListTopicRulesRequest = typeof ListTopicRulesRequestSchema.infer

export const SkyfallMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 250',
).configure({ ref: 'SkyfallMaxResults' })

export type SkyfallMaxResults = typeof SkyfallMaxResultsSchema.infer

export const ListV2LoggingLevelsRequestSchema = type({}).configure({
  ref: 'ListV2LoggingLevelsRequest',
})

export type ListV2LoggingLevelsRequest = typeof ListV2LoggingLevelsRequestSchema.infer

export const ListViolationEventsRequestSchema = type({}).configure({
  ref: 'ListViolationEventsRequest',
})

export type ListViolationEventsRequest = typeof ListViolationEventsRequestSchema.infer

export const LoggingOptionsPayloadSchema = type({
  roleArn: type(AwsArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that grants access.'),
  ),
  'logLevel?': type(LogLevelSchema).and(type('unknown').describe('The log level.')),
})
  .describe('Describes the logging options payload.')
  .configure({ ref: 'LoggingOptionsPayload' })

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
})
  .describe('Specifies the MQTT context to use for the test authorizer request')
  .configure({ ref: 'MqttContext' })

export type MqttContext = typeof MqttContextSchema.infer

export const ParameterSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Parameter' })

export type Parameter = typeof ParameterSchema.infer

export const ParametersSchema = type({ '[string]': ValueSchema }).configure({ ref: 'Parameters' })

export type Parameters = typeof ParametersSchema.infer

export const PolicyNamesSchema = type(PolicyNameSchema).array().configure({ ref: 'PolicyNames' })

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
}).configure({ ref: 'PutVerificationStateOnViolationRequest' })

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
})
  .describe('The input to the RegisterCACertificate operation.')
  .configure({ ref: 'RegisterCACertificateRequest' })

export type RegisterCACertificateRequest = typeof RegisterCACertificateRequestSchema.infer

export const SetAsActiveFlagSchema = type('boolean').configure({ ref: 'SetAsActiveFlag' })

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
})
  .describe('The input to the RegisterCertificate operation.')
  .configure({ ref: 'RegisterCertificateRequest' })

export type RegisterCertificateRequest = typeof RegisterCertificateRequestSchema.infer

export const RegisterCertificateWithoutCARequestSchema = type({
  certificatePem: type(CertificatePemSchema).and(
    type('unknown').describe('The certificate data, in PEM format.'),
  ),
  'status?': type(CertificateStatusSchema).and(
    type('unknown').describe('The status of the register certificate request.'),
  ),
}).configure({ ref: 'RegisterCertificateWithoutCARequest' })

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
}).configure({ ref: 'RegisterThingRequest' })

export type RegisterThingRequest = typeof RegisterThingRequestSchema.infer

export const RejectCertificateTransferRequestSchema = type({
  'rejectReason?': type(MessageSchema).and(
    type('unknown').describe('The reason the certificate transfer was rejected.'),
  ),
})
  .describe('The input for the RejectCertificateTransfer operation.')
  .configure({ ref: 'RejectCertificateTransferRequest' })

export type RejectCertificateTransferRequest = typeof RejectCertificateTransferRequestSchema.infer

export const RemoveAuthorizerConfigSchema = type('boolean').configure({
  ref: 'RemoveAuthorizerConfig',
})

export type RemoveAuthorizerConfig = typeof RemoveAuthorizerConfigSchema.infer

export const RemoveAutoRegistrationSchema = type('boolean').configure({
  ref: 'RemoveAutoRegistration',
})

export type RemoveAutoRegistration = typeof RemoveAutoRegistrationSchema.infer

export const RemoveHookSchema = type('boolean').configure({ ref: 'RemoveHook' })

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
}).configure({ ref: 'RemoveThingFromBillingGroupRequest' })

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
}).configure({ ref: 'RemoveThingFromThingGroupRequest' })

export type RemoveThingFromThingGroupRequest = typeof RemoveThingFromThingGroupRequestSchema.infer

export const RemoveThingTypeSchema = type('boolean').configure({ ref: 'RemoveThingType' })

export type RemoveThingType = typeof RemoveThingTypeSchema.infer

export const ReplaceTopicRuleRequestSchema = type({
  topicRulePayload: type(TopicRulePayloadSchema).and(type('unknown').describe('The rule payload.')),
})
  .describe('The input for the ReplaceTopicRule operation.')
  .configure({ ref: 'ReplaceTopicRuleRequest' })

export type ReplaceTopicRuleRequest = typeof ReplaceTopicRuleRequestSchema.infer

export const ResourceLogicalIdSchema = type('string').configure({ ref: 'ResourceLogicalId' })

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
}).configure({ ref: 'SearchIndexRequest' })

export type SearchIndexRequest = typeof SearchIndexRequestSchema.infer

export const SetDefaultAuthorizerRequestSchema = type({
  authorizerName: type(AuthorizerNameSchema).and(type('unknown').describe('The authorizer name.')),
}).configure({ ref: 'SetDefaultAuthorizerRequest' })

export type SetDefaultAuthorizerRequest = typeof SetDefaultAuthorizerRequestSchema.infer

export const SetDefaultPolicyVersionRequestSchema = type({})
  .describe('The input for the SetDefaultPolicyVersion operation.')
  .configure({ ref: 'SetDefaultPolicyVersionRequest' })

export type SetDefaultPolicyVersionRequest = typeof SetDefaultPolicyVersionRequestSchema.infer

export const SetLoggingOptionsRequestSchema = type({
  loggingOptionsPayload: type(LoggingOptionsPayloadSchema).and(
    type('unknown').describe('The logging options payload.'),
  ),
})
  .describe('The input for the SetLoggingOptions operation.')
  .configure({ ref: 'SetLoggingOptionsRequest' })

export type SetLoggingOptionsRequest = typeof SetLoggingOptionsRequestSchema.infer

export const SetV2LoggingLevelRequestSchema = type({
  logTarget: type(LogTargetSchema).and(type('unknown').describe('The log target.')),
  logLevel: type(LogLevelSchema).and(type('unknown').describe('The log level.')),
}).configure({ ref: 'SetV2LoggingLevelRequest' })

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
}).configure({ ref: 'SetV2LoggingOptionsRequest' })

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
}).configure({ ref: 'StartAuditMitigationActionsTaskRequest' })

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
}).configure({ ref: 'StartDetectMitigationActionsTaskRequest' })

export type StartDetectMitigationActionsTaskRequest =
  typeof StartDetectMitigationActionsTaskRequestSchema.infer

export const StartOnDemandAuditTaskRequestSchema = type({
  targetCheckNames: type(TargetAuditCheckNamesSchema).and(
    type('unknown').describe(
      'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
    ),
  ),
}).configure({ ref: 'StartOnDemandAuditTaskRequest' })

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
}).configure({ ref: 'StartThingRegistrationTaskRequest' })

export type StartThingRegistrationTaskRequest = typeof StartThingRegistrationTaskRequestSchema.infer

export const StopThingRegistrationTaskRequestSchema = type({}).configure({
  ref: 'StopThingRegistrationTaskRequest',
})

export type StopThingRegistrationTaskRequest = typeof StopThingRegistrationTaskRequestSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  tags: type(TagListSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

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
}).configure({ ref: 'TestAuthorizationRequest' })

export type TestAuthorizationRequest = typeof TestAuthorizationRequestSchema.infer

export const TokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6144 || ctx.mustBe('at most 6144 characters'))
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const TokenSignatureSchema = type('string')
  .and(/[A-Za-z0-9+\/]+={0,2}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2560 || ctx.mustBe('at most 2560 characters'))
  .configure({ ref: 'TokenSignature' })

export type TokenSignature = typeof TokenSignatureSchema.infer

export const TlsContextSchema = type({
  'serverName?': type(ServerNameSchema).and(
    type('unknown').describe(
      'The value of the <code>serverName</code> key in a TLS authorization request.',
    ),
  ),
})
  .describe('Specifies the TLS context to use for the test authorizer request.')
  .configure({ ref: 'TlsContext' })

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
}).configure({ ref: 'TestInvokeAuthorizerRequest' })

export type TestInvokeAuthorizerRequest = typeof TestInvokeAuthorizerRequestSchema.infer

export const ThingGroupListSchema = type(ThingGroupNameSchema)
  .array()
  .configure({ ref: 'ThingGroupList' })

export type ThingGroupList = typeof ThingGroupListSchema.infer

export const TransferCertificateRequestSchema = type({
  'transferMessage?': type(MessageSchema).and(type('unknown').describe('The transfer message.')),
})
  .describe('The input for the TransferCertificate operation.')
  .configure({ ref: 'TransferCertificateRequest' })

export type TransferCertificateRequest = typeof TransferCertificateRequestSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(ResourceArnSchema).and(type('unknown').describe('The ARN of the resource.')),
  tagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('A list of the keys of the tags to be removed from the resource.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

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
}).configure({ ref: 'UpdateAccountAuditConfigurationRequest' })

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
}).configure({ ref: 'UpdateAuditSuppressionRequest' })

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
}).configure({ ref: 'UpdateAuthorizerRequest' })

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
}).configure({ ref: 'UpdateBillingGroupRequest' })

export type UpdateBillingGroupRequest = typeof UpdateBillingGroupRequestSchema.infer

export const UpdateCACertificateRequestSchema = type({
  'registrationConfig?': type(RegistrationConfigSchema).and(
    type('unknown').describe('Information about the registration configuration.'),
  ),
  'removeAutoRegistration?': type(RemoveAutoRegistrationSchema).and(
    type('unknown').describe('If true, removes auto registration.'),
  ),
})
  .describe('The input to the UpdateCACertificate operation.')
  .configure({ ref: 'UpdateCACertificateRequest' })

export type UpdateCACertificateRequest = typeof UpdateCACertificateRequestSchema.infer

export const UpdateCertificateRequestSchema = type({})
  .describe('The input for the UpdateCertificate operation.')
  .configure({ ref: 'UpdateCertificateRequest' })

export type UpdateCertificateRequest = typeof UpdateCertificateRequestSchema.infer

export const UpdateCustomMetricRequestSchema = type({
  displayName: type(CustomMetricDisplayNameSchema).and(
    type('unknown').describe(
      " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
    ),
  ),
}).configure({ ref: 'UpdateCustomMetricRequest' })

export type UpdateCustomMetricRequest = typeof UpdateCustomMetricRequestSchema.infer

export const UpdateDimensionRequestSchema = type({
  stringValues: type(DimensionStringValuesSchema).and(
    type('unknown').describe(
      'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
    ),
  ),
}).configure({ ref: 'UpdateDimensionRequest' })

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
}).configure({ ref: 'UpdateDomainConfigurationRequest' })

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
}).configure({ ref: 'UpdateDynamicThingGroupRequest' })

export type UpdateDynamicThingGroupRequest = typeof UpdateDynamicThingGroupRequestSchema.infer

export const UpdateEventConfigurationsRequestSchema = type({
  'eventConfigurations?': type(EventConfigurationsSchema).and(
    type('unknown').describe('The new event configuration values.'),
  ),
}).configure({ ref: 'UpdateEventConfigurationsRequest' })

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
}).configure({ ref: 'UpdateFleetMetricRequest' })

export type UpdateFleetMetricRequest = typeof UpdateFleetMetricRequestSchema.infer

export const UpdateIndexingConfigurationRequestSchema = type({
  'thingIndexingConfiguration?': type(ThingIndexingConfigurationSchema).and(
    type('unknown').describe('Thing indexing configuration.'),
  ),
  'thingGroupIndexingConfiguration?': type(ThingGroupIndexingConfigurationSchema).and(
    type('unknown').describe('Thing group indexing configuration.'),
  ),
}).configure({ ref: 'UpdateIndexingConfigurationRequest' })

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
}).configure({ ref: 'UpdateJobRequest' })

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
}).configure({ ref: 'UpdateMitigationActionRequest' })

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
}).configure({ ref: 'UpdateProvisioningTemplateRequest' })

export type UpdateProvisioningTemplateRequest = typeof UpdateProvisioningTemplateRequestSchema.infer

export const UpdateRoleAliasRequestSchema = type({
  'roleArn?': type(RoleArnSchema).and(type('unknown').describe('The role ARN.')),
  'credentialDurationSeconds?': type(CredentialDurationSecondsSchema).and(
    type('unknown').describe(
      '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
    ),
  ),
}).configure({ ref: 'UpdateRoleAliasRequest' })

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
}).configure({ ref: 'UpdateScheduledAuditRequest' })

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
}).configure({ ref: 'UpdateSecurityProfileRequest' })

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
}).configure({ ref: 'UpdateStreamRequest' })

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
}).configure({ ref: 'UpdateThingGroupRequest' })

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
}).configure({ ref: 'UpdateThingGroupsForThingRequest' })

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
})
  .describe('The input for the UpdateThing operation.')
  .configure({ ref: 'UpdateThingRequest' })

export type UpdateThingRequest = typeof UpdateThingRequestSchema.infer

export const UpdateTopicRuleDestinationRequestSchema = type({
  arn: type(AwsArnSchema).and(type('unknown').describe('The ARN of the topic rule destination.')),
  status: type(TopicRuleDestinationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
    ),
  ),
}).configure({ ref: 'UpdateTopicRuleDestinationRequest' })

export type UpdateTopicRuleDestinationRequest = typeof UpdateTopicRuleDestinationRequestSchema.infer

export const ValidateSecurityProfileBehaviorsRequestSchema = type({
  behaviors: type(BehaviorsSchema).and(
    type('unknown').describe(
      'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    ),
  ),
}).configure({ ref: 'ValidateSecurityProfileBehaviorsRequest' })

export type ValidateSecurityProfileBehaviorsRequest =
  typeof ValidateSecurityProfileBehaviorsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
