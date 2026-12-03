import { t } from 'elysia'

export const IdTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9]{1,26}$',
  minLength: 1,
  maxLength: 26,
})

export const EnvironmentArnSchema = t.String({
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d+:environment/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
})

export const UrlSchema = t.String({
  pattern: '^https?://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  minLength: 1,
  maxLength: 1000,
})

export const CreateEnvironmentResponseSchema = t.Object({
  environmentId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
  environmentArn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
  environmentUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({
  pattern: '^[a-zA-Z0-9+-=._:@ ]+$',
  minLength: 1,
  maxLength: 256,
})

export const SamlMetadataDocumentSchema = t.String({
  pattern: '.*',
  minLength: 1000,
  maxLength: 10000000,
})

export const UrnSchema = t.String({
  pattern: '^[A-Za-z0-9._\\-:\\/#\\+]+$',
  minLength: 1,
  maxLength: 255,
})

export const FederationProviderNameSchema = t.String({
  pattern: '[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+',
  minLength: 1,
  maxLength: 32,
})

export const AttributeMapSchema = t.Record(t.String(), UrlSchema)

export const EmailIdSchema = t.String({
  pattern: '[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+',
  minLength: 1,
  maxLength: 128,
})

export const NameStringSchema = t.String({
  pattern: '^[a-zA-Z0-9]{1,50}$',
  minLength: 1,
  maxLength: 50,
})

export const DataBundleArnSchema = t.String({
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d*:data-bundle/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
  description: 'The Amazon Resource Name (ARN) of the data bundle.',
})

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DeleteEnvironmentResponseSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const EnvironmentNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
  minLength: 1,
  maxLength: 255,
})

export const EnvironmentStatusSchema = t.UnionEnum(
  [
    'CREATE_REQUESTED',
    'CREATING',
    'CREATED',
    'DELETE_REQUESTED',
    'DELETING',
    'DELETED',
    'FAILED_CREATION',
    'RETRY_DELETION',
    'FAILED_DELETION',
    'SUSPENDED',
  ],
  { default: undefined },
)

export const DescriptionSchema = t.String({
  pattern: '^[a-zA-Z0-9. ]{1,1000}$',
  minLength: 1,
  maxLength: 1000,
})

export const SmsDomainUrlSchema = t.String({
  pattern: '^[a-zA-Z-0-9-:\\/.]*$',
  minLength: 1,
  maxLength: 1000,
})

export const KmsKeyIdSchema = t.String({
  pattern: '^[a-zA-Z-0-9-:\\/]*$',
  minLength: 1,
  maxLength: 1000,
})

export const FederationModeSchema = t.UnionEnum(['FEDERATED', 'LOCAL'], { default: undefined })

export const FederationParametersSchema = t.Object(
  {
    samlMetadataDocument: t.Optional(t.Intersect([SamlMetadataDocumentSchema, t.Unknown()])),
    samlMetadataURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    applicationCallBackURL: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    federationURN: t.Optional(t.Intersect([UrnSchema, t.Unknown()])),
    federationProviderName: t.Optional(t.Intersect([FederationProviderNameSchema, t.Unknown()])),
    attributeMap: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
  },
  { description: 'Configuration information when authentication mode is FEDERATED.' },
)

export const EnvironmentSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    environmentId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    awsAccountId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([EnvironmentStatusSchema, t.Unknown()])),
    environmentUrl: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    environmentArn: t.Optional(t.Intersect([EnvironmentArnSchema, t.Unknown()])),
    sageMakerStudioDomainUrl: t.Optional(t.Intersect([SmsDomainUrlSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    dedicatedServiceAccountId: t.Optional(t.Intersect([IdTypeSchema, t.Unknown()])),
    federationMode: t.Optional(t.Intersect([FederationModeSchema, t.Unknown()])),
    federationParameters: t.Optional(t.Intersect([FederationParametersSchema, t.Unknown()])),
  },
  { description: 'Represents an FinSpace environment.' },
)

export const GetEnvironmentResponseSchema = t.Object({
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const EnvironmentListSchema = t.Array(EnvironmentSchema)

export const PaginationTokenSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })

export const ListEnvironmentsResponseSchema = t.Object({
  environments: t.Optional(t.Intersect([EnvironmentListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateEnvironmentResponseSchema = t.Object({
  environment: t.Optional(t.Intersect([EnvironmentSchema, t.Unknown()])),
})

export const SuperuserParametersSchema = t.Object(
  {
    emailAddress: t.Intersect([EmailIdSchema, t.Unknown()]),
    firstName: t.Intersect([NameStringSchema, t.Unknown()]),
    lastName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { description: 'Configuration information for the superuser.' },
)

export const DataBundleArnsSchema = t.Array(DataBundleArnSchema)

export const CreateEnvironmentRequestSchema = t.Object(
  {
    name: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    kmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    federationMode: t.Optional(t.Intersect([FederationModeSchema, t.Unknown()])),
    federationParameters: t.Optional(t.Intersect([FederationParametersSchema, t.Unknown()])),
    superuserParameters: t.Optional(t.Intersect([SuperuserParametersSchema, t.Unknown()])),
    dataBundles: t.Optional(t.Intersect([DataBundleArnsSchema, t.Unknown()])),
  },
  { title: 'CreateEnvironmentRequest' },
)

export const DeleteEnvironmentRequestSchema = t.Object({}, { title: 'DeleteEnvironmentRequest' })

export const FederationAttributeKeySchema = t.String({ pattern: '.*', minLength: 1, maxLength: 32 })

export const GetEnvironmentRequestSchema = t.Object({}, { title: 'GetEnvironmentRequest' })

export const ResultLimitSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListEnvironmentsRequestSchema = t.Object({}, { title: 'ListEnvironmentsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateEnvironmentRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([EnvironmentNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    federationMode: t.Optional(t.Intersect([FederationModeSchema, t.Unknown()])),
    federationParameters: t.Optional(FederationParametersSchema),
  },
  { title: 'UpdateEnvironmentRequest' },
)
