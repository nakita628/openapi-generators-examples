import { Type, type Static } from 'typebox'

export const IdTypeSchema = Type.String({
  pattern: '^[a-zA-Z0-9]{1,26}$',
  minLength: 1,
  maxLength: 26,
})

export type IdType = Static<typeof IdTypeSchema>

export const EnvironmentArnSchema = Type.String({
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d+:environment/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
})

export type EnvironmentArn = Static<typeof EnvironmentArnSchema>

export const UrlSchema = Type.String({
  pattern: '^https?://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]',
  minLength: 1,
  maxLength: 1000,
})

export type Url = Static<typeof UrlSchema>

export const CreateEnvironmentResponseSchema = Type.Object({
  environmentId: Type.Optional(
    Type.Intersect([
      IdTypeSchema,
      Type.Any({ description: 'The unique identifier for FinSpace environment that you created.' }),
    ]),
  ),
  environmentArn: Type.Optional(
    Type.Intersect([
      EnvironmentArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the FinSpace environment that you created.',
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
})

export type CreateEnvironmentResponse = Static<typeof CreateEnvironmentResponseSchema>

export const TagValueSchema = Type.String({
  pattern: '^[a-zA-Z0-9+-=._:@ ]+$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const SamlMetadataDocumentSchema = Type.String({
  pattern: '.*',
  minLength: 1000,
  maxLength: 10000000,
})

export type SamlMetadataDocument = Static<typeof SamlMetadataDocumentSchema>

export const UrnSchema = Type.String({
  pattern: '^[A-Za-z0-9._\\-:\\/#\\+]+$',
  minLength: 1,
  maxLength: 255,
})

export type Urn = Static<typeof UrnSchema>

export const FederationProviderNameSchema = Type.String({
  pattern: '[^_\\p{Z}][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_\\p{Z}]+',
  minLength: 1,
  maxLength: 32,
})

export type FederationProviderName = Static<typeof FederationProviderNameSchema>

export const AttributeMapSchema = Type.Record(Type.String(), UrlSchema)

export type AttributeMap = Static<typeof AttributeMapSchema>

export const EmailIdSchema = Type.String({
  pattern: '[A-Z0-9a-z._%+-]+@[A-Za-z0-9.-]+[.]+[A-Za-z]+',
  minLength: 1,
  maxLength: 128,
})

export type EmailId = Static<typeof EmailIdSchema>

export const NameStringSchema = Type.String({
  pattern: '^[a-zA-Z0-9]{1,50}$',
  minLength: 1,
  maxLength: 50,
})

export type NameString = Static<typeof NameStringSchema>

export const DataBundleArnSchema = Type.String({
  pattern: '^arn:aws:finspace:[A-Za-z0-9_/.-]{0,63}:\\d*:data-bundle/[0-9A-Za-z_-]{1,128}$',
  minLength: 20,
  maxLength: 2048,
  description: 'The Amazon Resource Name (ARN) of the data bundle.',
})

export type DataBundleArn = Static<typeof DataBundleArnSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any()

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DeleteEnvironmentResponseSchema = Type.Object({})

export type DeleteEnvironmentResponse = Static<typeof DeleteEnvironmentResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const EnvironmentNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$',
  minLength: 1,
  maxLength: 255,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const EnvironmentStatusSchema = Type.Union([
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
])

export type EnvironmentStatus = Static<typeof EnvironmentStatusSchema>

export const DescriptionSchema = Type.String({
  pattern: '^[a-zA-Z0-9. ]{1,1000}$',
  minLength: 1,
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const SmsDomainUrlSchema = Type.String({
  pattern: '^[a-zA-Z-0-9-:\\/.]*$',
  minLength: 1,
  maxLength: 1000,
})

export type SmsDomainUrl = Static<typeof SmsDomainUrlSchema>

export const KmsKeyIdSchema = Type.String({
  pattern: '^[a-zA-Z-0-9-:\\/]*$',
  minLength: 1,
  maxLength: 1000,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const FederationModeSchema = Type.Union([Type.Literal('FEDERATED'), Type.Literal('LOCAL')])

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
  { description: 'Configuration information when authentication mode is FEDERATED.' },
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
  { description: 'Represents an FinSpace environment.' },
)

export type Environment = Static<typeof EnvironmentSchema>

export const GetEnvironmentResponseSchema = Type.Object({
  environment: Type.Optional(
    Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: 'The name of the FinSpace environment.' }),
    ]),
  ),
})

export type GetEnvironmentResponse = Static<typeof GetEnvironmentResponseSchema>

export const EnvironmentListSchema = Type.Array(EnvironmentSchema)

export type EnvironmentList = Static<typeof EnvironmentListSchema>

export const PaginationTokenSchema = Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListEnvironmentsResponseSchema = Type.Object({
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
})

export type ListEnvironmentsResponse = Static<typeof ListEnvironmentsResponseSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'A list of all tags for a resource.' })]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateEnvironmentResponseSchema = Type.Object({
  environment: Type.Optional(
    Type.Intersect([
      EnvironmentSchema,
      Type.Any({ description: 'Returns the FinSpace environment object.' }),
    ]),
  ),
})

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
  { description: 'Configuration information for the superuser.' },
)

export type SuperuserParameters = Static<typeof SuperuserParametersSchema>

export const DataBundleArnsSchema = Type.Array(DataBundleArnSchema)

export type DataBundleArns = Static<typeof DataBundleArnsSchema>

export const CreateEnvironmentRequestSchema = Type.Object({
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
      Type.Any({ description: 'The KMS key id to encrypt your data in the FinSpace environment.' }),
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
      Type.Any({ description: 'Configuration information when authentication mode is FEDERATED.' }),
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
})

export type CreateEnvironmentRequest = Static<typeof CreateEnvironmentRequestSchema>

export const DeleteEnvironmentRequestSchema = Type.Object({})

export type DeleteEnvironmentRequest = Static<typeof DeleteEnvironmentRequestSchema>

export const FederationAttributeKeySchema = Type.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 32,
})

export type FederationAttributeKey = Static<typeof FederationAttributeKeySchema>

export const GetEnvironmentRequestSchema = Type.Object({})

export type GetEnvironmentRequest = Static<typeof GetEnvironmentRequestSchema>

export const ResultLimitSchema = Type.Integer({ minimum: 0, maximum: 100 })

export type ResultLimit = Static<typeof ResultLimitSchema>

export const ListEnvironmentsRequestSchema = Type.Object({})

export type ListEnvironmentsRequest = Static<typeof ListEnvironmentsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({ description: 'One or more tags to be assigned to the resource.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateEnvironmentRequestSchema = Type.Object({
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
})

export type UpdateEnvironmentRequest = Static<typeof UpdateEnvironmentRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
