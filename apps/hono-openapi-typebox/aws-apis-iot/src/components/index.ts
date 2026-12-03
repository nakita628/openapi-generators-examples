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

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const TransferAlreadyCompletedExceptionSchema = Type.Any({
  ref: 'TransferAlreadyCompletedException',
})

export type TransferAlreadyCompletedException = Static<
  typeof TransferAlreadyCompletedExceptionSchema
>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const AddThingToBillingGroupResponseSchema = Type.Object(
  {},
  { ref: 'AddThingToBillingGroupResponse' },
)

export type AddThingToBillingGroupResponse = Static<typeof AddThingToBillingGroupResponseSchema>

export const AddThingToThingGroupResponseSchema = Type.Object(
  {},
  { ref: 'AddThingToThingGroupResponse' },
)

export type AddThingToThingGroupResponse = Static<typeof AddThingToThingGroupResponseSchema>

export const JobArnSchema = Type.String({ ref: 'JobArn' })

export type JobArn = Static<typeof JobArnSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type JobId = Static<typeof JobIdSchema>

export const JobDescriptionSchema = Type.String({
  ref: 'JobDescription',
  pattern: '[^\\p{C}]+',
  maxLength: 2028,
})

export type JobDescription = Static<typeof JobDescriptionSchema>

export const AssociateTargetsWithJobResponseSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([JobArnSchema, Type.Any({ description: 'An ARN identifying the job.' })]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A short text description of the job.' }),
      ]),
    ),
  },
  { ref: 'AssociateTargetsWithJobResponse' },
)

export type AssociateTargetsWithJobResponse = Static<typeof AssociateTargetsWithJobResponseSchema>

export const TargetArnSchema = Type.String({ ref: 'TargetArn', maxLength: 2048 })

export type TargetArn = Static<typeof TargetArnSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AttachSecurityProfileResponseSchema = Type.Object(
  {},
  { ref: 'AttachSecurityProfileResponse' },
)

export type AttachSecurityProfileResponse = Static<typeof AttachSecurityProfileResponseSchema>

export const VersionConflictExceptionSchema = Type.Any({ ref: 'VersionConflictException' })

export type VersionConflictException = Static<typeof VersionConflictExceptionSchema>

export const AttachThingPrincipalResponseSchema = Type.Object(
  {},
  {
    ref: 'AttachThingPrincipalResponse',
    description: 'The output from the AttachThingPrincipal operation.',
  },
)

export type AttachThingPrincipalResponse = Static<typeof AttachThingPrincipalResponseSchema>

export const CancelAuditMitigationActionsTaskResponseSchema = Type.Object(
  {},
  { ref: 'CancelAuditMitigationActionsTaskResponse' },
)

export type CancelAuditMitigationActionsTaskResponse = Static<
  typeof CancelAuditMitigationActionsTaskResponseSchema
>

export const CancelAuditTaskResponseSchema = Type.Object({}, { ref: 'CancelAuditTaskResponse' })

export type CancelAuditTaskResponse = Static<typeof CancelAuditTaskResponseSchema>

export const CancelDetectMitigationActionsTaskResponseSchema = Type.Object(
  {},
  { ref: 'CancelDetectMitigationActionsTaskResponse' },
)

export type CancelDetectMitigationActionsTaskResponse = Static<
  typeof CancelDetectMitigationActionsTaskResponseSchema
>

export const CancelJobResponseSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([JobArnSchema, Type.Any({ description: 'The job ARN.' })]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A short text description of the job.' }),
      ]),
    ),
  },
  { ref: 'CancelJobResponse' },
)

export type CancelJobResponse = Static<typeof CancelJobResponseSchema>

export const DetailsValueSchema = Type.String({
  ref: 'DetailsValue',
  pattern: '[^\\p{C}]+',
  minLength: 1,
})

export type DetailsValue = Static<typeof DetailsValueSchema>

export const InvalidStateTransitionExceptionSchema = Type.Any({
  ref: 'InvalidStateTransitionException',
})

export type InvalidStateTransitionException = Static<typeof InvalidStateTransitionExceptionSchema>

export const ClearDefaultAuthorizerResponseSchema = Type.Object(
  {},
  { ref: 'ClearDefaultAuthorizerResponse' },
)

export type ClearDefaultAuthorizerResponse = Static<typeof ClearDefaultAuthorizerResponseSchema>

export const ConfirmTopicRuleDestinationResponseSchema = Type.Object(
  {},
  { ref: 'ConfirmTopicRuleDestinationResponse' },
)

export type ConfirmTopicRuleDestinationResponse = Static<
  typeof ConfirmTopicRuleDestinationResponseSchema
>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const ConflictingResourceUpdateExceptionSchema = Type.Any({
  ref: 'ConflictingResourceUpdateException',
})

export type ConflictingResourceUpdateException = Static<
  typeof ConflictingResourceUpdateExceptionSchema
>

export const CreateAuditSuppressionResponseSchema = Type.Object(
  {},
  { ref: 'CreateAuditSuppressionResponse' },
)

export type CreateAuditSuppressionResponse = Static<typeof CreateAuditSuppressionResponseSchema>

export const CertificateIdSchema = Type.String({
  ref: 'CertificateId',
  pattern: '(0x)?[a-fA-F0-9]+',
  minLength: 64,
  maxLength: 64,
})

export type CertificateId = Static<typeof CertificateIdSchema>

export const CognitoIdentityPoolIdSchema = Type.String({ ref: 'CognitoIdentityPoolId' })

export type CognitoIdentityPoolId = Static<typeof CognitoIdentityPoolIdSchema>

export const ClientIdSchema = Type.String({ ref: 'ClientId' })

export type ClientId = Static<typeof ClientIdSchema>

export const PolicyNameSchema = Type.String({
  ref: 'PolicyName',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyVersionIdSchema = Type.String({ ref: 'PolicyVersionId', pattern: '[0-9]+' })

export type PolicyVersionId = Static<typeof PolicyVersionIdSchema>

export const PolicyVersionIdentifierSchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The name of the policy.' })]),
    ),
    policyVersionId: Type.Optional(
      Type.Intersect([
        PolicyVersionIdSchema,
        Type.Any({
          description: 'The ID of the version of the policy associated with the resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyVersionIdentifier',
    description: 'Information about the version of the policy associated with the resource.',
  },
)

export type PolicyVersionIdentifier = Static<typeof PolicyVersionIdentifierSchema>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '[0-9]+',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const RoleAliasArnSchema = Type.String({
  ref: 'RoleAliasArn',
  minLength: 1,
  maxLength: 2048,
})

export type RoleAliasArn = Static<typeof RoleAliasArnSchema>

export const IssuerCertificateSubjectSchema = Type.String({
  ref: 'IssuerCertificateSubject',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1000,
})

export type IssuerCertificateSubject = Static<typeof IssuerCertificateSubjectSchema>

export const IssuerIdSchema = Type.String({
  ref: 'IssuerId',
  pattern: '(0x)?[a-fA-F0-9]+',
  maxLength: 64,
})

export type IssuerId = Static<typeof IssuerIdSchema>

export const IssuerCertificateSerialNumberSchema = Type.String({
  ref: 'IssuerCertificateSerialNumber',
  pattern: '[a-fA-F0-9:]+',
  maxLength: 20,
})

export type IssuerCertificateSerialNumber = Static<typeof IssuerCertificateSerialNumberSchema>

export const IssuerCertificateIdentifierSchema = Type.Object(
  {
    issuerCertificateSubject: Type.Optional(
      Type.Intersect([
        IssuerCertificateSubjectSchema,
        Type.Any({ description: 'The subject of the issuer certificate.' }),
      ]),
    ),
    issuerId: Type.Optional(
      Type.Intersect([IssuerIdSchema, Type.Any({ description: 'The issuer ID.' })]),
    ),
    issuerCertificateSerialNumber: Type.Optional(
      Type.Intersect([
        IssuerCertificateSerialNumberSchema,
        Type.Any({ description: 'The issuer certificate serial number.' }),
      ]),
    ),
  },
  { ref: 'IssuerCertificateIdentifier', description: 'The certificate issuer indentifier.' },
)

export type IssuerCertificateIdentifier = Static<typeof IssuerCertificateIdentifierSchema>

export const CertificateArnSchema = Type.String({ ref: 'CertificateArn' })

export type CertificateArn = Static<typeof CertificateArnSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const AuthorizerNameSchema = Type.String({
  ref: 'AuthorizerName',
  pattern: '[\\w=,@-]+',
  minLength: 1,
  maxLength: 128,
})

export type AuthorizerName = Static<typeof AuthorizerNameSchema>

export const AuthorizerArnSchema = Type.String({ ref: 'AuthorizerArn', maxLength: 2048 })

export type AuthorizerArn = Static<typeof AuthorizerArnSchema>

export const CreateAuthorizerResponseSchema = Type.Object(
  {
    authorizerName: Type.Optional(
      Type.Intersect([AuthorizerNameSchema, Type.Any({ description: "The authorizer's name." })]),
    ),
    authorizerArn: Type.Optional(
      Type.Intersect([AuthorizerArnSchema, Type.Any({ description: 'The authorizer ARN.' })]),
    ),
  },
  { ref: 'CreateAuthorizerResponse' },
)

export type CreateAuthorizerResponse = Static<typeof CreateAuthorizerResponseSchema>

export const KeyValueSchema = Type.String({
  ref: 'KeyValue',
  pattern: '[\\s\\S]*',
  maxLength: 5120,
})

export type KeyValue = Static<typeof KeyValueSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key." })]),
    Value: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
    ),
  },
  { ref: 'Tag', description: 'A set of key/value pairs that are used to manage the resource.' },
)

export type Tag = Static<typeof TagSchema>

export const BillingGroupNameSchema = Type.String({
  ref: 'BillingGroupName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type BillingGroupName = Static<typeof BillingGroupNameSchema>

export const BillingGroupArnSchema = Type.String({ ref: 'BillingGroupArn' })

export type BillingGroupArn = Static<typeof BillingGroupArnSchema>

export const BillingGroupIdSchema = Type.String({
  ref: 'BillingGroupId',
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type BillingGroupId = Static<typeof BillingGroupIdSchema>

export const CreateBillingGroupResponseSchema = Type.Object(
  {
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({ description: 'The name you gave to the billing group.' }),
      ]),
    ),
    billingGroupArn: Type.Optional(
      Type.Intersect([
        BillingGroupArnSchema,
        Type.Any({ description: 'The ARN of the billing group.' }),
      ]),
    ),
    billingGroupId: Type.Optional(
      Type.Intersect([
        BillingGroupIdSchema,
        Type.Any({ description: 'The ID of the billing group.' }),
      ]),
    ),
  },
  { ref: 'CreateBillingGroupResponse' },
)

export type CreateBillingGroupResponse = Static<typeof CreateBillingGroupResponseSchema>

export const BillingGroupDescriptionSchema = Type.String({
  ref: 'BillingGroupDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export type BillingGroupDescription = Static<typeof BillingGroupDescriptionSchema>

export const CertificatePemSchema = Type.String({
  ref: 'CertificatePem',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 65536,
  description: 'The PEM of a certificate.',
})

export type CertificatePem = Static<typeof CertificatePemSchema>

export const CreateCertificateFromCsrResponseSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the certificate. You can use the ARN as a principal for policy operations.',
        }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'The ID of the certificate. Certificate management operations only take a certificateId.',
        }),
      ]),
    ),
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The certificate data, in PEM format.' }),
      ]),
    ),
  },
  {
    ref: 'CreateCertificateFromCsrResponse',
    description: 'The output from the CreateCertificateFromCsr operation.',
  },
)

export type CreateCertificateFromCsrResponse = Static<typeof CreateCertificateFromCsrResponseSchema>

export const MetricNameSchema = Type.String({
  ref: 'MetricName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type MetricName = Static<typeof MetricNameSchema>

export const CustomMetricArnSchema = Type.String({ ref: 'CustomMetricArn' })

export type CustomMetricArn = Static<typeof CustomMetricArnSchema>

export const CreateCustomMetricResponseSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description: ' The name of the custom metric to be used in the metric report. ',
        }),
      ]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([
        CustomMetricArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Number (ARN) of the custom metric. For example, <code>arn:<i>aws-partition</i>:iot:<i>region</i>:<i>accountId</i>:custommetric/<i>metricName</i> </code> ',
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomMetricResponse' },
)

export type CreateCustomMetricResponse = Static<typeof CreateCustomMetricResponseSchema>

export const DimensionNameSchema = Type.String({
  ref: 'DimensionName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type DimensionName = Static<typeof DimensionNameSchema>

export const DimensionArnSchema = Type.String({ ref: 'DimensionArn' })

export type DimensionArn = Static<typeof DimensionArnSchema>

export const CreateDimensionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        DimensionNameSchema,
        Type.Any({ description: 'A unique identifier for the dimension.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        DimensionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the created dimension.' }),
      ]),
    ),
  },
  { ref: 'CreateDimensionResponse' },
)

export type CreateDimensionResponse = Static<typeof CreateDimensionResponseSchema>

export const DimensionStringValueSchema = Type.String({
  ref: 'DimensionStringValue',
  minLength: 1,
  maxLength: 256,
})

export type DimensionStringValue = Static<typeof DimensionStringValueSchema>

export const DomainConfigurationNameSchema = Type.String({
  ref: 'DomainConfigurationName',
  pattern: '[\\w.-]+',
  minLength: 1,
  maxLength: 128,
})

export type DomainConfigurationName = Static<typeof DomainConfigurationNameSchema>

export const DomainConfigurationArnSchema = Type.String({ ref: 'DomainConfigurationArn' })

export type DomainConfigurationArn = Static<typeof DomainConfigurationArnSchema>

export const CreateDomainConfigurationResponseSchema = Type.Object(
  {
    domainConfigurationName: Type.Optional(
      Type.Intersect([
        DomainConfigurationNameSchema,
        Type.Any({ description: 'The name of the domain configuration.' }),
      ]),
    ),
    domainConfigurationArn: Type.Optional(
      Type.Intersect([
        DomainConfigurationArnSchema,
        Type.Any({ description: 'The ARN of the domain configuration.' }),
      ]),
    ),
  },
  { ref: 'CreateDomainConfigurationResponse' },
)

export type CreateDomainConfigurationResponse = Static<
  typeof CreateDomainConfigurationResponseSchema
>

export const AcmCertificateArnSchema = Type.String({
  ref: 'AcmCertificateArn',
  pattern:
    'arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate/[a-zA-Z0-9/-]+',
  minLength: 1,
  maxLength: 2048,
})

export type AcmCertificateArn = Static<typeof AcmCertificateArnSchema>

export const AllowAuthorizerOverrideSchema = Type.Boolean({ ref: 'AllowAuthorizerOverride' })

export type AllowAuthorizerOverride = Static<typeof AllowAuthorizerOverrideSchema>

export const CertificateValidationExceptionSchema = Type.Any({
  ref: 'CertificateValidationException',
})

export type CertificateValidationException = Static<typeof CertificateValidationExceptionSchema>

export const ThingGroupNameSchema = Type.String({
  ref: 'ThingGroupName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingGroupName = Static<typeof ThingGroupNameSchema>

export const ThingGroupArnSchema = Type.String({ ref: 'ThingGroupArn' })

export type ThingGroupArn = Static<typeof ThingGroupArnSchema>

export const ThingGroupIdSchema = Type.String({
  ref: 'ThingGroupId',
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingGroupId = Static<typeof ThingGroupIdSchema>

export const IndexNameSchema = Type.String({
  ref: 'IndexName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type IndexName = Static<typeof IndexNameSchema>

export const QueryStringSchema = Type.String({ ref: 'QueryString', minLength: 1 })

export type QueryString = Static<typeof QueryStringSchema>

export const QueryVersionSchema = Type.String({ ref: 'QueryVersion' })

export type QueryVersion = Static<typeof QueryVersionSchema>

export const CreateDynamicThingGroupResponseSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([
        ThingGroupNameSchema,
        Type.Any({ description: 'The dynamic thing group name.' }),
      ]),
    ),
    thingGroupArn: Type.Optional(
      Type.Intersect([
        ThingGroupArnSchema,
        Type.Any({ description: 'The dynamic thing group ARN.' }),
      ]),
    ),
    thingGroupId: Type.Optional(
      Type.Intersect([
        ThingGroupIdSchema,
        Type.Any({ description: 'The dynamic thing group ID.' }),
      ]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The dynamic thing group index name.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The dynamic thing group search query string.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([
        QueryVersionSchema,
        Type.Any({ description: 'The dynamic thing group query version.' }),
      ]),
    ),
  },
  { ref: 'CreateDynamicThingGroupResponse' },
)

export type CreateDynamicThingGroupResponse = Static<typeof CreateDynamicThingGroupResponseSchema>

export const ThingGroupDescriptionSchema = Type.String({
  ref: 'ThingGroupDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export type ThingGroupDescription = Static<typeof ThingGroupDescriptionSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  pattern: '[a-zA-Z0-9_.,@/:#-]*',
  maxLength: 800,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributesSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'Attributes',
})

export type Attributes = Static<typeof AttributesSchema>

export const FlagSchema = Type.Boolean({ ref: 'Flag' })

export type Flag = Static<typeof FlagSchema>

export const AttributePayloadSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
        }),
      ]),
    ),
    merge: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'AttributePayload', description: 'The attribute payload.' },
)

export type AttributePayload = Static<typeof AttributePayloadSchema>

export const InvalidQueryExceptionSchema = Type.Any({ ref: 'InvalidQueryException' })

export type InvalidQueryException = Static<typeof InvalidQueryExceptionSchema>

export const FleetMetricNameSchema = Type.String({
  ref: 'FleetMetricName',
  pattern: '[a-zA-Z0-9_\\-\\.]+',
  minLength: 1,
  maxLength: 128,
})

export type FleetMetricName = Static<typeof FleetMetricNameSchema>

export const FleetMetricArnSchema = Type.String({ ref: 'FleetMetricArn' })

export type FleetMetricArn = Static<typeof FleetMetricArnSchema>

export const CreateFleetMetricResponseSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        FleetMetricNameSchema,
        Type.Any({ description: 'The name of the fleet metric to create.' }),
      ]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([
        FleetMetricArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the new fleet metric.' }),
      ]),
    ),
  },
  { ref: 'CreateFleetMetricResponse' },
)

export type CreateFleetMetricResponse = Static<typeof CreateFleetMetricResponseSchema>

export const AggregationTypeNameSchema = Type.Union(
  [Type.Literal('Statistics'), Type.Literal('Percentiles'), Type.Literal('Cardinality')],
  { ref: 'AggregationTypeName' },
)

export type AggregationTypeName = Static<typeof AggregationTypeNameSchema>

export const AggregationTypeValueSchema = Type.String({
  ref: 'AggregationTypeValue',
  pattern: '[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 12,
})

export type AggregationTypeValue = Static<typeof AggregationTypeValueSchema>

export const AggregationTypeValuesSchema = Type.Array(AggregationTypeValueSchema, {
  ref: 'AggregationTypeValues',
})

export type AggregationTypeValues = Static<typeof AggregationTypeValuesSchema>

export const InvalidAggregationExceptionSchema = Type.Any({ ref: 'InvalidAggregationException' })

export type InvalidAggregationException = Static<typeof InvalidAggregationExceptionSchema>

export const IndexNotReadyExceptionSchema = Type.Any({ ref: 'IndexNotReadyException' })

export type IndexNotReadyException = Static<typeof IndexNotReadyExceptionSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([JobArnSchema, Type.Any({ description: 'The job ARN.' })]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The unique identifier you assigned to this job.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([JobDescriptionSchema, Type.Any({ description: 'The job description.' })]),
    ),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const ExpiresInSecSchema = Type.Integer({ ref: 'ExpiresInSec', minimum: 60, maximum: 3600 })

export type ExpiresInSec = Static<typeof ExpiresInSecSchema>

export const MaxJobExecutionsPerMinSchema = Type.Integer({
  ref: 'MaxJobExecutionsPerMin',
  minimum: 1,
})

export type MaxJobExecutionsPerMin = Static<typeof MaxJobExecutionsPerMinSchema>

export const RolloutRatePerMinuteSchema = Type.Integer({
  ref: 'RolloutRatePerMinute',
  minimum: 1,
  maximum: 1000,
})

export type RolloutRatePerMinute = Static<typeof RolloutRatePerMinuteSchema>

export const IncrementFactorSchema = Type.Number({
  ref: 'IncrementFactor',
  minimum: 1.1,
  maximum: 5,
})

export type IncrementFactor = Static<typeof IncrementFactorSchema>

export const NumberOfThingsSchema = Type.Integer({ ref: 'NumberOfThings', minimum: 1 })

export type NumberOfThings = Static<typeof NumberOfThingsSchema>

export const RateIncreaseCriteriaSchema = Type.Object(
  {
    numberOfNotifiedThings: Type.Optional(
      Type.Intersect([
        NumberOfThingsSchema,
        Type.Any({
          description:
            'The threshold for number of notified things that will initiate the increase in rate of rollout.',
        }),
      ]),
    ),
    numberOfSucceededThings: Type.Optional(
      Type.Intersect([
        NumberOfThingsSchema,
        Type.Any({
          description:
            'The threshold for number of succeeded things that will initiate the increase in rate of rollout.',
        }),
      ]),
    ),
  },
  {
    ref: 'RateIncreaseCriteria',
    description:
      'Allows you to define a criteria to initiate the increase in rate of rollout for a job.',
  },
)

export type RateIncreaseCriteria = Static<typeof RateIncreaseCriteriaSchema>

export const ExponentialRolloutRateSchema = Type.Object(
  {
    baseRatePerMinute: Type.Intersect([
      RolloutRatePerMinuteSchema,
      Type.Any({
        description:
          'The minimum number of things that will be notified of a pending job, per minute at the start of job rollout. This parameter allows you to define the initial rate of rollout.',
      }),
    ]),
    incrementFactor: Type.Intersect([
      IncrementFactorSchema,
      Type.Any({
        description:
          '<p>The exponential factor to increase the rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
      }),
    ]),
    rateIncreaseCriteria: Type.Intersect([
      RateIncreaseCriteriaSchema,
      Type.Any({
        description: 'The criteria to initiate the increase in rate of rollout for a job.',
      }),
    ]),
  },
  {
    ref: 'ExponentialRolloutRate',
    description: 'Allows you to create an exponential rate of rollout for a job.',
  },
)

export type ExponentialRolloutRate = Static<typeof ExponentialRolloutRateSchema>

export const JobExecutionFailureTypeSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('REJECTED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('ALL'),
  ],
  { ref: 'JobExecutionFailureType' },
)

export type JobExecutionFailureType = Static<typeof JobExecutionFailureTypeSchema>

export const AbortActionSchema = Type.Literal('CANCEL', { ref: 'AbortAction' })

export type AbortAction = Static<typeof AbortActionSchema>

export const AbortThresholdPercentageSchema = Type.Number({
  ref: 'AbortThresholdPercentage',
  maximum: 100,
})

export type AbortThresholdPercentage = Static<typeof AbortThresholdPercentageSchema>

export const MinimumNumberOfExecutedThingsSchema = Type.Integer({
  ref: 'MinimumNumberOfExecutedThings',
  minimum: 1,
})

export type MinimumNumberOfExecutedThings = Static<typeof MinimumNumberOfExecutedThingsSchema>

export const AbortCriteriaSchema = Type.Object(
  {
    failureType: Type.Intersect([
      JobExecutionFailureTypeSchema,
      Type.Any({
        description: 'The type of job execution failures that can initiate a job abort.',
      }),
    ]),
    action: Type.Intersect([
      AbortActionSchema,
      Type.Any({ description: 'The type of job action to take to initiate the job abort.' }),
    ]),
    thresholdPercentage: Type.Intersect([
      AbortThresholdPercentageSchema,
      Type.Any({
        description:
          '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
      }),
    ]),
    minNumberOfExecutedThings: Type.Intersect([
      MinimumNumberOfExecutedThingsSchema,
      Type.Any({
        description:
          'The minimum number of things which must receive job execution notifications before the job can be aborted.',
      }),
    ]),
  },
  {
    ref: 'AbortCriteria',
    description: 'The criteria that determine when and how a job abort takes place.',
  },
)

export type AbortCriteria = Static<typeof AbortCriteriaSchema>

export const AbortCriteriaListSchema = Type.Array(AbortCriteriaSchema, {
  ref: 'AbortCriteriaList',
  minItems: 1,
})

export type AbortCriteriaList = Static<typeof AbortCriteriaListSchema>

export const InProgressTimeoutInMinutesSchema = Type.Integer({ ref: 'InProgressTimeoutInMinutes' })

export type InProgressTimeoutInMinutes = Static<typeof InProgressTimeoutInMinutesSchema>

export const RetryableFailureTypeSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('TIMED_OUT'), Type.Literal('ALL')],
  { ref: 'RetryableFailureType' },
)

export type RetryableFailureType = Static<typeof RetryableFailureTypeSchema>

export const NumberOfRetriesSchema = Type.Integer({
  ref: 'NumberOfRetries',
  minimum: 0,
  maximum: 10,
})

export type NumberOfRetries = Static<typeof NumberOfRetriesSchema>

export const RetryCriteriaSchema = Type.Object(
  {
    failureType: Type.Intersect([
      RetryableFailureTypeSchema,
      Type.Any({
        description: 'The type of job execution failures that can initiate a job retry.',
      }),
    ]),
    numberOfRetries: Type.Intersect([
      NumberOfRetriesSchema,
      Type.Any({ description: 'The number of retries allowed for a failure type for the job.' }),
    ]),
  },
  {
    ref: 'RetryCriteria',
    description:
      'The criteria that determines how many retries are allowed for each failure type for a job.',
  },
)

export type RetryCriteria = Static<typeof RetryCriteriaSchema>

export const RetryCriteriaListSchema = Type.Array(RetryCriteriaSchema, {
  ref: 'RetryCriteriaList',
  minItems: 1,
  maxItems: 2,
})

export type RetryCriteriaList = Static<typeof RetryCriteriaListSchema>

export const ParameterValueSchema = Type.String({
  ref: 'ParameterValue',
  pattern: '[^\\p{C}]+',
  minLength: 1,
  maxLength: 512,
})

export type ParameterValue = Static<typeof ParameterValueSchema>

export const StringDateTimeSchema = Type.String({
  ref: 'StringDateTime',
  minLength: 1,
  maxLength: 64,
})

export type StringDateTime = Static<typeof StringDateTimeSchema>

export const JobEndBehaviorSchema = Type.Union(
  [Type.Literal('STOP_ROLLOUT'), Type.Literal('CANCEL'), Type.Literal('FORCE_CANCEL')],
  { ref: 'JobEndBehavior' },
)

export type JobEndBehavior = Static<typeof JobEndBehaviorSchema>

export const CronExpressionSchema = Type.String({
  ref: 'CronExpression',
  minLength: 1,
  maxLength: 256,
})

export type CronExpression = Static<typeof CronExpressionSchema>

export const DurationInMinutesSchema = Type.Integer({
  ref: 'DurationInMinutes',
  minimum: 30,
  maximum: 1430,
})

export type DurationInMinutes = Static<typeof DurationInMinutesSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    startTime: Type.Intersect([
      CronExpressionSchema,
      Type.Any({ description: 'Displays the start time of the next maintenance window.' }),
    ]),
    durationInMinutes: Type.Intersect([
      DurationInMinutesSchema,
      Type.Any({ description: 'Displays the duration of the next maintenance window.' }),
    ]),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const MaintenanceWindowsSchema = Type.Array(MaintenanceWindowSchema, {
  ref: 'MaintenanceWindows',
})

export type MaintenanceWindows = Static<typeof MaintenanceWindowsSchema>

export const JobTemplateArnSchema = Type.String({
  ref: 'JobTemplateArn',
  pattern: '^arn:[!-~]+$',
  minLength: 1,
  maxLength: 1600,
})

export type JobTemplateArn = Static<typeof JobTemplateArnSchema>

export const JobTemplateIdSchema = Type.String({
  ref: 'JobTemplateId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type JobTemplateId = Static<typeof JobTemplateIdSchema>

export const CreateJobTemplateResponseSchema = Type.Object(
  {
    jobTemplateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template.' }),
      ]),
    ),
    jobTemplateId: Type.Optional(
      Type.Intersect([
        JobTemplateIdSchema,
        Type.Any({ description: 'The unique identifier of the job template.' }),
      ]),
    ),
  },
  { ref: 'CreateJobTemplateResponse' },
)

export type CreateJobTemplateResponse = Static<typeof CreateJobTemplateResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const PublicKeySchema = Type.String({ ref: 'PublicKey', minLength: 1 })

export type PublicKey = Static<typeof PublicKeySchema>

export const PrivateKeySchema = Type.String({ ref: 'PrivateKey', minLength: 1 })

export type PrivateKey = Static<typeof PrivateKeySchema>

export const KeyPairSchema = Type.Object(
  {
    PublicKey: Type.Optional(
      Type.Intersect([PublicKeySchema, Type.Any({ description: 'The public key.' })]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([PrivateKeySchema, Type.Any({ description: 'The private key.' })]),
    ),
  },
  { ref: 'KeyPair', description: 'Describes a key pair.' },
)

export type KeyPair = Static<typeof KeyPairSchema>

export const CreateKeysAndCertificateResponseSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the certificate.' }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'The ID of the certificate. IoT issues a default subject name for the certificate (for example, IoT Certificate).',
        }),
      ]),
    ),
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The certificate data, in PEM format.' }),
      ]),
    ),
    keyPair: Type.Optional(
      Type.Intersect([KeyPairSchema, Type.Any({ description: 'The generated key pair.' })]),
    ),
  },
  {
    ref: 'CreateKeysAndCertificateResponse',
    description: 'The output of the CreateKeysAndCertificate operation.',
  },
)

export type CreateKeysAndCertificateResponse = Static<typeof CreateKeysAndCertificateResponseSchema>

export const MitigationActionArnSchema = Type.String({ ref: 'MitigationActionArn' })

export type MitigationActionArn = Static<typeof MitigationActionArnSchema>

export const MitigationActionIdSchema = Type.String({ ref: 'MitigationActionId' })

export type MitigationActionId = Static<typeof MitigationActionIdSchema>

export const CreateMitigationActionResponseSchema = Type.Object(
  {
    actionArn: Type.Optional(
      Type.Intersect([
        MitigationActionArnSchema,
        Type.Any({ description: 'The ARN for the new mitigation action.' }),
      ]),
    ),
    actionId: Type.Optional(
      Type.Intersect([
        MitigationActionIdSchema,
        Type.Any({ description: 'A unique identifier for the new mitigation action.' }),
      ]),
    ),
  },
  { ref: 'CreateMitigationActionResponse' },
)

export type CreateMitigationActionResponse = Static<typeof CreateMitigationActionResponseSchema>

export const DeviceCertificateUpdateActionSchema = Type.Literal('DEACTIVATE', {
  ref: 'DeviceCertificateUpdateAction',
})

export type DeviceCertificateUpdateAction = Static<typeof DeviceCertificateUpdateActionSchema>

export const UpdateDeviceCertificateParamsSchema = Type.Object(
  {
    action: Type.Intersect([
      DeviceCertificateUpdateActionSchema,
      Type.Any({
        description:
          'The action that you want to apply to the device certificate. The only supported value is <code>DEACTIVATE</code>.',
      }),
    ]),
  },
  {
    ref: 'UpdateDeviceCertificateParams',
    description:
      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
  },
)

export type UpdateDeviceCertificateParams = Static<typeof UpdateDeviceCertificateParamsSchema>

export const CACertificateUpdateActionSchema = Type.Literal('DEACTIVATE', {
  ref: 'CACertificateUpdateAction',
})

export type CACertificateUpdateAction = Static<typeof CACertificateUpdateActionSchema>

export const UpdateCACertificateParamsSchema = Type.Object(
  {
    action: Type.Intersect([
      CACertificateUpdateActionSchema,
      Type.Any({
        description:
          'The action that you want to apply to the CA certificate. The only supported value is <code>DEACTIVATE</code>.',
      }),
    ]),
  },
  {
    ref: 'UpdateCACertificateParams',
    description:
      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
  },
)

export type UpdateCACertificateParams = Static<typeof UpdateCACertificateParamsSchema>

export const ThingGroupNamesSchema = Type.Array(ThingGroupNameSchema, {
  ref: 'ThingGroupNames',
  minItems: 1,
  maxItems: 10,
})

export type ThingGroupNames = Static<typeof ThingGroupNamesSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const AddThingsToThingGroupParamsSchema = Type.Object(
  {
    thingGroupNames: Type.Intersect([
      ThingGroupNamesSchema,
      Type.Any({
        description:
          "The list of groups to which you want to add the things that triggered the mitigation action. You can add a thing to a maximum of 10 groups, but you can't add a thing to more than one group in the same hierarchy.",
      }),
    ]),
    overrideDynamicGroups: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Specifies if this mitigation action can move the things that triggered the mitigation action even if they are part of one or more dynamic thing groups.',
        }),
      ]),
    ),
  },
  {
    ref: 'AddThingsToThingGroupParams',
    description:
      'Parameters used when defining a mitigation action that move a set of things to a thing group.',
  },
)

export type AddThingsToThingGroupParams = Static<typeof AddThingsToThingGroupParamsSchema>

export const PolicyTemplateNameSchema = Type.Literal('BLANK_POLICY', { ref: 'PolicyTemplateName' })

export type PolicyTemplateName = Static<typeof PolicyTemplateNameSchema>

export const ReplaceDefaultPolicyVersionParamsSchema = Type.Object(
  {
    templateName: Type.Intersect([
      PolicyTemplateNameSchema,
      Type.Any({
        description:
          'The name of the template to be applied. The only supported value is <code>BLANK_POLICY</code>.',
      }),
    ]),
  },
  {
    ref: 'ReplaceDefaultPolicyVersionParams',
    description:
      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
  },
)

export type ReplaceDefaultPolicyVersionParams = Static<
  typeof ReplaceDefaultPolicyVersionParamsSchema
>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('DEBUG'),
    Type.Literal('INFO'),
    Type.Literal('ERROR'),
    Type.Literal('WARN'),
    Type.Literal('DISABLED'),
  ],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const EnableIoTLoggingParamsSchema = Type.Object(
  {
    roleArnForLogging: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the IAM role used for logging.' }),
    ]),
    logLevel: Type.Intersect([
      LogLevelSchema,
      Type.Any({ description: 'Specifies the type of information to be logged.' }),
    ]),
  },
  {
    ref: 'EnableIoTLoggingParams',
    description:
      'Parameters used when defining a mitigation action that enable Amazon Web Services IoT Core logging.',
  },
)

export type EnableIoTLoggingParams = Static<typeof EnableIoTLoggingParamsSchema>

export const SnsTopicArnSchema = Type.String({ ref: 'SnsTopicArn', maxLength: 350 })

export type SnsTopicArn = Static<typeof SnsTopicArnSchema>

export const PublishFindingToSnsParamsSchema = Type.Object(
  {
    topicArn: Type.Intersect([
      SnsTopicArnSchema,
      Type.Any({ description: 'The ARN of the topic to which you want to publish the findings.' }),
    ]),
  },
  {
    ref: 'PublishFindingToSnsParams',
    description:
      'Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
  },
)

export type PublishFindingToSnsParams = Static<typeof PublishFindingToSnsParamsSchema>

export const OTAUpdateIdSchema = Type.String({
  ref: 'OTAUpdateId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type OTAUpdateId = Static<typeof OTAUpdateIdSchema>

export const AwsIotJobIdSchema = Type.String({ ref: 'AwsIotJobId' })

export type AwsIotJobId = Static<typeof AwsIotJobIdSchema>

export const OTAUpdateArnSchema = Type.String({ ref: 'OTAUpdateArn' })

export type OTAUpdateArn = Static<typeof OTAUpdateArnSchema>

export const AwsIotJobArnSchema = Type.String({ ref: 'AwsIotJobArn' })

export type AwsIotJobArn = Static<typeof AwsIotJobArnSchema>

export const OTAUpdateStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_PENDING'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_COMPLETE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'OTAUpdateStatus' },
)

export type OTAUpdateStatus = Static<typeof OTAUpdateStatusSchema>

export const CreateOTAUpdateResponseSchema = Type.Object(
  {
    otaUpdateId: Type.Optional(
      Type.Intersect([OTAUpdateIdSchema, Type.Any({ description: 'The OTA update ID.' })]),
    ),
    awsIotJobId: Type.Optional(
      Type.Intersect([
        AwsIotJobIdSchema,
        Type.Any({ description: 'The IoT job ID associated with the OTA update.' }),
      ]),
    ),
    otaUpdateArn: Type.Optional(
      Type.Intersect([OTAUpdateArnSchema, Type.Any({ description: 'The OTA update ARN.' })]),
    ),
    awsIotJobArn: Type.Optional(
      Type.Intersect([
        AwsIotJobArnSchema,
        Type.Any({ description: 'The IoT job ARN associated with the OTA update.' }),
      ]),
    ),
    otaUpdateStatus: Type.Optional(
      Type.Intersect([OTAUpdateStatusSchema, Type.Any({ description: 'The OTA update status.' })]),
    ),
  },
  { ref: 'CreateOTAUpdateResponse' },
)

export type CreateOTAUpdateResponse = Static<typeof CreateOTAUpdateResponseSchema>

export const TargetSchema = Type.String({ ref: 'Target' })

export type Target = Static<typeof TargetSchema>

export const ProtocolSchema = Type.Union([Type.Literal('MQTT'), Type.Literal('HTTP')], {
  ref: 'Protocol',
})

export type Protocol = Static<typeof ProtocolSchema>

export const MaximumPerMinuteSchema = Type.Integer({
  ref: 'MaximumPerMinute',
  minimum: 1,
  maximum: 1000,
})

export type MaximumPerMinute = Static<typeof MaximumPerMinuteSchema>

export const AwsJobRolloutRatePerMinuteSchema = Type.Integer({
  ref: 'AwsJobRolloutRatePerMinute',
  minimum: 1,
  maximum: 1000,
})

export type AwsJobRolloutRatePerMinute = Static<typeof AwsJobRolloutRatePerMinuteSchema>

export const AwsJobRolloutIncrementFactorSchema = Type.Number({
  ref: 'AwsJobRolloutIncrementFactor',
})

export type AwsJobRolloutIncrementFactor = Static<typeof AwsJobRolloutIncrementFactorSchema>

export const AwsJobRateIncreaseCriteriaNumberOfThingsSchema = Type.Integer({
  ref: 'AwsJobRateIncreaseCriteriaNumberOfThings',
  minimum: 1,
})

export type AwsJobRateIncreaseCriteriaNumberOfThings = Static<
  typeof AwsJobRateIncreaseCriteriaNumberOfThingsSchema
>

export const AwsJobRateIncreaseCriteriaSchema = Type.Object(
  {
    numberOfNotifiedThings: Type.Optional(
      Type.Intersect([
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        Type.Any({
          description:
            'When this number of things have been notified, it will initiate an increase in the rollout rate.',
        }),
      ]),
    ),
    numberOfSucceededThings: Type.Optional(
      Type.Intersect([
        AwsJobRateIncreaseCriteriaNumberOfThingsSchema,
        Type.Any({
          description:
            'When this number of things have succeeded in their job execution, it will initiate an increase in the rollout rate.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsJobRateIncreaseCriteria',
    description: 'The criteria to initiate the increase in rate of rollout for a job.',
  },
)

export type AwsJobRateIncreaseCriteria = Static<typeof AwsJobRateIncreaseCriteriaSchema>

export const AwsJobExponentialRolloutRateSchema = Type.Object(
  {
    baseRatePerMinute: Type.Intersect([
      AwsJobRolloutRatePerMinuteSchema,
      Type.Any({
        description:
          'The minimum number of things that will be notified of a pending job, per minute, at the start of the job rollout. This is the initial rate of the rollout.',
      }),
    ]),
    incrementFactor: Type.Intersect([
      AwsJobRolloutIncrementFactorSchema,
      Type.Any({
        description:
          'The rate of increase for a job rollout. The number of things notified is multiplied by this factor.',
      }),
    ]),
    rateIncreaseCriteria: Type.Intersect([
      AwsJobRateIncreaseCriteriaSchema,
      Type.Any({
        description:
          '<p>The criteria to initiate the increase in rate of rollout for a job.</p> <p>Amazon Web Services IoT Core supports up to one digit after the decimal (for example, 1.5, but not 1.55).</p>',
      }),
    ]),
  },
  {
    ref: 'AwsJobExponentialRolloutRate',
    description:
      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
  },
)

export type AwsJobExponentialRolloutRate = Static<typeof AwsJobExponentialRolloutRateSchema>

export const ExpiresInSecondsSchema = Type.Integer({ ref: 'ExpiresInSeconds' })

export type ExpiresInSeconds = Static<typeof ExpiresInSecondsSchema>

export const AwsJobAbortCriteriaFailureTypeSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('REJECTED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('ALL'),
  ],
  { ref: 'AwsJobAbortCriteriaFailureType' },
)

export type AwsJobAbortCriteriaFailureType = Static<typeof AwsJobAbortCriteriaFailureTypeSchema>

export const AwsJobAbortCriteriaAbortActionSchema = Type.Literal('CANCEL', {
  ref: 'AwsJobAbortCriteriaAbortAction',
})

export type AwsJobAbortCriteriaAbortAction = Static<typeof AwsJobAbortCriteriaAbortActionSchema>

export const AwsJobAbortCriteriaAbortThresholdPercentageSchema = Type.Number({
  ref: 'AwsJobAbortCriteriaAbortThresholdPercentage',
  maximum: 100,
})

export type AwsJobAbortCriteriaAbortThresholdPercentage = Static<
  typeof AwsJobAbortCriteriaAbortThresholdPercentageSchema
>

export const AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema = Type.Integer({
  ref: 'AwsJobAbortCriteriaMinimumNumberOfExecutedThings',
  minimum: 1,
})

export type AwsJobAbortCriteriaMinimumNumberOfExecutedThings = Static<
  typeof AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema
>

export const AwsJobAbortCriteriaSchema = Type.Object(
  {
    failureType: Type.Intersect([
      AwsJobAbortCriteriaFailureTypeSchema,
      Type.Any({
        description: 'The type of job execution failures that can initiate a job abort.',
      }),
    ]),
    action: Type.Intersect([
      AwsJobAbortCriteriaAbortActionSchema,
      Type.Any({ description: 'The type of job action to take to initiate the job abort.' }),
    ]),
    thresholdPercentage: Type.Intersect([
      AwsJobAbortCriteriaAbortThresholdPercentageSchema,
      Type.Any({
        description:
          '<p>The minimum percentage of job execution failures that must occur to initiate the job abort.</p> <p>Amazon Web Services IoT Core supports up to two digits after the decimal (for example, 10.9 and 10.99, but not 10.999).</p>',
      }),
    ]),
    minNumberOfExecutedThings: Type.Intersect([
      AwsJobAbortCriteriaMinimumNumberOfExecutedThingsSchema,
      Type.Any({
        description:
          'The minimum number of things which must receive job execution notifications before the job can be aborted.',
      }),
    ]),
  },
  {
    ref: 'AwsJobAbortCriteria',
    description: 'The criteria that determine when and how a job abort takes place.',
  },
)

export type AwsJobAbortCriteria = Static<typeof AwsJobAbortCriteriaSchema>

export const AwsJobAbortCriteriaListSchema = Type.Array(AwsJobAbortCriteriaSchema, {
  ref: 'AwsJobAbortCriteriaList',
  minItems: 1,
})

export type AwsJobAbortCriteriaList = Static<typeof AwsJobAbortCriteriaListSchema>

export const AwsJobTimeoutInProgressTimeoutInMinutesSchema = Type.Integer({
  ref: 'AwsJobTimeoutInProgressTimeoutInMinutes',
})

export type AwsJobTimeoutInProgressTimeoutInMinutes = Static<
  typeof AwsJobTimeoutInProgressTimeoutInMinutesSchema
>

export const FileNameSchema = Type.String({ ref: 'FileName' })

export type FileName = Static<typeof FileNameSchema>

export const FileTypeSchema = Type.Integer({ ref: 'FileType', minimum: 0, maximum: 255 })

export type FileType = Static<typeof FileTypeSchema>

export const OTAUpdateFileVersionSchema = Type.String({ ref: 'OTAUpdateFileVersion' })

export type OTAUpdateFileVersion = Static<typeof OTAUpdateFileVersionSchema>

export const StreamIdSchema = Type.String({
  ref: 'StreamId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type StreamId = Static<typeof StreamIdSchema>

export const FileIdSchema = Type.Integer({ ref: 'FileId', minimum: 0, maximum: 255 })

export type FileId = Static<typeof FileIdSchema>

export const StreamSchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.Intersect([StreamIdSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    fileId: Type.Optional(
      Type.Intersect([
        FileIdSchema,
        Type.Any({ description: 'The ID of a file associated with a stream.' }),
      ]),
    ),
  },
  { ref: 'Stream', description: 'Describes a group of files that can be streamed.' },
)

export type Stream = Static<typeof StreamSchema>

export const S3BucketSchema = Type.String({ ref: 'S3Bucket', minLength: 1 })

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', minLength: 1 })

export type S3Key = Static<typeof S3KeySchema>

export const S3VersionSchema = Type.String({ ref: 'S3Version' })

export type S3Version = Static<typeof S3VersionSchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([S3BucketSchema, Type.Any({ description: 'The S3 bucket.' })]),
    ),
    key: Type.Optional(Type.Intersect([S3KeySchema, Type.Any({ description: 'The S3 key.' })])),
    version: Type.Optional(
      Type.Intersect([S3VersionSchema, Type.Any({ description: 'The S3 bucket version.' })]),
    ),
  },
  { ref: 'S3Location', description: 'The S3 location.' },
)

export type S3Location = Static<typeof S3LocationSchema>

export const FileLocationSchema = Type.Object(
  {
    stream: Type.Optional(
      Type.Intersect([
        StreamSchema,
        Type.Any({ description: 'The stream that contains the OTA update.' }),
      ]),
    ),
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The location of the updated firmware in S3.' }),
      ]),
    ),
  },
  { ref: 'FileLocation', description: 'The location of the OTA update.' },
)

export type FileLocation = Static<typeof FileLocationSchema>

export const SigningJobIdSchema = Type.String({ ref: 'SigningJobId' })

export type SigningJobId = Static<typeof SigningJobIdSchema>

export const PlatformSchema = Type.String({ ref: 'Platform' })

export type Platform = Static<typeof PlatformSchema>

export const CertificatePathOnDeviceSchema = Type.String({ ref: 'CertificatePathOnDevice' })

export type CertificatePathOnDevice = Static<typeof CertificatePathOnDeviceSchema>

export const SigningProfileParameterSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([CertificateArnSchema, Type.Any({ description: 'Certificate ARN.' })]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({ description: 'The hardware platform of your device.' }),
      ]),
    ),
    certificatePathOnDevice: Type.Optional(
      Type.Intersect([
        CertificatePathOnDeviceSchema,
        Type.Any({ description: 'The location of the code-signing certificate on your device.' }),
      ]),
    ),
  },
  { ref: 'SigningProfileParameter', description: 'Describes the code-signing profile.' },
)

export type SigningProfileParameter = Static<typeof SigningProfileParameterSchema>

export const SigningProfileNameSchema = Type.String({ ref: 'SigningProfileName' })

export type SigningProfileName = Static<typeof SigningProfileNameSchema>

export const PrefixSchema = Type.String({ ref: 'Prefix' })

export type Prefix = Static<typeof PrefixSchema>

export const S3DestinationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'The S3 bucket that contains the updated firmware.' }),
      ]),
    ),
    prefix: Type.Optional(
      Type.Intersect([PrefixSchema, Type.Any({ description: 'The S3 prefix.' })]),
    ),
  },
  { ref: 'S3Destination', description: 'Describes the location of updated firmware in S3.' },
)

export type S3Destination = Static<typeof S3DestinationSchema>

export const DestinationSchema = Type.Object(
  {
    s3Destination: Type.Optional(
      Type.Intersect([
        S3DestinationSchema,
        Type.Any({ description: 'Describes the location in S3 of the updated firmware.' }),
      ]),
    ),
  },
  { ref: 'Destination', description: 'Describes the location of the updated firmware.' },
)

export type Destination = Static<typeof DestinationSchema>

export const StartSigningJobParameterSchema = Type.Object(
  {
    signingProfileParameter: Type.Optional(
      Type.Intersect([
        SigningProfileParameterSchema,
        Type.Any({ description: 'Describes the code-signing profile.' }),
      ]),
    ),
    signingProfileName: Type.Optional(
      Type.Intersect([
        SigningProfileNameSchema,
        Type.Any({ description: 'The code-signing profile name.' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        DestinationSchema,
        Type.Any({ description: 'The location to write the code-signed file.' }),
      ]),
    ),
  },
  { ref: 'StartSigningJobParameter', description: 'Information required to start a signing job.' },
)

export type StartSigningJobParameter = Static<typeof StartSigningJobParameterSchema>

export const SignatureSchema = Type.String({ ref: 'Signature' })

export type Signature = Static<typeof SignatureSchema>

export const CodeSigningSignatureSchema = Type.Object(
  {
    inlineDocument: Type.Optional(
      Type.Intersect([
        SignatureSchema,
        Type.Any({
          description: 'A base64 encoded binary representation of the code signing signature.',
        }),
      ]),
    ),
  },
  { ref: 'CodeSigningSignature', description: 'Describes the signature for a file.' },
)

export type CodeSigningSignature = Static<typeof CodeSigningSignatureSchema>

export const CertificateNameSchema = Type.String({ ref: 'CertificateName' })

export type CertificateName = Static<typeof CertificateNameSchema>

export const InlineDocumentSchema = Type.String({ ref: 'InlineDocument' })

export type InlineDocument = Static<typeof InlineDocumentSchema>

export const CodeSigningCertificateChainSchema = Type.Object(
  {
    certificateName: Type.Optional(
      Type.Intersect([
        CertificateNameSchema,
        Type.Any({ description: 'The name of the certificate.' }),
      ]),
    ),
    inlineDocument: Type.Optional(
      Type.Intersect([
        InlineDocumentSchema,
        Type.Any({
          description:
            'A base64 encoded binary representation of the code signing certificate chain.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeSigningCertificateChain',
    description: 'Describes the certificate chain being used when code signing a file.',
  },
)

export type CodeSigningCertificateChain = Static<typeof CodeSigningCertificateChainSchema>

export const HashAlgorithmSchema = Type.String({ ref: 'HashAlgorithm' })

export type HashAlgorithm = Static<typeof HashAlgorithmSchema>

export const SignatureAlgorithmSchema = Type.String({ ref: 'SignatureAlgorithm' })

export type SignatureAlgorithm = Static<typeof SignatureAlgorithmSchema>

export const CustomCodeSigningSchema = Type.Object(
  {
    signature: Type.Optional(
      Type.Intersect([
        CodeSigningSignatureSchema,
        Type.Any({ description: 'The signature for the file.' }),
      ]),
    ),
    certificateChain: Type.Optional(
      Type.Intersect([
        CodeSigningCertificateChainSchema,
        Type.Any({ description: 'The certificate chain.' }),
      ]),
    ),
    hashAlgorithm: Type.Optional(
      Type.Intersect([
        HashAlgorithmSchema,
        Type.Any({
          description:
            'The hash algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>SHA256</code> or <code>SHA1</code>, so you can pass either of them based on which was used for generating the signature.',
        }),
      ]),
    ),
    signatureAlgorithm: Type.Optional(
      Type.Intersect([
        SignatureAlgorithmSchema,
        Type.Any({
          description:
            'The signature algorithm used to code sign the file. You can use a string as the algorithm name if the target over-the-air (OTA) update devices are able to verify the signature that was generated using the same signature algorithm. For example, FreeRTOS uses <code>ECDSA</code> or <code>RSA</code>, so you can pass either of them based on which was used for generating the signature.',
        }),
      ]),
    ),
  },
  { ref: 'CustomCodeSigning', description: 'Describes a custom method used to code sign a file.' },
)

export type CustomCodeSigning = Static<typeof CustomCodeSigningSchema>

export const CodeSigningSchema = Type.Object(
  {
    awsSignerJobId: Type.Optional(
      Type.Intersect([
        SigningJobIdSchema,
        Type.Any({
          description:
            'The ID of the <code>AWSSignerJob</code> which was created to sign the file.',
        }),
      ]),
    ),
    startSigningJobParameter: Type.Optional(
      Type.Intersect([
        StartSigningJobParameterSchema,
        Type.Any({ description: 'Describes the code-signing job.' }),
      ]),
    ),
    customCodeSigning: Type.Optional(
      Type.Intersect([
        CustomCodeSigningSchema,
        Type.Any({ description: 'A custom method for code signing a file.' }),
      ]),
    ),
  },
  { ref: 'CodeSigning', description: 'Describes the method to use when code signing a file.' },
)

export type CodeSigning = Static<typeof CodeSigningSchema>

export const ValueSchema = Type.String({
  ref: 'Value',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 4096,
})

export type Value = Static<typeof ValueSchema>

export const AttributesMapSchema = Type.Record(Type.String(), ValueSchema, { ref: 'AttributesMap' })

export type AttributesMap = Static<typeof AttributesMapSchema>

export const OTAUpdateFileSchema = Type.Object(
  {
    fileName: Type.Optional(
      Type.Intersect([FileNameSchema, Type.Any({ description: 'The name of the file.' })]),
    ),
    fileType: Type.Optional(
      Type.Intersect([
        FileTypeSchema,
        Type.Any({
          description:
            'An integer value you can include in the job document to allow your devices to identify the type of file received from the cloud.',
        }),
      ]),
    ),
    fileVersion: Type.Optional(
      Type.Intersect([OTAUpdateFileVersionSchema, Type.Any({ description: 'The file version.' })]),
    ),
    fileLocation: Type.Optional(
      Type.Intersect([
        FileLocationSchema,
        Type.Any({ description: 'The location of the updated firmware.' }),
      ]),
    ),
    codeSigning: Type.Optional(
      Type.Intersect([
        CodeSigningSchema,
        Type.Any({ description: 'The code signing method of the file.' }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributesMapSchema,
        Type.Any({ description: 'A list of name/attribute pairs.' }),
      ]),
    ),
  },
  { ref: 'OTAUpdateFile', description: 'Describes a file to be associated with an OTA update.' },
)

export type OTAUpdateFile = Static<typeof OTAUpdateFileSchema>

export const PolicyArnSchema = Type.String({ ref: 'PolicyArn' })

export type PolicyArn = Static<typeof PolicyArnSchema>

export const PolicyDocumentSchema = Type.String({
  ref: 'PolicyDocument',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 404600,
})

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const CreatePolicyResponseSchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The policy name.' })]),
    ),
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The JSON document that describes the policy.' }),
      ]),
    ),
    policyVersionId: Type.Optional(
      Type.Intersect([PolicyVersionIdSchema, Type.Any({ description: 'The policy version ID.' })]),
    ),
  },
  { ref: 'CreatePolicyResponse', description: 'The output from the CreatePolicy operation.' },
)

export type CreatePolicyResponse = Static<typeof CreatePolicyResponseSchema>

export const MalformedPolicyExceptionSchema = Type.Any({ ref: 'MalformedPolicyException' })

export type MalformedPolicyException = Static<typeof MalformedPolicyExceptionSchema>

export const IsDefaultVersionSchema = Type.Boolean({ ref: 'IsDefaultVersion' })

export type IsDefaultVersion = Static<typeof IsDefaultVersionSchema>

export const CreatePolicyVersionResponseSchema = Type.Object(
  {
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The JSON document that describes the policy.' }),
      ]),
    ),
    policyVersionId: Type.Optional(
      Type.Intersect([PolicyVersionIdSchema, Type.Any({ description: 'The policy version ID.' })]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({ description: 'Specifies whether the policy version is the default.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePolicyVersionResponse',
    description: 'The output of the CreatePolicyVersion operation.',
  },
)

export type CreatePolicyVersionResponse = Static<typeof CreatePolicyVersionResponseSchema>

export const VersionsLimitExceededExceptionSchema = Type.Any({
  ref: 'VersionsLimitExceededException',
})

export type VersionsLimitExceededException = Static<typeof VersionsLimitExceededExceptionSchema>

export const DateTypeSchema = Type.String({ ref: 'DateType', format: 'date-time' })

export type DateType = Static<typeof DateTypeSchema>

export const CreateProvisioningClaimResponseSchema = Type.Object(
  {
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The ID of the certificate.' }),
      ]),
    ),
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The provisioning claim certificate.' }),
      ]),
    ),
    keyPair: Type.Optional(
      Type.Intersect([
        KeyPairSchema,
        Type.Any({ description: 'The provisioning claim key pair.' }),
      ]),
    ),
    expiration: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The provisioning claim expiration time.' }),
      ]),
    ),
  },
  { ref: 'CreateProvisioningClaimResponse' },
)

export type CreateProvisioningClaimResponse = Static<typeof CreateProvisioningClaimResponseSchema>

export const TemplateArnSchema = Type.String({ ref: 'TemplateArn' })

export type TemplateArn = Static<typeof TemplateArnSchema>

export const TemplateNameSchema = Type.String({
  ref: 'TemplateName',
  pattern: '^[0-9A-Za-z_-]+$',
  minLength: 1,
  maxLength: 36,
})

export type TemplateName = Static<typeof TemplateNameSchema>

export const TemplateVersionIdSchema = Type.Integer({ ref: 'TemplateVersionId' })

export type TemplateVersionId = Static<typeof TemplateVersionIdSchema>

export const CreateProvisioningTemplateResponseSchema = Type.Object(
  {
    templateArn: Type.Optional(
      Type.Intersect([
        TemplateArnSchema,
        Type.Any({ description: 'The ARN that identifies the provisioning template.' }),
      ]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the provisioning template.' }),
      ]),
    ),
    defaultVersionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The default version of the provisioning template.' }),
      ]),
    ),
  },
  { ref: 'CreateProvisioningTemplateResponse' },
)

export type CreateProvisioningTemplateResponse = Static<
  typeof CreateProvisioningTemplateResponseSchema
>

export const PayloadVersionSchema = Type.String({
  ref: 'PayloadVersion',
  pattern: '^[0-9-]+$',
  minLength: 10,
  maxLength: 32,
})

export type PayloadVersion = Static<typeof PayloadVersionSchema>

export const CreateProvisioningTemplateVersionResponseSchema = Type.Object(
  {
    templateArn: Type.Optional(
      Type.Intersect([
        TemplateArnSchema,
        Type.Any({ description: 'The ARN that identifies the provisioning template.' }),
      ]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the provisioning template.' }),
      ]),
    ),
    versionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The version of the provisioning template.' }),
      ]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({
          description:
            'True if the provisioning template version is the default version, otherwise false.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProvisioningTemplateVersionResponse' },
)

export type CreateProvisioningTemplateVersionResponse = Static<
  typeof CreateProvisioningTemplateVersionResponseSchema
>

export const RoleAliasSchema = Type.String({
  ref: 'RoleAlias',
  pattern: '[\\w=,@-]+',
  minLength: 1,
  maxLength: 128,
})

export type RoleAlias = Static<typeof RoleAliasSchema>

export const CreateRoleAliasResponseSchema = Type.Object(
  {
    roleAlias: Type.Optional(
      Type.Intersect([RoleAliasSchema, Type.Any({ description: 'The role alias.' })]),
    ),
    roleAliasArn: Type.Optional(
      Type.Intersect([RoleAliasArnSchema, Type.Any({ description: 'The role alias ARN.' })]),
    ),
  },
  { ref: 'CreateRoleAliasResponse' },
)

export type CreateRoleAliasResponse = Static<typeof CreateRoleAliasResponseSchema>

export const ScheduledAuditArnSchema = Type.String({ ref: 'ScheduledAuditArn' })

export type ScheduledAuditArn = Static<typeof ScheduledAuditArnSchema>

export const CreateScheduledAuditResponseSchema = Type.Object(
  {
    scheduledAuditArn: Type.Optional(
      Type.Intersect([
        ScheduledAuditArnSchema,
        Type.Any({ description: 'The ARN of the scheduled audit.' }),
      ]),
    ),
  },
  { ref: 'CreateScheduledAuditResponse' },
)

export type CreateScheduledAuditResponse = Static<typeof CreateScheduledAuditResponseSchema>

export const AuditCheckNameSchema = Type.String({
  ref: 'AuditCheckName',
  description:
    'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
})

export type AuditCheckName = Static<typeof AuditCheckNameSchema>

export const SecurityProfileNameSchema = Type.String({
  ref: 'SecurityProfileName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type SecurityProfileName = Static<typeof SecurityProfileNameSchema>

export const SecurityProfileArnSchema = Type.String({ ref: 'SecurityProfileArn' })

export type SecurityProfileArn = Static<typeof SecurityProfileArnSchema>

export const CreateSecurityProfileResponseSchema = Type.Object(
  {
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name you gave to the security profile.' }),
      ]),
    ),
    securityProfileArn: Type.Optional(
      Type.Intersect([
        SecurityProfileArnSchema,
        Type.Any({ description: 'The ARN of the security profile.' }),
      ]),
    ),
  },
  { ref: 'CreateSecurityProfileResponse' },
)

export type CreateSecurityProfileResponse = Static<typeof CreateSecurityProfileResponseSchema>

export const BehaviorNameSchema = Type.String({
  ref: 'BehaviorName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type BehaviorName = Static<typeof BehaviorNameSchema>

export const BehaviorMetricSchema = Type.String({ ref: 'BehaviorMetric' })

export type BehaviorMetric = Static<typeof BehaviorMetricSchema>

export const DimensionValueOperatorSchema = Type.Union(
  [Type.Literal('IN'), Type.Literal('NOT_IN')],
  { ref: 'DimensionValueOperator' },
)

export type DimensionValueOperator = Static<typeof DimensionValueOperatorSchema>

export const MetricDimensionSchema = Type.Object(
  {
    dimensionName: Type.Intersect([
      DimensionNameSchema,
      Type.Any({ description: 'A unique identifier for the dimension.' }),
    ]),
    operator: Type.Optional(
      Type.Intersect([
        DimensionValueOperatorSchema,
        Type.Any({
          description:
            "Defines how the <code>dimensionValues</code> of a dimension are interpreted. For example, for dimension type TOPIC_FILTER, the <code>IN</code> operator, a message will be counted only if its topic matches one of the topic filters. With <code>NOT_IN</code> operator, a message will be counted only if it doesn't match any of the topic filters. The operator is optional: if it's not provided (is <code>null</code>), it will be interpreted as <code>IN</code>.",
        }),
      ]),
    ),
  },
  { ref: 'MetricDimension', description: 'The dimension of a metric.' },
)

export type MetricDimension = Static<typeof MetricDimensionSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('less-than'),
    Type.Literal('less-than-equals'),
    Type.Literal('greater-than'),
    Type.Literal('greater-than-equals'),
    Type.Literal('in-cidr-set'),
    Type.Literal('not-in-cidr-set'),
    Type.Literal('in-port-set'),
    Type.Literal('not-in-port-set'),
    Type.Literal('in-set'),
    Type.Literal('not-in-set'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const UnsignedLongSchema = Type.Integer({ ref: 'UnsignedLong', minimum: 0 })

export type UnsignedLong = Static<typeof UnsignedLongSchema>

export const CidrSchema = Type.String({
  ref: 'Cidr',
  pattern: '[a-fA-F0-9:\\.\\/]+',
  minLength: 2,
  maxLength: 43,
})

export type Cidr = Static<typeof CidrSchema>

export const CidrsSchema = Type.Array(CidrSchema, { ref: 'Cidrs' })

export type Cidrs = Static<typeof CidrsSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 0, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const PortsSchema = Type.Array(PortSchema, { ref: 'Ports' })

export type Ports = Static<typeof PortsSchema>

export const NumberSchema = Type.Number({ ref: 'Number' })

export type Number = Static<typeof NumberSchema>

export const NumberListSchema = Type.Array(NumberSchema, { ref: 'NumberList' })

export type NumberList = Static<typeof NumberListSchema>

export const StringValueSchema = Type.String({ ref: 'stringValue' })

export type StringValue = Static<typeof StringValueSchema>

export const StringListSchema = Type.Array(StringValueSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const MetricValueSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Intersect([
        UnsignedLongSchema,
        Type.Any({
          description:
            'If the <code>comparisonOperator</code> calls for a numeric value, use this to specify that numeric value to be compared with the <code>metric</code>.',
        }),
      ]),
    ),
    cidrs: Type.Optional(
      Type.Intersect([
        CidrsSchema,
        Type.Any({
          description:
            'If the <code>comparisonOperator</code> calls for a set of CIDRs, use this to specify that set to be compared with the <code>metric</code>.',
        }),
      ]),
    ),
    ports: Type.Optional(
      Type.Intersect([
        PortsSchema,
        Type.Any({
          description:
            'If the <code>comparisonOperator</code> calls for a set of ports, use this to specify that set to be compared with the <code>metric</code>.',
        }),
      ]),
    ),
    number: Type.Optional(
      Type.Intersect([NumberSchema, Type.Any({ description: ' The numeral value of a metric. ' })]),
    ),
    numbers: Type.Optional(
      Type.Intersect([
        NumberListSchema,
        Type.Any({ description: ' The numeral values of a metric. ' }),
      ]),
    ),
    strings: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: ' The string values of a metric. ' }),
      ]),
    ),
  },
  { ref: 'MetricValue', description: 'The value to be compared with the <code>metric</code>.' },
)

export type MetricValue = Static<typeof MetricValueSchema>

export const DurationSecondsSchema = Type.Integer({ ref: 'DurationSeconds' })

export type DurationSeconds = Static<typeof DurationSecondsSchema>

export const ConsecutiveDatapointsToAlarmSchema = Type.Integer({
  ref: 'ConsecutiveDatapointsToAlarm',
  minimum: 1,
  maximum: 10,
})

export type ConsecutiveDatapointsToAlarm = Static<typeof ConsecutiveDatapointsToAlarmSchema>

export const ConsecutiveDatapointsToClearSchema = Type.Integer({
  ref: 'ConsecutiveDatapointsToClear',
  minimum: 1,
  maximum: 10,
})

export type ConsecutiveDatapointsToClear = Static<typeof ConsecutiveDatapointsToClearSchema>

export const EvaluationStatisticSchema = Type.String({
  ref: 'EvaluationStatistic',
  pattern: '(p0|p0\\.1|p0\\.01|p1|p10|p50|p90|p99|p99\\.9|p99\\.99|p100)',
})

export type EvaluationStatistic = Static<typeof EvaluationStatisticSchema>

export const StatisticalThresholdSchema = Type.Object(
  {
    statistic: Type.Optional(
      Type.Intersect([
        EvaluationStatisticSchema,
        Type.Any({
          description:
            'The percentile that resolves to a threshold value by which compliance with a behavior is determined. Metrics are collected over the specified period (<code>durationSeconds</code>) from all reporting devices in your account and statistical ranks are calculated. Then, the measurements from a device are collected over the same period. If the accumulated measurements from the device fall above or below (<code>comparisonOperator</code>) the value associated with the percentile specified, then the device is considered to be in compliance with the behavior, otherwise a violation occurs.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatisticalThreshold',
    description:
      'A statistical ranking (percentile) that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
  },
)

export type StatisticalThreshold = Static<typeof StatisticalThresholdSchema>

export const ConfidenceLevelSchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  { ref: 'ConfidenceLevel' },
)

export type ConfidenceLevel = Static<typeof ConfidenceLevelSchema>

export const MachineLearningDetectionConfigSchema = Type.Object(
  {
    confidenceLevel: Type.Intersect([
      ConfidenceLevelSchema,
      Type.Any({
        description:
          ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
      }),
    ]),
  },
  {
    ref: 'MachineLearningDetectionConfig',
    description: ' The configuration of an ML Detect Security Profile. ',
  },
)

export type MachineLearningDetectionConfig = Static<typeof MachineLearningDetectionConfigSchema>

export const BehaviorCriteriaSchema = Type.Object(
  {
    comparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            '<p>The operator that relates the thing measured (<code>metric</code>) to the criteria (containing a <code>value</code> or <code>statisticalThreshold</code>). Valid operators include:</p> <ul> <li> <p> <code>string-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>number-list</code>: <code>in-set</code> and <code>not-in-set</code> </p> </li> <li> <p> <code>ip-address-list</code>: <code>in-cidr-set</code> and <code>not-in-cidr-set</code> </p> </li> <li> <p> <code>number</code>: <code>less-than</code>, <code>less-than-equals</code>, <code>greater-than</code>, and <code>greater-than-equals</code> </p> </li> </ul>',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value to be compared with the <code>metric</code>.' }),
      ]),
    ),
    durationSeconds: Type.Optional(
      Type.Intersect([
        DurationSecondsSchema,
        Type.Any({
          description:
            'Use this to specify the time duration over which the behavior is evaluated, for those criteria that have a time dimension (for example, <code>NUM_MESSAGES_SENT</code>). For a <code>statisticalThreshhold</code> metric comparison, measurements from all devices are accumulated over this time duration before being used to calculate percentiles, and later, measurements from an individual device are also accumulated over this time duration before being given a percentile rank. Cannot be used with list-based metric datatypes.',
        }),
      ]),
    ),
    consecutiveDatapointsToAlarm: Type.Optional(
      Type.Intersect([
        ConsecutiveDatapointsToAlarmSchema,
        Type.Any({
          description:
            'If a device is in violation of the behavior for the specified number of consecutive datapoints, an alarm occurs. If not specified, the default is 1.',
        }),
      ]),
    ),
    consecutiveDatapointsToClear: Type.Optional(
      Type.Intersect([
        ConsecutiveDatapointsToClearSchema,
        Type.Any({
          description:
            'If an alarm has occurred and the offending device is no longer in violation of the behavior for the specified number of consecutive datapoints, the alarm is cleared. If not specified, the default is 1.',
        }),
      ]),
    ),
    statisticalThreshold: Type.Optional(
      Type.Intersect([
        StatisticalThresholdSchema,
        Type.Any({
          description:
            'A statistical ranking (percentile)that indicates a threshold value by which a behavior is determined to be in compliance or in violation of the behavior.',
        }),
      ]),
    ),
    mlDetectionConfig: Type.Optional(
      Type.Intersect([
        MachineLearningDetectionConfigSchema,
        Type.Any({ description: ' The configuration of an ML Detect ' }),
      ]),
    ),
  },
  {
    ref: 'BehaviorCriteria',
    description: 'The criteria by which the behavior is determined to be normal.',
  },
)

export type BehaviorCriteria = Static<typeof BehaviorCriteriaSchema>

export const SuppressAlertsSchema = Type.Boolean({ ref: 'SuppressAlerts' })

export type SuppressAlerts = Static<typeof SuppressAlertsSchema>

export const BehaviorSchema = Type.Object(
  {
    name: Type.Intersect([
      BehaviorNameSchema,
      Type.Any({ description: "The name you've given to the behavior." }),
    ]),
    metric: Type.Optional(
      Type.Intersect([
        BehaviorMetricSchema,
        Type.Any({ description: 'What is measured by the behavior.' }),
      ]),
    ),
    metricDimension: Type.Optional(
      Type.Intersect([
        MetricDimensionSchema,
        Type.Any({
          description:
            "The dimension for a metric in your behavior. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric to only MQTT topics where the name matches the pattern specified in the dimension. This can't be used with custom metrics.",
        }),
      ]),
    ),
    criteria: Type.Optional(
      Type.Intersect([
        BehaviorCriteriaSchema,
        Type.Any({
          description:
            'The criteria that determine if a device is behaving normally in regard to the <code>metric</code>.',
        }),
      ]),
    ),
    suppressAlerts: Type.Optional(
      Type.Intersect([SuppressAlertsSchema, Type.Any({ description: ' Suppresses alerts. ' })]),
    ),
  },
  { ref: 'Behavior', description: 'A Device Defender security profile behavior.' },
)

export type Behavior = Static<typeof BehaviorSchema>

export const AlertTargetArnSchema = Type.String({ ref: 'AlertTargetArn' })

export type AlertTargetArn = Static<typeof AlertTargetArnSchema>

export const AlertTargetSchema = Type.Object(
  {
    alertTargetArn: Type.Intersect([
      AlertTargetArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the notification target to which alerts are sent.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to send alerts to the notification target.',
      }),
    ]),
  },
  {
    ref: 'AlertTarget',
    description: 'A structure containing the alert target ARN and the role ARN.',
  },
)

export type AlertTarget = Static<typeof AlertTargetSchema>

export const MetricToRetainSchema = Type.Object(
  {
    metric: Type.Intersect([
      BehaviorMetricSchema,
      Type.Any({ description: 'What is measured by the behavior.' }),
    ]),
    metricDimension: Type.Optional(
      Type.Intersect([
        MetricDimensionSchema,
        Type.Any({
          description: "The dimension of a metric. This can't be used with custom metrics.",
        }),
      ]),
    ),
  },
  { ref: 'MetricToRetain', description: 'The metric you want to retain. Dimensions are optional.' },
)

export type MetricToRetain = Static<typeof MetricToRetainSchema>

export const StreamArnSchema = Type.String({ ref: 'StreamArn' })

export type StreamArn = Static<typeof StreamArnSchema>

export const StreamDescriptionSchema = Type.String({
  ref: 'StreamDescription',
  pattern: '[^\\p{C}]+',
  maxLength: 2028,
})

export type StreamDescription = Static<typeof StreamDescriptionSchema>

export const StreamVersionSchema = Type.Integer({
  ref: 'StreamVersion',
  minimum: 0,
  maximum: 65535,
})

export type StreamVersion = Static<typeof StreamVersionSchema>

export const CreateStreamResponseSchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.Intersect([StreamIdSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    streamArn: Type.Optional(
      Type.Intersect([StreamArnSchema, Type.Any({ description: 'The stream ARN.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'A description of the stream.' }),
      ]),
    ),
    streamVersion: Type.Optional(
      Type.Intersect([
        StreamVersionSchema,
        Type.Any({ description: 'The version of the stream.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamResponse' },
)

export type CreateStreamResponse = Static<typeof CreateStreamResponseSchema>

export const StreamFileSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.Intersect([FileIdSchema, Type.Any({ description: 'The file ID.' })]),
    ),
    s3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The location of the file in S3.' }),
      ]),
    ),
  },
  { ref: 'StreamFile', description: 'Represents a file to stream.' },
)

export type StreamFile = Static<typeof StreamFileSchema>

export const ThingNameSchema = Type.String({
  ref: 'ThingName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingName = Static<typeof ThingNameSchema>

export const ThingArnSchema = Type.String({ ref: 'ThingArn' })

export type ThingArn = Static<typeof ThingArnSchema>

export const ThingIdSchema = Type.String({ ref: 'ThingId' })

export type ThingId = Static<typeof ThingIdSchema>

export const CreateThingResponseSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([ThingNameSchema, Type.Any({ description: 'The name of the new thing.' })]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([ThingArnSchema, Type.Any({ description: 'The ARN of the new thing.' })]),
    ),
    thingId: Type.Optional(
      Type.Intersect([ThingIdSchema, Type.Any({ description: 'The thing ID.' })]),
    ),
  },
  { ref: 'CreateThingResponse', description: 'The output of the CreateThing operation.' },
)

export type CreateThingResponse = Static<typeof CreateThingResponseSchema>

export const CreateThingGroupResponseSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([ThingGroupNameSchema, Type.Any({ description: 'The thing group name.' })]),
    ),
    thingGroupArn: Type.Optional(
      Type.Intersect([ThingGroupArnSchema, Type.Any({ description: 'The thing group ARN.' })]),
    ),
    thingGroupId: Type.Optional(
      Type.Intersect([ThingGroupIdSchema, Type.Any({ description: 'The thing group ID.' })]),
    ),
  },
  { ref: 'CreateThingGroupResponse' },
)

export type CreateThingGroupResponse = Static<typeof CreateThingGroupResponseSchema>

export const ThingTypeNameSchema = Type.String({
  ref: 'ThingTypeName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ThingTypeName = Static<typeof ThingTypeNameSchema>

export const ThingTypeArnSchema = Type.String({ ref: 'ThingTypeArn' })

export type ThingTypeArn = Static<typeof ThingTypeArnSchema>

export const ThingTypeIdSchema = Type.String({ ref: 'ThingTypeId' })

export type ThingTypeId = Static<typeof ThingTypeIdSchema>

export const CreateThingTypeResponseSchema = Type.Object(
  {
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({ description: 'The name of the thing type.' }),
      ]),
    ),
    thingTypeArn: Type.Optional(
      Type.Intersect([
        ThingTypeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the thing type.' }),
      ]),
    ),
    thingTypeId: Type.Optional(
      Type.Intersect([ThingTypeIdSchema, Type.Any({ description: 'The thing type ID.' })]),
    ),
  },
  { ref: 'CreateThingTypeResponse', description: 'The output of the CreateThingType operation.' },
)

export type CreateThingTypeResponse = Static<typeof CreateThingTypeResponseSchema>

export const ThingTypeDescriptionSchema = Type.String({
  ref: 'ThingTypeDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 2028,
})

export type ThingTypeDescription = Static<typeof ThingTypeDescriptionSchema>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  pattern: '[a-zA-Z0-9_.,@/:#-]+',
  maxLength: 128,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const SearchableAttributesSchema = Type.Array(AttributeNameSchema, {
  ref: 'SearchableAttributes',
})

export type SearchableAttributes = Static<typeof SearchableAttributesSchema>

export const SQLSchema = Type.String({ ref: 'SQL' })

export type SQL = Static<typeof SQLSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const TableNameSchema = Type.String({ ref: 'TableName' })

export type TableName = Static<typeof TableNameSchema>

export const AwsArnSchema = Type.String({ ref: 'AwsArn' })

export type AwsArn = Static<typeof AwsArnSchema>

export const DynamoOperationSchema = Type.String({ ref: 'DynamoOperation' })

export type DynamoOperation = Static<typeof DynamoOperationSchema>

export const HashKeyFieldSchema = Type.String({ ref: 'HashKeyField' })

export type HashKeyField = Static<typeof HashKeyFieldSchema>

export const HashKeyValueSchema = Type.String({ ref: 'HashKeyValue' })

export type HashKeyValue = Static<typeof HashKeyValueSchema>

export const DynamoKeyTypeSchema = Type.Union([Type.Literal('STRING'), Type.Literal('NUMBER')], {
  ref: 'DynamoKeyType',
})

export type DynamoKeyType = Static<typeof DynamoKeyTypeSchema>

export const RangeKeyFieldSchema = Type.String({ ref: 'RangeKeyField' })

export type RangeKeyField = Static<typeof RangeKeyFieldSchema>

export const RangeKeyValueSchema = Type.String({ ref: 'RangeKeyValue' })

export type RangeKeyValue = Static<typeof RangeKeyValueSchema>

export const PayloadFieldSchema = Type.String({ ref: 'PayloadField' })

export type PayloadField = Static<typeof PayloadFieldSchema>

export const DynamoDBActionSchema = Type.Object(
  {
    tableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of the DynamoDB table.' }),
    ]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description: 'The ARN of the IAM role that grants access to the DynamoDB table.',
      }),
    ]),
    operation: Type.Optional(
      Type.Intersect([
        DynamoOperationSchema,
        Type.Any({
          description:
            'The type of operation to be performed. This follows the substitution template, so it can be <code>${operation}</code>, but the substitution must result in one of the following: <code>INSERT</code>, <code>UPDATE</code>, or <code>DELETE</code>.',
        }),
      ]),
    ),
    hashKeyField: Type.Intersect([
      HashKeyFieldSchema,
      Type.Any({ description: 'The hash key name.' }),
    ]),
    hashKeyValue: Type.Intersect([
      HashKeyValueSchema,
      Type.Any({ description: 'The hash key value.' }),
    ]),
    hashKeyType: Type.Optional(
      Type.Intersect([
        DynamoKeyTypeSchema,
        Type.Any({ description: 'The hash key type. Valid values are "STRING" or "NUMBER"' }),
      ]),
    ),
    rangeKeyField: Type.Optional(
      Type.Intersect([RangeKeyFieldSchema, Type.Any({ description: 'The range key name.' })]),
    ),
    rangeKeyValue: Type.Optional(
      Type.Intersect([RangeKeyValueSchema, Type.Any({ description: 'The range key value.' })]),
    ),
    rangeKeyType: Type.Optional(
      Type.Intersect([
        DynamoKeyTypeSchema,
        Type.Any({ description: 'The range key type. Valid values are "STRING" or "NUMBER"' }),
      ]),
    ),
    payloadField: Type.Optional(
      Type.Intersect([
        PayloadFieldSchema,
        Type.Any({ description: 'The action payload. This name can be customized.' }),
      ]),
    ),
  },
  {
    ref: 'DynamoDBAction',
    description:
      '<p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>, <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields use a substitution template syntax. These templates provide data at runtime. The syntax is as follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or SELECT clause, including JSON properties, comparisons, calculations, and functions. For example, the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue": "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p> <code>"rangeKeyValue": "${timestamp()}"</code> </p>',
  },
)

export type DynamoDBAction = Static<typeof DynamoDBActionSchema>

export const PutItemInputSchema = Type.Object(
  {
    tableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The table where the message data will be written.' }),
    ]),
  },
  {
    ref: 'PutItemInput',
    description:
      'The input for the DynamoActionVS action that specifies the DynamoDB table to which the message data will be written.',
  },
)

export type PutItemInput = Static<typeof PutItemInputSchema>

export const DynamoDBv2ActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description: 'The ARN of the IAM role that grants access to the DynamoDB table.',
      }),
    ]),
    putItem: Type.Intersect([
      PutItemInputSchema,
      Type.Any({
        description:
          '<p>Specifies the DynamoDB table to which the message data will be written. For example:</p> <p> <code>{ "dynamoDBv2": { "roleArn": "aws:iam:12341251:my-role" "putItem": { "tableName": "my-table" } } }</code> </p> <p>Each attribute in the message payload will be written to a separate column in the DynamoDB database.</p>',
      }),
    ]),
  },
  {
    ref: 'DynamoDBv2Action',
    description:
      "<p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each attribute in the message payload into it's own column in the DynamoDB table.</p>",
  },
)

export type DynamoDBv2Action = Static<typeof DynamoDBv2ActionSchema>

export const FunctionArnSchema = Type.String({ ref: 'FunctionArn' })

export type FunctionArn = Static<typeof FunctionArnSchema>

export const LambdaActionSchema = Type.Object(
  {
    functionArn: Type.Intersect([
      FunctionArnSchema,
      Type.Any({ description: 'The ARN of the Lambda function.' }),
    ]),
  },
  { ref: 'LambdaAction', description: 'Describes an action to invoke a Lambda function.' },
)

export type LambdaAction = Static<typeof LambdaActionSchema>

export const MessageFormatSchema = Type.Union([Type.Literal('RAW'), Type.Literal('JSON')], {
  ref: 'MessageFormat',
})

export type MessageFormat = Static<typeof MessageFormatSchema>

export const SnsActionSchema = Type.Object(
  {
    targetArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the SNS topic.' }),
    ]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
    ]),
    messageFormat: Type.Optional(
      Type.Intersect([
        MessageFormatSchema,
        Type.Any({
          description:
            '(Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW". The default value of the attribute is "RAW". SNS uses this setting to determine if the payload should be parsed and relevant platform-specific bits of the payload should be extracted. To read more about SNS message formats, see <a href="https://docs.aws.amazon.com/sns/latest/dg/json-formats.html">https://docs.aws.amazon.com/sns/latest/dg/json-formats.html</a> refer to their official documentation.',
        }),
      ]),
    ),
  },
  { ref: 'SnsAction', description: 'Describes an action to publish to an Amazon SNS topic.' },
)

export type SnsAction = Static<typeof SnsActionSchema>

export const QueueUrlSchema = Type.String({ ref: 'QueueUrl' })

export type QueueUrl = Static<typeof QueueUrlSchema>

export const UseBase64Schema = Type.Boolean({ ref: 'UseBase64' })

export type UseBase64 = Static<typeof UseBase64Schema>

export const SqsActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
    ]),
    queueUrl: Type.Intersect([
      QueueUrlSchema,
      Type.Any({ description: 'The URL of the Amazon SQS queue.' }),
    ]),
    useBase64: Type.Optional(
      Type.Intersect([
        UseBase64Schema,
        Type.Any({ description: 'Specifies whether to use Base64 encoding.' }),
      ]),
    ),
  },
  { ref: 'SqsAction', description: 'Describes an action to publish data to an Amazon SQS queue.' },
)

export type SqsAction = Static<typeof SqsActionSchema>

export const StreamNameSchema = Type.String({ ref: 'StreamName' })

export type StreamName = Static<typeof StreamNameSchema>

export const PartitionKeySchema = Type.String({ ref: 'PartitionKey' })

export type PartitionKey = Static<typeof PartitionKeySchema>

export const KinesisActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description: 'The ARN of the IAM role that grants access to the Amazon Kinesis stream.',
      }),
    ]),
    streamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({ description: 'The name of the Amazon Kinesis stream.' }),
    ]),
    partitionKey: Type.Optional(
      Type.Intersect([PartitionKeySchema, Type.Any({ description: 'The partition key.' })]),
    ),
  },
  {
    ref: 'KinesisAction',
    description: 'Describes an action to write data to an Amazon Kinesis stream.',
  },
)

export type KinesisAction = Static<typeof KinesisActionSchema>

export const TopicPatternSchema = Type.String({ ref: 'TopicPattern' })

export type TopicPattern = Static<typeof TopicPatternSchema>

export const QosSchema = Type.Integer({ ref: 'Qos', minimum: 0, maximum: 1 })

export type Qos = Static<typeof QosSchema>

export const PayloadFormatIndicatorSchema = Type.String({
  ref: 'PayloadFormatIndicator',
  minLength: 0,
  maxLength: 1024,
})

export type PayloadFormatIndicator = Static<typeof PayloadFormatIndicatorSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType', minLength: 0, maxLength: 1024 })

export type ContentType = Static<typeof ContentTypeSchema>

export const ResponseTopicSchema = Type.String({
  ref: 'ResponseTopic',
  minLength: 0,
  maxLength: 1024,
})

export type ResponseTopic = Static<typeof ResponseTopicSchema>

export const CorrelationDataSchema = Type.String({
  ref: 'CorrelationData',
  minLength: 0,
  maxLength: 1024,
})

export type CorrelationData = Static<typeof CorrelationDataSchema>

export const MessageExpirySchema = Type.String({
  ref: 'MessageExpiry',
  minLength: 0,
  maxLength: 1024,
})

export type MessageExpiry = Static<typeof MessageExpirySchema>

export const UserPropertyKeySchema = Type.String({
  ref: 'UserPropertyKey',
  minLength: 0,
  maxLength: 1024,
})

export type UserPropertyKey = Static<typeof UserPropertyKeySchema>

export const UserPropertyValueSchema = Type.String({
  ref: 'UserPropertyValue',
  minLength: 0,
  maxLength: 1024,
})

export type UserPropertyValue = Static<typeof UserPropertyValueSchema>

export const UserPropertySchema = Type.Object(
  {
    key: Type.Intersect([
      UserPropertyKeySchema,
      Type.Any({ description: 'A key to be specified in <code>UserProperty</code>.' }),
    ]),
    value: Type.Intersect([
      UserPropertyValueSchema,
      Type.Any({ description: 'A value to be specified in <code>UserProperty</code>.' }),
    ]),
  },
  {
    ref: 'UserProperty',
    description:
      'A key-value pair that you define in the header. Both the key and the value are either literal strings or valid <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.',
  },
)

export type UserProperty = Static<typeof UserPropertySchema>

export const UserPropertiesSchema = Type.Array(UserPropertySchema, {
  ref: 'UserProperties',
  minItems: 1,
  maxItems: 100,
})

export type UserProperties = Static<typeof UserPropertiesSchema>

export const MqttHeadersSchema = Type.Object(
  {
    payloadFormatIndicator: Type.Optional(
      Type.Intersect([
        PayloadFormatIndicatorSchema,
        Type.Any({
          description:
            '<p>An <code>Enum</code> string value that indicates whether the payload is formatted as UTF-8.</p> <p>Valid values are <code>UNSPECIFIED_BYTES</code> and <code>UTF8_DATA</code>.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901111"> Payload Format Indicator</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
        }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description:
            '<p>A UTF-8 encoded string that describes the content of the publishing message.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901118"> Content Type</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
        }),
      ]),
    ),
    responseTopic: Type.Optional(
      Type.Intersect([
        ResponseTopicSchema,
        Type.Any({
          description:
            '<p>A UTF-8 encoded string that\'s used as the topic name for a response message. The response topic is used to describe the topic which the receiver should publish to as part of the request-response flow. The topic must not contain wildcard characters.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901114"> Response Topic</a> from the MQTT Version 5.0 specification.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
        }),
      ]),
    ),
    correlationData: Type.Optional(
      Type.Intersect([
        CorrelationDataSchema,
        Type.Any({
          description:
            '<p>The base64-encoded binary data used by the sender of the request message to identify which request the response message is for when it\'s received.</p> <p>For more information, see <a href="https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html#_Toc3901115"> Correlation Data</a> from the MQTT Version 5.0 specification.</p> <note> <p> This binary data must be based64-encoded. </p> </note> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
        }),
      ]),
    ),
    messageExpiry: Type.Optional(
      Type.Intersect([
        MessageExpirySchema,
        Type.Any({
          description:
            '<p>A user-defined integer value that will persist a message at the message broker for a specified amount of time to ensure that the message will expire if it\'s no longer relevant to the subscriber. The value of <code>messageExpiry</code> represents the number of seconds before it expires. For more information about the limits of <code>messageExpiry</code>, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html">Amazon Web Services IoT Core message broker and protocol limits and quotas </a> from the Amazon Web Services Reference Guide.</p> <p>Supports <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution templates</a>.</p>',
        }),
      ]),
    ),
    userProperties: Type.Optional(
      Type.Intersect([
        UserPropertiesSchema,
        Type.Any({
          description: 'An array of key-value pairs that you define in the MQTT5 header.',
        }),
      ]),
    ),
  },
  {
    ref: 'MqttHeaders',
    description:
      'Specifies MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web Services IoT Core Developer Guide.',
  },
)

export type MqttHeaders = Static<typeof MqttHeadersSchema>

export const RepublishActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
    ]),
    topic: Type.Intersect([
      TopicPatternSchema,
      Type.Any({ description: 'The name of the MQTT topic.' }),
    ]),
    qos: Type.Optional(
      Type.Intersect([
        QosSchema,
        Type.Any({
          description:
            'The Quality of Service (QoS) level to use when republishing messages. The default value is 0.',
        }),
      ]),
    ),
    headers: Type.Optional(
      Type.Intersect([
        MqttHeadersSchema,
        Type.Any({
          description:
            'MQTT Version 5.0 headers information. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from the Amazon Web Services IoT Core Developer Guide.',
        }),
      ]),
    ),
  },
  { ref: 'RepublishAction', description: 'Describes an action to republish to another topic.' },
)

export type RepublishAction = Static<typeof RepublishActionSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName' })

export type BucketName = Static<typeof BucketNameSchema>

export const KeySchema = Type.String({ ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const CannedAccessControlListSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('aws-exec-read'),
    Type.Literal('authenticated-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
    Type.Literal('log-delivery-write'),
  ],
  { ref: 'CannedAccessControlList' },
)

export type CannedAccessControlList = Static<typeof CannedAccessControlListSchema>

export const S3ActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
    ]),
    bucketName: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The Amazon S3 bucket.' }),
    ]),
    key: Type.Intersect([
      KeySchema,
      Type.Any({
        description:
          'The object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/list_amazons3.html">Actions, resources, and condition keys for Amazon S3</a>.',
      }),
    ]),
    cannedAcl: Type.Optional(
      Type.Intersect([
        CannedAccessControlListSchema,
        Type.Any({
          description:
            'The Amazon S3 canned ACL that controls access to the object identified by the object key. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">S3 canned ACLs</a>.',
        }),
      ]),
    ),
  },
  { ref: 'S3Action', description: 'Describes an action to write data to an Amazon S3 bucket.' },
)

export type S3Action = Static<typeof S3ActionSchema>

export const DeliveryStreamNameSchema = Type.String({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = Static<typeof DeliveryStreamNameSchema>

export const FirehoseSeparatorSchema = Type.String({
  ref: 'FirehoseSeparator',
  pattern: '([\\n\\t])|(\\r\\n)|(,)',
})

export type FirehoseSeparator = Static<typeof FirehoseSeparatorSchema>

export const BatchModeSchema = Type.Boolean({ ref: 'BatchMode' })

export type BatchMode = Static<typeof BatchModeSchema>

export const FirehoseActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description: 'The IAM role that grants access to the Amazon Kinesis Firehose stream.',
      }),
    ]),
    deliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The delivery stream name.' }),
    ]),
    separator: Type.Optional(
      Type.Intersect([
        FirehoseSeparatorSchema,
        Type.Any({
          description:
            "A character separator that will be used to separate records written to the Firehose stream. Valid values are: '\\n' (newline), '\\t' (tab), '\\r\\n' (Windows newline), ',' (comma).",
        }),
      ]),
    ),
    batchMode: Type.Optional(
      Type.Intersect([
        BatchModeSchema,
        Type.Any({
          description:
            '<p>Whether to deliver the Kinesis Data Firehose stream as a batch by using <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a>. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule\'s SQL statement evaluates to an Array, each Array element forms one record in the <a href="https://docs.aws.amazon.com/firehose/latest/APIReference/API_PutRecordBatch.html"> <code>PutRecordBatch</code> </a> request. The resulting array can\'t have more than 500 records.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FirehoseAction',
    description: 'Describes an action that writes data to an Amazon Kinesis Firehose stream.',
  },
)

export type FirehoseAction = Static<typeof FirehoseActionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const CloudwatchMetricActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The IAM role that allows access to the CloudWatch metric.' }),
    ]),
    metricNamespace: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The CloudWatch metric namespace name.' }),
    ]),
    metricName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The CloudWatch metric name.' }),
    ]),
    metricValue: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The CloudWatch metric value.' }),
    ]),
    metricUnit: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#Unit">metric unit</a> supported by CloudWatch.',
      }),
    ]),
    metricTimestamp: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/cloudwatch_concepts.html#about_timestamp">Unix timestamp</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudwatchMetricAction',
    description: 'Describes an action that captures a CloudWatch metric.',
  },
)

export type CloudwatchMetricAction = Static<typeof CloudwatchMetricActionSchema>

export const AlarmNameSchema = Type.String({ ref: 'AlarmName' })

export type AlarmName = Static<typeof AlarmNameSchema>

export const StateReasonSchema = Type.String({ ref: 'StateReason' })

export type StateReason = Static<typeof StateReasonSchema>

export const StateValueSchema = Type.String({ ref: 'StateValue' })

export type StateValue = Static<typeof StateValueSchema>

export const CloudwatchAlarmActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The IAM role that allows access to the CloudWatch alarm.' }),
    ]),
    alarmName: Type.Intersect([
      AlarmNameSchema,
      Type.Any({ description: 'The CloudWatch alarm name.' }),
    ]),
    stateReason: Type.Intersect([
      StateReasonSchema,
      Type.Any({ description: 'The reason for the alarm change.' }),
    ]),
    stateValue: Type.Intersect([
      StateValueSchema,
      Type.Any({
        description:
          'The value of the alarm state. Acceptable values are: OK, ALARM, INSUFFICIENT_DATA.',
      }),
    ]),
  },
  {
    ref: 'CloudwatchAlarmAction',
    description: 'Describes an action that updates a CloudWatch alarm.',
  },
)

export type CloudwatchAlarmAction = Static<typeof CloudwatchAlarmActionSchema>

export const LogGroupNameSchema = Type.String({ ref: 'LogGroupName' })

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const CloudwatchLogsActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The IAM role that allows access to the CloudWatch log.' }),
    ]),
    logGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({ description: 'The CloudWatch log group to which the action sends data.' }),
    ]),
    batchMode: Type.Optional(
      Type.Intersect([
        BatchModeSchema,
        Type.Any({
          description:
            'Indicates whether batches of log records will be extracted and uploaded into CloudWatch. Values include <code>true</code> or <code>false</code> <i>(default)</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudwatchLogsAction',
    description: 'Describes an action that sends data to CloudWatch Logs.',
  },
)

export type CloudwatchLogsAction = Static<typeof CloudwatchLogsActionSchema>

export const ElasticsearchEndpointSchema = Type.String({
  ref: 'ElasticsearchEndpoint',
  pattern: 'https?://.*',
})

export type ElasticsearchEndpoint = Static<typeof ElasticsearchEndpointSchema>

export const ElasticsearchIndexSchema = Type.String({ ref: 'ElasticsearchIndex' })

export type ElasticsearchIndex = Static<typeof ElasticsearchIndexSchema>

export const ElasticsearchTypeSchema = Type.String({ ref: 'ElasticsearchType' })

export type ElasticsearchType = Static<typeof ElasticsearchTypeSchema>

export const ElasticsearchIdSchema = Type.String({ ref: 'ElasticsearchId' })

export type ElasticsearchId = Static<typeof ElasticsearchIdSchema>

export const ElasticsearchActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The IAM role ARN that has access to OpenSearch.' }),
    ]),
    endpoint: Type.Intersect([
      ElasticsearchEndpointSchema,
      Type.Any({ description: 'The endpoint of your OpenSearch domain.' }),
    ]),
    index: Type.Intersect([
      ElasticsearchIndexSchema,
      Type.Any({ description: 'The index where you want to store your data.' }),
    ]),
    type: Type.Intersect([
      ElasticsearchTypeSchema,
      Type.Any({ description: 'The type of document you are storing.' }),
    ]),
    id: Type.Intersect([
      ElasticsearchIdSchema,
      Type.Any({ description: 'The unique identifier for the document you are storing.' }),
    ]),
  },
  {
    ref: 'ElasticsearchAction',
    description:
      '<p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
  },
)

export type ElasticsearchAction = Static<typeof ElasticsearchActionSchema>

export const SalesforceTokenSchema = Type.String({ ref: 'SalesforceToken', minLength: 40 })

export type SalesforceToken = Static<typeof SalesforceTokenSchema>

export const SalesforceEndpointSchema = Type.String({
  ref: 'SalesforceEndpoint',
  pattern:
    'https://ingestion-[a-zA-Z0-9]{1,12}\\.[a-zA-Z0-9]+\\.((sfdc-matrix\\.net)|(sfdcnow\\.com))/streams/\\w{1,20}/\\w{1,20}/event',
  maxLength: 2000,
})

export type SalesforceEndpoint = Static<typeof SalesforceEndpointSchema>

export const SalesforceActionSchema = Type.Object(
  {
    token: Type.Intersect([
      SalesforceTokenSchema,
      Type.Any({
        description:
          'The token used to authenticate access to the Salesforce IoT Cloud Input Stream. The token is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
      }),
    ]),
    url: Type.Intersect([
      SalesforceEndpointSchema,
      Type.Any({
        description:
          'The URL exposed by the Salesforce IoT Cloud Input Stream. The URL is available from the Salesforce IoT Cloud platform after creation of the Input Stream.',
      }),
    ]),
  },
  {
    ref: 'SalesforceAction',
    description: 'Describes an action to write a message to a Salesforce IoT Cloud Input Stream.',
  },
)

export type SalesforceAction = Static<typeof SalesforceActionSchema>

export const ChannelNameSchema = Type.String({ ref: 'ChannelName' })

export type ChannelName = Static<typeof ChannelNameSchema>

export const IotAnalyticsActionSchema = Type.Object(
  {
    channelArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({
          description:
            '(deprecated) The ARN of the IoT Analytics channel to which message data will be sent.',
        }),
      ]),
    ),
    channelName: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({
          description: 'The name of the IoT Analytics channel to which message data will be sent.',
        }),
      ]),
    ),
    batchMode: Type.Optional(
      Type.Intersect([
        BatchModeSchema,
        Type.Any({
          description:
            '<p>Whether to process the action as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is delivered as a separate message when passed by <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_BatchPutMessage.html"> <code>BatchPutMessage</code> </a> to the IoT Analytics channel. The resulting array can\'t have more than 100 messages.</p>',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({
          description:
            'The ARN of the role which has a policy that grants IoT Analytics permission to send message data via IoT Analytics (iotanalytics:BatchPutMessage).',
        }),
      ]),
    ),
  },
  { ref: 'IotAnalyticsAction', description: 'Sends message data to an IoT Analytics channel.' },
)

export type IotAnalyticsAction = Static<typeof IotAnalyticsActionSchema>

export const InputNameSchema = Type.String({ ref: 'InputName', minLength: 1, maxLength: 128 })

export type InputName = Static<typeof InputNameSchema>

export const MessageIdSchema = Type.String({ ref: 'MessageId', maxLength: 128 })

export type MessageId = Static<typeof MessageIdSchema>

export const IotEventsActionSchema = Type.Object(
  {
    inputName: Type.Intersect([
      InputNameSchema,
      Type.Any({ description: 'The name of the IoT Events input.' }),
    ]),
    messageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            "<p>The ID of the message. The default <code>messageId</code> is a new UUID value.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>--a new UUID value will be assigned.</p> <p>Assign a value to this property to ensure that only one input (message) with a given <code>messageId</code> will be processed by an IoT Events detector.</p>",
        }),
      ]),
    ),
    batchMode: Type.Optional(
      Type.Intersect([
        BatchModeSchema,
        Type.Any({
          description:
            "<p>Whether to process the event actions as a batch. The default value is <code>false</code>.</p> <p>When <code>batchMode</code> is <code>true</code>, you can't specify a <code>messageId</code>. </p> <p>When <code>batchMode</code> is <code>true</code> and the rule SQL statement evaluates to an Array, each Array element is treated as a separate message when it's sent to IoT Events by calling <a href=\"https://docs.aws.amazon.com/iotevents/latest/apireference/API_iotevents-data_BatchPutMessage.html\"> <code>BatchPutMessage</code> </a>. The resulting array can't have more than 10 messages.</p>",
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT permission to send an input to an IoT Events detector. ("Action":"iotevents:BatchPutMessage").',
      }),
    ]),
  },
  { ref: 'IotEventsAction', description: 'Sends an input to an IoT Events detector.' },
)

export type IotEventsAction = Static<typeof IotEventsActionSchema>

export const AssetPropertyEntryIdSchema = Type.String({ ref: 'AssetPropertyEntryId' })

export type AssetPropertyEntryId = Static<typeof AssetPropertyEntryIdSchema>

export const AssetIdSchema = Type.String({ ref: 'AssetId' })

export type AssetId = Static<typeof AssetIdSchema>

export const AssetPropertyIdSchema = Type.String({ ref: 'AssetPropertyId' })

export type AssetPropertyId = Static<typeof AssetPropertyIdSchema>

export const AssetPropertyAliasSchema = Type.String({ ref: 'AssetPropertyAlias', minLength: 1 })

export type AssetPropertyAlias = Static<typeof AssetPropertyAliasSchema>

export const AssetPropertyStringValueSchema = Type.String({
  ref: 'AssetPropertyStringValue',
  minLength: 1,
  maxLength: 1024,
})

export type AssetPropertyStringValue = Static<typeof AssetPropertyStringValueSchema>

export const AssetPropertyIntegerValueSchema = Type.String({ ref: 'AssetPropertyIntegerValue' })

export type AssetPropertyIntegerValue = Static<typeof AssetPropertyIntegerValueSchema>

export const AssetPropertyDoubleValueSchema = Type.String({ ref: 'AssetPropertyDoubleValue' })

export type AssetPropertyDoubleValue = Static<typeof AssetPropertyDoubleValueSchema>

export const AssetPropertyBooleanValueSchema = Type.String({ ref: 'AssetPropertyBooleanValue' })

export type AssetPropertyBooleanValue = Static<typeof AssetPropertyBooleanValueSchema>

export const AssetPropertyVariantSchema = Type.Object(
  {
    stringValue: Type.Optional(
      Type.Intersect([
        AssetPropertyStringValueSchema,
        Type.Any({
          description:
            'Optional. The string value of the value entry. Accepts substitution templates.',
        }),
      ]),
    ),
    integerValue: Type.Optional(
      Type.Intersect([
        AssetPropertyIntegerValueSchema,
        Type.Any({
          description:
            'Optional. A string that contains the integer value of the value entry. Accepts substitution templates.',
        }),
      ]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        AssetPropertyDoubleValueSchema,
        Type.Any({
          description:
            'Optional. A string that contains the double value of the value entry. Accepts substitution templates.',
        }),
      ]),
    ),
    booleanValue: Type.Optional(
      Type.Intersect([
        AssetPropertyBooleanValueSchema,
        Type.Any({
          description:
            'Optional. A string that contains the boolean value (<code>true</code> or <code>false</code>) of the value entry. Accepts substitution templates.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyVariant',
    description: 'Contains an asset property value (of a single type).',
  },
)

export type AssetPropertyVariant = Static<typeof AssetPropertyVariantSchema>

export const AssetPropertyTimeInSecondsSchema = Type.String({ ref: 'AssetPropertyTimeInSeconds' })

export type AssetPropertyTimeInSeconds = Static<typeof AssetPropertyTimeInSecondsSchema>

export const AssetPropertyOffsetInNanosSchema = Type.String({ ref: 'AssetPropertyOffsetInNanos' })

export type AssetPropertyOffsetInNanos = Static<typeof AssetPropertyOffsetInNanosSchema>

export const AssetPropertyTimestampSchema = Type.Object(
  {
    timeInSeconds: Type.Intersect([
      AssetPropertyTimeInSecondsSchema,
      Type.Any({
        description:
          'A string that contains the time in seconds since epoch. Accepts substitution templates.',
      }),
    ]),
    offsetInNanos: Type.Optional(
      Type.Intersect([
        AssetPropertyOffsetInNanosSchema,
        Type.Any({
          description:
            'Optional. A string that contains the nanosecond time offset. Accepts substitution templates.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyTimestamp',
    description: 'An asset property timestamp entry containing the following information.',
  },
)

export type AssetPropertyTimestamp = Static<typeof AssetPropertyTimestampSchema>

export const AssetPropertyQualitySchema = Type.String({ ref: 'AssetPropertyQuality' })

export type AssetPropertyQuality = Static<typeof AssetPropertyQualitySchema>

export const AssetPropertyValueSchema = Type.Object(
  {
    value: Type.Intersect([
      AssetPropertyVariantSchema,
      Type.Any({ description: 'The value of the asset property.' }),
    ]),
    timestamp: Type.Intersect([
      AssetPropertyTimestampSchema,
      Type.Any({ description: 'The asset property value timestamp.' }),
    ]),
    quality: Type.Optional(
      Type.Intersect([
        AssetPropertyQualitySchema,
        Type.Any({
          description:
            'Optional. A string that describes the quality of the value. Accepts substitution templates. Must be <code>GOOD</code>, <code>BAD</code>, or <code>UNCERTAIN</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssetPropertyValue',
    description: 'An asset property value entry containing the following information.',
  },
)

export type AssetPropertyValue = Static<typeof AssetPropertyValueSchema>

export const AssetPropertyValueListSchema = Type.Array(AssetPropertyValueSchema, {
  ref: 'AssetPropertyValueList',
  minItems: 1,
})

export type AssetPropertyValueList = Static<typeof AssetPropertyValueListSchema>

export const PutAssetPropertyValueEntrySchema = Type.Object(
  {
    entryId: Type.Optional(
      Type.Intersect([
        AssetPropertyEntryIdSchema,
        Type.Any({
          description:
            'Optional. A unique identifier for this entry that you can define to better track which message caused an error in case of failure. Accepts substitution templates. Defaults to a new UUID.',
        }),
      ]),
    ),
    assetId: Type.Optional(
      Type.Intersect([
        AssetIdSchema,
        Type.Any({
          description:
            'The ID of the IoT SiteWise asset. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
        }),
      ]),
    ),
    propertyId: Type.Optional(
      Type.Intersect([
        AssetPropertyIdSchema,
        Type.Any({
          description:
            "The ID of the asset's property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.",
        }),
      ]),
    ),
    propertyAlias: Type.Optional(
      Type.Intersect([
        AssetPropertyAliasSchema,
        Type.Any({
          description:
            'The name of the property alias associated with your asset property. You must specify either a <code>propertyAlias</code> or both an <code>aliasId</code> and a <code>propertyId</code>. Accepts substitution templates.',
        }),
      ]),
    ),
    propertyValues: Type.Intersect([
      AssetPropertyValueListSchema,
      Type.Any({
        description:
          'A list of property values to insert that each contain timestamp, quality, and value (TQV) information.',
      }),
    ]),
  },
  {
    ref: 'PutAssetPropertyValueEntry',
    description: 'An asset property value entry containing the following information.',
  },
)

export type PutAssetPropertyValueEntry = Static<typeof PutAssetPropertyValueEntrySchema>

export const PutAssetPropertyValueEntryListSchema = Type.Array(PutAssetPropertyValueEntrySchema, {
  ref: 'PutAssetPropertyValueEntryList',
  minItems: 1,
})

export type PutAssetPropertyValueEntryList = Static<typeof PutAssetPropertyValueEntryListSchema>

export const IotSiteWiseActionSchema = Type.Object(
  {
    putAssetPropertyValueEntries: Type.Intersect([
      PutAssetPropertyValueEntryListSchema,
      Type.Any({ description: 'A list of asset property value entries.' }),
    ]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT permission to send an asset property value to IoT SiteWise. (<code>"Action": "iotsitewise:BatchPutAssetPropertyValue"</code>). The trust policy can restrict access to specific asset hierarchy paths.',
      }),
    ]),
  },
  {
    ref: 'IotSiteWiseAction',
    description:
      'Describes an action to send data from an MQTT message that triggered the rule to IoT SiteWise asset properties.',
  },
)

export type IotSiteWiseAction = Static<typeof IotSiteWiseActionSchema>

export const ExecutionNamePrefixSchema = Type.String({ ref: 'ExecutionNamePrefix' })

export type ExecutionNamePrefix = Static<typeof ExecutionNamePrefixSchema>

export const StateMachineNameSchema = Type.String({ ref: 'StateMachineName' })

export type StateMachineName = Static<typeof StateMachineNameSchema>

export const StepFunctionsActionSchema = Type.Object(
  {
    executionNamePrefix: Type.Optional(
      Type.Intersect([
        ExecutionNamePrefixSchema,
        Type.Any({
          description:
            '(Optional) A name will be given to the state machine execution consisting of this prefix followed by a UUID. Step Functions automatically creates a unique name for each state machine execution if one is not provided.',
        }),
      ]),
    ),
    stateMachineName: Type.Intersect([
      StateMachineNameSchema,
      Type.Any({
        description:
          'The name of the Step Functions state machine whose execution will be started.',
      }),
    ]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT permission to start execution of a state machine ("Action":"states:StartExecution").',
      }),
    ]),
  },
  {
    ref: 'StepFunctionsAction',
    description: 'Starts execution of a Step Functions state machine.',
  },
)

export type StepFunctionsAction = Static<typeof StepFunctionsActionSchema>

export const TimestreamDatabaseNameSchema = Type.String({ ref: 'TimestreamDatabaseName' })

export type TimestreamDatabaseName = Static<typeof TimestreamDatabaseNameSchema>

export const TimestreamTableNameSchema = Type.String({ ref: 'TimestreamTableName' })

export type TimestreamTableName = Static<typeof TimestreamTableNameSchema>

export const TimestreamDimensionNameSchema = Type.String({ ref: 'TimestreamDimensionName' })

export type TimestreamDimensionName = Static<typeof TimestreamDimensionNameSchema>

export const TimestreamDimensionValueSchema = Type.String({ ref: 'TimestreamDimensionValue' })

export type TimestreamDimensionValue = Static<typeof TimestreamDimensionValueSchema>

export const TimestreamDimensionSchema = Type.Object(
  {
    name: Type.Intersect([
      TimestreamDimensionNameSchema,
      Type.Any({
        description:
          '<p>The metadata dimension name. This is the name of the column in the Amazon Timestream database table record.</p> <p>Dimensions cannot be named: <code>measure_name</code>, <code>measure_value</code>, or <code>time</code>. These names are reserved. Dimension names cannot start with <code>ts_</code> or <code>measure_value</code> and they cannot contain the colon (<code>:</code>) character.</p>',
      }),
    ]),
    value: Type.Intersect([
      TimestreamDimensionValueSchema,
      Type.Any({ description: 'The value to write in this column of the database record.' }),
    ]),
  },
  {
    ref: 'TimestreamDimension',
    description: 'Metadata attributes of the time series that are written in each measure record.',
  },
)

export type TimestreamDimension = Static<typeof TimestreamDimensionSchema>

export const TimestreamDimensionListSchema = Type.Array(TimestreamDimensionSchema, {
  ref: 'TimestreamDimensionList',
  minItems: 1,
  maxItems: 128,
})

export type TimestreamDimensionList = Static<typeof TimestreamDimensionListSchema>

export const TimestreamTimestampValueSchema = Type.String({ ref: 'TimestreamTimestampValue' })

export type TimestreamTimestampValue = Static<typeof TimestreamTimestampValueSchema>

export const TimestreamTimestampUnitSchema = Type.String({ ref: 'TimestreamTimestampUnit' })

export type TimestreamTimestampUnit = Static<typeof TimestreamTimestampUnitSchema>

export const TimestreamTimestampSchema = Type.Object(
  {
    value: Type.Intersect([
      TimestreamTimestampValueSchema,
      Type.Any({ description: 'An expression that returns a long epoch time value.' }),
    ]),
    unit: Type.Intersect([
      TimestreamTimestampUnitSchema,
      Type.Any({
        description:
          '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'TimestreamTimestamp',
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  },
)

export type TimestreamTimestamp = Static<typeof TimestreamTimestampSchema>

export const TimestreamActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to write to the Amazon Timestream database table.',
      }),
    ]),
    databaseName: Type.Intersect([
      TimestreamDatabaseNameSchema,
      Type.Any({ description: 'The name of an Amazon Timestream database.' }),
    ]),
    tableName: Type.Intersect([
      TimestreamTableNameSchema,
      Type.Any({
        description: 'The name of the database table into which to write the measure records.',
      }),
    ]),
    dimensions: Type.Intersect([
      TimestreamDimensionListSchema,
      Type.Any({
        description:
          'Metadata attributes of the time series that are written in each measure record.',
      }),
    ]),
    timestamp: Type.Optional(
      Type.Intersect([
        TimestreamTimestampSchema,
        Type.Any({
          description:
            "<p>Specifies an application-defined value to replace the default value assigned to the Timestream record's timestamp in the <code>time</code> column.</p> <p>You can use this property to specify the value and the precision of the Timestream record's timestamp. You can specify a value from the message payload or a value computed by a substitution template.</p> <p>If omitted, the topic rule action assigns the timestamp, in milliseconds, at the time it processed the rule. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'TimestreamAction',
    description:
      'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
  },
)

export type TimestreamAction = Static<typeof TimestreamActionSchema>

export const UrlSchema = Type.String({ ref: 'Url', maxLength: 2000 })

export type Url = Static<typeof UrlSchema>

export const HeaderKeySchema = Type.String({ ref: 'HeaderKey', minLength: 1, maxLength: 256 })

export type HeaderKey = Static<typeof HeaderKeySchema>

export const HeaderValueSchema = Type.String({ ref: 'HeaderValue' })

export type HeaderValue = Static<typeof HeaderValueSchema>

export const HttpActionHeaderSchema = Type.Object(
  {
    key: Type.Intersect([HeaderKeySchema, Type.Any({ description: 'The HTTP header key.' })]),
    value: Type.Intersect([
      HeaderValueSchema,
      Type.Any({ description: 'The HTTP header value. Substitution templates are supported.' }),
    ]),
  },
  { ref: 'HttpActionHeader', description: 'The HTTP action header.' },
)

export type HttpActionHeader = Static<typeof HttpActionHeaderSchema>

export const HeaderListSchema = Type.Array(HttpActionHeaderSchema, {
  ref: 'HeaderList',
  minItems: 0,
  maxItems: 100,
})

export type HeaderList = Static<typeof HeaderListSchema>

export const SigningRegionSchema = Type.String({ ref: 'SigningRegion' })

export type SigningRegion = Static<typeof SigningRegionSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const SigV4AuthorizationSchema = Type.Object(
  {
    signingRegion: Type.Intersect([
      SigningRegionSchema,
      Type.Any({ description: 'The signing region.' }),
    ]),
    serviceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The service name to use while signing with Sig V4.' }),
    ]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the signing role.' }),
    ]),
  },
  {
    ref: 'SigV4Authorization',
    description:
      'For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 signing process</a>.',
  },
)

export type SigV4Authorization = Static<typeof SigV4AuthorizationSchema>

export const HttpAuthorizationSchema = Type.Object(
  {
    sigv4: Type.Optional(
      Type.Intersect([
        SigV4AuthorizationSchema,
        Type.Any({
          description:
            'Use Sig V4 authorization. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.',
        }),
      ]),
    ),
  },
  { ref: 'HttpAuthorization', description: 'The authorization method used to send messages.' },
)

export type HttpAuthorization = Static<typeof HttpAuthorizationSchema>

export const HttpActionSchema = Type.Object(
  {
    url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The endpoint URL. If substitution templates are used in the URL, you must also specify a <code>confirmationUrl</code>. If this is a new destination, a new <code>TopicRuleDestination</code> is created if possible.',
      }),
    ]),
    confirmationUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL to which IoT sends a confirmation message. The value of the confirmation URL must be a prefix of the endpoint URL. If you do not specify a confirmation URL IoT uses the endpoint URL as the confirmation URL. If you use substitution templates in the confirmationUrl, you must create and enable topic rule destinations that match each possible value of the substitution template before traffic is allowed to your endpoint URL.',
        }),
      ]),
    ),
    headers: Type.Optional(
      Type.Intersect([
        HeaderListSchema,
        Type.Any({ description: 'The HTTP headers to send with the message data.' }),
      ]),
    ),
    auth: Type.Optional(
      Type.Intersect([
        HttpAuthorizationSchema,
        Type.Any({
          description: 'The authentication method to use when sending data to an HTTPS endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'HttpAction', description: 'Send data to an HTTPS endpoint.' },
)

export type HttpAction = Static<typeof HttpActionSchema>

export const ClientPropertiesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'ClientProperties',
})

export type ClientProperties = Static<typeof ClientPropertiesSchema>

export const KafkaActionSchema = Type.Object(
  {
    destinationArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: "The ARN of Kafka action's VPC <code>TopicRuleDestination</code>." }),
    ]),
    topic: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Kafka topic for messages to be sent to the Kafka broker.' }),
    ]),
    key: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Kafka message key.' })]),
    ),
    partition: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The Kafka message partition.' })]),
    ),
    clientProperties: Type.Intersect([
      ClientPropertiesSchema,
      Type.Any({ description: 'Properties of the Apache Kafka producer client.' }),
    ]),
  },
  {
    ref: 'KafkaAction',
    description:
      'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
  },
)

export type KafkaAction = Static<typeof KafkaActionSchema>

export const OpenSearchActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The IAM role ARN that has access to OpenSearch.' }),
    ]),
    endpoint: Type.Intersect([
      ElasticsearchEndpointSchema,
      Type.Any({ description: 'The endpoint of your OpenSearch domain.' }),
    ]),
    index: Type.Intersect([
      ElasticsearchIndexSchema,
      Type.Any({ description: 'The OpenSearch index where you want to store your data.' }),
    ]),
    type: Type.Intersect([
      ElasticsearchTypeSchema,
      Type.Any({ description: 'The type of document you are storing.' }),
    ]),
    id: Type.Intersect([
      ElasticsearchIdSchema,
      Type.Any({ description: 'The unique identifier for the document you are storing.' }),
    ]),
  },
  {
    ref: 'OpenSearchAction',
    description: 'Describes an action that writes data to an Amazon OpenSearch Service domain.',
  },
)

export type OpenSearchAction = Static<typeof OpenSearchActionSchema>

export const LocationTimestampSchema = Type.Object(
  {
    value: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'An expression that returns a long epoch time value.' }),
    ]),
    unit: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The precision of the timestamp value that results from the expression described in <code>value</code>.</p> <p>Valid values: <code>SECONDS</code> | <code>MILLISECONDS</code> | <code>MICROSECONDS</code> | <code>NANOSECONDS</code>. The default is <code>MILLISECONDS</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LocationTimestamp',
    description:
      'Describes how to interpret an application-defined timestamp value from an MQTT message payload and the precision of that value.',
  },
)

export type LocationTimestamp = Static<typeof LocationTimestampSchema>

export const LocationActionSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The IAM role that grants permission to write to the Amazon Location resource.',
      }),
    ]),
    trackerName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the tracker resource in Amazon Location in which the location is updated.',
      }),
    ]),
    deviceId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID of the device providing the location data.' }),
    ]),
    timestamp: Type.Optional(
      Type.Intersect([
        LocationTimestampSchema,
        Type.Any({
          description:
            'The time that the location data was sampled. The default value is the time the MQTT message was processed.',
        }),
      ]),
    ),
    latitude: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A string that evaluates to a double value that represents the latitude of the device's location.",
      }),
    ]),
    longitude: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A string that evaluates to a double value that represents the longitude of the device's location.",
      }),
    ]),
  },
  {
    ref: 'LocationAction',
    description:
      'The Amazon Location rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
  },
)

export type LocationAction = Static<typeof LocationActionSchema>

export const ActionSchema = Type.Object(
  {
    dynamoDB: Type.Optional(
      Type.Intersect([
        DynamoDBActionSchema,
        Type.Any({ description: 'Write to a DynamoDB table.' }),
      ]),
    ),
    dynamoDBv2: Type.Optional(
      Type.Intersect([
        DynamoDBv2ActionSchema,
        Type.Any({
          description:
            'Write to a DynamoDB table. This is a new version of the DynamoDB action. It allows you to write each attribute in an MQTT message payload into a separate DynamoDB column.',
        }),
      ]),
    ),
    lambda: Type.Optional(
      Type.Intersect([LambdaActionSchema, Type.Any({ description: 'Invoke a Lambda function.' })]),
    ),
    sns: Type.Optional(
      Type.Intersect([
        SnsActionSchema,
        Type.Any({ description: 'Publish to an Amazon SNS topic.' }),
      ]),
    ),
    sqs: Type.Optional(
      Type.Intersect([
        SqsActionSchema,
        Type.Any({ description: 'Publish to an Amazon SQS queue.' }),
      ]),
    ),
    kinesis: Type.Optional(
      Type.Intersect([
        KinesisActionSchema,
        Type.Any({ description: 'Write data to an Amazon Kinesis stream.' }),
      ]),
    ),
    republish: Type.Optional(
      Type.Intersect([
        RepublishActionSchema,
        Type.Any({ description: 'Publish to another MQTT topic.' }),
      ]),
    ),
    s3: Type.Optional(
      Type.Intersect([S3ActionSchema, Type.Any({ description: 'Write to an Amazon S3 bucket.' })]),
    ),
    firehose: Type.Optional(
      Type.Intersect([
        FirehoseActionSchema,
        Type.Any({ description: 'Write to an Amazon Kinesis Firehose stream.' }),
      ]),
    ),
    cloudwatchMetric: Type.Optional(
      Type.Intersect([
        CloudwatchMetricActionSchema,
        Type.Any({ description: 'Capture a CloudWatch metric.' }),
      ]),
    ),
    cloudwatchAlarm: Type.Optional(
      Type.Intersect([
        CloudwatchAlarmActionSchema,
        Type.Any({ description: 'Change the state of a CloudWatch alarm.' }),
      ]),
    ),
    cloudwatchLogs: Type.Optional(
      Type.Intersect([
        CloudwatchLogsActionSchema,
        Type.Any({ description: 'Send data to CloudWatch Logs.' }),
      ]),
    ),
    elasticsearch: Type.Optional(
      Type.Intersect([
        ElasticsearchActionSchema,
        Type.Any({
          description:
            '<p>Write data to an Amazon OpenSearch Service domain.</p> <note> <p>The <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p> </note>',
        }),
      ]),
    ),
    salesforce: Type.Optional(
      Type.Intersect([
        SalesforceActionSchema,
        Type.Any({ description: 'Send a message to a Salesforce IoT Cloud Input Stream.' }),
      ]),
    ),
    iotAnalytics: Type.Optional(
      Type.Intersect([
        IotAnalyticsActionSchema,
        Type.Any({ description: 'Sends message data to an IoT Analytics channel.' }),
      ]),
    ),
    iotEvents: Type.Optional(
      Type.Intersect([
        IotEventsActionSchema,
        Type.Any({ description: 'Sends an input to an IoT Events detector.' }),
      ]),
    ),
    iotSiteWise: Type.Optional(
      Type.Intersect([
        IotSiteWiseActionSchema,
        Type.Any({
          description:
            'Sends data from the MQTT message that triggered the rule to IoT SiteWise asset properties.',
        }),
      ]),
    ),
    stepFunctions: Type.Optional(
      Type.Intersect([
        StepFunctionsActionSchema,
        Type.Any({ description: 'Starts execution of a Step Functions state machine.' }),
      ]),
    ),
    timestream: Type.Optional(
      Type.Intersect([
        TimestreamActionSchema,
        Type.Any({
          description:
            'The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon Timestream table. For more information, see the <a href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a> topic rule action documentation.',
        }),
      ]),
    ),
    http: Type.Optional(
      Type.Intersect([
        HttpActionSchema,
        Type.Any({ description: 'Send data to an HTTPS endpoint.' }),
      ]),
    ),
    kafka: Type.Optional(
      Type.Intersect([
        KafkaActionSchema,
        Type.Any({
          description:
            'Send messages to an Amazon Managed Streaming for Apache Kafka (Amazon MSK) or self-managed Apache Kafka cluster.',
        }),
      ]),
    ),
    openSearch: Type.Optional(
      Type.Intersect([
        OpenSearchActionSchema,
        Type.Any({ description: 'Write data to an Amazon OpenSearch Service domain.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationActionSchema,
        Type.Any({
          description:
            'The Amazon Location Service rule action sends device location updates from an MQTT message to an Amazon Location tracker resource.',
        }),
      ]),
    ),
  },
  { ref: 'Action', description: 'Describes the actions associated with a rule.' },
)

export type Action = Static<typeof ActionSchema>

export const ActionListSchema = Type.Array(ActionSchema, {
  ref: 'ActionList',
  minItems: 0,
  maxItems: 10,
})

export type ActionList = Static<typeof ActionListSchema>

export const IsDisabledSchema = Type.Boolean({ ref: 'IsDisabled' })

export type IsDisabled = Static<typeof IsDisabledSchema>

export const AwsIotSqlVersionSchema = Type.String({ ref: 'AwsIotSqlVersion' })

export type AwsIotSqlVersion = Static<typeof AwsIotSqlVersionSchema>

export const SqlParseExceptionSchema = Type.Any({ ref: 'SqlParseException' })

export type SqlParseException = Static<typeof SqlParseExceptionSchema>

export const TopicRuleDestinationStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('DISABLED'),
    Type.Literal('ERROR'),
    Type.Literal('DELETING'),
  ],
  { ref: 'TopicRuleDestinationStatus' },
)

export type TopicRuleDestinationStatus = Static<typeof TopicRuleDestinationStatusSchema>

export const CreatedAtDateSchema = Type.String({ ref: 'CreatedAtDate', format: 'date-time' })

export type CreatedAtDate = Static<typeof CreatedAtDateSchema>

export const LastUpdatedAtDateSchema = Type.String({
  ref: 'LastUpdatedAtDate',
  format: 'date-time',
})

export type LastUpdatedAtDate = Static<typeof LastUpdatedAtDateSchema>

export const HttpUrlDestinationPropertiesSchema = Type.Object(
  {
    confirmationUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The URL used to confirm the HTTP topic rule destination URL.' }),
      ]),
    ),
  },
  { ref: 'HttpUrlDestinationProperties', description: 'HTTP URL destination properties.' },
)

export type HttpUrlDestinationProperties = Static<typeof HttpUrlDestinationPropertiesSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdListSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIdList' })

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupListSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupList',
})

export type SecurityGroupList = Static<typeof SecurityGroupListSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const VpcDestinationPropertiesSchema = Type.Object(
  {
    subnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({ description: 'The subnet IDs of the VPC destination.' }),
      ]),
    ),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupListSchema,
        Type.Any({ description: 'The security groups of the VPC destination.' }),
      ]),
    ),
    vpcId: Type.Optional(
      Type.Intersect([VpcIdSchema, Type.Any({ description: 'The ID of the VPC.' })]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({
          description:
            'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcDestinationProperties',
    description: 'The properties of a virtual private cloud (VPC) destination.',
  },
)

export type VpcDestinationProperties = Static<typeof VpcDestinationPropertiesSchema>

export const TopicRuleDestinationSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AwsArnSchema, Type.Any({ description: 'The topic rule destination URL.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TopicRuleDestinationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtDateSchema,
        Type.Any({ description: 'The date and time when the topic rule destination was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtDateSchema,
        Type.Any({
          description: 'The date and time when the topic rule destination was last updated.',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Additional details or reason why the topic rule destination is in the current status.',
        }),
      ]),
    ),
    httpUrlProperties: Type.Optional(
      Type.Intersect([
        HttpUrlDestinationPropertiesSchema,
        Type.Any({ description: 'Properties of the HTTP URL.' }),
      ]),
    ),
    vpcProperties: Type.Optional(
      Type.Intersect([
        VpcDestinationPropertiesSchema,
        Type.Any({ description: 'Properties of the virtual private cloud (VPC) connection.' }),
      ]),
    ),
  },
  { ref: 'TopicRuleDestination', description: 'A topic rule destination.' },
)

export type TopicRuleDestination = Static<typeof TopicRuleDestinationSchema>

export const CreateTopicRuleDestinationResponseSchema = Type.Object(
  {
    topicRuleDestination: Type.Optional(
      Type.Intersect([
        TopicRuleDestinationSchema,
        Type.Any({ description: 'The topic rule destination.' }),
      ]),
    ),
  },
  { ref: 'CreateTopicRuleDestinationResponse' },
)

export type CreateTopicRuleDestinationResponse = Static<
  typeof CreateTopicRuleDestinationResponseSchema
>

export const HttpUrlDestinationConfigurationSchema = Type.Object(
  {
    confirmationUrl: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL IoT uses to confirm ownership of or access to the topic rule destination URL.',
      }),
    ]),
  },
  {
    ref: 'HttpUrlDestinationConfiguration',
    description: "HTTP URL destination configuration used by the topic rule's HTTP action.",
  },
)

export type HttpUrlDestinationConfiguration = Static<typeof HttpUrlDestinationConfigurationSchema>

export const VpcDestinationConfigurationSchema = Type.Object(
  {
    subnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({ description: 'The subnet IDs of the VPC destination.' }),
    ]),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupListSchema,
        Type.Any({ description: 'The security groups of the VPC destination.' }),
      ]),
    ),
    vpcId: Type.Intersect([VpcIdSchema, Type.Any({ description: 'The ID of the VPC.' })]),
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({
        description:
          'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
      }),
    ]),
  },
  {
    ref: 'VpcDestinationConfiguration',
    description: 'The configuration information for a virtual private cloud (VPC) destination.',
  },
)

export type VpcDestinationConfiguration = Static<typeof VpcDestinationConfigurationSchema>

export const DeleteAccountAuditConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAccountAuditConfigurationResponse' },
)

export type DeleteAccountAuditConfigurationResponse = Static<
  typeof DeleteAccountAuditConfigurationResponseSchema
>

export const DeleteAuditSuppressionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAuditSuppressionResponse' },
)

export type DeleteAuditSuppressionResponse = Static<typeof DeleteAuditSuppressionResponseSchema>

export const DeleteAuthorizerResponseSchema = Type.Object({}, { ref: 'DeleteAuthorizerResponse' })

export type DeleteAuthorizerResponse = Static<typeof DeleteAuthorizerResponseSchema>

export const DeleteConflictExceptionSchema = Type.Any({ ref: 'DeleteConflictException' })

export type DeleteConflictException = Static<typeof DeleteConflictExceptionSchema>

export const DeleteBillingGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteBillingGroupResponse' },
)

export type DeleteBillingGroupResponse = Static<typeof DeleteBillingGroupResponseSchema>

export const DeleteCACertificateResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteCACertificateResponse',
    description: 'The output for the DeleteCACertificate operation.',
  },
)

export type DeleteCACertificateResponse = Static<typeof DeleteCACertificateResponseSchema>

export const CertificateStateExceptionSchema = Type.Any({ ref: 'CertificateStateException' })

export type CertificateStateException = Static<typeof CertificateStateExceptionSchema>

export const DeleteCustomMetricResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCustomMetricResponse' },
)

export type DeleteCustomMetricResponse = Static<typeof DeleteCustomMetricResponseSchema>

export const DeleteDimensionResponseSchema = Type.Object({}, { ref: 'DeleteDimensionResponse' })

export type DeleteDimensionResponse = Static<typeof DeleteDimensionResponseSchema>

export const DeleteDomainConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDomainConfigurationResponse' },
)

export type DeleteDomainConfigurationResponse = Static<
  typeof DeleteDomainConfigurationResponseSchema
>

export const DeleteDynamicThingGroupResponseSchema = Type.Object(
  {},
  { ref: 'DeleteDynamicThingGroupResponse' },
)

export type DeleteDynamicThingGroupResponse = Static<typeof DeleteDynamicThingGroupResponseSchema>

export const DeleteMitigationActionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteMitigationActionResponse' },
)

export type DeleteMitigationActionResponse = Static<typeof DeleteMitigationActionResponseSchema>

export const DeleteOTAUpdateResponseSchema = Type.Object({}, { ref: 'DeleteOTAUpdateResponse' })

export type DeleteOTAUpdateResponse = Static<typeof DeleteOTAUpdateResponseSchema>

export const DeleteProvisioningTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteProvisioningTemplateResponse' },
)

export type DeleteProvisioningTemplateResponse = Static<
  typeof DeleteProvisioningTemplateResponseSchema
>

export const DeleteProvisioningTemplateVersionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteProvisioningTemplateVersionResponse' },
)

export type DeleteProvisioningTemplateVersionResponse = Static<
  typeof DeleteProvisioningTemplateVersionResponseSchema
>

export const DeleteRegistrationCodeResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteRegistrationCodeResponse',
    description: 'The output for the DeleteRegistrationCode operation.',
  },
)

export type DeleteRegistrationCodeResponse = Static<typeof DeleteRegistrationCodeResponseSchema>

export const DeleteRoleAliasResponseSchema = Type.Object({}, { ref: 'DeleteRoleAliasResponse' })

export type DeleteRoleAliasResponse = Static<typeof DeleteRoleAliasResponseSchema>

export const DeleteScheduledAuditResponseSchema = Type.Object(
  {},
  { ref: 'DeleteScheduledAuditResponse' },
)

export type DeleteScheduledAuditResponse = Static<typeof DeleteScheduledAuditResponseSchema>

export const DeleteSecurityProfileResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSecurityProfileResponse' },
)

export type DeleteSecurityProfileResponse = Static<typeof DeleteSecurityProfileResponseSchema>

export const DeleteStreamResponseSchema = Type.Object({}, { ref: 'DeleteStreamResponse' })

export type DeleteStreamResponse = Static<typeof DeleteStreamResponseSchema>

export const DeleteThingResponseSchema = Type.Object(
  {},
  { ref: 'DeleteThingResponse', description: 'The output of the DeleteThing operation.' },
)

export type DeleteThingResponse = Static<typeof DeleteThingResponseSchema>

export const DeleteThingGroupResponseSchema = Type.Object({}, { ref: 'DeleteThingGroupResponse' })

export type DeleteThingGroupResponse = Static<typeof DeleteThingGroupResponseSchema>

export const DeleteThingTypeResponseSchema = Type.Object(
  {},
  { ref: 'DeleteThingTypeResponse', description: 'The output for the DeleteThingType operation.' },
)

export type DeleteThingTypeResponse = Static<typeof DeleteThingTypeResponseSchema>

export const DeleteTopicRuleDestinationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTopicRuleDestinationResponse' },
)

export type DeleteTopicRuleDestinationResponse = Static<
  typeof DeleteTopicRuleDestinationResponseSchema
>

export const DeprecateThingTypeResponseSchema = Type.Object(
  {},
  {
    ref: 'DeprecateThingTypeResponse',
    description: 'The output for the DeprecateThingType operation.',
  },
)

export type DeprecateThingTypeResponse = Static<typeof DeprecateThingTypeResponseSchema>

export const EnabledSchema = Type.Boolean({ ref: 'Enabled' })

export type Enabled = Static<typeof EnabledSchema>

export const AuditNotificationTargetSchema = Type.Object(
  {
    targetArn: Type.Optional(
      Type.Intersect([
        TargetArnSchema,
        Type.Any({
          description: 'The ARN of the target (SNS topic) to which audit notifications are sent.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role that grants permission to send notifications to the target.',
        }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True if notifications to the target are enabled.' }),
      ]),
    ),
  },
  {
    ref: 'AuditNotificationTarget',
    description: 'Information about the targets to which audit notifications are sent.',
  },
)

export type AuditNotificationTarget = Static<typeof AuditNotificationTargetSchema>

export const AuditNotificationTargetConfigurationsSchema = Type.Record(
  Type.String(),
  AuditNotificationTargetSchema,
  { ref: 'AuditNotificationTargetConfigurations' },
)

export type AuditNotificationTargetConfigurations = Static<
  typeof AuditNotificationTargetConfigurationsSchema
>

export const AuditCheckConfigurationSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True if this audit check is enabled for this account.' }),
      ]),
    ),
  },
  {
    ref: 'AuditCheckConfiguration',
    description: 'Which audit checks are enabled and disabled for this account.',
  },
)

export type AuditCheckConfiguration = Static<typeof AuditCheckConfigurationSchema>

export const AuditCheckConfigurationsSchema = Type.Record(
  Type.String(),
  AuditCheckConfigurationSchema,
  { ref: 'AuditCheckConfigurations' },
)

export type AuditCheckConfigurations = Static<typeof AuditCheckConfigurationsSchema>

export const DescribeAccountAuditConfigurationResponseSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required.</p>',
        }),
      ]),
    ),
    auditNotificationTargetConfigurations: Type.Optional(
      Type.Intersect([
        AuditNotificationTargetConfigurationsSchema,
        Type.Any({
          description:
            'Information about the targets to which audit notifications are sent for this account.',
        }),
      ]),
    ),
    auditCheckConfigurations: Type.Optional(
      Type.Intersect([
        AuditCheckConfigurationsSchema,
        Type.Any({ description: 'Which audit checks are enabled and disabled for this account.' }),
      ]),
    ),
  },
  { ref: 'DescribeAccountAuditConfigurationResponse' },
)

export type DescribeAccountAuditConfigurationResponse = Static<
  typeof DescribeAccountAuditConfigurationResponseSchema
>

export const FindingIdSchema = Type.String({
  ref: 'FindingId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type FindingId = Static<typeof FindingIdSchema>

export const AuditTaskIdSchema = Type.String({
  ref: 'AuditTaskId',
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 40,
})

export type AuditTaskId = Static<typeof AuditTaskIdSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AuditFindingSeveritySchema = Type.Union(
  [Type.Literal('CRITICAL'), Type.Literal('HIGH'), Type.Literal('MEDIUM'), Type.Literal('LOW')],
  { ref: 'AuditFindingSeverity' },
)

export type AuditFindingSeverity = Static<typeof AuditFindingSeveritySchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('DEVICE_CERTIFICATE'),
    Type.Literal('CA_CERTIFICATE'),
    Type.Literal('IOT_POLICY'),
    Type.Literal('COGNITO_IDENTITY_POOL'),
    Type.Literal('CLIENT_ID'),
    Type.Literal('ACCOUNT_SETTINGS'),
    Type.Literal('ROLE_ALIAS'),
    Type.Literal('IAM_ROLE'),
    Type.Literal('ISSUER_CERTIFICATE'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ResourceIdentifierSchema = Type.Object(
  {
    deviceCertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The ID of the certificate attached to the resource.' }),
      ]),
    ),
    caCertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description: 'The ID of the CA certificate used to authorize the certificate.',
        }),
      ]),
    ),
    cognitoIdentityPoolId: Type.Optional(
      Type.Intersect([
        CognitoIdentityPoolIdSchema,
        Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
      ]),
    ),
    clientId: Type.Optional(
      Type.Intersect([ClientIdSchema, Type.Any({ description: 'The client ID.' })]),
    ),
    policyVersionIdentifier: Type.Optional(
      Type.Intersect([
        PolicyVersionIdentifierSchema,
        Type.Any({ description: 'The version of the policy associated with the resource.' }),
      ]),
    ),
    account: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The account with which the resource is associated.' }),
      ]),
    ),
    iamRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM role that has overly permissive actions.' }),
      ]),
    ),
    roleAliasArn: Type.Optional(
      Type.Intersect([
        RoleAliasArnSchema,
        Type.Any({ description: 'The ARN of the role alias that has overly permissive actions.' }),
      ]),
    ),
    issuerCertificateIdentifier: Type.Optional(
      Type.Intersect([
        IssuerCertificateIdentifierSchema,
        Type.Any({ description: 'The issuer certificate identifier.' }),
      ]),
    ),
    deviceCertificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the identified device certificate.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceIdentifier',
    description: 'Information that identifies the noncompliant resource.',
  },
)

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const StringMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'StringMap' })

export type StringMap = Static<typeof StringMapSchema>

export const NonCompliantResourceSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the noncompliant resource.' }),
      ]),
    ),
    resourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({ description: 'Information that identifies the noncompliant resource.' }),
      ]),
    ),
    additionalInfo: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'Other information about the noncompliant resource.' }),
      ]),
    ),
  },
  {
    ref: 'NonCompliantResource',
    description: 'Information about the resource that was noncompliant with the audit check.',
  },
)

export type NonCompliantResource = Static<typeof NonCompliantResourceSchema>

export const RelatedResourceSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'The type of resource.' })]),
    ),
    resourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({ description: 'Information that identifies the resource.' }),
      ]),
    ),
    additionalInfo: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({ description: 'Other information about the resource.' }),
      ]),
    ),
  },
  { ref: 'RelatedResource', description: 'Information about a related resource.' },
)

export type RelatedResource = Static<typeof RelatedResourceSchema>

export const RelatedResourcesSchema = Type.Array(RelatedResourceSchema, { ref: 'RelatedResources' })

export type RelatedResources = Static<typeof RelatedResourcesSchema>

export const ReasonForNonComplianceSchema = Type.String({ ref: 'ReasonForNonCompliance' })

export type ReasonForNonCompliance = Static<typeof ReasonForNonComplianceSchema>

export const ReasonForNonComplianceCodeSchema = Type.String({ ref: 'ReasonForNonComplianceCode' })

export type ReasonForNonComplianceCode = Static<typeof ReasonForNonComplianceCodeSchema>

export const IsSuppressedSchema = Type.Boolean({ ref: 'IsSuppressed' })

export type IsSuppressed = Static<typeof IsSuppressedSchema>

export const AuditFindingSchema = Type.Object(
  {
    findingId: Type.Optional(
      Type.Intersect([
        FindingIdSchema,
        Type.Any({
          description:
            'A unique identifier for this set of audit findings. This identifier is used to apply mitigation tasks to one or more sets of findings.',
        }),
      ]),
    ),
    taskId: Type.Optional(
      Type.Intersect([
        AuditTaskIdSchema,
        Type.Any({ description: 'The ID of the audit that generated this result (finding).' }),
      ]),
    ),
    checkName: Type.Optional(
      Type.Intersect([
        AuditCheckNameSchema,
        Type.Any({ description: 'The audit check that generated this result.' }),
      ]),
    ),
    taskStartTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The time the audit started.' })]),
    ),
    findingTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the result (finding) was discovered.' }),
      ]),
    ),
    severity: Type.Optional(
      Type.Intersect([
        AuditFindingSeveritySchema,
        Type.Any({ description: 'The severity of the result (finding).' }),
      ]),
    ),
    nonCompliantResource: Type.Optional(
      Type.Intersect([
        NonCompliantResourceSchema,
        Type.Any({
          description: 'The resource that was found to be noncompliant with the audit check.',
        }),
      ]),
    ),
    relatedResources: Type.Optional(
      Type.Intersect([
        RelatedResourcesSchema,
        Type.Any({ description: 'The list of related resources.' }),
      ]),
    ),
    reasonForNonCompliance: Type.Optional(
      Type.Intersect([
        ReasonForNonComplianceSchema,
        Type.Any({ description: 'The reason the resource was noncompliant.' }),
      ]),
    ),
    reasonForNonComplianceCode: Type.Optional(
      Type.Intersect([
        ReasonForNonComplianceCodeSchema,
        Type.Any({
          description: 'A code that indicates the reason that the resource was noncompliant.',
        }),
      ]),
    ),
    isSuppressed: Type.Optional(
      Type.Intersect([
        IsSuppressedSchema,
        Type.Any({
          description:
            ' Indicates whether the audit finding was suppressed or not during reporting. ',
        }),
      ]),
    ),
  },
  { ref: 'AuditFinding', description: 'The findings (results) of the audit.' },
)

export type AuditFinding = Static<typeof AuditFindingSchema>

export const DescribeAuditFindingResponseSchema = Type.Object(
  { finding: Type.Optional(AuditFindingSchema) },
  { ref: 'DescribeAuditFindingResponse' },
)

export type DescribeAuditFindingResponse = Static<typeof DescribeAuditFindingResponseSchema>

export const AuditMitigationActionsTaskStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'AuditMitigationActionsTaskStatus' },
)

export type AuditMitigationActionsTaskStatus = Static<typeof AuditMitigationActionsTaskStatusSchema>

export const TotalFindingsCountSchema = Type.Integer({ ref: 'TotalFindingsCount' })

export type TotalFindingsCount = Static<typeof TotalFindingsCountSchema>

export const FailedFindingsCountSchema = Type.Integer({ ref: 'FailedFindingsCount' })

export type FailedFindingsCount = Static<typeof FailedFindingsCountSchema>

export const SucceededFindingsCountSchema = Type.Integer({ ref: 'SucceededFindingsCount' })

export type SucceededFindingsCount = Static<typeof SucceededFindingsCountSchema>

export const SkippedFindingsCountSchema = Type.Integer({ ref: 'SkippedFindingsCount' })

export type SkippedFindingsCount = Static<typeof SkippedFindingsCountSchema>

export const CanceledFindingsCountSchema = Type.Integer({ ref: 'CanceledFindingsCount' })

export type CanceledFindingsCount = Static<typeof CanceledFindingsCountSchema>

export const TaskStatisticsForAuditCheckSchema = Type.Object(
  {
    totalFindingsCount: Type.Optional(
      Type.Intersect([
        TotalFindingsCountSchema,
        Type.Any({ description: 'The total number of findings to which a task is being applied.' }),
      ]),
    ),
    failedFindingsCount: Type.Optional(
      Type.Intersect([
        FailedFindingsCountSchema,
        Type.Any({
          description:
            'The number of findings for which at least one of the actions failed when applied.',
        }),
      ]),
    ),
    succeededFindingsCount: Type.Optional(
      Type.Intersect([
        SucceededFindingsCountSchema,
        Type.Any({
          description:
            'The number of findings for which all mitigation actions succeeded when applied.',
        }),
      ]),
    ),
    skippedFindingsCount: Type.Optional(
      Type.Intersect([
        SkippedFindingsCountSchema,
        Type.Any({
          description:
            'The number of findings skipped because of filter conditions provided in the parameters to the command.',
        }),
      ]),
    ),
    canceledFindingsCount: Type.Optional(
      Type.Intersect([
        CanceledFindingsCountSchema,
        Type.Any({
          description:
            'The number of findings to which the mitigation action task was canceled when applied.',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskStatisticsForAuditCheck',
    description:
      'Provides summary counts of how many tasks for findings are in a particular state. This information is included in the response from DescribeAuditMitigationActionsTask.',
  },
)

export type TaskStatisticsForAuditCheck = Static<typeof TaskStatisticsForAuditCheckSchema>

export const AuditMitigationActionsTaskStatisticsSchema = Type.Record(
  Type.String(),
  TaskStatisticsForAuditCheckSchema,
  { ref: 'AuditMitigationActionsTaskStatistics' },
)

export type AuditMitigationActionsTaskStatistics = Static<
  typeof AuditMitigationActionsTaskStatisticsSchema
>

export const FindingIdsSchema = Type.Array(FindingIdSchema, {
  ref: 'FindingIds',
  minItems: 1,
  maxItems: 25,
})

export type FindingIds = Static<typeof FindingIdsSchema>

export const ReasonForNonComplianceCodesSchema = Type.Array(ReasonForNonComplianceCodeSchema, {
  ref: 'ReasonForNonComplianceCodes',
  minItems: 1,
  maxItems: 25,
})

export type ReasonForNonComplianceCodes = Static<typeof ReasonForNonComplianceCodesSchema>

export const AuditCheckToReasonCodeFilterSchema = Type.Record(
  Type.String(),
  ReasonForNonComplianceCodesSchema,
  { ref: 'AuditCheckToReasonCodeFilter' },
)

export type AuditCheckToReasonCodeFilter = Static<typeof AuditCheckToReasonCodeFilterSchema>

export const AuditMitigationActionsTaskTargetSchema = Type.Object(
  {
    auditTaskId: Type.Optional(
      Type.Intersect([
        AuditTaskIdSchema,
        Type.Any({
          description:
            'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
        }),
      ]),
    ),
    findingIds: Type.Optional(
      Type.Intersect([
        FindingIdsSchema,
        Type.Any({
          description:
            'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
        }),
      ]),
    ),
    auditCheckToReasonCodeFilter: Type.Optional(
      Type.Intersect([
        AuditCheckToReasonCodeFilterSchema,
        Type.Any({
          description:
            'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
        }),
      ]),
    ),
  },
  {
    ref: 'AuditMitigationActionsTaskTarget',
    description:
      'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
  },
)

export type AuditMitigationActionsTaskTarget = Static<typeof AuditMitigationActionsTaskTargetSchema>

export const MitigationActionNameSchema = Type.String({
  ref: 'MitigationActionName',
  pattern: '[a-zA-Z0-9_-]+',
  maxLength: 128,
})

export type MitigationActionName = Static<typeof MitigationActionNameSchema>

export const MitigationActionNameListSchema = Type.Array(MitigationActionNameSchema, {
  ref: 'MitigationActionNameList',
  minItems: 1,
  maxItems: 5,
})

export type MitigationActionNameList = Static<typeof MitigationActionNameListSchema>

export const AuditCheckToActionsMappingSchema = Type.Record(
  Type.String(),
  MitigationActionNameListSchema,
  { ref: 'AuditCheckToActionsMapping' },
)

export type AuditCheckToActionsMapping = Static<typeof AuditCheckToActionsMappingSchema>

export const MitigationActionParamsSchema = Type.Object(
  {
    updateDeviceCertificateParams: Type.Optional(
      Type.Intersect([
        UpdateDeviceCertificateParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
        }),
      ]),
    ),
    updateCACertificateParams: Type.Optional(
      Type.Intersect([
        UpdateCACertificateParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
        }),
      ]),
    ),
    addThingsToThingGroupParams: Type.Optional(
      Type.Intersect([
        AddThingsToThingGroupParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
        }),
      ]),
    ),
    replaceDefaultPolicyVersionParams: Type.Optional(
      Type.Intersect([
        ReplaceDefaultPolicyVersionParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
        }),
      ]),
    ),
    enableIoTLoggingParams: Type.Optional(
      Type.Intersect([
        EnableIoTLoggingParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
        }),
      ]),
    ),
    publishFindingToSnsParams: Type.Optional(
      Type.Intersect([
        PublishFindingToSnsParamsSchema,
        Type.Any({
          description:
            'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
        }),
      ]),
    ),
  },
  {
    ref: 'MitigationActionParams',
    description:
      'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
  },
)

export type MitigationActionParams = Static<typeof MitigationActionParamsSchema>

export const MitigationActionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        MitigationActionNameSchema,
        Type.Any({ description: 'A user-friendly name for the mitigation action.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        MitigationActionIdSchema,
        Type.Any({ description: 'A unique identifier for the mitigation action.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The IAM role ARN used to apply this mitigation action.' }),
      ]),
    ),
    actionParams: Type.Optional(
      Type.Intersect([
        MitigationActionParamsSchema,
        Type.Any({
          description:
            'The set of parameters for this mitigation action. The parameters vary, depending on the kind of action you apply.',
        }),
      ]),
    ),
  },
  {
    ref: 'MitigationAction',
    description: 'Describes which changes should be applied as part of a mitigation action.',
  },
)

export type MitigationAction = Static<typeof MitigationActionSchema>

export const MitigationActionListSchema = Type.Array(MitigationActionSchema, {
  ref: 'MitigationActionList',
})

export type MitigationActionList = Static<typeof MitigationActionListSchema>

export const DescribeAuditMitigationActionsTaskResponseSchema = Type.Object(
  {
    taskStatus: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsTaskStatusSchema,
        Type.Any({ description: 'The current status of the task.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the task was started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the task was completed or canceled.' }),
      ]),
    ),
    taskStatistics: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsTaskStatisticsSchema,
        Type.Any({
          description:
            'Aggregate counts of the results when the mitigation tasks were applied to the findings for this audit mitigation actions task.',
        }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsTaskTargetSchema,
        Type.Any({
          description:
            'Identifies the findings to which the mitigation actions are applied. This can be by audit checks, by audit task, or a set of findings.',
        }),
      ]),
    ),
    auditCheckToActionsMapping: Type.Optional(
      Type.Intersect([
        AuditCheckToActionsMappingSchema,
        Type.Any({
          description:
            'Specifies the mitigation actions that should be applied to specific audit checks.',
        }),
      ]),
    ),
    actionsDefinition: Type.Optional(
      Type.Intersect([
        MitigationActionListSchema,
        Type.Any({
          description:
            'Specifies the mitigation actions and their parameters that are applied as part of this task.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAuditMitigationActionsTaskResponse' },
)

export type DescribeAuditMitigationActionsTaskResponse = Static<
  typeof DescribeAuditMitigationActionsTaskResponseSchema
>

export const SuppressIndefinitelySchema = Type.Boolean({ ref: 'SuppressIndefinitely' })

export type SuppressIndefinitely = Static<typeof SuppressIndefinitelySchema>

export const AuditDescriptionSchema = Type.String({
  ref: 'AuditDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1000,
})

export type AuditDescription = Static<typeof AuditDescriptionSchema>

export const DescribeAuditSuppressionResponseSchema = Type.Object(
  {
    checkName: Type.Optional(AuditCheckNameSchema),
    resourceIdentifier: Type.Optional(ResourceIdentifierSchema),
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The epoch timestamp in seconds at which this suppression expires. ',
        }),
      ]),
    ),
    suppressIndefinitely: Type.Optional(
      Type.Intersect([
        SuppressIndefinitelySchema,
        Type.Any({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AuditDescriptionSchema,
        Type.Any({ description: ' The description of the audit suppression. ' }),
      ]),
    ),
  },
  { ref: 'DescribeAuditSuppressionResponse' },
)

export type DescribeAuditSuppressionResponse = Static<typeof DescribeAuditSuppressionResponseSchema>

export const AuditTaskStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'AuditTaskStatus' },
)

export type AuditTaskStatus = Static<typeof AuditTaskStatusSchema>

export const AuditTaskTypeSchema = Type.Union(
  [Type.Literal('ON_DEMAND_AUDIT_TASK'), Type.Literal('SCHEDULED_AUDIT_TASK')],
  { ref: 'AuditTaskType' },
)

export type AuditTaskType = Static<typeof AuditTaskTypeSchema>

export const TotalChecksCountSchema = Type.Integer({ ref: 'TotalChecksCount' })

export type TotalChecksCount = Static<typeof TotalChecksCountSchema>

export const InProgressChecksCountSchema = Type.Integer({ ref: 'InProgressChecksCount' })

export type InProgressChecksCount = Static<typeof InProgressChecksCountSchema>

export const WaitingForDataCollectionChecksCountSchema = Type.Integer({
  ref: 'WaitingForDataCollectionChecksCount',
})

export type WaitingForDataCollectionChecksCount = Static<
  typeof WaitingForDataCollectionChecksCountSchema
>

export const CompliantChecksCountSchema = Type.Integer({ ref: 'CompliantChecksCount' })

export type CompliantChecksCount = Static<typeof CompliantChecksCountSchema>

export const NonCompliantChecksCountSchema = Type.Integer({ ref: 'NonCompliantChecksCount' })

export type NonCompliantChecksCount = Static<typeof NonCompliantChecksCountSchema>

export const FailedChecksCountSchema = Type.Integer({ ref: 'FailedChecksCount' })

export type FailedChecksCount = Static<typeof FailedChecksCountSchema>

export const CanceledChecksCountSchema = Type.Integer({ ref: 'CanceledChecksCount' })

export type CanceledChecksCount = Static<typeof CanceledChecksCountSchema>

export const TaskStatisticsSchema = Type.Object(
  {
    totalChecks: Type.Optional(
      Type.Intersect([
        TotalChecksCountSchema,
        Type.Any({ description: 'The number of checks in this audit.' }),
      ]),
    ),
    inProgressChecks: Type.Optional(
      Type.Intersect([
        InProgressChecksCountSchema,
        Type.Any({ description: 'The number of checks in progress.' }),
      ]),
    ),
    waitingForDataCollectionChecks: Type.Optional(
      Type.Intersect([
        WaitingForDataCollectionChecksCountSchema,
        Type.Any({ description: 'The number of checks waiting for data collection.' }),
      ]),
    ),
    compliantChecks: Type.Optional(
      Type.Intersect([
        CompliantChecksCountSchema,
        Type.Any({ description: 'The number of checks that found compliant resources.' }),
      ]),
    ),
    nonCompliantChecks: Type.Optional(
      Type.Intersect([
        NonCompliantChecksCountSchema,
        Type.Any({ description: 'The number of checks that found noncompliant resources.' }),
      ]),
    ),
    failedChecks: Type.Optional(
      Type.Intersect([FailedChecksCountSchema, Type.Any({ description: 'The number of checks.' })]),
    ),
    canceledChecks: Type.Optional(
      Type.Intersect([
        CanceledChecksCountSchema,
        Type.Any({
          description: 'The number of checks that did not run because the audit was canceled.',
        }),
      ]),
    ),
  },
  { ref: 'TaskStatistics', description: 'Statistics for the checks performed during the audit.' },
)

export type TaskStatistics = Static<typeof TaskStatisticsSchema>

export const ScheduledAuditNameSchema = Type.String({
  ref: 'ScheduledAuditName',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ScheduledAuditName = Static<typeof ScheduledAuditNameSchema>

export const AuditCheckRunStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('WAITING_FOR_DATA_COLLECTION'),
    Type.Literal('CANCELED'),
    Type.Literal('COMPLETED_COMPLIANT'),
    Type.Literal('COMPLETED_NON_COMPLIANT'),
    Type.Literal('FAILED'),
  ],
  { ref: 'AuditCheckRunStatus' },
)

export type AuditCheckRunStatus = Static<typeof AuditCheckRunStatusSchema>

export const CheckCompliantSchema = Type.Boolean({ ref: 'CheckCompliant' })

export type CheckCompliant = Static<typeof CheckCompliantSchema>

export const TotalResourcesCountSchema = Type.Integer({ ref: 'TotalResourcesCount' })

export type TotalResourcesCount = Static<typeof TotalResourcesCountSchema>

export const NonCompliantResourcesCountSchema = Type.Integer({ ref: 'NonCompliantResourcesCount' })

export type NonCompliantResourcesCount = Static<typeof NonCompliantResourcesCountSchema>

export const SuppressedNonCompliantResourcesCountSchema = Type.Integer({
  ref: 'SuppressedNonCompliantResourcesCount',
})

export type SuppressedNonCompliantResourcesCount = Static<
  typeof SuppressedNonCompliantResourcesCountSchema
>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage', maxLength: 2048 })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const AuditCheckDetailsSchema = Type.Object(
  {
    checkRunStatus: Type.Optional(
      Type.Intersect([
        AuditCheckRunStatusSchema,
        Type.Any({
          description:
            'The completion status of this check. One of "IN_PROGRESS", "WAITING_FOR_DATA_COLLECTION", "CANCELED", "COMPLETED_COMPLIANT", "COMPLETED_NON_COMPLIANT", or "FAILED".',
        }),
      ]),
    ),
    checkCompliant: Type.Optional(
      Type.Intersect([
        CheckCompliantSchema,
        Type.Any({
          description: 'True if the check is complete and found all resources compliant.',
        }),
      ]),
    ),
    totalResourcesCount: Type.Optional(
      Type.Intersect([
        TotalResourcesCountSchema,
        Type.Any({ description: 'The number of resources on which the check was performed.' }),
      ]),
    ),
    nonCompliantResourcesCount: Type.Optional(
      Type.Intersect([
        NonCompliantResourcesCountSchema,
        Type.Any({
          description: 'The number of resources that were found noncompliant during the check.',
        }),
      ]),
    ),
    suppressedNonCompliantResourcesCount: Type.Optional(
      Type.Intersect([
        SuppressedNonCompliantResourcesCountSchema,
        Type.Any({
          description:
            ' Describes how many of the non-compliant resources created during the evaluation of an audit check were marked as suppressed. ',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The code of any error encountered when this check is performed during this audit. One of "INSUFFICIENT_PERMISSIONS" or "AUDIT_CHECK_DISABLED".',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The message associated with any error encountered when this check is performed during this audit.',
        }),
      ]),
    ),
  },
  { ref: 'AuditCheckDetails', description: 'Information about the audit check.' },
)

export type AuditCheckDetails = Static<typeof AuditCheckDetailsSchema>

export const AuditDetailsSchema = Type.Record(Type.String(), AuditCheckDetailsSchema, {
  ref: 'AuditDetails',
})

export type AuditDetails = Static<typeof AuditDetailsSchema>

export const DescribeAuditTaskResponseSchema = Type.Object(
  {
    taskStatus: Type.Optional(
      Type.Intersect([
        AuditTaskStatusSchema,
        Type.Any({
          description:
            'The status of the audit: one of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
        }),
      ]),
    ),
    taskType: Type.Optional(
      Type.Intersect([
        AuditTaskTypeSchema,
        Type.Any({
          description: 'The type of audit: "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
        }),
      ]),
    ),
    taskStartTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The time the audit started.' })]),
    ),
    taskStatistics: Type.Optional(
      Type.Intersect([
        TaskStatisticsSchema,
        Type.Any({ description: 'Statistical information about the audit.' }),
      ]),
    ),
    scheduledAuditName: Type.Optional(
      Type.Intersect([
        ScheduledAuditNameSchema,
        Type.Any({
          description: 'The name of the scheduled audit (only if the audit was a scheduled audit).',
        }),
      ]),
    ),
    auditDetails: Type.Optional(
      Type.Intersect([
        AuditDetailsSchema,
        Type.Any({
          description: 'Detailed information about each check performed during this audit.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAuditTaskResponse' },
)

export type DescribeAuditTaskResponse = Static<typeof DescribeAuditTaskResponseSchema>

export const AuthorizerFunctionArnSchema = Type.String({
  ref: 'AuthorizerFunctionArn',
  pattern: '[\\s\\S]*',
  maxLength: 2048,
})

export type AuthorizerFunctionArn = Static<typeof AuthorizerFunctionArnSchema>

export const TokenKeyNameSchema = Type.String({
  ref: 'TokenKeyName',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type TokenKeyName = Static<typeof TokenKeyNameSchema>

export const PublicKeyMapSchema = Type.Record(Type.String(), KeyValueSchema, {
  ref: 'PublicKeyMap',
})

export type PublicKeyMap = Static<typeof PublicKeyMapSchema>

export const AuthorizerStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'AuthorizerStatus' },
)

export type AuthorizerStatus = Static<typeof AuthorizerStatusSchema>

export const BooleanKeySchema = Type.Boolean({ ref: 'BooleanKey' })

export type BooleanKey = Static<typeof BooleanKeySchema>

export const EnableCachingForHttpSchema = Type.Boolean({ ref: 'EnableCachingForHttp' })

export type EnableCachingForHttp = Static<typeof EnableCachingForHttpSchema>

export const AuthorizerDescriptionSchema = Type.Object(
  {
    authorizerName: Type.Optional(
      Type.Intersect([AuthorizerNameSchema, Type.Any({ description: 'The authorizer name.' })]),
    ),
    authorizerArn: Type.Optional(
      Type.Intersect([AuthorizerArnSchema, Type.Any({ description: 'The authorizer ARN.' })]),
    ),
    authorizerFunctionArn: Type.Optional(
      Type.Intersect([
        AuthorizerFunctionArnSchema,
        Type.Any({ description: "The authorizer's Lambda function ARN." }),
      ]),
    ),
    tokenKeyName: Type.Optional(
      Type.Intersect([
        TokenKeyNameSchema,
        Type.Any({ description: 'The key used to extract the token from the HTTP headers.' }),
      ]),
    ),
    tokenSigningPublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeyMapSchema,
        Type.Any({
          description:
            'The public keys used to validate the token signature returned by your custom authentication service.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AuthorizerStatusSchema,
        Type.Any({ description: 'The status of the authorizer.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The UNIX timestamp of when the authorizer was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The UNIX timestamp of when the authorizer was last updated.' }),
      ]),
    ),
    signingDisabled: Type.Optional(
      Type.Intersect([
        BooleanKeySchema,
        Type.Any({
          description:
            'Specifies whether IoT validates the token signature in an authorization request.',
        }),
      ]),
    ),
    enableCachingForHttp: Type.Optional(
      Type.Intersect([
        EnableCachingForHttpSchema,
        Type.Any({
          description:
            'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
        }),
      ]),
    ),
  },
  { ref: 'AuthorizerDescription', description: 'The authorizer description.' },
)

export type AuthorizerDescription = Static<typeof AuthorizerDescriptionSchema>

export const DescribeAuthorizerResponseSchema = Type.Object(
  {
    authorizerDescription: Type.Optional(
      Type.Intersect([
        AuthorizerDescriptionSchema,
        Type.Any({ description: 'The authorizer description.' }),
      ]),
    ),
  },
  { ref: 'DescribeAuthorizerResponse' },
)

export type DescribeAuthorizerResponse = Static<typeof DescribeAuthorizerResponseSchema>

export const VersionSchema = Type.Integer({ ref: 'Version' })

export type Version = Static<typeof VersionSchema>

export const BillingGroupPropertiesSchema = Type.Object(
  {
    billingGroupDescription: Type.Optional(
      Type.Intersect([
        BillingGroupDescriptionSchema,
        Type.Any({ description: 'The description of the billing group.' }),
      ]),
    ),
  },
  { ref: 'BillingGroupProperties', description: 'The properties of a billing group.' },
)

export type BillingGroupProperties = Static<typeof BillingGroupPropertiesSchema>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const BillingGroupMetadataSchema = Type.Object(
  {
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date the billing group was created.' }),
      ]),
    ),
  },
  { ref: 'BillingGroupMetadata', description: 'Additional information about the billing group.' },
)

export type BillingGroupMetadata = Static<typeof BillingGroupMetadataSchema>

export const DescribeBillingGroupResponseSchema = Type.Object(
  {
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({ description: 'The name of the billing group.' }),
      ]),
    ),
    billingGroupId: Type.Optional(
      Type.Intersect([
        BillingGroupIdSchema,
        Type.Any({ description: 'The ID of the billing group.' }),
      ]),
    ),
    billingGroupArn: Type.Optional(
      Type.Intersect([
        BillingGroupArnSchema,
        Type.Any({ description: 'The ARN of the billing group.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the billing group.' }),
      ]),
    ),
    billingGroupProperties: Type.Optional(
      Type.Intersect([
        BillingGroupPropertiesSchema,
        Type.Any({ description: 'The properties of the billing group.' }),
      ]),
    ),
    billingGroupMetadata: Type.Optional(
      Type.Intersect([
        BillingGroupMetadataSchema,
        Type.Any({ description: 'Additional information about the billing group.' }),
      ]),
    ),
  },
  { ref: 'DescribeBillingGroupResponse' },
)

export type DescribeBillingGroupResponse = Static<typeof DescribeBillingGroupResponseSchema>

export const CACertificateStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'CACertificateStatus' },
)

export type CACertificateStatus = Static<typeof CACertificateStatusSchema>

export const AutoRegistrationStatusSchema = Type.Union(
  [Type.Literal('ENABLE'), Type.Literal('DISABLE')],
  { ref: 'AutoRegistrationStatus' },
)

export type AutoRegistrationStatus = Static<typeof AutoRegistrationStatusSchema>

export const CustomerVersionSchema = Type.Integer({ ref: 'CustomerVersion', minimum: 1 })

export type CustomerVersion = Static<typeof CustomerVersionSchema>

export const GenerationIdSchema = Type.String({ ref: 'GenerationId' })

export type GenerationId = Static<typeof GenerationIdSchema>

export const CertificateValiditySchema = Type.Object(
  {
    notBefore: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The certificate is not valid before this date.' }),
      ]),
    ),
    notAfter: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The certificate is not valid after this date.' }),
      ]),
    ),
  },
  { ref: 'CertificateValidity', description: 'When the certificate is valid.' },
)

export type CertificateValidity = Static<typeof CertificateValiditySchema>

export const CertificateModeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('SNI_ONLY')],
  { ref: 'CertificateMode' },
)

export type CertificateMode = Static<typeof CertificateModeSchema>

export const CACertificateDescriptionSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([CertificateArnSchema, Type.Any({ description: 'The CA certificate ARN.' })]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([CertificateIdSchema, Type.Any({ description: 'The CA certificate ID.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CACertificateStatusSchema,
        Type.Any({ description: 'The status of a CA certificate.' }),
      ]),
    ),
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The CA certificate data, in PEM format.' }),
      ]),
    ),
    ownedBy: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'The owner of the CA certificate.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the CA certificate was created.' }),
      ]),
    ),
    autoRegistrationStatus: Type.Optional(
      Type.Intersect([
        AutoRegistrationStatusSchema,
        Type.Any({
          description:
            'Whether the CA certificate configured for auto registration of device certificates. Valid values are "ENABLE" and "DISABLE"',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the CA certificate was last modified.' }),
      ]),
    ),
    customerVersion: Type.Optional(
      Type.Intersect([
        CustomerVersionSchema,
        Type.Any({ description: 'The customer version of the CA certificate.' }),
      ]),
    ),
    generationId: Type.Optional(
      Type.Intersect([
        GenerationIdSchema,
        Type.Any({ description: 'The generation ID of the CA certificate.' }),
      ]),
    ),
    validity: Type.Optional(
      Type.Intersect([
        CertificateValiditySchema,
        Type.Any({ description: 'When the CA certificate is valid.' }),
      ]),
    ),
    certificateMode: Type.Optional(
      Type.Intersect([
        CertificateModeSchema,
        Type.Any({
          description:
            '<p>The mode of the CA. </p> <p>All the device certificates that are registered using this CA will be registered in the same mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CACertificateDescription', description: 'Describes a CA certificate.' },
)

export type CACertificateDescription = Static<typeof CACertificateDescriptionSchema>

export const TemplateBodySchema = Type.String({
  ref: 'TemplateBody',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 10240,
})

export type TemplateBody = Static<typeof TemplateBodySchema>

export const RegistrationConfigSchema = Type.Object(
  {
    templateBody: Type.Optional(
      Type.Intersect([TemplateBodySchema, Type.Any({ description: 'The template body.' })]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([RoleArnSchema, Type.Any({ description: 'The ARN of the role.' })]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the provisioning template.' }),
      ]),
    ),
  },
  { ref: 'RegistrationConfig', description: 'The registration configuration.' },
)

export type RegistrationConfig = Static<typeof RegistrationConfigSchema>

export const DescribeCACertificateResponseSchema = Type.Object(
  {
    certificateDescription: Type.Optional(
      Type.Intersect([
        CACertificateDescriptionSchema,
        Type.Any({ description: 'The CA certificate description.' }),
      ]),
    ),
    registrationConfig: Type.Optional(
      Type.Intersect([
        RegistrationConfigSchema,
        Type.Any({ description: 'Information about the registration configuration.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeCACertificateResponse',
    description: 'The output from the DescribeCACertificate operation.',
  },
)

export type DescribeCACertificateResponse = Static<typeof DescribeCACertificateResponseSchema>

export const CertificateStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('REVOKED'),
    Type.Literal('PENDING_TRANSFER'),
    Type.Literal('REGISTER_INACTIVE'),
    Type.Literal('PENDING_ACTIVATION'),
  ],
  { ref: 'CertificateStatus' },
)

export type CertificateStatus = Static<typeof CertificateStatusSchema>

export const MessageSchema = Type.String({ ref: 'Message', pattern: '[\\s\\S]*', maxLength: 128 })

export type Message = Static<typeof MessageSchema>

export const TransferDataSchema = Type.Object(
  {
    transferMessage: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'The transfer message.' })]),
    ),
    rejectReason: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The reason why the transfer was rejected.' }),
      ]),
    ),
    transferDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the transfer took place.' }),
      ]),
    ),
    acceptDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the transfer was accepted.' }),
      ]),
    ),
    rejectDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the transfer was rejected.' }),
      ]),
    ),
  },
  {
    ref: 'TransferData',
    description: 'Data used to transfer a certificate to an Amazon Web Services account.',
  },
)

export type TransferData = Static<typeof TransferDataSchema>

export const CertificateDescriptionSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the certificate.' }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The ID of the certificate.' }),
      ]),
    ),
    caCertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description: 'The certificate ID of the CA certificate used to sign this certificate.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({ description: 'The status of the certificate.' }),
      ]),
    ),
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The certificate data, in PEM format.' }),
      ]),
    ),
    ownedBy: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the certificate.',
        }),
      ]),
    ),
    previousOwnedBy: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services account of the previous owner of the certificate.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time the certificate was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time the certificate was last modified.' }),
      ]),
    ),
    customerVersion: Type.Optional(
      Type.Intersect([
        CustomerVersionSchema,
        Type.Any({ description: 'The customer version of the certificate.' }),
      ]),
    ),
    transferData: Type.Optional(
      Type.Intersect([TransferDataSchema, Type.Any({ description: 'The transfer data.' })]),
    ),
    generationId: Type.Optional(
      Type.Intersect([
        GenerationIdSchema,
        Type.Any({ description: 'The generation ID of the certificate.' }),
      ]),
    ),
    validity: Type.Optional(
      Type.Intersect([
        CertificateValiditySchema,
        Type.Any({ description: 'When the certificate is valid.' }),
      ]),
    ),
    certificateMode: Type.Optional(
      Type.Intersect([
        CertificateModeSchema,
        Type.Any({
          description:
            '<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren\'t required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p> <p>For more information about the value for SNI extension, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/transport-security.html">Transport security in IoT</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CertificateDescription', description: 'Describes a certificate.' },
)

export type CertificateDescription = Static<typeof CertificateDescriptionSchema>

export const DescribeCertificateResponseSchema = Type.Object(
  {
    certificateDescription: Type.Optional(
      Type.Intersect([
        CertificateDescriptionSchema,
        Type.Any({ description: 'The description of the certificate.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeCertificateResponse',
    description: 'The output of the DescribeCertificate operation.',
  },
)

export type DescribeCertificateResponse = Static<typeof DescribeCertificateResponseSchema>

export const CustomMetricTypeSchema = Type.Union(
  [
    Type.Literal('string-list'),
    Type.Literal('ip-address-list'),
    Type.Literal('number-list'),
    Type.Literal('number'),
  ],
  { ref: 'CustomMetricType' },
)

export type CustomMetricType = Static<typeof CustomMetricTypeSchema>

export const CustomMetricDisplayNameSchema = Type.String({
  ref: 'CustomMetricDisplayName',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 128,
})

export type CustomMetricDisplayName = Static<typeof CustomMetricDisplayNameSchema>

export const DescribeCustomMetricResponseSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: ' The name of the custom metric. ' }),
      ]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([
        CustomMetricArnSchema,
        Type.Any({ description: ' The Amazon Resource Number (ARN) of the custom metric. ' }),
      ]),
    ),
    metricType: Type.Optional(
      Type.Intersect([
        CustomMetricTypeSchema,
        Type.Any({
          description:
            '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        CustomMetricDisplayNameSchema,
        Type.Any({
          description:
            " Field represents a friendly name in the console for the custom metric; doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The creation date of the custom metric in milliseconds since epoch. ',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time the custom metric was last modified in milliseconds since epoch. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomMetricResponse' },
)

export type DescribeCustomMetricResponse = Static<typeof DescribeCustomMetricResponseSchema>

export const DescribeDefaultAuthorizerResponseSchema = Type.Object(
  {
    authorizerDescription: Type.Optional(
      Type.Intersect([
        AuthorizerDescriptionSchema,
        Type.Any({ description: "The default authorizer's description." }),
      ]),
    ),
  },
  { ref: 'DescribeDefaultAuthorizerResponse' },
)

export type DescribeDefaultAuthorizerResponse = Static<
  typeof DescribeDefaultAuthorizerResponseSchema
>

export const MitigationActionsTaskIdSchema = Type.String({
  ref: 'MitigationActionsTaskId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type MitigationActionsTaskId = Static<typeof MitigationActionsTaskIdSchema>

export const DetectMitigationActionsTaskStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCESSFUL'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'DetectMitigationActionsTaskStatus' },
)

export type DetectMitigationActionsTaskStatus = Static<
  typeof DetectMitigationActionsTaskStatusSchema
>

export const ViolationIdSchema = Type.String({
  ref: 'ViolationId',
  pattern: '[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type ViolationId = Static<typeof ViolationIdSchema>

export const TargetViolationIdsForDetectMitigationActionsSchema = Type.Array(ViolationIdSchema, {
  ref: 'TargetViolationIdsForDetectMitigationActions',
  minItems: 1,
  maxItems: 25,
})

export type TargetViolationIdsForDetectMitigationActions = Static<
  typeof TargetViolationIdsForDetectMitigationActionsSchema
>

export const DetectMitigationActionsTaskTargetSchema = Type.Object(
  {
    violationIds: Type.Optional(
      Type.Intersect([
        TargetViolationIdsForDetectMitigationActionsSchema,
        Type.Any({ description: ' The unique identifiers of the violations. ' }),
      ]),
    ),
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: ' The name of the security profile. ' }),
      ]),
    ),
    behaviorName: Type.Optional(
      Type.Intersect([
        BehaviorNameSchema,
        Type.Any({ description: ' The name of the behavior. ' }),
      ]),
    ),
  },
  {
    ref: 'DetectMitigationActionsTaskTarget',
    description: ' The target of a mitigation action task. ',
  },
)

export type DetectMitigationActionsTaskTarget = Static<
  typeof DetectMitigationActionsTaskTargetSchema
>

export const ViolationEventOccurrenceRangeSchema = Type.Object(
  {
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start date and time of a time period in which violation events occurred. ',
      }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: ' The end date and time of a time period in which violation events occurred. ',
      }),
    ]),
  },
  {
    ref: 'ViolationEventOccurrenceRange',
    description: ' Specifies the time period of which violation events occurred between. ',
  },
)

export type ViolationEventOccurrenceRange = Static<typeof ViolationEventOccurrenceRangeSchema>

export const PrimitiveBooleanSchema = Type.Boolean({ ref: 'PrimitiveBoolean' })

export type PrimitiveBoolean = Static<typeof PrimitiveBooleanSchema>

export const GenericLongValueSchema = Type.Integer({ ref: 'GenericLongValue' })

export type GenericLongValue = Static<typeof GenericLongValueSchema>

export const DetectMitigationActionsTaskStatisticsSchema = Type.Object(
  {
    actionsExecuted: Type.Optional(
      Type.Intersect([
        GenericLongValueSchema,
        Type.Any({ description: ' The actions that were performed. ' }),
      ]),
    ),
    actionsSkipped: Type.Optional(
      Type.Intersect([
        GenericLongValueSchema,
        Type.Any({ description: ' The actions that were skipped. ' }),
      ]),
    ),
    actionsFailed: Type.Optional(
      Type.Intersect([
        GenericLongValueSchema,
        Type.Any({ description: ' The actions that failed. ' }),
      ]),
    ),
  },
  {
    ref: 'DetectMitigationActionsTaskStatistics',
    description: ' The statistics of a mitigation action task. ',
  },
)

export type DetectMitigationActionsTaskStatistics = Static<
  typeof DetectMitigationActionsTaskStatisticsSchema
>

export const DetectMitigationActionsTaskSummarySchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({ description: ' The unique identifier of the task. ' }),
      ]),
    ),
    taskStatus: Type.Optional(
      Type.Intersect([
        DetectMitigationActionsTaskStatusSchema,
        Type.Any({ description: ' The status of the task. ' }),
      ]),
    ),
    taskStartTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: ' The date the task started. ' })]),
    ),
    taskEndTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: ' The date the task ended. ' })]),
    ),
    target: Type.Optional(
      Type.Intersect([
        DetectMitigationActionsTaskTargetSchema,
        Type.Any({
          description:
            ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
        }),
      ]),
    ),
    violationEventOccurrenceRange: Type.Optional(
      Type.Intersect([
        ViolationEventOccurrenceRangeSchema,
        Type.Any({
          description: ' Specifies the time period of which violation events occurred between. ',
        }),
      ]),
    ),
    onlyActiveViolationsIncluded: Type.Optional(
      Type.Intersect([
        PrimitiveBooleanSchema,
        Type.Any({ description: ' Includes only active violations. ' }),
      ]),
    ),
    suppressedAlertsIncluded: Type.Optional(
      Type.Intersect([
        PrimitiveBooleanSchema,
        Type.Any({ description: ' Includes suppressed alerts. ' }),
      ]),
    ),
    actionsDefinition: Type.Optional(
      Type.Intersect([
        MitigationActionListSchema,
        Type.Any({ description: ' The definition of the actions. ' }),
      ]),
    ),
    taskStatistics: Type.Optional(
      Type.Intersect([
        DetectMitigationActionsTaskStatisticsSchema,
        Type.Any({ description: ' The statistics of a mitigation action task. ' }),
      ]),
    ),
  },
  {
    ref: 'DetectMitigationActionsTaskSummary',
    description: ' The summary of the mitigation action tasks. ',
  },
)

export type DetectMitigationActionsTaskSummary = Static<
  typeof DetectMitigationActionsTaskSummarySchema
>

export const DescribeDetectMitigationActionsTaskResponseSchema = Type.Object(
  {
    taskSummary: Type.Optional(
      Type.Intersect([
        DetectMitigationActionsTaskSummarySchema,
        Type.Any({ description: ' The description of a task. ' }),
      ]),
    ),
  },
  { ref: 'DescribeDetectMitigationActionsTaskResponse' },
)

export type DescribeDetectMitigationActionsTaskResponse = Static<
  typeof DescribeDetectMitigationActionsTaskResponseSchema
>

export const DimensionTypeSchema = Type.Literal('TOPIC_FILTER', { ref: 'DimensionType' })

export type DimensionType = Static<typeof DimensionTypeSchema>

export const DimensionStringValuesSchema = Type.Array(DimensionStringValueSchema, {
  ref: 'DimensionStringValues',
  minItems: 1,
  maxItems: 100,
})

export type DimensionStringValues = Static<typeof DimensionStringValuesSchema>

export const DescribeDimensionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        DimensionNameSchema,
        Type.Any({ description: 'The unique identifier for the dimension.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        DimensionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the dimension.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DimensionTypeSchema,
        Type.Any({ description: 'The type of the dimension.' }),
      ]),
    ),
    stringValues: Type.Optional(
      Type.Intersect([
        DimensionStringValuesSchema,
        Type.Any({
          description:
            'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the dimension was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the dimension was last modified.' }),
      ]),
    ),
  },
  { ref: 'DescribeDimensionResponse' },
)

export type DescribeDimensionResponse = Static<typeof DescribeDimensionResponseSchema>

export const ReservedDomainConfigurationNameSchema = Type.String({
  ref: 'ReservedDomainConfigurationName',
  pattern: '[\\w.:-]+',
  minLength: 1,
  maxLength: 128,
})

export type ReservedDomainConfigurationName = Static<typeof ReservedDomainConfigurationNameSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 253,
})

export type DomainName = Static<typeof DomainNameSchema>

export const ServerCertificateStatusSchema = Type.Union(
  [Type.Literal('INVALID'), Type.Literal('VALID')],
  { ref: 'ServerCertificateStatus' },
)

export type ServerCertificateStatus = Static<typeof ServerCertificateStatusSchema>

export const ServerCertificateStatusDetailSchema = Type.String({
  ref: 'ServerCertificateStatusDetail',
})

export type ServerCertificateStatusDetail = Static<typeof ServerCertificateStatusDetailSchema>

export const ServerCertificateSummarySchema = Type.Object(
  {
    serverCertificateArn: Type.Optional(
      Type.Intersect([
        AcmCertificateArnSchema,
        Type.Any({ description: 'The ARN of the server certificate.' }),
      ]),
    ),
    serverCertificateStatus: Type.Optional(
      Type.Intersect([
        ServerCertificateStatusSchema,
        Type.Any({ description: 'The status of the server certificate.' }),
      ]),
    ),
    serverCertificateStatusDetail: Type.Optional(
      Type.Intersect([
        ServerCertificateStatusDetailSchema,
        Type.Any({ description: 'Details that explain the status of the server certificate.' }),
      ]),
    ),
  },
  {
    ref: 'ServerCertificateSummary',
    description: 'An object that contains information about a server certificate.',
  },
)

export type ServerCertificateSummary = Static<typeof ServerCertificateSummarySchema>

export const ServerCertificatesSchema = Type.Array(ServerCertificateSummarySchema, {
  ref: 'ServerCertificates',
})

export type ServerCertificates = Static<typeof ServerCertificatesSchema>

export const AuthorizerConfigSchema = Type.Object(
  {
    defaultAuthorizerName: Type.Optional(
      Type.Intersect([
        AuthorizerNameSchema,
        Type.Any({
          description: 'The name of the authorization service for a domain configuration.',
        }),
      ]),
    ),
    allowAuthorizerOverride: Type.Optional(
      Type.Intersect([
        AllowAuthorizerOverrideSchema,
        Type.Any({
          description:
            "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
        }),
      ]),
    ),
  },
  {
    ref: 'AuthorizerConfig',
    description: 'An object that specifies the authorization service for a domain.',
  },
)

export type AuthorizerConfig = Static<typeof AuthorizerConfigSchema>

export const DomainConfigurationStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'DomainConfigurationStatus' },
)

export type DomainConfigurationStatus = Static<typeof DomainConfigurationStatusSchema>

export const ServiceTypeSchema = Type.Union(
  [Type.Literal('DATA'), Type.Literal('CREDENTIAL_PROVIDER'), Type.Literal('JOBS')],
  { ref: 'ServiceType' },
)

export type ServiceType = Static<typeof ServiceTypeSchema>

export const DomainTypeSchema = Type.Union(
  [Type.Literal('ENDPOINT'), Type.Literal('AWS_MANAGED'), Type.Literal('CUSTOMER_MANAGED')],
  { ref: 'DomainType' },
)

export type DomainType = Static<typeof DomainTypeSchema>

export const DescribeDomainConfigurationResponseSchema = Type.Object(
  {
    domainConfigurationName: Type.Optional(
      Type.Intersect([
        ReservedDomainConfigurationNameSchema,
        Type.Any({ description: 'The name of the domain configuration.' }),
      ]),
    ),
    domainConfigurationArn: Type.Optional(
      Type.Intersect([
        DomainConfigurationArnSchema,
        Type.Any({ description: 'The ARN of the domain configuration.' }),
      ]),
    ),
    domainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
    serverCertificates: Type.Optional(
      Type.Intersect([
        ServerCertificatesSchema,
        Type.Any({
          description:
            'A list containing summary information about the server certificate included in the domain configuration.',
        }),
      ]),
    ),
    authorizerConfig: Type.Optional(
      Type.Intersect([
        AuthorizerConfigSchema,
        Type.Any({
          description: 'An object that specifies the authorization service for a domain.',
        }),
      ]),
    ),
    domainConfigurationStatus: Type.Optional(
      Type.Intersect([
        DomainConfigurationStatusSchema,
        Type.Any({
          description:
            'A Boolean value that specifies the current state of the domain configuration.',
        }),
      ]),
    ),
    serviceType: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({ description: 'The type of service delivered by the endpoint.' }),
      ]),
    ),
    domainType: Type.Optional(
      Type.Intersect([DomainTypeSchema, Type.Any({ description: 'The type of the domain.' })]),
    ),
    lastStatusChangeDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: "The date and time the domain configuration's status was last changed.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeDomainConfigurationResponse' },
)

export type DescribeDomainConfigurationResponse = Static<
  typeof DescribeDomainConfigurationResponseSchema
>

export const EndpointAddressSchema = Type.String({ ref: 'EndpointAddress' })

export type EndpointAddress = Static<typeof EndpointAddressSchema>

export const DescribeEndpointResponseSchema = Type.Object(
  {
    endpointAddress: Type.Optional(
      Type.Intersect([
        EndpointAddressSchema,
        Type.Any({
          description:
            'The endpoint. The format of the endpoint is as follows: <i>identifier</i>.iot.<i>region</i>.amazonaws.com.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeEndpointResponse',
    description: 'The output from the DescribeEndpoint operation.',
  },
)

export type DescribeEndpointResponse = Static<typeof DescribeEndpointResponseSchema>

export const ConfigurationSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True to enable the configuration.' }),
      ]),
    ),
  },
  { ref: 'Configuration', description: 'Configuration.' },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const EventConfigurationsSchema = Type.Record(Type.String(), ConfigurationSchema, {
  ref: 'EventConfigurations',
})

export type EventConfigurations = Static<typeof EventConfigurationsSchema>

export const LastModifiedDateSchema = Type.String({ ref: 'LastModifiedDate', format: 'date-time' })

export type LastModifiedDate = Static<typeof LastModifiedDateSchema>

export const DescribeEventConfigurationsResponseSchema = Type.Object(
  {
    eventConfigurations: Type.Optional(
      Type.Intersect([
        EventConfigurationsSchema,
        Type.Any({ description: 'The event configurations.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The creation date of the event configuration.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({ description: 'The date the event configurations were last modified.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventConfigurationsResponse' },
)

export type DescribeEventConfigurationsResponse = Static<
  typeof DescribeEventConfigurationsResponseSchema
>

export const AggregationTypeSchema = Type.Object(
  {
    name: Type.Intersect([
      AggregationTypeNameSchema,
      Type.Any({ description: 'The name of the aggregation type.' }),
    ]),
    values: Type.Optional(
      Type.Intersect([
        AggregationTypeValuesSchema,
        Type.Any({ description: 'A list of the values of aggregation types.' }),
      ]),
    ),
  },
  { ref: 'AggregationType', description: 'The type of aggregation queries.' },
)

export type AggregationType = Static<typeof AggregationTypeSchema>

export const FleetMetricPeriodSchema = Type.Integer({
  ref: 'FleetMetricPeriod',
  minimum: 60,
  maximum: 86400,
})

export type FleetMetricPeriod = Static<typeof FleetMetricPeriodSchema>

export const AggregationFieldSchema = Type.String({ ref: 'AggregationField', minLength: 1 })

export type AggregationField = Static<typeof AggregationFieldSchema>

export const FleetMetricDescriptionSchema = Type.String({
  ref: 'FleetMetricDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1024,
})

export type FleetMetricDescription = Static<typeof FleetMetricDescriptionSchema>

export const FleetMetricUnitSchema = Type.Union(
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
  { ref: 'FleetMetricUnit' },
)

export type FleetMetricUnit = Static<typeof FleetMetricUnitSchema>

export const DescribeFleetMetricResponseSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        FleetMetricNameSchema,
        Type.Any({ description: 'The name of the fleet metric to describe.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([QueryStringSchema, Type.Any({ description: 'The search query string.' })]),
    ),
    aggregationType: Type.Optional(
      Type.Intersect([
        AggregationTypeSchema,
        Type.Any({ description: 'The type of the aggregation query.' }),
      ]),
    ),
    period: Type.Optional(
      Type.Intersect([
        FleetMetricPeriodSchema,
        Type.Any({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
      ]),
    ),
    aggregationField: Type.Optional(
      Type.Intersect([
        AggregationFieldSchema,
        Type.Any({ description: 'The field to aggregate.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FleetMetricDescriptionSchema,
        Type.Any({ description: 'The fleet metric description.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The query version.' })]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index to search.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date when the fleet metric is created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({ description: 'The date when the fleet metric is last modified.' }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        FleetMetricUnitSchema,
        Type.Any({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the fleet metric.' }),
      ]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([
        FleetMetricArnSchema,
        Type.Any({ description: 'The ARN of the fleet metric to describe.' }),
      ]),
    ),
  },
  { ref: 'DescribeFleetMetricResponse' },
)

export type DescribeFleetMetricResponse = Static<typeof DescribeFleetMetricResponseSchema>

export const IndexStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('BUILDING'), Type.Literal('REBUILDING')],
  { ref: 'IndexStatus' },
)

export type IndexStatus = Static<typeof IndexStatusSchema>

export const IndexSchemaSchema = Type.String({ ref: 'IndexSchema' })

export type IndexSchema = Static<typeof IndexSchemaSchema>

export const DescribeIndexResponseSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([IndexNameSchema, Type.Any({ description: 'The index name.' })]),
    ),
    indexStatus: Type.Optional(
      Type.Intersect([IndexStatusSchema, Type.Any({ description: 'The index status.' })]),
    ),
    schema: Type.Optional(
      Type.Intersect([
        IndexSchemaSchema,
        Type.Any({
          description:
            '<p>Contains a value that specifies the type of indexing performed. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains only registry data.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry data and shadow data.</p> </li> <li> <p>REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains registry data and thing connectivity status data.</p> </li> <li> <p>REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS - Your thing index contains registry data, shadow data, and thing connectivity status data.</p> </li> <li> <p>MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_GetIndexingConfiguration.html">GetIndexingConfiguration</a>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeIndexResponse' },
)

export type DescribeIndexResponse = Static<typeof DescribeIndexResponseSchema>

export const JobDocumentSourceSchema = Type.String({
  ref: 'JobDocumentSource',
  minLength: 1,
  maxLength: 1350,
})

export type JobDocumentSource = Static<typeof JobDocumentSourceSchema>

export const TargetSelectionSchema = Type.Union(
  [Type.Literal('CONTINUOUS'), Type.Literal('SNAPSHOT')],
  { ref: 'TargetSelection' },
)

export type TargetSelection = Static<typeof TargetSelectionSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('CANCELED'),
    Type.Literal('COMPLETED'),
    Type.Literal('DELETION_IN_PROGRESS'),
    Type.Literal('SCHEDULED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const ForcedSchema = Type.Boolean({ ref: 'Forced' })

export type Forced = Static<typeof ForcedSchema>

export const ReasonCodeSchema = Type.String({
  ref: 'ReasonCode',
  pattern: '[\\p{Upper}\\p{Digit}_]+',
  maxLength: 128,
})

export type ReasonCode = Static<typeof ReasonCodeSchema>

export const CommentSchema = Type.String({ ref: 'Comment', pattern: '[^\\p{C}]+', maxLength: 2028 })

export type Comment = Static<typeof CommentSchema>

export const JobTargetsSchema = Type.Array(TargetArnSchema, { ref: 'JobTargets', minItems: 1 })

export type JobTargets = Static<typeof JobTargetsSchema>

export const PresignedUrlConfigSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
        }),
      ]),
    ),
    expiresInSec: Type.Optional(
      Type.Intersect([
        ExpiresInSecSchema,
        Type.Any({
          description:
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
        }),
      ]),
    ),
  },
  { ref: 'PresignedUrlConfig', description: 'Configuration for pre-signed S3 URLs.' },
)

export type PresignedUrlConfig = Static<typeof PresignedUrlConfigSchema>

export const JobExecutionsRolloutConfigSchema = Type.Object(
  {
    maximumPerMinute: Type.Optional(
      Type.Intersect([
        MaxJobExecutionsPerMinSchema,
        Type.Any({
          description:
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
        }),
      ]),
    ),
    exponentialRate: Type.Optional(
      Type.Intersect([
        ExponentialRolloutRateSchema,
        Type.Any({
          description:
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobExecutionsRolloutConfig',
    description: 'Allows you to create a staged rollout of a job.',
  },
)

export type JobExecutionsRolloutConfig = Static<typeof JobExecutionsRolloutConfigSchema>

export const AbortConfigSchema = Type.Object(
  {
    criteriaList: Type.Intersect([
      AbortCriteriaListSchema,
      Type.Any({
        description: 'The list of criteria that determine when and how to abort the job.',
      }),
    ]),
  },
  {
    ref: 'AbortConfig',
    description: 'The criteria that determine when and how a job abort takes place.',
  },
)

export type AbortConfig = Static<typeof AbortConfigSchema>

export const ProcessingTargetNameSchema = Type.String({ ref: 'ProcessingTargetName' })

export type ProcessingTargetName = Static<typeof ProcessingTargetNameSchema>

export const ProcessingTargetNameListSchema = Type.Array(ProcessingTargetNameSchema, {
  ref: 'ProcessingTargetNameList',
})

export type ProcessingTargetNameList = Static<typeof ProcessingTargetNameListSchema>

export const CanceledThingsSchema = Type.Integer({ ref: 'CanceledThings' })

export type CanceledThings = Static<typeof CanceledThingsSchema>

export const SucceededThingsSchema = Type.Integer({ ref: 'SucceededThings' })

export type SucceededThings = Static<typeof SucceededThingsSchema>

export const FailedThingsSchema = Type.Integer({ ref: 'FailedThings' })

export type FailedThings = Static<typeof FailedThingsSchema>

export const RejectedThingsSchema = Type.Integer({ ref: 'RejectedThings' })

export type RejectedThings = Static<typeof RejectedThingsSchema>

export const QueuedThingsSchema = Type.Integer({ ref: 'QueuedThings' })

export type QueuedThings = Static<typeof QueuedThingsSchema>

export const InProgressThingsSchema = Type.Integer({ ref: 'InProgressThings' })

export type InProgressThings = Static<typeof InProgressThingsSchema>

export const RemovedThingsSchema = Type.Integer({ ref: 'RemovedThings' })

export type RemovedThings = Static<typeof RemovedThingsSchema>

export const TimedOutThingsSchema = Type.Integer({ ref: 'TimedOutThings' })

export type TimedOutThings = Static<typeof TimedOutThingsSchema>

export const JobProcessDetailsSchema = Type.Object(
  {
    processingTargets: Type.Optional(
      Type.Intersect([
        ProcessingTargetNameListSchema,
        Type.Any({
          description:
            'The target devices to which the job execution is being rolled out. This value will be null after the job execution has finished rolling out to all the target devices.',
        }),
      ]),
    ),
    numberOfCanceledThings: Type.Optional(
      Type.Intersect([
        CanceledThingsSchema,
        Type.Any({ description: 'The number of things that cancelled the job.' }),
      ]),
    ),
    numberOfSucceededThings: Type.Optional(
      Type.Intersect([
        SucceededThingsSchema,
        Type.Any({ description: 'The number of things which successfully completed the job.' }),
      ]),
    ),
    numberOfFailedThings: Type.Optional(
      Type.Intersect([
        FailedThingsSchema,
        Type.Any({ description: 'The number of things that failed executing the job.' }),
      ]),
    ),
    numberOfRejectedThings: Type.Optional(
      Type.Intersect([
        RejectedThingsSchema,
        Type.Any({ description: 'The number of things that rejected the job.' }),
      ]),
    ),
    numberOfQueuedThings: Type.Optional(
      Type.Intersect([
        QueuedThingsSchema,
        Type.Any({ description: 'The number of things that are awaiting execution of the job.' }),
      ]),
    ),
    numberOfInProgressThings: Type.Optional(
      Type.Intersect([
        InProgressThingsSchema,
        Type.Any({ description: 'The number of things currently executing the job.' }),
      ]),
    ),
    numberOfRemovedThings: Type.Optional(
      Type.Intersect([
        RemovedThingsSchema,
        Type.Any({
          description:
            'The number of things that are no longer scheduled to execute the job because they have been deleted or have been removed from the group that was a target of the job.',
        }),
      ]),
    ),
    numberOfTimedOutThings: Type.Optional(
      Type.Intersect([
        TimedOutThingsSchema,
        Type.Any({
          description: 'The number of things whose job execution status is <code>TIMED_OUT</code>.',
        }),
      ]),
    ),
  },
  { ref: 'JobProcessDetails', description: 'The job process details.' },
)

export type JobProcessDetails = Static<typeof JobProcessDetailsSchema>

export const TimeoutConfigSchema = Type.Object(
  {
    inProgressTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        InProgressTimeoutInMinutesSchema,
        Type.Any({
          description:
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
        }),
      ]),
    ),
  },
  {
    ref: 'TimeoutConfig',
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  },
)

export type TimeoutConfig = Static<typeof TimeoutConfigSchema>

export const NamespaceIdSchema = Type.String({ ref: 'NamespaceId', pattern: '[a-zA-Z0-9_-]+' })

export type NamespaceId = Static<typeof NamespaceIdSchema>

export const JobExecutionsRetryConfigSchema = Type.Object(
  {
    criteriaList: Type.Intersect([
      RetryCriteriaListSchema,
      Type.Any({
        description:
          'The list of criteria that determines how many retries are allowed for each failure type for a job.',
      }),
    ]),
  },
  {
    ref: 'JobExecutionsRetryConfig',
    description:
      'The configuration that determines how many retries are allowed for each failure type for a job.',
  },
)

export type JobExecutionsRetryConfig = Static<typeof JobExecutionsRetryConfigSchema>

export const ParameterMapSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'ParameterMap',
})

export type ParameterMap = Static<typeof ParameterMapSchema>

export const BooleanWrapperObjectSchema = Type.Boolean({ ref: 'BooleanWrapperObject' })

export type BooleanWrapperObject = Static<typeof BooleanWrapperObjectSchema>

export const SchedulingConfigSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({
          description:
            'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({
          description:
            'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
        }),
      ]),
    ),
    endBehavior: Type.Optional(
      Type.Intersect([
        JobEndBehaviorSchema,
        Type.Any({
          description:
            'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
        }),
      ]),
    ),
    maintenanceWindows: Type.Optional(
      Type.Intersect([
        MaintenanceWindowsSchema,
        Type.Any({
          description:
            'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
        }),
      ]),
    ),
  },
  {
    ref: 'SchedulingConfig',
    description:
      'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
  },
)

export type SchedulingConfig = Static<typeof SchedulingConfigSchema>

export const ScheduledJobRolloutSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.Intersect([
        StringDateTimeSchema,
        Type.Any({
          description: 'Displays the start times of the next seven maintenance window occurrences.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledJobRollout',
    description: 'Displays the next seven maintenance window occurrences and their start times.',
  },
)

export type ScheduledJobRollout = Static<typeof ScheduledJobRolloutSchema>

export const ScheduledJobRolloutListSchema = Type.Array(ScheduledJobRolloutSchema, {
  ref: 'ScheduledJobRolloutList',
})

export type ScheduledJobRolloutList = Static<typeof ScheduledJobRolloutListSchema>

export const JobSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        JobArnSchema,
        Type.Any({
          description:
            'An ARN identifying the job with format "arn:aws:iot:region:account:job/jobId".',
        }),
      ]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    targetSelection: Type.Optional(
      Type.Intersect([
        TargetSelectionSchema,
        Type.Any({
          description:
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a device when the thing representing the device is added to a target group, even after the job was completed by all things originally in the group. </p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            'The status of the job, one of <code>IN_PROGRESS</code>, <code>CANCELED</code>, <code>DELETION_IN_PROGRESS</code> or <code>COMPLETED</code>. ',
        }),
      ]),
    ),
    forceCanceled: Type.Optional(
      Type.Intersect([
        ForcedSchema,
        Type.Any({
          description:
            'Will be <code>true</code> if the job was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
        }),
      ]),
    ),
    reasonCode: Type.Optional(
      Type.Intersect([
        ReasonCodeSchema,
        Type.Any({
          description: 'If the job was updated, provides the reason code for the update.',
        }),
      ]),
    ),
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'If the job was updated, describes the reason for the update.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([
        JobTargetsSchema,
        Type.Any({
          description: 'A list of IoT things and thing groups to which the job should be sent.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A short text description of the job.' }),
      ]),
    ),
    presignedUrlConfig: Type.Optional(
      Type.Intersect([
        PresignedUrlConfigSchema,
        Type.Any({ description: 'Configuration for pre-signed S3 URLs.' }),
      ]),
    ),
    jobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRolloutConfigSchema,
        Type.Any({ description: 'Allows you to create a staged rollout of a job.' }),
      ]),
    ),
    abortConfig: Type.Optional(
      Type.Intersect([
        AbortConfigSchema,
        Type.Any({ description: 'Configuration for criteria to abort the job.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job was last updated.',
        }),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job was completed.',
        }),
      ]),
    ),
    jobProcessDetails: Type.Optional(
      Type.Intersect([
        JobProcessDetailsSchema,
        Type.Any({ description: 'Details about the job process.' }),
      ]),
    ),
    timeoutConfig: Type.Optional(
      Type.Intersect([
        TimeoutConfigSchema,
        Type.Any({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        }),
      ]),
    ),
    namespaceId: Type.Optional(
      Type.Intersect([
        NamespaceIdSchema,
        Type.Any({
          description:
            '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        }),
      ]),
    ),
    jobTemplateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template used to create the job.' }),
      ]),
    ),
    jobExecutionsRetryConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRetryConfigSchema,
        Type.Any({ description: 'The configuration for the criteria to retry the job.' }),
      ]),
    ),
    documentParameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({
          description:
            "<p>A key-value map that pairs the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        }),
      ]),
    ),
    isConcurrent: Type.Optional(
      Type.Intersect([
        BooleanWrapperObjectSchema,
        Type.Any({
          description:
            'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
        }),
      ]),
    ),
    schedulingConfig: Type.Optional(
      Type.Intersect([
        SchedulingConfigSchema,
        Type.Any({
          description:
            'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
        }),
      ]),
    ),
    scheduledJobRollouts: Type.Optional(
      Type.Intersect([
        ScheduledJobRolloutListSchema,
        Type.Any({
          description:
            'Displays the next seven maintenance window occurrences and their start times.',
        }),
      ]),
    ),
  },
  { ref: 'Job', description: 'The <code>Job</code> object contains details about a job.' },
)

export type Job = Static<typeof JobSchema>

export const DescribeJobResponseSchema = Type.Object(
  {
    documentSource: Type.Optional(
      Type.Intersect([
        JobDocumentSourceSchema,
        Type.Any({ description: 'An S3 link to the job document.' }),
      ]),
    ),
    job: Type.Optional(
      Type.Intersect([JobSchema, Type.Any({ description: 'Information about the job.' })]),
    ),
  },
  { ref: 'DescribeJobResponse' },
)

export type DescribeJobResponse = Static<typeof DescribeJobResponseSchema>

export const JobExecutionStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('REJECTED'),
    Type.Literal('REMOVED'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'JobExecutionStatus' },
)

export type JobExecutionStatus = Static<typeof JobExecutionStatusSchema>

export const DetailsMapSchema = Type.Record(Type.String(), DetailsValueSchema, {
  ref: 'DetailsMap',
})

export type DetailsMap = Static<typeof DetailsMapSchema>

export const JobExecutionStatusDetailsSchema = Type.Object(
  {
    detailsMap: Type.Optional(
      Type.Intersect([DetailsMapSchema, Type.Any({ description: 'The job execution status.' })]),
    ),
  },
  { ref: 'JobExecutionStatusDetails', description: 'Details of the job execution status.' },
)

export type JobExecutionStatusDetails = Static<typeof JobExecutionStatusDetailsSchema>

export const ExecutionNumberSchema = Type.Integer({ ref: 'ExecutionNumber' })

export type ExecutionNumber = Static<typeof ExecutionNumberSchema>

export const VersionNumberSchema = Type.Integer({ ref: 'VersionNumber' })

export type VersionNumber = Static<typeof VersionNumberSchema>

export const ApproximateSecondsBeforeTimedOutSchema = Type.Integer({
  ref: 'ApproximateSecondsBeforeTimedOut',
})

export type ApproximateSecondsBeforeTimedOut = Static<typeof ApproximateSecondsBeforeTimedOutSchema>

export const JobExecutionSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to the job when it was created.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        JobExecutionStatusSchema,
        Type.Any({
          description:
            'The status of the job execution (IN_PROGRESS, QUEUED, FAILED, SUCCEEDED, TIMED_OUT, CANCELED, or REJECTED).',
        }),
      ]),
    ),
    forceCanceled: Type.Optional(
      Type.Intersect([
        ForcedSchema,
        Type.Any({
          description:
            'Will be <code>true</code> if the job execution was canceled with the optional <code>force</code> parameter set to <code>true</code>.',
        }),
      ]),
    ),
    statusDetails: Type.Optional(
      Type.Intersect([
        JobExecutionStatusDetailsSchema,
        Type.Any({
          description:
            'A collection of name/value pairs that describe the status of the job execution.',
        }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing on which the job execution is running.' }),
      ]),
    ),
    queuedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job execution was queued.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job execution started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The time, in seconds since the epoch, when the job execution was last updated.',
        }),
      ]),
    ),
    executionNumber: Type.Optional(
      Type.Intersect([
        ExecutionNumberSchema,
        Type.Any({
          description:
            'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used in commands which return or update job execution information. ',
        }),
      ]),
    ),
    versionNumber: Type.Optional(
      Type.Intersect([
        VersionNumberSchema,
        Type.Any({
          description:
            'The version of the job execution. Job execution versions are incremented each time they are updated by a device.',
        }),
      ]),
    ),
    approximateSecondsBeforeTimedOut: Type.Optional(
      Type.Intersect([
        ApproximateSecondsBeforeTimedOutSchema,
        Type.Any({
          description:
            'The estimated number of seconds that remain before the job execution status will be changed to <code>TIMED_OUT</code>. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The actual job execution timeout can occur up to 60 seconds later than the estimated duration. This value will not be included if the job execution has reached a terminal status.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobExecution',
    description:
      'The job execution object represents the execution of a job on a particular device.',
  },
)

export type JobExecution = Static<typeof JobExecutionSchema>

export const DescribeJobExecutionResponseSchema = Type.Object(
  {
    execution: Type.Optional(
      Type.Intersect([
        JobExecutionSchema,
        Type.Any({ description: 'Information about the job execution.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobExecutionResponse' },
)

export type DescribeJobExecutionResponse = Static<typeof DescribeJobExecutionResponseSchema>

export const JobDocumentSchema = Type.String({ ref: 'JobDocument', maxLength: 32768 })

export type JobDocument = Static<typeof JobDocumentSchema>

export const DescribeJobTemplateResponseSchema = Type.Object(
  {
    jobTemplateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template.' }),
      ]),
    ),
    jobTemplateId: Type.Optional(
      Type.Intersect([
        JobTemplateIdSchema,
        Type.Any({ description: 'The unique identifier of the job template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A description of the job template.' }),
      ]),
    ),
    documentSource: Type.Optional(
      Type.Intersect([
        JobDocumentSourceSchema,
        Type.Any({ description: 'An S3 link to the job document.' }),
      ]),
    ),
    document: Type.Optional(
      Type.Intersect([JobDocumentSchema, Type.Any({ description: 'The job document.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job template was created.',
        }),
      ]),
    ),
    presignedUrlConfig: Type.Optional(PresignedUrlConfigSchema),
    jobExecutionsRolloutConfig: Type.Optional(JobExecutionsRolloutConfigSchema),
    abortConfig: Type.Optional(AbortConfigSchema),
    timeoutConfig: Type.Optional(TimeoutConfigSchema),
    jobExecutionsRetryConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRetryConfigSchema,
        Type.Any({
          description:
            'The configuration that determines how many retries are allowed for each failure type for a job.',
        }),
      ]),
    ),
    maintenanceWindows: Type.Optional(
      Type.Intersect([
        MaintenanceWindowsSchema,
        Type.Any({
          description:
            'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeJobTemplateResponse' },
)

export type DescribeJobTemplateResponse = Static<typeof DescribeJobTemplateResponseSchema>

export const ManagedJobTemplateNameSchema = Type.String({
  ref: 'ManagedJobTemplateName',
  minLength: 1,
  maxLength: 64,
})

export type ManagedJobTemplateName = Static<typeof ManagedJobTemplateNameSchema>

export const ManagedTemplateVersionSchema = Type.String({
  ref: 'ManagedTemplateVersion',
  pattern: '^[1-9]+.[0-9]+',
})

export type ManagedTemplateVersion = Static<typeof ManagedTemplateVersionSchema>

export const EnvironmentSchema = Type.String({ ref: 'Environment', pattern: '[^\\p{C}]+' })

export type Environment = Static<typeof EnvironmentSchema>

export const EnvironmentsSchema = Type.Array(EnvironmentSchema, { ref: 'Environments' })

export type Environments = Static<typeof EnvironmentsSchema>

export const ParameterKeySchema = Type.String({
  ref: 'ParameterKey',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 128,
})

export type ParameterKey = Static<typeof ParameterKeySchema>

export const RegexSchema = Type.String({ ref: 'Regex' })

export type Regex = Static<typeof RegexSchema>

export const ExampleSchema = Type.String({ ref: 'Example', pattern: '[^\\p{C}]+' })

export type Example = Static<typeof ExampleSchema>

export const OptionalSchema = Type.Boolean({ ref: 'Optional' })

export type Optional = Static<typeof OptionalSchema>

export const DocumentParameterSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        ParameterKeySchema,
        Type.Any({
          description:
            'Key of the map field containing the patterns that need to be replaced in a managed template job document schema.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({
          description:
            'Description of the map field containing the patterns that need to be replaced in a managed template job document schema.',
        }),
      ]),
    ),
    regex: Type.Optional(
      Type.Intersect([
        RegexSchema,
        Type.Any({
          description:
            'A regular expression of the patterns that need to be replaced in a managed template job document schema.',
        }),
      ]),
    ),
    example: Type.Optional(
      Type.Intersect([
        ExampleSchema,
        Type.Any({
          description:
            'An example illustrating a pattern that need to be replaced in a managed template job document schema.',
        }),
      ]),
    ),
    optional: Type.Optional(
      Type.Intersect([
        OptionalSchema,
        Type.Any({
          description:
            'Specifies whether a pattern that needs to be replaced in a managed template job document schema is optional or required.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentParameter',
    description:
      "<p>A map of key-value pairs containing the patterns that need to be replaced in a managed template job document schema. You can use the description of each key as a guidance to specify the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
  },
)

export type DocumentParameter = Static<typeof DocumentParameterSchema>

export const DocumentParametersSchema = Type.Array(DocumentParameterSchema, {
  ref: 'DocumentParameters',
})

export type DocumentParameters = Static<typeof DocumentParametersSchema>

export const DescribeManagedJobTemplateResponseSchema = Type.Object(
  {
    templateName: Type.Optional(
      Type.Intersect([
        ManagedJobTemplateNameSchema,
        Type.Any({
          description: 'The unique name of a managed template, such as <code>AWS-Reboot</code>.',
        }),
      ]),
    ),
    templateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The unique Amazon Resource Name (ARN) of the managed template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'The unique description of a managed template.' }),
      ]),
    ),
    templateVersion: Type.Optional(
      Type.Intersect([
        ManagedTemplateVersionSchema,
        Type.Any({ description: 'The version for a managed template.' }),
      ]),
    ),
    environments: Type.Optional(
      Type.Intersect([
        EnvironmentsSchema,
        Type.Any({
          description: 'A list of environments that are supported with the managed job template.',
        }),
      ]),
    ),
    documentParameters: Type.Optional(
      Type.Intersect([
        DocumentParametersSchema,
        Type.Any({
          description:
            "<p>A map of key-value pairs that you can use as guidance to specify the inputs for creating a job from a managed template.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        }),
      ]),
    ),
    document: Type.Optional(
      Type.Intersect([
        JobDocumentSchema,
        Type.Any({ description: 'The document schema for a managed job template.' }),
      ]),
    ),
  },
  { ref: 'DescribeManagedJobTemplateResponse' },
)

export type DescribeManagedJobTemplateResponse = Static<
  typeof DescribeManagedJobTemplateResponseSchema
>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const MitigationActionTypeSchema = Type.Union(
  [
    Type.Literal('UPDATE_DEVICE_CERTIFICATE'),
    Type.Literal('UPDATE_CA_CERTIFICATE'),
    Type.Literal('ADD_THINGS_TO_THING_GROUP'),
    Type.Literal('REPLACE_DEFAULT_POLICY_VERSION'),
    Type.Literal('ENABLE_IOT_LOGGING'),
    Type.Literal('PUBLISH_FINDING_TO_SNS'),
  ],
  { ref: 'MitigationActionType' },
)

export type MitigationActionType = Static<typeof MitigationActionTypeSchema>

export const DescribeMitigationActionResponseSchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([
        MitigationActionNameSchema,
        Type.Any({
          description: 'The friendly name that uniquely identifies the mitigation action.',
        }),
      ]),
    ),
    actionType: Type.Optional(
      Type.Intersect([
        MitigationActionTypeSchema,
        Type.Any({ description: 'The type of mitigation action.' }),
      ]),
    ),
    actionArn: Type.Optional(
      Type.Intersect([
        MitigationActionArnSchema,
        Type.Any({ description: 'The ARN that identifies this migration action.' }),
      ]),
    ),
    actionId: Type.Optional(
      Type.Intersect([
        MitigationActionIdSchema,
        Type.Any({ description: 'A unique identifier for this action.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the IAM role used to apply this action.' }),
      ]),
    ),
    actionParams: Type.Optional(
      Type.Intersect([
        MitigationActionParamsSchema,
        Type.Any({
          description:
            'Parameters that control how the mitigation action is applied, specific to the type of mitigation action.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the mitigation action was added to your Amazon Web Services accounts.',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the mitigation action was last changed.' }),
      ]),
    ),
  },
  { ref: 'DescribeMitigationActionResponse' },
)

export type DescribeMitigationActionResponse = Static<typeof DescribeMitigationActionResponseSchema>

export const TemplateDescriptionSchema = Type.String({
  ref: 'TemplateDescription',
  pattern: '[^\\p{C}]*',
  minLength: 0,
  maxLength: 500,
})

export type TemplateDescription = Static<typeof TemplateDescriptionSchema>

export const ProvisioningHookSchema = Type.Object(
  {
    payloadVersion: Type.Optional(
      Type.Intersect([
        PayloadVersionSchema,
        Type.Any({
          description:
            '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
        }),
      ]),
    ),
    targetArn: Type.Intersect([
      TargetArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
      }),
    ]),
  },
  {
    ref: 'ProvisioningHook',
    description: 'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
  },
)

export type ProvisioningHook = Static<typeof ProvisioningHookSchema>

export const TemplateTypeSchema = Type.Union(
  [Type.Literal('FLEET_PROVISIONING'), Type.Literal('JITP')],
  { ref: 'TemplateType' },
)

export type TemplateType = Static<typeof TemplateTypeSchema>

export const DescribeProvisioningTemplateResponseSchema = Type.Object(
  {
    templateArn: Type.Optional(
      Type.Intersect([
        TemplateArnSchema,
        Type.Any({ description: 'The ARN of the provisioning template.' }),
      ]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the provisioning template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        TemplateDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning template.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the provisioning template was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the provisioning template was last modified.' }),
      ]),
    ),
    defaultVersionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The default fleet template version ID.' }),
      ]),
    ),
    templateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({ description: 'The JSON formatted contents of the provisioning template.' }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True if the provisioning template is enabled, otherwise false.' }),
      ]),
    ),
    provisioningRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        }),
      ]),
    ),
    preProvisioningHook: Type.Optional(
      Type.Intersect([
        ProvisioningHookSchema,
        Type.Any({ description: 'Gets information about a pre-provisioned hook.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TemplateTypeSchema,
        Type.Any({
          description:
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningTemplateResponse' },
)

export type DescribeProvisioningTemplateResponse = Static<
  typeof DescribeProvisioningTemplateResponseSchema
>

export const DescribeProvisioningTemplateVersionResponseSchema = Type.Object(
  {
    versionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The provisioning template version ID.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the provisioning template version was created.' }),
      ]),
    ),
    templateBody: Type.Optional(
      Type.Intersect([
        TemplateBodySchema,
        Type.Any({
          description: 'The JSON formatted contents of the provisioning template version.',
        }),
      ]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({
          description: 'True if the provisioning template version is the default version.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeProvisioningTemplateVersionResponse' },
)

export type DescribeProvisioningTemplateVersionResponse = Static<
  typeof DescribeProvisioningTemplateVersionResponseSchema
>

export const CredentialDurationSecondsSchema = Type.Integer({
  ref: 'CredentialDurationSeconds',
  minimum: 900,
  maximum: 43200,
})

export type CredentialDurationSeconds = Static<typeof CredentialDurationSecondsSchema>

export const RoleAliasDescriptionSchema = Type.Object(
  {
    roleAlias: Type.Optional(
      Type.Intersect([RoleAliasSchema, Type.Any({ description: 'The role alias.' })]),
    ),
    roleAliasArn: Type.Optional(
      Type.Intersect([RoleAliasArnSchema, Type.Any({ description: 'The ARN of the role alias.' })]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([RoleArnSchema, Type.Any({ description: 'The role ARN.' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([AwsAccountIdSchema, Type.Any({ description: 'The role alias owner.' })]),
    ),
    credentialDurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialDurationSecondsSchema,
        Type.Any({ description: 'The number of seconds for which the credential is valid.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The UNIX timestamp of when the role alias was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The UNIX timestamp of when the role alias was last modified.' }),
      ]),
    ),
  },
  { ref: 'RoleAliasDescription', description: 'Role alias description.' },
)

export type RoleAliasDescription = Static<typeof RoleAliasDescriptionSchema>

export const DescribeRoleAliasResponseSchema = Type.Object(
  {
    roleAliasDescription: Type.Optional(
      Type.Intersect([
        RoleAliasDescriptionSchema,
        Type.Any({ description: 'The role alias description.' }),
      ]),
    ),
  },
  { ref: 'DescribeRoleAliasResponse' },
)

export type DescribeRoleAliasResponse = Static<typeof DescribeRoleAliasResponseSchema>

export const AuditFrequencySchema = Type.Union(
  [
    Type.Literal('DAILY'),
    Type.Literal('WEEKLY'),
    Type.Literal('BIWEEKLY'),
    Type.Literal('MONTHLY'),
  ],
  { ref: 'AuditFrequency' },
)

export type AuditFrequency = Static<typeof AuditFrequencySchema>

export const DayOfMonthSchema = Type.String({
  ref: 'DayOfMonth',
  pattern: '^([1-9]|[12][0-9]|3[01])$|^LAST$',
})

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('SUN'),
    Type.Literal('MON'),
    Type.Literal('TUE'),
    Type.Literal('WED'),
    Type.Literal('THU'),
    Type.Literal('FRI'),
    Type.Literal('SAT'),
  ],
  { ref: 'DayOfWeek' },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const TargetAuditCheckNamesSchema = Type.Array(AuditCheckNameSchema, {
  ref: 'TargetAuditCheckNames',
})

export type TargetAuditCheckNames = Static<typeof TargetAuditCheckNamesSchema>

export const DescribeScheduledAuditResponseSchema = Type.Object(
  {
    frequency: Type.Optional(
      Type.Intersect([
        AuditFrequencySchema,
        Type.Any({
          description:
            'How often the scheduled audit takes place, either one of <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        }),
      ]),
    ),
    dayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month on which the scheduled audit takes place. This is will be <code>1</code> through <code>31</code> or <code>LAST</code>. If days <code>29</code>-<code>31</code> are specified, and the month does not have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        }),
      ]),
    ),
    dayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of the week on which the scheduled audit takes place, either one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>.',
        }),
      ]),
    ),
    targetCheckNames: Type.Optional(
      Type.Intersect([
        TargetAuditCheckNamesSchema,
        Type.Any({
          description:
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        }),
      ]),
    ),
    scheduledAuditName: Type.Optional(
      Type.Intersect([
        ScheduledAuditNameSchema,
        Type.Any({ description: 'The name of the scheduled audit.' }),
      ]),
    ),
    scheduledAuditArn: Type.Optional(
      Type.Intersect([
        ScheduledAuditArnSchema,
        Type.Any({ description: 'The ARN of the scheduled audit.' }),
      ]),
    ),
  },
  { ref: 'DescribeScheduledAuditResponse' },
)

export type DescribeScheduledAuditResponse = Static<typeof DescribeScheduledAuditResponseSchema>

export const SecurityProfileDescriptionSchema = Type.String({
  ref: 'SecurityProfileDescription',
  pattern: '[\\p{Graph}\\x20]*',
  maxLength: 1000,
})

export type SecurityProfileDescription = Static<typeof SecurityProfileDescriptionSchema>

export const BehaviorsSchema = Type.Array(BehaviorSchema, { ref: 'Behaviors', maxItems: 100 })

export type Behaviors = Static<typeof BehaviorsSchema>

export const AlertTargetsSchema = Type.Record(Type.String(), AlertTargetSchema, {
  ref: 'AlertTargets',
})

export type AlertTargets = Static<typeof AlertTargetsSchema>

export const AdditionalMetricsToRetainListSchema = Type.Array(BehaviorMetricSchema, {
  ref: 'AdditionalMetricsToRetainList',
})

export type AdditionalMetricsToRetainList = Static<typeof AdditionalMetricsToRetainListSchema>

export const AdditionalMetricsToRetainV2ListSchema = Type.Array(MetricToRetainSchema, {
  ref: 'AdditionalMetricsToRetainV2List',
})

export type AdditionalMetricsToRetainV2List = Static<typeof AdditionalMetricsToRetainV2ListSchema>

export const DescribeSecurityProfileResponseSchema = Type.Object(
  {
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name of the security profile.' }),
      ]),
    ),
    securityProfileArn: Type.Optional(
      Type.Intersect([
        SecurityProfileArnSchema,
        Type.Any({ description: 'The ARN of the security profile.' }),
      ]),
    ),
    securityProfileDescription: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({
          description:
            'A description of the security profile (associated with the security profile when it was created or updated).',
        }),
      ]),
    ),
    behaviors: Type.Optional(
      Type.Intersect([
        BehaviorsSchema,
        Type.Any({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
      ]),
    ),
    alertTargets: Type.Optional(
      Type.Intersect([
        AlertTargetsSchema,
        Type.Any({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
      ]),
    ),
    additionalMetricsToRetain: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainListSchema,
        Type.Any({
          description:
            "<p> <i>Please use <a>DescribeSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
      ]),
    ),
    additionalMetricsToRetainV2: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainV2ListSchema,
        Type.Any({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here.",
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The version of the security profile. A new version is generated whenever the security profile is updated.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the security profile was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the security profile was last modified.' }),
      ]),
    ),
  },
  { ref: 'DescribeSecurityProfileResponse' },
)

export type DescribeSecurityProfileResponse = Static<typeof DescribeSecurityProfileResponseSchema>

export const StreamFilesSchema = Type.Array(StreamFileSchema, {
  ref: 'StreamFiles',
  minItems: 1,
  maxItems: 50,
})

export type StreamFiles = Static<typeof StreamFilesSchema>

export const StreamInfoSchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.Intersect([StreamIdSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    streamArn: Type.Optional(
      Type.Intersect([StreamArnSchema, Type.Any({ description: 'The stream ARN.' })]),
    ),
    streamVersion: Type.Optional(
      Type.Intersect([StreamVersionSchema, Type.Any({ description: 'The stream version.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'The description of the stream.' }),
      ]),
    ),
    files: Type.Optional(
      Type.Intersect([StreamFilesSchema, Type.Any({ description: 'The files to stream.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the stream was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the stream was last updated.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'An IAM role IoT assumes to access your S3 files.' }),
      ]),
    ),
  },
  { ref: 'StreamInfo', description: 'Information about a stream.' },
)

export type StreamInfo = Static<typeof StreamInfoSchema>

export const DescribeStreamResponseSchema = Type.Object(
  {
    streamInfo: Type.Optional(
      Type.Intersect([
        StreamInfoSchema,
        Type.Any({ description: 'Information about the stream.' }),
      ]),
    ),
  },
  { ref: 'DescribeStreamResponse' },
)

export type DescribeStreamResponse = Static<typeof DescribeStreamResponseSchema>

export const DescribeThingResponseSchema = Type.Object(
  {
    defaultClientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            "<p>The default MQTT client ID. For a typical device, the thing name is also used as the default MQTT client ID. Although we don’t require a mapping between a thing's registry name and its use of MQTT client IDs, certificates, or shadow state, we recommend that you choose a thing name and use it as the MQTT client ID for the registry and the Device Shadow service.</p> <p>This lets you better organize your IoT fleet without removing the flexibility of the underlying device certificate model or shadows.</p>",
        }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([ThingNameSchema, Type.Any({ description: 'The name of the thing.' })]),
    ),
    thingId: Type.Optional(
      Type.Intersect([
        ThingIdSchema,
        Type.Any({ description: 'The ID of the thing to describe.' }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing to describe.' }),
      ]),
    ),
    thingTypeName: Type.Optional(
      Type.Intersect([ThingTypeNameSchema, Type.Any({ description: 'The thing type name.' })]),
    ),
    attributes: Type.Optional(
      Type.Intersect([AttributesSchema, Type.Any({ description: 'The thing attributes.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            '<p>The current version of the thing record in the registry.</p> <note> <p>To avoid unintentional changes to the information in the registry, you can pass the version information in the <code>expectedVersion</code> parameter of the <code>UpdateThing</code> and <code>DeleteThing</code> calls.</p> </note>',
        }),
      ]),
    ),
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({ description: 'The name of the billing group the thing belongs to.' }),
      ]),
    ),
  },
  { ref: 'DescribeThingResponse', description: 'The output from the DescribeThing operation.' },
)

export type DescribeThingResponse = Static<typeof DescribeThingResponseSchema>

export const ThingGroupPropertiesSchema = Type.Object(
  {
    thingGroupDescription: Type.Optional(
      Type.Intersect([
        ThingGroupDescriptionSchema,
        Type.Any({ description: 'The thing group description.' }),
      ]),
    ),
    attributePayload: Type.Optional(
      Type.Intersect([
        AttributePayloadSchema,
        Type.Any({ description: 'The thing group attributes in JSON format.' }),
      ]),
    ),
  },
  { ref: 'ThingGroupProperties', description: 'Thing group properties.' },
)

export type ThingGroupProperties = Static<typeof ThingGroupPropertiesSchema>

export const GroupNameAndArnSchema = Type.Object(
  {
    groupName: Type.Optional(
      Type.Intersect([ThingGroupNameSchema, Type.Any({ description: 'The group name.' })]),
    ),
    groupArn: Type.Optional(
      Type.Intersect([ThingGroupArnSchema, Type.Any({ description: 'The group ARN.' })]),
    ),
  },
  { ref: 'GroupNameAndArn', description: 'The name and ARN of a group.' },
)

export type GroupNameAndArn = Static<typeof GroupNameAndArnSchema>

export const ThingGroupNameAndArnListSchema = Type.Array(GroupNameAndArnSchema, {
  ref: 'ThingGroupNameAndArnList',
})

export type ThingGroupNameAndArnList = Static<typeof ThingGroupNameAndArnListSchema>

export const ThingGroupMetadataSchema = Type.Object(
  {
    parentGroupName: Type.Optional(
      Type.Intersect([
        ThingGroupNameSchema,
        Type.Any({ description: 'The parent thing group name.' }),
      ]),
    ),
    rootToParentThingGroups: Type.Optional(
      Type.Intersect([
        ThingGroupNameAndArnListSchema,
        Type.Any({ description: 'The root parent thing group.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The UNIX timestamp of when the thing group was created.' }),
      ]),
    ),
  },
  { ref: 'ThingGroupMetadata', description: 'Thing group metadata.' },
)

export type ThingGroupMetadata = Static<typeof ThingGroupMetadataSchema>

export const DynamicGroupStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('BUILDING'), Type.Literal('REBUILDING')],
  { ref: 'DynamicGroupStatus' },
)

export type DynamicGroupStatus = Static<typeof DynamicGroupStatusSchema>

export const DescribeThingGroupResponseSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([
        ThingGroupNameSchema,
        Type.Any({ description: 'The name of the thing group.' }),
      ]),
    ),
    thingGroupId: Type.Optional(
      Type.Intersect([ThingGroupIdSchema, Type.Any({ description: 'The thing group ID.' })]),
    ),
    thingGroupArn: Type.Optional(
      Type.Intersect([ThingGroupArnSchema, Type.Any({ description: 'The thing group ARN.' })]),
    ),
    version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the thing group.' })]),
    ),
    thingGroupProperties: Type.Optional(
      Type.Intersect([
        ThingGroupPropertiesSchema,
        Type.Any({ description: 'The thing group properties.' }),
      ]),
    ),
    thingGroupMetadata: Type.Optional(
      Type.Intersect([
        ThingGroupMetadataSchema,
        Type.Any({ description: 'Thing group metadata.' }),
      ]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The dynamic thing group index name.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The dynamic thing group search query string.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([
        QueryVersionSchema,
        Type.Any({ description: 'The dynamic thing group query version.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DynamicGroupStatusSchema,
        Type.Any({ description: 'The dynamic thing group status.' }),
      ]),
    ),
  },
  { ref: 'DescribeThingGroupResponse' },
)

export type DescribeThingGroupResponse = Static<typeof DescribeThingGroupResponseSchema>

export const TaskIdSchema = Type.String({ ref: 'TaskId', maxLength: 40 })

export type TaskId = Static<typeof TaskIdSchema>

export const RegistryS3BucketNameSchema = Type.String({
  ref: 'RegistryS3BucketName',
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 3,
  maxLength: 256,
})

export type RegistryS3BucketName = Static<typeof RegistryS3BucketNameSchema>

export const RegistryS3KeyNameSchema = Type.String({
  ref: 'RegistryS3KeyName',
  pattern: "[a-zA-Z0-9!_.*'()-\\/]+",
  minLength: 1,
  maxLength: 1024,
})

export type RegistryS3KeyName = Static<typeof RegistryS3KeyNameSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Completed'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
    Type.Literal('Cancelling'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const DescribeThingRegistrationTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([TaskIdSchema, Type.Any({ description: 'The task ID.' })]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([CreationDateSchema, Type.Any({ description: 'The task creation date.' })]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({ description: 'The date when the task was last modified.' }),
      ]),
    ),
    templateBody: Type.Optional(
      Type.Intersect([TemplateBodySchema, Type.Any({ description: "The task's template." })]),
    ),
    inputFileBucket: Type.Optional(
      Type.Intersect([
        RegistryS3BucketNameSchema,
        Type.Any({ description: 'The S3 bucket that contains the input file.' }),
      ]),
    ),
    inputFileKey: Type.Optional(
      Type.Intersect([RegistryS3KeyNameSchema, Type.Any({ description: 'The input file key.' })]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The role ARN that grants access to the input file bucket.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The status of the bulk thing provisioning task.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([ErrorMessageSchema, Type.Any({ description: 'The message.' })]),
    ),
    successCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The number of things successfully provisioned.' }),
      ]),
    ),
    failureCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The number of things that failed to be provisioned.' }),
      ]),
    ),
    percentageProgress: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The progress of the bulk provisioning task expressed as a percentage.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeThingRegistrationTaskResponse' },
)

export type DescribeThingRegistrationTaskResponse = Static<
  typeof DescribeThingRegistrationTaskResponseSchema
>

export const ThingTypePropertiesSchema = Type.Object(
  {
    thingTypeDescription: Type.Optional(
      Type.Intersect([
        ThingTypeDescriptionSchema,
        Type.Any({ description: 'The description of the thing type.' }),
      ]),
    ),
    searchableAttributes: Type.Optional(
      Type.Intersect([
        SearchableAttributesSchema,
        Type.Any({ description: 'A list of searchable thing attribute names.' }),
      ]),
    ),
  },
  {
    ref: 'ThingTypeProperties',
    description:
      'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
  },
)

export type ThingTypeProperties = Static<typeof ThingTypePropertiesSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DeprecationDateSchema = Type.String({ ref: 'DeprecationDate', format: 'date-time' })

export type DeprecationDate = Static<typeof DeprecationDateSchema>

export const ThingTypeMetadataSchema = Type.Object(
  {
    deprecated: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether the thing type is deprecated. If <b>true</b>, no new things could be associated with this type.',
        }),
      ]),
    ),
    deprecationDate: Type.Optional(
      Type.Intersect([
        DeprecationDateSchema,
        Type.Any({ description: 'The date and time when the thing type was deprecated.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date and time when the thing type was created.' }),
      ]),
    ),
  },
  {
    ref: 'ThingTypeMetadata',
    description:
      'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when time was deprecated.',
  },
)

export type ThingTypeMetadata = Static<typeof ThingTypeMetadataSchema>

export const DescribeThingTypeResponseSchema = Type.Object(
  {
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({ description: 'The name of the thing type.' }),
      ]),
    ),
    thingTypeId: Type.Optional(
      Type.Intersect([ThingTypeIdSchema, Type.Any({ description: 'The thing type ID.' })]),
    ),
    thingTypeArn: Type.Optional(
      Type.Intersect([ThingTypeArnSchema, Type.Any({ description: 'The thing type ARN.' })]),
    ),
    thingTypeProperties: Type.Optional(
      Type.Intersect([
        ThingTypePropertiesSchema,
        Type.Any({
          description:
            'The ThingTypeProperties contains information about the thing type including description, and a list of searchable thing attribute names.',
        }),
      ]),
    ),
    thingTypeMetadata: Type.Optional(
      Type.Intersect([
        ThingTypeMetadataSchema,
        Type.Any({
          description:
            'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeThingTypeResponse',
    description: 'The output for the DescribeThingType operation.',
  },
)

export type DescribeThingTypeResponse = Static<typeof DescribeThingTypeResponseSchema>

export const DetachSecurityProfileResponseSchema = Type.Object(
  {},
  { ref: 'DetachSecurityProfileResponse' },
)

export type DetachSecurityProfileResponse = Static<typeof DetachSecurityProfileResponseSchema>

export const DetachThingPrincipalResponseSchema = Type.Object(
  {},
  {
    ref: 'DetachThingPrincipalResponse',
    description: 'The output from the DetachThingPrincipal operation.',
  },
)

export type DetachThingPrincipalResponse = Static<typeof DetachThingPrincipalResponseSchema>

export const ModelStatusSchema = Type.Union(
  [Type.Literal('PENDING_BUILD'), Type.Literal('ACTIVE'), Type.Literal('EXPIRED')],
  { ref: 'ModelStatus' },
)

export type ModelStatus = Static<typeof ModelStatusSchema>

export const DataCollectionPercentageSchema = Type.Number({
  ref: 'DataCollectionPercentage',
  minimum: 0,
  maximum: 100,
})

export type DataCollectionPercentage = Static<typeof DataCollectionPercentageSchema>

export const BehaviorModelTrainingSummarySchema = Type.Object(
  {
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: ' The name of the security profile. ' }),
      ]),
    ),
    behaviorName: Type.Optional(
      Type.Intersect([
        BehaviorNameSchema,
        Type.Any({ description: ' The name of the behavior. ' }),
      ]),
    ),
    trainingDataCollectionStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date a training model started collecting data. ' }),
      ]),
    ),
    modelStatus: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: ' The status of the behavior model. ' }),
      ]),
    ),
    datapointsCollectionPercentage: Type.Optional(
      Type.Intersect([
        DataCollectionPercentageSchema,
        Type.Any({ description: ' The percentage of datapoints collected. ' }),
      ]),
    ),
    lastModelRefreshDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date the model was last refreshed. ' }),
      ]),
    ),
  },
  {
    ref: 'BehaviorModelTrainingSummary',
    description: ' The summary of an ML Detect behavior model. ',
  },
)

export type BehaviorModelTrainingSummary = Static<typeof BehaviorModelTrainingSummarySchema>

export const BehaviorModelTrainingSummariesSchema = Type.Array(BehaviorModelTrainingSummarySchema, {
  ref: 'BehaviorModelTrainingSummaries',
})

export type BehaviorModelTrainingSummaries = Static<typeof BehaviorModelTrainingSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const GetBehaviorModelTrainingSummariesResponseSchema = Type.Object(
  {
    summaries: Type.Optional(
      Type.Intersect([
        BehaviorModelTrainingSummariesSchema,
        Type.Any({
          description:
            ' A list of all ML Detect behaviors and their model status for a given Security Profile. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
      ]),
    ),
  },
  { ref: 'GetBehaviorModelTrainingSummariesResponse' },
)

export type GetBehaviorModelTrainingSummariesResponse = Static<
  typeof GetBehaviorModelTrainingSummariesResponseSchema
>

export const BucketKeyValueSchema = Type.String({ ref: 'BucketKeyValue' })

export type BucketKeyValue = Static<typeof BucketKeyValueSchema>

export const BucketSchema = Type.Object(
  {
    keyValue: Type.Optional(
      Type.Intersect([
        BucketKeyValueSchema,
        Type.Any({ description: 'The value counted for the particular bucket.' }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The number of documents that have the value counted for the particular bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'Bucket',
    description: 'A count of documents that meets a specific aggregation criteria.',
  },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketsSchema = Type.Array(BucketSchema, { ref: 'Buckets' })

export type Buckets = Static<typeof BucketsSchema>

export const GetBucketsAggregationResponseSchema = Type.Object(
  {
    totalCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The total number of things that fit the query string criteria.' }),
      ]),
    ),
    buckets: Type.Optional(
      Type.Intersect([
        BucketsSchema,
        Type.Any({
          description:
            '<p>The main part of the response with a list of buckets. Each bucket contains a <code>keyValue</code> and a <code>count</code>.</p> <p> <code>keyValue</code>: The aggregation field value counted for the particular bucket.</p> <p> <code>count</code>: The number of documents that have that value.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetBucketsAggregationResponse' },
)

export type GetBucketsAggregationResponse = Static<typeof GetBucketsAggregationResponseSchema>

export const MaxBucketsSchema = Type.Integer({ ref: 'MaxBuckets', minimum: 1, maximum: 10000 })

export type MaxBuckets = Static<typeof MaxBucketsSchema>

export const TermsAggregationSchema = Type.Object(
  {
    maxBuckets: Type.Optional(
      Type.Intersect([
        MaxBucketsSchema,
        Type.Any({
          description: 'The number of buckets to return in the response. Default to 10.',
        }),
      ]),
    ),
  },
  {
    ref: 'TermsAggregation',
    description:
      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
  },
)

export type TermsAggregation = Static<typeof TermsAggregationSchema>

export const GetCardinalityResponseSchema = Type.Object(
  {
    cardinality: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The approximate count of unique values that match the query.' }),
      ]),
    ),
  },
  { ref: 'GetCardinalityResponse' },
)

export type GetCardinalityResponse = Static<typeof GetCardinalityResponseSchema>

export const EffectivePolicySchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The policy name.' })]),
    ),
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([PolicyDocumentSchema, Type.Any({ description: 'The IAM policy document.' })]),
    ),
  },
  {
    ref: 'EffectivePolicy',
    description: 'The policy that has the effect on the authorization results.',
  },
)

export type EffectivePolicy = Static<typeof EffectivePolicySchema>

export const EffectivePoliciesSchema = Type.Array(EffectivePolicySchema, {
  ref: 'EffectivePolicies',
})

export type EffectivePolicies = Static<typeof EffectivePoliciesSchema>

export const GetEffectivePoliciesResponseSchema = Type.Object(
  {
    effectivePolicies: Type.Optional(
      Type.Intersect([
        EffectivePoliciesSchema,
        Type.Any({ description: 'The effective policies.' }),
      ]),
    ),
  },
  { ref: 'GetEffectivePoliciesResponse' },
)

export type GetEffectivePoliciesResponse = Static<typeof GetEffectivePoliciesResponseSchema>

export const ThingIndexingModeSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('REGISTRY'), Type.Literal('REGISTRY_AND_SHADOW')],
  { ref: 'ThingIndexingMode' },
)

export type ThingIndexingMode = Static<typeof ThingIndexingModeSchema>

export const ThingConnectivityIndexingModeSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('STATUS')],
  { ref: 'ThingConnectivityIndexingMode' },
)

export type ThingConnectivityIndexingMode = Static<typeof ThingConnectivityIndexingModeSchema>

export const DeviceDefenderIndexingModeSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('VIOLATIONS')],
  { ref: 'DeviceDefenderIndexingMode' },
)

export type DeviceDefenderIndexingMode = Static<typeof DeviceDefenderIndexingModeSchema>

export const NamedShadowIndexingModeSchema = Type.Union([Type.Literal('OFF'), Type.Literal('ON')], {
  ref: 'NamedShadowIndexingMode',
})

export type NamedShadowIndexingMode = Static<typeof NamedShadowIndexingModeSchema>

export const FieldNameSchema = Type.String({ ref: 'FieldName' })

export type FieldName = Static<typeof FieldNameSchema>

export const FieldTypeSchema = Type.Union(
  [Type.Literal('Number'), Type.Literal('String'), Type.Literal('Boolean')],
  { ref: 'FieldType' },
)

export type FieldType = Static<typeof FieldTypeSchema>

export const FieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([FieldNameSchema, Type.Any({ description: 'The name of the field.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([FieldTypeSchema, Type.Any({ description: 'The data type of the field.' })]),
    ),
  },
  { ref: 'Field', description: 'Describes the name and data type at a field.' },
)

export type Field = Static<typeof FieldSchema>

export const FieldsSchema = Type.Array(FieldSchema, { ref: 'Fields' })

export type Fields = Static<typeof FieldsSchema>

export const ShadowNameSchema = Type.String({
  ref: 'ShadowName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 64,
})

export type ShadowName = Static<typeof ShadowNameSchema>

export const NamedShadowNamesFilterSchema = Type.Array(ShadowNameSchema, {
  ref: 'NamedShadowNamesFilter',
})

export type NamedShadowNamesFilter = Static<typeof NamedShadowNamesFilterSchema>

export const IndexingFilterSchema = Type.Object(
  {
    namedShadowNames: Type.Optional(
      Type.Intersect([
        NamedShadowNamesFilterSchema,
        Type.Any({
          description:
            'The shadow names that you select to index. The default maximum number of shadow names for indexing is 10. To increase the limit, see <a href="https://docs.aws.amazon.com/general/latest/gr/iot_device_management.html#fleet-indexing-limits">Amazon Web Services IoT Device Management Quotas</a> in the <i>Amazon Web Services General Reference</i>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IndexingFilter',
    description:
      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
  },
)

export type IndexingFilter = Static<typeof IndexingFilterSchema>

export const ThingIndexingConfigurationSchema = Type.Object(
  {
    thingIndexingMode: Type.Intersect([
      ThingIndexingModeSchema,
      Type.Any({
        description:
          '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
      }),
    ]),
    thingConnectivityIndexingMode: Type.Optional(
      Type.Intersect([
        ThingConnectivityIndexingModeSchema,
        Type.Any({
          description:
            '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
        }),
      ]),
    ),
    deviceDefenderIndexingMode: Type.Optional(
      Type.Intersect([
        DeviceDefenderIndexingModeSchema,
        Type.Any({
          description:
            '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
        }),
      ]),
    ),
    namedShadowIndexingMode: Type.Optional(
      Type.Intersect([
        NamedShadowIndexingModeSchema,
        Type.Any({
          description:
            '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
        }),
      ]),
    ),
    managedFields: Type.Optional(
      Type.Intersect([
        FieldsSchema,
        Type.Any({
          description:
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
        }),
      ]),
    ),
    customFields: Type.Optional(
      Type.Intersect([
        FieldsSchema,
        Type.Any({ description: 'Contains custom field names and their data type.' }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        IndexingFilterSchema,
        Type.Any({
          description:
            'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThingIndexingConfiguration',
    description:
      'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
  },
)

export type ThingIndexingConfiguration = Static<typeof ThingIndexingConfigurationSchema>

export const ThingGroupIndexingModeSchema = Type.Union([Type.Literal('OFF'), Type.Literal('ON')], {
  ref: 'ThingGroupIndexingMode',
})

export type ThingGroupIndexingMode = Static<typeof ThingGroupIndexingModeSchema>

export const ThingGroupIndexingConfigurationSchema = Type.Object(
  {
    thingGroupIndexingMode: Type.Intersect([
      ThingGroupIndexingModeSchema,
      Type.Any({ description: 'Thing group indexing mode.' }),
    ]),
    managedFields: Type.Optional(
      Type.Intersect([
        FieldsSchema,
        Type.Any({
          description:
            'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
        }),
      ]),
    ),
    customFields: Type.Optional(
      Type.Intersect([
        FieldsSchema,
        Type.Any({
          description:
            '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ThingGroupIndexingConfiguration', description: 'Thing group indexing configuration.' },
)

export type ThingGroupIndexingConfiguration = Static<typeof ThingGroupIndexingConfigurationSchema>

export const GetIndexingConfigurationResponseSchema = Type.Object(
  {
    thingIndexingConfiguration: Type.Optional(
      Type.Intersect([
        ThingIndexingConfigurationSchema,
        Type.Any({ description: 'Thing indexing configuration.' }),
      ]),
    ),
    thingGroupIndexingConfiguration: Type.Optional(
      Type.Intersect([
        ThingGroupIndexingConfigurationSchema,
        Type.Any({ description: 'The index configuration.' }),
      ]),
    ),
  },
  { ref: 'GetIndexingConfigurationResponse' },
)

export type GetIndexingConfigurationResponse = Static<typeof GetIndexingConfigurationResponseSchema>

export const GetJobDocumentResponseSchema = Type.Object(
  {
    document: Type.Optional(
      Type.Intersect([JobDocumentSchema, Type.Any({ description: 'The job document content.' })]),
    ),
  },
  { ref: 'GetJobDocumentResponse' },
)

export type GetJobDocumentResponse = Static<typeof GetJobDocumentResponseSchema>

export const GetLoggingOptionsResponseSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
      ]),
    ),
    logLevel: Type.Optional(
      Type.Intersect([LogLevelSchema, Type.Any({ description: 'The logging level.' })]),
    ),
  },
  {
    ref: 'GetLoggingOptionsResponse',
    description: 'The output from the GetLoggingOptions operation.',
  },
)

export type GetLoggingOptionsResponse = Static<typeof GetLoggingOptionsResponseSchema>

export const OTAUpdateDescriptionSchema = Type.String({
  ref: 'OTAUpdateDescription',
  pattern: '[^\\p{C}]+',
  maxLength: 2028,
})

export type OTAUpdateDescription = Static<typeof OTAUpdateDescriptionSchema>

export const TargetsSchema = Type.Array(TargetSchema, { ref: 'Targets', minItems: 1 })

export type Targets = Static<typeof TargetsSchema>

export const ProtocolsSchema = Type.Array(ProtocolSchema, {
  ref: 'Protocols',
  minItems: 1,
  maxItems: 2,
})

export type Protocols = Static<typeof ProtocolsSchema>

export const AwsJobExecutionsRolloutConfigSchema = Type.Object(
  {
    maximumPerMinute: Type.Optional(
      Type.Intersect([
        MaximumPerMinuteSchema,
        Type.Any({
          description: 'The maximum number of OTA update job executions started per minute.',
        }),
      ]),
    ),
    exponentialRate: Type.Optional(
      Type.Intersect([
        AwsJobExponentialRolloutRateSchema,
        Type.Any({
          description:
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsJobExecutionsRolloutConfig',
    description: 'Configuration for the rollout of OTA updates.',
  },
)

export type AwsJobExecutionsRolloutConfig = Static<typeof AwsJobExecutionsRolloutConfigSchema>

export const AwsJobPresignedUrlConfigSchema = Type.Object(
  {
    expiresInSec: Type.Optional(
      Type.Intersect([
        ExpiresInSecondsSchema,
        Type.Any({
          description:
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsJobPresignedUrlConfig',
    description:
      'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
  },
)

export type AwsJobPresignedUrlConfig = Static<typeof AwsJobPresignedUrlConfigSchema>

export const OTAUpdateFilesSchema = Type.Array(OTAUpdateFileSchema, {
  ref: 'OTAUpdateFiles',
  minItems: 1,
})

export type OTAUpdateFiles = Static<typeof OTAUpdateFilesSchema>

export const CodeSchema = Type.String({ ref: 'Code' })

export type Code = Static<typeof CodeSchema>

export const OTAUpdateErrorMessageSchema = Type.String({ ref: 'OTAUpdateErrorMessage' })

export type OTAUpdateErrorMessage = Static<typeof OTAUpdateErrorMessageSchema>

export const ErrorInfoSchema = Type.Object(
  {
    code: Type.Optional(Type.Intersect([CodeSchema, Type.Any({ description: 'The error code.' })])),
    message: Type.Optional(
      Type.Intersect([
        OTAUpdateErrorMessageSchema,
        Type.Any({ description: 'The error message.' }),
      ]),
    ),
  },
  { ref: 'ErrorInfo', description: 'Error information.' },
)

export type ErrorInfo = Static<typeof ErrorInfoSchema>

export const AdditionalParameterMapSchema = Type.Record(Type.String(), ValueSchema, {
  ref: 'AdditionalParameterMap',
})

export type AdditionalParameterMap = Static<typeof AdditionalParameterMapSchema>

export const OTAUpdateInfoSchema = Type.Object(
  {
    otaUpdateId: Type.Optional(
      Type.Intersect([OTAUpdateIdSchema, Type.Any({ description: 'The OTA update ID.' })]),
    ),
    otaUpdateArn: Type.Optional(
      Type.Intersect([OTAUpdateArnSchema, Type.Any({ description: 'The OTA update ARN.' })]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the OTA update was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the OTA update was last updated.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        OTAUpdateDescriptionSchema,
        Type.Any({ description: 'A description of the OTA update.' }),
      ]),
    ),
    targets: Type.Optional(
      Type.Intersect([TargetsSchema, Type.Any({ description: 'The targets of the OTA update.' })]),
    ),
    protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        }),
      ]),
    ),
    awsJobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        AwsJobExecutionsRolloutConfigSchema,
        Type.Any({ description: 'Configuration for the rollout of OTA updates.' }),
      ]),
    ),
    awsJobPresignedUrlConfig: Type.Optional(
      Type.Intersect([
        AwsJobPresignedUrlConfigSchema,
        Type.Any({
          description:
            'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
        }),
      ]),
    ),
    targetSelection: Type.Optional(
      Type.Intersect([
        TargetSelectionSchema,
        Type.Any({
          description:
            'Specifies whether the OTA update will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the OTA update (SNAPSHOT). If continuous, the OTA update may also be run on a thing when a change is detected in a target. For example, an OTA update will run on a thing when the thing is added to a target group, even after the OTA update was completed by all things originally in the group. ',
        }),
      ]),
    ),
    otaUpdateFiles: Type.Optional(
      Type.Intersect([
        OTAUpdateFilesSchema,
        Type.Any({ description: 'A list of files associated with the OTA update.' }),
      ]),
    ),
    otaUpdateStatus: Type.Optional(
      Type.Intersect([
        OTAUpdateStatusSchema,
        Type.Any({ description: 'The status of the OTA update.' }),
      ]),
    ),
    awsIotJobId: Type.Optional(
      Type.Intersect([
        AwsIotJobIdSchema,
        Type.Any({ description: 'The IoT job ID associated with the OTA update.' }),
      ]),
    ),
    awsIotJobArn: Type.Optional(
      Type.Intersect([
        AwsIotJobArnSchema,
        Type.Any({ description: 'The IoT job ARN associated with the OTA update.' }),
      ]),
    ),
    errorInfo: Type.Optional(
      Type.Intersect([
        ErrorInfoSchema,
        Type.Any({ description: 'Error information associated with the OTA update.' }),
      ]),
    ),
    additionalParameters: Type.Optional(
      Type.Intersect([
        AdditionalParameterMapSchema,
        Type.Any({ description: 'A collection of name/value pairs' }),
      ]),
    ),
  },
  { ref: 'OTAUpdateInfo', description: 'Information about an OTA update.' },
)

export type OTAUpdateInfo = Static<typeof OTAUpdateInfoSchema>

export const GetOTAUpdateResponseSchema = Type.Object(
  {
    otaUpdateInfo: Type.Optional(
      Type.Intersect([OTAUpdateInfoSchema, Type.Any({ description: 'The OTA update info.' })]),
    ),
  },
  { ref: 'GetOTAUpdateResponse' },
)

export type GetOTAUpdateResponse = Static<typeof GetOTAUpdateResponseSchema>

export const PercentSchema = Type.Number({ ref: 'Percent', minimum: 0, maximum: 100 })

export type Percent = Static<typeof PercentSchema>

export const PercentValueSchema = Type.Number({ ref: 'PercentValue' })

export type PercentValue = Static<typeof PercentValueSchema>

export const PercentPairSchema = Type.Object(
  {
    percent: Type.Optional(
      Type.Intersect([PercentSchema, Type.Any({ description: 'The percentile.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([
        PercentValueSchema,
        Type.Any({ description: 'The value of the percentile.' }),
      ]),
    ),
  },
  { ref: 'PercentPair', description: 'Describes the percentile and percentile value.' },
)

export type PercentPair = Static<typeof PercentPairSchema>

export const PercentilesSchema = Type.Array(PercentPairSchema, { ref: 'Percentiles' })

export type Percentiles = Static<typeof PercentilesSchema>

export const GetPercentilesResponseSchema = Type.Object(
  {
    percentiles: Type.Optional(
      Type.Intersect([
        PercentilesSchema,
        Type.Any({ description: 'The percentile values of the aggregated fields.' }),
      ]),
    ),
  },
  { ref: 'GetPercentilesResponse' },
)

export type GetPercentilesResponse = Static<typeof GetPercentilesResponseSchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The policy name.' })]),
    ),
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The JSON document that describes the policy.' }),
      ]),
    ),
    defaultVersionId: Type.Optional(
      Type.Intersect([
        PolicyVersionIdSchema,
        Type.Any({ description: 'The default policy version ID.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the policy was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the policy was last modified.' }),
      ]),
    ),
    generationId: Type.Optional(
      Type.Intersect([
        GenerationIdSchema,
        Type.Any({ description: 'The generation ID of the policy.' }),
      ]),
    ),
  },
  { ref: 'GetPolicyResponse', description: 'The output from the GetPolicy operation.' },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const GetPolicyVersionResponseSchema = Type.Object(
  {
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The policy name.' })]),
    ),
    policyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The JSON document that describes the policy.' }),
      ]),
    ),
    policyVersionId: Type.Optional(
      Type.Intersect([PolicyVersionIdSchema, Type.Any({ description: 'The policy version ID.' })]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({ description: 'Specifies whether the policy version is the default.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the policy was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the policy was last modified.' }),
      ]),
    ),
    generationId: Type.Optional(
      Type.Intersect([
        GenerationIdSchema,
        Type.Any({ description: 'The generation ID of the policy version.' }),
      ]),
    ),
  },
  {
    ref: 'GetPolicyVersionResponse',
    description: 'The output from the GetPolicyVersion operation.',
  },
)

export type GetPolicyVersionResponse = Static<typeof GetPolicyVersionResponseSchema>

export const RegistrationCodeSchema = Type.String({
  ref: 'RegistrationCode',
  pattern: '(0x)?[a-fA-F0-9]+',
  minLength: 64,
  maxLength: 64,
})

export type RegistrationCode = Static<typeof RegistrationCodeSchema>

export const GetRegistrationCodeResponseSchema = Type.Object(
  {
    registrationCode: Type.Optional(
      Type.Intersect([
        RegistrationCodeSchema,
        Type.Any({ description: 'The CA certificate registration code.' }),
      ]),
    ),
  },
  {
    ref: 'GetRegistrationCodeResponse',
    description: 'The output from the GetRegistrationCode operation.',
  },
)

export type GetRegistrationCodeResponse = Static<typeof GetRegistrationCodeResponseSchema>

export const AverageSchema = Type.Number({ ref: 'Average' })

export type Average = Static<typeof AverageSchema>

export const SumSchema = Type.Number({ ref: 'Sum' })

export type Sum = Static<typeof SumSchema>

export const MinimumSchema = Type.Number({ ref: 'Minimum' })

export type Minimum = Static<typeof MinimumSchema>

export const MaximumSchema = Type.Number({ ref: 'Maximum' })

export type Maximum = Static<typeof MaximumSchema>

export const SumOfSquaresSchema = Type.Number({ ref: 'SumOfSquares' })

export type SumOfSquares = Static<typeof SumOfSquaresSchema>

export const VarianceSchema = Type.Number({ ref: 'Variance' })

export type Variance = Static<typeof VarianceSchema>

export const StdDeviationSchema = Type.Number({ ref: 'StdDeviation' })

export type StdDeviation = Static<typeof StdDeviationSchema>

export const StatisticsSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'The count of things that match the query string criteria and contain a valid aggregation field value.',
        }),
      ]),
    ),
    average: Type.Optional(
      Type.Intersect([
        AverageSchema,
        Type.Any({ description: 'The average of the aggregated field values.' }),
      ]),
    ),
    sum: Type.Optional(
      Type.Intersect([
        SumSchema,
        Type.Any({ description: 'The sum of the aggregated field values.' }),
      ]),
    ),
    minimum: Type.Optional(
      Type.Intersect([
        MinimumSchema,
        Type.Any({ description: 'The minimum aggregated field value.' }),
      ]),
    ),
    maximum: Type.Optional(
      Type.Intersect([
        MaximumSchema,
        Type.Any({ description: 'The maximum aggregated field value.' }),
      ]),
    ),
    sumOfSquares: Type.Optional(
      Type.Intersect([
        SumOfSquaresSchema,
        Type.Any({ description: 'The sum of the squares of the aggregated field values.' }),
      ]),
    ),
    variance: Type.Optional(
      Type.Intersect([
        VarianceSchema,
        Type.Any({ description: 'The variance of the aggregated field values.' }),
      ]),
    ),
    stdDeviation: Type.Optional(
      Type.Intersect([
        StdDeviationSchema,
        Type.Any({ description: 'The standard deviation of the aggregated field values.' }),
      ]),
    ),
  },
  {
    ref: 'Statistics',
    description:
      'A map of key-value pairs for all supported statistics. For issues with missing or unexpected values for this API, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html"> Fleet indexing troubleshooting guide</a>.',
  },
)

export type Statistics = Static<typeof StatisticsSchema>

export const GetStatisticsResponseSchema = Type.Object(
  {
    statistics: Type.Optional(
      Type.Intersect([
        StatisticsSchema,
        Type.Any({
          description:
            'The statistics returned by the Fleet Indexing service based on the query and aggregation field.',
        }),
      ]),
    ),
  },
  { ref: 'GetStatisticsResponse' },
)

export type GetStatisticsResponse = Static<typeof GetStatisticsResponseSchema>

export const RuleArnSchema = Type.String({ ref: 'RuleArn' })

export type RuleArn = Static<typeof RuleArnSchema>

export const RuleNameSchema = Type.String({
  ref: 'RuleName',
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export type RuleName = Static<typeof RuleNameSchema>

export const TopicRuleSchema = Type.Object(
  {
    ruleName: Type.Optional(
      Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
    sql: Type.Optional(
      Type.Intersect([
        SQLSchema,
        Type.Any({
          description:
            'The SQL statement used to query the topic. When using a SQL query with multiple lines, be sure to escape the newline characters.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the rule.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtDateSchema,
        Type.Any({ description: 'The date and time the rule was created.' }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        ActionListSchema,
        Type.Any({ description: 'The actions associated with the rule.' }),
      ]),
    ),
    ruleDisabled: Type.Optional(
      Type.Intersect([
        IsDisabledSchema,
        Type.Any({ description: 'Specifies whether the rule is disabled.' }),
      ]),
    ),
    awsIotSqlVersion: Type.Optional(
      Type.Intersect([
        AwsIotSqlVersionSchema,
        Type.Any({
          description: 'The version of the SQL rules engine to use when evaluating the rule.',
        }),
      ]),
    ),
    errorAction: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'The action to perform when an error occurs.' }),
      ]),
    ),
  },
  { ref: 'TopicRule', description: 'Describes a rule.' },
)

export type TopicRule = Static<typeof TopicRuleSchema>

export const GetTopicRuleResponseSchema = Type.Object(
  {
    ruleArn: Type.Optional(
      Type.Intersect([RuleArnSchema, Type.Any({ description: 'The rule ARN.' })]),
    ),
    rule: Type.Optional(Type.Intersect([TopicRuleSchema, Type.Any({ description: 'The rule.' })])),
  },
  { ref: 'GetTopicRuleResponse', description: 'The output from the GetTopicRule operation.' },
)

export type GetTopicRuleResponse = Static<typeof GetTopicRuleResponseSchema>

export const GetTopicRuleDestinationResponseSchema = Type.Object(
  {
    topicRuleDestination: Type.Optional(
      Type.Intersect([
        TopicRuleDestinationSchema,
        Type.Any({ description: 'The topic rule destination.' }),
      ]),
    ),
  },
  { ref: 'GetTopicRuleDestinationResponse' },
)

export type GetTopicRuleDestinationResponse = Static<typeof GetTopicRuleDestinationResponseSchema>

export const DisableAllLogsSchema = Type.Boolean({ ref: 'DisableAllLogs' })

export type DisableAllLogs = Static<typeof DisableAllLogsSchema>

export const GetV2LoggingOptionsResponseSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({ description: 'The IAM role ARN IoT uses to write to your CloudWatch logs.' }),
      ]),
    ),
    defaultLogLevel: Type.Optional(
      Type.Intersect([LogLevelSchema, Type.Any({ description: 'The default log level.' })]),
    ),
    disableAllLogs: Type.Optional(
      Type.Intersect([DisableAllLogsSchema, Type.Any({ description: 'Disables all logs.' })]),
    ),
  },
  { ref: 'GetV2LoggingOptionsResponse' },
)

export type GetV2LoggingOptionsResponse = Static<typeof GetV2LoggingOptionsResponseSchema>

export const NotConfiguredExceptionSchema = Type.Any({ ref: 'NotConfiguredException' })

export type NotConfiguredException = Static<typeof NotConfiguredExceptionSchema>

export const DeviceDefenderThingNameSchema = Type.String({
  ref: 'DeviceDefenderThingName',
  minLength: 1,
  maxLength: 128,
})

export type DeviceDefenderThingName = Static<typeof DeviceDefenderThingNameSchema>

export const ViolationEventAdditionalInfoSchema = Type.Object(
  {
    confidenceLevel: Type.Optional(
      Type.Intersect([
        ConfidenceLevelSchema,
        Type.Any({
          description:
            ' The sensitivity of anomalous behavior evaluation. Can be <code>Low</code>, <code>Medium</code>, or <code>High</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ViolationEventAdditionalInfo', description: ' The details of a violation event. ' },
)

export type ViolationEventAdditionalInfo = Static<typeof ViolationEventAdditionalInfoSchema>

export const VerificationStateSchema = Type.Union(
  [
    Type.Literal('FALSE_POSITIVE'),
    Type.Literal('BENIGN_POSITIVE'),
    Type.Literal('TRUE_POSITIVE'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'VerificationState' },
)

export type VerificationState = Static<typeof VerificationStateSchema>

export const VerificationStateDescriptionSchema = Type.String({
  ref: 'VerificationStateDescription',
  pattern: '[^\\p{Cntrl}]*',
  maxLength: 1000,
})

export type VerificationStateDescription = Static<typeof VerificationStateDescriptionSchema>

export const ActiveViolationSchema = Type.Object(
  {
    violationId: Type.Optional(
      Type.Intersect([
        ViolationIdSchema,
        Type.Any({ description: 'The ID of the active violation.' }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        DeviceDefenderThingNameSchema,
        Type.Any({ description: 'The name of the thing responsible for the active violation.' }),
      ]),
    ),
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The security profile with the behavior is in violation.' }),
      ]),
    ),
    behavior: Type.Optional(
      Type.Intersect([
        BehaviorSchema,
        Type.Any({ description: 'The behavior that is being violated.' }),
      ]),
    ),
    lastViolationValue: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'The value of the metric (the measurement) that caused the most recent violation.',
        }),
      ]),
    ),
    violationEventAdditionalInfo: Type.Optional(
      Type.Intersect([
        ViolationEventAdditionalInfoSchema,
        Type.Any({ description: ' The details of a violation event. ' }),
      ]),
    ),
    verificationState: Type.Optional(
      Type.Intersect([
        VerificationStateSchema,
        Type.Any({ description: 'The verification state of the violation (detect alarm).' }),
      ]),
    ),
    verificationStateDescription: Type.Optional(
      Type.Intersect([
        VerificationStateDescriptionSchema,
        Type.Any({ description: 'The description of the verification state of the violation.' }),
      ]),
    ),
    lastViolationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the most recent violation occurred.' }),
      ]),
    ),
    violationStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the violation started.' }),
      ]),
    ),
  },
  {
    ref: 'ActiveViolation',
    description: 'Information about an active Device Defender security profile behavior violation.',
  },
)

export type ActiveViolation = Static<typeof ActiveViolationSchema>

export const ActiveViolationsSchema = Type.Array(ActiveViolationSchema, { ref: 'ActiveViolations' })

export type ActiveViolations = Static<typeof ActiveViolationsSchema>

export const ListActiveViolationsResponseSchema = Type.Object(
  {
    activeViolations: Type.Optional(
      Type.Intersect([
        ActiveViolationsSchema,
        Type.Any({ description: 'The list of active violations.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListActiveViolationsResponse' },
)

export type ListActiveViolationsResponse = Static<typeof ListActiveViolationsResponseSchema>

export const PolicySchema = Type.Object(
  {
    policyName: Type.Optional(
      Type.Intersect([PolicyNameSchema, Type.Any({ description: 'The policy name.' })]),
    ),
    policyArn: Type.Optional(
      Type.Intersect([PolicyArnSchema, Type.Any({ description: 'The policy ARN.' })]),
    ),
  },
  { ref: 'Policy', description: 'Describes an IoT policy.' },
)

export type Policy = Static<typeof PolicySchema>

export const PoliciesSchema = Type.Array(PolicySchema, { ref: 'Policies' })

export type Policies = Static<typeof PoliciesSchema>

export const MarkerSchema = Type.String({
  ref: 'Marker',
  pattern: '[A-Za-z0-9+/]+={0,2}',
  maxLength: 1024,
})

export type Marker = Static<typeof MarkerSchema>

export const ListAttachedPoliciesResponseSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([PoliciesSchema, Type.Any({ description: 'The policies.' })]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results, or ``null`` if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAttachedPoliciesResponse' },
)

export type ListAttachedPoliciesResponse = Static<typeof ListAttachedPoliciesResponseSchema>

export const AuditFindingsSchema = Type.Array(AuditFindingSchema, { ref: 'AuditFindings' })

export type AuditFindings = Static<typeof AuditFindingsSchema>

export const ListAuditFindingsResponseSchema = Type.Object(
  {
    findings: Type.Optional(
      Type.Intersect([
        AuditFindingsSchema,
        Type.Any({ description: 'The findings (results) of the audit.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAuditFindingsResponse' },
)

export type ListAuditFindingsResponse = Static<typeof ListAuditFindingsResponseSchema>

export const AuditMitigationActionsExecutionStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
    Type.Literal('SKIPPED'),
    Type.Literal('PENDING'),
  ],
  { ref: 'AuditMitigationActionsExecutionStatus' },
)

export type AuditMitigationActionsExecutionStatus = Static<
  typeof AuditMitigationActionsExecutionStatusSchema
>

export const AuditMitigationActionExecutionMetadataSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({
          description: 'The unique identifier for the task that applies the mitigation action.',
        }),
      ]),
    ),
    findingId: Type.Optional(
      Type.Intersect([
        FindingIdSchema,
        Type.Any({
          description:
            'The unique identifier for the findings to which the task and associated mitigation action are applied.',
        }),
      ]),
    ),
    actionName: Type.Optional(
      Type.Intersect([
        MitigationActionNameSchema,
        Type.Any({
          description: 'The friendly name of the mitigation action being applied by the task.',
        }),
      ]),
    ),
    actionId: Type.Optional(
      Type.Intersect([
        MitigationActionIdSchema,
        Type.Any({
          description: 'The unique identifier for the mitigation action being applied by the task.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsExecutionStatusSchema,
        Type.Any({ description: 'The current status of the task being executed.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the task was started.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the task was completed or canceled. Blank if the task is still running.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'If an error occurred, the code that indicates which type of error occurred.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'If an error occurred, a message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'AuditMitigationActionExecutionMetadata',
    description:
      'Returned by ListAuditMitigationActionsTask, this object contains information that describes a mitigation action that has been started.',
  },
)

export type AuditMitigationActionExecutionMetadata = Static<
  typeof AuditMitigationActionExecutionMetadataSchema
>

export const AuditMitigationActionExecutionMetadataListSchema = Type.Array(
  AuditMitigationActionExecutionMetadataSchema,
  { ref: 'AuditMitigationActionExecutionMetadataList' },
)

export type AuditMitigationActionExecutionMetadataList = Static<
  typeof AuditMitigationActionExecutionMetadataListSchema
>

export const ListAuditMitigationActionsExecutionsResponseSchema = Type.Object(
  {
    actionsExecutions: Type.Optional(
      Type.Intersect([
        AuditMitigationActionExecutionMetadataListSchema,
        Type.Any({
          description:
            'A set of task execution results based on the input parameters. Details include the mitigation action applied, start time, and task status.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListAuditMitigationActionsExecutionsResponse' },
)

export type ListAuditMitigationActionsExecutionsResponse = Static<
  typeof ListAuditMitigationActionsExecutionsResponseSchema
>

export const AuditMitigationActionsTaskMetadataSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({ description: 'The unique identifier for the task.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the audit mitigation actions task was started.',
        }),
      ]),
    ),
    taskStatus: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsTaskStatusSchema,
        Type.Any({ description: 'The current state of the audit mitigation actions task.' }),
      ]),
    ),
  },
  {
    ref: 'AuditMitigationActionsTaskMetadata',
    description:
      'Information about an audit mitigation actions task that is returned by <code>ListAuditMitigationActionsTasks</code>.',
  },
)

export type AuditMitigationActionsTaskMetadata = Static<
  typeof AuditMitigationActionsTaskMetadataSchema
>

export const AuditMitigationActionsTaskMetadataListSchema = Type.Array(
  AuditMitigationActionsTaskMetadataSchema,
  { ref: 'AuditMitigationActionsTaskMetadataList' },
)

export type AuditMitigationActionsTaskMetadataList = Static<
  typeof AuditMitigationActionsTaskMetadataListSchema
>

export const ListAuditMitigationActionsTasksResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([
        AuditMitigationActionsTaskMetadataListSchema,
        Type.Any({
          description: 'The collection of audit mitigation tasks that matched the filter criteria.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListAuditMitigationActionsTasksResponse' },
)

export type ListAuditMitigationActionsTasksResponse = Static<
  typeof ListAuditMitigationActionsTasksResponseSchema
>

export const AuditSuppressionSchema = Type.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
        }),
      ]),
    ),
    suppressIndefinitely: Type.Optional(
      Type.Intersect([
        SuppressIndefinitelySchema,
        Type.Any({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AuditDescriptionSchema,
        Type.Any({ description: ' The description of the audit suppression. ' }),
      ]),
    ),
  },
  {
    ref: 'AuditSuppression',
    description: ' Filters out specific findings of a Device Defender audit. ',
  },
)

export type AuditSuppression = Static<typeof AuditSuppressionSchema>

export const AuditSuppressionListSchema = Type.Array(AuditSuppressionSchema, {
  ref: 'AuditSuppressionList',
})

export type AuditSuppressionList = Static<typeof AuditSuppressionListSchema>

export const ListAuditSuppressionsResponseSchema = Type.Object(
  {
    suppressions: Type.Optional(
      Type.Intersect([
        AuditSuppressionListSchema,
        Type.Any({ description: ' List of audit suppressions. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAuditSuppressionsResponse' },
)

export type ListAuditSuppressionsResponse = Static<typeof ListAuditSuppressionsResponseSchema>

export const AuditTaskMetadataSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([AuditTaskIdSchema, Type.Any({ description: 'The ID of this audit.' })]),
    ),
    taskStatus: Type.Optional(
      Type.Intersect([
        AuditTaskStatusSchema,
        Type.Any({
          description:
            'The status of this audit. One of "IN_PROGRESS", "COMPLETED", "FAILED", or "CANCELED".',
        }),
      ]),
    ),
    taskType: Type.Optional(
      Type.Intersect([
        AuditTaskTypeSchema,
        Type.Any({
          description:
            'The type of this audit. One of "ON_DEMAND_AUDIT_TASK" or "SCHEDULED_AUDIT_TASK".',
        }),
      ]),
    ),
  },
  { ref: 'AuditTaskMetadata', description: 'The audits that were performed.' },
)

export type AuditTaskMetadata = Static<typeof AuditTaskMetadataSchema>

export const AuditTaskMetadataListSchema = Type.Array(AuditTaskMetadataSchema, {
  ref: 'AuditTaskMetadataList',
})

export type AuditTaskMetadataList = Static<typeof AuditTaskMetadataListSchema>

export const ListAuditTasksResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([
        AuditTaskMetadataListSchema,
        Type.Any({
          description: 'The audits that were performed during the specified time period.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAuditTasksResponse' },
)

export type ListAuditTasksResponse = Static<typeof ListAuditTasksResponseSchema>

export const AuthorizerSummarySchema = Type.Object(
  {
    authorizerName: Type.Optional(
      Type.Intersect([AuthorizerNameSchema, Type.Any({ description: 'The authorizer name.' })]),
    ),
    authorizerArn: Type.Optional(
      Type.Intersect([AuthorizerArnSchema, Type.Any({ description: 'The authorizer ARN.' })]),
    ),
  },
  { ref: 'AuthorizerSummary', description: 'The authorizer summary.' },
)

export type AuthorizerSummary = Static<typeof AuthorizerSummarySchema>

export const AuthorizersSchema = Type.Array(AuthorizerSummarySchema, { ref: 'Authorizers' })

export type Authorizers = Static<typeof AuthorizersSchema>

export const ListAuthorizersResponseSchema = Type.Object(
  {
    authorizers: Type.Optional(
      Type.Intersect([AuthorizersSchema, Type.Any({ description: 'The authorizers.' })]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'A marker used to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListAuthorizersResponse' },
)

export type ListAuthorizersResponse = Static<typeof ListAuthorizersResponseSchema>

export const BillingGroupNameAndArnListSchema = Type.Array(GroupNameAndArnSchema, {
  ref: 'BillingGroupNameAndArnList',
})

export type BillingGroupNameAndArnList = Static<typeof BillingGroupNameAndArnListSchema>

export const ListBillingGroupsResponseSchema = Type.Object(
  {
    billingGroups: Type.Optional(
      Type.Intersect([
        BillingGroupNameAndArnListSchema,
        Type.Any({ description: 'The list of billing groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListBillingGroupsResponse' },
)

export type ListBillingGroupsResponse = Static<typeof ListBillingGroupsResponseSchema>

export const CACertificateSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the CA certificate.' }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The ID of the CA certificate.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CACertificateStatusSchema,
        Type.Any({
          description:
            '<p>The status of the CA certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the CA certificate was created.' }),
      ]),
    ),
  },
  { ref: 'CACertificate', description: 'A CA certificate.' },
)

export type CACertificate = Static<typeof CACertificateSchema>

export const CACertificatesSchema = Type.Array(CACertificateSchema, { ref: 'CACertificates' })

export type CACertificates = Static<typeof CACertificatesSchema>

export const ListCACertificatesResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Intersect([
        CACertificatesSchema,
        Type.Any({
          description: 'The CA certificates registered in your Amazon Web Services account.',
        }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'The current position within the list of CA certificates.' }),
      ]),
    ),
  },
  {
    ref: 'ListCACertificatesResponse',
    description: 'The output from the ListCACertificates operation.',
  },
)

export type ListCACertificatesResponse = Static<typeof ListCACertificatesResponseSchema>

export const CertificateSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the certificate.' }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'The ID of the certificate. (The last part of the certificate ARN contains the certificate ID.)',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({
          description:
            '<p>The status of the certificate.</p> <p>The status value REGISTER_INACTIVE is deprecated and should not be used.</p>',
        }),
      ]),
    ),
    certificateMode: Type.Optional(
      Type.Intersect([
        CertificateModeSchema,
        Type.Any({
          description:
            "<p>The mode of the certificate.</p> <p> <code>DEFAULT</code>: A certificate in <code>DEFAULT</code> mode is either generated by Amazon Web Services IoT Core or registered with an issuer certificate authority (CA) in <code>DEFAULT</code> mode. Devices with certificates in <code>DEFAULT</code> mode aren't required to send the Server Name Indication (SNI) extension when connecting to Amazon Web Services IoT Core. However, to use features such as custom domains and VPC endpoints, we recommend that you use the SNI extension when connecting to Amazon Web Services IoT Core.</p> <p> <code>SNI_ONLY</code>: A certificate in <code>SNI_ONLY</code> mode is registered without an issuer CA. Devices with certificates in <code>SNI_ONLY</code> mode must send the SNI extension when connecting to Amazon Web Services IoT Core. </p>",
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time the certificate was created.' }),
      ]),
    ),
  },
  { ref: 'Certificate', description: 'Information about a certificate.' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificatesSchema = Type.Array(CertificateSchema, { ref: 'Certificates' })

export type Certificates = Static<typeof CertificatesSchema>

export const ListCertificatesResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Intersect([
        CertificatesSchema,
        Type.Any({ description: 'The descriptions of the certificates.' }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificatesResponse', description: 'The output of the ListCertificates operation.' },
)

export type ListCertificatesResponse = Static<typeof ListCertificatesResponseSchema>

export const ListCertificatesByCAResponseSchema = Type.Object(
  {
    certificates: Type.Optional(
      Type.Intersect([
        CertificatesSchema,
        Type.Any({
          description: 'The device certificates signed by the specified CA certificate.',
        }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListCertificatesByCAResponse',
    description: 'The output of the ListCertificatesByCA operation.',
  },
)

export type ListCertificatesByCAResponse = Static<typeof ListCertificatesByCAResponseSchema>

export const MetricNamesSchema = Type.Array(MetricNameSchema, { ref: 'MetricNames' })

export type MetricNames = Static<typeof MetricNamesSchema>

export const ListCustomMetricsResponseSchema = Type.Object(
  {
    metricNames: Type.Optional(
      Type.Intersect([
        MetricNamesSchema,
        Type.Any({ description: ' The name of the custom metric. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomMetricsResponse' },
)

export type ListCustomMetricsResponse = Static<typeof ListCustomMetricsResponseSchema>

export const DetectMitigationActionExecutionStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCESSFUL'),
    Type.Literal('FAILED'),
    Type.Literal('SKIPPED'),
  ],
  { ref: 'DetectMitigationActionExecutionStatus' },
)

export type DetectMitigationActionExecutionStatus = Static<
  typeof DetectMitigationActionExecutionStatusSchema
>

export const DetectMitigationActionExecutionErrorCodeSchema = Type.String({
  ref: 'DetectMitigationActionExecutionErrorCode',
})

export type DetectMitigationActionExecutionErrorCode = Static<
  typeof DetectMitigationActionExecutionErrorCodeSchema
>

export const DetectMitigationActionExecutionSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({ description: ' The unique identifier of the task. ' }),
      ]),
    ),
    violationId: Type.Optional(
      Type.Intersect([
        ViolationIdSchema,
        Type.Any({ description: ' The unique identifier of the violation. ' }),
      ]),
    ),
    actionName: Type.Optional(
      Type.Intersect([
        MitigationActionNameSchema,
        Type.Any({
          description: ' The friendly name that uniquely identifies the mitigation action. ',
        }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        DeviceDefenderThingNameSchema,
        Type.Any({ description: ' The name of the thing. ' }),
      ]),
    ),
    executionStartDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date a mitigation action was started. ' }),
      ]),
    ),
    executionEndDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date a mitigation action ended. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DetectMitigationActionExecutionStatusSchema,
        Type.Any({ description: ' The status of a mitigation action. ' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        DetectMitigationActionExecutionErrorCodeSchema,
        Type.Any({ description: ' The error code of a mitigation action. ' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: ' The message of a mitigation action. ' }),
      ]),
    ),
  },
  {
    ref: 'DetectMitigationActionExecution',
    description: ' Describes which mitigation actions should be executed. ',
  },
)

export type DetectMitigationActionExecution = Static<typeof DetectMitigationActionExecutionSchema>

export const DetectMitigationActionExecutionListSchema = Type.Array(
  DetectMitigationActionExecutionSchema,
  { ref: 'DetectMitigationActionExecutionList' },
)

export type DetectMitigationActionExecutionList = Static<
  typeof DetectMitigationActionExecutionListSchema
>

export const ListDetectMitigationActionsExecutionsResponseSchema = Type.Object(
  {
    actionsExecutions: Type.Optional(
      Type.Intersect([
        DetectMitigationActionExecutionListSchema,
        Type.Any({ description: ' List of actions executions. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectMitigationActionsExecutionsResponse' },
)

export type ListDetectMitigationActionsExecutionsResponse = Static<
  typeof ListDetectMitigationActionsExecutionsResponseSchema
>

export const DetectMitigationActionsTaskSummaryListSchema = Type.Array(
  DetectMitigationActionsTaskSummarySchema,
  { ref: 'DetectMitigationActionsTaskSummaryList' },
)

export type DetectMitigationActionsTaskSummaryList = Static<
  typeof DetectMitigationActionsTaskSummaryListSchema
>

export const ListDetectMitigationActionsTasksResponseSchema = Type.Object(
  {
    tasks: Type.Optional(
      Type.Intersect([
        DetectMitigationActionsTaskSummaryListSchema,
        Type.Any({
          description:
            ' The collection of ML Detect mitigation tasks that matched the filter criteria. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDetectMitigationActionsTasksResponse' },
)

export type ListDetectMitigationActionsTasksResponse = Static<
  typeof ListDetectMitigationActionsTasksResponseSchema
>

export const DimensionNamesSchema = Type.Array(DimensionNameSchema, { ref: 'DimensionNames' })

export type DimensionNames = Static<typeof DimensionNamesSchema>

export const ListDimensionsResponseSchema = Type.Object(
  {
    dimensionNames: Type.Optional(
      Type.Intersect([
        DimensionNamesSchema,
        Type.Any({
          description:
            'A list of the names of the defined dimensions. Use <code>DescribeDimension</code> to get details for a dimension.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDimensionsResponse' },
)

export type ListDimensionsResponse = Static<typeof ListDimensionsResponseSchema>

export const DomainConfigurationSummarySchema = Type.Object(
  {
    domainConfigurationName: Type.Optional(
      Type.Intersect([
        ReservedDomainConfigurationNameSchema,
        Type.Any({
          description:
            'The name of the domain configuration. This value must be unique to a region.',
        }),
      ]),
    ),
    domainConfigurationArn: Type.Optional(
      Type.Intersect([
        DomainConfigurationArnSchema,
        Type.Any({ description: 'The ARN of the domain configuration.' }),
      ]),
    ),
    serviceType: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({ description: 'The type of service delivered by the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'DomainConfigurationSummary',
    description:
      '<p>The summary of a domain configuration. A domain configuration specifies custom IoT-specific information about a domain. A domain configuration can be associated with an Amazon Web Services-managed domain (for example, dbc123defghijk.iot.us-west-2.amazonaws.com), a customer managed domain, or a default endpoint.</p> <ul> <li> <p>Data</p> </li> <li> <p>Jobs</p> </li> <li> <p>CredentialProvider</p> </li> </ul>',
  },
)

export type DomainConfigurationSummary = Static<typeof DomainConfigurationSummarySchema>

export const DomainConfigurationsSchema = Type.Array(DomainConfigurationSummarySchema, {
  ref: 'DomainConfigurations',
})

export type DomainConfigurations = Static<typeof DomainConfigurationsSchema>

export const ListDomainConfigurationsResponseSchema = Type.Object(
  {
    domainConfigurations: Type.Optional(
      Type.Intersect([
        DomainConfigurationsSchema,
        Type.Any({
          description:
            "A list of objects that contain summary information about the user's domain configurations.",
        }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'The marker for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListDomainConfigurationsResponse' },
)

export type ListDomainConfigurationsResponse = Static<typeof ListDomainConfigurationsResponseSchema>

export const FleetMetricNameAndArnSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([FleetMetricNameSchema, Type.Any({ description: 'The fleet metric name.' })]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([FleetMetricArnSchema, Type.Any({ description: 'The fleet metric ARN.' })]),
    ),
  },
  { ref: 'FleetMetricNameAndArn', description: 'The name and ARN of a fleet metric.' },
)

export type FleetMetricNameAndArn = Static<typeof FleetMetricNameAndArnSchema>

export const FleetMetricNameAndArnListSchema = Type.Array(FleetMetricNameAndArnSchema, {
  ref: 'FleetMetricNameAndArnList',
})

export type FleetMetricNameAndArnList = Static<typeof FleetMetricNameAndArnListSchema>

export const ListFleetMetricsResponseSchema = Type.Object(
  {
    fleetMetrics: Type.Optional(
      Type.Intersect([
        FleetMetricNameAndArnListSchema,
        Type.Any({ description: 'The list of fleet metrics objects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Will not be returned if the operation has returned all results.',
        }),
      ]),
    ),
  },
  { ref: 'ListFleetMetricsResponse' },
)

export type ListFleetMetricsResponse = Static<typeof ListFleetMetricsResponseSchema>

export const IndexNamesListSchema = Type.Array(IndexNameSchema, { ref: 'IndexNamesList' })

export type IndexNamesList = Static<typeof IndexNamesListSchema>

export const ListIndicesResponseSchema = Type.Object(
  {
    indexNames: Type.Optional(
      Type.Intersect([IndexNamesListSchema, Type.Any({ description: 'The index names.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListIndicesResponse' },
)

export type ListIndicesResponse = Static<typeof ListIndicesResponseSchema>

export const RetryAttemptSchema = Type.Integer({ ref: 'RetryAttempt' })

export type RetryAttempt = Static<typeof RetryAttemptSchema>

export const JobExecutionSummarySchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        JobExecutionStatusSchema,
        Type.Any({ description: 'The status of the job execution.' }),
      ]),
    ),
    queuedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job execution was queued.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job execution started.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description:
            'The time, in seconds since the epoch, when the job execution was last updated.',
        }),
      ]),
    ),
    executionNumber: Type.Optional(
      Type.Intersect([
        ExecutionNumberSchema,
        Type.Any({
          description:
            'A string (consisting of the digits "0" through "9") which identifies this particular job execution on this particular device. It can be used later in commands which return or update job execution information.',
        }),
      ]),
    ),
    retryAttempt: Type.Optional(
      Type.Intersect([
        RetryAttemptSchema,
        Type.Any({
          description:
            'The number that indicates how many retry attempts have been completed for this job on this device.',
        }),
      ]),
    ),
  },
  { ref: 'JobExecutionSummary', description: 'The job execution summary.' },
)

export type JobExecutionSummary = Static<typeof JobExecutionSummarySchema>

export const JobExecutionSummaryForJobSchema = Type.Object(
  {
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing on which the job execution is running.' }),
      ]),
    ),
    jobExecutionSummary: Type.Optional(
      Type.Intersect([
        JobExecutionSummarySchema,
        Type.Any({ description: 'Contains a subset of information about a job execution.' }),
      ]),
    ),
  },
  {
    ref: 'JobExecutionSummaryForJob',
    description: 'Contains a summary of information about job executions for a specific job.',
  },
)

export type JobExecutionSummaryForJob = Static<typeof JobExecutionSummaryForJobSchema>

export const JobExecutionSummaryForJobListSchema = Type.Array(JobExecutionSummaryForJobSchema, {
  ref: 'JobExecutionSummaryForJobList',
})

export type JobExecutionSummaryForJobList = Static<typeof JobExecutionSummaryForJobListSchema>

export const ListJobExecutionsForJobResponseSchema = Type.Object(
  {
    executionSummaries: Type.Optional(
      Type.Intersect([
        JobExecutionSummaryForJobListSchema,
        Type.Any({ description: 'A list of job execution summaries.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobExecutionsForJobResponse' },
)

export type ListJobExecutionsForJobResponse = Static<typeof ListJobExecutionsForJobResponseSchema>

export const JobExecutionSummaryForThingSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    jobExecutionSummary: Type.Optional(
      Type.Intersect([
        JobExecutionSummarySchema,
        Type.Any({ description: 'Contains a subset of information about a job execution.' }),
      ]),
    ),
  },
  { ref: 'JobExecutionSummaryForThing', description: 'The job execution summary for a thing.' },
)

export type JobExecutionSummaryForThing = Static<typeof JobExecutionSummaryForThingSchema>

export const JobExecutionSummaryForThingListSchema = Type.Array(JobExecutionSummaryForThingSchema, {
  ref: 'JobExecutionSummaryForThingList',
})

export type JobExecutionSummaryForThingList = Static<typeof JobExecutionSummaryForThingListSchema>

export const ListJobExecutionsForThingResponseSchema = Type.Object(
  {
    executionSummaries: Type.Optional(
      Type.Intersect([
        JobExecutionSummaryForThingListSchema,
        Type.Any({ description: 'A list of job execution summaries.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobExecutionsForThingResponse' },
)

export type ListJobExecutionsForThingResponse = Static<
  typeof ListJobExecutionsForThingResponseSchema
>

export const JobTemplateSummarySchema = Type.Object(
  {
    jobTemplateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template.' }),
      ]),
    ),
    jobTemplateId: Type.Optional(
      Type.Intersect([
        JobTemplateIdSchema,
        Type.Any({ description: 'The unique identifier of the job template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A description of the job template.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job template was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobTemplateSummary',
    description: 'An object that contains information about the job template.',
  },
)

export type JobTemplateSummary = Static<typeof JobTemplateSummarySchema>

export const JobTemplateSummaryListSchema = Type.Array(JobTemplateSummarySchema, {
  ref: 'JobTemplateSummaryList',
})

export type JobTemplateSummaryList = Static<typeof JobTemplateSummaryListSchema>

export const ListJobTemplatesResponseSchema = Type.Object(
  {
    jobTemplates: Type.Optional(
      Type.Intersect([
        JobTemplateSummaryListSchema,
        Type.Any({
          description: 'A list of objects that contain information about the job templates.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobTemplatesResponse' },
)

export type ListJobTemplatesResponse = Static<typeof ListJobTemplatesResponseSchema>

export const JobSummarySchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([JobArnSchema, Type.Any({ description: 'The job ARN.' })]),
    ),
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: 'The unique identifier you assigned to this job when it was created.',
        }),
      ]),
    ),
    thingGroupId: Type.Optional(
      Type.Intersect([ThingGroupIdSchema, Type.Any({ description: 'The ID of the thing group.' })]),
    ),
    targetSelection: Type.Optional(
      Type.Intersect([
        TargetSelectionSchema,
        Type.Any({
          description:
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([JobStatusSchema, Type.Any({ description: 'The job summary status.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job was created.',
        }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The time, in seconds since the epoch, when the job was last updated.',
        }),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The time, in seconds since the epoch, when the job completed.' }),
      ]),
    ),
    isConcurrent: Type.Optional(
      Type.Intersect([
        BooleanWrapperObjectSchema,
        Type.Any({
          description:
            'Indicates whether a job is concurrent. Will be true when a job is rolling out new job executions or canceling previously created executions, otherwise false.',
        }),
      ]),
    ),
  },
  { ref: 'JobSummary', description: 'The job summary.' },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const JobSummaryListSchema = Type.Array(JobSummarySchema, { ref: 'JobSummaryList' })

export type JobSummaryList = Static<typeof JobSummaryListSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([JobSummaryListSchema, Type.Any({ description: 'A list of jobs.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResponse' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const ManagedJobTemplateSummarySchema = Type.Object(
  {
    templateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for a managed template.' }),
      ]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        ManagedJobTemplateNameSchema,
        Type.Any({ description: 'The unique Name for a managed template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'The description for a managed template.' }),
      ]),
    ),
    environments: Type.Optional(
      Type.Intersect([
        EnvironmentsSchema,
        Type.Any({
          description: 'A list of environments that are supported with the managed job template.',
        }),
      ]),
    ),
    templateVersion: Type.Optional(
      Type.Intersect([
        ManagedTemplateVersionSchema,
        Type.Any({ description: 'The version for a managed template.' }),
      ]),
    ),
  },
  {
    ref: 'ManagedJobTemplateSummary',
    description: 'An object that contains information about the managed template.',
  },
)

export type ManagedJobTemplateSummary = Static<typeof ManagedJobTemplateSummarySchema>

export const ManagedJobTemplatesSummaryListSchema = Type.Array(ManagedJobTemplateSummarySchema, {
  ref: 'ManagedJobTemplatesSummaryList',
})

export type ManagedJobTemplatesSummaryList = Static<typeof ManagedJobTemplatesSummaryListSchema>

export const ListManagedJobTemplatesResponseSchema = Type.Object(
  {
    managedJobTemplates: Type.Optional(
      Type.Intersect([
        ManagedJobTemplatesSummaryListSchema,
        Type.Any({ description: 'A list of managed job templates that are returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListManagedJobTemplatesResponse' },
)

export type ListManagedJobTemplatesResponse = Static<typeof ListManagedJobTemplatesResponseSchema>

export const MetricDatumSchema = Type.Object(
  {
    timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the metric value was reported.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value reported for the metric.' }),
      ]),
    ),
  },
  { ref: 'MetricDatum', description: 'A metric.' },
)

export type MetricDatum = Static<typeof MetricDatumSchema>

export const MetricDatumListSchema = Type.Array(MetricDatumSchema, { ref: 'MetricDatumList' })

export type MetricDatumList = Static<typeof MetricDatumListSchema>

export const ListMetricValuesResponseSchema = Type.Object(
  {
    metricDatumList: Type.Optional(
      Type.Intersect([
        MetricDatumListSchema,
        Type.Any({
          description:
            'The data the thing reports for the metric during the specified time period.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricValuesResponse' },
)

export type ListMetricValuesResponse = Static<typeof ListMetricValuesResponseSchema>

export const MitigationActionIdentifierSchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([
        MitigationActionNameSchema,
        Type.Any({ description: 'The friendly name of the mitigation action.' }),
      ]),
    ),
    actionArn: Type.Optional(
      Type.Intersect([
        MitigationActionArnSchema,
        Type.Any({ description: 'The IAM role ARN used to apply this mitigation action.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when this mitigation action was created.' }),
      ]),
    ),
  },
  {
    ref: 'MitigationActionIdentifier',
    description:
      'Information that identifies a mitigation action. This information is returned by ListMitigationActions.',
  },
)

export type MitigationActionIdentifier = Static<typeof MitigationActionIdentifierSchema>

export const MitigationActionIdentifierListSchema = Type.Array(MitigationActionIdentifierSchema, {
  ref: 'MitigationActionIdentifierList',
})

export type MitigationActionIdentifierList = Static<typeof MitigationActionIdentifierListSchema>

export const ListMitigationActionsResponseSchema = Type.Object(
  {
    actionIdentifiers: Type.Optional(
      Type.Intersect([
        MitigationActionIdentifierListSchema,
        Type.Any({ description: 'A set of actions that matched the specified filter criteria.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListMitigationActionsResponse' },
)

export type ListMitigationActionsResponse = Static<typeof ListMitigationActionsResponseSchema>

export const OTAUpdateSummarySchema = Type.Object(
  {
    otaUpdateId: Type.Optional(
      Type.Intersect([OTAUpdateIdSchema, Type.Any({ description: 'The OTA update ID.' })]),
    ),
    otaUpdateArn: Type.Optional(
      Type.Intersect([OTAUpdateArnSchema, Type.Any({ description: 'The OTA update ARN.' })]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the OTA update was created.' }),
      ]),
    ),
  },
  { ref: 'OTAUpdateSummary', description: 'An OTA update summary.' },
)

export type OTAUpdateSummary = Static<typeof OTAUpdateSummarySchema>

export const OTAUpdatesSummarySchema = Type.Array(OTAUpdateSummarySchema, {
  ref: 'OTAUpdatesSummary',
})

export type OTAUpdatesSummary = Static<typeof OTAUpdatesSummarySchema>

export const ListOTAUpdatesResponseSchema = Type.Object(
  {
    otaUpdates: Type.Optional(
      Type.Intersect([
        OTAUpdatesSummarySchema,
        Type.Any({ description: 'A list of OTA update jobs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token to use to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListOTAUpdatesResponse' },
)

export type ListOTAUpdatesResponse = Static<typeof ListOTAUpdatesResponseSchema>

export const OutgoingCertificateSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([CertificateArnSchema, Type.Any({ description: 'The certificate ARN.' })]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([CertificateIdSchema, Type.Any({ description: 'The certificate ID.' })]),
    ),
    transferredTo: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description: 'The Amazon Web Services account to which the transfer was made.',
        }),
      ]),
    ),
    transferDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date the transfer was initiated.' }),
      ]),
    ),
    transferMessage: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'The transfer message.' })]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([DateTypeSchema, Type.Any({ description: 'The certificate creation date.' })]),
    ),
  },
  {
    ref: 'OutgoingCertificate',
    description: 'A certificate that has been transferred but not yet accepted.',
  },
)

export type OutgoingCertificate = Static<typeof OutgoingCertificateSchema>

export const OutgoingCertificatesSchema = Type.Array(OutgoingCertificateSchema, {
  ref: 'OutgoingCertificates',
})

export type OutgoingCertificates = Static<typeof OutgoingCertificatesSchema>

export const ListOutgoingCertificatesResponseSchema = Type.Object(
  {
    outgoingCertificates: Type.Optional(
      Type.Intersect([
        OutgoingCertificatesSchema,
        Type.Any({
          description: 'The certificates that are being transferred but not yet accepted.',
        }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'The marker for the next set of results.' }),
      ]),
    ),
  },
  {
    ref: 'ListOutgoingCertificatesResponse',
    description: 'The output from the ListOutgoingCertificates operation.',
  },
)

export type ListOutgoingCertificatesResponse = Static<typeof ListOutgoingCertificatesResponseSchema>

export const ListPoliciesResponseSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({ description: 'The descriptions of the policies.' }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesResponse', description: 'The output from the ListPolicies operation.' },
)

export type ListPoliciesResponse = Static<typeof ListPoliciesResponseSchema>

export const PrincipalArnSchema = Type.String({ ref: 'PrincipalArn' })

export type PrincipalArn = Static<typeof PrincipalArnSchema>

export const PrincipalsSchema = Type.Array(PrincipalArnSchema, { ref: 'Principals' })

export type Principals = Static<typeof PrincipalsSchema>

export const ListPolicyPrincipalsResponseSchema = Type.Object(
  {
    principals: Type.Optional(
      Type.Intersect([
        PrincipalsSchema,
        Type.Any({ description: 'The descriptions of the principals.' }),
      ]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPolicyPrincipalsResponse',
    description: 'The output from the ListPolicyPrincipals operation.',
  },
)

export type ListPolicyPrincipalsResponse = Static<typeof ListPolicyPrincipalsResponseSchema>

export const PolicyVersionSchema = Type.Object(
  {
    versionId: Type.Optional(
      Type.Intersect([PolicyVersionIdSchema, Type.Any({ description: 'The policy version ID.' })]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({ description: 'Specifies whether the policy version is the default.' }),
      ]),
    ),
    createDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date and time the policy was created.' }),
      ]),
    ),
  },
  { ref: 'PolicyVersion', description: 'Describes a policy version.' },
)

export type PolicyVersion = Static<typeof PolicyVersionSchema>

export const PolicyVersionsSchema = Type.Array(PolicyVersionSchema, { ref: 'PolicyVersions' })

export type PolicyVersions = Static<typeof PolicyVersionsSchema>

export const ListPolicyVersionsResponseSchema = Type.Object(
  {
    policyVersions: Type.Optional(
      Type.Intersect([PolicyVersionsSchema, Type.Any({ description: 'The policy versions.' })]),
    ),
  },
  {
    ref: 'ListPolicyVersionsResponse',
    description: 'The output from the ListPolicyVersions operation.',
  },
)

export type ListPolicyVersionsResponse = Static<typeof ListPolicyVersionsResponseSchema>

export const ListPrincipalPoliciesResponseSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([PoliciesSchema, Type.Any({ description: 'The policies.' })]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'The marker for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPrincipalPoliciesResponse',
    description: 'The output from the ListPrincipalPolicies operation.',
  },
)

export type ListPrincipalPoliciesResponse = Static<typeof ListPrincipalPoliciesResponseSchema>

export const ThingNameListSchema = Type.Array(ThingNameSchema, { ref: 'ThingNameList' })

export type ThingNameList = Static<typeof ThingNameListSchema>

export const ListPrincipalThingsResponseSchema = Type.Object(
  {
    things: Type.Optional(
      Type.Intersect([ThingNameListSchema, Type.Any({ description: 'The things.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPrincipalThingsResponse',
    description: 'The output from the ListPrincipalThings operation.',
  },
)

export type ListPrincipalThingsResponse = Static<typeof ListPrincipalThingsResponseSchema>

export const ProvisioningTemplateVersionSummarySchema = Type.Object(
  {
    versionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The ID of the fleet provisioning template version.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the provisioning template version was created' }),
      ]),
    ),
    isDefaultVersion: Type.Optional(
      Type.Intersect([
        IsDefaultVersionSchema,
        Type.Any({
          description:
            'True if the provisioning template version is the default version, otherwise false.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningTemplateVersionSummary',
    description: 'A summary of information about a fleet provision template version.',
  },
)

export type ProvisioningTemplateVersionSummary = Static<
  typeof ProvisioningTemplateVersionSummarySchema
>

export const ProvisioningTemplateVersionListingSchema = Type.Array(
  ProvisioningTemplateVersionSummarySchema,
  { ref: 'ProvisioningTemplateVersionListing' },
)

export type ProvisioningTemplateVersionListing = Static<
  typeof ProvisioningTemplateVersionListingSchema
>

export const ListProvisioningTemplateVersionsResponseSchema = Type.Object(
  {
    versions: Type.Optional(
      Type.Intersect([
        ProvisioningTemplateVersionListingSchema,
        Type.Any({ description: 'The list of provisioning template versions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListProvisioningTemplateVersionsResponse' },
)

export type ListProvisioningTemplateVersionsResponse = Static<
  typeof ListProvisioningTemplateVersionsResponseSchema
>

export const ProvisioningTemplateSummarySchema = Type.Object(
  {
    templateArn: Type.Optional(
      Type.Intersect([
        TemplateArnSchema,
        Type.Any({ description: 'The ARN of the provisioning template.' }),
      ]),
    ),
    templateName: Type.Optional(
      Type.Intersect([
        TemplateNameSchema,
        Type.Any({ description: 'The name of the provisioning template.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        TemplateDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning template.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date when the provisioning template summary was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({
          description: 'The date when the provisioning template summary was last modified.',
        }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({
          description: 'True if the fleet provision template is enabled, otherwise false.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TemplateTypeSchema,
        Type.Any({
          description:
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProvisioningTemplateSummary',
    description: 'A summary of information about a provisioning template.',
  },
)

export type ProvisioningTemplateSummary = Static<typeof ProvisioningTemplateSummarySchema>

export const ProvisioningTemplateListingSchema = Type.Array(ProvisioningTemplateSummarySchema, {
  ref: 'ProvisioningTemplateListing',
})

export type ProvisioningTemplateListing = Static<typeof ProvisioningTemplateListingSchema>

export const ListProvisioningTemplatesResponseSchema = Type.Object(
  {
    templates: Type.Optional(
      Type.Intersect([
        ProvisioningTemplateListingSchema,
        Type.Any({ description: 'A list of provisioning templates' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListProvisioningTemplatesResponse' },
)

export type ListProvisioningTemplatesResponse = Static<
  typeof ListProvisioningTemplatesResponseSchema
>

export const ListRelatedResourcesForAuditFindingResponseSchema = Type.Object(
  {
    relatedResources: Type.Optional(
      Type.Intersect([RelatedResourcesSchema, Type.Any({ description: 'The related resources.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> for the first API call.',
        }),
      ]),
    ),
  },
  { ref: 'ListRelatedResourcesForAuditFindingResponse' },
)

export type ListRelatedResourcesForAuditFindingResponse = Static<
  typeof ListRelatedResourcesForAuditFindingResponseSchema
>

export const RoleAliasesSchema = Type.Array(RoleAliasSchema, { ref: 'RoleAliases' })

export type RoleAliases = Static<typeof RoleAliasesSchema>

export const ListRoleAliasesResponseSchema = Type.Object(
  {
    roleAliases: Type.Optional(
      Type.Intersect([RoleAliasesSchema, Type.Any({ description: 'The role aliases.' })]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'A marker used to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListRoleAliasesResponse' },
)

export type ListRoleAliasesResponse = Static<typeof ListRoleAliasesResponseSchema>

export const ScheduledAuditMetadataSchema = Type.Object(
  {
    scheduledAuditName: Type.Optional(
      Type.Intersect([
        ScheduledAuditNameSchema,
        Type.Any({ description: 'The name of the scheduled audit.' }),
      ]),
    ),
    scheduledAuditArn: Type.Optional(
      Type.Intersect([
        ScheduledAuditArnSchema,
        Type.Any({ description: 'The ARN of the scheduled audit.' }),
      ]),
    ),
    frequency: Type.Optional(
      Type.Intersect([
        AuditFrequencySchema,
        Type.Any({ description: 'How often the scheduled audit occurs.' }),
      ]),
    ),
    dayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month on which the scheduled audit is run (if the <code>frequency</code> is "MONTHLY"). If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
        }),
      ]),
    ),
    dayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of the week on which the scheduled audit is run (if the <code>frequency</code> is "WEEKLY" or "BIWEEKLY").',
        }),
      ]),
    ),
  },
  { ref: 'ScheduledAuditMetadata', description: 'Information about the scheduled audit.' },
)

export type ScheduledAuditMetadata = Static<typeof ScheduledAuditMetadataSchema>

export const ScheduledAuditMetadataListSchema = Type.Array(ScheduledAuditMetadataSchema, {
  ref: 'ScheduledAuditMetadataList',
})

export type ScheduledAuditMetadataList = Static<typeof ScheduledAuditMetadataListSchema>

export const ListScheduledAuditsResponseSchema = Type.Object(
  {
    scheduledAudits: Type.Optional(
      Type.Intersect([
        ScheduledAuditMetadataListSchema,
        Type.Any({ description: 'The list of scheduled audits.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListScheduledAuditsResponse' },
)

export type ListScheduledAuditsResponse = Static<typeof ListScheduledAuditsResponseSchema>

export const SecurityProfileIdentifierSchema = Type.Object(
  {
    name: Type.Intersect([
      SecurityProfileNameSchema,
      Type.Any({ description: "The name you've given to the security profile." }),
    ]),
    arn: Type.Intersect([
      SecurityProfileArnSchema,
      Type.Any({ description: 'The ARN of the security profile.' }),
    ]),
  },
  {
    ref: 'SecurityProfileIdentifier',
    description: 'Identifying information for a Device Defender security profile.',
  },
)

export type SecurityProfileIdentifier = Static<typeof SecurityProfileIdentifierSchema>

export const SecurityProfileIdentifiersSchema = Type.Array(SecurityProfileIdentifierSchema, {
  ref: 'SecurityProfileIdentifiers',
})

export type SecurityProfileIdentifiers = Static<typeof SecurityProfileIdentifiersSchema>

export const ListSecurityProfilesResponseSchema = Type.Object(
  {
    securityProfileIdentifiers: Type.Optional(
      Type.Intersect([
        SecurityProfileIdentifiersSchema,
        Type.Any({ description: 'A list of security profile identifiers (names and ARNs).' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityProfilesResponse' },
)

export type ListSecurityProfilesResponse = Static<typeof ListSecurityProfilesResponseSchema>

export const SecurityProfileTargetArnSchema = Type.String({ ref: 'SecurityProfileTargetArn' })

export type SecurityProfileTargetArn = Static<typeof SecurityProfileTargetArnSchema>

export const SecurityProfileTargetSchema = Type.Object(
  {
    arn: Type.Intersect([
      SecurityProfileTargetArnSchema,
      Type.Any({ description: 'The ARN of the security profile.' }),
    ]),
  },
  {
    ref: 'SecurityProfileTarget',
    description: 'A target to which an alert is sent when a security profile behavior is violated.',
  },
)

export type SecurityProfileTarget = Static<typeof SecurityProfileTargetSchema>

export const SecurityProfileTargetMappingSchema = Type.Object(
  {
    securityProfileIdentifier: Type.Optional(
      Type.Intersect([
        SecurityProfileIdentifierSchema,
        Type.Any({ description: 'Information that identifies the security profile.' }),
      ]),
    ),
    target: Type.Optional(
      Type.Intersect([
        SecurityProfileTargetSchema,
        Type.Any({
          description:
            'Information about the target (thing group) associated with the security profile.',
        }),
      ]),
    ),
  },
  {
    ref: 'SecurityProfileTargetMapping',
    description: 'Information about a security profile and the target associated with it.',
  },
)

export type SecurityProfileTargetMapping = Static<typeof SecurityProfileTargetMappingSchema>

export const SecurityProfileTargetMappingsSchema = Type.Array(SecurityProfileTargetMappingSchema, {
  ref: 'SecurityProfileTargetMappings',
})

export type SecurityProfileTargetMappings = Static<typeof SecurityProfileTargetMappingsSchema>

export const ListSecurityProfilesForTargetResponseSchema = Type.Object(
  {
    securityProfileTargetMappings: Type.Optional(
      Type.Intersect([
        SecurityProfileTargetMappingsSchema,
        Type.Any({ description: 'A list of security profiles and their associated targets.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityProfilesForTargetResponse' },
)

export type ListSecurityProfilesForTargetResponse = Static<
  typeof ListSecurityProfilesForTargetResponseSchema
>

export const StreamSummarySchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.Intersect([StreamIdSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    streamArn: Type.Optional(
      Type.Intersect([StreamArnSchema, Type.Any({ description: 'The stream ARN.' })]),
    ),
    streamVersion: Type.Optional(
      Type.Intersect([StreamVersionSchema, Type.Any({ description: 'The stream version.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'A description of the stream.' }),
      ]),
    ),
  },
  { ref: 'StreamSummary', description: 'A summary of a stream.' },
)

export type StreamSummary = Static<typeof StreamSummarySchema>

export const StreamsSummarySchema = Type.Array(StreamSummarySchema, { ref: 'StreamsSummary' })

export type StreamsSummary = Static<typeof StreamsSummarySchema>

export const ListStreamsResponseSchema = Type.Object(
  {
    streams: Type.Optional(
      Type.Intersect([StreamsSummarySchema, Type.Any({ description: 'A list of streams.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'A token used to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListStreamsResponse' },
)

export type ListStreamsResponse = Static<typeof ListStreamsResponseSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags assigned to the resource.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PolicyTargetSchema = Type.String({ ref: 'PolicyTarget' })

export type PolicyTarget = Static<typeof PolicyTargetSchema>

export const PolicyTargetsSchema = Type.Array(PolicyTargetSchema, { ref: 'PolicyTargets' })

export type PolicyTargets = Static<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = Type.Object(
  {
    targets: Type.Optional(
      Type.Intersect([PolicyTargetsSchema, Type.Any({ description: 'The policy targets.' })]),
    ),
    nextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'A marker used to get the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListTargetsForPolicyResponse' },
)

export type ListTargetsForPolicyResponse = Static<typeof ListTargetsForPolicyResponseSchema>

export const SecurityProfileTargetsSchema = Type.Array(SecurityProfileTargetSchema, {
  ref: 'SecurityProfileTargets',
})

export type SecurityProfileTargets = Static<typeof SecurityProfileTargetsSchema>

export const ListTargetsForSecurityProfileResponseSchema = Type.Object(
  {
    securityProfileTargets: Type.Optional(
      Type.Intersect([
        SecurityProfileTargetsSchema,
        Type.Any({ description: 'The thing groups to which the security profile is attached.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetsForSecurityProfileResponse' },
)

export type ListTargetsForSecurityProfileResponse = Static<
  typeof ListTargetsForSecurityProfileResponseSchema
>

export const ListThingGroupsResponseSchema = Type.Object(
  {
    thingGroups: Type.Optional(
      Type.Intersect([
        ThingGroupNameAndArnListSchema,
        Type.Any({ description: 'The thing groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingGroupsResponse' },
)

export type ListThingGroupsResponse = Static<typeof ListThingGroupsResponseSchema>

export const ListThingGroupsForThingResponseSchema = Type.Object(
  {
    thingGroups: Type.Optional(
      Type.Intersect([
        ThingGroupNameAndArnListSchema,
        Type.Any({ description: 'The thing groups.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingGroupsForThingResponse' },
)

export type ListThingGroupsForThingResponse = Static<typeof ListThingGroupsForThingResponseSchema>

export const ListThingPrincipalsResponseSchema = Type.Object(
  {
    principals: Type.Optional(
      Type.Intersect([
        PrincipalsSchema,
        Type.Any({ description: 'The principals associated with the thing.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListThingPrincipalsResponse',
    description: 'The output from the ListThingPrincipals operation.',
  },
)

export type ListThingPrincipalsResponse = Static<typeof ListThingPrincipalsResponseSchema>

export const S3FileUrlSchema = Type.String({ ref: 'S3FileUrl', maxLength: 65535 })

export type S3FileUrl = Static<typeof S3FileUrlSchema>

export const S3FileUrlListSchema = Type.Array(S3FileUrlSchema, { ref: 'S3FileUrlList' })

export type S3FileUrlList = Static<typeof S3FileUrlListSchema>

export const ReportTypeSchema = Type.Union([Type.Literal('ERRORS'), Type.Literal('RESULTS')], {
  ref: 'ReportType',
})

export type ReportType = Static<typeof ReportTypeSchema>

export const ListThingRegistrationTaskReportsResponseSchema = Type.Object(
  {
    resourceLinks: Type.Optional(
      Type.Intersect([
        S3FileUrlListSchema,
        Type.Any({ description: 'Links to the task resources.' }),
      ]),
    ),
    reportType: Type.Optional(
      Type.Intersect([ReportTypeSchema, Type.Any({ description: 'The type of task report.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingRegistrationTaskReportsResponse' },
)

export type ListThingRegistrationTaskReportsResponse = Static<
  typeof ListThingRegistrationTaskReportsResponseSchema
>

export const TaskIdListSchema = Type.Array(TaskIdSchema, { ref: 'TaskIdList' })

export type TaskIdList = Static<typeof TaskIdListSchema>

export const ListThingRegistrationTasksResponseSchema = Type.Object(
  {
    taskIds: Type.Optional(
      Type.Intersect([
        TaskIdListSchema,
        Type.Any({ description: 'A list of bulk thing provisioning task IDs.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingRegistrationTasksResponse' },
)

export type ListThingRegistrationTasksResponse = Static<
  typeof ListThingRegistrationTasksResponseSchema
>

export const ThingTypeDefinitionSchema = Type.Object(
  {
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({ description: 'The name of the thing type.' }),
      ]),
    ),
    thingTypeArn: Type.Optional(
      Type.Intersect([ThingTypeArnSchema, Type.Any({ description: 'The thing type ARN.' })]),
    ),
    thingTypeProperties: Type.Optional(
      Type.Intersect([
        ThingTypePropertiesSchema,
        Type.Any({ description: 'The ThingTypeProperties for the thing type.' }),
      ]),
    ),
    thingTypeMetadata: Type.Optional(
      Type.Intersect([
        ThingTypeMetadataSchema,
        Type.Any({
          description:
            'The ThingTypeMetadata contains additional information about the thing type including: creation date and time, a value indicating whether the thing type is deprecated, and a date and time when it was deprecated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ThingTypeDefinition',
    description: 'The definition of the thing type, including thing type name and description.',
  },
)

export type ThingTypeDefinition = Static<typeof ThingTypeDefinitionSchema>

export const ThingTypeListSchema = Type.Array(ThingTypeDefinitionSchema, { ref: 'ThingTypeList' })

export type ThingTypeList = Static<typeof ThingTypeListSchema>

export const ListThingTypesResponseSchema = Type.Object(
  {
    thingTypes: Type.Optional(
      Type.Intersect([ThingTypeListSchema, Type.Any({ description: 'The thing types.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Will not be returned if operation has returned all results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingTypesResponse', description: 'The output for the ListThingTypes operation.' },
)

export type ListThingTypesResponse = Static<typeof ListThingTypesResponseSchema>

export const ThingAttributeSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([ThingNameSchema, Type.Any({ description: 'The name of the thing.' })]),
    ),
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({
          description: 'The name of the thing type, if the thing has been associated with a type.',
        }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([ThingArnSchema, Type.Any({ description: 'The thing ARN.' })]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'A list of thing attributes which are name-value pairs.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the thing record in the registry.' }),
      ]),
    ),
  },
  {
    ref: 'ThingAttribute',
    description:
      'The properties of the thing, including thing name, thing type name, and a list of thing attributes.',
  },
)

export type ThingAttribute = Static<typeof ThingAttributeSchema>

export const ThingAttributeListSchema = Type.Array(ThingAttributeSchema, {
  ref: 'ThingAttributeList',
})

export type ThingAttributeList = Static<typeof ThingAttributeListSchema>

export const ListThingsResponseSchema = Type.Object(
  {
    things: Type.Optional(
      Type.Intersect([ThingAttributeListSchema, Type.Any({ description: 'The things.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingsResponse', description: 'The output from the ListThings operation.' },
)

export type ListThingsResponse = Static<typeof ListThingsResponseSchema>

export const ListThingsInBillingGroupResponseSchema = Type.Object(
  {
    things: Type.Optional(
      Type.Intersect([
        ThingNameListSchema,
        Type.Any({ description: 'A list of things in the billing group.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results. Will not be returned if operation has returned all results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingsInBillingGroupResponse' },
)

export type ListThingsInBillingGroupResponse = Static<typeof ListThingsInBillingGroupResponseSchema>

export const ListThingsInThingGroupResponseSchema = Type.Object(
  {
    things: Type.Optional(
      Type.Intersect([
        ThingNameListSchema,
        Type.Any({ description: 'The things in the specified thing group.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListThingsInThingGroupResponse' },
)

export type ListThingsInThingGroupResponse = Static<typeof ListThingsInThingGroupResponseSchema>

export const HttpUrlDestinationSummarySchema = Type.Object(
  {
    confirmationUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL used to confirm ownership of or access to the HTTP topic rule destination URL.',
        }),
      ]),
    ),
  },
  { ref: 'HttpUrlDestinationSummary', description: 'Information about an HTTP URL destination.' },
)

export type HttpUrlDestinationSummary = Static<typeof HttpUrlDestinationSummarySchema>

export const VpcDestinationSummarySchema = Type.Object(
  {
    subnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({ description: 'The subnet IDs of the VPC destination.' }),
      ]),
    ),
    securityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupListSchema,
        Type.Any({ description: 'The security groups of the VPC destination.' }),
      ]),
    ),
    vpcId: Type.Optional(
      Type.Intersect([VpcIdSchema, Type.Any({ description: 'The ID of the VPC.' })]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({
          description:
            'The ARN of a role that has permission to create and attach to elastic network interfaces (ENIs).',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcDestinationSummary',
    description: 'The summary of a virtual private cloud (VPC) destination.',
  },
)

export type VpcDestinationSummary = Static<typeof VpcDestinationSummarySchema>

export const TopicRuleDestinationSummarySchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AwsArnSchema, Type.Any({ description: 'The topic rule destination ARN.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TopicRuleDestinationStatusSchema,
        Type.Any({
          description:
            '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtDateSchema,
        Type.Any({ description: 'The date and time when the topic rule destination was created.' }),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Intersect([
        LastUpdatedAtDateSchema,
        Type.Any({
          description: 'The date and time when the topic rule destination was last updated.',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The reason the topic rule destination is in the current status.',
        }),
      ]),
    ),
    httpUrlSummary: Type.Optional(
      Type.Intersect([
        HttpUrlDestinationSummarySchema,
        Type.Any({ description: 'Information about the HTTP URL.' }),
      ]),
    ),
    vpcDestinationSummary: Type.Optional(
      Type.Intersect([
        VpcDestinationSummarySchema,
        Type.Any({ description: 'Information about the virtual private cloud (VPC) connection.' }),
      ]),
    ),
  },
  {
    ref: 'TopicRuleDestinationSummary',
    description: 'Information about the topic rule destination.',
  },
)

export type TopicRuleDestinationSummary = Static<typeof TopicRuleDestinationSummarySchema>

export const TopicRuleDestinationSummariesSchema = Type.Array(TopicRuleDestinationSummarySchema, {
  ref: 'TopicRuleDestinationSummaries',
})

export type TopicRuleDestinationSummaries = Static<typeof TopicRuleDestinationSummariesSchema>

export const ListTopicRuleDestinationsResponseSchema = Type.Object(
  {
    destinationSummaries: Type.Optional(
      Type.Intersect([
        TopicRuleDestinationSummariesSchema,
        Type.Any({ description: 'Information about a topic rule destination.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTopicRuleDestinationsResponse' },
)

export type ListTopicRuleDestinationsResponse = Static<
  typeof ListTopicRuleDestinationsResponseSchema
>

export const TopicRuleListItemSchema = Type.Object(
  {
    ruleArn: Type.Optional(
      Type.Intersect([RuleArnSchema, Type.Any({ description: 'The rule ARN.' })]),
    ),
    ruleName: Type.Optional(
      Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
    topicPattern: Type.Optional(
      Type.Intersect([
        TopicPatternSchema,
        Type.Any({ description: 'The pattern for the topic names that apply.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        CreatedAtDateSchema,
        Type.Any({ description: 'The date and time the rule was created.' }),
      ]),
    ),
    ruleDisabled: Type.Optional(
      Type.Intersect([
        IsDisabledSchema,
        Type.Any({ description: 'Specifies whether the rule is disabled.' }),
      ]),
    ),
  },
  { ref: 'TopicRuleListItem', description: 'Describes a rule.' },
)

export type TopicRuleListItem = Static<typeof TopicRuleListItemSchema>

export const TopicRuleListSchema = Type.Array(TopicRuleListItemSchema, { ref: 'TopicRuleList' })

export type TopicRuleList = Static<typeof TopicRuleListSchema>

export const ListTopicRulesResponseSchema = Type.Object(
  {
    rules: Type.Optional(
      Type.Intersect([TopicRuleListSchema, Type.Any({ description: 'The rules.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTopicRulesResponse', description: 'The output from the ListTopicRules operation.' },
)

export type ListTopicRulesResponse = Static<typeof ListTopicRulesResponseSchema>

export const LogTargetTypeSchema = Type.Union(
  [
    Type.Literal('DEFAULT'),
    Type.Literal('THING_GROUP'),
    Type.Literal('CLIENT_ID'),
    Type.Literal('SOURCE_IP'),
    Type.Literal('PRINCIPAL_ID'),
  ],
  { ref: 'LogTargetType' },
)

export type LogTargetType = Static<typeof LogTargetTypeSchema>

export const LogTargetNameSchema = Type.String({ ref: 'LogTargetName' })

export type LogTargetName = Static<typeof LogTargetNameSchema>

export const LogTargetSchema = Type.Object(
  {
    targetType: Type.Intersect([
      LogTargetTypeSchema,
      Type.Any({ description: 'The target type.' }),
    ]),
    targetName: Type.Optional(
      Type.Intersect([LogTargetNameSchema, Type.Any({ description: 'The target name.' })]),
    ),
  },
  { ref: 'LogTarget', description: 'A log target.' },
)

export type LogTarget = Static<typeof LogTargetSchema>

export const LogTargetConfigurationSchema = Type.Object(
  {
    logTarget: Type.Optional(
      Type.Intersect([LogTargetSchema, Type.Any({ description: 'A log target' })]),
    ),
    logLevel: Type.Optional(
      Type.Intersect([LogLevelSchema, Type.Any({ description: 'The logging level.' })]),
    ),
  },
  { ref: 'LogTargetConfiguration', description: 'The target configuration.' },
)

export type LogTargetConfiguration = Static<typeof LogTargetConfigurationSchema>

export const LogTargetConfigurationsSchema = Type.Array(LogTargetConfigurationSchema, {
  ref: 'LogTargetConfigurations',
})

export type LogTargetConfigurations = Static<typeof LogTargetConfigurationsSchema>

export const ListV2LoggingLevelsResponseSchema = Type.Object(
  {
    logTargetConfigurations: Type.Optional(
      Type.Intersect([
        LogTargetConfigurationsSchema,
        Type.Any({ description: 'The logging configuration for a target.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to get the next set of results, or <b>null</b> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListV2LoggingLevelsResponse' },
)

export type ListV2LoggingLevelsResponse = Static<typeof ListV2LoggingLevelsResponseSchema>

export const ViolationEventTypeSchema = Type.Union(
  [Type.Literal('in-alarm'), Type.Literal('alarm-cleared'), Type.Literal('alarm-invalidated')],
  { ref: 'ViolationEventType' },
)

export type ViolationEventType = Static<typeof ViolationEventTypeSchema>

export const ViolationEventSchema = Type.Object(
  {
    violationId: Type.Optional(
      Type.Intersect([
        ViolationIdSchema,
        Type.Any({ description: 'The ID of the violation event.' }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        DeviceDefenderThingNameSchema,
        Type.Any({ description: 'The name of the thing responsible for the violation event.' }),
      ]),
    ),
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name of the security profile whose behavior was violated.' }),
      ]),
    ),
    behavior: Type.Optional(
      Type.Intersect([
        BehaviorSchema,
        Type.Any({ description: 'The behavior that was violated.' }),
      ]),
    ),
    metricValue: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: 'The value of the metric (the measurement).' }),
      ]),
    ),
    violationEventAdditionalInfo: Type.Optional(
      Type.Intersect([
        ViolationEventAdditionalInfoSchema,
        Type.Any({ description: ' The details of a violation event. ' }),
      ]),
    ),
    violationEventType: Type.Optional(
      Type.Intersect([
        ViolationEventTypeSchema,
        Type.Any({ description: 'The type of violation event.' }),
      ]),
    ),
    verificationState: Type.Optional(
      Type.Intersect([
        VerificationStateSchema,
        Type.Any({ description: 'The verification state of the violation (detect alarm).' }),
      ]),
    ),
    verificationStateDescription: Type.Optional(
      Type.Intersect([
        VerificationStateDescriptionSchema,
        Type.Any({ description: 'The description of the verification state of the violation.' }),
      ]),
    ),
    violationEventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the violation event occurred.' }),
      ]),
    ),
  },
  {
    ref: 'ViolationEvent',
    description: 'Information about a Device Defender security profile behavior violation.',
  },
)

export type ViolationEvent = Static<typeof ViolationEventSchema>

export const ViolationEventsSchema = Type.Array(ViolationEventSchema, { ref: 'ViolationEvents' })

export type ViolationEvents = Static<typeof ViolationEventsSchema>

export const ListViolationEventsResponseSchema = Type.Object(
  {
    violationEvents: Type.Optional(
      Type.Intersect([
        ViolationEventsSchema,
        Type.Any({
          description:
            'The security profile violation alerts issued for this account during the given time period, potentially filtered by security profile, behavior violated, or thing (device) violating.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that can be used to retrieve the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListViolationEventsResponse' },
)

export type ListViolationEventsResponse = Static<typeof ListViolationEventsResponseSchema>

export const PutVerificationStateOnViolationResponseSchema = Type.Object(
  {},
  { ref: 'PutVerificationStateOnViolationResponse' },
)

export type PutVerificationStateOnViolationResponse = Static<
  typeof PutVerificationStateOnViolationResponseSchema
>

export const RegisterCACertificateResponseSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([CertificateArnSchema, Type.Any({ description: 'The CA certificate ARN.' })]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The CA certificate identifier.' }),
      ]),
    ),
  },
  {
    ref: 'RegisterCACertificateResponse',
    description: 'The output from the RegisterCACertificateResponse operation.',
  },
)

export type RegisterCACertificateResponse = Static<typeof RegisterCACertificateResponseSchema>

export const RegistrationCodeValidationExceptionSchema = Type.Any({
  ref: 'RegistrationCodeValidationException',
})

export type RegistrationCodeValidationException = Static<
  typeof RegistrationCodeValidationExceptionSchema
>

export const RegisterCertificateResponseSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([CertificateArnSchema, Type.Any({ description: 'The certificate ARN.' })]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The certificate identifier.' }),
      ]),
    ),
  },
  {
    ref: 'RegisterCertificateResponse',
    description: 'The output from the RegisterCertificate operation.',
  },
)

export type RegisterCertificateResponse = Static<typeof RegisterCertificateResponseSchema>

export const CertificateConflictExceptionSchema = Type.Any({ ref: 'CertificateConflictException' })

export type CertificateConflictException = Static<typeof CertificateConflictExceptionSchema>

export const RegisterCertificateWithoutCAResponseSchema = Type.Object(
  {
    certificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the registered certificate.' }),
      ]),
    ),
    certificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'The ID of the registered certificate. (The last part of the certificate ARN contains the certificate ID.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterCertificateWithoutCAResponse' },
)

export type RegisterCertificateWithoutCAResponse = Static<
  typeof RegisterCertificateWithoutCAResponseSchema
>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ResourceArnsSchema = Type.Record(Type.String(), ResourceArnSchema, {
  ref: 'ResourceArns',
})

export type ResourceArns = Static<typeof ResourceArnsSchema>

export const RegisterThingResponseSchema = Type.Object(
  {
    certificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({ description: 'The certificate data, in PEM format.' }),
      ]),
    ),
    resourceArns: Type.Optional(
      Type.Intersect([
        ResourceArnsSchema,
        Type.Any({ description: 'ARNs for the generated resources.' }),
      ]),
    ),
  },
  { ref: 'RegisterThingResponse' },
)

export type RegisterThingResponse = Static<typeof RegisterThingResponseSchema>

export const ResourceRegistrationFailureExceptionSchema = Type.Any({
  ref: 'ResourceRegistrationFailureException',
})

export type ResourceRegistrationFailureException = Static<
  typeof ResourceRegistrationFailureExceptionSchema
>

export const RemoveThingFromBillingGroupResponseSchema = Type.Object(
  {},
  { ref: 'RemoveThingFromBillingGroupResponse' },
)

export type RemoveThingFromBillingGroupResponse = Static<
  typeof RemoveThingFromBillingGroupResponseSchema
>

export const RemoveThingFromThingGroupResponseSchema = Type.Object(
  {},
  { ref: 'RemoveThingFromThingGroupResponse' },
)

export type RemoveThingFromThingGroupResponse = Static<
  typeof RemoveThingFromThingGroupResponseSchema
>

export const ThingGroupNameListSchema = Type.Array(ThingGroupNameSchema, {
  ref: 'ThingGroupNameList',
})

export type ThingGroupNameList = Static<typeof ThingGroupNameListSchema>

export const JsonDocumentSchema = Type.String({ ref: 'JsonDocument' })

export type JsonDocument = Static<typeof JsonDocumentSchema>

export const ConnectivityTimestampSchema = Type.Integer({ ref: 'ConnectivityTimestamp' })

export type ConnectivityTimestamp = Static<typeof ConnectivityTimestampSchema>

export const DisconnectReasonSchema = Type.String({ ref: 'DisconnectReason' })

export type DisconnectReason = Static<typeof DisconnectReasonSchema>

export const ThingConnectivitySchema = Type.Object(
  {
    connected: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if the thing is connected to the Amazon Web Services IoT Core service; false if it is not connected.',
        }),
      ]),
    ),
    timestamp: Type.Optional(
      Type.Intersect([
        ConnectivityTimestampSchema,
        Type.Any({
          description:
            'The epoch time (in milliseconds) when the thing last connected or disconnected. If the thing has been disconnected for approximately an hour, the time value might be missing.',
        }),
      ]),
    ),
    disconnectReason: Type.Optional(
      Type.Intersect([
        DisconnectReasonSchema,
        Type.Any({
          description:
            'The reason why the client is disconnected. If the thing has been disconnected for approximately an hour, the <code>disconnectReason</code> value might be missing.',
        }),
      ]),
    ),
  },
  { ref: 'ThingConnectivity', description: 'The connectivity status of the thing.' },
)

export type ThingConnectivity = Static<typeof ThingConnectivitySchema>

export const ThingDocumentSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([ThingNameSchema, Type.Any({ description: 'The thing name.' })]),
    ),
    thingId: Type.Optional(
      Type.Intersect([ThingIdSchema, Type.Any({ description: 'The thing ID.' })]),
    ),
    thingTypeName: Type.Optional(
      Type.Intersect([ThingTypeNameSchema, Type.Any({ description: 'The thing type name.' })]),
    ),
    thingGroupNames: Type.Optional(
      Type.Intersect([ThingGroupNameListSchema, Type.Any({ description: 'Thing group names.' })]),
    ),
    attributes: Type.Optional(
      Type.Intersect([AttributesSchema, Type.Any({ description: 'The attributes.' })]),
    ),
    shadow: Type.Optional(
      Type.Intersect([
        JsonDocumentSchema,
        Type.Any({
          description:
            '<p>The unnamed shadow and named shadow.</p> <p>For more information about shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
        }),
      ]),
    ),
    deviceDefender: Type.Optional(
      Type.Intersect([
        JsonDocumentSchema,
        Type.Any({
          description:
            '<p>Contains Device Defender data.</p> <p>For more information about Device Defender, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender.html">Device Defender</a>. </p>',
        }),
      ]),
    ),
    connectivity: Type.Optional(
      Type.Intersect([
        ThingConnectivitySchema,
        Type.Any({
          description:
            'Indicates whether the thing is connected to the Amazon Web Services IoT Core service.',
        }),
      ]),
    ),
  },
  { ref: 'ThingDocument', description: 'The thing search index document.' },
)

export type ThingDocument = Static<typeof ThingDocumentSchema>

export const ThingDocumentListSchema = Type.Array(ThingDocumentSchema, { ref: 'ThingDocumentList' })

export type ThingDocumentList = Static<typeof ThingDocumentListSchema>

export const ThingGroupDocumentSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([ThingGroupNameSchema, Type.Any({ description: 'The thing group name.' })]),
    ),
    thingGroupId: Type.Optional(
      Type.Intersect([ThingGroupIdSchema, Type.Any({ description: 'The thing group ID.' })]),
    ),
    thingGroupDescription: Type.Optional(
      Type.Intersect([
        ThingGroupDescriptionSchema,
        Type.Any({ description: 'The thing group description.' }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([AttributesSchema, Type.Any({ description: 'The thing group attributes.' })]),
    ),
    parentGroupNames: Type.Optional(
      Type.Intersect([ThingGroupNameListSchema, Type.Any({ description: 'Parent group names.' })]),
    ),
  },
  { ref: 'ThingGroupDocument', description: 'The thing group search index document.' },
)

export type ThingGroupDocument = Static<typeof ThingGroupDocumentSchema>

export const ThingGroupDocumentListSchema = Type.Array(ThingGroupDocumentSchema, {
  ref: 'ThingGroupDocumentList',
})

export type ThingGroupDocumentList = Static<typeof ThingGroupDocumentListSchema>

export const SearchIndexResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
    things: Type.Optional(
      Type.Intersect([
        ThingDocumentListSchema,
        Type.Any({ description: 'The things that match the search query.' }),
      ]),
    ),
    thingGroups: Type.Optional(
      Type.Intersect([
        ThingGroupDocumentListSchema,
        Type.Any({ description: 'The thing groups that match the search query.' }),
      ]),
    ),
  },
  { ref: 'SearchIndexResponse' },
)

export type SearchIndexResponse = Static<typeof SearchIndexResponseSchema>

export const SetDefaultAuthorizerResponseSchema = Type.Object(
  {
    authorizerName: Type.Optional(
      Type.Intersect([AuthorizerNameSchema, Type.Any({ description: 'The authorizer name.' })]),
    ),
    authorizerArn: Type.Optional(
      Type.Intersect([AuthorizerArnSchema, Type.Any({ description: 'The authorizer ARN.' })]),
    ),
  },
  { ref: 'SetDefaultAuthorizerResponse' },
)

export type SetDefaultAuthorizerResponse = Static<typeof SetDefaultAuthorizerResponseSchema>

export const StartAuditMitigationActionsTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({
          description:
            'The unique identifier for the audit mitigation task. This matches the <code>taskId</code> that you specified in the request.',
        }),
      ]),
    ),
  },
  { ref: 'StartAuditMitigationActionsTaskResponse' },
)

export type StartAuditMitigationActionsTaskResponse = Static<
  typeof StartAuditMitigationActionsTaskResponseSchema
>

export const TaskAlreadyExistsExceptionSchema = Type.Any({ ref: 'TaskAlreadyExistsException' })

export type TaskAlreadyExistsException = Static<typeof TaskAlreadyExistsExceptionSchema>

export const StartDetectMitigationActionsTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        MitigationActionsTaskIdSchema,
        Type.Any({ description: ' The unique identifier of the task. ' }),
      ]),
    ),
  },
  { ref: 'StartDetectMitigationActionsTaskResponse' },
)

export type StartDetectMitigationActionsTaskResponse = Static<
  typeof StartDetectMitigationActionsTaskResponseSchema
>

export const StartOnDemandAuditTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        AuditTaskIdSchema,
        Type.Any({ description: 'The ID of the on-demand audit you started.' }),
      ]),
    ),
  },
  { ref: 'StartOnDemandAuditTaskResponse' },
)

export type StartOnDemandAuditTaskResponse = Static<typeof StartOnDemandAuditTaskResponseSchema>

export const StartThingRegistrationTaskResponseSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        TaskIdSchema,
        Type.Any({ description: 'The bulk thing provisioning task ID.' }),
      ]),
    ),
  },
  { ref: 'StartThingRegistrationTaskResponse' },
)

export type StartThingRegistrationTaskResponse = Static<
  typeof StartThingRegistrationTaskResponseSchema
>

export const StopThingRegistrationTaskResponseSchema = Type.Object(
  {},
  { ref: 'StopThingRegistrationTaskResponse' },
)

export type StopThingRegistrationTaskResponse = Static<
  typeof StopThingRegistrationTaskResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('PUBLISH'),
    Type.Literal('SUBSCRIBE'),
    Type.Literal('RECEIVE'),
    Type.Literal('CONNECT'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const ResourceSchema = Type.String({
  ref: 'Resource',
  pattern: '[\\s\\S]*',
  maxLength: 2048,
})

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, { ref: 'Resources' })

export type Resources = Static<typeof ResourcesSchema>

export const AuthInfoSchema = Type.Object(
  {
    actionType: Type.Optional(
      Type.Intersect([
        ActionTypeSchema,
        Type.Any({
          description: 'The type of action for which the principal is being authorized.',
        }),
      ]),
    ),
    resources: Type.Intersect([
      ResourcesSchema,
      Type.Any({
        description:
          'The resources for which the principal is being authorized to perform the specified action.',
      }),
    ]),
  },
  { ref: 'AuthInfo', description: 'A collection of authorization information.' },
)

export type AuthInfo = Static<typeof AuthInfoSchema>

export const AllowedSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({ description: 'A list of policies that allowed the authentication.' }),
      ]),
    ),
  },
  { ref: 'Allowed', description: 'Contains information that allowed the authorization.' },
)

export type Allowed = Static<typeof AllowedSchema>

export const ImplicitDenySchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({
          description:
            "Policies that don't contain a matching allow or deny statement for the specified action on the specified resource. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ImplicitDeny',
    description:
      "Information that implicitly denies authorization. When policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
  },
)

export type ImplicitDeny = Static<typeof ImplicitDenySchema>

export const ExplicitDenySchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({ description: 'The policies that denied the authorization.' }),
      ]),
    ),
  },
  { ref: 'ExplicitDeny', description: 'Information that explicitly denies authorization.' },
)

export type ExplicitDeny = Static<typeof ExplicitDenySchema>

export const DeniedSchema = Type.Object(
  {
    implicitDeny: Type.Optional(
      Type.Intersect([
        ImplicitDenySchema,
        Type.Any({
          description:
            "Information that implicitly denies the authorization. When a policy doesn't explicitly deny or allow an action on a resource it is considered an implicit deny.",
        }),
      ]),
    ),
    explicitDeny: Type.Optional(
      Type.Intersect([
        ExplicitDenySchema,
        Type.Any({ description: 'Information that explicitly denies the authorization. ' }),
      ]),
    ),
  },
  { ref: 'Denied', description: 'Contains information that denied the authorization.' },
)

export type Denied = Static<typeof DeniedSchema>

export const AuthDecisionSchema = Type.Union(
  [Type.Literal('ALLOWED'), Type.Literal('EXPLICIT_DENY'), Type.Literal('IMPLICIT_DENY')],
  { ref: 'AuthDecision' },
)

export type AuthDecision = Static<typeof AuthDecisionSchema>

export const MissingContextValueSchema = Type.String({ ref: 'MissingContextValue' })

export type MissingContextValue = Static<typeof MissingContextValueSchema>

export const MissingContextValuesSchema = Type.Array(MissingContextValueSchema, {
  ref: 'MissingContextValues',
})

export type MissingContextValues = Static<typeof MissingContextValuesSchema>

export const AuthResultSchema = Type.Object(
  {
    authInfo: Type.Optional(
      Type.Intersect([AuthInfoSchema, Type.Any({ description: 'Authorization information.' })]),
    ),
    allowed: Type.Optional(
      Type.Intersect([
        AllowedSchema,
        Type.Any({ description: 'The policies and statements that allowed the specified action.' }),
      ]),
    ),
    denied: Type.Optional(
      Type.Intersect([
        DeniedSchema,
        Type.Any({ description: 'The policies and statements that denied the specified action.' }),
      ]),
    ),
    authDecision: Type.Optional(
      Type.Intersect([
        AuthDecisionSchema,
        Type.Any({
          description:
            'The final authorization decision of this scenario. Multiple statements are taken into account when determining the authorization decision. An explicit deny statement can override multiple allow statements.',
        }),
      ]),
    ),
    missingContextValues: Type.Optional(
      Type.Intersect([
        MissingContextValuesSchema,
        Type.Any({
          description: 'Contains any missing context values found while evaluating policy.',
        }),
      ]),
    ),
  },
  { ref: 'AuthResult', description: 'The authorizer result.' },
)

export type AuthResult = Static<typeof AuthResultSchema>

export const AuthResultsSchema = Type.Array(AuthResultSchema, { ref: 'AuthResults' })

export type AuthResults = Static<typeof AuthResultsSchema>

export const TestAuthorizationResponseSchema = Type.Object(
  {
    authResults: Type.Optional(
      Type.Intersect([AuthResultsSchema, Type.Any({ description: 'The authentication results.' })]),
    ),
  },
  { ref: 'TestAuthorizationResponse' },
)

export type TestAuthorizationResponse = Static<typeof TestAuthorizationResponseSchema>

export const IsAuthenticatedSchema = Type.Boolean({ ref: 'IsAuthenticated' })

export type IsAuthenticated = Static<typeof IsAuthenticatedSchema>

export const PrincipalIdSchema = Type.String({
  ref: 'PrincipalId',
  pattern: '[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 128,
})

export type PrincipalId = Static<typeof PrincipalIdSchema>

export const PolicyDocumentsSchema = Type.Array(PolicyDocumentSchema, { ref: 'PolicyDocuments' })

export type PolicyDocuments = Static<typeof PolicyDocumentsSchema>

export const SecondsSchema = Type.Integer({ ref: 'Seconds' })

export type Seconds = Static<typeof SecondsSchema>

export const TestInvokeAuthorizerResponseSchema = Type.Object(
  {
    isAuthenticated: Type.Optional(
      Type.Intersect([
        IsAuthenticatedSchema,
        Type.Any({ description: 'True if the token is authenticated, otherwise false.' }),
      ]),
    ),
    principalId: Type.Optional(
      Type.Intersect([PrincipalIdSchema, Type.Any({ description: 'The principal ID.' })]),
    ),
    policyDocuments: Type.Optional(
      Type.Intersect([PolicyDocumentsSchema, Type.Any({ description: 'IAM policy documents.' })]),
    ),
    refreshAfterInSeconds: Type.Optional(
      Type.Intersect([
        SecondsSchema,
        Type.Any({
          description: 'The number of seconds after which the temporary credentials are refreshed.',
        }),
      ]),
    ),
    disconnectAfterInSeconds: Type.Optional(
      Type.Intersect([
        SecondsSchema,
        Type.Any({
          description: 'The number of seconds after which the connection is terminated.',
        }),
      ]),
    ),
  },
  { ref: 'TestInvokeAuthorizerResponse' },
)

export type TestInvokeAuthorizerResponse = Static<typeof TestInvokeAuthorizerResponseSchema>

export const HttpHeaderValueSchema = Type.String({
  ref: 'HttpHeaderValue',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 8192,
})

export type HttpHeaderValue = Static<typeof HttpHeaderValueSchema>

export const HttpHeadersSchema = Type.Record(Type.String(), HttpHeaderValueSchema, {
  ref: 'HttpHeaders',
})

export type HttpHeaders = Static<typeof HttpHeadersSchema>

export const HttpQueryStringSchema = Type.String({
  ref: 'HttpQueryString',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export type HttpQueryString = Static<typeof HttpQueryStringSchema>

export const MqttUsernameSchema = Type.String({
  ref: 'MqttUsername',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 65535,
})

export type MqttUsername = Static<typeof MqttUsernameSchema>

export const MqttPasswordSchema = Type.String({
  ref: 'MqttPassword',
  minLength: 1,
  maxLength: 65535,
})

export type MqttPassword = Static<typeof MqttPasswordSchema>

export const MqttClientIdSchema = Type.String({
  ref: 'MqttClientId',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 65535,
})

export type MqttClientId = Static<typeof MqttClientIdSchema>

export const ServerNameSchema = Type.String({
  ref: 'ServerName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 253,
})

export type ServerName = Static<typeof ServerNameSchema>

export const InvalidResponseExceptionSchema = Type.Any({ ref: 'InvalidResponseException' })

export type InvalidResponseException = Static<typeof InvalidResponseExceptionSchema>

export const TransferCertificateResponseSchema = Type.Object(
  {
    transferredCertificateArn: Type.Optional(
      Type.Intersect([
        CertificateArnSchema,
        Type.Any({ description: 'The ARN of the certificate.' }),
      ]),
    ),
  },
  {
    ref: 'TransferCertificateResponse',
    description: 'The output from the TransferCertificate operation.',
  },
)

export type TransferCertificateResponse = Static<typeof TransferCertificateResponseSchema>

export const TransferConflictExceptionSchema = Type.Any({ ref: 'TransferConflictException' })

export type TransferConflictException = Static<typeof TransferConflictExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateAccountAuditConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAccountAuditConfigurationResponse' },
)

export type UpdateAccountAuditConfigurationResponse = Static<
  typeof UpdateAccountAuditConfigurationResponseSchema
>

export const UpdateAuditSuppressionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAuditSuppressionResponse' },
)

export type UpdateAuditSuppressionResponse = Static<typeof UpdateAuditSuppressionResponseSchema>

export const UpdateAuthorizerResponseSchema = Type.Object(
  {
    authorizerName: Type.Optional(
      Type.Intersect([AuthorizerNameSchema, Type.Any({ description: 'The authorizer name.' })]),
    ),
    authorizerArn: Type.Optional(
      Type.Intersect([AuthorizerArnSchema, Type.Any({ description: 'The authorizer ARN.' })]),
    ),
  },
  { ref: 'UpdateAuthorizerResponse' },
)

export type UpdateAuthorizerResponse = Static<typeof UpdateAuthorizerResponseSchema>

export const UpdateBillingGroupResponseSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The latest version of the billing group.' }),
      ]),
    ),
  },
  { ref: 'UpdateBillingGroupResponse' },
)

export type UpdateBillingGroupResponse = Static<typeof UpdateBillingGroupResponseSchema>

export const UpdateCustomMetricResponseSchema = Type.Object(
  {
    metricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: ' The name of the custom metric. ' }),
      ]),
    ),
    metricArn: Type.Optional(
      Type.Intersect([
        CustomMetricArnSchema,
        Type.Any({ description: ' The Amazon Resource Number (ARN) of the custom metric. ' }),
      ]),
    ),
    metricType: Type.Optional(
      Type.Intersect([
        CustomMetricTypeSchema,
        Type.Any({
          description:
            '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but while submitting the metrics value in the DeviceMetrics report, it must be passed as an array with a single value.</p> </important>',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        CustomMetricDisplayNameSchema,
        Type.Any({ description: ' A friendly name in the console for the custom metric ' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The creation date of the custom metric in milliseconds since epoch. ',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The time the custom metric was last modified in milliseconds since epoch. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCustomMetricResponse' },
)

export type UpdateCustomMetricResponse = Static<typeof UpdateCustomMetricResponseSchema>

export const UpdateDimensionResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        DimensionNameSchema,
        Type.Any({ description: 'A unique identifier for the dimension.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        DimensionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN)of the created dimension.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DimensionTypeSchema,
        Type.Any({ description: 'The type of the dimension.' }),
      ]),
    ),
    stringValues: Type.Optional(
      Type.Intersect([
        DimensionStringValuesSchema,
        Type.Any({
          description:
            'The value or list of values used to scope the dimension. For example, for topic filters, this is the pattern used to match the MQTT topic name.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in milliseconds since epoch, when the dimension was initially created.',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time, in milliseconds since epoch, when the dimension was most recently updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDimensionResponse' },
)

export type UpdateDimensionResponse = Static<typeof UpdateDimensionResponseSchema>

export const UpdateDomainConfigurationResponseSchema = Type.Object(
  {
    domainConfigurationName: Type.Optional(
      Type.Intersect([
        ReservedDomainConfigurationNameSchema,
        Type.Any({ description: 'The name of the domain configuration that was updated.' }),
      ]),
    ),
    domainConfigurationArn: Type.Optional(
      Type.Intersect([
        DomainConfigurationArnSchema,
        Type.Any({ description: 'The ARN of the domain configuration that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateDomainConfigurationResponse' },
)

export type UpdateDomainConfigurationResponse = Static<
  typeof UpdateDomainConfigurationResponseSchema
>

export const UpdateDynamicThingGroupResponseSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The dynamic thing group version.' }),
      ]),
    ),
  },
  { ref: 'UpdateDynamicThingGroupResponse' },
)

export type UpdateDynamicThingGroupResponse = Static<typeof UpdateDynamicThingGroupResponseSchema>

export const UpdateEventConfigurationsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateEventConfigurationsResponse' },
)

export type UpdateEventConfigurationsResponse = Static<
  typeof UpdateEventConfigurationsResponseSchema
>

export const UpdateIndexingConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateIndexingConfigurationResponse' },
)

export type UpdateIndexingConfigurationResponse = Static<
  typeof UpdateIndexingConfigurationResponseSchema
>

export const UpdateMitigationActionResponseSchema = Type.Object(
  {
    actionArn: Type.Optional(
      Type.Intersect([
        MitigationActionArnSchema,
        Type.Any({ description: 'The ARN for the new mitigation action.' }),
      ]),
    ),
    actionId: Type.Optional(
      Type.Intersect([
        MitigationActionIdSchema,
        Type.Any({ description: 'A unique identifier for the mitigation action.' }),
      ]),
    ),
  },
  { ref: 'UpdateMitigationActionResponse' },
)

export type UpdateMitigationActionResponse = Static<typeof UpdateMitigationActionResponseSchema>

export const UpdateProvisioningTemplateResponseSchema = Type.Object(
  {},
  { ref: 'UpdateProvisioningTemplateResponse' },
)

export type UpdateProvisioningTemplateResponse = Static<
  typeof UpdateProvisioningTemplateResponseSchema
>

export const UpdateRoleAliasResponseSchema = Type.Object(
  {
    roleAlias: Type.Optional(
      Type.Intersect([RoleAliasSchema, Type.Any({ description: 'The role alias.' })]),
    ),
    roleAliasArn: Type.Optional(
      Type.Intersect([RoleAliasArnSchema, Type.Any({ description: 'The role alias ARN.' })]),
    ),
  },
  { ref: 'UpdateRoleAliasResponse' },
)

export type UpdateRoleAliasResponse = Static<typeof UpdateRoleAliasResponseSchema>

export const UpdateScheduledAuditResponseSchema = Type.Object(
  {
    scheduledAuditArn: Type.Optional(
      Type.Intersect([
        ScheduledAuditArnSchema,
        Type.Any({ description: 'The ARN of the scheduled audit.' }),
      ]),
    ),
  },
  { ref: 'UpdateScheduledAuditResponse' },
)

export type UpdateScheduledAuditResponse = Static<typeof UpdateScheduledAuditResponseSchema>

export const UpdateSecurityProfileResponseSchema = Type.Object(
  {
    securityProfileName: Type.Optional(
      Type.Intersect([
        SecurityProfileNameSchema,
        Type.Any({ description: 'The name of the security profile that was updated.' }),
      ]),
    ),
    securityProfileArn: Type.Optional(
      Type.Intersect([
        SecurityProfileArnSchema,
        Type.Any({ description: 'The ARN of the security profile that was updated.' }),
      ]),
    ),
    securityProfileDescription: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'The description of the security profile.' }),
      ]),
    ),
    behaviors: Type.Optional(
      Type.Intersect([
        BehaviorsSchema,
        Type.Any({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
      ]),
    ),
    alertTargets: Type.Optional(
      Type.Intersect([
        AlertTargetsSchema,
        Type.Any({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
      ]),
    ),
    additionalMetricsToRetain: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainListSchema,
        Type.Any({
          description:
            "<p> <i>Please use <a>UpdateSecurityProfileResponse$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the security profile's <code>behaviors</code>, but it is also retained for any metric specified here.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
      ]),
    ),
    additionalMetricsToRetainV2: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainV2ListSchema,
        Type.Any({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The updated version of the security profile.' }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the security profile was created.' }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the security profile was last modified.' }),
      ]),
    ),
  },
  { ref: 'UpdateSecurityProfileResponse' },
)

export type UpdateSecurityProfileResponse = Static<typeof UpdateSecurityProfileResponseSchema>

export const UpdateStreamResponseSchema = Type.Object(
  {
    streamId: Type.Optional(
      Type.Intersect([StreamIdSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    streamArn: Type.Optional(
      Type.Intersect([StreamArnSchema, Type.Any({ description: 'The stream ARN.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'A description of the stream.' }),
      ]),
    ),
    streamVersion: Type.Optional(
      Type.Intersect([StreamVersionSchema, Type.Any({ description: 'The stream version.' })]),
    ),
  },
  { ref: 'UpdateStreamResponse' },
)

export type UpdateStreamResponse = Static<typeof UpdateStreamResponseSchema>

export const UpdateThingResponseSchema = Type.Object(
  {},
  { ref: 'UpdateThingResponse', description: 'The output from the UpdateThing operation.' },
)

export type UpdateThingResponse = Static<typeof UpdateThingResponseSchema>

export const UpdateThingGroupResponseSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the updated thing group.' }),
      ]),
    ),
  },
  { ref: 'UpdateThingGroupResponse' },
)

export type UpdateThingGroupResponse = Static<typeof UpdateThingGroupResponseSchema>

export const UpdateThingGroupsForThingResponseSchema = Type.Object(
  {},
  { ref: 'UpdateThingGroupsForThingResponse' },
)

export type UpdateThingGroupsForThingResponse = Static<
  typeof UpdateThingGroupsForThingResponseSchema
>

export const UpdateTopicRuleDestinationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTopicRuleDestinationResponse' },
)

export type UpdateTopicRuleDestinationResponse = Static<
  typeof UpdateTopicRuleDestinationResponseSchema
>

export const ValidSchema = Type.Boolean({ ref: 'Valid' })

export type Valid = Static<typeof ValidSchema>

export const ValidationErrorSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The description of an error found in the behaviors.' }),
      ]),
    ),
  },
  {
    ref: 'ValidationError',
    description: 'Information about an error found in a behavior specification.',
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ValidationErrorsSchema = Type.Array(ValidationErrorSchema, { ref: 'ValidationErrors' })

export type ValidationErrors = Static<typeof ValidationErrorsSchema>

export const ValidateSecurityProfileBehaviorsResponseSchema = Type.Object(
  {
    valid: Type.Optional(
      Type.Intersect([ValidSchema, Type.Any({ description: 'True if the behaviors were valid.' })]),
    ),
    validationErrors: Type.Optional(
      Type.Intersect([
        ValidationErrorsSchema,
        Type.Any({ description: 'The list of any errors found in the behaviors.' }),
      ]),
    ),
  },
  { ref: 'ValidateSecurityProfileBehaviorsResponse' },
)

export type ValidateSecurityProfileBehaviorsResponse = Static<
  typeof ValidateSecurityProfileBehaviorsResponseSchema
>

export const SetAsActiveSchema = Type.Boolean({ ref: 'SetAsActive' })

export type SetAsActive = Static<typeof SetAsActiveSchema>

export const AcceptCertificateTransferRequestSchema = Type.Object(
  {},
  {
    ref: 'AcceptCertificateTransferRequest',
    description: 'The input for the AcceptCertificateTransfer operation.',
  },
)

export type AcceptCertificateTransferRequest = Static<typeof AcceptCertificateTransferRequestSchema>

export const AddThingToBillingGroupRequestSchema = Type.Object(
  {
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({
          description:
            '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
        }),
      ]),
    ),
    billingGroupArn: Type.Optional(
      Type.Intersect([
        BillingGroupArnSchema,
        Type.Any({ description: 'The ARN of the billing group.' }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the thing to be added to the billing group.' }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing to be added to the billing group.' }),
      ]),
    ),
  },
  { ref: 'AddThingToBillingGroupRequest' },
)

export type AddThingToBillingGroupRequest = Static<typeof AddThingToBillingGroupRequestSchema>

export const OverrideDynamicGroupsSchema = Type.Boolean({ ref: 'OverrideDynamicGroups' })

export type OverrideDynamicGroups = Static<typeof OverrideDynamicGroupsSchema>

export const AddThingToThingGroupRequestSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([
        ThingGroupNameSchema,
        Type.Any({ description: 'The name of the group to which you are adding a thing.' }),
      ]),
    ),
    thingGroupArn: Type.Optional(
      Type.Intersect([
        ThingGroupArnSchema,
        Type.Any({ description: 'The ARN of the group to which you are adding a thing.' }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the thing to add to a group.' }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing to add to a group.' }),
      ]),
    ),
    overrideDynamicGroups: Type.Optional(
      Type.Intersect([
        OverrideDynamicGroupsSchema,
        Type.Any({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        }),
      ]),
    ),
  },
  { ref: 'AddThingToThingGroupRequest' },
)

export type AddThingToThingGroupRequest = Static<typeof AddThingToThingGroupRequestSchema>

export const AlertTargetTypeSchema = Type.Literal('SNS', {
  ref: 'AlertTargetType',
  description: 'The type of alert target: one of "SNS".',
})

export type AlertTargetType = Static<typeof AlertTargetTypeSchema>

export const AllowAutoRegistrationSchema = Type.Boolean({ ref: 'AllowAutoRegistration' })

export type AllowAutoRegistration = Static<typeof AllowAutoRegistrationSchema>

export const AscendingOrderSchema = Type.Boolean({ ref: 'AscendingOrder' })

export type AscendingOrder = Static<typeof AscendingOrderSchema>

export const AssociateTargetsWithJobRequestSchema = Type.Object(
  {
    targets: Type.Intersect([
      JobTargetsSchema,
      Type.Any({ description: 'A list of thing group ARNs that define the targets of the job.' }),
    ]),
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({
          description:
            'An optional comment string describing why the job was associated with the targets.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateTargetsWithJobRequest' },
)

export type AssociateTargetsWithJobRequest = Static<typeof AssociateTargetsWithJobRequestSchema>

export const AttachPolicyRequestSchema = Type.Object(
  {
    target: Type.Intersect([
      PolicyTargetSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
      }),
    ]),
  },
  { ref: 'AttachPolicyRequest' },
)

export type AttachPolicyRequest = Static<typeof AttachPolicyRequestSchema>

export const PrincipalSchema = Type.String({ ref: 'Principal' })

export type Principal = Static<typeof PrincipalSchema>

export const AttachPrincipalPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'AttachPrincipalPolicyRequest',
    description: 'The input for the AttachPrincipalPolicy operation.',
  },
)

export type AttachPrincipalPolicyRequest = Static<typeof AttachPrincipalPolicyRequestSchema>

export const AttachSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'AttachSecurityProfileRequest' },
)

export type AttachSecurityProfileRequest = Static<typeof AttachSecurityProfileRequestSchema>

export const AttachThingPrincipalRequestSchema = Type.Object(
  {},
  {
    ref: 'AttachThingPrincipalRequest',
    description: 'The input for the AttachThingPrincipal operation.',
  },
)

export type AttachThingPrincipalRequest = Static<typeof AttachThingPrincipalRequestSchema>

export const AttributeKeySchema = Type.String({ ref: 'AttributeKey' })

export type AttributeKey = Static<typeof AttributeKeySchema>

export const AuditNotificationTypeSchema = Type.Literal('SNS', { ref: 'AuditNotificationType' })

export type AuditNotificationType = Static<typeof AuditNotificationTypeSchema>

export const AuthInfosSchema = Type.Array(AuthInfoSchema, {
  ref: 'AuthInfos',
  minItems: 1,
  maxItems: 10,
})

export type AuthInfos = Static<typeof AuthInfosSchema>

export const AwsJobAbortConfigSchema = Type.Object(
  {
    abortCriteriaList: Type.Intersect([
      AwsJobAbortCriteriaListSchema,
      Type.Any({
        description: 'The list of criteria that determine when and how to abort the job.',
      }),
    ]),
  },
  {
    ref: 'AwsJobAbortConfig',
    description: 'The criteria that determine when and how a job abort takes place.',
  },
)

export type AwsJobAbortConfig = Static<typeof AwsJobAbortConfigSchema>

export const AwsJobTimeoutConfigSchema = Type.Object(
  {
    inProgressTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        AwsJobTimeoutInProgressTimeoutInMinutesSchema,
        Type.Any({
          description:
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
        }),
      ]),
    ),
  },
  {
    ref: 'AwsJobTimeoutConfig',
    description:
      'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
  },
)

export type AwsJobTimeoutConfig = Static<typeof AwsJobTimeoutConfigSchema>

export const BehaviorCriteriaTypeSchema = Type.Union(
  [Type.Literal('STATIC'), Type.Literal('STATISTICAL'), Type.Literal('MACHINE_LEARNING')],
  { ref: 'BehaviorCriteriaType' },
)

export type BehaviorCriteriaType = Static<typeof BehaviorCriteriaTypeSchema>

export const BucketsAggregationTypeSchema = Type.Object(
  {
    termsAggregation: Type.Optional(
      Type.Intersect([
        TermsAggregationSchema,
        Type.Any({
          description:
            'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
        }),
      ]),
    ),
  },
  { ref: 'BucketsAggregationType', description: 'The type of bucketed aggregation performed.' },
)

export type BucketsAggregationType = Static<typeof BucketsAggregationTypeSchema>

export const CancelAuditMitigationActionsTaskRequestSchema = Type.Object(
  {},
  { ref: 'CancelAuditMitigationActionsTaskRequest' },
)

export type CancelAuditMitigationActionsTaskRequest = Static<
  typeof CancelAuditMitigationActionsTaskRequestSchema
>

export const CancelAuditTaskRequestSchema = Type.Object({}, { ref: 'CancelAuditTaskRequest' })

export type CancelAuditTaskRequest = Static<typeof CancelAuditTaskRequestSchema>

export const CancelCertificateTransferRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelCertificateTransferRequest',
    description: 'The input for the CancelCertificateTransfer operation.',
  },
)

export type CancelCertificateTransferRequest = Static<typeof CancelCertificateTransferRequestSchema>

export const CancelDetectMitigationActionsTaskRequestSchema = Type.Object(
  {},
  { ref: 'CancelDetectMitigationActionsTaskRequest' },
)

export type CancelDetectMitigationActionsTaskRequest = Static<
  typeof CancelDetectMitigationActionsTaskRequestSchema
>

export const ForceFlagSchema = Type.Boolean({ ref: 'ForceFlag' })

export type ForceFlag = Static<typeof ForceFlagSchema>

export const ExpectedVersionSchema = Type.Integer({ ref: 'ExpectedVersion' })

export type ExpectedVersion = Static<typeof ExpectedVersionSchema>

export const CancelJobExecutionRequestSchema = Type.Object(
  {
    expectedVersion: Type.Optional(
      Type.Intersect([
        ExpectedVersionSchema,
        Type.Any({
          description:
            '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
        }),
      ]),
    ),
    statusDetails: Type.Optional(
      Type.Intersect([
        DetailsMapSchema,
        Type.Any({
          description:
            'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
        }),
      ]),
    ),
  },
  { ref: 'CancelJobExecutionRequest' },
)

export type CancelJobExecutionRequest = Static<typeof CancelJobExecutionRequestSchema>

export const CancelJobRequestSchema = Type.Object(
  {
    reasonCode: Type.Optional(
      Type.Intersect([
        ReasonCodeSchema,
        Type.Any({
          description: '(Optional)A reason code string that explains why the job was canceled.',
        }),
      ]),
    ),
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({
          description: 'An optional comment string describing why the job was canceled.',
        }),
      ]),
    ),
  },
  { ref: 'CancelJobRequest' },
)

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const CertificateSigningRequestSchema = Type.String({
  ref: 'CertificateSigningRequest',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 4096,
})

export type CertificateSigningRequest = Static<typeof CertificateSigningRequestSchema>

export const ClearDefaultAuthorizerRequestSchema = Type.Object(
  {},
  { ref: 'ClearDefaultAuthorizerRequest' },
)

export type ClearDefaultAuthorizerRequest = Static<typeof ClearDefaultAuthorizerRequestSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[a-zA-Z0-9-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const ConfirmationTokenSchema = Type.String({
  ref: 'ConfirmationToken',
  minLength: 1,
  maxLength: 2048,
})

export type ConfirmationToken = Static<typeof ConfirmationTokenSchema>

export const ConfirmTopicRuleDestinationRequestSchema = Type.Object(
  {},
  { ref: 'ConfirmTopicRuleDestinationRequest' },
)

export type ConfirmTopicRuleDestinationRequest = Static<
  typeof ConfirmTopicRuleDestinationRequestSchema
>

export const CreateAuditSuppressionRequestSchema = Type.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' The epoch timestamp in seconds at which this suppression expires. ',
        }),
      ]),
    ),
    suppressIndefinitely: Type.Optional(
      Type.Intersect([
        SuppressIndefinitelySchema,
        Type.Any({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AuditDescriptionSchema,
        Type.Any({ description: ' The description of the audit suppression. ' }),
      ]),
    ),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
    ]),
  },
  { ref: 'CreateAuditSuppressionRequest' },
)

export type CreateAuditSuppressionRequest = Static<typeof CreateAuditSuppressionRequestSchema>

export const CreateAuthorizerRequestSchema = Type.Object(
  {
    authorizerFunctionArn: Type.Intersect([
      AuthorizerFunctionArnSchema,
      Type.Any({ description: "The ARN of the authorizer's Lambda function." }),
    ]),
    tokenKeyName: Type.Optional(
      Type.Intersect([
        TokenKeyNameSchema,
        Type.Any({
          description: 'The name of the token key used to extract the token from the HTTP headers.',
        }),
      ]),
    ),
    tokenSigningPublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeyMapSchema,
        Type.Any({
          description:
            'The public keys used to verify the digital signature returned by your custom authentication service.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AuthorizerStatusSchema,
        Type.Any({ description: 'The status of the create authorizer request.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
    signingDisabled: Type.Optional(
      Type.Intersect([
        BooleanKeySchema,
        Type.Any({
          description:
            'Specifies whether IoT validates the token signature in an authorization request.',
        }),
      ]),
    ),
    enableCachingForHttp: Type.Optional(
      Type.Intersect([
        EnableCachingForHttpSchema,
        Type.Any({
          description:
            '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAuthorizerRequest' },
)

export type CreateAuthorizerRequest = Static<typeof CreateAuthorizerRequestSchema>

export const CreateBillingGroupRequestSchema = Type.Object(
  {
    billingGroupProperties: Type.Optional(
      Type.Intersect([
        BillingGroupPropertiesSchema,
        Type.Any({ description: 'The properties of the billing group.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage the billing group.' }),
      ]),
    ),
  },
  { ref: 'CreateBillingGroupRequest' },
)

export type CreateBillingGroupRequest = Static<typeof CreateBillingGroupRequestSchema>

export const CreateCertificateFromCsrRequestSchema = Type.Object(
  {
    certificateSigningRequest: Type.Intersect([
      CertificateSigningRequestSchema,
      Type.Any({ description: 'The certificate signing request (CSR).' }),
    ]),
  },
  {
    ref: 'CreateCertificateFromCsrRequest',
    description: 'The input for the CreateCertificateFromCsr operation.',
  },
)

export type CreateCertificateFromCsrRequest = Static<typeof CreateCertificateFromCsrRequestSchema>

export const CreateCustomMetricRequestSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.Intersect([
        CustomMetricDisplayNameSchema,
        Type.Any({
          description:
            " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
        }),
      ]),
    ),
    metricType: Type.Intersect([
      CustomMetricTypeSchema,
      Type.Any({
        description:
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' Metadata that can be used to manage the custom metric. ' }),
      ]),
    ),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
    ]),
  },
  { ref: 'CreateCustomMetricRequest' },
)

export type CreateCustomMetricRequest = Static<typeof CreateCustomMetricRequestSchema>

export const CreateDimensionRequestSchema = Type.Object(
  {
    type: Type.Intersect([
      DimensionTypeSchema,
      Type.Any({
        description:
          'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
      }),
    ]),
    stringValues: Type.Intersect([
      DimensionStringValuesSchema,
      Type.Any({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata that can be used to manage the dimension.' }),
      ]),
    ),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
      }),
    ]),
  },
  { ref: 'CreateDimensionRequest' },
)

export type CreateDimensionRequest = Static<typeof CreateDimensionRequestSchema>

export const ServerCertificateArnsSchema = Type.Array(AcmCertificateArnSchema, {
  ref: 'ServerCertificateArns',
  minItems: 0,
  maxItems: 1,
})

export type ServerCertificateArns = Static<typeof ServerCertificateArnsSchema>

export const CreateDomainConfigurationRequestSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
    serverCertificateArns: Type.Optional(
      Type.Intersect([
        ServerCertificateArnsSchema,
        Type.Any({
          description:
            'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
        }),
      ]),
    ),
    validationCertificateArn: Type.Optional(
      Type.Intersect([
        AcmCertificateArnSchema,
        Type.Any({
          description:
            'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
        }),
      ]),
    ),
    authorizerConfig: Type.Optional(
      Type.Intersect([
        AuthorizerConfigSchema,
        Type.Any({
          description: 'An object that specifies the authorization service for a domain.',
        }),
      ]),
    ),
    serviceType: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({
          description:
            '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateDomainConfigurationRequest' },
)

export type CreateDomainConfigurationRequest = Static<typeof CreateDomainConfigurationRequestSchema>

export const CreateDynamicThingGroupRequestSchema = Type.Object(
  {
    thingGroupProperties: Type.Optional(
      Type.Intersect([
        ThingGroupPropertiesSchema,
        Type.Any({ description: 'The dynamic thing group properties.' }),
      ]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description:
            '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
      }),
    ]),
    queryVersion: Type.Optional(
      Type.Intersect([
        QueryVersionSchema,
        Type.Any({
          description:
            '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage the dynamic thing group.' }),
      ]),
    ),
  },
  { ref: 'CreateDynamicThingGroupRequest' },
)

export type CreateDynamicThingGroupRequest = Static<typeof CreateDynamicThingGroupRequestSchema>

export const CreateFleetMetricRequestSchema = Type.Object(
  {
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The search query string.' }),
    ]),
    aggregationType: Type.Intersect([
      AggregationTypeSchema,
      Type.Any({ description: 'The type of the aggregation query.' }),
    ]),
    period: Type.Intersect([
      FleetMetricPeriodSchema,
      Type.Any({
        description:
          'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
      }),
    ]),
    aggregationField: Type.Intersect([
      AggregationFieldSchema,
      Type.Any({ description: 'The field to aggregate.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        FleetMetricDescriptionSchema,
        Type.Any({ description: 'The fleet metric description.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The query version.' })]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index to search.' }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([
        FleetMetricUnitSchema,
        Type.Any({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata, which can be used to manage the fleet metric.' }),
      ]),
    ),
  },
  { ref: 'CreateFleetMetricRequest' },
)

export type CreateFleetMetricRequest = Static<typeof CreateFleetMetricRequestSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    targets: Type.Intersect([
      JobTargetsSchema,
      Type.Any({
        description: 'A list of things and thing groups to which the job should be sent.',
      }),
    ]),
    documentSource: Type.Optional(
      Type.Intersect([
        JobDocumentSourceSchema,
        Type.Any({
          description:
            "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        }),
      ]),
    ),
    document: Type.Optional(
      Type.Intersect([
        JobDocumentSchema,
        Type.Any({
          description:
            "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A short text description of the job.' }),
      ]),
    ),
    presignedUrlConfig: Type.Optional(
      Type.Intersect([
        PresignedUrlConfigSchema,
        Type.Any({ description: 'Configuration information for pre-signed S3 URLs.' }),
      ]),
    ),
    targetSelection: Type.Optional(
      Type.Intersect([
        TargetSelectionSchema,
        Type.Any({
          description:
            '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
        }),
      ]),
    ),
    jobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRolloutConfigSchema,
        Type.Any({ description: 'Allows you to create a staged rollout of the job.' }),
      ]),
    ),
    abortConfig: Type.Optional(
      Type.Intersect([
        AbortConfigSchema,
        Type.Any({ description: 'Allows you to create the criteria to abort a job.' }),
      ]),
    ),
    timeoutConfig: Type.Optional(
      Type.Intersect([
        TimeoutConfigSchema,
        Type.Any({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage the job.' }),
      ]),
    ),
    namespaceId: Type.Optional(
      Type.Intersect([
        NamespaceIdSchema,
        Type.Any({
          description:
            '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        }),
      ]),
    ),
    jobTemplateArn: Type.Optional(
      Type.Intersect([
        JobTemplateArnSchema,
        Type.Any({ description: 'The ARN of the job template used to create the job.' }),
      ]),
    ),
    jobExecutionsRetryConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRetryConfigSchema,
        Type.Any({ description: 'Allows you to create the criteria to retry a job.' }),
      ]),
    ),
    documentParameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({
          description:
            "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
        }),
      ]),
    ),
    schedulingConfig: Type.Optional(
      Type.Intersect([
        SchedulingConfigSchema,
        Type.Any({
          description:
            'The configuration that allows you to schedule a job for a future date and time in addition to specifying the end behavior for each job execution.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = Type.Object(
  {
    jobArn: Type.Optional(
      Type.Intersect([
        JobArnSchema,
        Type.Any({ description: 'The ARN of the job to use as the basis for the job template.' }),
      ]),
    ),
    documentSource: Type.Optional(
      Type.Intersect([
        JobDocumentSourceSchema,
        Type.Any({
          description:
            "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        }),
      ]),
    ),
    document: Type.Optional(
      Type.Intersect([
        JobDocumentSchema,
        Type.Any({
          description:
            "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        }),
      ]),
    ),
    description: Type.Intersect([
      JobDescriptionSchema,
      Type.Any({ description: 'A description of the job document.' }),
    ]),
    presignedUrlConfig: Type.Optional(PresignedUrlConfigSchema),
    jobExecutionsRolloutConfig: Type.Optional(JobExecutionsRolloutConfigSchema),
    abortConfig: Type.Optional(AbortConfigSchema),
    timeoutConfig: Type.Optional(TimeoutConfigSchema),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata that can be used to manage the job template.' }),
      ]),
    ),
    jobExecutionsRetryConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRetryConfigSchema,
        Type.Any({ description: 'Allows you to create the criteria to retry a job.' }),
      ]),
    ),
    maintenanceWindows: Type.Optional(
      Type.Intersect([
        MaintenanceWindowsSchema,
        Type.Any({
          description:
            'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobTemplateRequest' },
)

export type CreateJobTemplateRequest = Static<typeof CreateJobTemplateRequestSchema>

export const CreateKeysAndCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'CreateKeysAndCertificateRequest',
    description:
      '<p>The input for the CreateKeysAndCertificate operation.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificateRequest</a> action.</p>',
  },
)

export type CreateKeysAndCertificateRequest = Static<typeof CreateKeysAndCertificateRequestSchema>

export const CreateMitigationActionRequestSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description: 'The ARN of the IAM role that is used to apply the mitigation action.',
      }),
    ]),
    actionParams: Type.Intersect([
      MitigationActionParamsSchema,
      Type.Any({ description: 'Defines the type of action and the parameters for that action.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata that can be used to manage the mitigation action.' }),
      ]),
    ),
  },
  { ref: 'CreateMitigationActionRequest' },
)

export type CreateMitigationActionRequest = Static<typeof CreateMitigationActionRequestSchema>

export const CreateOTAUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        OTAUpdateDescriptionSchema,
        Type.Any({ description: 'The description of the OTA update.' }),
      ]),
    ),
    targets: Type.Intersect([
      TargetsSchema,
      Type.Any({ description: 'The devices targeted to receive OTA updates.' }),
    ]),
    protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
        }),
      ]),
    ),
    targetSelection: Type.Optional(
      Type.Intersect([
        TargetSelectionSchema,
        Type.Any({
          description:
            'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
        }),
      ]),
    ),
    awsJobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        AwsJobExecutionsRolloutConfigSchema,
        Type.Any({ description: 'Configuration for the rollout of OTA updates.' }),
      ]),
    ),
    awsJobPresignedUrlConfig: Type.Optional(
      Type.Intersect([
        AwsJobPresignedUrlConfigSchema,
        Type.Any({ description: 'Configuration information for pre-signed URLs.' }),
      ]),
    ),
    awsJobAbortConfig: Type.Optional(
      Type.Intersect([
        AwsJobAbortConfigSchema,
        Type.Any({
          description: 'The criteria that determine when and how a job abort takes place.',
        }),
      ]),
    ),
    awsJobTimeoutConfig: Type.Optional(
      Type.Intersect([
        AwsJobTimeoutConfigSchema,
        Type.Any({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
        }),
      ]),
    ),
    files: Type.Intersect([
      OTAUpdateFilesSchema,
      Type.Any({ description: 'The files to be streamed by the OTA update.' }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
      }),
    ]),
    additionalParameters: Type.Optional(
      Type.Intersect([
        AdditionalParameterMapSchema,
        Type.Any({
          description: 'A list of additional OTA update parameters which are name-value pairs.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage updates.' }),
      ]),
    ),
  },
  { ref: 'CreateOTAUpdateRequest' },
)

export type CreateOTAUpdateRequest = Static<typeof CreateOTAUpdateRequestSchema>

export const CreatePolicyRequestSchema = Type.Object(
  {
    policyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePolicyRequest', description: 'The input for the CreatePolicy operation.' },
)

export type CreatePolicyRequest = Static<typeof CreatePolicyRequestSchema>

export const SetAsDefaultSchema = Type.Boolean({ ref: 'SetAsDefault' })

export type SetAsDefault = Static<typeof SetAsDefaultSchema>

export const CreatePolicyVersionRequestSchema = Type.Object(
  {
    policyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
      }),
    ]),
  },
  {
    ref: 'CreatePolicyVersionRequest',
    description: 'The input for the CreatePolicyVersion operation.',
  },
)

export type CreatePolicyVersionRequest = Static<typeof CreatePolicyVersionRequestSchema>

export const CreateProvisioningClaimRequestSchema = Type.Object(
  {},
  { ref: 'CreateProvisioningClaimRequest' },
)

export type CreateProvisioningClaimRequest = Static<typeof CreateProvisioningClaimRequestSchema>

export const CreateProvisioningTemplateRequestSchema = Type.Object(
  {
    templateName: Type.Intersect([
      TemplateNameSchema,
      Type.Any({ description: 'The name of the provisioning template.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        TemplateDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning template.' }),
      ]),
    ),
    templateBody: Type.Intersect([
      TemplateBodySchema,
      Type.Any({ description: 'The JSON formatted contents of the provisioning template.' }),
    ]),
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True to enable the provisioning template, otherwise false.' }),
      ]),
    ),
    provisioningRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
      }),
    ]),
    preProvisioningHook: Type.Optional(
      Type.Intersect([
        ProvisioningHookSchema,
        Type.Any({
          description:
            'Creates a pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TemplateTypeSchema,
        Type.Any({
          description:
            'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateProvisioningTemplateRequest' },
)

export type CreateProvisioningTemplateRequest = Static<
  typeof CreateProvisioningTemplateRequestSchema
>

export const CreateProvisioningTemplateVersionRequestSchema = Type.Object(
  {
    templateBody: Type.Intersect([
      TemplateBodySchema,
      Type.Any({ description: 'The JSON formatted contents of the provisioning template.' }),
    ]),
  },
  { ref: 'CreateProvisioningTemplateVersionRequest' },
)

export type CreateProvisioningTemplateVersionRequest = Static<
  typeof CreateProvisioningTemplateVersionRequestSchema
>

export const CreateRoleAliasRequestSchema = Type.Object(
  {
    roleArn: Type.Intersect([RoleArnSchema, Type.Any({ description: 'The role ARN.' })]),
    credentialDurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialDurationSecondsSchema,
        Type.Any({
          description:
            '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateRoleAliasRequest' },
)

export type CreateRoleAliasRequest = Static<typeof CreateRoleAliasRequestSchema>

export const CreateScheduledAuditRequestSchema = Type.Object(
  {
    frequency: Type.Intersect([
      AuditFrequencySchema,
      Type.Any({
        description:
          'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
      }),
    ]),
    dayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
        }),
      ]),
    ),
    dayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        }),
      ]),
    ),
    targetCheckNames: Type.Intersect([
      TargetAuditCheckNamesSchema,
      Type.Any({
        description:
          'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata that can be used to manage the scheduled audit.' }),
      ]),
    ),
  },
  { ref: 'CreateScheduledAuditRequest' },
)

export type CreateScheduledAuditRequest = Static<typeof CreateScheduledAuditRequestSchema>

export const CreateSecurityProfileRequestSchema = Type.Object(
  {
    securityProfileDescription: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'A description of the security profile.' }),
      ]),
    ),
    behaviors: Type.Optional(
      Type.Intersect([
        BehaviorsSchema,
        Type.Any({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
      ]),
    ),
    alertTargets: Type.Optional(
      Type.Intersect([
        AlertTargetsSchema,
        Type.Any({
          description:
            'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
        }),
      ]),
    ),
    additionalMetricsToRetain: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainListSchema,
        Type.Any({
          description:
            "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
      ]),
    ),
    additionalMetricsToRetainV2: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainV2ListSchema,
        Type.Any({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata that can be used to manage the security profile.' }),
      ]),
    ),
  },
  { ref: 'CreateSecurityProfileRequest' },
)

export type CreateSecurityProfileRequest = Static<typeof CreateSecurityProfileRequestSchema>

export const CreateStreamRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'A description of the stream.' }),
      ]),
    ),
    files: Type.Intersect([StreamFilesSchema, Type.Any({ description: 'The files to stream.' })]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description: 'An IAM role that allows the IoT service principal to access your S3 files.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage streams.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamRequest' },
)

export type CreateStreamRequest = Static<typeof CreateStreamRequestSchema>

export const CreateThingGroupRequestSchema = Type.Object(
  {
    parentGroupName: Type.Optional(
      Type.Intersect([
        ThingGroupNameSchema,
        Type.Any({ description: 'The name of the parent thing group.' }),
      ]),
    ),
    thingGroupProperties: Type.Optional(
      Type.Intersect([
        ThingGroupPropertiesSchema,
        Type.Any({ description: 'The thing group properties.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage the thing group.' }),
      ]),
    ),
  },
  { ref: 'CreateThingGroupRequest' },
)

export type CreateThingGroupRequest = Static<typeof CreateThingGroupRequestSchema>

export const CreateThingRequestSchema = Type.Object(
  {
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({ description: 'The name of the thing type associated with the new thing.' }),
      ]),
    ),
    attributePayload: Type.Optional(
      Type.Intersect([
        AttributePayloadSchema,
        Type.Any({
          description:
            '<p>The attribute payload, which consists of up to three name/value pairs in a JSON document. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
        }),
      ]),
    ),
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({ description: 'The name of the billing group the thing will be added to.' }),
      ]),
    ),
  },
  { ref: 'CreateThingRequest', description: 'The input for the CreateThing operation.' },
)

export type CreateThingRequest = Static<typeof CreateThingRequestSchema>

export const CreateThingTypeRequestSchema = Type.Object(
  {
    thingTypeProperties: Type.Optional(
      Type.Intersect([
        ThingTypePropertiesSchema,
        Type.Any({
          description:
            'The ThingTypeProperties for the thing type to create. It contains information about the new thing type including a description, and a list of searchable thing attribute names.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Metadata which can be used to manage the thing type.' }),
      ]),
    ),
  },
  { ref: 'CreateThingTypeRequest', description: 'The input for the CreateThingType operation.' },
)

export type CreateThingTypeRequest = Static<typeof CreateThingTypeRequestSchema>

export const TopicRuleDestinationConfigurationSchema = Type.Object(
  {
    httpUrlConfiguration: Type.Optional(
      Type.Intersect([
        HttpUrlDestinationConfigurationSchema,
        Type.Any({ description: 'Configuration of the HTTP URL.' }),
      ]),
    ),
    vpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcDestinationConfigurationSchema,
        Type.Any({ description: 'Configuration of the virtual private cloud (VPC) connection.' }),
      ]),
    ),
  },
  {
    ref: 'TopicRuleDestinationConfiguration',
    description: 'Configuration of the topic rule destination.',
  },
)

export type TopicRuleDestinationConfiguration = Static<
  typeof TopicRuleDestinationConfigurationSchema
>

export const CreateTopicRuleDestinationRequestSchema = Type.Object(
  {
    destinationConfiguration: Type.Intersect([
      TopicRuleDestinationConfigurationSchema,
      Type.Any({ description: 'The topic rule destination configuration.' }),
    ]),
  },
  { ref: 'CreateTopicRuleDestinationRequest' },
)

export type CreateTopicRuleDestinationRequest = Static<
  typeof CreateTopicRuleDestinationRequestSchema
>

export const TopicRulePayloadSchema = Type.Object(
  {
    sql: Type.Intersect([
      SQLSchema,
      Type.Any({
        description:
          'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the rule.' }),
      ]),
    ),
    actions: Type.Intersect([
      ActionListSchema,
      Type.Any({ description: 'The actions associated with the rule.' }),
    ]),
    ruleDisabled: Type.Optional(
      Type.Intersect([
        IsDisabledSchema,
        Type.Any({ description: 'Specifies whether the rule is disabled.' }),
      ]),
    ),
    awsIotSqlVersion: Type.Optional(
      Type.Intersect([
        AwsIotSqlVersionSchema,
        Type.Any({
          description: 'The version of the SQL rules engine to use when evaluating the rule.',
        }),
      ]),
    ),
    errorAction: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'The action to take when an error occurs.' }),
      ]),
    ),
  },
  { ref: 'TopicRulePayload', description: 'Describes a rule.' },
)

export type TopicRulePayload = Static<typeof TopicRulePayloadSchema>

export const CreateTopicRuleRequestSchema = Type.Object(
  {
    topicRulePayload: Type.Intersect([
      TopicRulePayloadSchema,
      Type.Any({ description: 'The rule payload.' }),
    ]),
  },
  { ref: 'CreateTopicRuleRequest', description: 'The input for the CreateTopicRule operation.' },
)

export type CreateTopicRuleRequest = Static<typeof CreateTopicRuleRequestSchema>

export const DeleteScheduledAuditsSchema = Type.Boolean({ ref: 'DeleteScheduledAudits' })

export type DeleteScheduledAudits = Static<typeof DeleteScheduledAuditsSchema>

export const DeleteAccountAuditConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteAccountAuditConfigurationRequest' },
)

export type DeleteAccountAuditConfigurationRequest = Static<
  typeof DeleteAccountAuditConfigurationRequestSchema
>

export const DeleteAdditionalMetricsToRetainSchema = Type.Boolean({
  ref: 'DeleteAdditionalMetricsToRetain',
})

export type DeleteAdditionalMetricsToRetain = Static<typeof DeleteAdditionalMetricsToRetainSchema>

export const DeleteAlertTargetsSchema = Type.Boolean({ ref: 'DeleteAlertTargets' })

export type DeleteAlertTargets = Static<typeof DeleteAlertTargetsSchema>

export const DeleteAuditSuppressionRequestSchema = Type.Object(
  { checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema },
  { ref: 'DeleteAuditSuppressionRequest' },
)

export type DeleteAuditSuppressionRequest = Static<typeof DeleteAuditSuppressionRequestSchema>

export const DeleteAuthorizerRequestSchema = Type.Object({}, { ref: 'DeleteAuthorizerRequest' })

export type DeleteAuthorizerRequest = Static<typeof DeleteAuthorizerRequestSchema>

export const DeleteBehaviorsSchema = Type.Boolean({ ref: 'DeleteBehaviors' })

export type DeleteBehaviors = Static<typeof DeleteBehaviorsSchema>

export const OptionalVersionSchema = Type.Integer({ ref: 'OptionalVersion' })

export type OptionalVersion = Static<typeof OptionalVersionSchema>

export const DeleteBillingGroupRequestSchema = Type.Object({}, { ref: 'DeleteBillingGroupRequest' })

export type DeleteBillingGroupRequest = Static<typeof DeleteBillingGroupRequestSchema>

export const DeleteCACertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteCACertificateRequest',
    description: 'Input for the DeleteCACertificate operation.',
  },
)

export type DeleteCACertificateRequest = Static<typeof DeleteCACertificateRequestSchema>

export const ForceDeleteSchema = Type.Boolean({ ref: 'ForceDelete' })

export type ForceDelete = Static<typeof ForceDeleteSchema>

export const DeleteCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteCertificateRequest',
    description: 'The input for the DeleteCertificate operation.',
  },
)

export type DeleteCertificateRequest = Static<typeof DeleteCertificateRequestSchema>

export const DeleteCustomMetricRequestSchema = Type.Object({}, { ref: 'DeleteCustomMetricRequest' })

export type DeleteCustomMetricRequest = Static<typeof DeleteCustomMetricRequestSchema>

export const DeleteDimensionRequestSchema = Type.Object({}, { ref: 'DeleteDimensionRequest' })

export type DeleteDimensionRequest = Static<typeof DeleteDimensionRequestSchema>

export const DeleteDomainConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDomainConfigurationRequest' },
)

export type DeleteDomainConfigurationRequest = Static<typeof DeleteDomainConfigurationRequestSchema>

export const DeleteDynamicThingGroupRequestSchema = Type.Object(
  {},
  { ref: 'DeleteDynamicThingGroupRequest' },
)

export type DeleteDynamicThingGroupRequest = Static<typeof DeleteDynamicThingGroupRequestSchema>

export const DeleteFleetMetricRequestSchema = Type.Object({}, { ref: 'DeleteFleetMetricRequest' })

export type DeleteFleetMetricRequest = Static<typeof DeleteFleetMetricRequestSchema>

export const DeleteJobExecutionRequestSchema = Type.Object({}, { ref: 'DeleteJobExecutionRequest' })

export type DeleteJobExecutionRequest = Static<typeof DeleteJobExecutionRequestSchema>

export const DeleteJobRequestSchema = Type.Object({}, { ref: 'DeleteJobRequest' })

export type DeleteJobRequest = Static<typeof DeleteJobRequestSchema>

export const DeleteJobTemplateRequestSchema = Type.Object({}, { ref: 'DeleteJobTemplateRequest' })

export type DeleteJobTemplateRequest = Static<typeof DeleteJobTemplateRequestSchema>

export const DeleteMitigationActionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMitigationActionRequest' },
)

export type DeleteMitigationActionRequest = Static<typeof DeleteMitigationActionRequestSchema>

export const DeleteStreamSchema = Type.Boolean({ ref: 'DeleteStream' })

export type DeleteStream = Static<typeof DeleteStreamSchema>

export const ForceDeleteAWSJobSchema = Type.Boolean({ ref: 'ForceDeleteAWSJob' })

export type ForceDeleteAWSJob = Static<typeof ForceDeleteAWSJobSchema>

export const DeleteOTAUpdateRequestSchema = Type.Object({}, { ref: 'DeleteOTAUpdateRequest' })

export type DeleteOTAUpdateRequest = Static<typeof DeleteOTAUpdateRequestSchema>

export const DeletePolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeletePolicyRequest', description: 'The input for the DeletePolicy operation.' },
)

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const DeletePolicyVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeletePolicyVersionRequest',
    description: 'The input for the DeletePolicyVersion operation.',
  },
)

export type DeletePolicyVersionRequest = Static<typeof DeletePolicyVersionRequestSchema>

export const DeleteProvisioningTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DeleteProvisioningTemplateRequest' },
)

export type DeleteProvisioningTemplateRequest = Static<
  typeof DeleteProvisioningTemplateRequestSchema
>

export const DeleteProvisioningTemplateVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteProvisioningTemplateVersionRequest' },
)

export type DeleteProvisioningTemplateVersionRequest = Static<
  typeof DeleteProvisioningTemplateVersionRequestSchema
>

export const DeleteRegistrationCodeRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteRegistrationCodeRequest',
    description: 'The input for the DeleteRegistrationCode operation.',
  },
)

export type DeleteRegistrationCodeRequest = Static<typeof DeleteRegistrationCodeRequestSchema>

export const DeleteRoleAliasRequestSchema = Type.Object({}, { ref: 'DeleteRoleAliasRequest' })

export type DeleteRoleAliasRequest = Static<typeof DeleteRoleAliasRequestSchema>

export const DeleteScheduledAuditRequestSchema = Type.Object(
  {},
  { ref: 'DeleteScheduledAuditRequest' },
)

export type DeleteScheduledAuditRequest = Static<typeof DeleteScheduledAuditRequestSchema>

export const DeleteSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteSecurityProfileRequest' },
)

export type DeleteSecurityProfileRequest = Static<typeof DeleteSecurityProfileRequestSchema>

export const DeleteStreamRequestSchema = Type.Object({}, { ref: 'DeleteStreamRequest' })

export type DeleteStreamRequest = Static<typeof DeleteStreamRequestSchema>

export const DeleteThingGroupRequestSchema = Type.Object({}, { ref: 'DeleteThingGroupRequest' })

export type DeleteThingGroupRequest = Static<typeof DeleteThingGroupRequestSchema>

export const DeleteThingRequestSchema = Type.Object(
  {},
  { ref: 'DeleteThingRequest', description: 'The input for the DeleteThing operation.' },
)

export type DeleteThingRequest = Static<typeof DeleteThingRequestSchema>

export const DeleteThingTypeRequestSchema = Type.Object(
  {},
  { ref: 'DeleteThingTypeRequest', description: 'The input for the DeleteThingType operation.' },
)

export type DeleteThingTypeRequest = Static<typeof DeleteThingTypeRequestSchema>

export const DeleteTopicRuleDestinationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteTopicRuleDestinationRequest' },
)

export type DeleteTopicRuleDestinationRequest = Static<
  typeof DeleteTopicRuleDestinationRequestSchema
>

export const DeleteTopicRuleRequestSchema = Type.Object(
  {},
  { ref: 'DeleteTopicRuleRequest', description: 'The input for the DeleteTopicRule operation.' },
)

export type DeleteTopicRuleRequest = Static<typeof DeleteTopicRuleRequestSchema>

export const DeleteV2LoggingLevelRequestSchema = Type.Object(
  {},
  { ref: 'DeleteV2LoggingLevelRequest' },
)

export type DeleteV2LoggingLevelRequest = Static<typeof DeleteV2LoggingLevelRequestSchema>

export const UndoDeprecateSchema = Type.Boolean({ ref: 'UndoDeprecate' })

export type UndoDeprecate = Static<typeof UndoDeprecateSchema>

export const DeprecateThingTypeRequestSchema = Type.Object(
  {
    undoDeprecate: Type.Optional(
      Type.Intersect([
        UndoDeprecateSchema,
        Type.Any({
          description:
            'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeprecateThingTypeRequest',
    description: 'The input for the DeprecateThingType operation.',
  },
)

export type DeprecateThingTypeRequest = Static<typeof DeprecateThingTypeRequestSchema>

export const DescribeAccountAuditConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccountAuditConfigurationRequest' },
)

export type DescribeAccountAuditConfigurationRequest = Static<
  typeof DescribeAccountAuditConfigurationRequestSchema
>

export const DescribeAuditFindingRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAuditFindingRequest' },
)

export type DescribeAuditFindingRequest = Static<typeof DescribeAuditFindingRequestSchema>

export const DescribeAuditMitigationActionsTaskRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAuditMitigationActionsTaskRequest' },
)

export type DescribeAuditMitigationActionsTaskRequest = Static<
  typeof DescribeAuditMitigationActionsTaskRequestSchema
>

export const DescribeAuditSuppressionRequestSchema = Type.Object(
  { checkName: AuditCheckNameSchema, resourceIdentifier: ResourceIdentifierSchema },
  { ref: 'DescribeAuditSuppressionRequest' },
)

export type DescribeAuditSuppressionRequest = Static<typeof DescribeAuditSuppressionRequestSchema>

export const DescribeAuditTaskRequestSchema = Type.Object({}, { ref: 'DescribeAuditTaskRequest' })

export type DescribeAuditTaskRequest = Static<typeof DescribeAuditTaskRequestSchema>

export const DescribeAuthorizerRequestSchema = Type.Object({}, { ref: 'DescribeAuthorizerRequest' })

export type DescribeAuthorizerRequest = Static<typeof DescribeAuthorizerRequestSchema>

export const DescribeBillingGroupRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBillingGroupRequest' },
)

export type DescribeBillingGroupRequest = Static<typeof DescribeBillingGroupRequestSchema>

export const DescribeCACertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeCACertificateRequest',
    description: 'The input for the DescribeCACertificate operation.',
  },
)

export type DescribeCACertificateRequest = Static<typeof DescribeCACertificateRequestSchema>

export const DescribeCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeCertificateRequest',
    description: 'The input for the DescribeCertificate operation.',
  },
)

export type DescribeCertificateRequest = Static<typeof DescribeCertificateRequestSchema>

export const DescribeCustomMetricRequestSchema = Type.Object(
  {},
  { ref: 'DescribeCustomMetricRequest' },
)

export type DescribeCustomMetricRequest = Static<typeof DescribeCustomMetricRequestSchema>

export const DescribeDefaultAuthorizerRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDefaultAuthorizerRequest' },
)

export type DescribeDefaultAuthorizerRequest = Static<typeof DescribeDefaultAuthorizerRequestSchema>

export const DescribeDetectMitigationActionsTaskRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDetectMitigationActionsTaskRequest' },
)

export type DescribeDetectMitigationActionsTaskRequest = Static<
  typeof DescribeDetectMitigationActionsTaskRequestSchema
>

export const DescribeDimensionRequestSchema = Type.Object({}, { ref: 'DescribeDimensionRequest' })

export type DescribeDimensionRequest = Static<typeof DescribeDimensionRequestSchema>

export const DescribeDomainConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeDomainConfigurationRequest' },
)

export type DescribeDomainConfigurationRequest = Static<
  typeof DescribeDomainConfigurationRequestSchema
>

export const EndpointTypeSchema = Type.String({
  ref: 'EndpointType',
  pattern: '[\\s\\S]*',
  maxLength: 128,
})

export type EndpointType = Static<typeof EndpointTypeSchema>

export const DescribeEndpointRequestSchema = Type.Object(
  {},
  { ref: 'DescribeEndpointRequest', description: 'The input for the DescribeEndpoint operation.' },
)

export type DescribeEndpointRequest = Static<typeof DescribeEndpointRequestSchema>

export const DescribeEventConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeEventConfigurationsRequest' },
)

export type DescribeEventConfigurationsRequest = Static<
  typeof DescribeEventConfigurationsRequestSchema
>

export const DescribeFleetMetricRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFleetMetricRequest' },
)

export type DescribeFleetMetricRequest = Static<typeof DescribeFleetMetricRequestSchema>

export const DescribeIndexRequestSchema = Type.Object({}, { ref: 'DescribeIndexRequest' })

export type DescribeIndexRequest = Static<typeof DescribeIndexRequestSchema>

export const DescribeJobExecutionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeJobExecutionRequest' },
)

export type DescribeJobExecutionRequest = Static<typeof DescribeJobExecutionRequestSchema>

export const DescribeJobRequestSchema = Type.Object({}, { ref: 'DescribeJobRequest' })

export type DescribeJobRequest = Static<typeof DescribeJobRequestSchema>

export const DescribeJobTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DescribeJobTemplateRequest' },
)

export type DescribeJobTemplateRequest = Static<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedJobTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DescribeManagedJobTemplateRequest' },
)

export type DescribeManagedJobTemplateRequest = Static<
  typeof DescribeManagedJobTemplateRequestSchema
>

export const DescribeMitigationActionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeMitigationActionRequest' },
)

export type DescribeMitigationActionRequest = Static<typeof DescribeMitigationActionRequestSchema>

export const DescribeProvisioningTemplateRequestSchema = Type.Object(
  {},
  { ref: 'DescribeProvisioningTemplateRequest' },
)

export type DescribeProvisioningTemplateRequest = Static<
  typeof DescribeProvisioningTemplateRequestSchema
>

export const DescribeProvisioningTemplateVersionRequestSchema = Type.Object(
  {},
  { ref: 'DescribeProvisioningTemplateVersionRequest' },
)

export type DescribeProvisioningTemplateVersionRequest = Static<
  typeof DescribeProvisioningTemplateVersionRequestSchema
>

export const DescribeRoleAliasRequestSchema = Type.Object({}, { ref: 'DescribeRoleAliasRequest' })

export type DescribeRoleAliasRequest = Static<typeof DescribeRoleAliasRequestSchema>

export const DescribeScheduledAuditRequestSchema = Type.Object(
  {},
  { ref: 'DescribeScheduledAuditRequest' },
)

export type DescribeScheduledAuditRequest = Static<typeof DescribeScheduledAuditRequestSchema>

export const DescribeSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'DescribeSecurityProfileRequest' },
)

export type DescribeSecurityProfileRequest = Static<typeof DescribeSecurityProfileRequestSchema>

export const DescribeStreamRequestSchema = Type.Object({}, { ref: 'DescribeStreamRequest' })

export type DescribeStreamRequest = Static<typeof DescribeStreamRequestSchema>

export const DescribeThingGroupRequestSchema = Type.Object({}, { ref: 'DescribeThingGroupRequest' })

export type DescribeThingGroupRequest = Static<typeof DescribeThingGroupRequestSchema>

export const DescribeThingRegistrationTaskRequestSchema = Type.Object(
  {},
  { ref: 'DescribeThingRegistrationTaskRequest' },
)

export type DescribeThingRegistrationTaskRequest = Static<
  typeof DescribeThingRegistrationTaskRequestSchema
>

export const DescribeThingRequestSchema = Type.Object(
  {},
  { ref: 'DescribeThingRequest', description: 'The input for the DescribeThing operation.' },
)

export type DescribeThingRequest = Static<typeof DescribeThingRequestSchema>

export const DescribeThingTypeRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeThingTypeRequest',
    description: 'The input for the DescribeThingType operation.',
  },
)

export type DescribeThingTypeRequest = Static<typeof DescribeThingTypeRequestSchema>

export const DetachPolicyRequestSchema = Type.Object(
  {
    target: Type.Intersect([
      PolicyTargetSchema,
      Type.Any({ description: 'The target from which the policy will be detached.' }),
    ]),
  },
  { ref: 'DetachPolicyRequest' },
)

export type DetachPolicyRequest = Static<typeof DetachPolicyRequestSchema>

export const DetachPrincipalPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'DetachPrincipalPolicyRequest',
    description: 'The input for the DetachPrincipalPolicy operation.',
  },
)

export type DetachPrincipalPolicyRequest = Static<typeof DetachPrincipalPolicyRequestSchema>

export const DetachSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'DetachSecurityProfileRequest' },
)

export type DetachSecurityProfileRequest = Static<typeof DetachSecurityProfileRequestSchema>

export const DetachThingPrincipalRequestSchema = Type.Object(
  {},
  {
    ref: 'DetachThingPrincipalRequest',
    description: 'The input for the DetachThingPrincipal operation.',
  },
)

export type DetachThingPrincipalRequest = Static<typeof DetachThingPrincipalRequestSchema>

export const DetailsKeySchema = Type.String({
  ref: 'DetailsKey',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type DetailsKey = Static<typeof DetailsKeySchema>

export const DetectMitigationActionsToExecuteListSchema = Type.Array(MitigationActionNameSchema, {
  ref: 'DetectMitigationActionsToExecuteList',
  minItems: 1,
  maxItems: 5,
})

export type DetectMitigationActionsToExecuteList = Static<
  typeof DetectMitigationActionsToExecuteListSchema
>

export const DisableTopicRuleRequestSchema = Type.Object(
  {},
  {
    ref: 'DisableTopicRuleRequest',
    description: 'The input for the DisableTopicRuleRequest operation.',
  },
)

export type DisableTopicRuleRequest = Static<typeof DisableTopicRuleRequestSchema>

export const EnableTopicRuleRequestSchema = Type.Object(
  {},
  {
    ref: 'EnableTopicRuleRequest',
    description: 'The input for the EnableTopicRuleRequest operation.',
  },
)

export type EnableTopicRuleRequest = Static<typeof EnableTopicRuleRequestSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('THING'),
    Type.Literal('THING_GROUP'),
    Type.Literal('THING_TYPE'),
    Type.Literal('THING_GROUP_MEMBERSHIP'),
    Type.Literal('THING_GROUP_HIERARCHY'),
    Type.Literal('THING_TYPE_ASSOCIATION'),
    Type.Literal('JOB'),
    Type.Literal('JOB_EXECUTION'),
    Type.Literal('POLICY'),
    Type.Literal('CERTIFICATE'),
    Type.Literal('CA_CERTIFICATE'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const TinyMaxResultsSchema = Type.Integer({ ref: 'TinyMaxResults', minimum: 1, maximum: 10 })

export type TinyMaxResults = Static<typeof TinyMaxResultsSchema>

export const GetBehaviorModelTrainingSummariesRequestSchema = Type.Object(
  {},
  { ref: 'GetBehaviorModelTrainingSummariesRequest' },
)

export type GetBehaviorModelTrainingSummariesRequest = Static<
  typeof GetBehaviorModelTrainingSummariesRequestSchema
>

export const GetBucketsAggregationRequestSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index to search.' }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The search query string.' }),
    ]),
    aggregationField: Type.Intersect([
      AggregationFieldSchema,
      Type.Any({ description: 'The aggregation field.' }),
    ]),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The version of the query.' })]),
    ),
    bucketsAggregationType: Type.Intersect([
      BucketsAggregationTypeSchema,
      Type.Any({
        description:
          'The basic control of the response shape and the bucket aggregation type to perform. ',
      }),
    ]),
  },
  { ref: 'GetBucketsAggregationRequest' },
)

export type GetBucketsAggregationRequest = Static<typeof GetBucketsAggregationRequestSchema>

export const GetCardinalityRequestSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index to search.' }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The search query string.' }),
    ]),
    aggregationField: Type.Optional(
      Type.Intersect([
        AggregationFieldSchema,
        Type.Any({ description: 'The field to aggregate.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The query version.' })]),
    ),
  },
  { ref: 'GetCardinalityRequest' },
)

export type GetCardinalityRequest = Static<typeof GetCardinalityRequestSchema>

export const GetEffectivePoliciesRequestSchema = Type.Object(
  {
    principal: Type.Optional(
      Type.Intersect([
        PrincipalSchema,
        Type.Any({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        }),
      ]),
    ),
    cognitoIdentityPoolId: Type.Optional(
      Type.Intersect([
        CognitoIdentityPoolIdSchema,
        Type.Any({ description: 'The Cognito identity pool ID.' }),
      ]),
    ),
  },
  { ref: 'GetEffectivePoliciesRequest' },
)

export type GetEffectivePoliciesRequest = Static<typeof GetEffectivePoliciesRequestSchema>

export const GetIndexingConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'GetIndexingConfigurationRequest' },
)

export type GetIndexingConfigurationRequest = Static<typeof GetIndexingConfigurationRequestSchema>

export const GetJobDocumentRequestSchema = Type.Object({}, { ref: 'GetJobDocumentRequest' })

export type GetJobDocumentRequest = Static<typeof GetJobDocumentRequestSchema>

export const GetLoggingOptionsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetLoggingOptionsRequest',
    description: 'The input for the GetLoggingOptions operation.',
  },
)

export type GetLoggingOptionsRequest = Static<typeof GetLoggingOptionsRequestSchema>

export const GetOTAUpdateRequestSchema = Type.Object({}, { ref: 'GetOTAUpdateRequest' })

export type GetOTAUpdateRequest = Static<typeof GetOTAUpdateRequestSchema>

export const PercentListSchema = Type.Array(PercentSchema, { ref: 'PercentList' })

export type PercentList = Static<typeof PercentListSchema>

export const GetPercentilesRequestSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({ description: 'The name of the index to search.' }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The search query string.' }),
    ]),
    aggregationField: Type.Optional(
      Type.Intersect([
        AggregationFieldSchema,
        Type.Any({ description: 'The field to aggregate.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The query version.' })]),
    ),
    percents: Type.Optional(
      Type.Intersect([
        PercentListSchema,
        Type.Any({ description: 'The percentile groups returned.' }),
      ]),
    ),
  },
  { ref: 'GetPercentilesRequest' },
)

export type GetPercentilesRequest = Static<typeof GetPercentilesRequestSchema>

export const GetPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetPolicyRequest', description: 'The input for the GetPolicy operation.' },
)

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const GetPolicyVersionRequestSchema = Type.Object(
  {},
  { ref: 'GetPolicyVersionRequest', description: 'The input for the GetPolicyVersion operation.' },
)

export type GetPolicyVersionRequest = Static<typeof GetPolicyVersionRequestSchema>

export const GetRegistrationCodeRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRegistrationCodeRequest',
    description: 'The input to the GetRegistrationCode operation.',
  },
)

export type GetRegistrationCodeRequest = Static<typeof GetRegistrationCodeRequestSchema>

export const GetStatisticsRequestSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description:
            'The name of the index to search. The default value is <code>AWS_Things</code>.',
        }),
      ]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
      }),
    ]),
    aggregationField: Type.Optional(
      Type.Intersect([
        AggregationFieldSchema,
        Type.Any({ description: 'The aggregation field name.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([
        QueryVersionSchema,
        Type.Any({ description: 'The version of the query used to search.' }),
      ]),
    ),
  },
  { ref: 'GetStatisticsRequest' },
)

export type GetStatisticsRequest = Static<typeof GetStatisticsRequestSchema>

export const GetTopicRuleDestinationRequestSchema = Type.Object(
  {},
  { ref: 'GetTopicRuleDestinationRequest' },
)

export type GetTopicRuleDestinationRequest = Static<typeof GetTopicRuleDestinationRequestSchema>

export const GetTopicRuleRequestSchema = Type.Object(
  {},
  { ref: 'GetTopicRuleRequest', description: 'The input for the GetTopicRule operation.' },
)

export type GetTopicRuleRequest = Static<typeof GetTopicRuleRequestSchema>

export const GetV2LoggingOptionsRequestSchema = Type.Object(
  {},
  { ref: 'GetV2LoggingOptionsRequest' },
)

export type GetV2LoggingOptionsRequest = Static<typeof GetV2LoggingOptionsRequestSchema>

export const HttpContextSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Intersect([
        HttpHeadersSchema,
        Type.Any({ description: 'The header keys and values in an HTTP authorization request.' }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        HttpQueryStringSchema,
        Type.Any({
          description: 'The query string keys and values in an HTTP authorization request.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpContext',
    description: 'Specifies the HTTP context to use for the test authorizer request.',
  },
)

export type HttpContext = Static<typeof HttpContextSchema>

export const HttpHeaderNameSchema = Type.String({
  ref: 'HttpHeaderName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 8192,
})

export type HttpHeaderName = Static<typeof HttpHeaderNameSchema>

export const KeyNameSchema = Type.String({
  ref: 'KeyName',
  pattern: '[a-zA-Z0-9:_-]+',
  minLength: 1,
  maxLength: 128,
})

export type KeyName = Static<typeof KeyNameSchema>

export const LaserMaxResultsSchema = Type.Integer({
  ref: 'LaserMaxResults',
  minimum: 1,
  maximum: 250,
})

export type LaserMaxResults = Static<typeof LaserMaxResultsSchema>

export const ListSuppressedAlertsSchema = Type.Boolean({ ref: 'ListSuppressedAlerts' })

export type ListSuppressedAlerts = Static<typeof ListSuppressedAlertsSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListActiveViolationsRequestSchema = Type.Object(
  {},
  { ref: 'ListActiveViolationsRequest' },
)

export type ListActiveViolationsRequest = Static<typeof ListActiveViolationsRequestSchema>

export const RecursiveSchema = Type.Boolean({ ref: 'Recursive' })

export type Recursive = Static<typeof RecursiveSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 1, maximum: 250 })

export type PageSize = Static<typeof PageSizeSchema>

export const ListAttachedPoliciesRequestSchema = Type.Object(
  {},
  { ref: 'ListAttachedPoliciesRequest' },
)

export type ListAttachedPoliciesRequest = Static<typeof ListAttachedPoliciesRequestSchema>

export const ListSuppressedFindingsSchema = Type.Boolean({ ref: 'ListSuppressedFindings' })

export type ListSuppressedFindings = Static<typeof ListSuppressedFindingsSchema>

export const ListAuditFindingsRequestSchema = Type.Object(
  {
    taskId: Type.Optional(
      Type.Intersect([
        AuditTaskIdSchema,
        Type.Any({
          description:
            'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
        }),
      ]),
    ),
    checkName: Type.Optional(
      Type.Intersect([
        AuditCheckNameSchema,
        Type.Any({
          description: 'A filter to limit results to the findings for the specified audit check.',
        }),
      ]),
    ),
    resourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({ description: 'Information identifying the noncompliant resource.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of results to return at one time. The default is 25.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
        }),
      ]),
    ),
    listSuppressedFindings: Type.Optional(
      Type.Intersect([
        ListSuppressedFindingsSchema,
        Type.Any({
          description:
            " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
        }),
      ]),
    ),
  },
  { ref: 'ListAuditFindingsRequest' },
)

export type ListAuditFindingsRequest = Static<typeof ListAuditFindingsRequestSchema>

export const ListAuditMitigationActionsExecutionsRequestSchema = Type.Object(
  {},
  { ref: 'ListAuditMitigationActionsExecutionsRequest' },
)

export type ListAuditMitigationActionsExecutionsRequest = Static<
  typeof ListAuditMitigationActionsExecutionsRequestSchema
>

export const ListAuditMitigationActionsTasksRequestSchema = Type.Object(
  {},
  { ref: 'ListAuditMitigationActionsTasksRequest' },
)

export type ListAuditMitigationActionsTasksRequest = Static<
  typeof ListAuditMitigationActionsTasksRequestSchema
>

export const ListAuditSuppressionsRequestSchema = Type.Object(
  {
    checkName: Type.Optional(AuditCheckNameSchema),
    resourceIdentifier: Type.Optional(ResourceIdentifierSchema),
    ascendingOrder: Type.Optional(
      Type.Intersect([
        AscendingOrderSchema,
        Type.Any({
          description:
            " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: ' The token for the next set of results. ' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: ' The maximum number of results to return at one time. The default is 25. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAuditSuppressionsRequest' },
)

export type ListAuditSuppressionsRequest = Static<typeof ListAuditSuppressionsRequestSchema>

export const ListAuditTasksRequestSchema = Type.Object({}, { ref: 'ListAuditTasksRequest' })

export type ListAuditTasksRequest = Static<typeof ListAuditTasksRequestSchema>

export const ListAuthorizersRequestSchema = Type.Object({}, { ref: 'ListAuthorizersRequest' })

export type ListAuthorizersRequest = Static<typeof ListAuthorizersRequestSchema>

export const RegistryMaxResultsSchema = Type.Integer({
  ref: 'RegistryMaxResults',
  minimum: 1,
  maximum: 250,
})

export type RegistryMaxResults = Static<typeof RegistryMaxResultsSchema>

export const ListBillingGroupsRequestSchema = Type.Object({}, { ref: 'ListBillingGroupsRequest' })

export type ListBillingGroupsRequest = Static<typeof ListBillingGroupsRequestSchema>

export const ListCACertificatesRequestSchema = Type.Object(
  {},
  { ref: 'ListCACertificatesRequest', description: 'Input for the ListCACertificates operation.' },
)

export type ListCACertificatesRequest = Static<typeof ListCACertificatesRequestSchema>

export const ListCertificatesByCARequestSchema = Type.Object(
  {},
  {
    ref: 'ListCertificatesByCARequest',
    description: 'The input to the ListCertificatesByCA operation.',
  },
)

export type ListCertificatesByCARequest = Static<typeof ListCertificatesByCARequestSchema>

export const ListCertificatesRequestSchema = Type.Object(
  {},
  { ref: 'ListCertificatesRequest', description: 'The input for the ListCertificates operation.' },
)

export type ListCertificatesRequest = Static<typeof ListCertificatesRequestSchema>

export const ListCustomMetricsRequestSchema = Type.Object({}, { ref: 'ListCustomMetricsRequest' })

export type ListCustomMetricsRequest = Static<typeof ListCustomMetricsRequestSchema>

export const ListDetectMitigationActionsExecutionsRequestSchema = Type.Object(
  {},
  { ref: 'ListDetectMitigationActionsExecutionsRequest' },
)

export type ListDetectMitigationActionsExecutionsRequest = Static<
  typeof ListDetectMitigationActionsExecutionsRequestSchema
>

export const ListDetectMitigationActionsTasksRequestSchema = Type.Object(
  {},
  { ref: 'ListDetectMitigationActionsTasksRequest' },
)

export type ListDetectMitigationActionsTasksRequest = Static<
  typeof ListDetectMitigationActionsTasksRequestSchema
>

export const ListDimensionsRequestSchema = Type.Object({}, { ref: 'ListDimensionsRequest' })

export type ListDimensionsRequest = Static<typeof ListDimensionsRequestSchema>

export const ListDomainConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'ListDomainConfigurationsRequest' },
)

export type ListDomainConfigurationsRequest = Static<typeof ListDomainConfigurationsRequestSchema>

export const ListFleetMetricsRequestSchema = Type.Object({}, { ref: 'ListFleetMetricsRequest' })

export type ListFleetMetricsRequest = Static<typeof ListFleetMetricsRequestSchema>

export const QueryMaxResultsSchema = Type.Integer({
  ref: 'QueryMaxResults',
  minimum: 1,
  maximum: 500,
})

export type QueryMaxResults = Static<typeof QueryMaxResultsSchema>

export const ListIndicesRequestSchema = Type.Object({}, { ref: 'ListIndicesRequest' })

export type ListIndicesRequest = Static<typeof ListIndicesRequestSchema>

export const ListJobExecutionsForJobRequestSchema = Type.Object(
  {},
  { ref: 'ListJobExecutionsForJobRequest' },
)

export type ListJobExecutionsForJobRequest = Static<typeof ListJobExecutionsForJobRequestSchema>

export const ListJobExecutionsForThingRequestSchema = Type.Object(
  {},
  { ref: 'ListJobExecutionsForThingRequest' },
)

export type ListJobExecutionsForThingRequest = Static<typeof ListJobExecutionsForThingRequestSchema>

export const ListJobTemplatesRequestSchema = Type.Object({}, { ref: 'ListJobTemplatesRequest' })

export type ListJobTemplatesRequest = Static<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = Type.Object({}, { ref: 'ListJobsRequest' })

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ListManagedJobTemplatesRequestSchema = Type.Object(
  {},
  { ref: 'ListManagedJobTemplatesRequest' },
)

export type ListManagedJobTemplatesRequest = Static<typeof ListManagedJobTemplatesRequestSchema>

export const ListMetricValuesRequestSchema = Type.Object({}, { ref: 'ListMetricValuesRequest' })

export type ListMetricValuesRequest = Static<typeof ListMetricValuesRequestSchema>

export const ListMitigationActionsRequestSchema = Type.Object(
  {},
  { ref: 'ListMitigationActionsRequest' },
)

export type ListMitigationActionsRequest = Static<typeof ListMitigationActionsRequestSchema>

export const ListOTAUpdatesRequestSchema = Type.Object({}, { ref: 'ListOTAUpdatesRequest' })

export type ListOTAUpdatesRequest = Static<typeof ListOTAUpdatesRequestSchema>

export const ListOutgoingCertificatesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListOutgoingCertificatesRequest',
    description: 'The input to the ListOutgoingCertificates operation.',
  },
)

export type ListOutgoingCertificatesRequest = Static<typeof ListOutgoingCertificatesRequestSchema>

export const ListPoliciesRequestSchema = Type.Object(
  {},
  { ref: 'ListPoliciesRequest', description: 'The input for the ListPolicies operation.' },
)

export type ListPoliciesRequest = Static<typeof ListPoliciesRequestSchema>

export const ListPolicyPrincipalsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPolicyPrincipalsRequest',
    description: 'The input for the ListPolicyPrincipals operation.',
  },
)

export type ListPolicyPrincipalsRequest = Static<typeof ListPolicyPrincipalsRequestSchema>

export const ListPolicyVersionsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPolicyVersionsRequest',
    description: 'The input for the ListPolicyVersions operation.',
  },
)

export type ListPolicyVersionsRequest = Static<typeof ListPolicyVersionsRequestSchema>

export const ListPrincipalPoliciesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPrincipalPoliciesRequest',
    description: 'The input for the ListPrincipalPolicies operation.',
  },
)

export type ListPrincipalPoliciesRequest = Static<typeof ListPrincipalPoliciesRequestSchema>

export const ListPrincipalThingsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPrincipalThingsRequest',
    description: 'The input for the ListPrincipalThings operation.',
  },
)

export type ListPrincipalThingsRequest = Static<typeof ListPrincipalThingsRequestSchema>

export const ListProvisioningTemplateVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListProvisioningTemplateVersionsRequest' },
)

export type ListProvisioningTemplateVersionsRequest = Static<
  typeof ListProvisioningTemplateVersionsRequestSchema
>

export const ListProvisioningTemplatesRequestSchema = Type.Object(
  {},
  { ref: 'ListProvisioningTemplatesRequest' },
)

export type ListProvisioningTemplatesRequest = Static<typeof ListProvisioningTemplatesRequestSchema>

export const ListRelatedResourcesForAuditFindingRequestSchema = Type.Object(
  {},
  { ref: 'ListRelatedResourcesForAuditFindingRequest' },
)

export type ListRelatedResourcesForAuditFindingRequest = Static<
  typeof ListRelatedResourcesForAuditFindingRequestSchema
>

export const ListRoleAliasesRequestSchema = Type.Object({}, { ref: 'ListRoleAliasesRequest' })

export type ListRoleAliasesRequest = Static<typeof ListRoleAliasesRequestSchema>

export const ListScheduledAuditsRequestSchema = Type.Object(
  {},
  { ref: 'ListScheduledAuditsRequest' },
)

export type ListScheduledAuditsRequest = Static<typeof ListScheduledAuditsRequestSchema>

export const ListSecurityProfilesForTargetRequestSchema = Type.Object(
  {},
  { ref: 'ListSecurityProfilesForTargetRequest' },
)

export type ListSecurityProfilesForTargetRequest = Static<
  typeof ListSecurityProfilesForTargetRequestSchema
>

export const ListSecurityProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListSecurityProfilesRequest' },
)

export type ListSecurityProfilesRequest = Static<typeof ListSecurityProfilesRequestSchema>

export const ListStreamsRequestSchema = Type.Object({}, { ref: 'ListStreamsRequest' })

export type ListStreamsRequest = Static<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListTargetsForPolicyRequestSchema = Type.Object(
  {},
  { ref: 'ListTargetsForPolicyRequest' },
)

export type ListTargetsForPolicyRequest = Static<typeof ListTargetsForPolicyRequestSchema>

export const ListTargetsForSecurityProfileRequestSchema = Type.Object(
  {},
  { ref: 'ListTargetsForSecurityProfileRequest' },
)

export type ListTargetsForSecurityProfileRequest = Static<
  typeof ListTargetsForSecurityProfileRequestSchema
>

export const ListThingGroupsForThingRequestSchema = Type.Object(
  {},
  { ref: 'ListThingGroupsForThingRequest' },
)

export type ListThingGroupsForThingRequest = Static<typeof ListThingGroupsForThingRequestSchema>

export const RecursiveWithoutDefaultSchema = Type.Boolean({ ref: 'RecursiveWithoutDefault' })

export type RecursiveWithoutDefault = Static<typeof RecursiveWithoutDefaultSchema>

export const ListThingGroupsRequestSchema = Type.Object({}, { ref: 'ListThingGroupsRequest' })

export type ListThingGroupsRequest = Static<typeof ListThingGroupsRequestSchema>

export const ListThingPrincipalsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListThingPrincipalsRequest',
    description: 'The input for the ListThingPrincipal operation.',
  },
)

export type ListThingPrincipalsRequest = Static<typeof ListThingPrincipalsRequestSchema>

export const ListThingRegistrationTaskReportsRequestSchema = Type.Object(
  {},
  { ref: 'ListThingRegistrationTaskReportsRequest' },
)

export type ListThingRegistrationTaskReportsRequest = Static<
  typeof ListThingRegistrationTaskReportsRequestSchema
>

export const ListThingRegistrationTasksRequestSchema = Type.Object(
  {},
  { ref: 'ListThingRegistrationTasksRequest' },
)

export type ListThingRegistrationTasksRequest = Static<
  typeof ListThingRegistrationTasksRequestSchema
>

export const ListThingTypesRequestSchema = Type.Object(
  {},
  { ref: 'ListThingTypesRequest', description: 'The input for the ListThingTypes operation.' },
)

export type ListThingTypesRequest = Static<typeof ListThingTypesRequestSchema>

export const ListThingsInBillingGroupRequestSchema = Type.Object(
  {},
  { ref: 'ListThingsInBillingGroupRequest' },
)

export type ListThingsInBillingGroupRequest = Static<typeof ListThingsInBillingGroupRequestSchema>

export const ListThingsInThingGroupRequestSchema = Type.Object(
  {},
  { ref: 'ListThingsInThingGroupRequest' },
)

export type ListThingsInThingGroupRequest = Static<typeof ListThingsInThingGroupRequestSchema>

export const UsePrefixAttributeValueSchema = Type.Boolean({ ref: 'usePrefixAttributeValue' })

export type UsePrefixAttributeValue = Static<typeof UsePrefixAttributeValueSchema>

export const ListThingsRequestSchema = Type.Object(
  {},
  { ref: 'ListThingsRequest', description: 'The input for the ListThings operation.' },
)

export type ListThingsRequest = Static<typeof ListThingsRequestSchema>

export const TopicRuleDestinationMaxResultsSchema = Type.Integer({
  ref: 'TopicRuleDestinationMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type TopicRuleDestinationMaxResults = Static<typeof TopicRuleDestinationMaxResultsSchema>

export const ListTopicRuleDestinationsRequestSchema = Type.Object(
  {},
  { ref: 'ListTopicRuleDestinationsRequest' },
)

export type ListTopicRuleDestinationsRequest = Static<typeof ListTopicRuleDestinationsRequestSchema>

export const TopicSchema = Type.String({ ref: 'Topic' })

export type Topic = Static<typeof TopicSchema>

export const TopicRuleMaxResultsSchema = Type.Integer({
  ref: 'TopicRuleMaxResults',
  minimum: 1,
  maximum: 10000,
})

export type TopicRuleMaxResults = Static<typeof TopicRuleMaxResultsSchema>

export const ListTopicRulesRequestSchema = Type.Object(
  {},
  { ref: 'ListTopicRulesRequest', description: 'The input for the ListTopicRules operation.' },
)

export type ListTopicRulesRequest = Static<typeof ListTopicRulesRequestSchema>

export const SkyfallMaxResultsSchema = Type.Integer({
  ref: 'SkyfallMaxResults',
  minimum: 1,
  maximum: 250,
})

export type SkyfallMaxResults = Static<typeof SkyfallMaxResultsSchema>

export const ListV2LoggingLevelsRequestSchema = Type.Object(
  {},
  { ref: 'ListV2LoggingLevelsRequest' },
)

export type ListV2LoggingLevelsRequest = Static<typeof ListV2LoggingLevelsRequestSchema>

export const ListViolationEventsRequestSchema = Type.Object(
  {},
  { ref: 'ListViolationEventsRequest' },
)

export type ListViolationEventsRequest = Static<typeof ListViolationEventsRequestSchema>

export const LoggingOptionsPayloadSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that grants access.' }),
    ]),
    logLevel: Type.Optional(
      Type.Intersect([LogLevelSchema, Type.Any({ description: 'The log level.' })]),
    ),
  },
  { ref: 'LoggingOptionsPayload', description: 'Describes the logging options payload.' },
)

export type LoggingOptionsPayload = Static<typeof LoggingOptionsPayloadSchema>

export const MqttContextSchema = Type.Object(
  {
    username: Type.Optional(
      Type.Intersect([
        MqttUsernameSchema,
        Type.Any({
          description:
            'The value of the <code>username</code> key in an MQTT authorization request.',
        }),
      ]),
    ),
    password: Type.Optional(
      Type.Intersect([
        MqttPasswordSchema,
        Type.Any({
          description:
            'The value of the <code>password</code> key in an MQTT authorization request.',
        }),
      ]),
    ),
    clientId: Type.Optional(
      Type.Intersect([
        MqttClientIdSchema,
        Type.Any({
          description:
            'The value of the <code>clientId</code> key in an MQTT authorization request.',
        }),
      ]),
    ),
  },
  {
    ref: 'MqttContext',
    description: 'Specifies the MQTT context to use for the test authorizer request',
  },
)

export type MqttContext = Static<typeof MqttContextSchema>

export const ParameterSchema = Type.String({
  ref: 'Parameter',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 2048,
})

export type Parameter = Static<typeof ParameterSchema>

export const ParametersSchema = Type.Record(Type.String(), ValueSchema, { ref: 'Parameters' })

export type Parameters = Static<typeof ParametersSchema>

export const PolicyNamesSchema = Type.Array(PolicyNameSchema, { ref: 'PolicyNames' })

export type PolicyNames = Static<typeof PolicyNamesSchema>

export const PutVerificationStateOnViolationRequestSchema = Type.Object(
  {
    verificationState: Type.Intersect([
      VerificationStateSchema,
      Type.Any({ description: 'The verification state of the violation.' }),
    ]),
    verificationStateDescription: Type.Optional(
      Type.Intersect([
        VerificationStateDescriptionSchema,
        Type.Any({
          description: 'The description of the verification state of the violation (detect alarm).',
        }),
      ]),
    ),
  },
  { ref: 'PutVerificationStateOnViolationRequest' },
)

export type PutVerificationStateOnViolationRequest = Static<
  typeof PutVerificationStateOnViolationRequestSchema
>

export const RegisterCACertificateRequestSchema = Type.Object(
  {
    caCertificate: Type.Intersect([
      CertificatePemSchema,
      Type.Any({ description: 'The CA certificate.' }),
    ]),
    verificationCertificate: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({
          description:
            'The private key verification certificate. If <code>certificateMode</code> is <code>SNI_ONLY</code>, the <code>verificationCertificate</code> field must be empty. If <code>certificateMode</code> is <code>DEFAULT</code> or not provided, the <code>verificationCertificate</code> field must not be empty. ',
        }),
      ]),
    ),
    registrationConfig: Type.Optional(
      Type.Intersect([
        RegistrationConfigSchema,
        Type.Any({ description: 'Information about the registration configuration.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        }),
      ]),
    ),
    certificateMode: Type.Optional(
      Type.Intersect([
        CertificateModeSchema,
        Type.Any({
          description:
            'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterCACertificateRequest',
    description: 'The input to the RegisterCACertificate operation.',
  },
)

export type RegisterCACertificateRequest = Static<typeof RegisterCACertificateRequestSchema>

export const SetAsActiveFlagSchema = Type.Boolean({ ref: 'SetAsActiveFlag' })

export type SetAsActiveFlag = Static<typeof SetAsActiveFlagSchema>

export const RegisterCertificateRequestSchema = Type.Object(
  {
    certificatePem: Type.Intersect([
      CertificatePemSchema,
      Type.Any({ description: 'The certificate data, in PEM format.' }),
    ]),
    caCertificatePem: Type.Optional(
      Type.Intersect([
        CertificatePemSchema,
        Type.Any({
          description: 'The CA certificate used to sign the device certificate being registered.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({
          description:
            'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterCertificateRequest',
    description: 'The input to the RegisterCertificate operation.',
  },
)

export type RegisterCertificateRequest = Static<typeof RegisterCertificateRequestSchema>

export const RegisterCertificateWithoutCARequestSchema = Type.Object(
  {
    certificatePem: Type.Intersect([
      CertificatePemSchema,
      Type.Any({ description: 'The certificate data, in PEM format.' }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        CertificateStatusSchema,
        Type.Any({ description: 'The status of the register certificate request.' }),
      ]),
    ),
  },
  { ref: 'RegisterCertificateWithoutCARequest' },
)

export type RegisterCertificateWithoutCARequest = Static<
  typeof RegisterCertificateWithoutCARequestSchema
>

export const RegisterThingRequestSchema = Type.Object(
  {
    templateBody: Type.Intersect([
      TemplateBodySchema,
      Type.Any({
        description:
          'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
      }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        ParametersSchema,
        Type.Any({
          description:
            'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterThingRequest' },
)

export type RegisterThingRequest = Static<typeof RegisterThingRequestSchema>

export const RejectCertificateTransferRequestSchema = Type.Object(
  {
    rejectReason: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The reason the certificate transfer was rejected.' }),
      ]),
    ),
  },
  {
    ref: 'RejectCertificateTransferRequest',
    description: 'The input for the RejectCertificateTransfer operation.',
  },
)

export type RejectCertificateTransferRequest = Static<typeof RejectCertificateTransferRequestSchema>

export const RemoveAuthorizerConfigSchema = Type.Boolean({ ref: 'RemoveAuthorizerConfig' })

export type RemoveAuthorizerConfig = Static<typeof RemoveAuthorizerConfigSchema>

export const RemoveAutoRegistrationSchema = Type.Boolean({ ref: 'RemoveAutoRegistration' })

export type RemoveAutoRegistration = Static<typeof RemoveAutoRegistrationSchema>

export const RemoveHookSchema = Type.Boolean({ ref: 'RemoveHook' })

export type RemoveHook = Static<typeof RemoveHookSchema>

export const RemoveThingFromBillingGroupRequestSchema = Type.Object(
  {
    billingGroupName: Type.Optional(
      Type.Intersect([
        BillingGroupNameSchema,
        Type.Any({ description: 'The name of the billing group.' }),
      ]),
    ),
    billingGroupArn: Type.Optional(
      Type.Intersect([
        BillingGroupArnSchema,
        Type.Any({ description: 'The ARN of the billing group.' }),
      ]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the thing to be removed from the billing group.' }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing to be removed from the billing group.' }),
      ]),
    ),
  },
  { ref: 'RemoveThingFromBillingGroupRequest' },
)

export type RemoveThingFromBillingGroupRequest = Static<
  typeof RemoveThingFromBillingGroupRequestSchema
>

export const RemoveThingFromThingGroupRequestSchema = Type.Object(
  {
    thingGroupName: Type.Optional(
      Type.Intersect([ThingGroupNameSchema, Type.Any({ description: 'The group name.' })]),
    ),
    thingGroupArn: Type.Optional(
      Type.Intersect([ThingGroupArnSchema, Type.Any({ description: 'The group ARN.' })]),
    ),
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The name of the thing to remove from the group.' }),
      ]),
    ),
    thingArn: Type.Optional(
      Type.Intersect([
        ThingArnSchema,
        Type.Any({ description: 'The ARN of the thing to remove from the group.' }),
      ]),
    ),
  },
  { ref: 'RemoveThingFromThingGroupRequest' },
)

export type RemoveThingFromThingGroupRequest = Static<typeof RemoveThingFromThingGroupRequestSchema>

export const RemoveThingTypeSchema = Type.Boolean({ ref: 'RemoveThingType' })

export type RemoveThingType = Static<typeof RemoveThingTypeSchema>

export const ReplaceTopicRuleRequestSchema = Type.Object(
  {
    topicRulePayload: Type.Intersect([
      TopicRulePayloadSchema,
      Type.Any({ description: 'The rule payload.' }),
    ]),
  },
  { ref: 'ReplaceTopicRuleRequest', description: 'The input for the ReplaceTopicRule operation.' },
)

export type ReplaceTopicRuleRequest = Static<typeof ReplaceTopicRuleRequestSchema>

export const ResourceLogicalIdSchema = Type.String({ ref: 'ResourceLogicalId' })

export type ResourceLogicalId = Static<typeof ResourceLogicalIdSchema>

export const SearchIndexRequestSchema = Type.Object(
  {
    indexName: Type.Optional(
      Type.Intersect([IndexNameSchema, Type.Any({ description: 'The search index name.' })]),
    ),
    queryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({
        description:
          'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        QueryMaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return at one time.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The query version.' })]),
    ),
  },
  { ref: 'SearchIndexRequest' },
)

export type SearchIndexRequest = Static<typeof SearchIndexRequestSchema>

export const SetDefaultAuthorizerRequestSchema = Type.Object(
  {
    authorizerName: Type.Intersect([
      AuthorizerNameSchema,
      Type.Any({ description: 'The authorizer name.' }),
    ]),
  },
  { ref: 'SetDefaultAuthorizerRequest' },
)

export type SetDefaultAuthorizerRequest = Static<typeof SetDefaultAuthorizerRequestSchema>

export const SetDefaultPolicyVersionRequestSchema = Type.Object(
  {},
  {
    ref: 'SetDefaultPolicyVersionRequest',
    description: 'The input for the SetDefaultPolicyVersion operation.',
  },
)

export type SetDefaultPolicyVersionRequest = Static<typeof SetDefaultPolicyVersionRequestSchema>

export const SetLoggingOptionsRequestSchema = Type.Object(
  {
    loggingOptionsPayload: Type.Intersect([
      LoggingOptionsPayloadSchema,
      Type.Any({ description: 'The logging options payload.' }),
    ]),
  },
  {
    ref: 'SetLoggingOptionsRequest',
    description: 'The input for the SetLoggingOptions operation.',
  },
)

export type SetLoggingOptionsRequest = Static<typeof SetLoggingOptionsRequestSchema>

export const SetV2LoggingLevelRequestSchema = Type.Object(
  {
    logTarget: Type.Intersect([LogTargetSchema, Type.Any({ description: 'The log target.' })]),
    logLevel: Type.Intersect([LogLevelSchema, Type.Any({ description: 'The log level.' })]),
  },
  { ref: 'SetV2LoggingLevelRequest' },
)

export type SetV2LoggingLevelRequest = Static<typeof SetV2LoggingLevelRequestSchema>

export const SetV2LoggingOptionsRequestSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        AwsArnSchema,
        Type.Any({
          description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.',
        }),
      ]),
    ),
    defaultLogLevel: Type.Optional(
      Type.Intersect([LogLevelSchema, Type.Any({ description: 'The default logging level.' })]),
    ),
    disableAllLogs: Type.Optional(
      Type.Intersect([
        DisableAllLogsSchema,
        Type.Any({ description: 'If true all logs are disabled. The default is false.' }),
      ]),
    ),
  },
  { ref: 'SetV2LoggingOptionsRequest' },
)

export type SetV2LoggingOptionsRequest = Static<typeof SetV2LoggingOptionsRequestSchema>

export const StartAuditMitigationActionsTaskRequestSchema = Type.Object(
  {
    target: Type.Intersect([
      AuditMitigationActionsTaskTargetSchema,
      Type.Any({
        description:
          'Specifies the audit findings to which the mitigation actions are applied. You can apply them to a type of audit check, to all findings from an audit, or to a specific set of findings.',
      }),
    ]),
    auditCheckToActionsMapping: Type.Intersect([
      AuditCheckToActionsMappingSchema,
      Type.Any({
        description:
          'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
      }),
    ]),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
      }),
    ]),
  },
  { ref: 'StartAuditMitigationActionsTaskRequest' },
)

export type StartAuditMitigationActionsTaskRequest = Static<
  typeof StartAuditMitigationActionsTaskRequestSchema
>

export const StartDetectMitigationActionsTaskRequestSchema = Type.Object(
  {
    target: Type.Intersect([
      DetectMitigationActionsTaskTargetSchema,
      Type.Any({
        description:
          ' Specifies the ML Detect findings to which the mitigation actions are applied. ',
      }),
    ]),
    actions: Type.Intersect([
      DetectMitigationActionsToExecuteListSchema,
      Type.Any({
        description: ' The actions to be performed when a device has unexpected behavior. ',
      }),
    ]),
    violationEventOccurrenceRange: Type.Optional(
      Type.Intersect([
        ViolationEventOccurrenceRangeSchema,
        Type.Any({
          description: ' Specifies the time period of which violation events occurred between. ',
        }),
      ]),
    ),
    includeOnlyActiveViolations: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: ' Specifies to list only active violations. ' }),
      ]),
    ),
    includeSuppressedAlerts: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: ' Specifies to include suppressed alerts. ' }),
      ]),
    ),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
      }),
    ]),
  },
  { ref: 'StartDetectMitigationActionsTaskRequest' },
)

export type StartDetectMitigationActionsTaskRequest = Static<
  typeof StartDetectMitigationActionsTaskRequestSchema
>

export const StartOnDemandAuditTaskRequestSchema = Type.Object(
  {
    targetCheckNames: Type.Intersect([
      TargetAuditCheckNamesSchema,
      Type.Any({
        description:
          'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
      }),
    ]),
  },
  { ref: 'StartOnDemandAuditTaskRequest' },
)

export type StartOnDemandAuditTaskRequest = Static<typeof StartOnDemandAuditTaskRequestSchema>

export const StartThingRegistrationTaskRequestSchema = Type.Object(
  {
    templateBody: Type.Intersect([
      TemplateBodySchema,
      Type.Any({ description: 'The provisioning template.' }),
    ]),
    inputFileBucket: Type.Intersect([
      RegistryS3BucketNameSchema,
      Type.Any({ description: 'The S3 bucket that contains the input file.' }),
    ]),
    inputFileKey: Type.Intersect([
      RegistryS3KeyNameSchema,
      Type.Any({
        description:
          'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: 'The IAM role ARN that grants permission the input file.' }),
    ]),
  },
  { ref: 'StartThingRegistrationTaskRequest' },
)

export type StartThingRegistrationTaskRequest = Static<
  typeof StartThingRegistrationTaskRequestSchema
>

export const StopThingRegistrationTaskRequestSchema = Type.Object(
  {},
  { ref: 'StopThingRegistrationTaskRequest' },
)

export type StopThingRegistrationTaskRequest = Static<typeof StopThingRegistrationTaskRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN of the resource.' }),
    ]),
    tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The new or modified tags for the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestAuthorizationRequestSchema = Type.Object(
  {
    principal: Type.Optional(
      Type.Intersect([
        PrincipalSchema,
        Type.Any({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        }),
      ]),
    ),
    cognitoIdentityPoolId: Type.Optional(
      Type.Intersect([
        CognitoIdentityPoolIdSchema,
        Type.Any({ description: 'The Cognito identity pool ID.' }),
      ]),
    ),
    authInfos: Type.Intersect([
      AuthInfosSchema,
      Type.Any({
        description:
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
      }),
    ]),
    policyNamesToAdd: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        }),
      ]),
    ),
    policyNamesToSkip: Type.Optional(
      Type.Intersect([
        PolicyNamesSchema,
        Type.Any({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        }),
      ]),
    ),
  },
  { ref: 'TestAuthorizationRequest' },
)

export type TestAuthorizationRequest = Static<typeof TestAuthorizationRequestSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 6144,
})

export type Token = Static<typeof TokenSchema>

export const TokenSignatureSchema = Type.String({
  ref: 'TokenSignature',
  pattern: '[A-Za-z0-9+/]+={0,2}',
  minLength: 1,
  maxLength: 2560,
})

export type TokenSignature = Static<typeof TokenSignatureSchema>

export const TlsContextSchema = Type.Object(
  {
    serverName: Type.Optional(
      Type.Intersect([
        ServerNameSchema,
        Type.Any({
          description:
            'The value of the <code>serverName</code> key in a TLS authorization request.',
        }),
      ]),
    ),
  },
  {
    ref: 'TlsContext',
    description: 'Specifies the TLS context to use for the test authorizer request.',
  },
)

export type TlsContext = Static<typeof TlsContextSchema>

export const TestInvokeAuthorizerRequestSchema = Type.Object(
  {
    token: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'The token returned by your custom authentication service.' }),
      ]),
    ),
    tokenSignature: Type.Optional(
      Type.Intersect([
        TokenSignatureSchema,
        Type.Any({
          description:
            "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
        }),
      ]),
    ),
    httpContext: Type.Optional(
      Type.Intersect([
        HttpContextSchema,
        Type.Any({ description: 'Specifies a test HTTP authorization request.' }),
      ]),
    ),
    mqttContext: Type.Optional(
      Type.Intersect([
        MqttContextSchema,
        Type.Any({ description: 'Specifies a test MQTT authorization request.' }),
      ]),
    ),
    tlsContext: Type.Optional(
      Type.Intersect([
        TlsContextSchema,
        Type.Any({ description: 'Specifies a test TLS authorization request.' }),
      ]),
    ),
  },
  { ref: 'TestInvokeAuthorizerRequest' },
)

export type TestInvokeAuthorizerRequest = Static<typeof TestInvokeAuthorizerRequestSchema>

export const ThingGroupListSchema = Type.Array(ThingGroupNameSchema, { ref: 'ThingGroupList' })

export type ThingGroupList = Static<typeof ThingGroupListSchema>

export const TransferCertificateRequestSchema = Type.Object(
  {
    transferMessage: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: 'The transfer message.' })]),
    ),
  },
  {
    ref: 'TransferCertificateRequest',
    description: 'The input for the TransferCertificate operation.',
  },
)

export type TransferCertificateRequest = Static<typeof TransferCertificateRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({ description: 'The ARN of the resource.' }),
    ]),
    tagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of the keys of the tags to be removed from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccountAuditConfigurationRequestSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
        }),
      ]),
    ),
    auditNotificationTargetConfigurations: Type.Optional(
      Type.Intersect([
        AuditNotificationTargetConfigurationsSchema,
        Type.Any({
          description: 'Information about the targets to which audit notifications are sent.',
        }),
      ]),
    ),
    auditCheckConfigurations: Type.Optional(
      Type.Intersect([
        AuditCheckConfigurationsSchema,
        Type.Any({
          description:
            "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateAccountAuditConfigurationRequest' },
)

export type UpdateAccountAuditConfigurationRequest = Static<
  typeof UpdateAccountAuditConfigurationRequestSchema
>

export const UpdateAuditSuppressionRequestSchema = Type.Object(
  {
    checkName: AuditCheckNameSchema,
    resourceIdentifier: ResourceIdentifierSchema,
    expirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
        }),
      ]),
    ),
    suppressIndefinitely: Type.Optional(
      Type.Intersect([
        SuppressIndefinitelySchema,
        Type.Any({
          description: ' Indicates whether a suppression should exist indefinitely or not. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        AuditDescriptionSchema,
        Type.Any({ description: ' The description of the audit suppression. ' }),
      ]),
    ),
  },
  { ref: 'UpdateAuditSuppressionRequest' },
)

export type UpdateAuditSuppressionRequest = Static<typeof UpdateAuditSuppressionRequestSchema>

export const UpdateAuthorizerRequestSchema = Type.Object(
  {
    authorizerFunctionArn: Type.Optional(
      Type.Intersect([
        AuthorizerFunctionArnSchema,
        Type.Any({ description: "The ARN of the authorizer's Lambda function." }),
      ]),
    ),
    tokenKeyName: Type.Optional(
      Type.Intersect([
        TokenKeyNameSchema,
        Type.Any({ description: 'The key used to extract the token from the HTTP headers. ' }),
      ]),
    ),
    tokenSigningPublicKeys: Type.Optional(
      Type.Intersect([
        PublicKeyMapSchema,
        Type.Any({ description: 'The public keys used to verify the token signature.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        AuthorizerStatusSchema,
        Type.Any({ description: 'The status of the update authorizer request.' }),
      ]),
    ),
    enableCachingForHttp: Type.Optional(
      Type.Intersect([
        EnableCachingForHttpSchema,
        Type.Any({
          description:
            'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAuthorizerRequest' },
)

export type UpdateAuthorizerRequest = Static<typeof UpdateAuthorizerRequestSchema>

export const UpdateBillingGroupRequestSchema = Type.Object(
  {
    billingGroupProperties: Type.Intersect([
      BillingGroupPropertiesSchema,
      Type.Any({ description: 'The properties of the billing group.' }),
    ]),
    expectedVersion: Type.Optional(
      Type.Intersect([
        OptionalVersionSchema,
        Type.Any({
          description:
            'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBillingGroupRequest' },
)

export type UpdateBillingGroupRequest = Static<typeof UpdateBillingGroupRequestSchema>

export const UpdateCACertificateRequestSchema = Type.Object(
  {
    registrationConfig: Type.Optional(
      Type.Intersect([
        RegistrationConfigSchema,
        Type.Any({ description: 'Information about the registration configuration.' }),
      ]),
    ),
    removeAutoRegistration: Type.Optional(
      Type.Intersect([
        RemoveAutoRegistrationSchema,
        Type.Any({ description: 'If true, removes auto registration.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateCACertificateRequest',
    description: 'The input to the UpdateCACertificate operation.',
  },
)

export type UpdateCACertificateRequest = Static<typeof UpdateCACertificateRequestSchema>

export const UpdateCertificateRequestSchema = Type.Object(
  {},
  {
    ref: 'UpdateCertificateRequest',
    description: 'The input for the UpdateCertificate operation.',
  },
)

export type UpdateCertificateRequest = Static<typeof UpdateCertificateRequestSchema>

export const UpdateCustomMetricRequestSchema = Type.Object(
  {
    displayName: Type.Intersect([
      CustomMetricDisplayNameSchema,
      Type.Any({
        description:
          " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
      }),
    ]),
  },
  { ref: 'UpdateCustomMetricRequest' },
)

export type UpdateCustomMetricRequest = Static<typeof UpdateCustomMetricRequestSchema>

export const UpdateDimensionRequestSchema = Type.Object(
  {
    stringValues: Type.Intersect([
      DimensionStringValuesSchema,
      Type.Any({
        description:
          'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
      }),
    ]),
  },
  { ref: 'UpdateDimensionRequest' },
)

export type UpdateDimensionRequest = Static<typeof UpdateDimensionRequestSchema>

export const UpdateDomainConfigurationRequestSchema = Type.Object(
  {
    authorizerConfig: Type.Optional(
      Type.Intersect([
        AuthorizerConfigSchema,
        Type.Any({
          description: 'An object that specifies the authorization service for a domain.',
        }),
      ]),
    ),
    domainConfigurationStatus: Type.Optional(
      Type.Intersect([
        DomainConfigurationStatusSchema,
        Type.Any({
          description: 'The status to which the domain configuration should be updated.',
        }),
      ]),
    ),
    removeAuthorizerConfig: Type.Optional(
      Type.Intersect([
        RemoveAuthorizerConfigSchema,
        Type.Any({ description: 'Removes the authorization configuration from a domain.' }),
      ]),
    ),
  },
  { ref: 'UpdateDomainConfigurationRequest' },
)

export type UpdateDomainConfigurationRequest = Static<typeof UpdateDomainConfigurationRequestSchema>

export const UpdateDynamicThingGroupRequestSchema = Type.Object(
  {
    thingGroupProperties: Type.Intersect([
      ThingGroupPropertiesSchema,
      Type.Any({ description: 'The dynamic thing group properties to update.' }),
    ]),
    expectedVersion: Type.Optional(
      Type.Intersect([
        OptionalVersionSchema,
        Type.Any({ description: 'The expected version of the dynamic thing group to update.' }),
      ]),
    ),
    indexName: Type.Optional(
      Type.Intersect([
        IndexNameSchema,
        Type.Any({
          description:
            '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
        }),
      ]),
    ),
    queryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The dynamic thing group search query string to update.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([
        QueryVersionSchema,
        Type.Any({
          description:
            '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDynamicThingGroupRequest' },
)

export type UpdateDynamicThingGroupRequest = Static<typeof UpdateDynamicThingGroupRequestSchema>

export const UpdateEventConfigurationsRequestSchema = Type.Object(
  {
    eventConfigurations: Type.Optional(
      Type.Intersect([
        EventConfigurationsSchema,
        Type.Any({ description: 'The new event configuration values.' }),
      ]),
    ),
  },
  { ref: 'UpdateEventConfigurationsRequest' },
)

export type UpdateEventConfigurationsRequest = Static<typeof UpdateEventConfigurationsRequestSchema>

export const UpdateFleetMetricRequestSchema = Type.Object(
  {
    queryString: Type.Optional(
      Type.Intersect([QueryStringSchema, Type.Any({ description: 'The search query string.' })]),
    ),
    aggregationType: Type.Optional(
      Type.Intersect([
        AggregationTypeSchema,
        Type.Any({ description: 'The type of the aggregation query.' }),
      ]),
    ),
    period: Type.Optional(
      Type.Intersect([
        FleetMetricPeriodSchema,
        Type.Any({
          description:
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
        }),
      ]),
    ),
    aggregationField: Type.Optional(
      Type.Intersect([
        AggregationFieldSchema,
        Type.Any({ description: 'The field to aggregate.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        FleetMetricDescriptionSchema,
        Type.Any({ description: 'The description of the fleet metric.' }),
      ]),
    ),
    queryVersion: Type.Optional(
      Type.Intersect([QueryVersionSchema, Type.Any({ description: 'The version of the query.' })]),
    ),
    indexName: Type.Intersect([
      IndexNameSchema,
      Type.Any({ description: 'The name of the index to search.' }),
    ]),
    unit: Type.Optional(
      Type.Intersect([
        FleetMetricUnitSchema,
        Type.Any({
          description:
            'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
        }),
      ]),
    ),
    expectedVersion: Type.Optional(
      Type.Intersect([
        OptionalVersionSchema,
        Type.Any({
          description: 'The expected version of the fleet metric record in the registry.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetMetricRequest' },
)

export type UpdateFleetMetricRequest = Static<typeof UpdateFleetMetricRequestSchema>

export const UpdateIndexingConfigurationRequestSchema = Type.Object(
  {
    thingIndexingConfiguration: Type.Optional(
      Type.Intersect([
        ThingIndexingConfigurationSchema,
        Type.Any({ description: 'Thing indexing configuration.' }),
      ]),
    ),
    thingGroupIndexingConfiguration: Type.Optional(
      Type.Intersect([
        ThingGroupIndexingConfigurationSchema,
        Type.Any({ description: 'Thing group indexing configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateIndexingConfigurationRequest' },
)

export type UpdateIndexingConfigurationRequest = Static<
  typeof UpdateIndexingConfigurationRequestSchema
>

export const UpdateJobRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        JobDescriptionSchema,
        Type.Any({ description: 'A short text description of the job.' }),
      ]),
    ),
    presignedUrlConfig: Type.Optional(
      Type.Intersect([
        PresignedUrlConfigSchema,
        Type.Any({ description: 'Configuration information for pre-signed S3 URLs.' }),
      ]),
    ),
    jobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRolloutConfigSchema,
        Type.Any({ description: 'Allows you to create a staged rollout of the job.' }),
      ]),
    ),
    abortConfig: Type.Optional(
      Type.Intersect([
        AbortConfigSchema,
        Type.Any({ description: 'Allows you to create criteria to abort a job.' }),
      ]),
    ),
    timeoutConfig: Type.Optional(
      Type.Intersect([
        TimeoutConfigSchema,
        Type.Any({
          description:
            'Specifies the amount of time each device has to finish its execution of the job. The timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the time expires, it will be automatically set to <code>TIMED_OUT</code>. ',
        }),
      ]),
    ),
    jobExecutionsRetryConfig: Type.Optional(
      Type.Intersect([
        JobExecutionsRetryConfigSchema,
        Type.Any({ description: 'Allows you to create the criteria to retry a job.' }),
      ]),
    ),
  },
  { ref: 'UpdateJobRequest' },
)

export type UpdateJobRequest = Static<typeof UpdateJobRequestSchema>

export const UpdateMitigationActionRequestSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The ARN of the IAM role that is used to apply the mitigation action.',
        }),
      ]),
    ),
    actionParams: Type.Optional(
      Type.Intersect([
        MitigationActionParamsSchema,
        Type.Any({ description: 'Defines the type of action and the parameters for that action.' }),
      ]),
    ),
  },
  { ref: 'UpdateMitigationActionRequest' },
)

export type UpdateMitigationActionRequest = Static<typeof UpdateMitigationActionRequestSchema>

export const UpdateProvisioningTemplateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        TemplateDescriptionSchema,
        Type.Any({ description: 'The description of the provisioning template.' }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        EnabledSchema,
        Type.Any({ description: 'True to enable the provisioning template, otherwise false.' }),
      ]),
    ),
    defaultVersionId: Type.Optional(
      Type.Intersect([
        TemplateVersionIdSchema,
        Type.Any({ description: 'The ID of the default provisioning template version.' }),
      ]),
    ),
    provisioningRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
        }),
      ]),
    ),
    preProvisioningHook: Type.Optional(
      Type.Intersect([
        ProvisioningHookSchema,
        Type.Any({
          description:
            'Updates the pre-provisioning hook template. Only supports template of type <code>FLEET_PROVISIONING</code>. For more information about provisioning template types, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CreateProvisioningTemplate.html#iot-CreateProvisioningTemplate-request-type">type</a>.',
        }),
      ]),
    ),
    removePreProvisioningHook: Type.Optional(
      Type.Intersect([
        RemoveHookSchema,
        Type.Any({ description: 'Removes pre-provisioning hook template.' }),
      ]),
    ),
  },
  { ref: 'UpdateProvisioningTemplateRequest' },
)

export type UpdateProvisioningTemplateRequest = Static<
  typeof UpdateProvisioningTemplateRequestSchema
>

export const UpdateRoleAliasRequestSchema = Type.Object(
  {
    roleArn: Type.Optional(
      Type.Intersect([RoleArnSchema, Type.Any({ description: 'The role ARN.' })]),
    ),
    credentialDurationSeconds: Type.Optional(
      Type.Intersect([
        CredentialDurationSecondsSchema,
        Type.Any({
          description:
            '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRoleAliasRequest' },
)

export type UpdateRoleAliasRequest = Static<typeof UpdateRoleAliasRequestSchema>

export const UpdateScheduledAuditRequestSchema = Type.Object(
  {
    frequency: Type.Optional(
      Type.Intersect([
        AuditFrequencySchema,
        Type.Any({
          description:
            'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
        }),
      ]),
    ),
    dayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
        }),
      ]),
    ),
    dayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
        }),
      ]),
    ),
    targetCheckNames: Type.Optional(
      Type.Intersect([
        TargetAuditCheckNamesSchema,
        Type.Any({
          description:
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
        }),
      ]),
    ),
  },
  { ref: 'UpdateScheduledAuditRequest' },
)

export type UpdateScheduledAuditRequest = Static<typeof UpdateScheduledAuditRequestSchema>

export const UpdateSecurityProfileRequestSchema = Type.Object(
  {
    securityProfileDescription: Type.Optional(
      Type.Intersect([
        SecurityProfileDescriptionSchema,
        Type.Any({ description: 'A description of the security profile.' }),
      ]),
    ),
    behaviors: Type.Optional(
      Type.Intersect([
        BehaviorsSchema,
        Type.Any({
          description:
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
        }),
      ]),
    ),
    alertTargets: Type.Optional(
      Type.Intersect([
        AlertTargetsSchema,
        Type.Any({
          description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
        }),
      ]),
    ),
    additionalMetricsToRetain: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainListSchema,
        Type.Any({
          description:
            "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>Use additionalMetricsToRetainV2.",
          deprecated: true,
        }),
      ]),
    ),
    additionalMetricsToRetainV2: Type.Optional(
      Type.Intersect([
        AdditionalMetricsToRetainV2ListSchema,
        Type.Any({
          description:
            "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
        }),
      ]),
    ),
    deleteBehaviors: Type.Optional(
      Type.Intersect([
        DeleteBehaviorsSchema,
        Type.Any({
          description:
            'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
        }),
      ]),
    ),
    deleteAlertTargets: Type.Optional(
      Type.Intersect([
        DeleteAlertTargetsSchema,
        Type.Any({
          description:
            'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
        }),
      ]),
    ),
    deleteAdditionalMetricsToRetain: Type.Optional(
      Type.Intersect([
        DeleteAdditionalMetricsToRetainSchema,
        Type.Any({
          description:
            'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSecurityProfileRequest' },
)

export type UpdateSecurityProfileRequest = Static<typeof UpdateSecurityProfileRequestSchema>

export const UpdateStreamRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StreamDescriptionSchema,
        Type.Any({ description: 'The description of the stream.' }),
      ]),
    ),
    files: Type.Optional(
      Type.Intersect([
        StreamFilesSchema,
        Type.Any({ description: 'The files associated with the stream.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role that allows the IoT service principal assumes to access your S3 files.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStreamRequest' },
)

export type UpdateStreamRequest = Static<typeof UpdateStreamRequestSchema>

export const UpdateThingGroupRequestSchema = Type.Object(
  {
    thingGroupProperties: Type.Intersect([
      ThingGroupPropertiesSchema,
      Type.Any({ description: 'The thing group properties.' }),
    ]),
    expectedVersion: Type.Optional(
      Type.Intersect([
        OptionalVersionSchema,
        Type.Any({
          description:
            'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateThingGroupRequest' },
)

export type UpdateThingGroupRequest = Static<typeof UpdateThingGroupRequestSchema>

export const UpdateThingGroupsForThingRequestSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([
        ThingNameSchema,
        Type.Any({ description: 'The thing whose group memberships will be updated.' }),
      ]),
    ),
    thingGroupsToAdd: Type.Optional(
      Type.Intersect([
        ThingGroupListSchema,
        Type.Any({ description: 'The groups to which the thing will be added.' }),
      ]),
    ),
    thingGroupsToRemove: Type.Optional(
      Type.Intersect([
        ThingGroupListSchema,
        Type.Any({ description: 'The groups from which the thing will be removed.' }),
      ]),
    ),
    overrideDynamicGroups: Type.Optional(
      Type.Intersect([
        OverrideDynamicGroupsSchema,
        Type.Any({
          description:
            'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateThingGroupsForThingRequest' },
)

export type UpdateThingGroupsForThingRequest = Static<typeof UpdateThingGroupsForThingRequestSchema>

export const UpdateThingRequestSchema = Type.Object(
  {
    thingTypeName: Type.Optional(
      Type.Intersect([
        ThingTypeNameSchema,
        Type.Any({ description: 'The name of the thing type.' }),
      ]),
    ),
    attributePayload: Type.Optional(
      Type.Intersect([
        AttributePayloadSchema,
        Type.Any({
          description:
            '<p>A list of thing attributes, a JSON string containing name-value pairs. For example:</p> <p> <code>{\\"attributes\\":{\\"name1\\":\\"value2\\"}}</code> </p> <p>This data is used to add new attributes or update existing attributes.</p>',
        }),
      ]),
    ),
    expectedVersion: Type.Optional(
      Type.Intersect([
        OptionalVersionSchema,
        Type.Any({
          description:
            'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
        }),
      ]),
    ),
    removeThingType: Type.Optional(
      Type.Intersect([
        RemoveThingTypeSchema,
        Type.Any({
          description:
            'Remove a thing type association. If <b>true</b>, the association is removed.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateThingRequest', description: 'The input for the UpdateThing operation.' },
)

export type UpdateThingRequest = Static<typeof UpdateThingRequestSchema>

export const UpdateTopicRuleDestinationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AwsArnSchema,
      Type.Any({ description: 'The ARN of the topic rule destination.' }),
    ]),
    status: Type.Intersect([
      TopicRuleDestinationStatusSchema,
      Type.Any({
        description:
          '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
      }),
    ]),
  },
  { ref: 'UpdateTopicRuleDestinationRequest' },
)

export type UpdateTopicRuleDestinationRequest = Static<
  typeof UpdateTopicRuleDestinationRequestSchema
>

export const ValidateSecurityProfileBehaviorsRequestSchema = Type.Object(
  {
    behaviors: Type.Intersect([
      BehaviorsSchema,
      Type.Any({
        description:
          'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
      }),
    ]),
  },
  { ref: 'ValidateSecurityProfileBehaviorsRequest' },
)

export type ValidateSecurityProfileBehaviorsRequest = Static<
  typeof ValidateSecurityProfileBehaviorsRequestSchema
>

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
