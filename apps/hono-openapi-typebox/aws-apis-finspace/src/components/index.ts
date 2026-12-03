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

export const IdTypeSchema = Type.String({
  ref: 'IdType',
  pattern: '^[a-zA-Z0-9]{1,26}$',
  minLength: 1,
  maxLength: 26,
})

export type IdType = Static<typeof IdTypeSchema>

export const EnvironmentArnSchema = Type.String({
  ref: 'EnvironmentArn',
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d+:environment/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
})

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const UrlSchema = Type.String({
  ref: 'url',
  pattern: '^https?://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  minLength: 1,
  maxLength: 1000,
})

export type Url = Static<typeof UrlSchema>

export const CreateEnvironmentResponseSchema = Type.Object(
  {
    environmentId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description: 'The unique identifier for FinSpace environment that you created.',
        }),
      ]),
    ),
    environmentArn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
        }),
      ]),
    ),
    environmentUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The sign-in url for the web application of the FinSpace environment you created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentResponse' },
)

export type CreateEnvironmentResponse = Static<typeof CreateEnvironmentResponseSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[a-zA-Z0-9+-=._:@ ]+$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const SamlMetadataDocumentSchema = Type.String({
  ref: 'SamlMetadataDocument',
  pattern: '.*',
  minLength: 1000,
  maxLength: 10000000,
})

export type SamlMetadataDocument = Static<typeof SamlMetadataDocumentSchema>

export const UrnSchema = Type.String({
  ref: 'urn',
  pattern: '^[A-Za-z0-9._\\-:\\/#\\+]+$',
  minLength: 1,
  maxLength: 255,
})

export type Urn = Static<typeof UrnSchema>

export const FederationProviderNameSchema = Type.String({
  ref: 'FederationProviderName',
  pattern: '[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+',
  minLength: 1,
  maxLength: 32,
})

export type FederationProviderName = Static<typeof FederationProviderNameSchema>

export const AttributeMapSchema = Type.Record(Type.String(), UrlSchema, { ref: 'AttributeMap' })

export type AttributeMap = Static<typeof AttributeMapSchema>

export const EmailIdSchema = Type.String({
  ref: 'EmailId',
  pattern: '[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+',
  minLength: 1,
  maxLength: 128,
})

export type EmailId = Static<typeof EmailIdSchema>

export const NameStringSchema = Type.String({
  ref: 'NameString',
  pattern: '^[a-zA-Z0-9]{1,50}$',
  minLength: 1,
  maxLength: 50,
})

export type NameString = Static<typeof NameStringSchema>

export const DataBundleArnSchema = Type.String({
  ref: 'DataBundleArn',
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d*:data-bundle/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
  description: 'The Amazon Resource Name (ARN) of the data bundle.',
})

export type DataBundleArn = Static<typeof DataBundleArnSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteEnvironmentResponseSchema = Type.Object({}, { ref: 'DeleteEnvironmentResponse' })

export type DeleteEnvironmentResponse = Static<typeof DeleteEnvironmentResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentNameSchema = Type.String({
  ref: 'EnvironmentName',
  pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
  minLength: 1,
  maxLength: 255,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const EnvironmentStatusSchema = Type.Union(
  [
    Type.Literal('CREATE_REQUESTED'),
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('DELETE_REQUESTED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('FAILED_CREATION'),
    Type.Literal('RETRY_DELETION'),
    Type.Literal('FAILED_DELETION'),
    Type.Literal('SUSPENDED'),
  ],
  { ref: 'EnvironmentStatus' },
)

export type EnvironmentStatus = Static<typeof EnvironmentStatusSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^[a-zA-Z0-9. ]{1,1000}$',
  minLength: 1,
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const SmsDomainUrlSchema = Type.String({
  ref: 'SmsDomainUrl',
  pattern: '^[a-zA-Z-0-9-:\\/.]*$',
  minLength: 1,
  maxLength: 1000,
})

export type SmsDomainUrl = Static<typeof SmsDomainUrlSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '^[a-zA-Z-0-9-:\\/]*$',
  minLength: 1,
  maxLength: 1000,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const FederationModeSchema = Type.Union([Type.Literal('FEDERATED'), Type.Literal('LOCAL')], {
  ref: 'FederationMode',
})

export type FederationMode = Static<typeof FederationModeSchema>

export const FederationParametersSchema = Type.Object(
  {
    samlMetadataDocument: Type.Optional(
      Type.Intersect([
        SamlMetadataDocumentSchema,
        Type.Any({ description: 'SAML 2.0 Metadata document from identity provider (IdP).' }),
      ]),
    ),
    samlMetadataURL: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
        }),
      ]),
    ),
    applicationCallBackURL: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
        }),
      ]),
    ),
    federationURN: Type.Optional(
      Type.Intersect([
        UrnSchema,
        Type.Any({
          description:
            'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
        }),
      ]),
    ),
    federationProviderName: Type.Optional(
      Type.Intersect([
        FederationProviderNameSchema,
        Type.Any({ description: 'Name of the identity provider (IdP).' }),
      ]),
    ),
    attributeMap: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({
          description:
            'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
        }),
      ]),
    ),
  },
  {
    ref: 'FederationParameters',
    description: 'Configuration information when authentication mode is FEDERATED.',
  },
)

export type FederationParameters = Static<typeof FederationParametersSchema>

export const EnvironmentSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the FinSpace environment.' }),
      ]),
    ),
    environmentId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({ description: 'The identifier of the FinSpace environment.' }),
      ]),
    ),
    awsAccountId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description: 'The ID of the AWS account in which the FinSpace environment is created.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        EnvironmentStatusSchema,
        Type.Any({ description: 'The current status of creation of the FinSpace environment.' }),
      ]),
    ),
    environmentUrl: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The sign-in url for the web application of your FinSpace environment.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the FinSpace environment.' }),
      ]),
    ),
    environmentArn: Type.Optional(
      Type.Intersect([
        EnvironmentArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of your FinSpace environment.' }),
      ]),
    ),
    sageMakerStudioDomainUrl: Type.Optional(
      Type.Intersect([
        SmsDomainUrlSchema,
        Type.Any({
          description:
            'The url of the integrated FinSpace notebook environment in your web application.',
        }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({ description: 'The KMS key id used to encrypt in the FinSpace environment.' }),
      ]),
    ),
    dedicatedServiceAccountId: Type.Optional(
      Type.Intersect([
        IdTypeSchema,
        Type.Any({
          description:
            'The AWS account ID of the dedicated service account associated with your FinSpace environment.',
        }),
      ]),
    ),
    federationMode: Type.Optional(
      Type.Intersect([
        FederationModeSchema,
        Type.Any({ description: 'The authentication mode for the environment.' }),
      ]),
    ),
    federationParameters: Type.Optional(
      Type.Intersect([
        FederationParametersSchema,
        Type.Any({
          description: 'Configuration information when authentication mode is FEDERATED.',
        }),
      ]),
    ),
  },
  { ref: 'Environment', description: 'Represents an FinSpace environment.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const GetEnvironmentResponseSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({ description: 'The name of the FinSpace environment.' }),
      ]),
    ),
  },
  { ref: 'GetEnvironmentResponse' },
)

export type GetEnvironmentResponse = Static<typeof GetEnvironmentResponseSchema>

export const EnvironmentListSchema = Type.Array(EnvironmentSchema, { ref: 'EnvironmentList' })

export type EnvironmentList = Static<typeof EnvironmentListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '.*',
  minLength: 1,
  maxLength: 1000,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListEnvironmentsResponseSchema = Type.Object(
  {
    environments: Type.Optional(
      Type.Intersect([
        EnvironmentListSchema,
        Type.Any({ description: 'A list of all of your FinSpace environments.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEnvironmentsResponse' },
)

export type ListEnvironmentsResponse = Static<typeof ListEnvironmentsResponseSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of all tags for a resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateEnvironmentResponseSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.Intersect([
        EnvironmentSchema,
        Type.Any({ description: 'Returns the FinSpace environment object.' }),
      ]),
    ),
  },
  { ref: 'UpdateEnvironmentResponse' },
)

export type UpdateEnvironmentResponse = Static<typeof UpdateEnvironmentResponseSchema>

export const SuperuserParametersSchema = Type.Object(
  {
    emailAddress: Type.Intersect([
      EmailIdSchema,
      Type.Any({ description: 'The email address of the superuser.' }),
    ]),
    firstName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The first name of the superuser.' }),
    ]),
    lastName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The last name of the superuser.' }),
    ]),
  },
  { ref: 'SuperuserParameters', description: 'Configuration information for the superuser.' },
)

export type SuperuserParameters = Static<typeof SuperuserParametersSchema>

export const DataBundleArnsSchema = Type.Array(DataBundleArnSchema, { ref: 'DataBundleArns' })

export type DataBundleArns = Static<typeof DataBundleArnsSchema>

export const CreateEnvironmentRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({ description: 'The name of the FinSpace environment to be created.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the FinSpace environment to be created.' }),
      ]),
    ),
    kmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description: 'The KMS key id to encrypt your data in the FinSpace environment.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Add tags to your FinSpace environment.' }),
      ]),
    ),
    federationMode: Type.Optional(
      Type.Intersect([
        FederationModeSchema,
        Type.Any({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
      ]),
    ),
    federationParameters: Type.Optional(
      Type.Intersect([
        FederationParametersSchema,
        Type.Any({
          description: 'Configuration information when authentication mode is FEDERATED.',
        }),
      ]),
    ),
    superuserParameters: Type.Optional(
      Type.Intersect([
        SuperuserParametersSchema,
        Type.Any({ description: 'Configuration information for the superuser.' }),
      ]),
    ),
    dataBundles: Type.Optional(
      Type.Intersect([
        DataBundleArnsSchema,
        Type.Any({
          description:
            '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEnvironmentRequest' },
)

export type CreateEnvironmentRequest = Static<typeof CreateEnvironmentRequestSchema>

export const DeleteEnvironmentRequestSchema = Type.Object({}, { ref: 'DeleteEnvironmentRequest' })

export type DeleteEnvironmentRequest = Static<typeof DeleteEnvironmentRequestSchema>

export const FederationAttributeKeySchema = Type.String({
  ref: 'FederationAttributeKey',
  pattern: '.*',
  minLength: 1,
  maxLength: 32,
})

export type FederationAttributeKey = Static<typeof FederationAttributeKeySchema>

export const GetEnvironmentRequestSchema = Type.Object({}, { ref: 'GetEnvironmentRequest' })

export type GetEnvironmentRequest = Static<typeof GetEnvironmentRequestSchema>

export const ResultLimitSchema = Type.Integer({ ref: 'ResultLimit', minimum: 0, maximum: 100 })

export type ResultLimit = Static<typeof ResultLimitSchema>

export const ListEnvironmentsRequestSchema = Type.Object({}, { ref: 'ListEnvironmentsRequest' })

export type ListEnvironmentsRequest = Static<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'One or more tags to be assigned to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        EnvironmentNameSchema,
        Type.Any({ description: 'The name of the environment.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the environment.' }),
      ]),
    ),
    federationMode: Type.Optional(
      Type.Intersect([
        FederationModeSchema,
        Type.Any({
          description:
            '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
        }),
      ]),
    ),
    federationParameters: Type.Optional(FederationParametersSchema),
  },
  { ref: 'UpdateEnvironmentRequest' },
)

export type UpdateEnvironmentRequest = Static<typeof UpdateEnvironmentRequestSchema>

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
